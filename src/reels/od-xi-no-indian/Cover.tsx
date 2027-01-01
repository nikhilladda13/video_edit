// Cover for od-xi-no-indian: World Test XI 2026, not one Indian. Same look as the reel (grid stage, XI card).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";

const FONT = loadFont("normal", { weights: ["800", "900"] }).fontFamily;
const NAVY = "#1B2340", RED = "#E03A3E", INK = "#1E2433", YEL = "#FFD23F";
const TEAM = [["#F5B800"], ["#1E9E55"], ["#151515"], ["#D7263D"], ["#6C3FB5"], ["#151515"], ["#151515"], ["#1E9E55"], ["#D7263D"], ["#F5B800"], ["#138A4A"]];
const Person: React.FC<{ c: string; size: number }> = ({ c, size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect width="100" height="100" rx="14" fill={c} /><circle cx="50" cy="38" r="17" fill="#fff" />
    <path d="M18 92 C20 66 36 58 50 58 C64 58 80 66 82 92 Z" fill="#fff" />
  </svg>
);
const Face: React.FC<{ k: string; n: string }> = ({ k, n }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ position: "relative", width: 270, height: 270, borderRadius: 30, overflow: "hidden", boxShadow: "0 18px 40px rgba(0,0,0,.3)", border: "8px solid #fff" }}>
      <Img src={staticFile(`reels/od-xi-no-indian/ph/cov_${k}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <svg width="270" height="270" style={{ position: "absolute", inset: 0 }}><circle cx="228" cy="42" r="34" fill={RED} /><path d="M212 26 L244 58 M244 26 L212 58" stroke="#fff" strokeWidth="9" strokeLinecap="round" /></svg>
    </div>
    <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: INK }}>{n}</div>
  </div>
);
export const CoverOdXiNoIndian: React.FC = () => (
  <AbsoluteFill style={{ background: "#F4F4F2", fontFamily: FONT }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.055) 2px,transparent 2px),linear-gradient(90deg,rgba(0,0,0,.055) 2px,transparent 2px)", backgroundSize: "54px 54px" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0) 45%, rgba(0,0,0,.2) 100%)" }} />
    <Img src={staticFile("brand/od-round.png")} style={{ position: "absolute", top: 110, left: 470, width: 140, height: 140 }} />
    <div style={{ position: "absolute", top: 290, bottom: 290, left: 60, right: 60, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ textAlign: "center", lineHeight: 0.95, letterSpacing: -3 }}>
        <div style={{ fontWeight: 900, fontSize: 150, color: NAVY }}>NOT ONE</div>
        <div style={{ fontWeight: 900, fontSize: 170, color: RED }}>INDIAN</div>
      </div>
      <div style={{ width: 900, background: "#fff", borderRadius: 30, boxShadow: "0 26px 60px rgba(0,0,0,.22)", overflow: "hidden", paddingBottom: 26 }}>
        <div style={{ background: NAVY, color: "#fff", fontWeight: 900, fontSize: 48, textAlign: "center", padding: "16px 0" }}>WORLD TEST XI 2026</div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, padding: "26px 30px 0" }}>
          {TEAM.map(([c], i) => <Person key={i} c={c} size={118} />)}
        </div>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        <Face k="rahul" n="RAHUL" /><Face k="padikkal" n="PADIKKAL" /><Face k="suthar" n="SUTHAR" />
      </div>
      <div style={{ background: NAVY, color: "#fff", borderRadius: 60, padding: "14px 40px", fontWeight: 900, fontSize: 52 }}>
        Who deserved it<span style={{ color: YEL }}>?</span>
      </div>
    </div>
  </AbsoluteFill>
);
