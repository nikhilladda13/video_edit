// Reel "ipl27-xi-kkr" (@odds._.decoded): IPL 2027 Rating series, Part 6.
// XI from the page owner. Facts and sources: projects/ipl27-xi-kkr/script.md. Photos: public/players/kkr (01-12 = XI order).
import React from "react";
import { makeRating } from "../ipl27-kit/Rating";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-kkr/captions.words.json";

export const AUDIO = "reels/ipl27-xi-kkr/vo.wav";
const built = makeRating({
  id: "ipl27-xi-kkr", part: 6, short: "KKR", logo: "logos/kkr.svg", tiles: "players/kkr",
  colors: { bg: ["#1A0B33", "#3A1D6E", "#5B2F9E", "#6E3DB8"], gold: "#F2C14E", gold2: "#FBE3A1", dark: "#1A0B33", panel: "rgba(26,11,51,0.75)", shade: "#0B0418", photoBg: "radial-gradient(circle at 50% 38%, #7A4FC4 0%, #4A2588 55%, #1F0E40 100%)" },
  scenes: { facts: ["KKR"], home: ["Ghar"], xi: ["Ab"], weak: ["Lekin", 1], rating: ["Toh"], cta: ["tum"] },
  hook: { label: "AUCTION 2027 · KKR NE KHARIDA", big: "₹14 CR", bigCue: ["14"], sub: "BEN STOKES", photo: 1, line2: "AUR SEEDHE CAPTAINCY!", line2Cue: ["captaincy"], a: "MASTERSTROKE?", aEmoji: "target", aCue: ["Masterstroke"], b: "BADA RISK?", bEmoji: "think", bCue: ["risk"], loopCue: ["End"], loop2Cue: ["kamzori"] },
  facts: { title: "KKR KA SAFAR", chips: [{ text: "2012", label: "CHAMPS", cue: ["2012"] }, { text: "2014", label: "CHAMPS", cue: ["2014"] }, { text: "2024", label: "CHAMPS", cue: ["2024"] }], tagline: "3 BAAR CHAMPION!", taglineCue: ["champion"], wins: "6", winsCue: ["6"], badge: "7TH", badgeCue: ["saatve"] },
  home: { lines: ["EDEN", "GARDENS"], cues: [["Eden"], ["Gardens"]] },
  xi: [
    { name: "Ben Stokes", role: "ALL-ROUND", n: 1, cue: ["Ben", 1], o: true, c: true },
    { name: "Finn Allen", role: "BAT", n: 2, cue: ["Finn"], o: true },
    { name: "A. Raghuvanshi", role: "WK-BAT", n: 3, cue: ["Angkrish"], wk: true },
    { name: "Cameron Green", role: "ALL-ROUND", n: 4, cue: ["Cameron"], o: true },
    { name: "Nehal Wadhera", role: "BAT", n: 5, cue: ["Nehal"] },
    { name: "Rinku Singh", role: "FINISHER", n: 6, cue: ["Rinku"] },
    { name: "Ramandeep S.", role: "FINISHER", n: 7, cue: ["Ramandeep"] },
    { name: "Sunil Narine", role: "SPIN", n: 8, cue: ["Sunil"], o: true },
    { name: "Anukul Roy", role: "SPIN", n: 9, cue: ["Anukul"] },
    { name: "Harshit Rana", role: "PACE", n: 10, cue: ["Harshit"], hold: true },
    { name: "Varun C.", role: "SPIN", n: 11, cue: ["Varun"] },
    { name: "Kartik Tyagi", role: "PACE", n: 12, cue: ["Kartik"], imp: true, hold: true },
  ],
  sections: [{ label: "TOP ORDER", cue: ["Top"] }, { label: "MIDDLE ORDER", cue: ["Phir"] }, { label: "FINISHING", cue: ["Finishing"] }, { label: "SPIN", cue: ["Spin"] }],
  weak: { title: "PACE", titleCue: ["Pace"], people: [{ n: 10, name: "HARSHIT RANA", cue: ["Harshit"] }, { n: 12, name: "KARTIK TYAGI", cue: ["Kartik"] }], doom: "1 BHI VIDESHI FAST BOWLER NAHI!", doomCue: ["videshi"] },
  rating: { rows: [["SPIN", 10, ["10"], "cricket"], ["BATTING", 8, ["8"], "zap"], ["PACE", 5, ["5"], "bandage"]], overall: 7, preCue: ["overall"], hitCue: ["7"] },
  cta: { top: "IS BAAR...", big: "CHAUTHI TROPHY?", emoji: "trophy", askCue: ["chauthi"], a: "HAAN", aEmoji: "fire", b: "NAHI", bEmoji: "cross", pillCue: ["Comment"], follow1: "BAAKI 4 TEAMS KI RATING", followCue: ["follow"], baakiCue: ["baaki"] },
  keywords: /^(chakravarthy|masterstroke|raghuvanshi|specialist|finishing|ramandeep|captaincy|champion|angkrish|videshi|playing|cameron|wadhera|gardens|decoded|chauthi|comment|batting|overall|kamzori|harshit|captain|impact|rating|trophy|kartik|bowler|saatve|follow|anukul|narine|stokes|season|singh|rukna|rinku|allen|varun|lekin|nehal|crore|likho|green|baaki|tyagi|sunil|order|rana|jeet|finn|spin|odds|ghar|2014|nahi|risk|2024|team|pace|2012|fast|eden|top|ben|end|roy|kkr|11|10|14|8|6|7|4|5|3)/i,
}, words, AUDIO);

export const Reel = built.Reel;
export const durationInFrames = built.durationInFrames;

const COL = { bg: ["#1A0B33", "#3A1D6E", "#5B2F9E", "#6E3DB8"], gold: "#F2C14E", gold2: "#FBE3A1", dark: "#1A0B33", panel: "rgba(26,11,51,0.75)", shade: "#0B0418", photoBg: "radial-gradient(circle at 50% 38%, #7A4FC4 0%, #4A2588 55%, #1F0E40 100%)" };
export const CoverIpl27XiKkr: React.FC = () => (
  <RatingCover c={{ part: 6, logo: "logos/kkr.svg", bg: [COL.bg[0], COL.bg[1], COL.bg[2]], gold: COL.gold, gold2: COL.gold2, photoBg: COL.photoBg,
    photos: ["players/kkr/04.png", "players/kkr/01.png", "players/kkr/06.png"], title: "₹14 CR + CAPTAINCY!", sub: <>STOKES: MASTERSTROKE? YA <span style={{ color: "#FF8A9A" }}>BADA RISK?</span></> }} />
);
