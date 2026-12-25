// Shared grid cover for the IPL 2027 Rating reels (1080x1920; key content inside the centre 3:4 crop, y 240-1680).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";

const HEAD = loadBarlowC("italic", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const BODY = loadKanit("italic", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const RED = "#E0262E";

export type CoverCfg = {
  part: number; logo: string; bg: [string, string, string]; gold: string; gold2: string; photoBg: string;
  /** three photos: left, centre (star), right */
  photos: [string, string, string]; title: string; sub: React.ReactNode;
  /** bottom teaser line; default is the weakness teaser */
  tease?: string;
};

export const RatingCover: React.FC<{ c: CoverCfg }> = ({ c }) => {
  const txt = (size: number): React.CSSProperties => ({
    fontFamily: HEAD, fontWeight: 900, fontStyle: "italic", fontSize: size, lineHeight: 0.92, textTransform: "uppercase",
    background: `linear-gradient(180deg, #FFFFFF 0%, ${c.gold2} 50%, ${c.gold} 100%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
    filter: "drop-shadow(0 5px 0 #020818) drop-shadow(0 14px 30px rgba(0,0,0,0.6))",
  });
  const card = (src: string, left: number, top: number, w: number, rot: number, z: number) => (
    <div style={{ position: "absolute", left, top, width: w, height: w * 1.1, borderRadius: 36, overflow: "hidden", border: `7px solid ${c.gold2}`, transform: `rotate(${rot}deg)`, zIndex: z,
      boxShadow: `0 30px 60px rgba(0,0,0,0.65), 0 0 60px ${c.gold}55`, background: c.photoBg }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%" }} />
    </div>
  );
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${c.bg[0]} 0%, ${c.bg[1]} 45%, ${c.bg[2]} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 9px)" }} />
      <Img src={staticFile(c.logo)} style={{ position: "absolute", left: 90, top: 520, width: 900, height: 900, objectFit: "contain", opacity: 0.08 }} />
      {card(c.photos[0], 40, 820, 360, -8, 1)}
      {card(c.photos[2], 680, 820, 360, 8, 1)}
      {card(c.photos[1], 300, 740, 480, 0, 2)}
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 28px", borderRadius: 999, background: "rgba(3,11,34,0.78)", border: `3px solid ${c.gold}` }}>
          <div style={{ width: 56, height: 56, borderRadius: 28, background: c.logo.includes("rr.svg") ? "#1B1446" : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Img src={staticFile(c.logo)} style={{ width: 46, height: 46, objectFit: "contain" }} />
          </div>
          <span style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 32, color: c.gold2, letterSpacing: 2 }}>IPL 2027 RATING · PART {c.part}</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 380, left: 40, right: 40, textAlign: "center" }}>
        <div style={txt(c.title.length > 14 ? 112 : 132)}>{c.title}</div>
        <div style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: "#fff", marginTop: 16, textShadow: "0 6px 20px rgba(0,0,0,0.6)" }}>{c.sub}</div>
      </div>
      <div style={{ position: "absolute", top: 1330, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "16px 44px", borderRadius: 34, background: "rgba(3,11,34,0.9)", border: `5px solid ${c.gold}`, boxShadow: `0 0 60px ${c.gold}66` }}>
          <div style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: "#fff", lineHeight: 1.05 }}>HUMARI<br />RATING</div>
          <div style={txt(160)}>?/10</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1545, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 28px", borderRadius: 18, background: RED }}>
          <Img src={staticFile("emoji/eyes.png")} style={{ width: 44, height: 44 }} />
          <span style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: "#fff" }}>{c.tease ?? "1 KAMZORI jo sabko nahi dikh rahi"}</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1650, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
        <div style={{ height: 64, width: 88, borderRadius: 14, overflow: "hidden", border: `3px solid ${c.gold}`, background: "#000" }}>
          <Img src={staticFile("brand/od-mark.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <span style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 900, fontSize: 32, color: c.gold2 }}>@odds._.decoded</span>
      </div>
    </AbsoluteFill>
  );
};
