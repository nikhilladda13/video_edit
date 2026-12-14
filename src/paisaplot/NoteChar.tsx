// "Main ₹500 Hoon": the series hero. A stylised ₹500 note with a face (not a copy of the
// real banknote design: no portrait, no emblem, no serial numbers).
import React from "react";

export type Mood = "happy" | "shock" | "sad" | "smug" | "sleep";

export const NoteChar: React.FC<{
  width?: number;
  mood?: Mood;
  /** 0 = closed, 1 = open */
  mouth?: number;
  /** 0 = open eyes, 1 = closed */
  blink?: number;
  tilt?: number;
  /** extra cheek blush */
  blush?: boolean;
}> = ({ width = 520, mood = "happy", mouth = 0, blink = 0, tilt = -6, blush = true }) => {
  const h = width * 0.5;
  const eyeY = 108;
  const lid = mood === "sleep" ? 1 : blink;
  const eye = (cx: number) =>
    mood === "smug" ? (
      <path d={`M${cx - 16} ${eyeY} q16 -12 32 0`} stroke="#2A2320" strokeWidth={7} fill="none" strokeLinecap="round" />
    ) : lid > 0.6 ? (
      <path d={`M${cx - 15} ${eyeY} q15 10 30 0`} stroke="#2A2320" strokeWidth={7} fill="none" strokeLinecap="round" />
    ) : (
      <g>
        <ellipse cx={cx} cy={eyeY} rx={mood === "shock" ? 17 : 14} ry={(mood === "shock" ? 21 : 18) * (1 - lid)} fill="#2A2320" />
        <circle cx={cx + 5} cy={eyeY - 6} r={5} fill="#fff" />
      </g>
    );
  const m = Math.max(0, Math.min(1, mouth));
  const mouthPath =
    mood === "sad"
      ? `M180 ${170 + 2} q20 ${-14 - m * 6} 40 0`
      : mood === "shock"
        ? null
        : `M178 160 q22 ${18 + m * 16} 44 0`;
  return (
    <svg width={width} height={h} viewBox="0 0 400 200" style={{ transform: `rotate(${tilt}deg)`, overflow: "visible", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.35))" }}>
      <defs>
        <linearGradient id="noteBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D9D6C8" />
          <stop offset="0.55" stopColor="#C4C3B4" />
          <stop offset="1" stopColor="#ABAE9F" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="392" height="192" rx="22" fill="url(#noteBody)" stroke="#8E927F" strokeWidth="4" />
      <rect x="20" y="20" width="360" height="160" rx="14" fill="none" stroke="#9EA290" strokeWidth="2" strokeDasharray="6 6" />
      {/* corner value marks */}
      <text x="34" y="58" fontFamily="DM Sans, sans-serif" fontWeight={900} fontSize="30" fill="#5E6352">₹500</text>
      <text x="366" y="176" textAnchor="end" fontFamily="DM Sans, sans-serif" fontWeight={900} fontSize="30" fill="#5E6352">500</text>
      {/* green security-thread nod */}
      <rect x="292" y="12" width="7" height="176" fill="#6FBF8E" opacity="0.8" />
      {/* face */}
      {eye(165)}
      {eye(235)}
      {blush ? (
        <g opacity="0.55">
          <ellipse cx="140" cy="140" rx="16" ry="9" fill="#F28B82" />
          <ellipse cx="260" cy="140" rx="16" ry="9" fill="#F28B82" />
        </g>
      ) : null}
      {mood === "shock" ? (
        <ellipse cx="200" cy="165" rx={12 + m * 4} ry={14 + m * 6} fill="#2A2320" />
      ) : (
        <path d={mouthPath!} stroke="#2A2320" strokeWidth={7} fill={m > 0.3 ? "#7A2E2A" : "none"} strokeLinecap="round" strokeLinejoin="round" />
      )}
      {mood === "sad" ? <path d="M250 118 q6 14 0 22 q-6 -8 0 -22" fill="#7FC8F8" /> : null}
    </svg>
  );
};
