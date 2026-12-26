// Template: "Depth-Layered Kinetic Captions Behind the Character".
// Layers: background -> back ribbon/graphics -> captions -> character -> front ribbon/graphics -> brand label.
// Inputs (props): voiceover audio, word timings, phrase styling, character source, page theme, gesture track, graphics and SFX cues.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { DISPLAY, FONTS, MONO, SERIF } from "../../fonts";
import { MusicBed, Sfx, type SfxName } from "../../motion";
import { Coin3D, Mascot, type PoseKey, type Word } from "./Mascot";
import type { DepthTheme } from "./theme";

export type CaptionStyle = "serif" | "mega" | "chunky" | "glow" | "outline";
/** One caption phrase: words [from..to] (indexes into words), drawn in one style on its own line(s). */
export type Phrase = { from: number; to: number; style: CaptionStyle; y: number; size?: number; keys?: string[]; hold?: number; align?: "center" | "left" | "right" };
export type Graphic =
  | { kind: "cards"; at: number; until: number; items: { top: string; big: string }[] }
  | { kind: "coins"; at: number; until: number }
  | { kind: "counter"; at: number; until: number; from: number; to: number; label: string }
  | { kind: "stamp"; at: number; until: number; text: string };
export type Character = { kind: "mascot" } | { kind: "video"; src: string } | { kind: "png"; dir: string; count: number; fps?: number };

export type DepthReelProps = {
  theme: DepthTheme;
  words: Word[];
  phrases: Phrase[];
  track: PoseKey[];
  character: Character;
  graphics: Graphic[];
  sfx: { at: number; name: SfxName; volume?: number }[];
  punches: number[];      // seconds where the camera punches in
  audio?: string;         // voiceover (public path); optional for silent previews
  music?: string;
  durationInFrames: number;
};

const FPS = 30;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.25) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const backOut = (t: number, a: number, d = 0.3) => Math.min(1.06, interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2)) }));
const clean = (w: string) => w.replace(/[.,!?:…]+$/g, "");

// ---------------- camera ----------------
function camera(t: number, punches: number[], total: number) {
  let bump = 0;
  for (const p of punches) if (t >= p) bump += 0.045 * Math.exp(-(t - p) * 5) * Math.min(1, (t - p) * 30);
  const push = 1 + 0.05 * (t / total);
  return { scale: push + bump, x: Math.sin(t * 0.6) * 10, y: Math.cos(t * 0.45) * 6 };
}

// ---------------- background ----------------
const Backdrop: React.FC<{ t: number; theme: DepthTheme }> = ({ t, theme }) => (
  <AbsoluteFill style={{ background: theme.bg, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: 300, width: 1480, height: 1400, background: `radial-gradient(closest-side, ${theme.glow}, transparent)`, transform: `scale(${1 + 0.04 * Math.sin(t * 1.3)})` }} />
    {theme.backdrop === "money" ? (
      <>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1100, height: 900, backgroundImage: `linear-gradient(${theme.accent}22 2px, transparent 2px), linear-gradient(90deg, ${theme.accent}22 2px, transparent 2px)`, backgroundSize: "90px 90px", transform: "perspective(700px) rotateX(62deg)", transformOrigin: "50% 0%", maskImage: "linear-gradient(transparent, black 30%, transparent 95%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: DISPLAY, fontSize: 1300, lineHeight: 1, color: theme.accent, opacity: 0.05, filter: "blur(6px)" }}>₹</div>
      </>
    ) : (
      <>
        {[180, 540, 900].map((x, i) => (
          <div key={i} style={{ position: "absolute", left: x - 260, top: -120, width: 520, height: 900, background: `conic-gradient(from 160deg at 50% 0%, transparent 0deg, rgba(255,255,255,0.14) 20deg, transparent 40deg)`, filter: "blur(18px)", opacity: 0.7 + 0.3 * Math.sin(t * 2 + i) }} />
        ))}
        <div style={{ position: "absolute", left: -100, right: -100, top: 1450, height: 600, background: "radial-gradient(60% 50% at 50% 0%, rgba(40,180,80,0.35), transparent)" }} />
      </>
    )}
    {/* depth bokeh */}
    {Array.from({ length: 14 }, (_, i) => {
      const s = 30 + ((i * 37) % 70);
      return <div key={i} style={{ position: "absolute", left: (i * 173) % 1080, top: 160 + ((i * 251) % 1500) + Math.sin(t * 0.7 + i) * 20, width: s, height: s, borderRadius: "50%", background: i % 3 ? theme.accent : theme.accent2, opacity: 0.12, filter: `blur(${6 + (i % 4) * 4}px)` }} />;
    })}
  </AbsoluteFill>
);

