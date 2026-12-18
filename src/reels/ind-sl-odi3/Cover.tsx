// Grid cover for ind-sl-odi3 (1080x1920; key content inside the centre 3:4 crop, y 240-1680).
// Photos: Cricbuzz player headshots (background removed).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const FONT = "Montserrat";
const GOLD = "#FFBE29";
const RED = "#E31C3D";
const NAVY = "#0A2350";

export const CoverIndSlOdi3: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #040D20 0%, #0A2350 40%, #123C80 75%, #1B4F9E 100%)", overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 35% at 50% 62%, rgba(255,190,41,0.25), transparent 70%)" }} />
    <Img src={staticFile("players/rohit.png")} style={{ position: "absolute", left: -170, top: 760, width: 760, height: 760, objectFit: "contain", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }} />
    <Img src={staticFile("players/kmendis.png")} style={{ position: "absolute", left: 490, top: 760, width: 760, height: 760, objectFit: "contain", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }} />
    <div style={{ position: "absolute", left: 470, top: 1000, width: 140, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 90, color: "#fff", textShadow: "0 8px 24px rgba(0,0,0,0.7)" }}>VS</div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 66%, rgba(4,13,32,0.96) 80%, #040D20 88%)" }} />
    <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 30px", borderRadius: 999, background: "rgba(4,13,32,0.75)", border: `3px solid ${GOLD}` }}>
        <Img src={staticFile("emoji/flag-in.png")} style={{ width: 46, height: 46 }} />
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: "#fff", letterSpacing: 2 }}>3RD ODI · DECIDER · 1-1</span>
        <Img src={staticFile("emoji/flag-lk.png")} style={{ width: 46, height: 46 }} />
      </div>
    </div>
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, color: GOLD, letterSpacing: -4, lineHeight: 1, textShadow: "0 8px 0 #040D20, 0 18px 40px rgba(0,0,0,0.6)" }}>PEHLI BAAR?</div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#fff", marginTop: 18, lineHeight: 1.2, textShadow: "0 6px 20px rgba(0,0,0,0.6)" }}>
        SRI LANKA KI INDIA MEIN<br />PEHLI SERIES JEET?
      </div>
    </div>
    <div style={{ position: "absolute", top: 1380, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 34px", borderRadius: 20, background: RED, boxShadow: "0 0 50px rgba(227,28,61,0.6)" }}>
        <Img src={staticFile("emoji/eyes.png")} style={{ width: 52, height: 52 }} />
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: "#fff" }}>INDIA KI 1 KAMZORI</span>
      </div>
    </div>
    <div style={{ position: "absolute", top: 1530, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 38, color: NAVY, background: "#fff", padding: "10px 30px", borderRadius: 999 }}>KAL · 2 PM · AHMEDABAD</div>
    </div>
    <div style={{ position: "absolute", top: 1650, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
      <div style={{ height: 70, width: 96, borderRadius: 14, overflow: "hidden", border: `3px solid ${GOLD}`, background: "#000" }}>
        <Img src={staticFile("brand/od-mark.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: GOLD }}>@odds._.decoded</span>
    </div>
  </AbsoluteFill>
);
