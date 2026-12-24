// Reel "od-wobble-seam" (@odds._.decoded): wobble seam explainer in a 3D stadium with mannequin players.
// Flow from the reference reel the user sent (cricketofy); our own words, sourced facts (projects/od-wobble-seam/script.md).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { oddsDecoded } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { timing } from "../../timing";
import { DISPLAY, MONO, UI } from "../../paisaplot/Plot";
import { WobbleSet, type Shot } from "./Scene3D";
import words from "../../../public/reels/od-wobble-seam/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/od-wobble-seam/vo.wav";
const w = (i: number) => t.at(i, 0);
const LAST = words[words.length - 1].end;
export const durationInFrames = Math.round((LAST + 1.0) * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.out(Easing.back(1.7));
const pop = (f: number, at: number) => interpolate(f, [at - 3, at + 7], [0, 1], { ...clamp, easing: back });
const grow = (f: number, at: number, d = 14) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const OR = "#FF8A1F", INK = "#0B1B3A", PAPER = "#FFFFFF";

// scene starts (word indices from captions.words.json)
const S = { hook: 0, name: w(15), normal: w(20), wobble: w(42), pitch: w(63), read: w(79), story: w(87), siraj: w(123), cta: w(145) };

const shotAt = (f: number): Shot => {
  const sec = (a: number) => (f - a) / 30;
  if (f < S.name) return { kind: "ball", t: sec(0), wobble: 1, tilt: 0, spin: 0.15 };
  if (f < S.normal) return { kind: "wide", t: sec(S.name) };
  if (f < w(31)) return { kind: "ball", t: sec(S.normal), wobble: 0, tilt: 0.38, spin: 0.25 };
  if (f < S.wobble) return { kind: "delivery", t: sec(w(31)) * 0.9, path: "out", wobble: 0 };
  if (f < S.pitch) return { kind: "ball", t: sec(S.wobble), wobble: f >= w(52) ? 1 : 0.15, tilt: 0, spin: f >= w(52) ? 0.3 : 0.05 };
  if (f < w(74)) return { kind: "delivery", t: sec(S.pitch) * 0.9, path: "fan", wobble: 1 };
  if (f < S.read) return { kind: "delivery", t: sec(w(74)) * 1.1, path: "straight", wobble: 1 };
  if (f < S.story) return { kind: "batsman", t: sec(S.read), puzzled: grow(f, S.read + 6, 16) };
  if (f < S.siraj) return { kind: "wide", t: sec(S.story) };
  if (f < S.cta) return { kind: "delivery", t: (sec(S.siraj) % 3.2) * 0.9, path: "fan", wobble: 1 };
  return { kind: "wide", t: sec(S.cta) + 4 };
};

/* ---------------------------------------------------------------- overlays */
const Header: React.FC = () => (
  <div style={{ position: "absolute", top: 236, left: 60, width: 900, display: "flex", alignItems: "center", gap: 14 }}>
    <Img src={staticFile("brand/od-round.png")} style={{ width: 64, height: 64, borderRadius: 32 }} />
    <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: PAPER, letterSpacing: 2, textShadow: "0 2px 8px #000" }}>CRICKET SECRETS · ODDS DECODED</div>
  </div>
);