// ---------------- ribbon (one path, split into a back half and a front half) ----------------
const RIBBON = "M 1180 560 C 760 420, 200 560, 150 900 C 110 1180, 560 1330, 1180 1180";
const Ribbon: React.FC<{ t: number; theme: DepthTheme; layer: "back" | "front" }> = ({ t, theme, layer }) => {
  const draw = e(t, 0.15, 1.1);
  const len = 2600;
  const id = `rb-${layer}`;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={theme.accent} stopOpacity="0.15" /><stop offset="0.5" stopColor={theme.accent} /><stop offset="1" stopColor={theme.accent2} />
        </linearGradient>
        <clipPath id={`${id}-c`}>{layer === "back" ? <rect x={-200} y={-200} width={1500} height={1260} /> : <rect x={-200} y={1060} width={1500} height={1000} />}</clipPath>
        <filter id={`${id}-f`}><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      <g clipPath={`url(#${id}-c)`} style={{ opacity: layer === "back" ? 0.85 : 1 }}>
        <path d={RIBBON} fill="none" stroke={theme.accent} strokeWidth={70} strokeLinecap="round" filter={`url(#${id}-f)`} opacity={0.35} strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
        <path d={RIBBON} fill="none" stroke={`url(#${id}-g)`} strokeWidth={46} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
        <path d={RIBBON} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={6} strokeLinecap="round" strokeDasharray={`160 ${len}`} strokeDashoffset={-((t * 900) % (len + 160)) + 160} transform="translate(0 -12)" />
      </g>
    </svg>
  );
};

// ---------------- captions ----------------
const styleFor = (s: CaptionStyle, theme: DepthTheme, size?: number): React.CSSProperties => {
  switch (s) {
    case "serif": return { fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: size ?? 120, color: theme.text, letterSpacing: 1, textShadow: "0 10px 30px rgba(0,0,0,0.5)" };
    case "mega": return { fontFamily: DISPLAY, fontSize: size ?? 230, lineHeight: 0.92, color: theme.text, textTransform: "uppercase", letterSpacing: 2 };
    case "chunky": return { fontFamily: FONTS.Poppins, fontStyle: "italic", fontWeight: 900, fontSize: size ?? 118, color: theme.text, letterSpacing: -1, textShadow: "0 8px 24px rgba(0,0,0,0.45)" };
    case "glow": return { fontFamily: DISPLAY, fontSize: size ?? 260, lineHeight: 0.92, color: theme.accent, textTransform: "uppercase", textShadow: `0 0 18px ${theme.accent}, 0 0 60px ${theme.accent}99, 0 0 120px ${theme.accent}55` };
    case "outline": return { fontFamily: DISPLAY, fontSize: size ?? 250, lineHeight: 0.92, color: "transparent", WebkitTextStroke: `5px ${theme.accent}`, textTransform: "uppercase" };
  }
};

