// Cover for od-no1-tie: Abhishek (India kit) = Farhan (Pakistan kit), Kishan one point back. Key content inside y 240-1680.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";

const FONT = loadFont("normal", { weights: ["800", "900"] }).fontFamily;
const DISP = loadAnton().fontFamily;
const GOLD = "#FFC93C";
const pic = (w: string) => staticFile(`reels/od-no1-tie/players/${w}.png`);
const Card: React.FC<{ w: string; name: string; c1: string; c2: string; flag: string; size: number }> = ({ w, name, c1, c2, flag, size }) => (
  <div style={{ width: size, height: size * 1.15, borderRadius: 36, overflow: "hidden", position: "relative", background: `linear-gradient(160deg, ${c1}, ${c2})`, border: "6px solid rgba(255,255,255,0.4)", boxShadow: `0 20px 60px ${c1}99` }}>
    <Img src={pic(w)} style={{ position: "absolute", width: size * 1.05, left: "50%", transform: "translateX(-50%)", bottom: size * 0.2 }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: size * 0.22, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
      <Img src={staticFile(flag)} style={{ width: size * 0.12, height: size * 0.12 }} />
      <span style={{ fontFamily: DISP, fontSize: size * 0.11, color: "#fff" }}>{name}</span>
    </div>
  </div>
);
export const CoverOdNo1Tie: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 20% 35%, #1C5BD677 0%, transparent 70%), radial-gradient(70% 50% at 80% 35%, #0F8A3C77 0%, transparent 70%), #060B1E", alignItems: "center", justifyContent: "space-between", padding: "290px 0 300px", boxSizing: "border-box" }}>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 4, color: "#fff", background: "rgba(255,255,255,0.1)", borderRadius: 40, padding: "10px 30px" }}>ICC T20I RANKING</div>
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <Card w="abhishek" name="ABHISHEK" c1="#1C5BD6" c2="#0B2F86" flag="emoji/flag-in.png" size={400} />
      <Card w="farhan" name="FARHAN" c1="#0F8A3C" c2="#064D22" flag="emoji/flag-pk.png" size={400} />
    </div>
    <div style={{ fontFamily: DISP, fontSize: 220, lineHeight: 0.9, color: GOLD, textShadow: `0 0 40px ${GOLD}88` }}>883 = 883</div>
    <div style={{ fontFamily: DISP, fontSize: 92, lineHeight: 1, color: "#fff", textAlign: "center" }}>INDIA vs PAKISTAN<br />par No.3 pe kaun? 😳</div>
  </AbsoluteFill>
);
