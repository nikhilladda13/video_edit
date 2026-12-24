// Reel "ipl27-xi-pbks" (@odds._.decoded): IPL 2027 Rating series, Part 10.
// XI from the page owner. Facts and sources: projects/ipl27-xi-pbks/script.md. Photos: public/players/pbks (01-12 = XI order).
import React from "react";
import { makeRating } from "../ipl27-kit/Rating";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-pbks/captions.words.json";

export const AUDIO = "reels/ipl27-xi-pbks/vo.wav";
const built = makeRating({
  id: "ipl27-xi-pbks", part: 10, short: "PBKS", logo: "logos/pbks.svg", tiles: "players/pbks",
  colors: { bg: ["#2A0306", "#6E0B12", "#B5141E", "#D81E28"], gold: "#E8C26A", gold2: "#FBE6B5", dark: "#2A0306", panel: "rgba(42,3,6,0.78)", shade: "#140102", photoBg: "radial-gradient(circle at 50% 38%, #E04A50 0%, #A0141C 55%, #3A0408 100%)" },
  scenes: { facts: ["Punjab"], home: ["Ghar"], xi: ["Ab"], weak: ["Lekin"], rating: ["Toh"], cta: ["tum"] },
  hook: { label: "PUNJAB KINGS · IPL HISTORY", big: "2 FINAL", bigCue: ["Do"], sub: "DONO BAAR HAAR!", photo: 4, line2: "AUCTION: BOULT ₹5.2 CR", line2Cue: ["auction"], a: "IS BAAR TROPHY?", aEmoji: "trophy", aCue: ["Kya"], b: "PHIR HAAR?", bEmoji: "cross", bCue: ["trophy"], loopCue: ["End"], loop2Cue: ["kamzori"] },
  facts: { title: "PBKS KA SAFAR", chips: [{ text: "2014", label: "FINAL", lost: true, cue: ["2014"] }, { text: "2025", label: "FINAL", lost: true, cue: ["2025"] }], tagline: "2 FINAL, 0 TROPHY", taglineCue: ["haar", 2], wins: "7", winsCue: ["7"], badge: "5TH · OUT", badgeCue: ["5th"] },
  home: { lines: ["MAHARAJA YADAVINDRA", "SINGH STADIUM"], cues: [["Maharaja"], ["Singh"]] },
  xi: [
    { name: "Priyansh Arya", role: "BAT", n: 1, cue: ["Priyansh"] },
    { name: "Prabhsimran S.", role: "WK-BAT", n: 2, cue: ["Prabhsimran"], wk: true },
    { name: "Cooper Connolly", role: "ALL-ROUND", n: 3, cue: ["Cooper"], o: true },
    { name: "Shreyas Iyer", role: "BAT", n: 4, cue: ["Shreyas"], c: true },
    { name: "Hardik Pandya", role: "ALL-ROUND", n: 5, cue: ["Hardik"] },
    { name: "Marcus Stoinis", role: "ALL-ROUND", n: 6, cue: ["Marcus"], o: true },
    { name: "Shashank Singh", role: "FINISHER", n: 7, cue: ["Shashank"] },
    { name: "A. Omarzai", role: "ALL-ROUND", n: 8, cue: ["Azmatullah"], o: true },
    { name: "Harpreet Brar", role: "SPIN", n: 9, cue: ["Harpreet"], hold: true },
    { name: "Gurnoor Brar", role: "PACE", n: 10, cue: ["Gurnoor"], hold: true },
    { name: "Trent Boult", role: "PACE", n: 11, cue: ["Trent", 1], o: true },
    { name: "Y. Chahal", role: "SPIN", n: 12, cue: ["Yuzvendra"], imp: true },
  ],
  sections: [{ label: "TOP ORDER", cue: ["Top"] }, { label: "MIDDLE ORDER", cue: ["Middle"] }, { label: "BOWLING", cue: ["Bowling"] }, { label: "IMPACT PLAYER", cue: ["impact"] }],
  weak: { title: "BOWLING", titleCue: ["Bowling", 1], people: [{ n: 9, name: "HARPREET BRAR", cue: ["Harpreet"] }, { n: 10, name: "GURNOOR BRAR", cue: ["Gurnoor"] }], doom: "BOULT KE ALAWA DEATH OVER KAUN?", doomCue: ["alawa"] },
  rating: { rows: [["BATTING", 10, ["10"], "cricket"], ["ALL-ROUND", 9, ["9"], "zap"], ["BOWLING", 6, ["6"], "bandage"]], overall: 7, preCue: ["overall"], hitCue: ["7", 1] },
  cta: { top: "PUNJAB KI PEHLI TROPHY...", big: "IS BAAR?", emoji: "trophy", askCue: ["pehli"], a: "HAAN", aEmoji: "fire", b: "NAHI", bEmoji: "cross", pillCue: ["Comment"], follow1: "10/10 TEAMS KI RATING POORI!", followCue: ["follow"], baakiCue: ["Saari"] },
  keywords: /^(prabhsimran|all\-round|azmatullah|yadavindra|yuzvendra|harpreet|priyansh|maharaja|shashank|connolly|playing|gurnoor|playoff|stoinis|decoded|auction|stadium|omarzai|comment|bowling|batting|overall|kamzori|captain|shreyas|impact|rating|marcus|chahal|trophy|cooper|punjab|middle|series|follow|pandya|hardik|singh|pehli|rukna|alawa|final|saari|lekin|death|crore|likho|trent|boult|bahar|order|2025|brar|jeet|ghar|odds|5\.2|2014|team|arya|over|iyer|haar|dono|top|5th|end|14|do|10|11|9|6|7)/i,
}, words, AUDIO);

export const Reel = built.Reel;
export const durationInFrames = built.durationInFrames;

const COL = { bg: ["#2A0306", "#6E0B12", "#B5141E", "#D81E28"], gold: "#E8C26A", gold2: "#FBE6B5", dark: "#2A0306", panel: "rgba(42,3,6,0.78)", shade: "#140102", photoBg: "radial-gradient(circle at 50% 38%, #E04A50 0%, #A0141C 55%, #3A0408 100%)" };
export const CoverIpl27XiPbks: React.FC = () => (
  <RatingCover c={{ part: 10, logo: "logos/pbks.svg", bg: [COL.bg[0], COL.bg[1], COL.bg[2]], gold: COL.gold, gold2: COL.gold2, photoBg: COL.photoBg,
    photos: ["players/pbks/05.png", "players/pbks/04.png", "players/pbks/11.png"], title: "2 FINAL, 0 TROPHY!", sub: <>KYA <span style={{ color: "#FBE6B5" }}>2027</span> MEIN PEHLI TROPHY?</> }} />
);
