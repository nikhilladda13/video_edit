# Faceless Reels (based on Reel Studio Kit)

This folder makes vertical (9:16) social reels end to end. The user types one line, for example:

- `reel banao: 3 sleep mistakes that ruin your mornings`
- `make a reel: how a heat pump works`

When you see a request like that, **load and follow `.claude/skills/reels/SKILL.md`**. It holds the full workflow. Do not skip its steps or its approval gates.

## Pipeline in one glance

```
research + script  ->  USER APPROVES  ->  voice  ->  caption sync  ->  scenes  ->  render  ->  self-check  ->  caption + hashtags
projects/<id>/        (stop here!)       vo.wav     captions.words.json  src/reels/<id>/  out/<id>.mp4   out/<id>/check/
```

## Commands (all from this folder)

| What | Command |
|---|---|
| Install | `npm install` |
| Typecheck | `npm run typecheck` |
| Preview in browser | `npm run studio` |
| New reel scaffold | `npm run new -- <id>` |
| One-time Python tools (voice + captions) | `npm run setup` |
| Voice (Edge, free, default) | `npm run voice -- <id>` (house voice `hi-IN-SwaraNeural` at +10%) |
| Voice (Kokoro, free, offline) | `npm run voice -- <id> --provider kokoro` |
| Voice (own recording) | `npm run voice -- <id> --provider own --file <path>` |
| List voices | `npm run voice -- --list edge --filter hi-IN` / `--list kokoro` |
| Caption sync + mouth data | `npm run sync -- <id> --lang en` (or `hi`, `auto`) |
| Sound design (auto SFX on every motion) | `npm run sound -- <id>` (see `.claude/skills/sound-design/SKILL.md`) |
| Self-check (frames + contact sheet) | `npm run check -- <id>` |
| Render | `npm run render -- <id>` -> `out/<id>.mp4` |
| Demo (no keys) | `npm run demo` |

One-time: `npm run setup` (Python 3.11-3.13 and ffmpeg needed). Creates `tools/.venv` with Edge TTS, Kokoro and faster-whisper.

## Where things live

- `src/brand.ts`: the brand block (colours, font, corner radius, shadow, handle). Everything re-skins from here. `src/presets.ts` has 3 ready looks.
- `src/layout.ts`: 1080x1920, 30 fps, Instagram safe zones. Keep text, numbers and faces inside `SAFE_BOX`.
- `src/components/`: Title, Card + Line, BigNumber, Sticker, EndCard, Karaoke (captions), SceneBlock, ReelFrame.
- `src/avatars/`: `FlatMascot` (code-drawn SVG), `SpritePlayer` (illustrated and pixel sheets), `sheets.ts` (sheet settings), `useMouth.ts`.
- `src/reels/<id>/Reel.tsx`: one reel. `src/reels/demo/Reel.tsx` is the worked example. `src/reels/registry.ts` lists them.
- `projects/<id>/`: `script.md`, `voice.txt` (exact words spoken), `captions.txt` (exact words on screen, same order).
- `public/reels/<id>/`: `vo.wav`, `voice.words.json` (Edge only), `captions.words.json`, `mouth.json` (generated).
- `sprites/PROMPT.md`: the prompt template for making a sprite sheet of the user's own character.

## Ground rules

- **Never delete anything without asking (user, 2 Jan 2027: "bina pooche kaise delete kar sakta hai").** Not files, folders, scratch data, downloads or temp render bundles, even when the disk is full. First tell the user exactly what would go and how big it is, and wait for a yes.
  Low on disk? Do not delete: tell the user and offer options first (copy finished videos to their Google Drive via the connector, with their OK; everything committed is already safe on GitHub; a new session gets a fresh disk). `npm run check` now reuses one bundle folder (`work/bundle`, gitignored) instead of leaving a ~930 MB copy in /tmp per run, which is what filled the disk.
- Voice: the user chose ElevenLabs (paid Starter plan) for Paisa Plot reel voiceovers:
  `tools/.venv/bin/python tools/voice/directed.py --provider elevenlabs --voice <voice id> --script projects/<id>/direction.txt --out-dir public/reels/<id> --project-dir projects/<id>`.
  The key comes from ELEVENLABS_API_KEY (environment secret or `.env`); never print, commit or hard-code it.
  Free voices (Edge, Kokoro, own recording) stay as the fallback when credits run out. Add no other paid service.
