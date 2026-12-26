// First test for the depth template: the "doston ke beech smart" hook. Silent preview: timings are hand-set
// placeholders until the real voiceover exists (then load captions.words.json instead).
import type { DepthReelProps } from "./DepthReel";
import { ODDS_DECODED, PAISA_PLOT } from "./theme";

const W: [string, number, number][] = [
  ["Doston", 0.2, 0.52], ["ke", 0.52, 0.66], ["beech", 0.66, 1.05],
  ["sabse", 1.15, 1.55], ["smart", 1.55, 2.05], ["dikhna", 2.1, 2.45], ["hai?", 2.45, 2.85],
  ["Toh", 3.15, 3.35], ["ye", 3.35, 3.5], ["5", 3.5, 3.95], ["paise", 3.98, 4.35], ["ki", 4.35, 4.48], ["baatein", 4.48, 4.95],
  ["yaad", 5.0, 5.25], ["kar", 5.25, 5.4], ["lo.", 5.4, 5.75],
  ["Number", 6.1, 6.5], ["5", 6.5, 6.95], ["sun", 7.0, 7.2], ["ke", 7.2, 7.32], ["sab", 7.32, 7.6],
  ["chup", 7.65, 8.1], ["ho", 8.1, 8.25], ["jayenge!", 8.25, 8.85],
];
const words = W.map(([word, start, end]) => ({ word, start, end }));

export const SAMPLE_FRAMES = 300;

export const sampleProps: DepthReelProps = {
  theme: PAISA_PLOT,
  words,
  durationInFrames: SAMPLE_FRAMES,
  character: { kind: "mascot" },
  phrases: [
    { from: 0, to: 2, style: "serif", y: 450, size: 128 },
    { from: 3, to: 4, style: "mega", y: 370, size: 250, keys: ["smart"] },
    { from: 5, to: 6, style: "chunky", y: 510, size: 140 },
    { from: 7, to: 9, style: "outline", y: 390, size: 260 },
    { from: 10, to: 12, style: "chunky", y: 490, size: 128, keys: ["paise"] },
    { from: 13, to: 15, style: "serif", y: 490, size: 140 },
    { from: 16, to: 17, style: "glow", y: 390, size: 250 },
    { from: 18, to: 20, style: "serif", y: 490, size: 130 },
    { from: 21, to: 23, style: "mega", y: 360, size: 240, keys: ["chup"], hold: 9.6 },
  ],
  track: [
    { at: 0, pose: "idle", look: -0.5 },
    { at: 0.25, pose: "wave", look: 0 },
    { at: 1.4, pose: "point", look: 0, tilt: 0.2 },
    { at: 2.4, pose: "shrug", look: 0.1 },
    { at: 3.3, pose: "five", look: 0.4 },
    { at: 5.0, pose: "present", look: -0.3 },
    { at: 6.0, pose: "point", look: 0 },
    { at: 7.45, pose: "shush", look: 0, tilt: -0.2 },
    { at: 9.0, pose: "idle", look: 0 },
  ],
  graphics: [
    { kind: "cards", at: 3.55, until: 5.9, items: [{ top: "01", big: "₹1" }, { top: "02", big: "UPI" }, { top: "03", big: "₹5L" }, { top: "04", big: "72" }, { top: "05", big: "42%" }] },
    { kind: "coins", at: 3.98, until: 5.8 },
    { kind: "counter", at: 6.1, until: 7.5, from: 1, to: 5, label: "LAST\nWALI" },
    { kind: "stamp", at: 7.7, until: 9.6, text: "🤫 CHUP" },
  ],
  sfx: [
    { at: 0.15, name: "whoosh", volume: 0.35 }, { at: 1.55, name: "impact", volume: 0.4 }, { at: 2.45, name: "pop" }, { at: 3.5, name: "boom", volume: 0.4 },
    { at: 3.98, name: "ding" }, { at: 5.0, name: "whoosh" }, { at: 6.1, name: "tick" }, { at: 6.5, name: "impact", volume: 0.4 }, { at: 7.65, name: "boom", volume: 0.45 },
  ],
  punches: [1.55, 3.5, 6.5, 7.65],
  music: "music/plotbeat.wav",
};

export const sampleOddsProps: DepthReelProps = { ...sampleProps, theme: ODDS_DECODED, graphics: sampleProps.graphics.filter((g) => g.kind !== "coins"), music: "music/sport-verdict.wav" };
