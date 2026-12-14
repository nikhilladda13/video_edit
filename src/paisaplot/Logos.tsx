// Paisa Plot logo concepts (1080x1080 each). Rendered with `npm run page -- ppl out/paisa-plot/logos`.
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTS, SERIF } from "../fonts";
import { NoteChar } from "./NoteChar";

const SANS = FONTS.DMSans;
const INK = "#14121F";
const CREAM = "#FFF4E2";

/** 1. P-Rupee monogram: a "P" carrying the two bars of ₹, so it reads as both. */
export const LogoMonogram: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(145deg, #FFD25A 0%, #FFB020 100%)", alignItems: "center", justifyContent: "center" }}>
    <svg width={640} height={640} viewBox="0 0 200 200">
      <g fill={INK}>
        <rect x="38" y="34" width="124" height="20" rx="10" />
        <rect x="38" y="72" width="124" height="20" rx="10" />
        <rect x="62" y="34" width="34" height="140" rx="17" />
      </g>
      <path d="M79 54 H118 A39 39 0 0 1 118 132 H96" stroke={INK} strokeWidth="34" fill="none" strokeLinecap="round" />
      <circle cx="152" cy="160" r="16" fill="#FF4D4D" />
    </svg>
  </AbsoluteFill>
);

/** 2. Mascot sticker: the ₹500 character on electric coral. */
export const LogoMascot: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 40% 30%, #FF7A66 0%, #F2433A 75%)", alignItems: "center", justifyContent: "center" }}>
    <div style={{ filter: "drop-shadow(0 0 0 #fff) drop-shadow(8px 0 0 #fff) drop-shadow(-8px 0 0 #fff) drop-shadow(0 8px 0 #fff) drop-shadow(0 -8px 0 #fff)" }}>
      <NoteChar width={780} mood="happy" mouth={0.7} tilt={-12} />
    </div>
  </AbsoluteFill>
);

/** 3. Plot twist: a big question mark whose dot is a gold ₹ coin ("paisa gaya kahan?"). */
export const LogoTwist: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(160deg, #1E1446 0%, #3A1D6E 55%, #5B2A86 100%)", alignItems: "center", justifyContent: "center" }}>
    <svg width={700} height={700} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="q" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB3C7" />
          <stop offset="1" stopColor="#FF6FA0" />
        </linearGradient>
        <radialGradient id="g" cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#FFE6A6" />
          <stop offset="0.55" stopColor="#F7B23B" />
          <stop offset="1" stopColor="#C97A12" />
        </radialGradient>
      </defs>
      <path d="M62 62 A38 38 0 1 1 112 98 Q100 104 100 120 V128" stroke="url(#q)" strokeWidth="26" fill="none" strokeLinecap="round" />
      <circle cx="100" cy="166" r="22" fill="url(#g)" />
      <text x="100" y="175" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={800} fontSize="28" fill="#3A1D6E">₹</text>
    </svg>
  </AbsoluteFill>
);

/** 4. Episode clapper: film clapperboard with a ₹ ("money stories, in episodes"). */
export const LogoClapper: React.FC = () => (
  <AbsoluteFill style={{ background: CREAM, alignItems: "center", justifyContent: "center" }}>
    <svg width={700} height={700} viewBox="0 0 200 200">
      <g transform="rotate(-14 40 60)">
        <rect x="28" y="40" width="144" height="30" rx="6" fill={INK} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${40 + i * 28} 40 l18 0 l-12 30 l-18 0 z`} fill={CREAM} />
        ))}
      </g>
      <rect x="28" y="76" width="144" height="98" rx="10" fill={INK} />
      <rect x="28" y="76" width="144" height="16" fill="#FF5A4E" />
      <text x="100" y="160" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={800} fontSize="70" fill="#FFC83D">₹</text>
    </svg>
  </AbsoluteFill>
);

/** 5. Story book: an open book with a ₹ rising out of the pages. */
export const LogoBook: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #1F5E63 0%, #0C2C33 80%)", alignItems: "center", justifyContent: "center" }}>
    <svg width={720} height={720} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFD37A" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFD37A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="86" r="62" fill="url(#glow)" />
      <text x="100" y="112" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={800} fontSize="92" fill="#FFF1C9">₹</text>
      {[[52, 40, 3], [150, 50, 2.5], [140, 28, 2], [62, 64, 2]].map(([x, y, r], i) => (
        <path key={i} d={`M${x} ${y - r * 3} L${x + r} ${y - r} L${x + r * 3} ${y} L${x + r} ${y + r} L${x} ${y + r * 3} L${x - r} ${y + r} L${x - r * 3} ${y} L${x - r} ${y - r} Z`} fill="#FFE4A0" />
      ))}
      <path d="M100 150 C80 136 52 134 24 140 V176 C52 170 80 172 100 186 Z" fill="#FFF4E2" />
      <path d="M100 150 C120 136 148 134 176 140 V176 C148 170 120 172 100 186 Z" fill="#F3E3C6" />
      <path d="M100 150 V186" stroke="#C9B48C" strokeWidth="2" />
    </svg>
  </AbsoluteFill>
);

/** 6. Badge: circular "PAISA PLOT · MONEY STORIES" ring around a coin. */
export const LogoBadge: React.FC = () => (
  <AbsoluteFill style={{ background: "#0E0E12", alignItems: "center", justifyContent: "center" }}>
    <svg width={900} height={900} viewBox="0 0 200 200">
      <defs>
        <path id="ring" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
        <linearGradient id="b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B8F5D8" />
          <stop offset="1" stopColor="#44D39A" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="94" fill="none" stroke="#2A2A33" strokeWidth="2" />
      <text fontFamily={SANS} fontWeight={900} fontSize="17" letterSpacing="6.4" fill={CREAM}>
        <textPath href="#ring">PAISA PLOT • MONEY STORIES •</textPath>
      </text>
      <circle cx="100" cy="100" r="50" fill="url(#b)" />
      <text x="100" y="125" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={800} fontSize="72" fill="#0E0E12">₹</text>
    </svg>
  </AbsoluteFill>
);

export const LOGO_CONCEPTS = [
  ["1-monogram", LogoMonogram],
  ["2-mascot", LogoMascot],
  ["3-twist", LogoTwist],
  ["4-clapper", LogoClapper],
  ["5-book", LogoBook],
  ["6-badge", LogoBadge],
] as const;
