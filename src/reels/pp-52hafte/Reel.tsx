// Reel "pp-52hafte" (Paisa Plot): 52 hafte ka challenge -> ₹1,37,800 in 2027.
// Look: bold data. Big Anton numbers, mono labels, counters and bar charts on one shared scale,
// a hard cut with a new background every few seconds (paper / ink / alert / lime). No cartoons.
// Pure math, no outside facts: 100 x (1+..+52) = 1,37,800; Jan 4 weeks = 1,000; Dec 4 weeks = 20,200.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { ALERT, Chip, INK, LIME, MUTED, PAPER } from "../../paisaplot/Plot";
import { DISPLAY, MONO } from "../../fonts";
import words from "../../../public/reels/pp-52hafte/captions.words.json";

export const AUDIO = "reels/pp-52hafte/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.6) * 30);
export const durationInFrames = END;
const WHITE = "#FFFFFF";
const KEYS = /^(₹100|2027|₹1,37,800!?|december|rukna|priya|₹200|zyada|₹1,000|pizza|shaadiyaan|₹20,200!?|haar|ulta|january|chart|52|₹5,200|kaato|tight|bonus|darti|a|b|c|comment|screenshot|follow|paisa|plot)[.,!?:]*$/i;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (t: number, a: number, d = 0.25) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const popS = (t: number, a: number) => interpolate(t, [a, a + 0.22], [0.55, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const rnd = (s: number) => { const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const shake = (t: number, a: number, amp = 14) => (t >= a && t < a + 0.35 ? (rnd(Math.floor(t * 60)) - 0.5) * amp * (1 - (t - a) / 0.35) : 0);

// ---------- building blocks ----------
const Scene: React.FC<{ t: number; a: number; b: number; bg: string; children: React.ReactNode; first?: boolean }> = ({ t, a, b, bg, children, first }) => {
  if (t < a || t >= b) return null;
  const k = first ? 1 : interpolate(t, [a, a + 0.18], [1.06, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const flash = first ? 0 : interpolate(t, [a, a + 0.12], [0.5, 0], clamp);
  return (
    <AbsoluteFill style={{ background: bg }}>
      <AbsoluteFill style={{ transform: `scale(${k})` }}>{children}</AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{ background: WHITE, opacity: flash }} />}
    </AbsoluteFill>
  );
};
/** Big text that pops in at `a`. */
const T: React.FC<{ t: number; a: number; top: number; text: string; size?: number; c?: string; font?: "d" | "m"; left?: number; width?: number; align?: "left" | "center"; hl?: string; dx?: number }> = ({ t, a, top, text, size = 120, c = INK, font = "d", left = 70, width = 780, align = "center", hl, dx = 0 }) => {
  if (t < a) return null;
  const o = ease(t, a, 0.15);
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", top, left, width, textAlign: align, opacity: o, transform: `translateX(${dx}px) scale(${font === "d" ? popS(t, a) : 1}) translateY(${(1 - o) * 16}px)`, transformOrigin: align === "center" ? "50% 50%" : "0% 50%" }}>
      <span style={{ fontFamily: font === "d" ? DISPLAY : MONO, fontWeight: font === "m" ? 800 : 400, fontSize: size, lineHeight: 1.02, color: c, letterSpacing: font === "m" ? 3 : 1, textTransform: "uppercase", background: hl, padding: hl ? "0 18px" : undefined, borderRadius: hl ? 10 : undefined, whiteSpace: "nowrap" }}>{text}</span>
    </div>
  );
};
/** Rolling counter from `from` to `to` between a and a+d. */
const Count: React.FC<{ t: number; a: number; d: number; from: number; to: number; top: number; size?: number; c?: string; label?: string; lc?: string }> = ({ t, a, d, from, to, top, size = 200, c = INK, label, lc = MUTED }) => {
  if (t < a) return null;
  const v = interpolate(t, [a, a + d], [from, to], { ...clamp, easing: Easing.out(Easing.quad) });
  const r = Math.round(v / 100) * 100;
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", top, left: 70, width: 780, textAlign: "center" }}>
      {label && <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: lc }}>{label}</div>}
      <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color: c, fontVariantNumeric: "tabular-nums" }}>{fmt(r)}</div>
    </div>
  );
};
const Tag: React.FC<{ t: number; a: number; top: number; left: number; text: string; bg?: string; c?: string; size?: number; rot?: number }> = ({ t, a, top, left, text, bg = LIME, c = INK, size = 40, rot = -3 }) => {
  if (t < a) return null;
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", top, left, transform: `rotate(${rot}deg) scale(${popS(t, a)})`, transformOrigin: "0% 50%", background: bg, color: c, fontFamily: MONO, fontWeight: 800, fontSize: size, letterSpacing: 2, padding: "8px 18px", borderRadius: 8, whiteSpace: "nowrap", boxShadow: "0 8px 0 rgba(0,0,0,0.18)" }}>{text}</div>
  );
};

