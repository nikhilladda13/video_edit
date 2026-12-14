// Paisa Plot logo v3: typography-led, editorial logos (no 3D effects, no clip art).
// Each option: a full logo (wordmark) and a mark for the profile picture.
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadInstrument } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadSyne } from "@remotion/google-fonts/Syne";

const INSTR = loadInstrument("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
loadInstrument("italic", { weights: ["400"], subsets: ["latin"] });
const FRAUN = loadFraunces("normal", { weights: ["400", "600", "800"], subsets: ["latin"] }).fontFamily;
loadFraunces("italic", { weights: ["400", "600"], subsets: ["latin"] });
const BRIC = loadBricolage("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily;
const SYNE = loadSyne("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;

/** Fine film grain on top of everything. */
const Grain: React.FC<{ o?: number }> = ({ o = 0.16 }) => (
  <svg width={1080} height={1080} style={{ position: "absolute", inset: 0, opacity: o, mixBlendMode: "multiply" }}>
    <filter id="n">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#n)" />
  </svg>
);

const Fill: React.FC<{ bg: string; grain?: number; children: React.ReactNode }> = ({ bg, grain, children }) => (
  <AbsoluteFill style={{ background: bg, alignItems: "center", justifyContent: "center" }}>
    {children}
    <Grain o={grain} />
  </AbsoluteFill>
);

// ---------- 1. PAPER: editorial serif on warm paper ----------
const P = { bg: "#F2EBDF", ink: "#2A211C", accent: "#C4552F" };
export const PaperLogo: React.FC = () => (
  <Fill bg={P.bg}>
    <div style={{ textAlign: "center", color: P.ink }}>
      <div style={{ fontFamily: INSTR, fontSize: 250, lineHeight: 0.9, letterSpacing: -6 }}>
        Paisa <i style={{ color: P.accent }}>Plot</i>
        <sup style={{ fontSize: 90, color: P.accent, verticalAlign: "top", position: "relative", top: 18, marginLeft: 6 }}>₹</sup>
      </div>
      <div style={{ marginTop: 60, display: "flex", alignItems: "center", gap: 26, justifyContent: "center" }}>
        <div style={{ width: 90, height: 2, background: P.ink, opacity: 0.4 }} />
        <span style={{ fontFamily: FRAUN, fontStyle: "italic", fontSize: 40, opacity: 0.75 }}>every rupee has a story</span>
        <div style={{ width: 90, height: 2, background: P.ink, opacity: 0.4 }} />
      </div>
    </div>
  </Fill>
);
export const PaperMark: React.FC = () => (
  <Fill bg={P.accent} grain={0.2}>
    <div style={{ fontFamily: INSTR, fontSize: 700, color: P.bg, letterSpacing: -40, lineHeight: 1, marginTop: -60 }}>
      P<i>p</i>
    </div>
  </Fill>
);

// ---------- 2. CHAPTER: book-chapter look, forest green ----------
const C = { bg: "#1E3A32", ink: "#F1E8D6", accent: "#E7B36A" };
export const ChapterLogo: React.FC = () => (
  <Fill bg={C.bg} grain={0.22}>
    <div style={{ color: C.ink, width: 760 }}>
      <div style={{ fontFamily: FRAUN, fontWeight: 600, fontSize: 30, letterSpacing: 10, color: C.accent }}>CHAPTER ₹</div>
      <div style={{ fontFamily: FRAUN, fontWeight: 400, fontSize: 230, lineHeight: 0.92, letterSpacing: -6, marginTop: 20 }}>Paisa</div>
      <div style={{ fontFamily: FRAUN, fontStyle: "italic", fontWeight: 400, fontSize: 230, lineHeight: 0.92, letterSpacing: -6, marginLeft: 150, color: C.accent }}>Plot.</div>
      <div style={{ height: 2, background: C.ink, opacity: 0.35, marginTop: 50 }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FRAUN, fontSize: 30, marginTop: 18, opacity: 0.8 }}>
        <span>money stories</span>
        <i>in hinglish</i>
      </div>
    </div>
  </Fill>
);
export const ChapterMark: React.FC = () => (
  <Fill bg={C.bg} grain={0.22}>
    <div style={{ width: 760, height: 760, borderRadius: "50%", border: `5px solid ${C.accent}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 690, height: 690, borderRadius: "50%", border: `2px solid ${C.accent}88`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: FRAUN, fontStyle: "italic", fontSize: 520, color: C.ink, lineHeight: 1, marginTop: -30 }}>₹</span>
      </div>
    </div>
  </Fill>
);

// ---------- 3. LIME: loud lowercase grotesk ----------
const L = { bg: "#D8FF3E", ink: "#111111" };
export const LimeLogo: React.FC = () => (
  <Fill bg={L.bg} grain={0.12}>
    <div style={{ color: L.ink, fontFamily: BRIC, fontWeight: 800, fontSize: 210, lineHeight: 0.86, letterSpacing: -12 }}>
      <div>paisa</div>
      <div>
        plot<span style={{ display: "inline-block", width: 52, height: 52, borderRadius: "50%", background: L.ink, marginLeft: 10 }} />
      </div>
      <div style={{ fontWeight: 500, fontSize: 38, letterSpacing: 0, marginTop: 40 }}>money, but make it a story.</div>
    </div>
  </Fill>
);
export const LimeMark: React.FC = () => (
  <Fill bg={L.bg} grain={0.12}>
    <div style={{ fontFamily: BRIC, fontWeight: 800, fontSize: 560, letterSpacing: -40, color: L.ink, lineHeight: 1, marginTop: -90 }}>
      pp<span style={{ display: "inline-block", width: 120, height: 120, borderRadius: "50%", background: L.ink, marginLeft: 16 }} />
    </div>
  </Fill>
);

// ---------- 4. COBALT: serif + wide sans mix ----------
const K = { bg: "#1D33C9", ink: "#F4F1EA", accent: "#FF9EC4" };
export const CobaltLogo: React.FC = () => (
  <Fill bg={K.bg} grain={0.2}>
    <div style={{ color: K.ink, textAlign: "center" }}>
      <div style={{ fontFamily: INSTR, fontStyle: "italic", fontSize: 220, lineHeight: 0.8, color: K.accent }}>paisa</div>
      <div style={{ fontFamily: SYNE, fontWeight: 800, fontSize: 200, letterSpacing: 18, lineHeight: 1 }}>PLOT</div>
      <div style={{ fontFamily: SYNE, fontWeight: 600, fontSize: 28, letterSpacing: 12, marginTop: 40, opacity: 0.85 }}>EVERY RUPEE · A STORY</div>
    </div>
  </Fill>
);
export const CobaltMark: React.FC = () => (
  <Fill bg={K.bg} grain={0.2}>
    <div style={{ display: "flex", alignItems: "baseline", marginTop: -40, marginLeft: 60 }}>
      <span style={{ fontFamily: INSTR, fontStyle: "italic", fontSize: 640, color: K.accent, lineHeight: 1 }}>p</span>
      <span style={{ fontFamily: SYNE, fontWeight: 800, fontSize: 560, color: K.ink, lineHeight: 1, marginLeft: -20 }}>P</span>
    </div>
  </Fill>
);

export const LOGO_TYPE = [
  ["1-paper", PaperLogo], ["1-paper-mark", PaperMark],
  ["2-chapter", ChapterLogo], ["2-chapter-mark", ChapterMark],
  ["3-lime", LimeLogo], ["3-lime-mark", LimeMark],
  ["4-cobalt", CobaltLogo], ["4-cobalt-mark", CobaltMark],
] as const;
