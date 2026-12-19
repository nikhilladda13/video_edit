# Cricket Reel Kit (faceless Instagram reels with Remotion)

This folder makes vertical 9:16 cricket reels end to end: research, Hinglish script, voice, word-synced
captions, animated scenes, render, self-check, cover, caption and hashtags.

## First run: set this up (do this when the user says "set this up" or this is a fresh clone)

1. Check before asking the user to install anything: `node -v` (needs 20+), `python3 --version`
   (3.11–3.13), `ffmpeg -version`. Install only what is missing, and tell the user what you installed.
2. `npm install`
3. `npm run setup` (creates `tools/.venv` with Edge TTS, Kokoro and faster-whisper).
4. `cp .env.example .env` if `.env` does not exist. The user's own keys go in `.env` or the
   environment's secrets, never in chat and never in a committed file.
5. `npm run typecheck`, then render the worked example: `npm run render -- ipl27-xi-gt`.
   If Remotion's browser fails, set `BROWSER_EXECUTABLE` (macOS Chrome:
   `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`; cloud sessions: `/opt/pw-browsers/chromium`).
6. Ask the user for their page name and Instagram handle, and put it in `src/brand.ts` (`handle`).
   Ask them for a logo and save it as `public/brand/logo.png` and `public/brand/mark.png`
   (square, black background works best). Until then the placeholder "YOUR LOGO" is used.
7. Tell the user it is ready and give the examples below.

## How the user asks for reels

- `make a reel: <topic>` → follow `.claude/skills/reels/SKILL.md`.
- `GT rating reel`, `next team rating`, or a pasted predicted XII → follow
  `.claude/skills/ipl-rating-reel/SKILL.md` (worked example: `src/reels/ipl27-xi-gt/`).

## Commands

| What | Command |
|---|---|
| Typecheck | `npm run typecheck` |
| Preview in browser | `npm run studio` |
| New reel scaffold | `npm run new -- <id>` |
| Voice (free Edge) | `npm run voice -- <id>` |
| Voice (ElevenLabs, optional) | `tools/.venv/bin/python tools/voice/directed.py --provider elevenlabs --voice "$ELEVENLABS_VOICE_ID" --model eleven_v3 --script projects/<id>/direction.txt --out-dir public/reels/<id> --project-dir projects/<id>` |
| Caption sync | `npm run sync -- <id> --lang hi` |
| Self-check | `npm run check -- <id>` → look at `out/<id>/check/contact-sheet.jpg` |
| Render | `npm run render -- <id>` → `out/<id>.mp4` |
| Cover | `npx remotion still src/index.ts odc-<id> out/<id>-cover.jpg --image-format=jpeg` |

## Ground rules

- Never skip the script approval gate: research, write the script, show it, wait for a yes.
- Facts need sources you actually opened. No source, no claim (or label it as opinion).
- Never render the final video without running `npm run check` and LOOKING at the contact sheet.
- Keep reels under 60 s. Max 5 hashtags, one call to action plus the follow ask.
- Never print, commit or hard-code API keys. Settings come from `.env` or the environment.
- Use `src/brand.ts` / `src/presets.ts` for colours and the handle; don't hard-code a page name in a reel.
- Player photos: from the team's official website, cropped the same way (head and shoulders).
- Emojis: only the Apple emoji images in `public/emoji/`.
- Never post to Instagram unless the user says so for that reel.

## Where things live

- `src/brand.ts`, `src/presets.ts`: colours, fonts, handle (`oddsDecodedBlue` is the blue cricket look).
- `src/components/`, `src/motion/`: titles, cards, captions, cricket scenes, music bed, sound effects.
- `src/reels/<id>/Reel.tsx`: one reel; `src/reels/registry.ts` lists them; covers go in `src/Root.tsx`.
- `projects/<id>/`: script.md, direction.txt, voice.txt, captions.txt, post.md.
- `public/reels/<id>/`: vo.wav, voice.words.json, captions.words.json.
- `public/players/<team>/01..12.png`, `public/logos/<team>.svg`, `public/music/`, `public/sfx/`.
