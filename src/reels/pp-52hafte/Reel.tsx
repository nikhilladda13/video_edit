// Reel "pp-52hafte" (Paisa Plot): 52 hafte ka challenge -> ₹1,37,800 in 2027.
// Look: Neon Tubes (Lemo-Opuscar library grammar): neon signs on a wet brick wall at night, rain,
// every sign strikes with a two-flash flicker, December's sign cracks and drains, the 52-week chart
// is a board of small tubes that strike one by one, and the street doubles in the wet asphalt.
// Pure math, no outside facts: 100 x (1+..+52) = 1,37,800; Jan 4 weeks = 1,000; Dec 4 weeks = 20,200.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { loadFont as loadNeon } from "@remotion/google-fonts/TiltNeon";
import { loadFont as loadScript } from "@remotion/google-fonts/Neonderthaw";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { Chip } from "../../paisaplot/Plot";
import words from "../../../public/reels/pp-52hafte/captions.words.json";

const NEON = loadNeon("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const SCRIPT = loadScript("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const AUDIO = "reels/pp-52hafte/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.6) * 30);
export const durationInFrames = END;

// tube colours
const CYAN = "#1FF2D9", PINK = "#FF3D9E", RED = "#FF2A08", BLUE = "#3D75FF", AMBER = "#FFB020", GREEN = "#7CFF4F", WHITE = "#FFF6EC";
const KEYS = /^(₹100|2027|₹1,37,800!?|december|rukna|priya|₹200|zyada|₹1,000|pizza|shaadiyaan|₹20,200!?|haar|ulta|january|chart|52|₹5,200|kaato|tight|bonus|darti|a|b|c|comment|screenshot|follow|paisa|plot)[.,!?:]*$/i;
const FLOOR = 1450; // wall meets the wet street

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const rnd = (s: number) => { const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/** Light level of a tube: two-flash strike at `a`, steady hum, optional failure at `fail`, off at `off`. */
const lit = (t: number, a: number, fail?: number, off?: number, seed = 1) => {
  if (t < a) return 0;
  if (off !== undefined && t >= off) return 0;
  const s = t - a;
  let v: number;
  if (s < 0.06) v = 1; else if (s < 0.13) v = 0.05; else if (s < 0.18) v = 0.8; else if (s < 0.24) v = 0.15; else v = 1;
  v *= 0.95 + 0.05 * Math.sin(t * 120 + seed * 7); // mains hum
  if (fail !== undefined && t >= fail) {
    const f = t - fail;
    if (f < 0.05) return 1.6; // crack flash
    const flick = rnd(Math.floor(t * 24) + seed) > 0.45 ? 1 : 0.1;
    return Math.max(0, 1 - f / 0.9) * flick * 0.8;
  }
  return v;
};
const glow = (c: string, k: number, big = 1) =>
  k <= 0.02 ? "none" : `0 0 ${3 * big}px ${c}, 0 0 ${10 * big}px ${c}, 0 0 ${24 * big * k}px ${c}, 0 0 ${52 * big * k}px ${c}`;

// ---------- signs ----------
/** A neon word, on a dark painted board or straight on the wall. Unlit tubes show as grey glass. */
const Sign: React.FC<{ t: number; a: number; x: number; y: number; text: string; c: string; size?: number; fail?: number; off?: number; board?: boolean; script?: boolean; w?: number; align?: "left" | "center" | "right"; seed?: number; tilt?: number }> = ({ t, a, x, y, text, c, size = 120, fail, off, board = true, script, w = 780, align = "center", seed = 1, tilt = 0 }) => {
  if (t < a - (board ? 0.6 : 0)) return null;
  const k = lit(t, a, fail, off, seed);
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", left: x, top: y, width: w, textAlign: align, transform: `rotate(${tilt}deg)` }}>
      <span style={{ display: "inline-block", padding: board ? `${size * 0.12}px ${size * 0.28}px` : 0, borderRadius: 18, background: board ? "rgba(10,14,26,0.86)" : undefined, border: board ? "3px solid rgba(255,255,255,0.06)" : undefined, boxShadow: board ? `0 0 ${120 * Math.min(1, k)}px ${c}55, inset 0 0 40px rgba(0,0,0,0.6)` : undefined }}>
        <span style={{ fontFamily: script ? SCRIPT : NEON, fontSize: size, lineHeight: 1.05, whiteSpace: "nowrap", color: k > 0.3 ? WHITE : "rgba(150,150,160,0.35)", textShadow: glow(c, Math.min(1.4, k), size / 110), WebkitTextStroke: k > 0.3 ? `${Math.max(1, size / 60)}px ${c}` : undefined }}>{text}</span>
      </span>
    </div>
  );
};
/** A tube bar (meters, charts). */
const Tube: React.FC<{ t: number; a: number; x: number; y: number; w: number; h: number; c: string; fail?: number; off?: number; seed?: number; grow?: number }> = ({ t, a, x, y, w, h, c, fail, off, seed = 1, grow = 0 }) => {
  const k = lit(t, a, fail, off, seed);
  const g = grow > 0 ? interpolate(t, [a, a + grow], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1;
  const hh = Math.max(4, h * g);
  return (
    <div style={{ position: "absolute", left: x, top: y + h - hh, width: w, height: hh, borderRadius: Math.min(w, h) / 2, background: k > 0.3 ? WHITE : "rgba(150,150,160,0.25)", border: k > 0.3 ? `3px solid ${c}` : "2px solid rgba(255,255,255,0.12)", boxShadow: glow(c, Math.min(1.4, k)) }} />
  );
};

// ---------- the street ----------
const Wall: React.FC = () => (
  <>
    <AbsoluteFill style={{ backgroundColor: "#2A1A1C", backgroundImage: "repeating-linear-gradient(0deg, rgba(8,5,8,0.95) 0 4px, transparent 4px 64px), repeating-linear-gradient(90deg, rgba(8,5,8,0.8) 0 4px, transparent 4px 132px)", opacity: 0.55 }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 0%, rgba(5,4,8,0.8) 72%)" }} />
  </>
);
const Street: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: FLOOR, width: 1080, height: 1920 - FLOOR, background: "linear-gradient(180deg, #0E0D14 0%, #050409 100%)" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 8, background: "#222030" }} />
  </div>
);
const Rain: React.FC<{ t: number }> = ({ t }) => (
  <>
    {Array.from({ length: 70 }, (_, i) => {
      const sp = 1500 + rnd(i) * 900, x0 = rnd(i + 3) * 1300 - 60;
      const y = ((rnd(i + 9) * 2200 + t * sp) % 2200) - 200;
      return <div key={i} style={{ position: "absolute", left: x0 - y * 0.18, top: y, width: 2, height: 46 + rnd(i + 5) * 40, background: "rgba(200,220,255,0.2)", transform: "rotate(10deg)" }} />;
    })}
  </>
);

