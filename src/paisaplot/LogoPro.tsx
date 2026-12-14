// Paisa Plot logo v2: beveled metallic ₹ whose middle bar becomes a rising "plot" line.
// Two colourways (luxe black-gold, vivid violet-coral) + a mark-only version for the profile picture.
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTS } from "../fonts";

type Way = { bg: string; spot: string; m1: string; m2: string; m3: string; line: string; node: string; word1: string; word2: string; tag: string };
const WAYS: Record<"luxe" | "vivid", Way> = {
  luxe: { bg: "#050505", spot: "rgba(233,185,73,0.16)", m1: "#FFF1C1", m2: "#E9B949", m3: "#8A5A12", line: "#3FE08A", node: "#B6FFD5", word1: "url(#silver)", word2: "url(#gold)", tag: "#C9C2B0" },
  vivid: { bg: "#1A0B3B", spot: "rgba(255,110,140,0.28)", m1: "#FFE8F0", m2: "#FF8FB0", m3: "#B23A6B", line: "#FFD23F", node: "#FFF3B0", word1: "url(#silver)", word2: "url(#gold)", tag: "#E7D9FF" },
};

const Defs: React.FC<{ w: Way }> = ({ w }) => (
  <defs>
    <linearGradient id="metal" x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" stopColor={w.m1} />
      <stop offset="0.35" stopColor={w.m2} />
      <stop offset="0.55" stopColor={w.m3} />
      <stop offset="0.72" stopColor={w.m2} />
      <stop offset="1" stopColor={w.m1} />
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFF1C1" />
      <stop offset="0.45" stopColor="#E9B949" />
      <stop offset="0.6" stopColor="#9C6A1A" />
      <stop offset="1" stopColor="#F3CF72" />
    </linearGradient>
    <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="0.45" stopColor="#C9CED6" />
      <stop offset="0.6" stopColor="#6E7580" />
      <stop offset="1" stopColor="#E6E9EE" />
    </linearGradient>
    {/* emboss: light from the top-left gives the strokes a 3D bevel */}
    <filter id="bevel" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b" />
      <feSpecularLighting in="b" surfaceScale="5" specularConstant="1.1" specularExponent="22" lightingColor="#ffffff" result="s">
        <feDistantLight azimuth="225" elevation="42" />
      </feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="s2" />
      <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3="0.75" k4="0" result="lit" />
      <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000" floodOpacity="0.6" />
    </filter>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3.5" result="g" />
      <feMerge>
        <feMergeNode in="g" />
        <feMergeNode in="g" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

/** The mark in a 200x200 box. */
const Mark: React.FC<{ w: Way }> = ({ w }) => (
  <g>
    <g filter="url(#bevel)" fill="url(#metal)">
      {/* ₹: top bar, bowl, and the diagonal leg */}
      <rect x="34" y="34" width="112" height="17" rx="4" />
      <path d="M34 34 H86 C122 34 138 52 138 76 C138 100 120 116 88 117 L74 117 L132 178 L106 178 L44 112 L44 99 L86 99 C104 99 114 90 114 76 C114 61 104 51 86 51 L34 51 Z" />
    </g>
    {/* middle bar becomes the plot line */}
    <g filter="url(#glow)">
      <path d="M34 75 H146 L160 58 L172 68 L190 32" stroke={w.line} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M177 30 L192 29 L191 44" stroke={w.line} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="160" cy="58" r="6" fill={w.node} stroke={w.line} strokeWidth="3" />
      <circle cx="172" cy="68" r="6" fill={w.node} stroke={w.line} strokeWidth="3" />
    </g>
    <circle cx="192" cy="29" r="2.4" fill="#fff" filter="url(#glow)" />
  </g>
);

const Stage: React.FC<{ w: Way; children: React.ReactNode }> = ({ w, children }) => (
  <AbsoluteFill style={{ background: w.bg, overflow: "hidden" }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${w.spot} 0%, transparent 55%)` }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    {children}
  </AbsoluteFill>
);

const Full: React.FC<{ way: keyof typeof WAYS }> = ({ way }) => {
  const w = WAYS[way];
  return (
    <Stage w={w}>
      <svg width={1080} height={1080} viewBox="0 0 1080 1080">
        <Defs w={w} />
        <g transform="translate(232 100) scale(2.9)">
          <Mark w={w} />
        </g>
        <g filter="url(#bevel)" fontFamily={FONTS.Montserrat} fontWeight={900} fontSize="118" letterSpacing="14" textAnchor="middle">
          <text x="540" y="840">
            <tspan fill={w.word1}>PAISA </tspan>
            <tspan fill={w.word2}>PLOT</tspan>
          </text>
        </g>
        <line x1="150" y1="912" x2="300" y2="912" stroke={w.tag} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="780" y1="912" x2="930" y2="912" stroke={w.tag} strokeOpacity="0.5" strokeWidth="2" />
        <text x="540" y="922" textAnchor="middle" fontFamily={FONTS.Montserrat} fontWeight={600} fontSize="30" letterSpacing="7" fill={w.tag}>
          EVERY RUPEE HAS A STORY
        </text>
      </svg>
    </Stage>
  );
};

const MarkOnly: React.FC<{ way: keyof typeof WAYS }> = ({ way }) => {
  const w = WAYS[way];
  return (
    <Stage w={w}>
      <svg width={1080} height={1080} viewBox="0 0 1080 1080">
        <Defs w={w} />
        <g transform="translate(130 150) scale(3.8)">
          <Mark w={w} />
        </g>
      </svg>
    </Stage>
  );
};

export const LogoLuxe: React.FC = () => <Full way="luxe" />;
export const LogoVivid: React.FC = () => <Full way="vivid" />;
export const MarkLuxe: React.FC = () => <MarkOnly way="luxe" />;
export const MarkVivid: React.FC = () => <MarkOnly way="vivid" />;
export const LOGO_PRO = [
  ["luxe", LogoLuxe],
  ["vivid", LogoVivid],
  ["mark-luxe", MarkLuxe],
  ["mark-vivid", MarkVivid],
] as const;
