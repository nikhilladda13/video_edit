---
name: sound-design
description: >-
  Automatic sound design for a Remotion reel: reads every frame of the reel, finds the exact frame
  where each image, logo, headline or number appears, moves, lands or counts, and places a sound on
  it. Every sound is synthesised in code (no samples, no library) and pitched to the music bed's key.
  Writes one mixed track plus a cue sheet. Use when the user asks for sound effects, SFX, "sound
  design", "sounds on every animation", "make it sound like the reference", or after building any
  reel, before the final render.
---

# Sound design (automatic)

## Run it
```
npm run sound -- <reel-id>            # cloud sessions: BROWSER_EXECUTABLE=/opt/pw-browsers/chromium first
```
1. Renders the reel once, small and silent, with the cue probe on (`src/components/cueProbe.tsx`):
   every frame logs every visible image, SVG and text box.
2. `tools/sound/score.py` turns that into cues and a track:
   - new scene → **whoosh** (+ **sub** on a big entrance); headline text (≥95 px tall) → **hit**;
     big number (≥150 px, e.g. "8/10") → **hit + shimmer**; big image → **thump**, small image or
     logo → **pop**; small text → **tick**; a big box sliding in → **swish**; something landing → **thud**;
     a number counting up → **blip**. The first frame always gets a hit.
   - Pops, ticks and blips climb the pentatonic scale of the music bed's key (detected from the
     `MusicBed src=` file; override with `--key E-minor`), and reset at each new scene.
   - Sounds are panned by screen position and ducked a little under the voice.
   - Caption lines are skipped: mark them `data-kind="caption"`; boxes whose text changes all the
     time are treated as captions anyway. Mark anything else to ignore with `data-cue-skip`.
3. Outputs: `public/reels/<id>/sfx.wav`, `projects/<id>/cues.json`, `out/<id>/sound/cuesheet.png`.

Re-score without re-reading the frames (after changing rules or `--max`):
`tools/.venv/bin/python tools/sound/score.py <id> --fps 30 --frames <total>`

## Put it in the reel
```tsx
import { MusicBed, Sfx as ManualSfx, SoundTrack } from "../../motion";
const AUTO_SFX = true;
const Sfx: typeof ManualSfx = (p) => (AUTO_SFX ? null : <ManualSfx {...p} />);
...
<MusicBed ... />
{AUTO_SFX ? <SoundTrack id="<id>" volume={0.9} /> : null}
```
`AUTO_SFX = false` brings back the hand-placed effects, for an A/B.

## Check before the render
- LOOK at `out/<id>/sound/cuesheet.png`: one whoosh per scene, a hit on each headline, a pop on
  each player photo, nothing piled on top of the voice's key words.
- Read `cues.json` for anything odd (a "starts moving" on a wobbling sticker: add `data-cue-skip`).
- After the render, measure loudness: `ffmpeg -i out/<id>.mp4 -af ebur128=peak=true -f null -`
  (aim around -14 LUFS, peak below -0.5 dBFS; lower the `SoundTrack` volume if it peaks).
- Then the normal self-check and render.
