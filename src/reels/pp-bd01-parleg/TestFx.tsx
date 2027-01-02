// Business Decoded EP 1: 10 s effects test (user, 2 Jan 2027: "no visual effects... not even 1% of the reference").
// Scene A (0-5 s): Parle-G and Independence Glucose Boost fly in, collide (flash + shake), a scanner compares them.
// Scene B (5-10 s): whip transition, 3D-tilted India map draws itself, 1,500 shop dots spread out from the big cities,
// a counter runs to 30,00,000. All motion in code; packs are real photos.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadTight } from "@remotion/google-fonts/InterTight";
import { Sfx } from "../../motion";
import { DOTS, INDIA_PATH, MAP_H, MAP_W } from "./indiaMap";

const TIGHT = loadTight("normal", { weights: ["700", "800", "900"] }).fontFamily;
const YEL = "#FFC933";
const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const eo = (f: number, a: number, b: number, from = 0, to = 1, e = Easing.out(Easing.cubic)) => interpolate(f, [a, b], [from, to], { ...c, easing: e });
const img = (n: string) => staticFile(`reels/pp-bd01-parleg/img/${n}`);
export const FX_FRAMES = 300;
const CUT = 150;

export const Grain: React.FC = () => {
  return (
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: 0.05, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={3} /></filter>
      <rect width="100%" height="100%" filter="url(#g)" />
    </svg>
  );
};
/** Caption like the reference: white caps, black outline, one line. */
const Cap: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 1380, left: 60, width: 840, textAlign: "center" }}>
    <span style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 50, color: "#fff", WebkitTextStroke: "2px #000", paintOrder: "stroke fill", textShadow: "0 4px 0 #000, 0 8px 20px rgba(0,0,0,0.8)" }}>{text}</span>
  </div>
);
/** Title letters drop in one by one. */
const Stagger: React.FC<{ text: string; at: number; size: number; color?: string }> = ({ text, at, size, color = "#fff" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: size, letterSpacing: -3, color, lineHeight: 1, whiteSpace: "nowrap" }}>
      {text.split("").map((ch, i) => {
        const k = eo(f, at + i * 1.5, at + i * 1.5 + 9, 0, 1, Easing.out(Easing.back(2)));
        return <span key={i} style={{ display: "inline-block", opacity: Math.min(1, k * 1.6), transform: `translateY(${(1 - k) * -70}px) rotate(${(1 - k) * -12}deg)`, textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>{ch === " " ? "\u00A0" : ch}</span>;
      })}
    </div>
  );
};

