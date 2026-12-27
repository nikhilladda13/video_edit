# Paisa Plot hook system (27 Dec 2026, from our own 18 reels' Instagram data)

## What the data says (last 30 days, views)
| Views | Opening line | Gate |
|---|---|---|
| 434,624 | Hafte ka sirf ₹100 badhao... aur 2027 mein ₹1,37,800! | 90 PASS |
| 133,407 | Roz sirf ₹1... aur 2027 mein ₹66,795! | 100 PASS |
| 84,506 | ₹78,000... saal ke aakhir mein! Mahine ka sirf ₹1,000 | 90 PASS |
| 43,629 | ₹57,380... 2027 mein! Bas calendar ki tareekh dekho. | 90 PASS |
| 4–6k | ₹24,000 sirf ₹1,000 se / ₹1 crore sirf 6 customer / ₹15 ki chai ₹90,000 / 10 lakh views ke kitne paise | 70–100 |
| 1.1–2.3k | EMI ₹10 lakh zyada / 2026 report / copper "ek aisa business" / Do dost / smart facts / bank hack | 15–40 FAIL |

Every hit: (1) a rupee amount in the first 4 spoken words, (2) money the VIEWER gets or keeps,
(3) a small input next to it, (4) a date (2027 / saal ke aakhir), (5) the "how" held back.
Every flop broke (1) or (2): no rupee opening, or news / loss / recap.

## The gate (mandatory before any voice is recorded)
`python3 tools/hook/hookgate.py --file hooks.txt -v`
- Write 5 hooks from `docs/hook-formula.md` templates, run the gate, show the user the scores.
- Only a hook scoring 80+ (PASS) may be recorded. Under 80 = rewrite, no exceptions.
- Recalibrate: add every posted reel to `tools/hook/calibration.txt` with its views, re-run, adjust rules if a flop passes or a hit fails.

## Topic gate (before the script)
If the topic cannot be said as "₹BIG number tumhara... sirf ₹small / small effort se", it is the wrong topic
for Paisa Plot. News, recaps, quizzes and fact lists go to stories, not reels.

## A/B every reel (Instagram trial reels)
Render two versions that differ only in the first 3 seconds (two PASS hooks, one extra voice line ~120 credits).
Post both as trial reels; after 24 h keep the one with the lower skip rate and share it to followers.
Proof: 12 mahine v1 (soft opening) 777 views vs v2 (₹78,000 first) 84,506 views, same body.

## On-screen
Frame 1 = the rupee amount, biggest thing on screen, plus the small input. Never show the answer (the list, the names) at the start.