- **Save ElevenLabs credits (user, 25 Dec 2026: credits ran out from too many re-takes).** Record only after the script is approved and checked (names, numbers, Devanagari spelling, under 60 s by `beats.py`). Run with `--dry-run` first and tell the user the credit cost. Every line is cached in `tools/voice/cache/` (committed), so a fix re-records only the lines that changed: never delete the cache, never re-record a whole reel for a one-line change, and fix length with tempo (atempo), not a re-take. Use `ELEVENLABS_FRESH=1` only when the user asks for a new take. Never switch to a free voice without the user's OK.
- Never put API keys in files. Settings come from the environment or `.env` (see `.env.example`). Never print secrets.
- Never skip the script approval gate. Research and write the script, show it, wait for a yes.
- Facts need sources. No number or claim goes into the script without a source you actually opened; otherwise cut it or say it is an opinion.
- Never render the final video without running the self-check (`npm run check`) and LOOKING at the contact sheet.
- Do not restyle the brand unless asked. Use `src/brand.ts` values, do not hard-code colours inside reels.
- Keep reels under 60 s. Never ask the user to install things you can check for first (`ffmpeg -version`, `node -v`).
- If Remotion's browser fails to start, set `BROWSER_EXECUTABLE` (macOS: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`). The render and check scripts already retry with it.
- Sprite sheets are 5 columns x 4 rows = 20 poses (names in `src/avatars/sheets.ts`, `POSE_NAMES`).
- The sprite avatars are intentionally basic: you write the pose list by hand. Do not build an automatic pose engine unless asked.

## Scripts and style (user's standing instruction)

- **Reference first (user, 24 Dec 2026).** Our only hits (₹1 roz 1.14 lakh, 52 hafte 2.44 lakh) were remakes of reels the user sent that were already viral. Do not invent topics. Start every reel from a reel that is going viral right now in the niche (sent by the user, or found and shown with its numbers): same idea, flow, hook shape, pacing and length; our own words, data, voice and visuals. Then check watch time and skip rate against that reference.
- **Topic gate before every script (user, 24 Dec 2026).** Pull the last 7 days of analytics first. Write the next reel in the format that is winning (now: Paisa Plot saving challenges, ₹1 roz 1.14 lakh and 52 hafte 2.44 lakh views). Do not switch format while a series is winning. Every reel must tell the viewer what to DO next (save, start on a date), not recap the past: the 2026 report card recap got 204 views and a 54% skip. Show the user this analytics check next to every script.
- **Big number first, in voice AND first frame (user, 25 Dec 2026).** 12 mahine trial reels: v1 opened "Har mahine sirf ₹1,000 badhao... 2027 mein ₹78,000" = 777 views; v2 opened "₹78,000 rupaye, saal ke aakhir mein! Mahine ka sirf ₹1,000" with ₹78,000 slammed on frame 1 = 4,201 views (5.4x), same body. Every Paisa Plot hook starts with the payoff number as the first spoken word and the biggest thing on frame 1; the "how" comes after.
- **Guide PDFs in English (user, 25 Dec 2026).** Every lead-magnet / DM guide PDF is written in plain English, never Hinglish. Reels and captions stay Hinglish.
- **No "roz shaam 7 baje" / "daily at 7 PM" (user, 24 Dec 2026)** in reel scripts, captions, covers or guides. Exception (user, 29 Dec 2026): the shared Paisa Plot end graphic `src/paisaplot/EndGraphic.tsx` shows "every day, 7 PM" under the logo.
- **Paisa Plot end graphic on every reel (user, 29 Dec 2026):** end each Paisa Plot reel with `<PPEndGraphic />` from `src/paisaplot/EndGraphic.tsx` (lime cover colour, animated "the paisa plot." logo, tagline pill, "every day, 7 PM"; ~80 frames).
- **Finance ideas backlog (user, 31 Dec 2026):** `docs/finance-ideas-backlog.md` (page is finance, not saving challenges; 5 saved ideas).
- **Content formats (user, 24 Dec 2026):** `docs/content-formats.md` (39 formats, fit table per page). Name the format with every reel idea.
- **Animation styles to try (user, 24 Dec 2026):** `docs/animation-styles.md` (17 looks, with fit per page and a try order). The user wants to keep trying them in reels.
- **Verify before saying (user, 24 Dec 2026).** Never state a fixture, date, score, squad or any fact from memory, not even in chat. Search or open a source first, and name it. If it cannot be checked, say "not checked". A wrong "5th T20I" (it was a 3-match series) and a wrong "account restricted" guess cost the user trust.
- **Story and idea source = Moneycontrol (user, 25 Dec 2026).** Whenever the user asks for an Instagram story or a new Paisa Plot idea, go straight to moneycontrol.com, read the day's news across fields (markets, personal finance, economy/policy, business/companies, banking, real estate, commodities/gold, tech/startups, IPO) and build the stories from there: one story card per news, different fields, each fact from the Moneycontrol article opened. **Daily story set (user, 25 Dec 2026, corrected): 2–4 story photos a day, never one per field.** Read all fields, then: (1) one stock-market story, only on a trading day (on a market holiday such as 25 Dec, no market story; one line "closed today" in the roundup instead); (2) one story for the big decision / parliament or cabinet move / big news; (3) optionally one trending story; (4) everything else regular as one-line headlines on 1 roundup story ("Aaj ki baaki khabrein"). Template: `src/paisaplot/StoriesMC.tsx` (StoryDay*). moneycontrol.com/technology/ pages block automated access: take Startup & Tech from /news/business/startup/.
- **Instagram stories (user, 24 Dec 2026): information only.** Keep followers updated with the news. No poll, quiz, emoji slider or other engagement stickers, and do not suggest them. One single story card per news unless asked otherwise. Format (user, 24 Dec 2026): English, the article made concise (headline + 3-4 short points), 1-2 real photos, and at the bottom "SAID BY" with the name of who said it, plus source and handle. Template: `StoryEpsEn` in `src/paisaplot/StoriesEPS.tsx`. Daily market close: `StoryMarketWrap` in `src/paisaplot/StoryMarket.tsx` (swap the DATA object): charts and bars, no photo (user, 24 Dec): Nifty 5-min line from Yahoo ^NSEI range=1d, sector % from range=5d daily closes (the 1d chartPreviousClose is wrong). Export stories as PNG (`--image-format=png`), never compressed JPG (user saw blur).

