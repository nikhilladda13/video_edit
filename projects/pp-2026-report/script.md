# Paisa Plot: 2026 report card, ₹1 lakh 5 jagah (draft v1, waiting for approval)

## Numbers (₹1 lakh lagaye 31 Dec 2025 close pe, value 24 Dec 2026 close pe)
| Jagah | Proxy | 31 Dec 2025 | 24 Dec 2026 | Return | ₹1 lakh bane |
|---|---|---|---|---|---|
| FD | SBI 1 saal, 6.50% (aaj ka card rate, w.e.f. 15.12.2026) | - | - | +6.5% | ₹1,06,500 |
| Nifty 50 | ^NSEI | 26,129.60 | 25,277.45 | -3.3% | ₹96,700 |
| Gold | GOLDBEES.NS (Nippon Gold ETF) | 110.11 | 102.94 | -6.5% | ₹93,500 |
| Silver | SILVERBEES.NS (Nippon Silver ETF) | 215.43 | 141.14 | -34.5% | ₹65,500 |
| Bitcoin | BTC-INR | 78,74,082 | 44,61,778 | -43.3% | ₹56,700 |

Twist: silver ETF 29 Jan 2026 high 351.91 = ₹1,63,400 (sabse aage). Gold 29 Jan 146.53 = ₹1,33,100.
Nifty low 8 Oct 2026 (22,231.80). Bitcoin low 5 Dec 2026.

Sources (opened 24 Dec 2026):
- Yahoo Finance chart API, daily closes: ^NSEI, GOLDBEES.NS, SILVERBEES.NS, BTC-INR (raw JSON saved in this folder)
- SBI retail term deposit rates page (sbi.bank.in), 1 year to less than 2 years: 6.50% public, w.e.f. 15.12.2026
- Caveat: Jan 2026 FD rate may have been a little different; on screen: "FD: SBI 1 saal ka aaj ka rate". ETF = proxy for gold/silver price in ₹. Not advice.

## Script (~42 s)
1. HOOK: "1 January 2026 ko ₹1 lakh lagaye... 5 alag jagah. Aur saal ke end mein... sabse boring cheez jeet gayi!"
2. LOOP: "Aur end mein batata hoon... January mein kaun ₹1.6 lakh pe tha. Aur aaj kahan hai."
3. #5: "Number 5. Bitcoin. ₹1 lakh... ab sirf ₹56,700. Lagbhag aadha!"
4. #4: "Number 4. Silver. ₹65,500."
5. #3: "Number 3. Gold. ₹93,500. Haan, gold bhi neeche."
6. #2: "Number 2. Nifty 50. ₹96,700."
7. #1: "Aur number 1... FD! ₹1,06,500. Wahi FD jispe sab haste the."
8. TWIST: "Ab woh January wala? Silver! 29 January ko ₹1 lakh ban gaya tha ₹1.63 lakh. Aaj? ₹65,500. Ek mahine ka hero... saal ka zero."
9. LESSON: "Jo sabse tez upar jaata hai... woh utna hi tez neeche aa sakta hai. Isliye saara paisa ek jagah mat rakho."
10. CHART: "Poora chart yahan hai, screenshot le lo."
11. ASK: "Tumhara paisa 2026 mein kahan tha? A FD, B gold, C share, D crypto. Comment karo."
12. SHARE + FOLLOW: "Us dost ko bhejo jo FD pe hasta tha. Aur roz shaam 7 baje... paise ka asli math. Follow karo."

## On-screen
- 0 s: "₹1 LAKH · 5 JAGAH · 2026" + "SABSE BORING JEETA? 😳"
- Countdown cards #5→#1, each value counting down/up from ₹1,00,000, red/green arrow
- Twist: silver line chart, Jan spike to ₹1.63 L, then fall to ₹65.5 K
- End: full 5-bar chart (screenshot frame), A/B/C/D
- Footer: "Data: Yahoo Finance, SBI · 31 Dec 2025 → 24 Dec 2026 · not advice"
