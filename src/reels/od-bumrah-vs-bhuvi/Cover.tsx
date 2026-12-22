// Grid cover for od-bumrah-vs-bhuvi (1080x1920; key content inside the centre 3:4 crop, y 240-1680).
// Photos: official MI and RCB cut-outs (public/players/mi-full/bumrah.png, public/players/rcb/10.png).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";

const COND = loadBarlowC("normal", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const BODY = loadKanit("normal", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const INK = "#0E1220";
const BLUE = "#1C4FB0";
const RED = "#C8102E";
const GOLD = "#FFC53D";

export const CoverOdBumrahVsBhuvi: React.FC = () => (
  <AbsoluteFill style={{ background: "#DDEDE3" }}>
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(14,18,32,0.07) 2px, transparent 2px)", backgroundSize: "26px 26px" }} />
    <div style={{ position: "absolute", left: 0, top: 560, width: 540, height: 900, background: `repeating-linear-gradient(135deg, ${BLUE} 0 22px, #2F6BE0 22px 44px)` }} />
    <div style={{ position: "absolute", left: 540, top: 560, width: 540, height: 900, background: `repeating-linear-gradient(135deg, ${RED} 0 22px, #E23A4E 22px 44px)` }} />
    <Img src={staticFile("players/bvb/bum1.png")} style={{ position: "absolute", left: 0, top: 600, width: 540, height: 860, objectFit: "cover", objectPosition: "50% 0%" }} />
    <Img src={staticFile("players/rcb/10.png")} style={{ position: "absolute", left: 560, top: 640, width: 520, height: 820, objectFit: "cover", objectPosition: "50% 0%" }} />
    <div style={{ position: "absolute", left: 0, top: 1380, width: 1080, height: 300, background: `linear-gradient(0deg, ${INK} 55%, ${INK}00)` }} />
    <div style={{ position: "absolute", top: 250, left: 0, width: 1080, textAlign: "center" }}>
      <span style={{ display: "inline-block", padding: "10px 28px", borderRadius: 40, background: INK, color: "#fff", fontFamily: BODY, fontWeight: 800, fontSize: 36, letterSpacing: 2 }}>IPL PACE KING · 5 ROUNDS</span>
      <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 170, lineHeight: 0.95, color: INK, marginTop: 14 }}>
        <span style={{ color: BLUE }}>BUMRAH</span> <span style={{ fontSize: 110 }}>vs</span> <span style={{ color: RED }}>BHUVI</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 540 - 70, top: 900, width: 140, height: 140, borderRadius: 70, background: GOLD, border: `8px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontWeight: 900, fontSize: 70, color: INK }}>VS</div>
    <div style={{ position: "absolute", top: 1450, left: 0, width: 1080, textAlign: "center", fontFamily: COND, fontWeight: 900, fontSize: 104, lineHeight: 1, color: "#fff" }}>
      BHUVI: <span style={{ color: GOLD }}>+39 WICKETS</span>
      <div style={{ fontFamily: BODY, fontWeight: 900, fontSize: 50, color: "#fff", marginTop: 8 }}>phir bhi king Bumrah? 👑</div>
    </div>
  </AbsoluteFill>
);