// 52-cell neon board: 4 columns x 13 rows.
const GX = 70, GY = 470, CW = 195, RH = 58;
const ORDER = Array.from({ length: 50 }, (_, i) => i + 2).sort((p, q) => rnd(p * 3.1) - rnd(q * 3.1));
const doneAt = (k: number) => (k === 1 ? 36.75 : k === 52 ? 38.6 : 34.3 + ORDER.indexOf(k) * (4.2 / 50));
const sumDone = (t: number) => Array.from({ length: 52 }, (_, i) => i + 1).reduce((s, k) => s + (t >= doneAt(k) ? k * 100 : 0), 0);
const Board: React.FC<{ t: number; a: number; all?: number }> = ({ t, a, all }) => (
  <>
    {Array.from({ length: 52 }, (_, i) => {
      const k = i + 1, x = GX + (i % 4) * CW, y = GY + Math.floor(i / 4) * RH;
      if (t < a + i * 0.02) return null;
      const on = all !== undefined ? all + i * 0.012 : doneAt(k);
      const c = k === 1 && all === undefined ? BLUE : k === 52 && all === undefined ? RED : GREEN;
      const kk = Math.min(1, lit(t, on, undefined, undefined, k));
      return (
        <div key={k} style={{ position: "absolute", left: x + 6, top: y + 5, width: CW - 12, height: RH - 10, borderRadius: 10, border: `3px solid ${kk > 0.3 ? c : "rgba(255,255,255,0.14)"}`, boxShadow: glow(c, kk * 0.6), background: "rgba(10,14,26,0.8)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NEON, fontSize: 30, color: kk > 0.3 ? WHITE : "rgba(180,180,190,0.45)", textShadow: glow(c, kk * 0.7, 0.4) }}>
          {fmt(k * 100)}
        </div>
      );
    })}
  </>
);

// ---------- scenes (all signs live on the wall above FLOOR) ----------
const Signs: React.FC<{ t: number }> = ({ t }) => {
  const sc = (a: number, b: number) => t >= a && t < b;
  return (
    <>
      {/* 1 hook */}
      {sc(0, 5.5) && <>
        <Sign t={t} a={-1} x={70} y={290} text="52 HAFTE CHALLENGE" c={PINK} size={50} />
        <Sign t={t} a={-1} x={70} y={420} text="₹100" c={CYAN} size={250} board={false} />
        <Sign t={t} a={1.84} x={70} y={760} text="2027 MEIN ↓" c={AMBER} size={60} />
        <Sign t={t} a={3.82} x={70} y={930} text="₹1,37,800" c={GREEN} size={170} board={false} />
      </>}

      {/* 2 December breaks it */}
      {sc(5.5, 9.1) && <>
        <Sign t={t} a={5.55} x={70} y={300} text="PAR..." c={AMBER} size={60} />
        <Sign t={t} a={6.0} x={70} y={450} text="DECEMBER" c={RED} size={140} fail={7.35} seed={4} />
        <Sign t={t} a={7.5} x={70} y={760} text="CHALLENGE OFF?" c={PINK} size={80} />
        <Sign t={t} a={8.27} x={70} y={1000} text="END TAK RUKNA ↓" c={BLUE} size={56} />
      </>}

      {/* 3 Priya's plan: a meter that grows +₹100 a week */}
      {sc(9.1, 15.3) && <>
        <Sign t={t} a={9.15} x={90} w={740} y={280} text="Priya ka plan" c={PINK} size={112} board={false} script />
        {[[10.37, 100], [11.96, 200], [13.22, 300]].map(([a, v], i) => (
          <React.Fragment key={i}>
            <Sign t={t} a={a} x={70} y={500 + i * 170} w={330} align="left" text={`HAFTA ${i + 1}`} c={CYAN} size={58} board={false} seed={i + 5} />
            <Tube t={t} a={a + 0.1} x={340} y={520 + i * 170} w={(v / 300) * 440} h={44} c={CYAN} seed={i + 9} />
            <Sign t={t} a={a + 0.3} x={560} y={570 + i * 170} w={290} align="right" text={fmt(v)} c={AMBER} size={48} board={false} seed={i + 12} />
          </React.Fragment>
        ))}
        <Sign t={t} a={13.74} x={70} y={1060} text="+₹100 HAR HAFTE" c={GREEN} size={78} />
      </>}

      {/* 4 Jan vs Dec on one scale (₹5,200 = 560 px) */}
      {sc(15.3, 24.6) && <>
        <Sign t={t} a={15.34} x={70} y={290} text="JANUARY" c={GREEN} size={70} w={380} />
        <Sign t={t} a={16.6} x={70} y={420} text="₹1,000" c={GREEN} size={96} w={380} board={false} />
        <Sign t={t} a={17.27} x={70} y={560} text="< 1 PIZZA" c={AMBER} size={50} w={380} />
        {[100, 200, 300, 400].map((v, i) => <Tube key={i} t={t} a={15.5 + i * 0.12} x={110 + i * 72} y={1330 - Math.max(14, (v * 560) / 5200)} w={46} h={Math.max(14, (v * 560) / 5200)} c={GREEN} seed={i} />)}
        <Sign t={t} a={18.67} x={470} y={290} text="DECEMBER" c={RED} size={70} w={380} />
        {[4900, 5000, 5100, 5200].map((v, i) => <Tube key={i} t={t} a={18.75 + i * 0.1} x={510 + i * 80} y={1330 - (v * 560) / 5200} w={52} h={(v * 560) / 5200} c={RED} seed={i + 20} grow={0.5} />)}
        <Sign t={t} a={19.9} x={90} y={700} text="SHAADI" c={PINK} size={46} w={360} tilt={-4} />
        <Sign t={t} a={20.62} x={90} y={800} text="GIFTS" c={AMBER} size={46} w={360} tilt={3} />
        <Sign t={t} a={21.18} x={90} y={900} text="PARTY" c={BLUE} size={46} w={360} tilt={-2} />
        <Sign t={t} a={22.98} x={430} y={420} text="₹20,200" c={RED} size={104} w={440} board={false} seed={30} />
      </>}

      {/* 5 Priya quits: the meter cracks and drains */}
      {sc(24.6, 26.5) && <>
        <Sign t={t} a={24.62} x={70} y={330} text="HAFTA 48 / 52" c={AMBER} size={70} fail={25.6} seed={41} />
        <Tube t={t} a={24.62} x={120} y={560} w={680} h={50} c={AMBER} fail={25.6} seed={42} />
        <Sign t={t} a={25.89} x={70} y={760} text="QUIT." c={RED} size={260} board={false} seed={43} />
      </>}

      {/* 6 reverse: same pain, in January */}
      {sc(26.5, 29.6) && <>
        <Sign t={t} a={26.54} x={70} y={290} text="ULTA CHALO?" c={AMBER} size={110} />
        {[5200, 5100, 5000, 4900].map((v, i) => <Tube key={i} t={t} a={27.0 + i * 0.08} x={110 + i * 80} y={1330 - (v * 560) / 5200} w={52} h={(v * 560) / 5200} c={RED} seed={i + 50} grow={0.4} />)}
        {[400, 300, 200, 100].map((v, i) => <Tube key={i} t={t} a={27.3 + i * 0.08} x={540 + i * 72} y={1330 - Math.max(14, (v * 560) / 5200)} w={46} h={Math.max(14, (v * 560) / 5200)} c={GREEN} seed={i + 60} />)}
        <Sign t={t} a={27.0} x={70} y={1345} text="JAN" c={RED} size={40} w={380} board={false} />
        <Sign t={t} a={27.3} x={470} y={1345} text="DEC" c={GREEN} size={40} w={380} board={false} />
        <Sign t={t} a={27.51} x={470} y={560} text="WAHI ₹20,200" c={RED} size={54} w={380} />
        <Sign t={t} a={28.19} x={470} y={680} text="BAS JAN MEIN" c={PINK} size={46} w={380} />
      </>}

      {/* 7 the real fix: the 52-tube chart */}
      {sc(29.6, 39.0) && <>
        <Sign t={t} a={29.62} x={90} y={270} text="asli jugaad" c={PINK} size={84} w={380} align="left" board={false} script />
        <Sign t={t} a={30.53} x={70} y={370} text="CHART" c={GREEN} size={80} w={400} align="left" board={false} />
        {t >= 34.3 && <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 470, width: 380, top: 290, textAlign: "right", fontFamily: NEON }}>
          <div style={{ fontSize: 32, color: WHITE, textShadow: glow(AMBER, 0.7, 0.4) }}>BACHAT</div>
          <div style={{ fontSize: 86, lineHeight: 1, color: WHITE, WebkitTextStroke: `2px ${AMBER}`, textShadow: glow(AMBER, 1, 0.9) }}>{fmt(sumDone(t))}</div>
        </div>}
        <Board t={t} a={30.7} />
        <Sign t={t} a={36.2} x={GX + CW + 20} y={GY - 10} w={300} align="left" text="TIGHT HAFTA" c={BLUE} size={34} />
        <Sign t={t} a={37.3} x={GX + 20} y={GY + 12 * RH - 10} w={360} align="left" text="BONUS AAYA" c={RED} size={34} />
      </>}

      {/* 8 strike = life */}
      {sc(39.0, 41.6) && <>
        <Sign t={t} a={39.04} x={70} y={300} text="IS BAAR" c={PINK} size={60} />
        <Sign t={t} a={39.1} x={70} y={430} text="52/52" c={GREEN} size={250} board={false} />
        <Sign t={t} a={40.18} x={70} y={800} text="DECEMBER SE" c={AMBER} size={84} />
        <Sign t={t} a={40.9} x={70} y={950} text="NAHI DARTI" c={PINK} size={84} />
      </>}

      {/* 9 A / B / C: two switch off, one stays */}
      {sc(41.6, 46.1) && <>
        <Sign t={t} a={41.67} x={70} y={290} text="TUM KAUNSA KAROGE?" c={AMBER} size={62} />
        <Sign t={t} a={42.91} x={70} y={480} text="A · SEEDHA" c={BLUE} size={96} off={45.0} />
        <Sign t={t} a={43.61} x={70} y={660} text="B · ULTA" c={PINK} size={96} off={45.0} />
        <Sign t={t} a={44.78} x={70} y={840} text="C · CHART" c={GREEN} size={110} />
        <Sign t={t} a={45.41} x={70} y={1060} text="COMMENT KARO ↓" c={RED} size={60} />
      </>}

      {/* 10 the lit chart, for the screenshot */}
      {sc(46.1, 60) && <>
        <Sign t={t} a={46.15} x={70} y={290} text="52 HAFTE CHART · 2027" c={PINK} size={54} />
        <Board t={t} a={46.15} all={46.4} />
        <Sign t={t} a={47.0} x={70} y={1240} text="TOTAL ₹1,37,800" c={AMBER} size={60} w={460} align="left" board={false} />
        <Sign t={t} a={49.29} x={540} y={1255} text="@the.paisa.plot" c={PINK} size={38} w={310} align="right" board={false} />
      </>}
    </>
  );
};