- **Presenter character (user, 27 Dec 2026):** see `docs/presenter-character.md` (3D character image, the two Gemini guide links for outfits and expressions/lip sync, never the real photo, no Canva generator).
- **Rolling numbers + no blink, EVERY reel (user, 29 Dec 2026, "why do I need to say it every time").** (1) Every rupee amount, percent and count on screen animates as motion graphics: digits scroll (slot/odometer roll) or count up from 0 to the value, timed to land on the spoken word. Never a number that just pops in static. Use `src/motion/Roll.tsx`. (2) No blinking: no hard cut to an empty or half-built frame (the new scene's headline/background is already on screen on its first frame), things leave with a fade or move, never vanish in one frame, no opacity flicker, and render with `--concurrency=1`. In the self-check, LOOK at the frames right before and after every scene cut. Do both without being asked.
- **Before every reel, go through `docs/reel-checklist.md` AND `docs/creator-9-skills.md`** (the user's 9 creator skills guide, saved permanently on 22 Dec 2026; show its PASS/FIX list with every script) (all the user's corrections and reference-reel tips in one place). The user asked that every reel remembers all of them.
- **Hook score is a checklist, not a promise (user, 29 Dec 2026: "100 rating bol deta hai, koi reel nahi chal rahi").** hookgate/hookscore only check the shape (number first, question, length). They do not predict views: reels scoring 100 still flopped. Never sell a score as "this will work"; say what it checks. The only proven signal is a reel that already went viral (ours or a reference).
- **Reference hook beats the hook gate (user, 31 Dec 2026).** "10 cheezein ameer log" remake: I swapped the reference's clear opener ("Wo 10 cheezon pe ameer log paisa zaroor lagate hain") for a gate-scoring "₹20 saal ka..." roll with no context: 1,308 views, 6 s average watch of 60 s, 0 comments, 0 follows. When remaking a reference, keep its hook line and shape; never trade it for a higher hookgate score. Keep remakes about as long as the reference or shorter (aim 30-35 s), real motion/footage on frame 1, and say the comment keyword on screen within the first 10 s too.
- **Hook gate (user, 27 Dec 2026, "not even 5k"): `docs/hook-system.md` + `tools/hook/hookgate.py`.** Built from our 18 reels: hits open with the viewer's rupee gain in the first 4 words + small input + date; flops open with news/loss/recap/no number. No voice is recorded for a hook scoring under 80. Show the gate scores with every script. A/B two PASS hooks as trial reels.
- **Use the installed skills, every reel, without being told (user, 29 Dec 2026: "inko use karega bhi ya aise hi dale rahega"; again: "hamesha bolne mat laga ki woh vala skill use kar... jo bhi reel banegi usme yeh sab skills use hone chahiye").** Never wait for the user to name a skill. Each step names its skill; open its SKILL.md and follow it, and list in the reply which ones ran:
  reference/topic = `ig-viral` (outliers in the niche, with numbers) · script + hook = `ig-reel` (hookscore + beats) then `ig-human` · scenes = `remotion-best-practices` + `remotion-markup` + `square-explainer-fastcut` (real page with yellow highlight for every rate/price/news/name said, a different list design each time, glitch cuts, its pacing rules and `public/sfx/sq/` sounds; via `<SqShot>` in `src/sqkit/Shot.tsx`) (and a style skill when it fits: `graph` for a number that grows, `minimalistic-graphics`, `stick-figure`, `kurzgesagt`, `vox`) · captions = `remotion-captions` · sound = `sound-design` · render/export = `remotion-render` + `tools/sqkit/repair_frames.py` (fix dropped frames) and a black-frame scan after every glitch cut · caption = `ig-caption` · cover = `docs/cover-check.md` · after posting = `ig-audit` on the real insights.
- **Voice standard, EVERY reel, without being told (user, 31 Dec 2026: "hamesha nahi bolunga... tumhe pata hai").** Use the page's regular voice only (Paisa Plot `FZkK3TvQ0pjyDmT8fzIW`, Odds Decoded `sn7mAnvZeuPFc6BMDLeX`), never a new voice pack unless the user asks. Every line gets emotion tags and a pitch plan: HIGH and excited on the hook, big numbers and reveals; LOW / [whispers] on the open loop and the "sach"; rising eagerness into the CTA; real pauses ("..."). No flat narration: avoid the `normal`/`fast`/`soft` styles (stability 0.5 reads as narration), use `hook`/`punch`/`cliff`. No shouting. Listen back with speech-to-text: names and numbers right.
- **ElevenLabs credit lock is enforced in code (user, 1 Jan 2027: "credits waste karta hai").** `tools/voice/directed.py` refuses to record any new (paid) line unless `projects/<id>/voice-approved.txt` exists and is newer than the direction script. Write that file ONLY after the user says yes to the silent cut and the dry-run credit cost, quoting their words and the date. Never create it on your own judgment, never to "save time".
- **Untouched topic test, every Paisa Plot idea (user, 1 Jan 2027: "saving reel viral kyun hui? kyunki internet pe kisi ne nahi kiya tha").** Niche = money: personal finance AND business stories both fit. The real test: has it already been made? Before showing any idea, check how saturated it is (`tools/novelty/saturation.py "query" ...`: YouTube top 30, count Hindi/Hinglish videos and shorts on the exact angle + their views; plus the Windsor competitor pull). Show the count with the idea. Drop topics many creators already covered (famous founder stories, "SIP se crore", PPF 5th rule). Pitch only angles with few or no existing videos, and say how it was checked. Few videos is not enough: if the government, banks or news already ran campaigns on it (e.g. UDGAM: 18.86 lakh users), people know it: drop it.
- **Paisa Plot business content = PROFESSIONAL only (user, 2 Jan 2027: "professional aur slum ka farak nahi samjha").** Companies, brands, markets, how big businesses make money. Never street/small-trade topics (chai tapri, pani puri, tent house, dhobi, sabzi wala) for this page.
- **Think before any plan or list, not only reel scripts (user, 1 Jan 2027: suggested a "Free PDF" highlight while the Telegram link was already in "Links").** The script gate covers reels only. For highlights, stories, captions, posting plans or any advice: before sending, check (1) nothing repeats or overlaps, (2) nothing duplicates what already exists on the page, (3) it fits the data and the user's earlier rules. Cut anything that fails. Never describe a gate as covering more than it does.
- **Script gate is enforced (user, 1 Jan 2027: "khudse har skills use kyu nahi karta").** Every pp-/od- reel: write `projects/<id>/s.txt` (one spoken line per beat) and `projects/<id>/loops.txt` (Q / A / A+Q / SETUP / CTA per line), then run `tools/gate/scriptgate.sh <id>`. It runs ig-reel hookscore + beats, hookgate, ig-human and the loop checks, and writes `gate.md`. `npm run render` and a Claude PreToolUse hook (`.claude/settings.json`) refuse to render without a passing gate newer than s.txt. Show gate.md with every script; never ask the user to request it.
- **LOOP SCRIPT, every reel (user, 1 Jan 2027: "question, then another question, then one answer... you are not putting efforts"; watch time stuck at 3-7 s).** Never a list or a straight explanation. Write it as a chain of open loops: Q1 in the hook -> a half answer that opens Q2 -> Q3 before Q2 closes -> answer -> a twist question -> the biggest answer held for the end -> CTA. Every line either opens a question or closes one while opening the next; no line may only inform. Before showing a script, mark each line Q (opens), A (closes) or A+Q, and fix any line that is neither. Show that map with the script.
- **Retention check BEFORE delivery, every Paisa Plot reel (user, 1 Jan 2027: "daily yahi kaam karunga kya mai? pehle kyu nahi bata sakta").** The user must never be the one to find a retention problem after posting. Before sending a reel: 25-35 s target (hits were short), one simple rule the viewer can do themselves, no year-by-year or number lists read aloud, a new visual beat every 2-3 s, payoff promised in the hook lands before 20 s. If the script breaks one, fix it at the script gate and say so; never deliver a lecture-style reel.
- **Logo on EVERY reel, cover and story (user, 1 Jan 2027, angry: never added once).** Odds Decoded: `public/brand/od-round.png` as a corner mark on every frame (inside safe zone) plus a big logo on the end card and on the cover. Paisa Plot: its logo/PPEndGraphic. Check it on the contact sheet before delivering.
- **Apple (iOS) emoji ONLY, every reel, cover and story (user, 31 Dec 2026: "kitni baar bolu emoji ios wale").** Never type an emoji character into on-screen text (it renders as the Noto/Google look). Always use an `<Img>` of the Apple PNG from `public/emoji/` (download missing ones: em-content.zobj.net/source/apple/419/<name>_<code>.png or emoji-datasource-apple 64px). Before rendering, grep the reel for emoji characters in JSX text.
- **Hook number rolls from frame 1 (user, 29 Dec 2026: "mujhe woh rolling hi chahiye").** Keep the roll on the opening number; do not make it static.
- **No empty space on covers (user, 29 Dec 2026, said many times).** Fill the frame top to bottom (y 300–1620; the 3:4 grid crop y 240–1680 must look full): big blocks spaced with `justify-content: space-between`, no empty middle. Look at the full cover and the 3:4 crop before sending.
- **Cover Check (user, 28 Dec 2026): `docs/cover-check.md`.** Every reel cover, carousel cover and thumbnail runs the 8 tests (blink, ad, word, one-thing, odd number, payoff, feed, real-or-styled) at feed size before delivery; show the PASS/FAIL list and score with the cover. Fewer things, not more; only real numbers. Carousels also follow it (slide 2 pays off the cover at once).
- **Hook formula (user, 27 Dec 2026): `docs/hook-formula.md`.** Every hook = seedha sawal + suspense (answer held to the end) + a number/proof, from one of its 10 templates; run its 5-point checklist (PASS/FIX) with every script. Never open with an intro.
- Every new reel script uses `docs/hook-guide.txt` (hook templates + Hook Broadening method) and the story loop in `docs/story-loop.md`.
- **2027 main format (user, 22 Dec 2026): line-icon business explainer, see `docs/line-icon-format.md`.** Plan new reels around it.
- Paisa Plot reels now use the ₹1 crore character template inside (`src/reels/pp-1croremath`, `src/paisaplot/People.tsx`): it is the best performer. Older template: `src/paisaplot/Plot.tsx`.
- Every Paisa Plot cover uses the lime `SeriesCover` in `src/paisaplot/PageKit.tsx` (like `CoverEmiLime`), so the profile grid stays one look. The user flagged a dark cover (₹1 crore reel) as "template galat".
- Paisa Plot format (user's choice, after @learnnfinance): explain trending money/market news. Shock number in the first second, then "kyun?" and 3 numbered reasons with one picture each, a bonus question, then "comment: khareedo ya ruko?" and follow. Our own words and visuals, never a copy of another creator's reel.
- `docs/paisa-plot-niche.md` was my wrong guess; the format above replaces it.
- `docs/paisa-plot-playbook.md` (competitor study, Dec 2026) is the current plan: NEWS lane + BUSINESS-MONEY lane, hook and ending rules.
- **Square Explainer kit (user's PDF, 29 Dec 2026):** `.claude/skills/square-explainer-fastcut/SKILL.md` (top note says how we use it faceless). Real web page + yellow highlight on the spoken word as proof (`tools/sqkit/capture.sh`), 30+ blocks in `src/sqkit/` via `<SqShot>`, glitch cuts, `public/sfx/sq/`. Use it for proof shots (bank rates, prices, news) in every explainer reel.
- `.claude/skills/ig-*` (from Jakeschincariol/instagram-agent-skill, MIT, offline): /ig-reel (hook scoring + beat timing), /ig-caption (first-125-character check), /ig-viral (outlier ranking), /ig-audit, /ig-plan, /ig-profile, /ig-human. Use them as extra checks. Their hook scorer is tuned for English, so treat scores on Hinglish lines as rough.