// Bars on one shared scale: ₹5,200 = 560 px, base at y 1180.
const BASE = 1180, SCALE = 560 / 5200;
const Bars: React.FC<{ t: number; a: number; x0: number; vals: number[]; c: string; step?: number; labels?: boolean; lc?: string }> = ({ t, a, x0, vals, c, step = 0.08, labels, lc = INK }) => (
  <>
    {vals.map((v, i) => {
      const g = ease(t, a + i * step, 0.35), h = Math.max(8, v * SCALE) * g;
      return (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: x0 + i * 92, top: BASE - h, width: 72, height: h, background: c, borderRadius: "8px 8px 0 0" }} />
          {labels && g > 0.9 && <div style={{ position: "absolute", left: x0 + i * 92 - 14, width: 100, top: BASE - h - 40, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 24, color: lc }}>{v.toLocaleString("en-IN")}</div>}
        </React.Fragment>
      );
    })}
  </>
);
const Axis: React.FC<{ c: string }> = ({ c }) => <div style={{ position: "absolute", left: 70, width: 780, top: BASE, height: 5, background: c }} />;

// 52-cell tracker: 4 columns x 13 rows.
const GX = 70, GY = 430, CW = 195, RH = 60;
const ORDER = Array.from({ length: 50 }, (_, i) => i + 2).sort((p, q) => rnd(p * 3.1) - rnd(q * 3.1));
const doneAt = (k: number) => (k === 1 ? 36.75 : k === 52 ? 38.6 : 34.3 + ORDER.indexOf(k) * (4.2 / 50));
const Tracker: React.FC<{ t: number; a: number; fill?: boolean; clean?: boolean }> = ({ t, a, fill, clean }) => (
  <>
    {Array.from({ length: 52 }, (_, i) => {
      const k = i + 1, x = GX + (i % 4) * CW, y = GY + Math.floor(i / 4) * RH;
      const inT = ease(t, a + i * (clean ? 0.006 : 0.025), 0.2);
      const done = fill && t >= doneAt(k);
      const hot = !clean && ((k === 1 && t >= 36.2) || (k === 52 && t >= 37.3));
      return (
        <div key={k} style={{ position: "absolute", left: x + 5, top: y + 5, width: CW - 10, height: RH - 10, borderRadius: 8, opacity: inT, transform: `scale(${done && t < doneAt(k) + 0.15 ? 1.12 : 1})`, background: done ? LIME : "rgba(255,255,255,0.07)", border: `3px solid ${hot ? (k === 1 ? "#5BC0FF" : ALERT) : done ? LIME : "rgba(255,255,255,0.25)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 28, color: done ? INK : WHITE, textDecoration: done && !clean ? "line-through" : undefined }}>
          {fmt(k * 100)}
        </div>
      );
    })}
  </>
);
const sumDone = (t: number) => Array.from({ length: 52 }, (_, i) => i + 1).reduce((s, k) => s + (t >= doneAt(k) ? k * 100 : 0), 0);

// ---------- the reel ----------
const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const sx = shake(t, 7.35) + shake(t, 23.26, 22) + shake(t, 25.89);
  return (
    <AbsoluteFill style={{ background: INK, transform: `translateX(${sx}px)` }}>
      {/* 1 hook */}
      <Scene t={t} a={0} b={5.5} bg={INK} first>
        <T t={t} a={-1} top={300} text="52 HAFTE CHALLENGE · 2027" size={32} font="m" c={LIME} />
        <T t={t} a={-1} top={380} text="₹100" size={280} c={WHITE} />
        <T t={t} a={0.9} top={700} text="↓ HAR HAFTE +₹100" size={36} font="m" c={MUTED} />
        <Count t={t} a={1.8} d={2.0} from={100} to={137800} top={800} size={196} c={t >= 3.82 ? LIME : WHITE} label={t >= 3.82 ? "2027 KE END MEIN" : "2027 TAK"} />
        <div style={{ position: "absolute", left: 70, width: 780, top: 1100, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.12)" }}>
          <div style={{ width: `${interpolate(t, [1.8, 3.8], [2, 100], clamp)}%`, height: "100%", borderRadius: 11, background: LIME }} />
        </div>
        <T t={t} a={1.8} top={1140} text={`HAFTA ${Math.round(interpolate(t, [1.8, 3.8], [1, 52], clamp))}/52`} size={28} font="m" c={MUTED} />
      </Scene>

      {/* 2 December will break it */}
      <Scene t={t} a={5.5} b={9.1} bg={ALERT}>
        <T t={t} a={5.5} top={330} text="PAR..." size={60} font="m" c={INK} />
        <T t={t} a={6.0} top={440} text="DECEMBER" size={196} c={INK} />
        <T t={t} a={7.35} top={720} text="CHALLENGE TODEGA" size={100} c={WHITE} />
        <T t={t} a={8.27} top={1000} text="END TAK RUKNA ↓" size={40} font="m" c={INK} hl={WHITE} />
      </Scene>

      {/* 3 Priya's plan: +₹100 each week */}
      <Scene t={t} a={9.1} b={15.3} bg={PAPER}>
        <T t={t} a={9.15} top={300} text="PRIYA KA PLAN" size={40} font="m" c={MUTED} />
        {[["HAFTA 01", 100, 10.37], ["HAFTA 02", 200, 11.96], ["HAFTA 03", 300, 13.22]].map(([l, v, a], i) => {
          const at = a as number; if (t < at) return null;
          const g = ease(t, at, 0.35);
          return (
            <div key={i} data-el="headline" data-kind="content" style={{ position: "absolute", left: 70, top: 420 + i * 190, width: 780 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: DISPLAY, fontSize: 92, color: INK, lineHeight: 1 }}><span>{l as string}</span><span>{fmt(v as number)}</span></div>
              <div style={{ marginTop: 14, height: 30, borderRadius: 15, background: "rgba(0,0,0,0.08)" }}><div style={{ width: `${((v as number) / 300) * 100 * g}%`, height: "100%", borderRadius: 15, background: INK }} /></div>
            </div>
          );
        })}
        <Tag t={t} a={13.74} top={1030} left={180} text="+₹100 HAR HAFTE" size={56} />
      </Scene>

      {/* 4 January: ₹1,000 */}
      <Scene t={t} a={15.3} b={18.6} bg={PAPER}>
        <T t={t} a={15.34} top={300} text="POORA JANUARY" size={40} font="m" c={MUTED} />
        <Count t={t} a={16.2} d={0.5} from={0} to={1000} top={380} size={260} c={INK} />
        <Tag t={t} a={17.27} top={720} left={240} text="1 PIZZA SE BHI KAM" size={44} rot={2} />
        <Axis c={INK} />
        <Bars t={t} a={15.5} x0={260} vals={[100, 200, 300, 400]} c={INK} labels />
      </Scene>

      {/* 5 December: same scale */}
      <Scene t={t} a={18.6} b={24.6} bg={INK}>
        <T t={t} a={18.67} top={290} text="AUR DECEMBER?" size={40} font="m" c={MUTED} />
        <Axis c={WHITE} />
        <Bars t={t} a={18.6} x0={90} vals={[100, 200, 300, 400]} c={LIME} step={0} />
        <Bars t={t} a={18.8} x0={480} vals={[4900, 5000, 5100, 5200]} c={ALERT} step={0.1} labels lc={WHITE} />
        <T t={t} a={18.6} top={1200} text="JAN" size={34} font="m" c={LIME} left={90} width={360} />
        <T t={t} a={18.8} top={1200} text="DEC" size={34} font="m" c={ALERT} left={480} width={360} />
        <Tag t={t} a={19.9} top={700} left={90} text="SHAADI" bg={WHITE} />
        <Tag t={t} a={20.62} top={790} left={110} text="GIFTS" bg={WHITE} rot={3} />
        <Tag t={t} a={21.18} top={880} left={90} text="PARTY" bg={WHITE} />
        {t >= 22.98 && <Count t={t} a={22.98} d={0.4} from={0} to={20200} top={380} size={190} c={ALERT} label="SIRF EK MAHINA" lc={WHITE} />}
      </Scene>

      {/* 6 Priya quits */}
      <Scene t={t} a={24.6} b={26.5} bg={ALERT}>
        <T t={t} a={24.65} top={330} text="PRIYA" size={44} font="m" c={INK} />
        <div style={{ position: "absolute", left: 70, width: 780, top: 450, height: 30, borderRadius: 15, background: "rgba(0,0,0,0.2)" }}>
          <div style={{ width: `${interpolate(t, [24.65, 25.6], [0, 92], clamp)}%`, height: "100%", borderRadius: 15, background: INK }} />
        </div>
        <T t={t} a={24.9} top={500} text={`HAFTA ${Math.round(interpolate(t, [24.65, 25.6], [1, 48], clamp))}/52`} size={34} font="m" c={INK} />
        <T t={t} a={25.89} top={640} text="QUIT." size={330} c={WHITE} />
      </Scene>

      {/* 7 reverse: same pain, just in January */}
      <Scene t={t} a={26.5} b={29.6} bg={PAPER}>
        <T t={t} a={26.54} top={290} text="ULTA CHALO?" size={150} c={INK} />
        <Axis c={INK} />
        <Bars t={t} a={27.0} x0={90} vals={[5200, 5100, 5000, 4900]} c={ALERT} step={0.06} />
        <Bars t={t} a={27.3} x0={480} vals={[400, 300, 200, 100]} c={INK} step={0.06} />
        <T t={t} a={27.0} top={1200} text="JAN" size={34} font="m" c={ALERT} left={90} width={360} />
        <T t={t} a={27.3} top={1200} text="DEC" size={34} font="m" c={INK} left={480} width={360} />
        <Tag t={t} a={27.51} top={760} left={480} text="WAHI ₹20,200" bg={INK} c={WHITE} size={42} />
        <Tag t={t} a={28.19} top={850} left={500} text="BAS JAN MEIN" bg={ALERT} c={WHITE} size={36} rot={2} />
      </Scene>

      {/* 8 the real fix: 52-cell tracker */}
      <Scene t={t} a={29.6} b={39.0} bg={INK}>
        <T t={t} a={29.62} top={270} text="ASLI JUGAAD:" size={34} font="m" c={MUTED} align="left" width={380} />
        <T t={t} a={30.53} top={310} text="CHART" size={110} c={LIME} align="left" width={380} />
        {t >= 34.3 && <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 470, width: 380, top: 290, textAlign: "right" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: MUTED }}>BACHAT</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 86, color: t >= 38.6 ? LIME : WHITE, lineHeight: 1 }}>{fmt(sumDone(t))}</div>
        </div>}
        <Tracker t={t} a={31.0} fill />
        <Tag t={t} a={36.2} top={GY - 4} left={GX + CW + 10} text="TIGHT HAFTA" bg="#5BC0FF" size={30} />
        <Tag t={t} a={37.3} top={GY + 12 * RH - 4} left={GX + CW + 30} text="BONUS AAYA" bg={ALERT} c={WHITE} size={30} />
      </Scene>

      {/* 9 this time she finishes */}
      <Scene t={t} a={39.0} b={41.6} bg={LIME}>
        <T t={t} a={39.04} top={330} text="IS BAAR" size={44} font="m" c={INK} />
        <T t={t} a={39.04} top={420} text="52/52" size={300} c={INK} />
        <T t={t} a={40.18} top={760} text="DECEMBER SE" size={110} c={INK} />
        <T t={t} a={40.9} top={880} text="NAHI DARTI" size={110} c={INK} hl={WHITE} />
      </Scene>

      {/* 10 A / B / C */}
      <Scene t={t} a={41.6} b={46.1} bg={PAPER}>
        <T t={t} a={41.67} top={290} text="TUM KAUNSA KAROGE?" size={90} c={INK} />
        {[["A", "SEEDHA", 42.91], ["B", "ULTA", 43.61], ["C", "CHART", 44.78]].map(([k, l, a], i) => {
          const at = a as number; if (t < at) return null;
          const win = k === "C" && t >= 45.0;
          return (
            <div key={k as string} data-el="card" data-kind="content" style={{ position: "absolute", left: 70, width: 780, top: 450 + i * 200, height: 170, borderRadius: 20, background: win ? LIME : WHITE, border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, display: "flex", alignItems: "center", gap: 36, padding: "0 40px", transform: `scale(${popS(t, at) * (win ? 1.04 : 1)})` }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 120, color: INK }}>{k as string}</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 96, color: INK }}>{l as string}</span>
            </div>
          );
        })}
        <Tag t={t} a={45.41} top={1110} left={250} text="COMMENT KARO ↓" bg={ALERT} c={WHITE} size={44} />
      </Scene>

      {/* 11 clean chart for the screenshot */}
      <Scene t={t} a={46.1} b={60} bg={INK}>
        <T t={t} a={46.15} top={280} text="52 HAFTE CHART" size={84} c={WHITE} align="left" width={620} />
        <T t={t} a={46.2} top={292} text="2027" size={44} font="m" c={LIME} left={720} width={130} align="left" />
        <Tracker t={t} a={46.2} clean />
        <T t={t} a={46.8} top={1215} text="TOTAL ₹1,37,800" size={64} c={LIME} align="left" />
        <Tag t={t} a={47.03} top={1220} left={560} text="SCREENSHOT LO" bg={WHITE} size={28} rot={0} />
        <Tag t={t} a={49.29} top={1290} left={70} text="FOLLOW @the.paisa.plot" bg={LIME} size={34} rot={0} />
      </Scene>

      <Chip words={words} keys={KEYS} top={1420} maxWords={3} />
    </AbsoluteFill>
  );
};

const s = (x: number) => Math.round(x * 30);
export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Film />
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={s(0.05)} name="impact" />
    <Sfx at={s(1.8)} name="riser" />
    <Sfx at={s(3.82)} name="ding" />
    {[5.5, 9.1, 15.3, 18.6, 24.6, 26.5, 29.6, 39.0, 41.6, 46.1].map((x) => <Sfx key={x} at={s(x)} name="whoosh" />)}
    <Sfx at={s(7.35)} name="glitch" />
    {[10.37, 11.96, 13.22, 16.6, 19.9, 20.62, 21.18].map((x) => <Sfx key={x} at={s(x)} name="pop" />)}
    <Sfx at={s(18.8)} name="rise" />
    <Sfx at={s(23.0)} name="boom" />
    <Sfx at={s(25.89)} name="impact" />
    <Sfx at={s(26.54)} name="rewind" />
    {[34.4, 35.0, 35.6, 36.2, 36.75, 37.3, 37.9, 38.6].map((x) => <Sfx key={x} at={s(x)} name="tick" />)}
    <Sfx at={s(38.6)} name="ding" />
    <Sfx at={s(39.04)} name="boom" />
    <Sfx at={s(45.0)} name="pop" />
    <Sfx at={s(49.29)} name="click" />
  </ReelFrame>
);