/* ---------------- Scene A: the copy ---------------- */
export const CopyScene: React.FC<{ dur?: number; cap?: boolean }> = ({ dur = CUT, cap = true }) => {
  const f = useCurrentFrame();
  const CUT = dur;
  const HIT = 22;
  const shake = f >= HIT && f < HIT + 10 ? (random(`s${f}`) - 0.5) * 34 * (1 - (f - HIT) / 10) : 0;
  const zoom = 1 + eo(f, HIT, CUT, 0, 0.08, Easing.inOut(Easing.quad));
  // fly-ins with motion blur that clears on landing
  const lx = eo(f, 0, HIT, -900, 90, Easing.in(Easing.quad));
  const rx = eo(f, 6, HIT, 1200, 540, Easing.in(Easing.quad));
  const blurL = f < HIT ? 14 * (1 - f / HIT) : 0;
  const blurR = f < HIT ? 14 * (1 - Math.max(0, f - 6) / (HIT - 6)) : 0;
  const recoil = f >= HIT ? Math.sin((f - HIT) / 3) * 26 * Math.exp(-(f - HIT) / 8) : 0;
  const flash = f < HIT ? 0 : eo(f, HIT, HIT + 8, 0.9, 0);
  const scanY = eo(f, 40, 70, 560, 1060, Easing.inOut(Easing.cubic));
  const scanOn = f >= 40 && f <= 74;
  // whip out
  const whip = eo(f, CUT - 12, CUT, 0, -1300, Easing.in(Easing.cubic));
  const whipBlur = eo(f, CUT - 12, CUT, 0, 30, Easing.in(Easing.quad));
  const rows = [
    { t: "PEELA PACK", at: 78 },
    { t: "GLUCOSE BISCUIT", at: 92 },
    { t: "₹5 KA PACK", at: 106 },
  ];
  return (
    <AbsoluteFill style={{ background: "#07080D", transform: `translateX(${whip}px)`, filter: `blur(${whipBlur}px)` }}>
      {/* studio light: warm spot + moving sweep */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 45% at 50% 44%, rgba(255,190,60,0.30), rgba(0,0,0,0) 70%)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(105deg, rgba(255,255,255,0) ${20 + f * 0.5}%, rgba(255,230,160,0.10) ${30 + f * 0.5}%, rgba(255,255,255,0) ${40 + f * 0.5}%)` }} />
      {/* floor reflection line */}
      <div style={{ position: "absolute", top: 1090, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, rgba(255,201,51,0.5), transparent)", opacity: eo(f, HIT, HIT + 10) }} />
      <AbsoluteFill style={{ transform: `translate(${shake}px, ${shake * 0.6}px) scale(${zoom})` }}>
        <div style={{ position: "absolute", top: 350, left: 60, width: 960, display: "flex", justifyContent: "center" }}>
          <Stagger text="EKDUM COPY?" at={HIT + 4} size={128} />
        </div>
        <Img src={img("parleg.png")} style={{ position: "absolute", left: lx - recoil, top: 640, width: 440, transform: `rotate(${-8 - recoil * 0.2}deg)`, filter: `blur(${blurL}px) drop-shadow(0 40px 40px rgba(0,0,0,0.7))` }} />
        <Img src={img("ind-glucose.png")} style={{ position: "absolute", left: rx + recoil, top: 700, width: 440, borderRadius: 18, transform: `rotate(${7 + recoil * 0.2}deg)`, filter: `blur(${blurR}px) drop-shadow(0 40px 40px rgba(0,0,0,0.7))` }} />
        {/* impact spark ring */}
        {f >= HIT && f < HIT + 16 ? (
          <div style={{ position: "absolute", left: 540 - 200, top: 850 - 200, width: 400, height: 400, borderRadius: "50%", border: `${10 * (1 - (f - HIT) / 16)}px solid ${YEL}`, transform: `scale(${0.2 + (f - HIT) / 8})`, opacity: 1 - (f - HIT) / 16 }} />
        ) : null}
        {/* scanner */}
        {scanOn ? (
          <div style={{ position: "absolute", left: 40, right: 40, top: scanY, height: 6, background: YEL, boxShadow: `0 0 30px 10px rgba(255,201,51,0.55)`, borderRadius: 3 }} />
        ) : null}
        {/* compare rows */}
        {rows.map((r, i) => {
          const k = eo(f, r.at, r.at + 10, 0, 1, Easing.out(Easing.back(1.6)));
          return (
            <div key={i} style={{ position: "absolute", top: 1120 + i * 74, left: 110, width: 860, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * 80}px)` }}>
              <Img src={staticFile("emoji/check.png")} style={{ width: 54, height: 54, transform: `scale(${k})` }} />
              <div style={{ flex: 1, margin: "0 18px", height: 3, background: "rgba(255,255,255,0.25)", transformOrigin: "left", transform: `scaleX(${k})` }} />
              <span style={{ fontFamily: TIGHT, fontWeight: 800, fontSize: 42, color: "#fff", letterSpacing: 1 }}>{r.t}</span>
              <div style={{ flex: 1, margin: "0 18px", height: 3, background: "rgba(255,255,255,0.25)", transformOrigin: "right", transform: `scaleX(${k})` }} />
              <Img src={staticFile("emoji/check.png")} style={{ width: 54, height: 54, transform: `scale(${k})` }} />
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      {cap ? <Cap text="EKDUM MILTE-JULTE COPY" /> : null}
    </AbsoluteFill>
  );
};

