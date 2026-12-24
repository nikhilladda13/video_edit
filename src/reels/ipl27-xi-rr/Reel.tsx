// Reel "ipl27-xi-rr" (@odds._.decoded): IPL 2027 Rating series, Part 8.
// XI from the page owner. Facts and sources: projects/ipl27-xi-rr/script.md. Photos: public/players/rr (01-12 = XI order).
import React from "react";
import { makeRating } from "../ipl27-kit/Rating";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-rr/captions.words.json";

export const AUDIO = "reels/ipl27-xi-rr/vo.wav";
const built = makeRating({
  id: "ipl27-xi-rr", part: 8, short: "RR", logo: "logos/rr.svg", logoDark: true, tiles: "players/rr",
  colors: { bg: ["#14093A", "#2A1A7A", "#3B2AA8", "#E0458E"], gold: "#FF5FA8", gold2: "#FFC4E0", dark: "#14093A", panel: "rgba(20,9,58,0.75)", shade: "#09041C", photoBg: "radial-gradient(circle at 50% 38%, #5B4AD0 0%, #2E1F8C 55%, #140A44 100%)" },
  scenes: { facts: ["Rajasthan"], home: ["Ghar"], xi: ["Ab"], weak: ["Lekin"], rating: ["Toh", 1], cta: ["tum"] },
  hook: { label: "AUCTION 2027 · RR NE KHARIDA", big: "₹15 CR", bigCue: ["15"], sub: "NAHID RANA", photo: 11, line2: "+ ₹7.2 CR JAMES COLES", line2Cue: ["7.2"], a: "MASTERSTROKE?", aEmoji: "target", aCue: ["Masterstroke"], b: "GALTI?", bEmoji: "cross", bCue: ["galti"], loopCue: ["End"], loop2Cue: ["kamzori"] },
  facts: { title: "RR KA SAFAR", chips: [{ text: "2008", label: "CHAMPS", cue: ["2008"] }], tagline: "PEHLE HI IPL MEIN CHAMPION!", taglineCue: ["champion"], wins: "8", winsCue: ["8"], badge: "3RD", badgeCue: ["teesre"] },
  home: { lines: ["SAWAI MANSINGH", "STADIUM"], cues: [["Sawai"], ["Stadium"]] },
  xi: [
    { name: "V. Sooryavanshi", role: "BAT", n: 1, cue: ["Vaibhav"] },
    { name: "Y. Jaiswal", role: "BAT", n: 2, cue: ["Yashasvi"] },
    { name: "Dhruv Jurel", role: "WK-BAT", n: 3, cue: ["Dhruv"], wk: true },
    { name: "Riyan Parag", role: "ALL-ROUND", n: 4, cue: ["Riyan"], c: true },
    { name: "D. Ferreira", role: "WK-BAT", n: 5, cue: ["Donovan"], o: true, hold: true },
    { name: "James Coles", role: "ALL-ROUND", n: 6, cue: ["James", 1], o: true, hold: true },
    { name: "R. Jadeja", role: "ALL-ROUND", n: 7, cue: ["Ravindra"] },
    { name: "Jofra Archer", role: "PACE", n: 8, cue: ["Jofra"], o: true },
    { name: "Md. Shami", role: "PACE", n: 9, cue: ["Mohammad"] },
    { name: "Yash Punja", role: "BOWLER", n: 10, cue: ["Yash"] },
    { name: "Nahid Rana", role: "PACE", n: 11, cue: ["Nahid", 1], o: true },
    { name: "Brijesh Sharma", role: "ALL-ROUND", n: 12, cue: ["Brijesh"], imp: true },
  ],
  sections: [{ label: "TOP ORDER", cue: ["Top"] }, { label: "ALL-ROUNDER", cue: ["All-rounder"] }, { label: "BOWLING", cue: ["Bowling"] }, { label: "IMPACT PLAYER", cue: ["impact"] }],
  weak: { title: "MIDDLE ORDER", titleCue: ["Middle"], people: [{ n: 5, name: "DONOVAN FERREIRA", cue: ["Donovan"] }, { n: 6, name: "JAMES COLES", cue: ["James", 1] }], doom: "TOP 4 GIRE, TOH MATCH KAUN BACHAYEGA?", doomCue: ["chaar"] },
  rating: { rows: [["TOP ORDER", 10, ["10"], "cricket"], ["BOWLING", 9, ["9"], "zap"], ["MIDDLE ORDER", 6, ["6"], "bandage"]], overall: 8, preCue: ["overall"], hitCue: ["8", 1] },
  cta: { top: "IS BAAR...", big: "DOOSRI TROPHY?", emoji: "trophy", askCue: ["doosri"], a: "HAAN", aEmoji: "fire", b: "NAHI", bEmoji: "cross", pillCue: ["Comment"], follow1: "BAAKI 2 TEAMS KI RATING", followCue: ["follow"], baakiCue: ["baaki"] },
  keywords: /^(sooryavanshi|all\-rounder|masterstroke|bangladeshi|rajasthan|bachayega|ravindra|yashasvi|ferreira|mansingh|mohammad|champion|brijesh|playing|decoded|donovan|jaiswal|stadium|comment|vaibhav|bowling|overall|kamzori|captain|impact|rating|jadeja|trophy|archer|middle|bowler|doosri|follow|teesre|sharma|rukna|parag|dhruv|punja|riyan|jofra|lekin|chaar|galti|nahid|crore|likho|coles|james|shami|baaki|sawai|jurel|order|rana|kaun|jeet|ghar|odds|7\.2|2008|team|fast|yash|top|end|ipl|15|11|10|14|2|8|9|6)/i,
}, words, AUDIO);

export const Reel = built.Reel;
export const durationInFrames = built.durationInFrames;

const COL = { bg: ["#14093A", "#2A1A7A", "#3B2AA8", "#E0458E"], gold: "#FF5FA8", gold2: "#FFC4E0", dark: "#14093A", panel: "rgba(20,9,58,0.75)", shade: "#09041C", photoBg: "radial-gradient(circle at 50% 38%, #5B4AD0 0%, #2E1F8C 55%, #140A44 100%)" };
export const CoverIpl27XiRr: React.FC = () => (
  <RatingCover c={{ part: 8, logo: "logos/rr.svg", bg: [COL.bg[0], COL.bg[1], COL.bg[2]], gold: COL.gold, gold2: COL.gold2, photoBg: COL.photoBg,
    photos: ["players/rr/02.png", "players/rr/01.png", "players/rr/08.png"], title: "₹15 CR + ₹7.2 CR!", sub: <>NAHID & COLES: MASTERSTROKE? YA <span style={{ color: "#FF8A9A" }}>GALTI?</span></> }} />
);