const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const sh = (a: number, amp: number) => (t >= a && t < a + 0.3 ? (rnd(Math.floor(t * 60)) - 0.5) * amp * (1 - (t - a) / 0.3) : 0);
  const sx = sh(7.35, 16) + sh(22.98, 22) + sh(25.6, 14);
  const final = t > 46.1;
  const push = final ? 1 : interpolate(t % 9.5, [0, 9.5], [1.0, 1.03]);
  const blackout = [5.5, 9.1, 15.3, 24.6, 26.5, 29.6, 39.0, 41.6, 46.1].some((b) => t >= b - 0.05 && t < b + 0.04);
  return (
    <AbsoluteFill style={{ background: "#050409", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translateX(${sx}px) scale(${push})`, transformOrigin: "50% 40%" }}>
        <Wall />
        <Street />
        {/* the signs doubled in the wet street */}
        <div style={{ position: "absolute", left: 0, top: FLOOR, width: 1080, height: 1920 - FLOOR, overflow: "hidden", opacity: 0.3, filter: "blur(5px)" }}>
          <div style={{ position: "absolute", left: 0, top: -FLOOR, width: 1080, height: 1920, transform: "scaleY(-1)", transformOrigin: `50% ${FLOOR}px` }}><Signs t={t} /></div>
        </div>
        <Signs t={t} />
        <Rain t={t} />
      </AbsoluteFill>
      {blackout && <AbsoluteFill style={{ background: "rgba(0,0,0,0.85)" }} />}
      <Chip words={words} keys={KEYS} top={1420} maxWords={3} />
    </AbsoluteFill>
  );
};

const s = (x: number) => Math.round(x * 30);
export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Film />
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    {[0.02, 1.84, 3.82, 5.55, 6.0, 8.27, 9.15, 10.37, 11.96, 13.22, 13.74, 15.34, 16.6, 17.27, 18.67, 19.9, 20.62, 21.18, 26.54, 29.62, 30.53, 39.04, 40.18, 40.9, 41.67, 42.91, 43.61, 44.78, 45.41, 46.15, 49.29].map((x) => <Sfx key={x} at={s(x)} name="click" />)}
    <Sfx at={s(3.82)} name="ding" />
    <Sfx at={s(7.35)} name="glitch" />
    <Sfx at={s(18.75)} name="rise" />
    <Sfx at={s(22.98)} name="boom" />
    <Sfx at={s(25.6)} name="glitch" />
    <Sfx at={s(25.89)} name="impact" />
    <Sfx at={s(26.54)} name="rewind" />
    {[34.4, 35.0, 35.6, 36.2, 36.75, 37.3, 37.9, 38.6].map((x) => <Sfx key={x} at={s(x)} name="tick" />)}
    <Sfx at={s(38.6)} name="ding" />
    <Sfx at={s(39.1)} name="boom" />
    <Sfx at={s(45.0)} name="pop" />
  </ReelFrame>
);
