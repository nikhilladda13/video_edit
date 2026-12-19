# Cricket Reel Kit

Make faceless 9:16 cricket reels for Instagram with Claude Code and Remotion:
script → voice → synced captions → animated scenes → render → cover → caption.

## Start in one step

Open Claude Code and paste:

```
Clone https://github.com/nikhilladda13/video_edit (branch odds-decoded-kit) and set this up
```

Claude reads `CLAUDE.md` and does the rest: installs, voice tools, a test render, and asks for
your page name and logo.

Then ask for reels, for example:

- `make a reel: why India keeps losing ODI finals`
- `GT rating reel` (or paste a team's predicted XII)

## What you need

- Claude Code (claude.ai/code in the browser works, or the desktop/CLI app).
- Optional: an ElevenLabs account for a better Hindi voice. The free Edge voice works without one.
  Put your key in `.env` (`ELEVENLABS_API_KEY=...`) or in the environment's secrets, never in chat.

## Included

- Remotion components, cricket scenes, captions, music beds and sound effects.
- One worked example: an IPL 2027 team-rating reel (Gujarat Titans) with its voice and photos.
  Its voice-over ends with the original page's name; your own reels will use your handle from `src/brand.ts`.
- Claude skills: `reels` (any topic), `ipl-rating-reel`, and the `ig-*` Instagram helpers.

MIT licence.
