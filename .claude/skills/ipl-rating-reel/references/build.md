# Build details (commands that worked on Parts 1–3)

All commands run from `/home/user/video_edit`.

## Scaffold
```
npm run new -- <id>                      # registers the reel; it overwrites projects/<id>/script.md,
git checkout -- projects/<id>/script.md  # so restore your script afterwards if it was committed
```

## Voice (ElevenLabs, key injected by the environment proxy)
```
export ELEVENLABS_API_KEY=proxy-injected && tools/.venv/bin/python tools/voice/directed.py \
  --provider elevenlabs --voice sn7mAnvZeuPFc6BMDLeX --model eleven_v3 \
  --script projects/<id>/direction.txt --out-dir public/reels/<id> --project-dir projects/<id> --max-gap 0.2
```
Never open or print the env file. Styles `hook`, `punch`, `cliff` give the most expressive delivery.
The tool writes `vo.wav`, `voice.words.json`, `voice.txt`, `captions.txt`.

## Over 60 s? Trim the take instead of re-recording
1. Back up `vo.wav` and `voice.words.json` to the scratchpad.
2. Pick whole spans to cut using the word times in `voice.words.json` (cut at word boundaries, in pauses).
3. ffmpeg `atrim` + `concat` (optionally `atempo=1.03–1.08` on the result).
4. Shift the remaining word times (and divide by the tempo factor). Remove the cut words from
   `captions.txt` and `voice.txt`.
5. `npm run -s sync -- <id> --lang hi`
6. Transcribe the result (faster_whisper, language hi) and confirm the joins sound clean and every
   player name is still spoken.

## Captions
`npm run -s sync -- <id> --lang hi` → `public/reels/<id>/captions.words.json`.
Numbers and names sometimes land late: overwrite those words' `start` with the time from
`voice.words.json`, and time key beats with `sec(seconds)` in the reel.

## Reel code (copy src/reels/ipl27-xi-csk/Reel.tsx)
- `w(i, fallbackSeconds)` = frame of caption word i. Print the word list with indices first:
  `python3 -c "import json;w=json.load(open('public/reels/<id>/captions.words.json'));print(' '.join(f'{i}:{x[\"word\"]}@{x[\"start\"]:.2f}' for i,x in enumerate(w)))"`
- Scene map `S`: hook / facts / home / xi / weak / rating / cta.
- XI grid: 4 columns × 3 rows, cards appear at the word where each name is spoken;
  `hold: true` shows a red "?" until the weakness scene, where `at` is that reveal moment.
- Header: team logo, "IPL 2027 RATING · PART N", Odds Decoded badge. Footer: OD logo + @odds._.decoded.
- Hooks like `useK()` must be called unconditionally at the top of a component.

## Photos
- Official site player images. Sites that block headless browsers usually allow curl with
  `-A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"`.
- MI: `https://www.mumbaiindians.com/static-assets/images/players/large/<id>.png?v=7.87` (old versions are silhouettes).
- CSK: names + images on `https://www.chennaisuperkings.com/matchcentre/teamPage`.
- A photo with a white background: remove it with rembg (`u2net_human_seg`) in a scratch venv.
- Crop: square, head and shoulders, the face at the same height in every tile; 600×600 PNG.
  Make a 12-up contact strip with PIL and look at it before using the photos.
- Bigger cut-outs for the cover go in `public/players/<team>-full/`.

## Check, render, cover
```
npm run -s typecheck
BROWSER_EXECUTABLE=/opt/pw-browsers/chromium npm run -s check -- <id>   # then LOOK at out/<id>/check/contact-sheet.jpg
BROWSER_EXECUTABLE=/opt/pw-browsers/chromium npm run -s render -- <id>  # out/<id>.mp4, must be < 60 s
npx remotion still src/index.ts odc-<id> out/<id>-cover.jpg --image-format=jpeg --browser-executable=/opt/pw-browsers/chromium
```
