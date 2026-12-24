// Reel "ipl27-xi-lsg" (@odds._.decoded): IPL 2027 Rating series, Part 7.
// XI from the page owner. Facts and sources: projects/ipl27-xi-lsg/script.md. Photos: public/players/lsg (01-12 = XI order).
import React from "react";
import { makeRating } from "../ipl27-kit/Rating";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-lsg/captions.words.json";

export const AUDIO = "reels/ipl27-xi-lsg/vo.wav";
const built = makeRating({
  id: "ipl27-xi-lsg", part: 7, short: "LSG", logo: "logos/lsg.svg", tiles: "players/lsg",
  colors: { bg: ["#0A1432", "#123072", "#1C4FA8", "#2563C8"], gold: "#E8C88E", gold2: "#F7E6C4", dark: "#0A1432", panel: "rgba(10,20,50,0.75)", shade: "#040A1C", photoBg: "radial-gradient(circle at 50% 38%, #4F7AD0 0%, #24489A 55%, #0C1A44 100%)" },
  scenes: { facts: ["Lucknow"], home: ["Ghar"], xi: ["Ab"], weak: ["Lekin"], rating: ["Toh"], cta: ["tum"] },
  hook: { label: "AUCTION 2027 · LSG NE KHARIDA", big: "₹19.75 CR", bigCue: ["19.75"], sub: "SIDDHARTH JOON", photo: 2, line2: "IPL KA SABSE MEHENGA UNCAPPED!", line2Cue: ["IPL"], a: "MASTERSTROKE?", aEmoji: "target", aCue: ["Masterstroke"], b: "PAGALPAN?", bEmoji: "scream", bCue: ["pagalpan"], loopCue: ["End"], loop2Cue: ["kamzori"] },
  facts: { title: "LSG KA SAFAR", chips: [{ text: "0", label: "TROPHY", lost: true, cue: ["trophy"] }], tagline: "AAJ TAK KOI TROPHY NAHI", taglineCue: ["aaj"], wins: "4", winsCue: ["4"], badge: "10TH · LAST", badgeCue: ["10th"] },
  home: { lines: ["EKANA", "STADIUM"], cues: [["Ekana"], ["Stadium"]] },
  xi: [
    { name: "Aiden Markram", role: "BAT", n: 1, cue: ["Aiden"], o: true },
    { name: "Siddharth Joon", role: "WK-BAT", n: 2, cue: ["Siddharth", 1], hold: true },
    { name: "Josh Inglis", role: "WK-BAT", n: 3, cue: ["Josh"], o: true },
    { name: "Uday Saharan", role: "BAT", n: 4, cue: ["Uday"], hold: true },
    { name: "N. Pooran", role: "WK-BAT", n: 5, cue: ["Nicholas"], o: true, c: true },
    { name: "Ayush Badoni", role: "ALL-ROUND", n: 6, cue: ["Ayush"] },
    { name: "Abdul Samad", role: "FINISHER", n: 7, cue: ["Abdul"] },
    { name: "Sam Curran", role: "ALL-ROUND", n: 8, cue: ["Sam"], o: true },
    { name: "Kuldeep Yadav", role: "SPIN", n: 9, cue: ["Kuldeep"] },
    { name: "Prince Yadav", role: "PACE", n: 10, cue: ["Prince"] },
    { name: "Mayank Yadav", role: "PACE", n: 11, cue: ["Mayank"] },
    { name: "Mohsin Khan", role: "PACE", n: 12, cue: ["Mohsin"], imp: true },
  ],
  sections: [{ label: "TOP ORDER", cue: ["Top"] }, { label: "MIDDLE ORDER", cue: ["Middle"] }, { label: "BOWLING", cue: ["Bowling"] }, { label: "IMPACT PLAYER", cue: ["impact"] }],
  weak: { title: "TOP ORDER", titleCue: ["Top", 1], people: [{ n: 2, name: "SIDDHARTH JOON", cue: ["Siddharth", 1] }, { n: 4, name: "UDAY SAHARAN", cue: ["Uday"] }], doom: "DONO UNCAPPED! PRESSURE KAUN JHELEGA?", doomCue: ["Dono"] },
  rating: { rows: [["BOWLING", 8, ["8"], "zap"], ["MIDDLE ORDER", 8, ["8", 1], "cricket"], ["TOP ORDER", 6, ["6"], "bandage"]], overall: 7, preCue: ["overall"], hitCue: ["7"] },
  cta: { top: "₹19.75 CR KA JOON...", big: "SAHI YA GALAT?", emoji: "think", askCue: ["sahi"], a: "SAHI", aEmoji: "fire", b: "GALAT", bEmoji: "cross", pillCue: ["Comment"], follow1: "BAAKI 3 TEAMS KI RATING", followCue: ["follow"], baakiCue: ["baaki", 1] },
  keywords: /^(masterstroke|siddharth|pagalpan|pressure|uncapped|nicholas|playing|decoded|saharan|stadium|kuldeep|mehenga|markram|bowling|comment|overall|lucknow|kamzori|captain|badoni|mayank|impact|pooran|rating|trophy|middle|curran|prince|19\.75|player|follow|mohsin|inglis|galat|rukna|samad|lekin|likho|crore|yadav|ekana|abdul|baaki|ayush|aiden|order|jeet|odds|ghar|josh|sahi|nahi|uday|team|10th|joon|khan|dono|top|end|ipl|sam|19|11|10|14|8|6|7|4|3)/i,
}, words, AUDIO);

export const Reel = built.Reel;
export const durationInFrames = built.durationInFrames;

const COL = { bg: ["#0A1432", "#123072", "#1C4FA8", "#2563C8"], gold: "#E8C88E", gold2: "#F7E6C4", dark: "#0A1432", panel: "rgba(10,20,50,0.75)", shade: "#040A1C", photoBg: "radial-gradient(circle at 50% 38%, #4F7AD0 0%, #24489A 55%, #0C1A44 100%)" };
export const CoverIpl27XiLsg: React.FC = () => (
  <RatingCover c={{ part: 7, logo: "logos/lsg.svg", bg: [COL.bg[0], COL.bg[1], COL.bg[2]], gold: COL.gold, gold2: COL.gold2, photoBg: COL.photoBg,
    photos: ["players/lsg/05.png", "players/lsg/02.png", "players/lsg/09.png"], title: "₹19.75 CR UNCAPPED PE!", sub: <>MASTERSTROKE? YA <span style={{ color: "#FF8A9A" }}>PAGALPAN?</span></> }} />
);
