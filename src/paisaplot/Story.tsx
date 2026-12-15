// Shared pieces for the "Do Dost" story series: badges, scoreboard, race bars, flow steps, CTA cards.
import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ALERT, Card, DISPLAY, INK, LIME, MONO, PAPER, UI, type Surface } from "./Plot";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
type Steps = { v: number; at: number }[];
const valAt = (f: number, s: Steps | number) => {
  if (typeof s === "number") return { v: s, bump: 0 };
  let v = 0, bump = 0;
  for (const x of s) if (f >= x.at) { v = x.v; bump = interpolate(f, [x.at, x.at + 4, x.at + 10], [0, 1, 0], clamp); }
  return { v, bump };
};

/** Initial badge for a character (no faces). */
export const Badge: React.FC<{ letter: string; tone: "lime" | "ink"; size?: number }> = ({ letter, tone, size = 110 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: tone === "lime" ? LIME : INK, color: tone === "lime" ? INK : PAPER, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: size * 0.55 }}>{letter}</div>
);

/** AMAN n — n RAHUL scoreboard; a score bumps when it changes. */
export const Score: React.FC<{ top: number; surface: Surface; a: Steps; r?: Steps | number; at: number; out?: number }> = ({ top, surface, a, r = 0, at, out }) => {
  const f = useCurrentFrame();
  if (f < at || (out !== undefined && f >= out)) return null;
  const A = valAt(f, a);
  const Rv = valAt(f, r);
  const av = A.v;
  const bump = A.bump;
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease });
  const dark = surface === "ink";
  return (
    <div style={{ position: "absolute", top, left: 60, width: 900, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: dark ? "#1B1B1B" : "#FFFDF8", border: `4px solid ${dark ? PAPER : INK}`, boxShadow: `10px 10px 0 ${dark ? LIME : INK}`, borderRadius: 20, padding: "16px 34px", color: dark ? PAPER : INK }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>AMAN</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 110, lineHeight: 1, display: "flex", alignItems: "center", gap: 26 }}>
          <span data-fx="bump" style={{ display: "inline-block", color: dark ? LIME : INK, background: dark ? "transparent" : LIME, padding: "0 16px", borderRadius: 10, transform: `scale(${1 + bump * 0.1})` }}>{av}</span>
          <span style={{ opacity: 0.4 }}>—</span>
          <span data-fx="bump" style={{ display: "inline-block", color: Rv.bump || (typeof r !== "number" && Rv.v > 0) ? (dark ? LIME : INK) : undefined, background: !dark && typeof r !== "number" && Rv.v > 0 ? LIME : "transparent", padding: "0 16px", borderRadius: 10, transform: `scale(${1 + Rv.bump * 0.1})` }}>{Rv.v}</span>
        </div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>RAHUL</div>
      </div>
    </div>
  );
};

/** Two racing bars; Rahul overtakes when `flip` frame arrives. */
export const Race: React.FC<{ top: number; at: number; flip: number; surface: Surface; label?: string }> = ({ top, at, flip, surface, label }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
  const fl = interpolate(f, [flip, flip + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const aman = 0.78 * k + 0.07 * fl;
  const rahul = 0.3 * k + 0.68 * fl;
  const dark = surface === "ink";
  const row = (name: string, v: number, lead: boolean, tone: string) => (
    <div style={{ marginTop: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: dark ? PAPER : INK }}>
        <span>{name}</span>
        {lead ? <span style={{ background: LIME, color: INK, padding: "0 10px" }}>AAGE</span> : null}
      </div>
      <div style={{ height: 46, marginTop: 8, border: `4px solid ${dark ? PAPER : INK}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ width: `${Math.min(100, v * 100)}%`, height: "100%", background: tone }} />
      </div>
    </div>
  );
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900 }}>
      {label ? <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: dark ? LIME : INK }}>{label}</div> : null}
      {row("AMAN", aman, aman >= rahul, dark ? PAPER : INK)}
      {row("RAHUL", rahul, rahul > aman, rahul > aman ? LIME : "#8C877C")}
    </div>
  );
};

/** A step chip in a flow row (pops in on its word). */
export const Step: React.FC<{ at: number; text: string; tone: "ink" | "lime" | "alert" | "plain" }> = ({ at, text, tone }) => {
  const f = useCurrentFrame();
  if (f < at) return <span style={{ visibility: "hidden", fontFamily: DISPLAY, fontSize: 46, padding: "6px 16px" }}>{text}</span>;
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bg = tone === "ink" ? INK : tone === "lime" ? LIME : tone === "alert" ? ALERT : "transparent";
  const col = tone === "ink" ? PAPER : INK;
  return (
    <span data-fx="step" style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: 46, padding: "6px 16px", background: bg, color: col, border: `3px solid ${INK}`, borderRadius: 10, opacity: k, transform: `scale(${0.92 + 0.08 * k})`, whiteSpace: "nowrap" }}>
      {text}
    </span>
  );
};
export const Arrow: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return <span style={{ fontFamily: DISPLAY, fontSize: 46, opacity: interpolate(f, [at, at + 4], [0, 1], clamp), margin: "0 10px" }}>→</span>;
};

/** One of the two matching CTA cards (iOS emoji, big word, small line, state chip). */
export const Ask: React.FC<{ at: number; on: number; left: number; emoji: string; word: string; sub: string; done: string }> = ({ at, on, left, emoji, word, sub, done }) => {
  const f = useCurrentFrame();
  const lit = f >= on;
  const k = interpolate(f, [on, on + 6, on + 14], [0, 1, 0], clamp);
  return (
    <Card at={at} surface="ink" top={700} left={left} width={420} dark>
      <div style={{ padding: "30px 26px 30px", display: "flex", flexDirection: "column", alignItems: "center", minHeight: 330 }}>
        <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 120, height: 120, filter: lit ? "none" : "grayscale(1) opacity(0.45)", transform: `scale(${1 + 0.1 * k})` }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 80, lineHeight: 1, marginTop: 18, textTransform: "uppercase" }}>{word}</div>
        <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 28, opacity: 0.65, marginTop: 6 }}>{sub}</div>
        <div style={{ marginTop: 20, fontFamily: UI, fontWeight: 800, fontSize: 28, padding: "10px 26px", borderRadius: 12, background: lit ? LIME : "transparent", color: lit ? INK : PAPER, border: `3px solid ${lit ? LIME : PAPER}` }}>
          {lit ? `${done} ✓` : word}
        </div>
      </div>
    </Card>
  );
};

