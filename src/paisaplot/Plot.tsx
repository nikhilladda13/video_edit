// Paisa Plot story template (v3). Built from what the reference reels share:
// fixed header with segmented progress + chapter counter, mono chapter labels,
// huge condensed all-caps headlines (second line in the accent), hard-outlined UI cards
// with offset shadows, short subtitle chips, rolling numbers, stickers, shape wipes.
// Two surfaces (paper / ink) alternate by scene; lime is the accent.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

export const PAPER = "#F2EEE4";
export const INK = "#121212";
export const LIME = "#D8FF3E";
export const MUTED = "#8C877C";
export const ALERT = "#FF4D2E";
const SANS = FONTS.Bricolage;
const UI = FONTS.Inter;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

export type Surface = "paper" | "ink";
const fg = (s: Surface) => (s === "ink" ? PAPER : INK);

/** Background, grain, header (handle, segmented progress, chapter counter) and chapter label. */
export const PlotFrame: React.FC<{ surface: Surface; chapter: number; chapters: number; label: string; from: number; total: number; wipeFrom?: Surface }> = ({
  surface,
  chapter,
  chapters,
  label,
  from,
  total,
  wipeFrom,
}) => {
  const f = useCurrentFrame();
  const c = fg(surface);
  const r = wipeFrom ? interpolate(f, [from, from + 9], [0, 150], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 150;
  const segDone = Math.min(1, (f - from) / Math.max(1, total));
  const lk = interpolate(f, [from + 2, from + 10], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      {wipeFrom ? <AbsoluteFill style={{ background: wipeFrom === "ink" ? INK : PAPER }} /> : null}
      <AbsoluteFill style={{ background: surface === "ink" ? INK : PAPER, clipPath: `circle(${r}% at 50% 55%)` }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: surface === "ink" ? 0.07 : 0.12, mixBlendMode: surface === "ink" ? "screen" : "multiply" }}>
          <filter id={`pg${surface}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 5} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#pg${surface})`} />
        </svg>
        {/* header */}
        <div style={{ position: "absolute", top: 228, left: 60, width: 900, display: "flex", gap: 8 }}>
          {Array.from({ length: chapters }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: c, opacity: 0.18, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: c, opacity: 1, transformOrigin: "left", transform: `scaleX(${i < chapter - 1 ? 1 : i === chapter - 1 ? segDone : 0})` }} />
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", top: 246, left: 60, width: 900, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: c, opacity: 0.7 }}>
          <span>@THE.PAISA.PLOT</span>
          <span>
            {String(chapter).padStart(2, "0")} / {String(chapters).padStart(2, "0")}
          </span>
        </div>
        <div style={{ position: "absolute", top: 300, left: 60, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: surface === "ink" ? LIME : INK, opacity: lk, transform: `translateX(${(1 - lk) * -30}px)` }}>
          <span style={{ background: surface === "ink" ? "transparent" : LIME, padding: surface === "ink" ? 0 : "2px 10px" }}>
            ● {String(chapter).padStart(2, "0")} — {label}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Wraps scene content so it is revealed with the same circle wipe as PlotFrame. */
export const Reveal: React.FC<{ from: number; on?: boolean; children: React.ReactNode }> = ({ from, on = true, children }) => {
  const f = useCurrentFrame();
  const r = on ? interpolate(f, [from, from + 9], [0, 150], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 150;
  return <AbsoluteFill style={{ clipPath: r >= 150 ? undefined : `circle(${r}% at 50% 55%)` }}>{children}</AbsoluteFill>;
};

type HWord = { t: string; at: number; accent?: boolean };
/** Condensed all-caps headline. Each word lands on its spoken frame (outline, then fill). */
export const Headline: React.FC<{ lines: HWord[][]; surface: Surface; size?: number; top: number; align?: "left" | "center"; out?: number }> = ({ lines, surface, size = 150, top, align = "left", out }) => {
  const f = useCurrentFrame();
  const c = fg(surface);
  const fade = out !== undefined ? interpolate(f, [out, out + 5], [1, 0], clamp) : 1;
  const first = Math.min(...lines.flat().map((w) => w.at));
  if (f < first) return null;
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, textAlign: align, fontFamily: DISPLAY, fontSize: size, lineHeight: 1.02, textTransform: "uppercase", letterSpacing: 1, opacity: fade }}>
      {lines.map((ln, i) => (
        <div key={i} style={{ display: "flex", flexWrap: "wrap", gap: size * 0.2, justifyContent: align === "center" ? "center" : "flex-start", marginTop: i ? size * 0.02 : 0 }}>
          {ln.map((w, j) => {
            if (f < w.at) return <span key={j} style={{ visibility: "hidden" }}>{w.t}</span>;
            const k = interpolate(f, [w.at, w.at + 4], [0, 1], { ...clamp, easing: ease });
            const fill = interpolate(f, [w.at + 1, w.at + 6], [0, 1], clamp);
            const col = w.accent ? (surface === "ink" ? LIME : INK) : c;
            const hl = w.accent && surface === "paper";
            return (
              <span
                key={j}
                style={{
                  display: "inline-block",
                  color: `rgba(0,0,0,0)`,
                  WebkitTextStroke: `${3 * (1 - fill)}px ${col}`,
                  transform: `translateY(${(1 - k) * size * 0.35}px)`,
                  position: "relative",
                  padding: hl ? "0 12px" : 0,
                }}
              >
                {hl ? <span data-fx="hl" style={{ position: "absolute", left: 0, right: 0, top: "18%", bottom: "4%", background: LIME, transform: `skewX(-6deg) scaleX(${fill})`, transformOrigin: "left", borderRadius: 6 }} /> : null}
                <span style={{ position: "relative", color: col, opacity: fill }}>{w.t}</span>
                <span style={{ position: "absolute", left: hl ? 12 : 0, top: 0, color: "rgba(0,0,0,0)", WebkitTextStroke: `3px ${col}`, opacity: 1 - fill }}>{w.t}</span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Hard-outlined card with offset shadow; flips in from below. */
export const Card: React.FC<{ at: number; surface: Surface; top: number; width?: number; left?: number; dark?: boolean; children: React.ReactNode; out?: number }> = ({ at, surface, top, width = 900, left = 60, dark, children, out }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
  const kk = Math.min(1, k);
  const fade = out !== undefined ? interpolate(f, [out, out + 5], [1, 0], clamp) : 1;
  const border = surface === "ink" ? PAPER : INK;
  const shadow = surface === "ink" ? LIME : INK;
  return (
    <div style={{ position: "absolute", top, left, width, perspective: 1600, opacity: fade }}>
      <div
        data-el="card"
        data-kind="content"
        style={{
          background: dark ? "#1B1B1B" : "#FFFDF8",
          color: dark ? PAPER : INK,
          border: `4px solid ${border}`,
          borderRadius: 22,
          boxShadow: `12px 12px 0 ${shadow}`,
          transform: `rotateX(${(1 - kk) * -70}deg) translateY(${(1 - k) * 80}px)`,
          transformOrigin: "50% 100%",
          opacity: Math.min(1, k * 2),
          fontFamily: UI,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Counting number: steps through clean values (nearest `step`) with a small vertical kick on each change. */
export const Odometer: React.FC<{ value: number; size: number; color: string; prefix?: string; font?: string; step?: number }> = ({ value, size, color, prefix = "₹", font = DISPLAY, step = 100 }) => {
  const f = useCurrentFrame();
  const v = Math.max(0, Math.round(value / step) * step);
  const moving = Math.abs(value - v) > 0.5 || Math.abs(value - Math.round(value)) > 0.01;
  return (
    <div style={{ fontFamily: font, fontSize: size, lineHeight: 1.08, color, transform: moving ? `translateY(${Math.sin(f * 2.4) * 3}px)` : undefined }}>
      {prefix}
      {v.toLocaleString("en-IN")}
    </div>
  );
};

/** Tilted sticker label that pops in. */
export const Sticker: React.FC<{ at: number; text: string; top: number; left: number; rotate?: number; tone?: "lime" | "ink" | "alert"; size?: number }> = ({ at, text, top, left, rotate = -4, tone = "lime", size = 40 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
  const bg = tone === "lime" ? LIME : tone === "alert" ? ALERT : INK;
  const col = tone === "ink" ? PAPER : INK;
  return (
    <div
      data-el="sticker"
      data-kind="content"
      data-overlap-ok="card"
      style={{ position: "absolute", top, left, transform: `rotate(${rotate}deg) scale(${k})`, background: bg, color: col, fontFamily: DISPLAY, fontSize: size, letterSpacing: 1, padding: `${size * 0.12}px ${size * 0.4}px`, border: `4px solid ${INK}`, boxShadow: `6px 6px 0 ${INK}`, whiteSpace: "nowrap", textTransform: "uppercase" }}
    >
      {text}
    </div>
  );
};

/** Subtitle chip: the current short phrase, keywords highlighted. */
export const Chip: React.FC<{ words: { word: string; start: number; end: number }[]; keys: RegExp; top?: number; maxWords?: number }> = ({ words, keys, top = 1420, maxWords = 3 }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const groups: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => {
    cur.push(i);
    if (/[.,!?…]$/.test(w.word) || cur.length >= maxWords) {
      groups.push(cur);
      cur = [];
    }
  });
  if (cur.length) groups.push(cur);
  let g = groups.find((ix) => words[ix[0]].start - 0.04 <= t && t < (groups[groups.indexOf(ix) + 1] ? words[groups[groups.indexOf(ix) + 1][0]].start - 0.04 : words[ix[ix.length - 1]].end + 0.4));
  if (!g) return null;
  const st = words[g[0]].start * 30;
  const k = interpolate(f, [st, st + 4], [0.85, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <div style={{ position: "absolute", top, left: 60, width: 900, display: "flex", justifyContent: "center" }}>
      <div
        data-el="captions"
        data-kind="captions"
        style={{ background: "#FFFDF8", border: `4px solid ${INK}`, boxShadow: `6px 6px 0 ${INK}`, borderRadius: 10, padding: "8px 22px", fontFamily: SANS, fontWeight: 800, fontSize: 52, color: INK, transform: `scale(${k})`, whiteSpace: "nowrap" }}
      >
        {g.map((i, n) => {
          const raw = words[i].word.replace(/[.,!?…]+$/, "").replace(/\.\.\.$/, "");
          const key = keys.test(raw);
          return (
            <span key={i} style={{ background: key ? LIME : "transparent", padding: key ? "0 6px" : 0, marginLeft: n ? 12 : 0, opacity: words[i].start <= t + 0.02 ? 1 : 0.35 }}>
              {raw}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** VHS rewind look over a time-reversed replay. */
export const VHS: React.FC<{ from: number; to: number; label: string; labelAt: number }> = ({ from, to, label, labelAt }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const shake = Math.sin(f * 2.7) * 10;
  const bandY = ((f - from) * 97) % 1920;
  const lk = interpolate(f, [labelAt, labelAt + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 5, transform: "translateZ(0)" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 2px, transparent 2px 5px)", transform: `translateY(${shake}px)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: bandY, height: 90, background: "rgba(255,255,255,0.18)", filter: "blur(6px)" }} />
      <AbsoluteFill style={{ background: "rgba(20,20,40,0.28)", mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", top: 1260, left: 60, fontFamily: MONO, fontWeight: 800, fontSize: 64, color: "#fff", textShadow: "4px 0 #f0f, -4px 0 #0ff" }}>◀◀ REWIND</div>
      <div style={{ position: "absolute", top: 1345, left: 60, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: "#fff", opacity: 0.85 }}>
        DAY {Math.max(1, 5 - Math.floor(((f - from) / (to - from)) * 5))}
      </div>
      {f >= labelAt ? (
        <div style={{ position: "absolute", top: 760, left: 60, width: 900, textAlign: "center" }}>
          <span
            data-el="sticker"
            data-kind="content"
            data-overlap-ok="card"
            style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: 170, lineHeight: 1, color: INK, background: LIME, padding: "6px 30px", border: `5px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, transform: `scale(${lk}) rotate(-3deg)` }}
          >
            {label.toUpperCase()}
          </span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Final card: next episode + logo + tagline. */
export const NextUp: React.FC<{ at: number; ep: string; line: string }> = ({ at, ep, line }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease });
  return (
    <div data-el="endcard" data-kind="content" style={{ position: "absolute", top: 420, left: 60, width: 900, color: PAPER, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: LIME }}>KAL · 8 PM</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 300, lineHeight: 0.95, marginTop: 10 }}>{ep}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 84, lineHeight: 1.05, marginTop: 16, textTransform: "uppercase" }}>{line}</div>
      <div style={{ height: 4, background: PAPER, opacity: 0.25, margin: "60px 0 40px" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 96, letterSpacing: -5, lineHeight: 0.85, color: LIME }}>
          paisa
          <br />
          plot.
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 34, textAlign: "right" }}>
          Money, but make
          <br />
          it a story.
        </div>
      </div>
    </div>
  );
};

export { MONO, DISPLAY, UI, SANS };
