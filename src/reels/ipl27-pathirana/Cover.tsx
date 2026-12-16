// Grid cover for ipl27-pathirana (1080x1920; key content inside the centre 3:4 crop y 240-1680, title also inside the 1:1 crop y 420-1500).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS } from "../../fonts";

const GOLD = "#F7C948";
const GOLD2 = "#FFE08A";
const RED = "#E5243B";

export const CoverIpl27Pathirana: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #05071A 0%, #0D1450 50%, #004BA0 100%)", overflow: "hidden" }}>
    {[-1, 1].map((s) => (
      <div key={s} style={{ position: "absolute", top: -200, left: s < 0 ? -140 : 620, width: 600, height: 2300, transformOrigin: "50% 0",
        transform: `rotate(${s * 18}deg)`, background: "linear-gradient(180deg, rgba(255,236,170,0.22), transparent 70%)",
        clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)", filter: "blur(6px)" }} />
    ))}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 40% at 50% 55%, rgba(247,201,72,0.25), transparent 70%)" }} />
    {/* top line */}
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 30px", borderRadius: 40, border: `3px solid ${GOLD}`,
        background: "rgba(5,7,26,0.7)", fontFamily: FONTS.Montserrat, fontWeight: 900, fontSize: 34, color: GOLD, letterSpacing: 3 }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: RED }} /> IPL AUCTION 2027
      </div>
    </div>
    {/* player, big, fading into the floor */}
    <Img src={staticFile("players/ipl/pathirana.png")} style={{ position: "absolute", width: 1150, height: 1150, left: -35, top: 330,
      WebkitMaskImage: "linear-gradient(180deg, #000 58%, transparent 80%)", maskImage: "linear-gradient(180deg, #000 58%, transparent 80%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 50%, rgba(5,7,26,0.85) 72%)" }} />
    {/* price + title */}
    <div style={{ position: "absolute", top: 1000, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 290, lineHeight: 1,
      color: GOLD, textShadow: `0 0 50px ${GOLD}99, 0 8px 0 rgba(0,0,0,0.4)` }}>₹28 CR</div>
    <div style={{ position: "absolute", top: 1285, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 104, lineHeight: 1, color: "#fff",
      textShadow: "0 4px 24px rgba(0,0,0,0.7)" }}>SABSE MEHENGA!</div>
    <div style={{ position: "absolute", top: 1405, left: 0, right: 0, textAlign: "center", fontFamily: FONTS.Montserrat, fontWeight: 800, fontSize: 40,
      color: GOLD2, letterSpacing: 2 }}>SIRF 1 MATCH KHELA THA 😳</div>
    {/* SOLD stamp */}
    <div style={{ position: "absolute", top: 860, right: 50, transform: "rotate(-14deg)", fontFamily: DISPLAY, fontSize: 110, color: RED,
      border: `10px solid ${RED}`, borderRadius: 22, padding: "0 30px", background: "rgba(10,0,10,0.35)", letterSpacing: 6, boxShadow: `0 0 40px ${RED}66` }}>SOLD</div>
  </AbsoluteFill>
);
