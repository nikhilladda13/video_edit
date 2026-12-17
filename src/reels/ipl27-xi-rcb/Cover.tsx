// Grid cover for ipl27-xi-rcb (1080x1920; key content inside the centre 3:4 crop, y 240-1680).
// Photos: official cut-outs from royalchallengers.com.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";

const HEAD = loadBarlowC("italic", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const BODY = loadKanit("italic", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const GOLD = "#E6C27A";
const GOLD2 = "#FFE3A3";
const RED = "#E0262E";
const gold = (size: number): React.CSSProperties => ({
  fontFamily: HEAD, fontWeight: 900, fontStyle: "italic", fontSize: size, lineHeight: 0.92, textTransform: "uppercase",
  background: `linear-gradient(180deg, #FFF4D6 0%, ${GOLD2} 45%, #D99A2B 100%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
  filter: "drop-shadow(0 5px 0 #3A050C) drop-shadow(0 14px 30px rgba(0,0,0,0.6))",
});

export const CoverIpl27XiRcb: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #14030A 0%, #4A0609 38%, #9E0F16 78%, #B3141B 100%)", overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 9px)" }} />
    <Img src={staticFile("logos/rcb.svg")} style={{ position: "absolute", left: 90, top: 420, width: 900, height: 900, objectFit: "contain", opacity: 0.06 }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 40% at 50% 52%, rgba(255,200,120,0.22), transparent 70%)" }} />
    {/* players */}
    <Img src={staticFile("players/rcb-full/patidar.png")} style={{ position: "absolute", left: 360, top: 560, width: 1000, height: 1500, objectFit: "contain", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6)) brightness(0.92)" }} />
    <Img src={staticFile("players/rcb-full/kohli.png")} style={{ position: "absolute", left: -300, top: 520, width: 1060, height: 1590, objectFit: "contain", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.7))" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 62%, rgba(20,3,10,0.92) 82%)" }} />
    {/* top tag */}
    <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 28px", borderRadius: 999, background: "rgba(20,3,10,0.7)", border: `3px solid ${GOLD}` }}>
        <Img src={staticFile("emoji/trophy.png")} style={{ width: 40, height: 40 }} /><Img src={staticFile("emoji/trophy.png")} style={{ width: 40, height: 40 }} />
        <span style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 32, color: GOLD2, letterSpacing: 2 }}>IPL 2027 RATING · PART 1</span>
      </div>
    </div>
    {/* headline */}
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
      <div style={gold(150)}>RCB KI XII</div>
      <div style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: "#fff", marginTop: 14, textShadow: "0 6px 20px rgba(0,0,0,0.6)" }}>
        PAGALPAN <span style={{ color: GOLD2 }}>ya</span> MASTER PLAN?
      </div>
    </div>
    {/* rating teaser */}
    <div style={{ position: "absolute", top: 1270, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "18px 44px", borderRadius: 34, background: "rgba(20,3,10,0.85)", border: `5px solid ${GOLD}`, boxShadow: `0 0 60px ${GOLD}66` }}>
        <div style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: "#fff", lineHeight: 1.05 }}>HUMARI<br />RATING</div>
        <div style={gold(170)}>?/10</div>
      </div>
    </div>
    <div style={{ position: "absolute", top: 1520, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 28px", borderRadius: 18, background: RED }}>
        <Img src={staticFile("emoji/eyes.png")} style={{ width: 44, height: 44 }} />
        <span style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: "#fff" }}>1 KAMZORI jo hat-trick rok sakti hai</span>
      </div>
    </div>
  </AbsoluteFill>
);
