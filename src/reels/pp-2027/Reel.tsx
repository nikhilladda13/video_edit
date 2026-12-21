// Reel "pp-2027" (Paisa Plot): 365 din ka ₹1 challenge → ₹66,795 in 2027.
// Look: real coins on a walnut base (data physicalization grammar, Lemo-Opuscar library), Priya's terracotta gullak.
// Pure math, no outside facts: Σ1..365 = 66,795; Jan = 496; Dec = 10,850 (2027 is not a leap year).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed } from "../../motion";
import { ALERT, Chip, DISPLAY, INK, LIME, MONO, PAPER } from "../../paisaplot/Plot";
import { CoinSet, DEC_POS, JAN_POS, MONTH_SUM, T, TOWER_TOP, monthTop, project, ringRupees, towerLanded } from "./Coins";
import * as THREE from "three";
import words from "../../../public/reels/pp-2027/captions.words.json";

export const AUDIO = "reels/pp-2027/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.4) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const KEYS = /^(₹1|₹66,795|2027|chhod|math|jugaad|priya|gullak|₹2|₹3|₹365|365ve|total|follow|₹496|december|₹10,850|toot|chart|₹5|salary|wahi|a|b|comment|kanjoos|save|paisa|plot|shuru)$/i;
const fmt = (n: number) => "₹" + n.toLocaleString("en-IN");

const vis = (t: number, a: number, b: number, fade = 0.25) => Math.min(interpolate(t, [a, a + fade], [0, 1], clamp), interpolate(t, [b - fade, b], [1, 0], clamp));
const rise = (t: number, a: number) => interpolate(t, [a, a + 0.3], [16, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.25], [0.6, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });

/** Paper plate with a headline, in screen space. */
const Plate: React.FC<{ t: number; a: number; b: number; top: number; children: React.ReactNode; accent?: string; size?: number; left?: number; width?: number; align?: "left" | "center" }> = ({ t, a, b, top, children, accent, size = 76, left = 70, width = 880, align = "center" }) => {
  const o = vis(t, a, b);
  if (o <= 0) return null;
  return (
    <div data-el="headline" data-kind="content" data-fx="pop" style={{ position: "absolute", top, left, width, display: "flex", justifyContent: align === "center" ? "center" : "flex-start", opacity: o, transform: `translateY(${rise(t, a)}px)` }}>
      <div style={{ background: accent ?? PAPER, color: INK, border: `4px solid ${INK}`, boxShadow: `7px 7px 0 ${INK}`, borderRadius: 12, padding: "12px 26px", fontFamily: DISPLAY, fontSize: size, lineHeight: 1.04, textTransform: "uppercase", textAlign: "center" }}>{children}</div>
    </div>
  );
};

/** Reading pinned to a 3D point: dot, leader, plate with label + value. */
const Reading: React.FC<{ t: number; a: number; b: number; at: THREE.Vector3; label: string; value: string; side?: 1 | -1; accent?: string; dy?: number; fixed?: [number, number]; w?: number }> = ({ t, a, b, at, label, value, side = 1, accent, dy = -120, fixed, w = 400 }) => {
  const o = vis(t, a, b);
  if (o <= 0) return null;
  const p = project(t, at);
  const x = Math.min(900, Math.max(180, p.x));
  const y = Math.min(1300, Math.max(330, p.y));
  const px = fixed ? fixed[0] : side > 0 ? Math.min(x + 40, 960 - w) : Math.max(x - w - 40, 70);
  const py = fixed ? fixed[1] : Math.max(260, y + dy);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={x} cy={y} r={9} fill={INK} />
        <line x1={x} y1={y} x2={px + w / 2} y2={py + 120} stroke={INK} strokeWidth={3} />
      </svg>
      <div data-el="reading" data-kind="content" style={{ position: "absolute", left: px, top: py + rise(t, a), width: w, background: "rgba(242,238,228,0.92)", border: `3px solid ${INK}`, borderRadius: 10, padding: "12px 18px" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: INK, opacity: 0.7 }}>{label}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 74, lineHeight: 1, color: accent ?? INK }}>{value}</div>
      </div>
    </div>
  );
};

