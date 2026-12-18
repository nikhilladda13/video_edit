// Grid cover for mi-polly (1080x1920; key content inside the centre 3:4 crop, y 240-1680).
// Photos: mumbaiindians.com (farewell, 2013 title).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const FONT = "Montserrat";
const GOLD = "#E8C15A";
const NAVY = "#061A3F";

export const CoverMiPolly: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, #030B1E 0%, ${NAVY} 40%, #0B3478 75%, #0A4DA8 100%)`, overflow: "hidden" }}>
    <Img src={staticFile("players/polly/trophy2013.jpg")} style={{ position: "absolute", left: 0, top: 240, width: 1080, height: 600, objectFit: "cover", opacity: 0.35, filter: "sepia(0.5)" }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${NAVY} 12%, transparent 20%, transparent 30%, ${NAVY} 44%)` }} />
    <Img src={staticFile("players/polly/farewell-cover.jpg")} style={{ position: "absolute", left: 140, top: 520, width: 800, height: 780, objectFit: "cover", objectPosition: "50% 15%", borderRadius: 10, border: "14px solid #FBF8F0", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", transform: "rotate(-2deg)" }} />
    <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: "#fff", letterSpacing: 2 }}>MI <span style={{ color: GOLD }}>x</span> POLLY</div>
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 108, color: GOLD, textShadow: "0 8px 0 #020817" }}>16 SAAL</div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 62%, rgba(3,11,30,0.95) 72%)" }} />
    <div style={{ position: "absolute", top: 1360, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 92, color: "#fff" }}>ALVIDA... <span style={{ color: GOLD }}>YA NAHI?</span></div>
    <div style={{ position: "absolute", top: 1490, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: NAVY, background: GOLD, padding: "12px 34px", borderRadius: 999 }}>5 TROPHY · 223 CHHAKKE · 1 TWIST</div>
    </div>
    <Img src={staticFile("brand/odds-decoded-logo.png")} style={{ position: "absolute", right: 60, top: 1610, width: 90, height: 90, objectFit: "contain" }} />
  </AbsoluteFill>
);
