// Paisa Plot page kit: profile picture, story-highlight covers and the launch post.
// Rendered as stills: see `npm run page:paisa-plot`.
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTS, SERIF } from "../fonts";
import { paisaPlot } from "../presets";
import { NoteChar } from "./NoteChar";

const C = paisaPlot.colors;
const SANS = FONTS.DMSans;

const Backdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, #24525B 0%, ${C.bg} 62%, #081A1E 100%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,241,220,0.06) 2px, transparent 2.5px)", backgroundSize: "44px 44px" }} />
    {children}
  </AbsoluteFill>
);

/** The mark: a gold ₹ coin with a speech-bubble tail (money that tells its story). */
export const Mark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible", filter: "drop-shadow(0 16px 30px rgba(0,0,0,0.45))" }}>
    <defs>
      <radialGradient id="coin" cx="0.38" cy="0.32" r="0.8">
        <stop offset="0" stopColor="#FFE2A3" />
        <stop offset="0.5" stopColor="#F6A945" />
        <stop offset="1" stopColor="#C77A1C" />
      </radialGradient>
    </defs>
    <path d="M58 160 L40 196 L92 172 Z" fill="#C77A1C" />
    <circle cx="100" cy="96" r="86" fill="url(#coin)" />
    <circle cx="100" cy="96" r="70" fill="none" stroke="#FFF1DC" strokeOpacity="0.55" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
    <text x="100" y="128" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={800} fontSize="104" fill={C.bg}>₹</text>
  </svg>
);

export const Logo: React.FC = () => (
  <Backdrop>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <Mark size={430} />
      <div style={{ marginTop: 34, display: "flex", alignItems: "baseline", gap: 18 }}>
        <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 132, color: C.text, letterSpacing: -2 }}>Paisa</span>
        <span style={{ fontFamily: SANS, fontWeight: 900, fontSize: 112, color: C.accent, letterSpacing: 6 }}>PLOT</span>
      </div>
    </AbsoluteFill>
  </Backdrop>
);

/** Mark only: reads better at Instagram's tiny profile-picture size. */
export const LogoMark: React.FC = () => (
  <Backdrop>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ marginTop: -20 }}>
        <Mark size={700} />
      </div>
    </AbsoluteFill>
  </Backdrop>
);

const HIGHLIGHTS: Record<string, { icon: React.ReactNode; label: string }> = {
  episodes: { icon: <svg width="340" height="340" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill={C.accent} /></svg>, label: "EPISODES" },
  facts: { icon: <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 360, color: C.accent, lineHeight: 1 }}>₹</span>, label: "MONEY FACTS" },
  scams: {
    icon: (
      <svg width="340" height="340" viewBox="0 0 24 24">
        <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" fill="none" stroke={C.accent} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 7v6M12 16.5v.5" stroke={C.warn} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
    label: "SCAM ALERT",
  },
  tools: {
    icon: (
      <svg width="340" height="340" viewBox="0 0 24 24">
        <rect x="5" y="2.5" width="14" height="19" rx="2.5" fill="none" stroke={C.accent} strokeWidth="1.8" />
        <rect x="8" y="5.5" width="8" height="4" rx="1" fill={C.accent} />
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={8.6 + c * 3.4} cy={13 + r * 2.9} r="0.95" fill={C.text} />))}
      </svg>
    ),
    label: "TOOLS",
  },
  about: { icon: <NoteChar width={480} mood="happy" tilt={-8} />, label: "ABOUT" },
};

/** 1080x1920 story; the highlight circle shows the middle ~1080 px. */
export const Highlight: React.FC<{ kind: keyof typeof HIGHLIGHTS }> = ({ kind }) => {
  const h = HIGHLIGHTS[kind];
  return (
    <Backdrop>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 760, height: 760, borderRadius: "50%", border: `6px solid ${C.accent}55`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
          {h.icon}
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 72, letterSpacing: 8, color: C.text }}>{h.label}</div>
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};
export const HIGHLIGHT_KINDS = Object.keys(HIGHLIGHTS) as (keyof typeof HIGHLIGHTS)[];

/** 1080x1350 launch post: "Hi, main ₹500 hoon." */
export const IntroPost: React.FC = () => (
  <Backdrop>
    <AbsoluteFill style={{ alignItems: "center", padding: "120px 90px 0", flexDirection: "column" }}>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: 8, color: C.accent2 }}>NEW SERIES · EP 01 SOON</div>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 120, color: C.text, lineHeight: 1.02, textAlign: "center", marginTop: 34, fontVariantNumeric: "lining-nums" }}>
        Hi, main <span style={{ color: C.accent }}>₹500</span> hoon.
      </div>
      <div style={{ marginTop: 90 }}>
        <NoteChar width={640} mood="happy" mouth={0.6} tilt={-7} />
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 44, color: C.text, opacity: 0.88, textAlign: "center", marginTop: 90, lineHeight: 1.35 }}>
        Har episode mein main bataungi ki aapka paisa
        <br />
        <b style={{ color: C.accent }}>asal mein kahan jaata hai.</b>
      </div>
      <div style={{ position: "absolute", bottom: 70, display: "flex", alignItems: "center", gap: 18 }}>
        <Mark size={70} />
        <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 38, color: C.text }}>@paisa.plot</span>
      </div>
    </AbsoluteFill>
  </Backdrop>
);