/** Orange pill label at the top (reference style). */
const Pill: React.FC<{ at: number; to: number; text: string; sub?: string; color?: string }> = ({ at, to, text, sub, color = OR }) => {
  const f = useCurrentFrame();
  if (f < at - 3 || f >= to) return null;
  const k = pop(f, at);
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top: 340, left: 60, width: 900, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, transform: `scale(${k})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ background: color, color: INK, fontFamily: DISPLAY, fontSize: 74, padding: "6px 34px", borderRadius: 999, textTransform: "uppercase", boxShadow: "0 10px 30px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>{text}</div>
      {sub ? <div style={{ background: "rgba(11,27,58,0.85)", color: PAPER, fontFamily: UI, fontWeight: 800, fontSize: 38, padding: "8px 26px", borderRadius: 16 }}>{sub}</div> : null}
    </div>
  );
};

const Tag: React.FC<{ at: number; to: number; x: number; y: number; text: string; color: string }> = ({ at, to, x, y, text, color }) => {
  const f = useCurrentFrame();
  if (f < at - 3 || f >= to) return null;
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, background: color, color: INK, fontFamily: MONO, fontWeight: 700, fontSize: 34, padding: "10px 22px", borderRadius: 14, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(0,0,0,0.4)" }}>
      {text}
    </div>
  );
};

const Story: React.FC = () => {
  const f = useCurrentFrame();
  if (f < S.story || f >= S.siraj) return null;
  const wk = Math.round(24 * grow(f, w(117), 20));
  const row = (at: number, year: string, line: string, accent = OR) => {
    const k = pop(f, at);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 24, transform: `translateX(${(1 - k) * -60}px)`, opacity: Math.min(1, k * 1.5) }}>
        <div style={{ width: 150, fontFamily: DISPLAY, fontSize: 56, color: accent }}>{year}</div>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 40, color: PAPER, lineHeight: 1.15 }}>{line}</div>
      </div>
    );
  };
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top: 560, width: 840, borderRadius: 34, background: "rgba(11,27,58,0.88)", border: `3px solid ${OR}`, padding: "36px 40px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 30 }}>
      {row(S.story, "2010", "Pak tour of England: Anderson ne Asif ko dekha")}
      {row(w(102), "GARMI", "Poori summer sirf wobble seam ki practice")}
      {row(w(110), "ASHES", "Australia mein, usi sardi (2010-11)")}
      <div style={{ display: "flex", alignItems: "baseline", gap: 20, justifyContent: "center", opacity: grow(f, w(115), 8) }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 170, color: OR, lineHeight: 1 }}>{wk}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 60, color: PAPER }}>WICKETS</div>
      </div>
      <div style={{ textAlign: "center", fontFamily: UI, fontWeight: 800, fontSize: 38, color: INK, background: "#FFD23F", borderRadius: 14, padding: "8px 0", transform: `scale(${pop(f, w(119))})` }}>England ne Ashes jeeti 🏆</div>
    </div>
  );
};

const Quote: React.FC = () => {
  const f = useCurrentFrame();
  if (f < w(132) || f >= S.cta) return null;
  const k = pop(f, w(132));
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 110, top: 900, width: 800, borderRadius: 30, background: "rgba(255,255,255,0.95)", padding: "28px 34px", boxSizing: "border-box", transform: `scale(${k})`, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 52, color: INK, lineHeight: 1.1 }}>"Kitni move hogi... na mujhe pata, na batsman ko"</div>
      <div style={{ fontFamily: MONO, fontSize: 26, color: "#556", marginTop: 12 }}>— Mohammed Siraj (2025, apne words mein)</div>
    </div>
  );
};

const Versus: React.FC = () => {
  const f = useCurrentFrame();
  if (f < S.cta) return null;
  const side = (name: string, flag: string, at: number, color: string, x: number) => (
    <div style={{ position: "absolute", left: x, top: 560, width: 360, height: 360, borderRadius: 30, background: color, transform: `scale(${pop(f, at)})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
      <div style={{ fontSize: 110 }}>{flag}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 64, color: INK }}>{name}</div>
    </div>
  );
  const fol = w(179);
  const click = fol + 8;
  return (
    <>
      {side("ANDERSON", "🏴󠁧󠁢󠁥󠁮󠁧󠁿", w(151), "#9FD8FF", 110)}
      {side("SIRAJ", "🇮🇳", w(153), "#FFC27A", 570)}
      <div style={{ position: "absolute", left: 450, top: 680, width: 180, height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 90, color: PAPER, textShadow: "0 4px 12px #000", transform: `scale(${pop(f, w(152))})` }}>VS</div>
      <div data-el="pill" data-kind="content" style={{ position: "absolute", left: 160, top: 970, width: 760, height: 100, borderRadius: 50, background: PAPER, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: UI, fontWeight: 800, fontSize: 40, color: INK, transform: `scale(${pop(f, w(154))})` }}>💬 Comment: ANDERSON ya SIRAJ?</div>
      <div data-el="pill" data-kind="content" style={{ position: "absolute", left: 160, top: 1100, width: 760, height: 100, borderRadius: 50, background: "rgba(11,27,58,0.9)", border: `3px solid ${OR}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: UI, fontWeight: 800, fontSize: 36, color: PAPER, transform: `scale(${pop(f, w(156))})` }}>📤 Us dost ko bhejo</div>
      <div data-el="pill" data-kind="content" style={{ position: "absolute", left: 160, top: 1230, width: 760, height: 100, borderRadius: 50, background: f >= click ? "#DDD" : OR, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: UI, fontWeight: 800, fontSize: 38, color: INK, transform: `scale(${pop(f, fol) * (f >= click ? interpolate(f, [click, click + 4, click + 8], [1, 0.92, 1], clamp) : 1)})` }}>{f >= click ? "Following ✓ @odds._.decoded" : "🔔 Follow @odds._.decoded"}</div>
    </>
  );
};

const KEY = /^(wobble|seam|batsman|bowler|inswing|outswing|ungliyan|kalaai|lock|disha|andar|bahar|seedhi|kuch|2010|anderson|asif|practice|ashes|24|siraj|king|comment|follow)$/i;
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= S.cta) return null;
  const s = f / 30;
  let cur = -1;
  for (let i = 0; i < words.length; i++) { if (words[i].start <= s) cur = i; else break; }
  if (cur < 0) return null;
  const s0 = Math.floor(cur / 3) * 3;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1340, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 14, whiteSpace: "nowrap" }}>
      {words.slice(s0, s0 + 3).map((x, i) => {
        const clean = x.word.replace(/[^\w]/g, "");
        const on = s0 + i === cur;
        return (
          <span key={i} style={{ fontFamily: DISPLAY, fontSize: 66, textTransform: "uppercase", color: KEY.test(clean) ? OR : PAPER, opacity: s0 + i <= cur ? 1 : 0.45,
            transform: `scale(${on ? 1.08 : 1})`, WebkitTextStroke: "2px #000", textShadow: "0 4px 10px rgba(0,0,0,0.8)" }}>{x.word.replace(/[,!?.]+$/, "")}</span>
        );
      })}
    </div>
  );
};

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/anthem-rcb.wav" volume={0.14} total={durationInFrames} />
    <Sfx at={0} name="impact" />
    {[S.name, S.normal, S.wobble, S.pitch, S.read, S.story, S.siraj, S.cta].map((a, i) => <Sfx key={i} at={a} name="whoosh" />)}
    <Sfx at={w(18)} name="impact" />
    <Sfx at={w(31) + 27} name="pop" />
    <Sfx at={w(51)} name="click" />
    <Sfx at={S.pitch + 60} name="pop" />
    <Sfx at={w(117)} name="riser" />
    <Sfx at={w(119)} name="ding" />
    <Sfx at={w(152)} name="impact" />
    <Sfx at={w(179) + 8} name="click" />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecoded, debugSafeZones, probe }) => {
  const f = useCurrentFrame();
  const shot = shotAt(f);
  const dim = (f >= S.story && f < S.siraj) || f >= S.cta;
  return (
    <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
      <ThreeCanvas width={1080} height={1920} linear={false} shadows style={{ position: "absolute", inset: 0 }}>
        <WobbleSet shot={shot} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: dim ? "rgba(5,12,28,0.55)" : "linear-gradient(180deg, rgba(5,12,28,0.55) 0%, transparent 25%, transparent 65%, rgba(5,12,28,0.6) 100%)" }} />
      <Header />
      <Pill at={0} to={w(10)} text="KIDHAR MUDEGI?" sub="Batsman ❌" />
      <Pill at={w(10)} to={S.name} text="KIDHAR MUDEGI?" sub="Batsman ❌  Bowler bhi ❌" />
      <Pill at={S.name} to={S.normal} text="WOBBLE SEAM" />
      <Pill at={S.normal} to={S.wobble} text="NORMAL SWING" sub={f >= w(31) ? "Haath + seam = batsman padh leta hai" : "Seam halka tedha"} color="#9FD8FF" />
      <Pill at={S.wobble} to={S.pitch} text="WOBBLE GRIP" sub={f >= w(52) ? "Hawa mein dagmag · koi disha nahi" : "Ungliyan phaili · kalaai lock"} />
      <Pill at={S.pitch} to={S.read} text="PITCH PAR?" />
      <Tag at={w(67)} to={S.read} x={300} y={620} text="SEAM → ANDAR" color="#FFB020" />
      <Tag at={w(71)} to={S.read} x={780} y={620} text="SEAM → BAHAR" color="#4FD1FF" />
      <Tag at={w(75)} to={S.read} x={540} y={720} text="CHAMDA → SEEDHI" color="#FFFFFF" />
      <Pill at={S.read} to={S.story} text="PADHNE KO KUCH NAHI" />
      <Pill at={S.story} to={S.siraj} text="ANDERSON KI KAHANI" />
      <Story />
      <Pill at={S.siraj} to={S.cta} text="INDIA KA HATHIYAR" sub="Mohammed Siraj" />
      <Quote />
      <Pill at={S.cta} to={durationInFrames} text="WOBBLE SEAM KA KING?" />
      <Versus />
      <Captions />
      <Sounds />
    </ReelFrame>
  );
};
