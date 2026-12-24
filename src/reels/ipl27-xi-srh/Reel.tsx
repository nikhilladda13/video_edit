// Reel "ipl27-xi-srh" (@odds._.decoded): IPL 2027 Rating series, Part 9.
// XI from the page owner. Facts and sources: projects/ipl27-xi-srh/script.md. Photos: public/players/srh (01-12 = XI order).
import React from "react";
import { makeRating } from "../ipl27-kit/Rating";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-srh/captions.words.json";

export const AUDIO = "reels/ipl27-xi-srh/vo.wav";
const built = makeRating({
  id: "ipl27-xi-srh", part: 9, short: "SRH", logo: "logos/srh.svg", tiles: "players/srh",
  colors: { bg: ["#1A0A02", "#4A1C04", "#A23A06", "#E25A0C"], gold: "#FF8A1E", gold2: "#FFD3A3", dark: "#1A0A02", panel: "rgba(26,10,2,0.78)", shade: "#0C0400", photoBg: "radial-gradient(circle at 50% 38%, #F07A2A 0%, #B04410 55%, #3A1504 100%)" },
  scenes: { facts: ["Hyderabad"], home: ["Ghar"], xi: ["Ab"], weak: ["Lekin"], rating: ["Toh"], cta: ["tum"] },
  hook: { label: "AUCTION 2027 · SRH NE KHARIDA", big: "₹15.25 CR", bigCue: ["15.25"], sub: "B. YESWANTH", photo: 12, line2: "UNCAPPED LEG SPINNER PE!", line2Cue: ["leg"], a: "MASTERSTROKE?", aEmoji: "target", aCue: ["Masterstroke"], b: "JUA?", bEmoji: "think", bCue: ["jua"], loopCue: ["End"], loop2Cue: ["kamzori"] },
  facts: { title: "SRH KA SAFAR", chips: [{ text: "2016", label: "CHAMPS", cue: ["2016"] }], tagline: "2016 KI CHAMPION!", taglineCue: ["champion"], wins: "9", winsCue: ["9"], badge: "4TH", badgeCue: ["chauthe"] },
  home: { lines: ["RAJIV GANDHI", "STADIUM"], cues: [["Rajiv"], ["Stadium"]] },
  xi: [
    { name: "Abhishek S.", role: "BAT", n: 1, cue: ["Abhishek"] },
    { name: "Shai Hope", role: "WK-BAT", n: 2, cue: ["Shai"], o: true },
    { name: "Ishan Kishan", role: "BAT", n: 3, cue: ["Ishan"] },
    { name: "H. Klaasen", role: "BAT", n: 4, cue: ["Heinrich"], o: true },
    { name: "Salil Arora", role: "BAT", n: 5, cue: ["Salil"] },
    { name: "Nitish K. Reddy", role: "ALL-ROUND", n: 6, cue: ["Nitish"] },
    { name: "Aniket Verma", role: "FINISHER", n: 7, cue: ["Aniket"] },
    { name: "Pat Cummins", role: "PACE", n: 8, cue: ["Pat"], o: true, c: true },
    { name: "Harsh Dubey", role: "SPIN", n: 9, cue: ["Harsh"], hold: true },
    { name: "Nathan Ellis", role: "PACE", n: 10, cue: ["Nathan"], o: true },
    { name: "Khaleel Ahmed", role: "PACE", n: 11, cue: ["Khaleel"] },
    { name: "B. Yeswanth", role: "LEG SPIN", n: 12, cue: ["Yeswanth", 1], imp: true, hold: true },
  ],
  sections: [{ label: "TOP ORDER", cue: ["Top"] }, { label: "MIDDLE ORDER", cue: ["Phir", 1] }, { label: "FINISHING", cue: ["Finishing"] }, { label: "PACE", cue: ["Pace"] }],
  weak: { title: "SPIN", titleCue: ["Spin"], people: [{ n: 9, name: "HARSH DUBEY", cue: ["Harsh"] }, { n: 12, name: "B. YESWANTH", cue: ["Yeswanth", 1] }], doom: "DHEEMI PITCH PE WICKET KAUN LEGA?", doomCue: ["Dheemi"] },
  rating: { rows: [["BATTING", 10, ["10"], "cricket"], ["PACE", 8, ["8"], "zap"], ["SPIN", 6, ["6"], "bandage"]], overall: 8, preCue: ["overall"], hitCue: ["8", 1] },
  cta: { top: "IS BAAR...", big: "DOOSRI TROPHY?", emoji: "trophy", askCue: ["doosri"], a: "HAAN", aEmoji: "fire", b: "NAHI", bEmoji: "cross", pillCue: ["Comment"], follow1: "AAKHRI TEAM KI RATING", followCue: ["follow"], baakiCue: ["aakhri"] },
  keywords: /^(masterstroke|bailapudi|finishing|hyderabad|uncapped|heinrich|abhishek|yeswanth|champion|klaasen|stadium|mehenga|overall|khaleel|spinner|decoded|batting|kamzori|captain|playing|cummins|chauthe|comment|impact|15\.25|gandhi|rating|trophy|nitish|aakhri|sharma|dheemi|follow|aniket|nathan|doosra|wicket|doosri|kishan|reddy|lekin|kumar|crore|ahmed|harsh|dubey|salil|pitch|likho|verma|arora|rukna|ishan|rajiv|ellis|order|shai|spin|2016|jeet|hope|odds|ghar|team|pace|ipl|jua|pat|leg|top|end|10|11|14|9|6|8)/i,
}, words, AUDIO);

export const Reel = built.Reel;
export const durationInFrames = built.durationInFrames;

const COL = { bg: ["#1A0A02", "#4A1C04", "#A23A06", "#E25A0C"], gold: "#FF8A1E", gold2: "#FFD3A3", dark: "#1A0A02", panel: "rgba(26,10,2,0.78)", shade: "#0C0400", photoBg: "radial-gradient(circle at 50% 38%, #F07A2A 0%, #B04410 55%, #3A1504 100%)" };
export const CoverIpl27XiSrh: React.FC = () => (
  <RatingCover c={{ part: 9, logo: "logos/srh.svg", bg: [COL.bg[0], COL.bg[1], COL.bg[2]], gold: COL.gold, gold2: COL.gold2, photoBg: COL.photoBg,
    photos: ["players/srh/04.png", "players/srh/12.png", "players/srh/08.png"], title: "₹15.25 CR UNCAPPED PE!", sub: <>LEG SPINNER: MASTERSTROKE? YA <span style={{ color: "#FFB27A" }}>JUA?</span></> }} />
);
