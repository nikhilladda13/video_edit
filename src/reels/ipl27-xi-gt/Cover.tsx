// Grid cover for ipl27-xi-gt (1080x1920; key content inside the centre 3:4 crop, y 240-1680).
// Photos: official cut-outs from gujarattitansipl.com.
import React from "react";
import { brand as PAGE } from "../../brand";
const HANDLE = PAGE.handle;
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";

const HEAD = loadBarlowC("italic", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const BODY = loadKanit("italic", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const GOLD = "#E2C275";
const GOLD2 = "#F5E3A8";
const RED = "#E0262E";
const DARK = "#06122B";
const gold = (size: number): React.CSSProperties => ({
  fontFamily: HEAD, fontWeight: 900, fontStyle: "italic", fontSize: size, lineHeight: 0.92, textTransform: "uppercase",
  background: `linear-gradient(180deg, #FFF4D6 0%, ${GOLD2} 45%, #D99A2B 100%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
  filter: "drop-shadow(0 5px 0 #020818) drop-shadow(0 14px 30px rgba(0,0,0,0.6))",
});

export const CoverIpl27XiGt: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${DARK} 0%, #0A2A6B 38%, #12409A 78%, #1B55B8 100%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 9px)" }} />
    <Img src={staticFile("logos/gt.svg")} style={{ position: "absolute", left: 90, top: 520, width: 900, height: 900, objectFit: "contain", opacity: 0.07 }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 40% at 50% 58%, rgba(255,210,120,0.22), transparent 70%)" }} />
    {/* players */}
    <Img src={staticFile("players/gt-full/rashid.png")} style={{ position: "absolute", left: -250, top: 820, width: 800, height: 860, objectFit: "contain", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6)) brightness(0.9)" }} />
    <Img src={staticFile("players/gt-full/buttler.png")} style={{ position: "absolute", left: 530, top: 820, width: 800, height: 860, objectFit: "contain", filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6)) brightness(0.9)" }} />
    <Img src={staticFile("players/gt-full/gill.png")} style={{ position: "absolute", left: 90, top: 660, width: 900, height: 968, objectFit: "contain", filter: "drop-shadow(0 24px 50px rgba(0,0,0,0.75))" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 64%, rgba(6,18,43,0.96) 82%, #041437 90%)" }} />
    {/* Page logo (public/brand/mark.png) */}
    <div style={{ position: "absolute", top: 1650, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
      <div style={{ height: 70, width: 96, borderRadius: 14, overflow: "hidden", border: `3px solid ${GOLD}`, background: "#000" }}>
        <Img src={staticFile("brand/mark.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2 }}>{HANDLE}</span>
    </div>
    {/* top tag */}
    <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 28px", borderRadius: 999, background: "rgba(3,11,34,0.75)", border: `3px solid ${GOLD}` }}>
        <Img src={staticFile("logos/gt.svg")} style={{ width: 54, height: 44, objectFit: "contain" }} />
        <span style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 32, color: GOLD2, letterSpacing: 2 }}>IPL 2027 RATING · PART 4</span>
      </div>
    </div>
    {/* headline */}
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center" }}>
      <div style={gold(128)}>2 FINAL HAARE...</div>
      <div style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 54, color: "#fff", marginTop: 14, textShadow: "0 6px 20px rgba(0,0,0,0.6)" }}>
        PHIR BHI AUCTION MEIN SIRF <span style={{ color: GOLD2 }}>₹3.8 CR?</span>
      </div>
    </div>
    {/* rating teaser */}
    <div style={{ position: "absolute", top: 1290, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "18px 44px", borderRadius: 34, background: "rgba(3,11,34,0.88)", border: `5px solid ${GOLD}`, boxShadow: `0 0 60px ${GOLD}66` }}>
        <div style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: "#fff", lineHeight: 1.05 }}>HUMARI<br />RATING</div>
        <div style={gold(170)}>?/10</div>
      </div>
    </div>
    <div style={{ position: "absolute", top: 1530, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 28px", borderRadius: 18, background: RED }}>
        <Img src={staticFile("emoji/eyes.png")} style={{ width: 44, height: 44 }} />
        <span style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: "#fff" }}>1 KAMZORI jo sabko nahi dikh rahi</span>
      </div>
    </div>
  </AbsoluteFill>
);
