// Reel "ipl27-xi-dc" (@odds._.decoded): IPL 2027 Rating series, Part 5, Delhi Capitals.
// XI from the page owner. Facts and sources: projects/ipl27-xi-dc/script.md.
// Photos: official delhicapitals.in cut-outs, cropped head-and-shoulders (public/players/dc, 01-12 = XI order).
import { makeRating } from "../ipl27-kit/Rating";
import words from "../../../public/reels/ipl27-xi-dc/captions.words.json";

export const AUDIO = "reels/ipl27-xi-dc/vo.wav";
const built = makeRating({
  id: "ipl27-xi-dc", part: 5, short: "DC", logo: "logos/dc.svg", tiles: "players/dc",
  colors: { bg: ["#07112E", "#0E2A6E", "#1747A6", "#1E58C8"], gold: "#EF1B23", gold2: "#FFB3B8", dark: "#07112E", panel: "rgba(7,17,46,0.75)", shade: "#030818",
    photoBg: "radial-gradient(circle at 50% 38%, #3A64C8 0%, #1C3C8C 55%, #0A1A4A 100%)" },
  scenes: { facts: ["Pichhle"], home: ["Ghar", 1], xi: ["Ab", 1], weak: ["Lekin"], rating: ["Toh", 1], cta: ["tum"] },
  hook: { label: "DELHI CAPITALS · 2008–2026", big: "19 SAAL", bigCue: ["19"], sub: "0 TROPHY", bigEmoji: "trophy", photo: 4, line2: "KYA AB TOOTEGA?", line2Cue: ["tootega"],
    a: "PANT GHAR WAPSI", aEmoji: "house", aCue: ["Rishabh"], b: "KL RAHUL KAPTAAN", bEmoji: "crown", bCue: ["KL"], join: "+",
    loopCue: ["Upar"], loop2Cue: ["Toh"], loopTitle: "+ ₹24 CR KA SONNY BAKER!", loopSub: "IS BAAR DELHI KI BAARI?", loopEmoji: "fire",
    duo: { zero: "0 TROPHY", a: { n: 4, name: "RISHABH PANT", tag: "GHAR WAPSI", emoji: "house" }, b: { n: 1, name: "KL RAHUL", tag: "NAYA KAPTAAN", emoji: "crown" } } },
  facts: { title: "DC KA SAFAR", chips: [{ text: "0", label: "TROPHY", lost: true, cue: ["trophy"] }], tagline: "19 SAAL, EK BHI TROPHY NAHI", taglineCue: ["Pichhle"],
    wins: "7", winsCue: ["7"], badge: "6TH", badgeCue: ["chhathe"] },
  home: { lines: ["ARUN JAITLEY", "STADIUM"], cues: [["Arun"], ["Stadium"]] },
  xi: [
    { name: "KL Rahul", role: "WK-BAT", n: 1, cue: ["KL", 1], c: true },
    { name: "Paul Walter", role: "ALL-ROUND", n: 2, cue: ["Paul"], o: true, hold: true },
    { name: "Sameer Rizvi", role: "BAT", n: 3, cue: ["Sameer"], hold: true },
    { name: "Rishabh Pant", role: "WK-BAT", n: 4, cue: ["Rishabh", 1] },
    { name: "T. Stubbs", role: "BAT", n: 5, cue: ["Tristan"], o: true },
    { name: "David Miller", role: "FINISHER", n: 6, cue: ["David"], o: true },
    { name: "Ashutosh S.", role: "FINISHER", n: 7, cue: ["Ashutosh"] },
    { name: "Axar Patel", role: "SPIN", n: 8, cue: ["Axar"] },
    { name: "Vipraj Nigam", role: "SPIN", n: 9, cue: ["Vipraj"] },
    { name: "Auqib Nabi", role: "PACE", n: 10, cue: ["Auqib"] },
    { name: "Sonny Baker", role: "PACE", n: 11, cue: ["Sonny", 1], o: true },
    { name: "Mukesh Kumar", role: "PACE", n: 12, cue: ["Mukesh"], imp: true },
  ],
  sections: [{ label: "TOP ORDER", cue: ["Top"] }, { label: "MIDDLE ORDER", cue: ["Middle"] }, { label: "SPIN", cue: ["Spin"] }, { label: "PACE", cue: ["Pace"] }, { label: "IMPACT PLAYER", cue: ["impact"] }],
  weak: { title: "OPENING", titleCue: ["Opening"], people: [{ n: 2, name: "PAUL WALTER", cue: ["Paul"] }, { n: 3, name: "SAMEER RIZVI", cue: ["Sameer"] }],
    doom: "RAHUL KA OPENING PARTNER? PAKKA NAHI!", doomCue: ["partner"] },
  rating: { rows: [["MIDDLE ORDER", 9, ["9"], "cricket"], ["BOWLING", 8, ["8"], "zap"], ["OPENING", 6, ["6"], "bandage"]], overall: 7, preCue: ["overall"], hitCue: ["7", 1] },
  cta: { top: "₹24 CR KA BAKER...", big: "SAHI YA GALAT?", emoji: "think", askCue: ["sahi"], a: "SAHI", aEmoji: "fire", b: "GALAT", bEmoji: "cross", pillCue: ["Comment"],
    follow1: "BAAKI 5 TEAMS KI RATING", followCue: ["follow"], baakiCue: ["baaki", 1] },
  keywords: /^(19|saal|tootega|captain|kaptaan|wapsi|ghar|baari|24|crore|fast|bowler|sonny|baker|masterstroke|galti|end|rukna|kamzori|delhi|trophy|nahi|14|7|jeet|ghar|arun|jaitley|stadium|team|top|order|captain|kl|rahul|middle|rishabh|pant|tristan|stubbs|david|miller|ashutosh|sharma|spin|axar|patel|vipraj|nigam|pace|auqib|nabi|impact|mukesh|kumar|lekin|opening|paul|walter|sameer|rizvi|partner|pakka|rating|9|bowling|8|6|overall|10|sahi|galat|comment|playing|11|likho|baaki|5|follow|odds|decoded)/i,
}, words, AUDIO);

export const Reel = built.Reel;
export const durationInFrames = built.durationInFrames;

import React from "react";
import { RatingCover } from "../ipl27-kit/Cover";
export const CoverIpl27XiDc: React.FC = () => (
  <RatingCover c={{ part: 5, logo: "logos/dc.svg", bg: ["#07112E", "#0E2A6E", "#1747A6"], gold: "#EF1B23", gold2: "#FFC2C6",
    photoBg: "radial-gradient(circle at 50% 38%, #3A64C8 0%, #1C3C8C 55%, #0A1A4A 100%)",
    photos: ["players/dc/04.png", "players/dc/01.png", "players/dc/11.png"], title: "19 SAAL. 0 TROPHY.", sub: <>PANT WAPSI + <span style={{ color: "#FF8A9A" }}>KL KAPTAAN</span></>, tease: "Is baar Delhi ki baari?" }} />
);