/* ---------------- Scene B: 30 lakh shops ---------------- */
const inr = (n: number) => {
  const s = Math.round(n).toString();
  if (s.length <= 3) return s;
  const last = s.slice(-3); let rest = s.slice(0, -3);
  const parts: string[] = [];
  while (rest.length > 2) { parts.unshift(rest.slice(-2)); rest = rest.slice(0, -2); }
  if (rest) parts.unshift(rest);
  return parts.join(",") + "," + last;
};
export const MapScene: React.FC<{ cap?: boolean }> = ({ cap = true }) => {
  const f = useCurrentFrame();
  const whipIn = eo(f, 0, 12, 1300, 0, Easing.out(Easing.cubic));
  const whipBlur = eo(f, 0, 12, 30, 0);
  const draw = eo(f, 4, 40, 1, 0, Easing.inOut(Easing.cubic));
  const D0 = 20, D1 = 100;
  const shown = Math.min(DOTS.length, Math.ceil(eo(f, D0, D1, 0, DOTS.length, Easing.in(Easing.quad))) + 1);
  const count = eo(f, D0, D1, 0, 3000000, Easing.in(Easing.quad));
  const done = f >= D1;
  const tilt = eo(f, 0, 150, 30, 18, Easing.inOut(Easing.quad));
  const scale = eo(f, 0, 150, 0.92, 1.06, Easing.inOut(Easing.quad));
  const pulse = done ? 1 + Math.sin((f - D1) / 2.5) * 0.03 * Math.exp(-(f - D1) / 12) : 1;
  const mx = (1080 - MAP_W) / 2, my = 560;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #14224A 0%, #070B18 70%)", transform: `translateX(${whipIn}px)`, filter: `blur(${whipBlur}px)` }}>
      {/* glowing grid floor */}
      <AbsoluteFill style={{ perspective: 1200 }}>
        <div style={{ position: "absolute", left: -400, right: -400, top: 700, height: 1600, transform: "rotateX(70deg)", backgroundImage: "linear-gradient(rgba(90,140,255,0.18) 2px, transparent 2px), linear-gradient(90deg, rgba(90,140,255,0.18) 2px, transparent 2px)", backgroundSize: "90px 90px", backgroundPosition: `0 ${f * 3}px`, maskImage: "linear-gradient(180deg, transparent, #000 30%, transparent 90%)", WebkitMaskImage: "linear-gradient(180deg, transparent, #000 30%, transparent 90%)" }} />
      </AbsoluteFill>
      {/* counter */}
      <div style={{ position: "absolute", top: 270, left: 60, width: 960, textAlign: "center", transform: `scale(${pulse})` }}>
        <div style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 150, color: YEL, letterSpacing: -4, lineHeight: 1, fontVariantNumeric: "tabular-nums", textShadow: "0 0 30px rgba(255,201,51,0.35), 0 8px 30px rgba(0,0,0,0.6)" }}>{inr(count)}</div>
        <div style={{ fontFamily: TIGHT, fontWeight: 800, fontSize: 44, color: "rgba(255,255,255,0.85)", letterSpacing: 6, marginTop: 8 }}>DUKAANEIN</div>
      </div>
      {/* 3D map */}
      <AbsoluteFill style={{ perspective: 1400 }}>
        <div style={{ position: "absolute", left: mx, top: my, width: MAP_W, height: MAP_H, transform: `rotateX(${tilt}deg) scale(${scale})`, transformOrigin: "50% 60%" }}>
          <svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`} style={{ overflow: "visible" }}>
            <defs>
              <filter id="glow"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <path d={INDIA_PATH} fill={`rgba(255,201,51,${0.06 + 0.08 * eo(f, 30, 60)})`} stroke={YEL} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={draw} filter="url(#glow)" strokeLinejoin="round" />
            {DOTS.slice(0, shown).map(([x, y], i) => {
              const born = D0 + (D1 - D0) * Math.sqrt(i / DOTS.length);
              const k = Easing.out(Easing.cubic)(Math.min(1, Math.max(0, (f - born) / 10)));
              return <circle key={i} cx={x} cy={y - (1 - k) * 24} r={3.4} fill={YEL} opacity={k} />;
            })}
            {/* pulse rings at the first dots (the big cities) */}
            {[0, 40, 90, 150, 220].map((i, j) => {
              const t = (f - D0 - j * 6) % 40;
              if (f < D0 + j * 6 || !DOTS[i]) return null;
              return <circle key={j} cx={DOTS[i][0]} cy={DOTS[i][1]} r={6 + t * 1.6} fill="none" stroke={YEL} strokeWidth={3} opacity={Math.max(0, 1 - t / 40)} />;
            })}
          </svg>
        </div>
      </AbsoluteFill>
      {cap ? <Cap text="30 LAKH DUKAANON TAK MAAL" /> : null}
    </AbsoluteFill>
  );
};

export const BD01TestFx: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {f < CUT ? <CopyScene /> : <Sequence from={CUT} layout="none"><MapScene /></Sequence>}
      <Grain />
      <div style={{ position: "absolute", top: 236, left: 60, fontFamily: TIGHT, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: "#fff", background: "rgba(0,0,0,0.5)", padding: "7px 14px", borderRadius: 8, borderLeft: `5px solid ${YEL}` }}>BUSINESS DECODED · EP 1</div>
      <Sfx at={0} name="whoosh" /><Sfx at={6} name="whoosh" /><Sfx at={21} name="impact" /><Sfx at={26} name="pop" />
      <Sfx at={40} name="glitch" /><Sfx at={78} name="ding" /><Sfx at={92} name="ding" /><Sfx at={106} name="ding" />
      <Sfx at={CUT - 12} name="whoosh" /><Sfx at={CUT + 4} name="whoosh" />
      {[24, 44, 60, 74, 86, 96, 104, 110, 114].map((t, i) => <Sfx key={i} at={CUT + t} name="tick" />)}
      <Sfx at={CUT + 118} name="boom" />
    </AbsoluteFill>
  );
};
