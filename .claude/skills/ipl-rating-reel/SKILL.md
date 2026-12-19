---
name: ipl-rating-reel
description: >-
  Build one "IPL 2027 Rating" reel for the cricket page (handle in src/brand.ts): a ~55 s
  Hinglish reel that rates one IPL team's predicted playing XI out of 10, with official player
  photos, the home stadium name, team facts, an auction shock hook, a weakness reveal and the
  "Comment mein apni Playing 11 likho" ending. Use whenever the user asks for the next team in the
  rating series, names a team (DC, KKR, LSG, RR, SRH, GT, PBKS, RCB, MI, CSK) with "reel", "rating",
  "playing 11" or "XI", pastes a predicted XII, or says "next rating reel" / "Part 2", even if
  they don't say "rating reel". Not for match-verdict reels.
---

# IPL rating reel

One team per reel. The worked example is `src/reels/ipl27-xi-gt/` (Reel.tsx + Cover.tsx), with its
voice files in `public/reels/ipl27-xi-gt/`: start every new team from it.

The reel has to feel finished the first time: right names, right pronunciation, real emotion, clean
photos. Every rule below comes from a real correction on earlier reels.

Reel id: `ipl27-xi-<team>` in lowercase (`ipl27-xi-dc`). Part number = next after the last one done
(ask the user, or check `git log --oneline | grep -i "rating"`).

## Inputs

- **The XII.** Use the list the user pastes. If they don't paste one, ask for it, and save each list
  in `references/teams.md`. Keep their order and their (C), (wk), ✈️ marks; slot 12 is the
  impact player. The user designs the XI, not you: never reorder or swap players on your own.
- **Their auction note** (e.g. "spent ₹24 CR on Baker"): this is usually the hook. Verify the number.

## Step 1: Research (sources you actually open)

Collect, with a source for each, in `projects/<id>/script.md` under "Facts and sources":
- Titles won (years) and a headline team fact (e.g. "5 times champions", "back-to-back trophies").
- Last season's finish (position, wins from 14).
- Home stadium **name only**. The user said not to add stadium details.
- The auction story: the price that shocks (biggest buy, a bargain, a comeback).
Wikipedia team and season pages and Cricbuzz auction pages have worked. No source, no claim:
cut it, or label it as opinion. The ratings themselves are our opinion and say so on screen.

## Step 2: Script (stop for approval)

Hinglish, ~55 s spoken at the voice's pace (roughly 150–165 words), in this beat order:

1. **Hook (0–3 s):** the shock number or story from the auction, then a question ("Masterstroke? Ya
   galti?"), then a loop: "End tak rukna... ek kamzori hai jo sabko dikh rahi hai."
2. **Team facts:** titles, last season, then "Ghar... <stadium>!"
3. **Playing XII:** "Ab dekho team! **Top order:** ..." The words "Top order" come before the
   first name (the user flagged this). Then middle order, finishing, spin/pace, impact player. Every
   player is named out loud; a photo that appears must have its name spoken.
4. **Weakness:** hold back 1–2 players in the grid as "?" and reveal them here.
5. **Rating:** 3 category scores (e.g. Batting / Spin / Pace), then "aur overall..." pause, "X out of 10!"
6. **Question + CTA:** one debate question, then the full comment line **"Comment mein apni Playing 11 zaroor likho!"**,
   then the follow ask for the rest of the series: **"Aur baaki N teams ki rating ke liye... follow karo <page name>!"**
   (N = teams still to come). Both are spoken in full and both show on screen (white comment pill, gold follow pill
   with the bell). The user flagged a reel that ended without the follow ask and felt the comment line was cut short.

Show the script and the sources to the user and wait for a yes. Never record before approval.

## Step 3: Voice

- ElevenLabs model `eleven_v3` with the voice ID from `ELEVENLABS_VOICE_ID` in `.env` (default used on the
  example: `sn7mAnvZeuPFc6BMDLeX`). The key comes from `.env` or the environment's secrets: never print it,
  never ask for it in chat. No ElevenLabs account? Use the free Edge voice (`npm run voice -- <id>`). Command in `references/build.md`.
- Write `projects/<id>/direction.txt` like this: `style after=X | [emotion tags] Devanagari || Roman caption`.
- **Every English word in Devanagari** (टॉप ऑर्डर, फ़िनिशिंग, एंड, इम्पैक्ट, player names):
  that's what fixes pronunciation. Numbers spelled out in Hindi words.
- Emotion on every line with tags ([shocked], [curious], [whispers], [proud], [sad], [excited],
  [suspenseful]), high and low tones, pauses with "...". **No shouting**: the user rejected a take
  that shouted; energy comes from contrast and pauses, not volume.
- If the take is over 60 s, trim lines from the audio or speed it up a little (atempo up to 1.06; then divide every
  hard-coded time by the same factor, e.g. a `TEMPO` constant inside `sec()`), rather than re-record and lose the emotion;
  see `references/build.md`. Then listen back with speech-to-text: every name spoken and correct.

## Step 4: Photos (official team site only)

- Use the team's **official website** player photos (the user insists; it's their brand). If the
  user shares a link, use exactly that. Fall back to asking, not to random images.
- Crop every player the same way: head and shoulders, centred, equal size, nothing cut off (hair,
  ears, shoulders), on the team-colour studio backdrop. Files `public/players/<team>/01..12.png`
  in XI order. Look at all 12 side by side before using them; the user rejected bad crops twice.
- Team logo in `public/logos/<team>.svg` (all 10 exist). Page logo: `public/brand/mark.png` (replace with your own).

## Step 5: Build the reel

Copy `src/reels/ipl27-xi-gt/Reel.tsx` and change: team colours, `LOGO`, `tile()` folder, the `XI`
array (name, role, photo n, `at` = the caption word where the name is spoken, flags o/c/wk/imp/hold),
the scene map `S`, and the hook/facts/weak/rating/CTA text. Keep the header with
"IPL 2027 RATING · PART N" and the **page logo in header and footer** (handle comes from `src/brand.ts`), the music bed
`music/anthem-rcb.wav`, Apple emojis from `public/emoji/` only. Under 60 s.

Then: `npm run -s typecheck`, `npm run -s check -- <id>`, and LOOK at the contact sheet: every name
card matches its spoken moment, held slots show "?", ratings land on the spoken numbers, nothing
overlaps or is cut off. Fix and re-check, then render. Details in `references/build.md`.

## Step 6: Cover and post kit

- Cover `src/reels/<id>/Cover.tsx` (copy the GT one): 2–3 star players, the hook line, "?/10", page logo,
  key content inside the centre 3:4 crop (y 240–1680). Register `odc-<id>` in `src/Root.tsx`.
- `projects/<id>/post.md` in this format: keyword-rich caption (team, "playing 11 2027", players,
  auction story, titles, home ground, our rating, the weak spot), one CTA, **max 5 hashtags**,
  a pinned comment (A/B question), keywords for alt text, audio name, sources.

Commit and push, then send the video, cover and post.md to the user. Never post to Instagram
unless they say so for this reel.

## Lessons from earlier reels

- Captions sync can place numbers late: patch their start times from `voice.words.json`.
- Never call a React hook (`useK`) inside a condition: it crashed a render.
- Team sites can block headless browsers; curl with a desktop Chrome user agent usually works.
- If a fact needs a long sentence to land, it's the wrong fact for a 55 s reel. Pick another.
