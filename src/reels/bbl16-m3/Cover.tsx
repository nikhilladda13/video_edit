// Grid cover for bbl16-m3 (1080x1920, key content inside the centre 3:4 crop: y 240-1680).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const FONT = "Montserrat";
const LIME = "#D5ED28";
const BLUE = "#2FA8F0";
const BLUE_BG = "#0085CA";

const Face: React.FC<{ id: string; ring: string; bg: string }> = ({ id, ring, bg }) => (
  <div style={{ width: 330, height: 330, borderRadius: "50%", overflow: "hidden", border: `12px solid ${ring}`, background: bg, boxShadow: `0 0 60px ${ring}66`, boxSizing: "border-box" }}>
    <Img src={staticFile(`players/bbl/${id}.png`)} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
);

const Tag: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = "rgba(255,255,255,0.85)" }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: "#fff", border: `3px solid ${color}`, borderRadius: 999, padding: "10px 30px", background: "rgba(0,0,0,0.35)" }}>{children}</div>
);

export const CoverBbl16M3: React.FC = () => (
  <AbsoluteFill style={{ background: "#05080D", fontFamily: FONT }}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0A0D06, #2B360D)", clipPath: "polygon(0 0, 55% 0, 45% 100%, 0 100%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #021A33, #0067A3)", clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.10), transparent 60%)" }} />
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <Tag color={LIME}>BBL|16 · MATCH 3 · PREVIEW</Tag>
    </div>
    <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontWeight: 900, fontSize: 92, color: "#fff", lineHeight: 1.02, letterSpacing: -1 }}>
      WARNER <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 70 }}>ya</span> STOKES?
    </div>
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
      <Face id="DW" ring={LIME} bg="radial-gradient(circle at 50% 35%, #2E3A12, #0A0D06 75%)" />
      <div style={{ fontWeight: 900, fontSize: 90, color: "#fff" }}>VS</div>
      <Face id="BS" ring={BLUE_BG} bg="radial-gradient(circle at 50% 35%, #0A5C99, #021A33 75%)" />
    </div>
    <div style={{ position: "absolute", top: 940, left: 0, right: 0, textAlign: "center", fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: -4 }}>
      <div style={{ color: LIME, textShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>THUNDER</div>
      <div style={{ color: "#fff", fontSize: 70, margin: "8px 0" }}>VS</div>
      <div style={{ color: BLUE, textShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>STRIKERS</div>
    </div>
    <div style={{ position: "absolute", top: 1370, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24 }}>
      <Img src={staticFile("teams/thunder.png")} style={{ width: 120, height: 120, borderRadius: 26, border: "4px solid #fff" }} />
      <Tag color={BLUE}>HEAD TO HEAD <span style={{ color: BLUE }}>13</span>–<span style={{ color: LIME }}>10</span></Tag>
      <Img src={staticFile("teams/strikers.png")} style={{ width: 120, height: 120, borderRadius: 26, border: "4px solid #fff" }} />
    </div>
    <div style={{ position: "absolute", top: 1540, left: 0, right: 0, textAlign: "center", fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.85)", letterSpacing: 2 }}>
      MANUKA OVAL · BATTLES · OUR PICK
    </div>
  </AbsoluteFill>
);