const Captions: React.FC<{ t: number; p: DepthReelProps }> = ({ t, p }) => {
  const { words, phrases, theme } = p;
  return (
    <>
      {phrases.map((ph, n) => {
        const start = words[ph.from].start - 0.08;
        const nextStart = phrases[n + 1] ? words[phrases[n + 1].from].start - 0.08 : Infinity;
        const end = ph.hold ?? nextStart;
        if (t < start || t > end + 0.25) return null;
        const out = e(t, end, 0.22);
        const base = styleFor(ph.style, theme, ph.size);
        return (
          <div key={n} data-el="caption" data-kind="content" style={{ position: "absolute", left: 70, width: 880, top: ph.y, textAlign: ph.align ?? "center", lineHeight: 1, opacity: 1 - out, filter: `blur(${out * 16}px)`, transform: `scale(${1 + out * 0.12})` }}>
            {words.slice(ph.from, ph.to + 1).map((w, i) => {
              const k = backOut(t, w.start - 0.04, 0.28);
              const blur = (1 - e(t, w.start - 0.04, 0.22)) * 14;
              const key = ph.keys?.includes(clean(w.word).toLowerCase());
              const hl = key ? e(t, w.start + 0.05, 0.2) : 0;
              return (
                <span key={i} style={{ ...base, display: "inline-block", marginRight: ph.style === "serif" || ph.style === "chunky" ? "0.22em" : "0.12em", opacity: k > 0 ? Math.min(1, k * 1.4) : 0,
                  transform: `translateY(${(1 - Math.min(1, k)) * 50}px) scale(${0.7 + 0.3 * k})`, filter: `blur(${blur}px)`, position: "relative",
                  ...(key && ph.style !== "glow" && ph.style !== "outline" ? { color: theme.ink } : {}) }}>
                  {key && ph.style !== "glow" && ph.style !== "outline" && (
                    <span style={{ position: "absolute", left: "-0.1em", right: "-0.1em", top: "12%", bottom: "8%", background: theme.accent, borderRadius: 10, transformOrigin: "0 50%", transform: `scaleX(${hl}) skewX(-8deg)`, zIndex: -1, boxShadow: `0 0 40px ${theme.accent}88` }} />
                  )}
                  {clean(w.word)}
                </span>
              );
            })}
          </div>
        );
      })}
    </>
  );
};

// ---------------- character layer ----------------
const CharacterLayer: React.FC<{ t: number; f: number; p: DepthReelProps }> = ({ t, f, p }) => {
  const coins = p.graphics.find((g) => g.kind === "coins");
  const coinK = coins ? backOut(t, coins.at, 0.4) * (1 - e(t, coins.until, 0.3)) : 0;
  const holdCoin = p.track.some((k) => k.pose === "five") ? 0 : 0;
  void holdCoin;
  const style: React.CSSProperties = { position: "absolute", inset: 0, filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.75))" };
  if (p.character.kind === "video") return <div style={style}><OffthreadVideo src={staticFile(p.character.src)} transparent muted style={{ width: 1080, height: 1920, objectFit: "cover" }} /></div>;
  if (p.character.kind === "png") {
    const ch = p.character;
    const i = Math.floor((f * (ch.fps ?? 30)) / FPS) % ch.count;
    return <div style={style}><Img src={staticFile(`${ch.dir}/${String(i).padStart(4, "0")}.png`)} style={{ width: 1080, height: 1920, objectFit: "cover" }} /></div>;
  }
  return (
    <div style={style}>
      <ThreeCanvas width={1080} height={1920} linear={false} shadows camera={{ fov: 30, position: [0, 0.35, 13] }} gl={{ alpha: true, antialias: true }} style={{ position: "absolute", inset: 0 }}>
        <Mascot t={t} words={p.words} track={p.track} theme={p.theme} />
        {coinK > 0 && Array.from({ length: 7 }, (_, i) => {
          const a = (i / 7) * Math.PI * 2 + t * 1.6;
          return <Coin3D key={i} scale={coinK * (0.9 + (i % 3) * 0.15)} spin={t * 4 + i} position={[Math.cos(a) * 2.05 * coinK, -1.2 + Math.sin(i * 1.7) * 0.45, Math.sin(a) * 1.4]} />;
        })}
      </ThreeCanvas>
    </div>
  );
};

