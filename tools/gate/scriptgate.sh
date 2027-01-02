#!/usr/bin/env bash
# Script gate: runs every script skill on projects/<id>/s.txt and writes projects/<id>/gate.md.
# Needs projects/<id>/loops.txt: one tag per script line (Q, A, A+Q, SETUP or CTA), same order as s.txt.
# Render (npm run render and the Claude hook) refuses a pp-/od- reel until gate.md exists and is newer than s.txt.
set -u
id="${1:?usage: tools/gate/scriptgate.sh <id>}"
root="$(cd "$(dirname "$0")/../.." && pwd)"; P="$root/projects/$id"; S="$P/s.txt"; L="$P/loops.txt"; G="$P/gate.md"
[ -f "$S" ] || { echo "FAIL: $S missing (one spoken line per beat)"; exit 1; }
fail=0
{
  echo "# Script gate: $id ($(date -u +%F))"; echo
  echo "## Loop map"
  if [ ! -f "$L" ]; then echo "FAIL: loops.txt missing"; fail=1
  else
    n1=$(grep -cv '^\s*$' "$S"); n2=$(grep -cv '^\s*$' "$L")
    [ "$n1" = "$n2" ] || { echo "FAIL: $n1 script lines but $n2 loop tags"; fail=1; }
    paste -d'|' <(grep -v '^\s*$' "$L") <(grep -v '^\s*$' "$S") | sed 's/^/- /'
    bad=$(grep -v '^\s*$' "$L" | grep -cvE '^(Q|A|A\+Q|SETUP|CTA)$'); [ "$bad" = 0 ] || { echo "FAIL: $bad tags not Q/A/A+Q/SETUP/CTA"; fail=1; }
    q=$(grep -cE '^(Q|A\+Q)$' "$L"); [ "$q" -ge 3 ] || { echo "FAIL: only $q open loops (need 3+)"; fail=1; }
    head -1 "$L" | grep -qE '^Q' || { echo "FAIL: line 1 must open a question"; fail=1; }
    setup=$(grep -cE '^SETUP$' "$L"); [ "$setup" -le 1 ] || { echo "FAIL: $setup info-only lines (max 1)"; fail=1; }
  fi
  echo; echo "## ig-reel hookscore (line 1)"; echo '```'; python3 "$root/.claude/skills/ig-reel/hookscore.py" --hook "$(head -1 "$S")" 2>&1 | tail -12; echo '```'
  echo; echo "## hookgate"; echo '```'; python3 "$root/tools/hook/hookgate.py" --file <(head -1 "$S") 2>&1 | tail -3; echo '```'
  hg=$(python3 "$root/tools/hook/hookgate.py" --hook "$(head -1 "$S")" 2>&1 | grep -oE '^ *[0-9]+ (PASS|WEAK|FAIL)' | head -1 | awk '{print $1}')
  # Remakes keep the reference's hook (CLAUDE.md "Reference hook beats the hook gate"): projects/<id>/reference.txt names the reel.
  if [ -f "$P/reference.txt" ]; then echo "hookgate ${hg:-?} (remake of $(head -1 "$P/reference.txt"): reference hook kept, not blocking)"
  else [ "${hg:-0}" -ge 80 ] || { echo "FAIL: hookgate ${hg:-?} < 80 (no voice for a hook under 80)"; fail=1; }; fi
  echo; echo "## ig-reel beats"; echo '```'; python3 "$root/.claude/skills/ig-reel/beats.py" "$S" --target 32 2>&1 | tail -10; echo '```'
  echo; echo "## ig-human"; echo '```'; (cd "$root/.claude/skills/ig-human" && python3 -I detect.py "$S" 2>&1 | tail -8); echo '```'
} > "$G.tmp"
words=$(wc -w < "$S"); secs=$(python3 -c "print(round($words/165*60,1))")
# A recorded voice beats the 165 wpm estimate: if public/reels/<id>/vo.wav holds exactly the words of s.txt
# (captions.words.json has the same word count), use its measured length.
V="$root/public/reels/$1/vo.wav"; CW="$root/public/reels/$1/captions.words.json"
if [ -f "$V" ] && [ -f "$CW" ] && [ "$(python3 -c "import json;print(len(json.load(open('$CW'))))")" = "$words" ]; then
  secs=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V" | python3 -c "import sys;print(round(float(sys.stdin.read()),1))"); echo "(length measured from vo.wav)" >> "$G.tmp"; fi
# Remake: cap = the reference's length ("NN s" in reference.txt), CLAUDE.md "keep remakes about as long as the reference or shorter"
cap=38; [ -f "$P/reference.txt" ] && r=$(grep -oE '[0-9]+ s' "$P/reference.txt" | head -1 | grep -oE '[0-9]+') && [ -n "$r" ] && cap=$r
python3 - "$secs" "$cap" >> "$G.tmp" <<'PY' || fail=1
import sys; s=float(sys.argv[1]); cap=float(sys.argv[2]); print(f"\n## Length\n~{s}s at 165 wpm (limit {cap:g} s)")
if s>cap: print(f"FAIL: over {cap:g} s; cut lines"); sys.exit(1)
PY
cat "$G.tmp"
if [ "$fail" = 0 ] && ! grep -q '^FAIL' "$G.tmp"; then mv "$G.tmp" "$G"; echo; echo "GATE PASS -> $G"; else rm -f "$G" "$G.tmp"; echo; echo "GATE FAIL (gate.md not written)"; exit 1; fi
