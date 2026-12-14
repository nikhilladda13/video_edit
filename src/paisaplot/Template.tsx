// Paisa Plot episode template: same frame every day (ink + lime, grain, top bar with the
// episode tag), plus story-scene and data pieces used inside episodes.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../fonts";
import { useSpringAt } from "../motion";

export const LIME = "#D8FF3E";
export const INK = "#111111";
export const CORAL = "#FF5A4E";
export const CREAM = "#F5F5EF";
const F = FONTS.Bricolage;

const Grain: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "screen" }}>
    <filter id="ppn">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#ppn)" />
  </svg>
);

export const Dot: React.FC<{ size: number; color?: string; ml?: number }> = ({ size, color = LIME, ml = 0 }) => (
  <span style={{ display: "inline-block", width: size, height: size, borderRadius: "50%", background: color, marginLeft: ml }} />
);

/** Background + top bar (logo left, episode tag right) + thin lime progress line. */
export const PPFrame: React.FC<{ ep: string; series: string; total: number }> = ({ ep, series, total }) => {
  const f = useCurrentFrame();
  const glowY = 40 + 6 * Math.sin(f / 50);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: INK }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% ${glowY}%, rgba(216,255,62,0.10) 0%, transparent 55%)` }} />
      <Grain />
      <div style={{ position: "absolute", top: 196, left: 60, right: 120, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.08)" }}>
        <div style={{ width: `${Math.min(100, (f / total) * 100)}%`, height: "100%", borderRadius: 3, background: LIME }} />
      </div>
      <div style={{ position: "absolute", top: 228, left: 60, right: 120, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: F }}>
        <div style={{ color: CREAM, fontWeight: 800, fontSize: 40, letterSpacing: -2, lineHeight: 0.85 }}>
          paisa
          <br />
          plot<Dot size={10} ml={3} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, background: LIME, color: INK, fontWeight: 800, fontSize: 30, padding: "10px 24px", borderRadius: 999 }}>
          {ep} <span style={{ fontWeight: 500 }}>· {series}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Lowercase kinetic line: words pop in on their frames. */
export const Say: React.FC<{ words: { t: string; at: number; c?: string }[]; size?: number; align?: "left" | "center" }> = ({ words, size = 120, align = "left" }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="title" data-kind="content" style={{ fontFamily: F, fontWeight: 800, fontSize: size, lineHeight: 0.95, letterSpacing: -size * 0.05, color: CREAM, textAlign: align, display: "flex", flexWrap: "wrap", gap: `0 ${size * 0.25}px`, justifyContent: align === "center" ? "center" : "flex-start" }}>
      {words.map((w, i) => {
        const p = useSpringAt(w.at, 220, 14);
        return (
          <span key={i} style={{ color: w.c ?? CREAM, opacity: f < w.at ? 0 : 1, transform: `translateY(${(1 - Math.min(1, p)) * 30}px)`, display: "inline-block" }}>
            {w.t}
          </span>
        );
      })}
    </div>
  );
};

/** ₹ amount that counts between values. */
export const Money: React.FC<{ at: number; from?: number; to: number; dur?: number; size?: number; color?: string; strike?: boolean }> = ({ at, from = 0, to, dur = 18, size = 220, color = LIME, strike }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const v = Math.round(from + (to - from) * k);
  return (
    <div data-el="number" data-kind="content" style={{ fontFamily: F, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.05, color, lineHeight: 1, opacity: f < at ? 0 : 1, textDecoration: strike ? "line-through" : "none" }}>
      ₹{v.toLocaleString("en-IN")}
    </div>
  );
};

/** Flat city-at-dusk illustration with Rohan (lime hoodie, phone in hand). */
export const RohanScene: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const p = useSpringAt(at, 120, 16);
  const blds = [
    [0, 260, 120], [110, 360, 90], [190, 220, 130], [310, 420, 110], [410, 300, 120], [520, 470, 100], [610, 280, 140], [740, 380, 90], [820, 240, 130], [940, 330, 140],
  ];
  return (
    <svg data-el="scene" data-kind="content" width={900} height={712} viewBox="0 0 960 760" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B1B1B" />
          <stop offset="1" stopColor="#2A2F1A" />
        </linearGradient>
        <clipPath id="card"><rect x="0" y="0" width="960" height="760" rx="40" /></clipPath>
      </defs>
      <g clipPath="url(#card)">
        <rect width="960" height="760" fill="url(#sky)" />
        <circle cx="720" cy="190" r="90" fill={LIME} opacity="0.85" />
        <circle cx="720" cy="190" r="150" fill={LIME} opacity="0.08" />
        {blds.map(([x, h, w], i) => (
          <g key={i} transform={`translate(0 ${(1 - p) * 120})`}>
            <rect x={x} y={640 - h} width={w} height={h + 140} fill={i % 2 ? "#202020" : "#262626"} />
            {Array.from({ length: Math.floor(h / 60) }).map((_, r) =>
              [0, 1].map((c) => {
                const on = (i * 7 + r * 3 + c) % 4 === 0 && f > at + 10 + ((i + r) % 5) * 4;
                return <rect key={`${r}${c}`} x={x + 18 + c * (w / 2 - 6)} y={640 - h + 26 + r * 60} width={w / 2 - 36} height={22} rx="3" fill={on ? LIME : "#333"} opacity={on ? 0.75 : 1} />;
              }),
            )}
          </g>
        ))}
        <rect y="640" width="960" height="120" fill="#151515" />
        {/* Rohan */}
        <g transform={`translate(330 ${250 + (1 - p) * 300})`}>
          <ellipse cx="150" cy="500" rx="120" ry="16" fill="#000" opacity="0.35" />
          <rect x="95" y="300" width="45" height="190" rx="20" fill="#2B2F3A" />
          <rect x="160" y="300" width="45" height="190" rx="20" fill="#2B2F3A" />
          <path d="M60 170 Q60 120 110 115 H190 Q240 120 240 170 V320 H60 Z" fill={LIME} />
          <path d="M115 115 Q150 160 185 115" fill="none" stroke="#9DBF1E" strokeWidth="8" />
          <rect x="128" y="88" width="44" height="34" rx="10" fill="#C98E64" />
          <circle cx="150" cy="60" r="56" fill="#C98E64" />
          <path d="M94 58 Q96 0 152 2 Q206 4 208 54 Q190 30 160 34 Q120 38 94 58 Z" fill="#1B1B1B" />
          <circle cx="132" cy="66" r="5" fill="#1B1B1B" />
          <circle cx="170" cy="66" r="5" fill="#1B1B1B" />
          <path d="M136 88 Q151 98 166 88" stroke="#1B1B1B" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M240 175 Q275 230 250 270" stroke={LIME} strokeWidth="38" fill="none" strokeLinecap="round" />
          <rect x="226" y="246" width="40" height="66" rx="8" fill="#0D0D0D" stroke="#444" strokeWidth="3" />
          <rect x="231" y="253" width="30" height="48" rx="4" fill={LIME} opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 12))} />
          <path d="M60 175 Q30 240 60 300" stroke={LIME} strokeWidth="38" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};

export const Chip: React.FC<{ text: string; at: number; tone?: "lime" | "ink" | "coral" }> = ({ text, at, tone = "ink" }) => {
  const f = useCurrentFrame();
  const p = useSpringAt(at, 240, 13);
  const bg = tone === "lime" ? LIME : tone === "coral" ? CORAL : "#222";
  const fg = tone === "lime" ? INK : CREAM;
  return (
    <span data-el="chip" data-kind="content" style={{ display: "inline-block", fontFamily: F, fontWeight: 700, fontSize: 38, padding: "12px 28px", borderRadius: 999, background: bg, color: fg, border: tone === "ink" ? "2px solid #333" : "none", opacity: f < at ? 0 : 1, transform: `scale(${Math.min(1, 0.6 + 0.4 * p)})` }}>
      {text}
    </span>
  );
};

export type Spend = { label: string; icon: string; amount: number; at: number };
/** Salary bar that fills with each expense as it is spoken; leftover shown at the end. */
export const SalaryBar: React.FC<{ salary: number; items: Spend[]; leftAt: number }> = ({ salary, items, leftAt }) => {
  const f = useCurrentFrame();
  const colors = ["#D8FF3E", "#B8E02A", "#93B81C", "#FF5A4E"];
  let acc = 0;
  return (
    <div data-el="card" data-kind="content" style={{ fontFamily: F, color: CREAM, width: 900 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontWeight: 800, fontSize: 64, letterSpacing: -3 }}>salary kahan gayi?</div>
        <div style={{ fontWeight: 700, fontSize: 36, opacity: 0.6 }}>₹{salary.toLocaleString("en-IN")}</div>
      </div>
      <div style={{ display: "flex", height: 70, borderRadius: 20, overflow: "hidden", background: "#222", marginTop: 26, border: "2px solid #333" }}>
        {items.map((it, i) => {
          const k = interpolate(f, [it.at, it.at + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          return <div key={i} style={{ width: `${(it.amount / salary) * 100 * k}%`, background: colors[i % colors.length], borderRight: k > 0 ? `3px solid ${INK}` : "none" }} />;
        })}
      </div>
      <div style={{ marginTop: 30 }}>
        {items.map((it, i) => {
          acc += it.amount;
          const p = useSpringAt(it.at, 220, 14);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 0", borderBottom: "2px solid #222", opacity: f < it.at ? 0.12 : 1, transform: `translateX(${(1 - Math.min(1, p)) * -30}px)` }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: colors[i % colors.length] }} />
              <div style={{ fontSize: 44 }}>{it.icon}</div>
              <div style={{ flex: 1, fontWeight: 700, fontSize: 44 }}>{it.label}</div>
              <div style={{ fontWeight: 800, fontSize: 50, letterSpacing: -2 }}>₹{it.amount.toLocaleString("en-IN")}</div>
            </div>
          );
        })}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 22, opacity: f < leftAt ? 0 : 1 }}>
          <div style={{ fontWeight: 700, fontSize: 44, opacity: 0.7 }}>bacha</div>
          <div style={{ fontWeight: 800, fontSize: 64, color: CORAL, letterSpacing: -2 }}>₹{(salary - acc).toLocaleString("en-IN")}</div>
        </div>
      </div>
    </div>
  );
};

/** Phone lock screen with an incoming SMS (text partly blurred = cliffhanger). */
export const SmsPhone: React.FC<{ at: number; from: string; preview: string; blurAfter: number }> = ({ at, from, preview, blurAfter }) => {
  const f = useCurrentFrame();
  const p = useSpringAt(at, 200, 14);
  const words = preview.split(" ");
  return (
    <div data-el="phone" data-kind="content" style={{ width: 560, height: 900, borderRadius: 70, background: "#0A0A0A", border: "10px solid #2A2A2A", position: "relative", overflow: "hidden", fontFamily: F, boxShadow: `0 0 120px rgba(216,255,62,${0.15 * Math.min(1, p)})` }}>
      <div style={{ position: "absolute", top: 20, left: "50%", transform: "translateX(-50%)", width: 150, height: 36, borderRadius: 20, background: "#000" }} />
      <div style={{ textAlign: "center", color: CREAM, marginTop: 110 }}>
        <div style={{ fontSize: 34, opacity: 0.7, fontWeight: 500 }}>Monday, 11:47 PM</div>
        <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>11:47</div>
      </div>
      <div style={{ position: "absolute", left: 28, right: 28, top: 380, borderRadius: 34, background: "rgba(245,245,239,0.12)", border: "2px solid rgba(245,245,239,0.12)", padding: "26px 28px", color: CREAM, opacity: f < at ? 0 : 1, transform: `translateY(${(1 - Math.min(1, p)) * -140}px)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, opacity: 0.7, fontWeight: 600 }}>
          <span>💬 MESSAGES</span>
          <span>now</span>
        </div>
        <div style={{ fontSize: 34, fontWeight: 800, marginTop: 10 }}>{from}</div>
        <div style={{ fontSize: 32, lineHeight: 1.3, marginTop: 6 }}>
          {words.map((w, i) => (
            <span key={i} style={{ filter: i >= blurAfter ? "blur(9px)" : "none" }}>
              {w}{" "}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/** Ending: next-episode teaser + logo + tagline. */
export const NextEpisode: React.FC<{ at: number; next: string; title: string }> = ({ at, next, title }) => {
  const f = useCurrentFrame();
  const p = useSpringAt(at, 160, 16);
  return (
    <AbsoluteFill style={{ background: LIME, opacity: f < at ? 0 : Math.min(1, p * 1.5), alignItems: "flex-start", justifyContent: "center", paddingLeft: 60, fontFamily: F, color: INK }}>
      <div data-el="card" data-kind="content" style={{ width: 880, transform: `translateY(${(1 - Math.min(1, p)) * 60}px)` }}>
        <div style={{ fontWeight: 700, fontSize: 40 }}>kal, 8 PM<Dot size={10} ml={4} color={INK} /></div>
        <div style={{ fontWeight: 800, fontSize: 150, letterSpacing: -8, lineHeight: 0.9, marginTop: 20 }}>{next}</div>
        <div style={{ fontWeight: 600, fontSize: 58, letterSpacing: -2, lineHeight: 1.1, marginTop: 24 }}>{title}</div>
        <div style={{ height: 3, background: INK, opacity: 0.2, margin: "70px 0 40px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontWeight: 800, fontSize: 96, letterSpacing: -6, lineHeight: 0.85 }}>
            paisa
            <br />
            plot<Dot size={24} ml={6} color={INK} />
          </div>
          <div style={{ fontWeight: 600, fontSize: 34, textAlign: "right" }}>
            Money, but make
            <br />
            it a story.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
