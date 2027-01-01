"""How many videos already exist on a topic? Usage: saturation.py "query one" "query two" ...
Uses YouTube search (public, no login) via yt-dlp: top 30 results per query, counts those
uploaded and their views. High count + high views = already made (saturated)."""
import json, subprocess, sys
PY = sys.executable
for q in sys.argv[1:]:
    out = subprocess.run([PY, "-m", "yt_dlp", "--flat-playlist", "-J", f"ytsearch30:{q}"],
                         capture_output=True, text=True, timeout=180).stdout
    try: es = json.loads(out).get("entries", [])
    except Exception: print(f"[{q}] search failed"); continue
    big = [e for e in es if (e.get("view_count") or 0) >= 100_000]
    mid = [e for e in es if 10_000 <= (e.get("view_count") or 0) < 100_000]
    print(f"\n[{q}]  results {len(es)} | 1L+ views: {len(big)} | 10K-1L: {len(mid)}")
    for e in sorted(es, key=lambda e: -(e.get("view_count") or 0))[:4]:
        print(f"   {e.get('view_count') or 0:>10,}  {(e.get('title') or '')[:80]}")