const Emoji: React.FC<{ name: string; size: number; t: number; a: number; style?: React.CSSProperties }> = ({ name, size, t, a, style }) =>
  t < a ? null : <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, transform: `scale(${pop(t, a)})`, ...style }} />;

/** Follow card (Paisa Plot): lights up on `on`. */
const Follow: React.FC<{ t: number; a: number; b: number; on: number; top: number; line: string; sub: string }> = ({ t, a, b, on, top, line, sub }) => {
  const o = vis(t, a, b);
  if (o <= 0) return null;
  const lit = t >= on;
  const k = interpolate(t, [on, on + 0.2, on + 0.45], [0, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", top, left: 140, width: 800, opacity: o, transform: `scale(${pop(t, a)})` }}>
      <div data-el="card" data-kind="content" style={{ background: INK, color: PAPER, borderRadius: 22, padding: "26px 30px", display: "flex", alignItems: "center", gap: 24, boxShadow: `8px 8px 0 ${LIME}` }}>
        <div style={{ width: 110, height: 110, borderRadius: 55, background: LIME, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 64, color: INK }}>₹</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 50, lineHeight: 1.05, textTransform: "uppercase" }}>{line}</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, opacity: 0.7, marginTop: 6 }}>{sub}</div>
        </div>
        <div style={{ fontFamily: DISPLAY, fontSize: 40, padding: "12px 20px", borderRadius: 12, background: lit ? LIME : "transparent", color: lit ? INK : PAPER, border: `4px solid ${lit ? LIME : PAPER}`, transform: `scale(${1 + 0.12 * k})` }}>{lit ? "FOLLOWING ✓" : "FOLLOW"}</div>
      </div>
    </div>
  );
};

