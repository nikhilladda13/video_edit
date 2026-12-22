// Grid cover for od-bumrah-vs-bhuvi, pop-art poster look matching the reel (key content in the centre 3:4 crop, y 240-1680).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadScript } from "@remotion/google-fonts/GreatVibes";

const HEAD = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const BODY = loadArchivo("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const SCRIPT = loadScript("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const RED = "#E4232B", YEL = "#FFD21F", BLUE = "#1E62B0", KEY = "#141414", PAPER = "#F8F2E2";
const dots = (c: string, size: number, r: number) => ({ backgroundImage: `radial-gradient(${c} ${r}px, transparent ${r + 0.6}px)`, backgroundSize: `${size}px ${size}px` });

const Card: React.FC<{ side: "B" | "H"; x: number; rot: number }> = ({ side, x, rot }) => {
  const col = side === "B" ? BLUE : RED;
  return (
    <div style={{ position: "absolute", left: x, top: 620, width: 430, height: 560, transform: `rotate(${rot}deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: YEL, border: `7px solid ${KEY}`, transform: "translate(12px,12px)" }} />
      <div style={{ position: "absolute", inset: 0, border: `8px solid ${KEY}`, overflow: "hidden", background: col, ...dots(side === "B" ? "#3E86E0" : "#FF5A60", 24, 6.5) }}>
        <Img src={staticFile(`players/bvb/${side === "B" ? "bum1c" : "bhu1"}.png`)} style={{ position: "absolute", left: 0, top: 20, width: "100%", height: "104%", objectFit: "cover", objectPosition: "50% 0%" }} />
      </div>
      <div style={{ position: "absolute", left: 14, bottom: -24, padding: "4px 18px", background: PAPER, border: `6px solid ${KEY}`, fontFamily: HEAD, fontSize: 60, color: col, transform: "rotate(-3deg)" }}>{side === "B" ? "BUMRAH" : "BHUVI"}</div>
    </div>
  );
};

export const CoverOdBumrahVsBhuvi: React.FC = () => (
  <AbsoluteFill style={{ background: PAPER }}>
    <AbsoluteFill style={dots("rgba(20,20,20,0.08)", 18, 2.2)} />
    <div style={{ position: "absolute", top: 270, left: 0, width: 1080, textAlign: "center" }}>
      <span style={{ display: "inline-block", padding: "8px 26px", background: PAPER, border: `5px solid ${KEY}`, boxShadow: `8px 8px 0 ${BLUE}`, fontFamily: BODY, fontSize: 38, color: KEY, letterSpacing: 2, transform: "rotate(-2deg)" }}>IPL PACE KING · 5 ROUNDS</span>
      <div style={{ fontFamily: HEAD, fontSize: 118, lineHeight: 1.02, whiteSpace: "nowrap", color: YEL, WebkitTextStroke: `6px ${KEY}`, paintOrder: "stroke fill", textShadow: `8px 8px 0 ${RED}`, marginTop: 14 }}>
        BHUVI: <span style={{ color: RED, textShadow: `8px 8px 0 ${KEY}` }}>+39</span> WICKETS
      </div>
    </div>
    <Card side="B" x={70} rot={-3} />
    <Card side="H" x={565} rot={3} />
    <div style={{ position: "absolute", left: 540 - 75, top: 800, width: 150, height: 150, borderRadius: 75, background: YEL, border: `8px solid ${KEY}`, boxShadow: `6px 6px 0 ${KEY}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontSize: 70, color: KEY, zIndex: 5 }}>VS</div>
    <div style={{ position: "absolute", top: 1290, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "10px 34px", background: BLUE, border: `7px solid ${KEY}`, boxShadow: `10px 10px 0 ${KEY}`, transform: "rotate(-3deg)", fontFamily: HEAD, fontSize: 92, whiteSpace: "nowrap", color: YEL, WebkitTextStroke: `4px ${KEY}`, paintOrder: "stroke fill" }}>PHIR BHI KING BUMRAH?</div>
    </div>
    <div style={{ position: "absolute", top: 1500, left: 0, width: 1080, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
      <Img src={staticFile("brand/od-round.png")} style={{ width: 64, height: 64, borderRadius: 32 }} />
      <span style={{ fontFamily: SCRIPT, fontSize: 58, color: KEY }}>@odds._.decoded</span>
    </div>
  </AbsoluteFill>
);
