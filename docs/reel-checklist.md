# Reel checklist (every reel, both pages). Built from the user's corrections and reference reels, Dec 2026.

> **Also mandatory for every reel: `docs/creator-9-skills.md`** (the user's 9-skills guide: storytelling, hook psychology, editing rhythm, pattern interrupts, curiosity gaps, emotional triggers, retention and open loops, captions that convert, audience research and analytics). Show its PASS/FIX list with every script.
> **Also mandatory: `docs/hook-formula.md`** (user, 27 Dec 2026): seedha sawal + suspense + number/proof, 10 templates, 5-point hook checklist before upload.

Go through this before the script, before the voice, before the render and before handing over.

## 1. Topic
- Paisa Plot: money-MAKING math with big figures ("paise kamane ka motive"). The user's own insight:
  "figures audience ko keechte hai aur har insaan paisa kamana chahta hai". Best so far: ₹1 crore = 6 customer roz
  (1,676 views, 43% skip, 17 s watch, 16 saves). Flops: plain news explainer (EMI: 87% skip, 2.9 s), series with soft hooks.
- Two lanes (docs/paisa-plot-playbook.md): breaking money news the same day, or business/kamai math.
- Never textbook topics, never a topic "everyone already knows". Offer 4–5 options with a hook line each, recommend one.
- Odds Decoded: IPL rating series (skill ipl-rating-reel), match previews/verdicts, nostalgia tributes (MI x Polly).

## 2. Script (docs/hook-guide.txt + docs/story-loop.md)
- First second: shock number or a clash of two numbers (₹2.50 vs ₹50). Never a plain statement.
- Within 3 s: "kaise?" / "math dekho" / "tumhe kya farak padega" question. Then a loop ("end tak rukna...").
- Story loop: stakes → big question → twist → re-hook → close. A named character (Raju/Simran, Rohit/Priya,
  Aman/Rahul) with a real-life example. Show proof on screen.
- Every on-screen item is spoken (a photo shown = its name said). Every fact has a source you opened; estimates say
  "estimate" on screen; conflicting sources → soft wording ("reports kehte hain"), never a flat claim.
- Ending, Paisa Plot: an easy comment question + "save karo / bhejo" + "roz shaam 7 baje paise ka asli math: follow karo Paisa Plot".
- Ending, Odds Decoded series: "Comment mein apni Playing 11 zaroor likho!" + "baaki N teams ki rating ke liye follow karo".
- Under 60 s spoken (≈150–165 words). Show the script + sources and WAIT for a yes.

## 3. Voice (ElevenLabs, eleven_v3)
- Paisa Plot voice `FZkK3TvQ0pjyDmT8fzIW`. Odds Decoded voice `sn7mAnvZeuPFc6BMDLeX` (the RCB voice; user: use only this).
- direction.txt: every English word in Devanagari, numbers spelled out, emotion tag on every line, "..." pauses,
  high and low tones by contrast. NO shouting. Not flat either ("emotionless man reading" was rejected).
- "Polly" and other English names the user wants in English: write them in Roman letters.
- Over 60 s: cut whole phrases at word boundaries and/or atempo ≤ 1.06, keep the emotion; don't re-record.
- Listen back with speech-to-text: every name, number and the full CTA spoken correctly ("10 lakh zyada", "kaise",
  "zaroor likho" were missed before).

## 4. Visuals
- Paisa Plot: inside = the ₹1 crore character template (people, real-life scenes, big numbers).
  Cover = lime SeriesCover in src/paisaplot/PageKit.tsx, so the grid stays one look (a dark cover was "template galat").
- Odds Decoded: blue broadcast look, logo in header and footer, team colours.
- Player photos only from the official team website, same head-and-shoulders crop, equal size, nothing cut off.
- Emojis: Apple emoji PNGs in public/emoji only. Several photos can share one frame. No hologram handle.
- Swap positions/names exactly as the user says; never reorder their XI.

## 5. Sound
- Music bed from public/music (own, generated). Sound effects: run the sound-design skill (npm run sound -- <id>)
  and play <SoundTrack>; check the cue sheet; peak below -0.5 dBFS, about -14 LUFS.

## 6. Check and render
- npm run typecheck → npm run check → LOOK at the contact sheet (overlaps, cut text, safe zone, names on time)
  → render → glitch scan → length < 60 s.

## 7. Post kit (projects/<id>/post.md)
- Caption: first line under 125 characters with the hook number; keyword-rich body; one comment CTA + save/share +
  follow at 7 PM; max 5 hashtags; pinned comment; search keywords; sources.
- Cover file + video sent to the user. Never post or schedule without the user's yes; the user schedules in the app
  (Windsor can only post at once). Never put two reels on one page within a few hours of each other.

## 8. After posting (Windsor, 24 h)
- Skip rate < 50%, average watch > 10 s, shares > 0, saves. Compare with the ₹1 crore reel and learn from it.

- Character reels (Person from src/paisaplot/People.tsx): render with `--concurrency=1`. With 4, Chrome drops the character for single frames (it "blinks"); verified on pp-52hafte, 22 Dec 2026.

## Rolling numbers + no blink (user, 29 Dec 2026: asked every day, must be automatic)
- [ ] Every ₹ amount, % and count rolls: digits scroll or count up from 0, landing on the spoken word (`src/motion/Roll.tsx`). No static pop-in numbers.
- [ ] No blink: first frame of every scene already shows its headline/background; nothing vanishes in one frame (fade/move out); no opacity flicker.
- [ ] Render with `--concurrency=1`. In the self-check, look at the frames just before and after each scene cut.