/** The 1–365 chart: numbers get crossed out in a random order (the jugaad). */
const Chart365: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const o = vis(t, a, b, 0.3);
  if (o <= 0) return null;
  const cols = 19;
  const order = React.useMemo(() => {
    const ix = Array.from({ length: 365 }, (_, i) => i);
    for (let i = ix.length - 1; i > 0; i--) {
      const j = Math.floor((Math.sin(i * 91.7) * 0.5 + 0.5) * (i + 1)) % (i + 1);
      [ix[i], ix[j]] = [ix[j], ix[i]];
    }
    const rank = new Array(365);
    ix.forEach((v, r) => (rank[v] = r));
    return rank as number[];
  }, []);
  // crossing starts at "koi bhi number kaato" and finishes at "saare number kate"
  const cross = interpolate(t, [37.5, 42.5], [0, 365], clamp);
  const hot = (n: number) => (n === 5 && t >= 39.8 ? LIME : n === 365 && t >= 41.29 ? ALERT : null);
  return (
    <div data-el="chart" data-kind="content" style={{ position: "absolute", top: 300, left: 70, width: 880, opacity: o, transform: `translateY(${rise(t, a)}px)` }}>
      <div style={{ background: "#FFFDF8", border: `4px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, borderRadius: 14, padding: "16px 18px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 52, color: INK }}>PRIYA KA CHART</div>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK, opacity: 0.7 }}>{Math.floor(cross)}/365 KATE</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 3 }}>
          {Array.from({ length: 365 }, (_, i) => {
            const n = i + 1;
            const x = order[i] < cross;
            const h = hot(n);
            return (
              <div key={n} style={{ position: "relative", height: 31, fontFamily: MONO, fontWeight: 700, fontSize: 17, lineHeight: "31px", textAlign: "center", color: x ? "rgba(18,18,18,0.35)" : INK, background: h ?? (x ? "#EFE9DA" : "transparent"), borderRadius: 4 }}>
                {n}
                {x ? <div style={{ position: "absolute", left: 3, right: 3, top: 15, height: 3, background: ALERT, transform: "rotate(-18deg)" }} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Overlays: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const hookCount = ringRupees(t);
  const tower = towerLanded(t);
  return (
    <AbsoluteFill>
      {/* 1. Hook: one ₹1 coin, then the year as coins */}
      <Plate t={t} a={-1} b={1.95} top={330} size={112} accent={LIME}>ROZ SIRF ₹1</Plate>
      {t >= 1.9 && t < 5.7 ? (
        <div style={{ position: "absolute", top: 300, left: 60, width: 900, textAlign: "center", opacity: vis(t, 1.9, 5.7) }}>
          <div data-el="title" data-kind="content" style={{ fontFamily: DISPLAY, fontSize: 64, color: INK }}>2027 MEIN</div>
          <div data-el="hero" data-kind="content" data-fx="pop" style={{ display: "inline-block", marginTop: 6, background: LIME, border: `5px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, borderRadius: 14, padding: "6px 28px", fontFamily: DISPLAY, fontSize: 150, lineHeight: 1, color: INK, transform: `scale(${t >= 4.96 ? pop(t, 4.96) : 1})` }}>
            {fmt(t >= 4.96 ? 66795 : Math.min(66795, hookCount))}
          </div>
        </div>
      ) : null}
      {/* 2. Most quit midway */}
      <Plate t={t} a={5.75} b={7.6} top={330} size={70}>
        PAR AKSAR LOG <span style={{ background: ALERT, color: PAPER, padding: "0 10px" }}>BEECH MEIN</span>
        <br />CHHOD DETE HAIN
      </Plate>
      {/* 3. Why? */}
      <Plate t={t} a={7.6} b={10.3} top={330} size={96} accent={LIME}>KYUN? MATH DEKHO</Plate>
      {t >= 9.08 && t < 10.3 ? (
        <div style={{ position: "absolute", top: 520, left: 60, width: 900, display: "flex", justifyContent: "center", opacity: vis(t, 9.08, 10.3) }}>
          <div data-el="sticker" data-kind="content" data-fx="pop" style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, background: INK, color: LIME, padding: "10px 22px", borderRadius: 10, transform: `rotate(-3deg) scale(${pop(t, 9.08)})` }}>JUGAAD: END MEIN 👀</div>
        </div>
      ) : null}
      {/* 4. Priya's gullak + rule */}
      <Plate t={t} a={10.39} b={13.25} top={300} size={74}>PRIYA KA GULLAK</Plate>
      <Plate t={t} a={11.77} b={13.25} top={440} size={56} accent={LIME}>NIYAM: ROZ ₹1 BADHAO</Plate>
      {/* 5. Day 1, 2, 3 */}
      {t >= 13.3 && t < 16.75
        ? [0, 1, 2].map((s) => (
            <Reading key={s} t={t} a={T.din[s]} b={16.65} at={new THREE.Vector3([-3.2, 0, 3.2][s], 0.5, 6.2)} label={`DIN ${s + 1}`} value={`₹${s + 1}`} fixed={[80 + s * 290, 560]} w={270} />
          ))
        : null}
      {/* 6. Day 365 tower */}
      {t >= 16.75 && t < 19.8 ? (
        <div style={{ position: "absolute", top: 300, left: 60, width: 900, textAlign: "center", opacity: vis(t, 16.75, 19.8) }}>
          <div data-el="title" data-kind="content" style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, color: INK, letterSpacing: 3 }}>DIN {Math.max(1, tower)}</div>
          <div data-el="hero" data-kind="content" style={{ display: "inline-block", marginTop: 6, background: PAPER, border: `5px solid ${INK}`, borderRadius: 14, padding: "4px 26px", fontFamily: DISPLAY, fontSize: 120, lineHeight: 1, color: INK }}>₹{Math.max(1, tower)}</div>
        </div>
      ) : null}
      {/* 7. Total, ring rebuilt */}
      {t >= 19.81 && t < 22.85 ? (
        <div style={{ position: "absolute", top: 290, left: 60, width: 900, textAlign: "center", opacity: vis(t, 19.81, 22.85) }}>
          <div data-el="title" data-kind="content" style={{ fontFamily: DISPLAY, fontSize: 60, color: INK }}>365 DIN KA TOTAL</div>
          <div data-el="hero" data-kind="content" data-fx="pop" style={{ display: "inline-block", marginTop: 6, background: LIME, border: `5px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, borderRadius: 14, padding: "6px 28px", fontFamily: DISPLAY, fontSize: 150, lineHeight: 1, color: INK, transform: `scale(${t >= 22.08 ? pop(t, 22.08) : 1})` }}>
            {fmt(t >= 22.08 ? 66795 : ringRupees(t))}
          </div>
          <div data-el="sticker" data-kind="content" style={{ marginTop: 18, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: INK, opacity: 0.75 }}>1 SIKKA = ₹50 · HAR STACK = 1 MAHINA</div>
        </div>
      ) : null}
      {/* 8. Mid follow ask */}
      <Follow t={t} a={22.85} b={25.15} on={24.68} top={330} line="1 Jan ko yaad dila denge" sub="@the.paisa.plot" />
      {/* 9. January vs December */}
      <Reading t={t} a={25.4} b={27.7} at={monthTop(0)} label="POORA JANUARY" value={fmt(MONTH_SUM[0])} fixed={[90, 560]} />
      <Plate t={t} a={27.64} b={29.6} top={330} size={76} accent={ALERT}>PAR DECEMBER AATE HI...</Plate>
      <Reading t={t} a={29.6} b={34.0} at={monthTop(11)} label="AKELA DECEMBER" value={fmt(MONTH_SUM[11])} accent={ALERT} fixed={[90, 640]} w={440} />
      {t >= 31.2 && t < 34.7 ? (
        <div style={{ position: "absolute", top: 300, left: 60, width: 900, display: "flex", justifyContent: "center", gap: 28, opacity: vis(t, 31.2, 34.7) }}>
          {[
            ["ring", "SHAADI", 31.2],
            ["party", "PARTY", 31.87],
            ["fireworks", "NEW YEAR", 32.56],
          ].map(([e, w, a]) => (
            <div key={w as string} data-el="sticker" data-kind="content" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: t >= (a as number) ? 1 : 0 }}>
              <Emoji name={e as string} size={120} t={t} a={a as number} />
              <div style={{ fontFamily: DISPLAY, fontSize: 44, background: PAPER, border: `3px solid ${INK}`, padding: "2px 12px", borderRadius: 8 }}>{w}</div>
            </div>
          ))}
        </div>
      ) : null}
      <Plate t={t} a={34.04} b={35.0} top={560} size={78} accent={ALERT}>CHALLENGE TOOT GAYA</Plate>
      {/* 10. Jugaad: the chart */}
      <Plate t={t} a={34.77} b={36.4} top={330} size={96} accent={LIME}>JUGAAD?</Plate>
      <Chart365 t={t} a={36.4} b={42.9} />
      <Plate t={t} a={39.8} b={42.4} top={1135} size={48}>
        TANGI MEIN <span style={{ background: LIME, padding: "0 8px" }}>₹5</span> · SALARY DIN <span style={{ background: ALERT, color: PAPER, padding: "0 8px" }}>₹365</span>
      </Plate>
      {/* 11. Total wahi */}
      <Plate t={t} a={42.9} b={45.0} top={1100} size={70} accent={LIME}>TOTAL WAHI: ₹66,795</Plate>
      {/* 12. A or B */}
      {t >= 45.06 && t < 49.6 ? (
        <div style={{ position: "absolute", top: 300, left: 80, width: 860, opacity: vis(t, 45.06, 49.6) }}>
          <div data-el="title" data-kind="content" style={{ fontFamily: DISPLAY, fontSize: 84, color: INK, textAlign: "center", marginBottom: 22 }}>TUM KAUNSA KAROGE?</div>
          {[
            ["A", "SEEDHA 1 → 365", 45.94, PAPER],
            ["B", "CHART WALA", 48.33, LIME],
          ].map(([k, w, a, bg]) =>
            t < (a as number) ? null : (<div key={k as string} data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 20, background: bg as string, border: `4px solid ${INK}`, boxShadow: `7px 7px 0 ${INK}`, borderRadius: 14, padding: "14px 22px", marginBottom: 22, transform: `scale(${pop(t, a as number)})` }}>
              <div style={{ width: 86, height: 86, borderRadius: 43, background: INK, color: PAPER, fontFamily: DISPLAY, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center" }}>{k}</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 66, color: INK }}>{w}</div>
            </div>)
          )}
        </div>
      ) : null}
      {/* 13. Comment + share */}
      {t >= 49.67 && t < 51.8 ? (
        <div style={{ position: "absolute", top: 330, left: 60, width: 900, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: vis(t, 49.67, 51.8) }}>
          <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, background: PAPER, border: `4px solid ${INK}`, boxShadow: `7px 7px 0 ${INK}`, borderRadius: 14, padding: "12px 24px", transform: `scale(${pop(t, 49.67)})` }}>
            <Emoji name="speech" size={84} t={t} a={49.67} />
            <div style={{ fontFamily: DISPLAY, fontSize: 64, color: INK }}>COMMENT: A YA B?</div>
          </div>
          {t >= 50.35 ? (
            <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, background: LIME, border: `4px solid ${INK}`, boxShadow: `7px 7px 0 ${INK}`, borderRadius: 14, padding: "12px 24px", transform: `scale(${pop(t, 50.35)})` }}>
              <Emoji name="send" size={80} t={t} a={50.35} />
              <div style={{ fontFamily: DISPLAY, fontSize: 56, color: INK }}>KANJOOS DOST KO BHEJO</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* 14. Follow + save */}
      <Follow t={t} a={51.82} b={END / 30 + 1} on={52.42} top={330} line="Paise ka asli math" sub="Roz shaam 7 baje · @the.paisa.plot" />
      {t >= 53.38 ? (
        <div style={{ position: "absolute", top: 560, left: 60, width: 900, display: "flex", justifyContent: "center" }}>
          <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, background: PAPER, border: `4px solid ${INK}`, boxShadow: `7px 7px 0 ${INK}`, borderRadius: 14, padding: "12px 24px", transform: `scale(${pop(t, 53.38)})` }}>
            <Emoji name="bookmark" size={80} t={t} a={53.38} />
            <div style={{ fontFamily: DISPLAY, fontSize: 58, color: INK }}>SAVE · 1 JAN 2027 SE SHURU</div>
          </div>
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 1540, left: 60, width: 900, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 21, color: INK, opacity: 0.55 }}>Hisaab: 1 + 2 + … + 365 = 66,795 · 2027 = 365 din</div>
    </AbsoluteFill>
  );
};

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ThreeCanvas width={1080} height={1920} linear={false} shadows style={{ position: "absolute", inset: 0 }}>
      <CoinSet t={f / 30} />
    </ThreeCanvas>
  );
};

const ChipUntilEnd: React.FC = () => (useCurrentFrame() >= Math.round((LAST + 0.4) * 30) ? null : <Chip words={words} keys={KEYS} top={1430} />);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Stage />
    <Overlays />
    <ChipUntilEnd />
    <MusicBed src="music/plotbeat.wav" volume={0.12} total={END} />
    <Audio src={staticFile("reels/pp-2027/foley.wav")} volume={0.8} />
  </ReelFrame>
);

// keep the import used for the type checker (pinned readings use these positions)
void DEC_POS;
void JAN_POS;
void TOWER_TOP;