// ---------------- foreground graphics ----------------
const Graphics: React.FC<{ t: number; p: DepthReelProps }> = ({ t, p }) => {
  const { theme } = p;
  return (
    <>
      {p.graphics.map((g, gi) => {
        if (t < g.at - 0.05 || t > g.until + 0.3) return null;
        const out = e(t, g.until, 0.25);
        if (g.kind === "cards") {
          const pos = [[150, 1250, -10], [320, 1340, -5], [510, 1370, 0], [700, 1340, 5], [870, 1250, 10]];
          return (
            <React.Fragment key={gi}>
              {g.items.map((it, i) => {
                const k = backOut(t, g.at + i * 0.07, 0.35);
                const [x, y, r] = pos[i];
                return (
                  <div key={i} data-el="card" data-kind="content" style={{ position: "absolute", left: Math.min(x, 900) - 85, top: y + Math.sin(t * 3 + i) * 8, width: 170, height: 200, borderRadius: 26, border: `3px solid ${theme.accent}`,
                    background: "linear-gradient(160deg, rgba(255,255,255,0.16), rgba(255,255,255,0.03))", backdropFilter: "blur(14px)", boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 30px ${theme.accent}44`,
                    transform: `rotate(${r}deg) scale(${k * (1 - out)})`, opacity: 1 - out, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: theme.accent }}>{it.top}</div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 70, color: "#fff", marginTop: 6 }}>{it.big}</div>
                  </div>
                );
              })}
            </React.Fragment>
          );
        }
        if (g.kind === "counter") {
          const v = Math.round(interpolate(t, [g.at, g.at + 0.7], [g.from, g.to], C));
          return (
            <div key={gi} data-el="card" data-kind="content" style={{ position: "absolute", left: 80, top: 1300, display: "flex", alignItems: "center", gap: 18, padding: "14px 26px", borderRadius: 22, background: "rgba(0,0,0,0.55)", border: `3px solid ${theme.accent}`, backdropFilter: "blur(10px)", transform: `scale(${backOut(t, g.at) * (1 - out)})`, transformOrigin: "0 50%" }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 96, color: theme.accent, textShadow: `0 0 30px ${theme.accent}` }}>{v}/{g.to}</div>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, color: "#fff", lineHeight: 1.2 }}>{g.label}</div>
            </div>
          );
        }
        if (g.kind === "stamp") {
          return (
            <div key={gi} data-el="card" data-kind="content" style={{ position: "absolute", right: 150, top: 1300, fontFamily: DISPLAY, fontSize: 92, color: theme.ink, background: theme.accent, padding: "4px 28px", borderRadius: 18, transform: `rotate(-8deg) scale(${backOut(t, g.at) * (1 - out)})`, boxShadow: `0 0 50px ${theme.accent}99` }}>{g.text}</div>
          );
        }
        return null;
      })}
    </>
  );
};

const BrandLabel: React.FC<{ theme: DepthTheme }> = ({ theme }) => (
  <div style={{ position: "absolute", left: 70, top: 1470, display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", borderRadius: 999, background: "rgba(0,0,0,0.45)", border: `2px solid ${theme.accent}66`, backdropFilter: "blur(8px)" }}>
    <div style={{ width: 14, height: 14, borderRadius: 7, background: theme.accent, boxShadow: `0 0 14px ${theme.accent}` }} />
    <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: "#fff", letterSpacing: 1 }}>{theme.page}</div>
  </div>
);

export const DepthReel: React.FC<DepthReelProps> = (p) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cam = camera(t, p.punches, p.durationInFrames / FPS);
  const layer = (depth: number): React.CSSProperties => ({ position: "absolute", inset: 0, transform: `translate(${cam.x * depth}px, ${cam.y * depth}px) scale(${1 + (cam.scale - 1) * depth})` });
  return (
    <AbsoluteFill style={{ background: p.theme.bg, overflow: "hidden" }}>
      <div style={layer(0.4)}><Backdrop t={t} theme={p.theme} /></div>
      <div style={layer(0.7)}><Ribbon t={t} theme={p.theme} layer="back" /></div>
      <div style={layer(0.85)}><Captions t={t} p={p} /></div>
      <div style={layer(1)}><CharacterLayer t={t} f={f} p={p} /></div>
      <div style={layer(1.15)}><Ribbon t={t} theme={p.theme} layer="front" /><Graphics t={t} p={p} /></div>
      <BrandLabel theme={p.theme} />
      {p.audio && <Audio src={staticFile(p.audio)} />}
      {p.music && <MusicBed src={p.music} volume={0.08} total={p.durationInFrames} />}
      {p.sfx.map((s, i) => <Sfx key={i} at={Math.round(s.at * FPS)} name={s.name} volume={s.volume ?? 0.3} />)}
    </AbsoluteFill>
  );
};
