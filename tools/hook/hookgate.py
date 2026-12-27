#!/usr/bin/env python3
"""Paisa Plot hook gate. Rules come from our own 18 reels (Dec 2026, Instagram data):
every reel over 40k views opened with the viewer's own money gain as the first spoken words,
a small input next to it, and a date. Every reel under 2.5k broke at least two of these.
Usage: python3 tools/hook/hookgate.py "hook line"   |   python3 tools/hook/hookgate.py --file hooks.txt
"""
import re, sys

NUM = r"(₹\s?[\d,.]+(\s?(lakh|crore|cr|k|hazaar))?|\d[\d,.]*\s?(lakh|crore|hazaar|%)?)"
GAIN = ["bachao", "bacha", "kamao", "kamaai", "kamai", "milega", "milenge", "gullak", "badhao", "jama", "tumhare", "tumhari", "tumhara",
        "aapke", "aapki", "saal ke aakhir", "wapas", "free", "salary se zyada", "mahina", "mahine ka", "roz", "hafte"]
SMALL = ["sirf", "bas", "roz", "hafte ka", "mahine ka", "₹1 ", "₹10 ", "₹100", "₹1,000", "chai", "tareekh"]
WHEN = ["2027", "1 january", "saal ke aakhir", "december", "saal", "mahine", "din mein", "har mahine"]
LOSS_NEWS = ["hack", "attack", "fraud", "scam", "ud gaye", "doob", "crash", "gir ", "neeche", "zyada doge", "lock", "notice", "report", "lagaye", "jeet gayi", "zero", "2026"]
MONEY = r"(₹|rupaye|rupee|\blakh\b|\bcrore\b|hazaar)"
INTRO = ["hello", "doston", "aaj hum", "is video", "namaste", "agar aap", "agar tum", "ek aisa", "kya aap jaante", "suno"]
QUESTION = ["?", "kaise", "kyun", "kitne", "kitna", "kaunsa", "kya"]

def first_sentence(h):
    return re.split(r"[.!?…]+\s", h.strip(), maxsplit=1)[0]

def check(h):
    t = h.lower()
    words = h.split()
    first4 = " ".join(words[:4]).lower()
    nums = re.findall(NUM, h)
    r = []
    def add(name, ok, pts, why):
        r.append((name, ok, pts if ok else 0, pts, why))
    add("MONEY_FIRST", bool(re.search(r"\d", first4)) and bool(re.search(MONEY, first4)), 30,
        "a rupee amount inside the first 4 words (all 4 hits over 40k did this; copper, smart facts and bank did not)")
    implied = bool(re.search(r"₹[\d,.]+\s*(\.\.\.|…)?\s*(aur\s+)?(2027|saal ke aakhir|sirf|mahine ka|se!)", h))
    add("VIEWER_GAIN", (implied or any(g in t for g in GAIN)) and not any(l in t for l in LOSS_NEWS), 20,
        "money the viewer gets or keeps, not news or loss (EMI loss 2.2k, bank hack 1.1k)")
    add("SMALL_INPUT", len(nums) >= 2 or any(s in t for s in SMALL), 15,
        "a small input next to the big number (₹100/hafta → ₹1,37,800; 6 customer → ₹1 crore)")
    add("WHEN", any(w in t for w in WHEN), 10, "a date or time frame (2027, saal ke aakhir, roz)")
    add("QUESTION_OR_GAP", any(q in t for q in QUESTION) or "end tak" in t or "par " in t, 10,
        "a question or a 'par...' twist that holds the answer back")
    fs = first_sentence(h)
    add("SHORT", len(fs.split()) <= 9, 10, f"first sentence {len(fs.split())} words (spoken in under 3 s at <= 9)")
    add("NO_INTRO", not any(t.startswith(i) or (" " + i) in " ".join(words[:4]).lower() for i in INTRO), 5, "no intro or setup words in the first 4")
    score = sum(x[2] for x in r)
    return score, r

def verdict(s):
    return "PASS" if s >= 80 else "WEAK" if s >= 60 else "FAIL"

if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "--file":
        lines = [l.strip() for l in open(sys.argv[2]) if l.strip() and not l.startswith("#")]
    else:
        lines = [" ".join(sys.argv[1:])]
    for line in lines:
        hook, _, views = line.partition("|")
        s, r = check(hook.strip())
        tag = f"  [{views.strip()} views]" if views.strip() else ""
        print(f"{s:3d} {verdict(s):4s} {hook.strip()[:80]}{tag}")
        if len(lines) == 1 or "-v" in sys.argv:
            for name, ok, got, pts, why in r:
                print(f"     {'✓' if ok else '✗'} {name:15s} {got:2d}/{pts:<2d} {why}")
