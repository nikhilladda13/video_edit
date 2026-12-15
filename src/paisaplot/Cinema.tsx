// Paisa Plot template: lime background, black text, white-on-black highlights,
// kinetic typography, black UI cards, flashes, glitch and a slow camera push. Same frame every episode.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../fonts";

export const LIME = "#D8FF3E";
export const RED = "#FF3B30";
export const INK = "#0A0A0A";
export const CREAM = "#FFFFFF";
/** Highlight colour: any word given this (or LIME/RED) renders white on a black block. */
export const HI = "#FFFFFF";
const F = FONTS.Bricolage;
const UI = FONTS.Inter;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Background, moving film grain, vignette, slim progress line and corner marks. */
export const CinemaFrame: React.FC<{ ep: string; total: number; tint?: string }> = ({ ep, total, tint }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: LIME }} />
      {tint ? <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${tint} 0%, transparent 60%)` }} /> : null}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.12, mixBlendMode: "multiply" }}>
        <filter id="cg">
          <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed={f % 7} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cg)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,0.14) 100%)" }} />
      <div style={{ position: "absolute", top: 230, left: 60, right: 120, height: 4, background: "rgba(0,0,0,0.12)" }}>
        <div style={{ width: `${Math.min(100, (f / total) * 100)}%`, height: "100%", background: INK }} />
      </div>
      <div style={{ position: "absolute", top: 250, left: 60, right: 120, display: "flex", justifyContent: "space-between", fontFamily: F, fontSize: 28, fontWeight: 700, color: INK, opacity: 0.6, letterSpacing: 1 }}>
        <span>paisa plot.</span>
        <span>{ep}</span>
      </div>
    </AbsoluteFill>
  );
};

/** Slow push-in for a scene (camera move). */
export const Push: React.FC<{ from: number; to: number; amount?: number; children: React.ReactNode }> = ({ from, to, amount = 0.06, children }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [from, to], [1, 1 + amount], clamp);
  return <AbsoluteFill data-fx="push" style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

/** Full-screen flash on an impact. */
export const Flash: React.FC<{ at: number; color?: string; frames?: number }> = ({ at, color = "#fff", frames = 6 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + frames], [0.85, 0], clamp);
  return f < at ? null : <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} />;
};

/** A word that slams in (scale + blur), optional colour and RGB split. */
export const Slam: React.FC<{ text: string; at: number; size?: number; color?: string; weight?: number; split?: boolean; align?: "left" | "center" }> = ({ text, at, size = 160, color, weight = 800, split, align = "center" }) => {
  const hi = !!color;
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < at) return null;
  const base: React.CSSProperties = { fontFamily: F, fontWeight: weight, fontSize: size, letterSpacing: -size * 0.045, lineHeight: 0.92, textAlign: align };
  const jitter = split ? Math.sin(f * 2.3) * 6 * (1 - Math.min(1, (f - at) / 20)) : 0;
  return (
    <div data-el="title" data-kind="content" style={{ position: "relative", transform: `scale(${1.35 - 0.35 * k})`, filter: `blur(${(1 - k) * 14}px)`, opacity: k }}>
      {split ? (
        <>
          <div data-fx="split" style={{ ...base, color: "#FFFFFF", position: "absolute", inset: 0, transform: `translateX(${-5 - jitter}px)`, opacity: 0.9 }}>{text}</div>
          <div data-fx="split" style={{ ...base, color: "#000000", position: "absolute", inset: 0, transform: `translateX(${5 + jitter}px)`, opacity: 0.35 }}>{text}</div>
        </>
      ) : null}
      <div style={{ ...base, color: hi ? HI : INK, position: "relative", lineHeight: hi ? 1.12 : 0.92, marginTop: hi ? size * 0.12 : 0 }}>
        <span style={hi ? { background: INK, padding: `0 ${size * 0.12}px`, borderRadius: size * 0.08, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" } : undefined}>{text}</span>
      </div>
    </div>
  );
};

/** Lines of words appearing on their spoken frames. */
export const Lines: React.FC<{ lines: { t: string; at: number; c?: string }[][]; size?: number; align?: "left" | "center" }> = ({ lines, size = 110, align = "left" }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="title" data-kind="content" style={{ fontFamily: F, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.045, color: INK, textAlign: align }}>
      {lines.map((ln, i) => (
        <div key={i} style={{ display: "flex", gap: size * 0.24, justifyContent: align === "center" ? "center" : "flex-start", flexWrap: "wrap" }}>
          {ln.map((w, j) => {
            const k = interpolate(f, [w.at, w.at + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
            return (
              <span key={j} style={{ color: w.c ? HI : INK, background: w.c ? INK : undefined, padding: w.c ? `0 ${size * 0.12}px ${size * 0.04}px` : undefined, borderRadius: size * 0.08, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, filter: `blur(${(1 - k) * 8}px)`, display: "inline-block" }}>
                {w.t}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Giant digital clock with blinking colon. */
export const Clock: React.FC<{ at: number; time: string; ampm: string }> = ({ at, time, ampm }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0.85, 1], clamp);
  const [h, m] = time.split(":");
  const colon = Math.floor((f - at) / 15) % 2 === 0;
  return (
    <div data-el="number" data-kind="content" style={{ textAlign: "center", opacity: k, fontFamily: UI, color: INK }}>
      <div style={{ fontSize: 300, fontWeight: 800, letterSpacing: -14, lineHeight: 1 }}>
        {h}
        <span style={{ opacity: colon ? 1 : 0.15 }}>:</span>
        {m}
      </div>
      <div style={{ display: "inline-block", fontSize: 54, fontWeight: 800, color: HI, background: INK, letterSpacing: 10, padding: "6px 22px 6px 32px", borderRadius: 14, marginTop: 10 }}>{ampm}</div>
    </div>
  );
};

/** Realistic bank-app balance screen. */
export const BankCard: React.FC<{ at: number; name: string; balance: string; rows: [string, string][] }> = ({ at, name, balance, rows }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div data-el="card" data-kind="content" style={{ width: 860, borderRadius: 48, background: INK, border: "none", padding: "46px 50px", fontFamily: UI, color: CREAM, opacity: k, transform: `translateY(${(1 - k) * 60}px)`, boxShadow: "0 40px 90px rgba(0,0,0,0.28)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, color: "#9A9AA2", fontWeight: 600 }}>
        <span>Savings A/c · {name}</span>
        <span>●●●● 4821</span>
      </div>
      <div style={{ fontSize: 30, color: "#9A9AA2", marginTop: 40, fontWeight: 600 }}>Available balance</div>
      <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, color: LIME, lineHeight: 1.05 }}>{balance}</div>
      <div style={{ height: 2, background: "#26262A", margin: "34px 0 10px" }} />
      {rows.map(([l, v], i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 34, padding: "14px 0", fontWeight: 600, opacity: interpolate(f, [at + 8 + i * 3, at + 14 + i * 3], [0, 1], clamp) }}>
          <span style={{ color: "#C9C9CF" }}>{l}</span>
          <span style={{ color: CREAM }}>{v}</span>
        </div>
      ))}
    </div>
  );
};

/** iOS-like notification banner. Words after blurAfter are blurred; optional action button with a tap. */
export const Notification: React.FC<{ at: number; app: string; title: string; body: string; blurAfter?: number; button?: string; tapAt?: number }> = ({ at, app, title, body, blurAfter = 999, button, tapAt }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const tapped = tapAt !== undefined && f >= tapAt;
  const press = tapAt !== undefined ? interpolate(f, [tapAt, tapAt + 3, tapAt + 8], [1, 0.9, 1], clamp) : 1;
  return (
    <div data-el="card" data-kind="content" style={{ width: 880, borderRadius: 44, background: INK, border: "none", padding: "34px 40px", fontFamily: UI, color: CREAM, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * -220}px)`, boxShadow: "0 30px 90px rgba(0,0,0,0.3)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#A9A9B0", fontWeight: 600 }}>
        <div style={{ width: 46, height: 46, borderRadius: 12, background: LIME, color: INK, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 28 }}>₹</div>
        <span style={{ flex: 1 }}>{app.toUpperCase()}</span>
        <span>now</span>
      </div>
      <div style={{ fontSize: 44, fontWeight: 800, marginTop: 18 }}>{title}</div>
      <div style={{ fontSize: 38, lineHeight: 1.3, marginTop: 8, color: "#E4E4E8" }}>
        {body.split(" ").map((w, i) => (
          <span key={i} style={{ filter: i >= blurAfter ? "blur(10px)" : "none" }}>
            {w}{" "}
          </span>
        ))}
      </div>
      {button ? (
        <div style={{ marginTop: 28, position: "relative" }}>
          <div style={{ textAlign: "center", background: tapped ? "#B8E02A" : LIME, color: INK, fontWeight: 900, fontSize: 40, padding: "22px 0", borderRadius: 24, transform: `scale(${press})` }}>{button}</div>
          {tapAt !== undefined && f >= tapAt - 10 ? (
            <div
              style={{
                position: "absolute",
                left: 560,
                top: interpolate(f, [tapAt - 10, tapAt], [140, 30], clamp),
                width: 70,
                height: 70,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.6)",
                border: "4px solid #fff",
                transform: `scale(${tapped ? interpolate(f, [tapAt, tapAt + 8], [1, 1.8], clamp) : 1})`,
                opacity: tapped ? interpolate(f, [tapAt, tapAt + 8], [1, 0], clamp) : 1,
              }}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

/** VHS rewind overlay: scanlines, jitter, timecode. */
export const Rewind: React.FC<{ at: number; to: number; label: string }> = ({ at, to, label }) => {
  const f = useCurrentFrame();
  if (f < at || f > to) return null;
  const shake = Math.sin(f * 3.1) * 8;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0 2px, transparent 2px 6px)", transform: `translateY(${shake}px)` }} />
      <div style={{ position: "absolute", top: 320, left: 80, fontFamily: "monospace", fontSize: 54, fontWeight: 700, color: INK, letterSpacing: 4 }}>◀◀ REWIND</div>
      <div style={{ position: "absolute", top: 320, right: 160, fontFamily: "monospace", fontSize: 54, fontWeight: 700, color: HI, background: INK, padding: "0 14px" }}>{label}</div>
    </AbsoluteFill>
  );
};

/** Big balance draining as expenses are spoken. */
export const Drain: React.FC<{ salary: number; items: { label: string; amount: number; at: number }[] }> = ({ salary, items }) => {
  const f = useCurrentFrame();
  let bal = salary;
  for (const it of items) bal -= it.amount * interpolate(f, [it.at, it.at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const low = bal < salary * 0.3;
  return (
    <div data-el="card" data-kind="content" style={{ width: 900, fontFamily: F, color: INK }}>
      <div style={{ fontFamily: UI, fontSize: 32, color: INK, opacity: 0.6, fontWeight: 700 }}>balance</div>
      <div style={{ fontSize: 176, fontWeight: 800, letterSpacing: -9, lineHeight: 1, color: low ? HI : INK, background: low ? INK : "transparent", display: "inline-block", padding: "4px 18px 10px", marginLeft: -18, borderRadius: 18 }}>₹{Math.round(bal).toLocaleString("en-IN")}</div>
      <div style={{ marginTop: 40 }}>
        {items.map((it, i) => {
          const k = interpolate(f, [it.at, it.at + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
          return (
            <div key={i} data-fx="row" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "16px 0", borderBottom: "3px solid rgba(0,0,0,0.15)", opacity: k, transform: `translateX(${(1 - k) * 80}px)` }}>
              <span style={{ fontSize: 56, fontWeight: 700 }}>{it.label}</span>
              <span style={{ fontSize: 58, fontWeight: 800, color: HI, background: INK, padding: "2px 16px", borderRadius: 12, letterSpacing: -2 }}>−₹{it.amount.toLocaleString("en-IN")}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Small subtitle of the current sentence (bottom of the safe box). */
export const Subtitle: React.FC<{ words: { word: string; start: number; end: number }[] }> = ({ words }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const sents: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => {
    cur.push(i);
    if (/[.?!]$/.test(w.word) || cur.length >= 7) {
      sents.push(cur);
      cur = [];
    }
  });
  if (cur.length) sents.push(cur);
  const s = sents.find((ix) => words[ix[0]].start - 0.05 <= t && t <= words[ix[ix.length - 1]].end + 0.35);
  if (!s) return null;
  return (
    <div data-el="captions" data-kind="captions" style={{ textAlign: "center", fontFamily: F, fontWeight: 600, fontSize: 46, color: CREAM, lineHeight: 1.25 }}>
      <span style={{ background: INK, padding: "8px 20px", borderRadius: 14, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
        {s.map((i) => (
          <span key={i} style={{ color: words[i].start <= t ? CREAM : "rgba(255,255,255,0.45)" }}>
            {words[i].word.toLowerCase()}{" "}
          </span>
        ))}
      </span>
    </div>
  );
};

/** Black end card: next episode + lime logo + tagline. */
export const EndCard2: React.FC<{ at: number; next: string; title: string }> = ({ at, next, title }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < at) return null;
  return (
    <AbsoluteFill style={{ background: INK, alignItems: "flex-start", justifyContent: "center", paddingLeft: 60, fontFamily: F, color: CREAM }}>
      <div data-el="card" data-kind="content" style={{ width: 880, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
        <div style={{ fontWeight: 700, fontSize: 40 }}>kal, 8 PM.</div>
        <div style={{ fontWeight: 800, fontSize: 170, letterSpacing: -9, lineHeight: 0.9, marginTop: 16 }}>{next}</div>
        <div style={{ fontWeight: 700, fontSize: 62, letterSpacing: -2, lineHeight: 1.1, marginTop: 24 }}>{title}</div>
        <div style={{ height: 3, background: CREAM, opacity: 0.2, margin: "70px 0 40px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontWeight: 800, fontSize: 96, letterSpacing: -6, lineHeight: 0.85, color: LIME }}>
            paisa
            <br />
            plot.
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
