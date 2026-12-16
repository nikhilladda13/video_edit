// Grid cover for ipl27-joon (1080x1920; key content inside the 3:4 crop y 240-1680, headline inside the 1:1 crop y 420-1500).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS } from "../../fonts";

const GOLD = "#F5B70A";
const RED = "#E31C3D";
const GREEN = "#22C55E";
const M = "linear-gradient(180deg, #000 80%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 12%, #000 86%, transparent 100%)";

export const CoverIpl27Joon: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #000B1F 0%, #001A3D 50%, #0B2E66 100%)", overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: 0.18, transform: "skewX(-18deg) scale(1.4)", background: `repeating-linear-gradient(90deg, ${RED} 0 46px, transparent 46px 66px, ${GOLD} 66px 70px, transparent 70px 140px)` }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 45% at 50% 100%, rgba(227,28,61,0.45), transparent 70%)" }} />
    <div style={{ position: "absolute", top: 330, left: -40, right: -40, textAlign: "center", fontFamily: DISPLAY, fontSize: 380, lineHeight: 1, color: "transparent", WebkitTextStroke: "3px rgba(245,183,10,0.35)", letterSpacing: 10 }}>JOON</div>
    <Img src={staticFile("players/ipl/joon-lsg.png")} style={{ position: "absolute", left: 140, top: 300, height: 860, WebkitMaskImage: M, maskImage: M, WebkitMaskComposite: "source-in", maskComposite: "intersect" }} />
    <Img src={staticFile("logos/lsg.png")} style={{ position: "absolute", left: 60, top: 860, width: 230 }} />
    <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "12px 30px", borderRadius: 40, border: `3px solid ${GOLD}`, background: "rgba(0,10,31,0.75)", fontFamily: FONTS.Montserrat, fontWeight: 900, fontSize: 34, color: GOLD, letterSpacing: 3 }}>
        0 IPL MATCHES <span style={{ color: "#fff" }}>·</span> SOLD FOR
      </div>
    </div>
    <div style={{ position: "absolute", top: 1100, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 230, lineHeight: 1, color: GOLD, textShadow: `0 0 50px ${GOLD}88, 0 8px 0 rgba(0,0,0,0.4)` }}>
      ₹19.75 <span style={{ fontSize: 120 }}>CR</span>
    </div>
    <div style={{ position: "absolute", top: 1360, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 24, fontFamily: FONTS.Montserrat, fontWeight: 900 }}>
      <span style={{ fontSize: 50, color: "rgba(255,255,255,0.85)" }}>BASE ₹30 L</span>
      <span style={{ fontFamily: DISPLAY, fontSize: 90, color: "#1A1030", background: GOLD, borderRadius: 18, padding: "0 22px" }}>66x</span>
      <span style={{ fontSize: 50, color: GREEN }}>▲</span>
    </div>
    <div style={{ position: "absolute", top: 1490, left: 0, right: 0, textAlign: "center", fontFamily: FONTS.Montserrat, fontWeight: 900, fontSize: 44, color: "#fff", letterSpacing: 2 }}>
      MASTERSTROKE YA OVERPAY? <Img src={staticFile("emoji/think.png")} style={{ width: 56, height: 56, verticalAlign: "middle" }} />
    </div>
  </AbsoluteFill>
);
