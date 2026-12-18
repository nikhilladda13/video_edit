// Reel "pp-1croremath": ₹1 crore = only 6 customers a day (business-money lane).
// Beats follow the reference reel the user picked (the_business_unboxed_official), with our own
// numbers, words, cartoon characters and real-life backdrops. Sources in projects/pp-1croremath/script.md.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import { ALERT, Card, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { Ask } from "../../paisaplot/Story";
import { Chalk, ClassBG, Person, RoadBG, RoomBG, ShopBG, StageBG, StreetBG } from "../../paisaplot/People";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-1croremath/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-1croremath/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.5) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });

const S = {
  hook: [0, w(16, 5.68)],
  crowd: [w(16, 5.68), w(32, 10.41)],
  product: [w(32, 10.41), w(48, 15.4)],
  india: [w(48, 15.4), w(65, 23.13)],
  split: [w(65, 23.13), w(84, 30.32)],
  shop: [w(84, 30.32), w(98, 34.92)],
  twist: [w(98, 34.92), w(124, 42.99)],
  school: [w(124, 42.99), w(148, 50.61)],
  ask: [w(148, 50.61), w(157, 53.9)],
  cta: [w(157, 53.9), Math.round((LAST + 0.3) * 30)],
  end: [Math.round((LAST + 0.3) * 30), END],
} as const;
const CH = 10;
const KEYS = /^(₹1|crore|6|ruko|bahut|bada|darr|division|product|₹1,000|10,000|140|1\.4|lakh|5|saal|2,000|167|roz|impossible|bikri|kamai|kharcha|asli|business|sikhaya|banao|pahuncho|bechna|comment|follow|7|baje|math)/i;

// cast
const HERO = { shirt: "#2B3A55", hair: "short" as const };
const GURU = { shirt: "#C98B2B", hair: "grey" as const, glasses: true };

const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);

const Emoji: React.FC<{ name: string; size: number; at?: number; style?: React.CSSProperties }> = ({ name, size, at, style }) => {
  const f = useCurrentFrame();
  if (at !== undefined && f < at) return null;
  const k = at === undefined ? 1 : pop(f, at);
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, transform: `scale(${k})`, ...style }} />;
};

/** Big number slam with a shake. */
const Slam: React.FC<{ at: number; text: string; top: number; size?: number; sub?: string; bg?: string; left?: number; width?: number }> = ({ at, text, top, size = 170, sub, bg = LIME, left = 140, width = 800 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = pop(f, at);
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", left, top, width, display: "flex", justifyContent: "center", transform: `scale(${1.4 - 0.4 * s}) rotate(${-3 * s}deg)`, opacity: Math.min(1, s * 1.5) }}>
      <Shake at={at} strength={12} frames={10}>
        <div style={{ background: bg, color: INK, border: `7px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 26, padding: "6px 34px 14px", textAlign: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1 }}>{text}</div>
          {sub ? <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, marginTop: 4 }}>{sub}</div> : null}
        </div>
      </Shake>
    </div>
  );
};

/** Stack of notes that grows. */
const Cash: React.FC<{ at: number; left: number; top: number; n?: number }> = ({ at, left, top, n = 9 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left, top }}>
      {Array.from({ length: n }).map((_, i) => {
        const k = interpolate(f, [at + i * 2, at + i * 2 + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
        return (
          <div key={i} style={{ position: "absolute", left: (i % 2) * 14, top: -i * 30, width: 230, height: 44, background: "#8FBF7A", border: `4px solid ${INK}`, borderRadius: 6, transform: `scale(${k})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 60, height: 26, borderRadius: 13, border: `3px solid ${INK}`, background: "#B8DCA6" }} />
          </div>
        );
      })}
    </div>
  );
};

/** Equation card: [box ₹1,000] × [people ?] = [₹1 Cr]. */
const Equation: React.FC<{ at: number; top: number; reveal: number }> = ({ at, top, reveal }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  const done = f >= reveal;
  const cell = (child: React.ReactNode, label: string, hot?: boolean) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ width: 200, height: 150, borderRadius: 20, border: `5px solid ${INK}`, background: hot ? LIME : "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>{child}</div>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: INK }}>{label}</div>
    </div>
  );
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, top, width: 900, background: PAPER, border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${LIME}`, padding: "26px 10px", display: "flex", justifyContent: "space-around", alignItems: "center", transform: `scale(${k})` }}>
      {cell(<Img src={staticFile("emoji/shopping-bags.png")} style={{ width: 110, height: 110 }} />, "₹1,000 EACH")}
      <div style={{ fontFamily: DISPLAY, fontSize: 80, color: INK }}>×</div>
      {cell(<div style={{ fontFamily: DISPLAY, fontSize: done ? 76 : 110, color: INK }}>{done ? "10,000" : "?"}</div>, "CUSTOMERS", done)}
      <div style={{ fontFamily: DISPLAY, fontSize: 80, color: INK }}>=</div>
      {cell(<Img src={staticFile("emoji/money-bag.png")} style={{ width: 110, height: 110 }} />, "₹1 CRORE")}
    </div>
  );
};

/** A field of tiny dots (India's people) with one lime dot and a magnifier. */
const Crowd: React.FC<{ at: number; find: number; top: number }> = ({ at, find, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const cols = 34;
  const rows = 22;
  const k = interpolate(f, [at, at + 20], [0, 1], clamp);
  const mk = interpolate(f, [find, find + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const tx = 18;
  const ty = 11;
  return (
    <div style={{ position: "absolute", left: 90, top, width: 900, height: 560 }}>
      <svg width={900} height={560}>
        {Array.from({ length: cols * rows }).map((_, i) => {
          const c = i % cols;
          const r = Math.floor(i / cols);
          const show = (c + r * 3) / (cols + rows * 3) <= k;
          const target = c === tx && r === ty;
          return show ? <circle key={i} cx={14 + c * 25.5} cy={14 + r * 25} r={target && f >= find ? 11 : 6} fill={target && f >= find ? LIME : "rgba(242,238,228,0.42)"} /> : null;
        })}
      </svg>
      {f >= find ? (
        <div style={{ position: "absolute", left: interpolate(mk, [0, 1], [700, 14 + tx * 25.5 - 70]), top: interpolate(mk, [0, 1], [460, 14 + ty * 25 - 70]), width: 140, height: 140, borderRadius: 70, border: `10px solid ${PAPER}`, boxShadow: "0 0 0 4px rgba(0,0,0,0.4)" }}>
          <div style={{ position: "absolute", left: 118, top: 118, width: 90, height: 22, background: PAPER, borderRadius: 11, transform: "rotate(45deg)", transformOrigin: "0 50%" }} />
        </div>
      ) : null}
    </div>
  );
};

/** Calendar of 12 month tiles showing 167. */
const Months: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const m = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top, width: 840, background: PAPER, border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `10px 10px 0 ${LIME}`, padding: "18px 18px 22px" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 60, color: INK, textAlign: "center", lineHeight: 1 }}>167 / MAHINA</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10, marginTop: 14 }}>
        {m.map((x, i) => {
          const k = pop(f, at + 2 + i * 1.5);
          return (
            <div key={x} style={{ background: "#FFFFFF", border: `3px solid ${INK}`, borderRadius: 10, padding: "4px 0", textAlign: "center", transform: `scale(${k})` }}>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 18, color: INK, opacity: 0.6 }}>{x}</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 40, color: INK, lineHeight: 1 }}>167</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Six people icons lighting up one by one. */
const SixADay: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top, width: 840, background: INK, border: `6px solid ${PAPER}`, borderRadius: 26, padding: "18px 18px 24px", transform: `scale(${pop(f, at)})` }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 70, color: LIME, textAlign: "center", lineHeight: 1 }}>SIRF 6 / DIN</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 26, marginTop: 16 }}>
        {Array.from({ length: 6 }).map((_, i) => {
          const lit = f >= at + 3 + i * 3;
          return (
            <svg key={i} width={90} height={120} viewBox="0 0 90 120">
              <circle cx={45} cy={28} r={22} fill={lit ? LIME : "#3A3A3A"} />
              <path d="M8,118 Q8,60 45,60 Q82,60 82,118 Z" fill={lit ? LIME : "#3A3A3A"} />
            </svg>
          );
        })}
      </div>
    </div>
  );
};

/** Counter sign "aaj: n / 6". */
const DaySign: React.FC<{ at: number; times: number[] }> = ({ at, times }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const n = times.filter((x) => f >= x).length;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 300, top: 420, width: 480, background: PAPER, border: `6px solid ${INK}`, borderRadius: 22, boxShadow: `8px 8px 0 ${INK}`, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: 20, transform: `scale(${pop(f, at)})` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK, letterSpacing: 2 }}>AAJ KE CUSTOMER</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 84, color: INK, lineHeight: 1 }}>
        <span style={{ background: n >= 6 ? LIME : "transparent", padding: "0 8px", borderRadius: 8 }}>{n}</span>/6
      </div>
    </div>
  );
};

/** Two bars: sales vs earnings (sales − costs). */
const Honest: React.FC<{ at: number; cut: number; top: number }> = ({ at, cut, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const c = interpolate(f, [cut, cut + 12], [1, 0.55], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const bar = (label: string, frac: number, color: string, extra?: React.ReactNode) => (
    <div style={{ marginBottom: 26 }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 50, color: INK, lineHeight: 1, marginBottom: 10, whiteSpace: "nowrap" }}>{label}</div>
      <div style={{ position: "relative", height: 90, background: "rgba(0,0,0,0.08)", borderRadius: 16, border: `5px solid ${INK}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${frac * 100}%`, background: color }} />
        {extra}
      </div>
    </div>
  );
  return (
    <div data-el="chart" data-kind="content" style={{ position: "absolute", left: 60, top, width: 900, overflow: "hidden" }}>
      {bar("BIKRI · ₹1 CRORE", k, LIME)}
      {f >= at + 10
        ? bar("KAMAI = BIKRI − KHARCHA", k * c, "#8FBF7A", f >= cut ? (
            <div style={{ position: "absolute", left: `${c * 100}%`, top: 0, bottom: 0, right: 0, background: `repeating-linear-gradient(45deg, ${ALERT}, ${ALERT} 14px, #ff7a62 14px, #ff7a62 28px)`, opacity: interpolate(f, [cut, cut + 8], [0, 1], clamp), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 44, color: INK, overflow: "hidden" }}>{c < 0.75 ? "KHARCHA" : ""}</div>
          ) : null)
        : null}
    </div>
  );
};

/** Skill card on the blackboard. */
const Skill: React.FC<{ at: number; n: string; word: string; emoji: string; left: number }> = ({ at, n, word, emoji, left }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, top: 640, width: 250, background: PAPER, border: `5px solid ${INK}`, borderRadius: 22, boxShadow: `8px 8px 0 ${LIME}`, padding: "16px 10px 18px", display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${pop(f, at)}) rotate(${(left % 3) - 1}deg)` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK, opacity: 0.6 }}>{n}</div>
      <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 120, height: 120 }} />
      <div style={{ fontFamily: DISPLAY, fontSize: 54, color: INK, lineHeight: 1, marginTop: 8 }}>{word}</div>
    </div>
  );
};

/** Comment box with typing. */
const CommentBox: React.FC<{ at: number; type: number; top: number }> = ({ at, type, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const txt = "Mera ₹1,000 wala product: ";
  const n = Math.round(interpolate(f, [type, type + 30], [0, txt.length], clamp));
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, top, width: 900, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${LIME}`, padding: "22px 28px", transform: `scale(${pop(f, at)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 70, height: 70 }} />
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK, opacity: 0.6 }}>ADD A COMMENT</div>
      </div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 46, color: INK, marginTop: 12, minHeight: 60 }}>
        {txt.slice(0, n)}
        <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: ALERT }}>|</span>
      </div>
    </div>
  );
};

const custTimes = [w(85, 31.03), w(87, 31.4), w(89, 31.77), w(91, 32.69), w(92, 32.84), w(93, 33.08)];
const custLook = [
  { shirt: "#7A8F3B", hair: "long" as const },
  { shirt: "#C7553A", hair: "short" as const },
  { shirt: "#3B5C8C", hair: "bun" as const },
  { shirt: "#8A5A9E", hair: "curly" as const },
  { shirt: "#2F6E73", hair: "short" as const },
  { shirt: "#D08A3A", hair: "long" as const },
];

const Visuals: React.FC = () => (
  <>
    {/* 1. Hook: ₹1 crore feels impossible -> only 6 a day */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="₹1 CRORE KA MATH" />
      <StageBG from={-10} />
      <Headline surface="ink" size={150} top={340} align="center" lines={[[{ t: "₹1,00,00,000", at: -12, accent: true }]]} />
      <Cash at={-6} left={480} top={1200} n={11} />
      <Person {...HERO} x={330} feet={1400} h={560} pose="think" mouth="sad" worried at={-12} bubble={{ text: "mere bas ka\nnahi?", at: w(7, 2.4), out: w(11, 3.34), side: "right" }} />
      <Person {...GURU} x={860} feet={1400} h={520} pose="point" mouth="grin" at={w(11, 3.34)} flip />
      <Slam at={w(13, 4.41)} text="6 / DIN" sub="SIRF ITNE CUSTOMER" top={560} size={190} />
    </SceneBlock>

    {/* 2. Crowd: "crore bahut bada" -> keep fear aside, just divide */}
    <SceneBlock name="crowd" from={S.crowd[0]} to={S.crowd[1]}>
      <Frame s="crowd" surface="paper" ch={2} label="LOG KYA BOLENGE" wipeFrom="ink" />
      <Reveal from={S.crowd[0]}>
        <StreetBG from={S.crowd[0]} />
        <Headline surface="paper" size={100} top={340} align="center" lines={[[{ t: "“Crore?", at: S.crowd[0] + 2 }, { t: "Bahut bada!”", at: w(19, 6.88), accent: true }]]} />
        <Person shirt="#7A8F3B" hair="long" x={150} feet={1390} h={440} pose="cross" mouth="flat" at={S.crowd[0] + 2} out={w(23, 7.84) + 6} bubble={{ text: "bahut\nbada!", at: w(19, 6.88), out: w(23, 7.84), side: "right" }} />
        <Person shirt="#C7553A" hair="short" x={370} feet={1400} h={460} pose="shrug" mouth="o" at={S.crowd[0] + 5} out={w(23, 7.84) + 6} />
        <Person shirt="#8A5A9E" hair="curly" x={590} feet={1395} h={450} pose="cross" mouth="sad" at={S.crowd[0] + 8} out={w(23, 7.84) + 6} bubble={{ text: "crore?!", at: w(18, 6.46), out: w(23, 7.84), side: "right" }} />
        <Person {...GURU} x={540} feet={1400} h={500} pose="wave" mouth="smile" at={w(23, 7.84)} />
        <Sticker at={w(25, 8.22)} text="DARR → SIDE MEIN" top={600} left={90} rotate={-4} tone="alert" size={64} />
        <Slam at={w(30, 9.62)} text="÷" sub="BAS DIVISION" top={760} size={170} left={540} width={420} />
      </Reveal>
    </SceneBlock>

    {/* 3. Product ₹1,000 -> 10,000 customers */}
    <SceneBlock name="product" from={S.product[0]} to={S.product[1]}>
      <Frame s="product" surface="paper" ch={3} label="MAAN LO" wipeFrom="paper" />
      <Reveal from={S.product[0]}>
        <RoomBG from={S.product[0]} />
        <Headline surface="paper" size={110} top={360} lines={[[{ t: "1 product", at: S.product[0] + 2 }], [{ t: "₹1,000", at: w(38, 11.83), accent: true }]]} out={w(40, 12.96) - 5} />
        <Person {...HERO} x={790} feet={1400} h={520} pose="hold" box tag="₹1,000" mouth="grin" at={w(36, 11.03)} />
        <Person {...HERO} x={790} feet={1400} h={520} pose="think" mouth="smile" at={S.product[0] + 1} out={w(36, 11.03) - 6} />
        <Equation at={w(40, 12.96)} top={400} reveal={w(47, 14.64)} />
        <Slam at={w(47, 14.64)} text="10,000" sub="CUSTOMERS" top={720} size={150} left={60} width={600} />
      </Reveal>
    </SceneBlock>

    {/* 4. India: 140 crore+, 1 in 1.4 lakh */}
    <SceneBlock name="india" from={S.india[0]} to={S.india[1]}>
      <Frame s="india" surface="ink" ch={4} label="INDIA" wipeFrom="paper" />
      <Reveal from={S.india[0]}>
        <StageBG from={S.india[0]} />
        <Headline surface="ink" size={130} top={340} lines={[[{ t: "140 crore+", at: w(50, 16.01), accent: true }], [{ t: "log", at: w(54, 17.3) }]]} />
        <Crowd at={S.india[0] + 2} find={w(58, 19.5)} top={640} />
        <Slam at={w(59, 20.05)} text="1 IN 1.4 LAKH" sub="BAS ITNE CHAHIYE" top={1220} size={96} />
        <Person {...HERO} x={870} feet={1300} h={300} pose="point" mouth="o" at={w(58, 19.5)} flip />
      </Reveal>
    </SceneBlock>

    {/* 5. Split over 5 years -> 2,000/yr -> 167/month -> 6/day */}
    <SceneBlock name="split" from={S.split[0]} to={S.split[1]}>
      <Frame s="split" surface="paper" ch={5} label="5 SAAL KA PLAN" wipeFrom="ink" />
      <Reveal from={S.split[0]}>
        <RoadBG from={S.split[0]} stones={[0, 1, 2, 3, 4].map((i) => ({ label: `SAAL ${i + 1}\n2,000`, at: w(70, 24.57) + i * 4 }))} />
        <Person {...HERO} x={430} feet={1400} h={430} pose="stand" mouth="smile" walkFrom={160} walk={[S.split[0], w(74, 25.55)]} at={S.split[0]} />
        <Headline surface="paper" size={120} top={340} lines={[[{ t: "1 saal?", at: S.split[0] + 2 }, { t: "5 saal!", at: w(70, 24.57), accent: true }]]} out={w(77, 26.89) - 4} />
        <Sticker at={w(74, 25.55)} text="2,000 / SAAL" top={520} left={560} rotate={4} tone="ink" size={62} />
        <Months at={w(77, 26.89)} top={360} />
        <SixADay at={w(82, 29.22)} top={720} />
      </Reveal>
    </SceneBlock>

    {/* 6. Shop: 6 customers walk in -> impossible? */}
    <SceneBlock name="shop" from={S.shop[0]} to={S.shop[1]}>
      <Frame s="shop" surface="paper" ch={6} label="ROZ KA DIN" wipeFrom="paper" />
      <Reveal from={S.shop[0]}>
        <ShopBG from={S.shop[0]} />
        <DaySign at={S.shop[0] + 2} times={custTimes} />
        <Person {...HERO} x={840} feet={1300} h={470} pose="wave" mouth="grin" at={S.shop[0]} flip />
        {custTimes.map((ct, i) => (
          <Person key={i} {...custLook[i]} x={110 + i * 110} feet={1400 + (i % 2) * 10} h={380} pose={i === 5 ? "hold" : "stand"} box={i === 5} mouth="smile" at={ct - 10} walkFrom={-80} walk={[ct - 10, ct + 4]} />
        ))}
        <Sticker at={w(96, 34.17)} text="IMPOSSIBLE?" top={640} left={170} rotate={-6} tone="alert" size={110} />
      </Reveal>
    </SceneBlock>

    {/* 7. Honest twist: sales, not earnings */}
    <SceneBlock name="twist" from={S.twist[0]} to={S.twist[1]}>
      <Frame s="twist" surface="paper" ch={7} label="EK SACH" wipeFrom="paper" />
      <Reveal from={S.twist[0]}>
        <Headline surface="paper" size={120} top={340} lines={[[{ t: "Bikri", at: S.twist[0] + 2 }, { t: "≠ kamai", at: w(108, 37.71), accent: true }]]} />
        <Honest at={w(103, 36.37)} cut={w(110, 38.49)} top={520} />
        <Person {...GURU} x={250} feet={1400} h={430} pose="point" mouth="flat" at={S.twist[0] + 2} />
        <Person {...HERO} x={760} feet={1400} h={370} pose="cheer" mouth="grin" at={w(117, 41.14)} bubble={{ text: "asli\nbusiness ✓", at: w(118, 41.55), side: "left", tone: "lime" }} />
      </Reveal>
    </SceneBlock>

    {/* 8. School never taught: build, reach, sell */}
    <SceneBlock name="school" from={S.school[0]} to={S.school[1]}>
      <Frame s="school" surface="paper" ch={8} label="ASLI PROBLEM" wipeFrom="paper" />
      <Reveal from={S.school[0]}>
        <ClassBG from={S.school[0]} />
        <Headline surface="paper" size={96} top={350} lines={[[{ t: "School ne", at: S.school[0] + 2 }, { t: "sikhaya?", at: w(130, 44.68), accent: true }]]} />
        <Chalk at={w(128, 44.25)} text="History" top={600} left={170} strike={w(133, 45.84) - 8} />
        <Chalk at={w(129, 44.47)} text="Geography" top={690} left={170} strike={w(133, 45.84) - 6} />
        <Chalk at={w(130, 44.68)} text="Algebra" top={780} left={170} strike={w(133, 45.84) - 4} />
        <Chalk at={w(131, 45.0)} text="Business? ✗" top={600} left={600} color="#FF9C84" />
        <SchoolCards />
        <Person {...GURU} x={880} feet={1400} h={470} pose="point" mouth="smile" at={S.school[0] + 2} flip />
        <Person {...HERO} x={250} feet={1400} h={420} pose="think" mouth="o" at={S.school[0] + 4} />
      </Reveal>
    </SceneBlock>

    {/* 9. Ask */}
    <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
      <Frame s="ask" surface="paper" ch={9} label="TUMHARI BAARI" wipeFrom="paper" />
      <Reveal from={S.ask[0]}>
        <RoomBG from={S.ask[0]} />
        <CommentBox at={S.ask[0] + 2} type={w(149, 51.21)} top={420} />
        <Person {...HERO} x={780} feet={1400} h={500} pose="think" mouth="smile" at={S.ask[0] + 4} />
        <Sticker at={w(154, 52.95)} text="comment mein likho 👇" top={720} left={90} rotate={-3} tone="lime" size={56} />
      </Reveal>
    </SceneBlock>

    {/* 10. Follow */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={10} label="PAISA PLOT" wipeFrom="paper" />
      <Headline surface="ink" size={130} top={340} lines={[[{ t: "Roz shaam", at: w(162, 55.52) }], [{ t: "7 baje.", at: w(164, 56.2), accent: true }]]} />
      <Ask at={S.cta[0] + 2} on={w(158, 54.18)} left={330} emoji="bell" word="Follow" sub="Paisa Plot" done="Following" />
      <Person {...HERO} x={190} feet={1400} h={380} pose="wave" mouth="grin" at={S.cta[0] + 4} />
      <div style={{ position: "absolute", top: 1210, left: 300, width: 660, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: PAPER, opacity: 0.55 }}>
        Example numbers · kamai = bikri − kharcha · India population: UN WPP 2025
      </div>
    </SceneBlock>

    {/* 11. End */}
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
      <AbsoluteFill style={{ background: INK }} />
      <NextUp at={S.end[0]} ep="PAISA PLOT" line="Kal shaam 7 baje: agla asli math." />
    </SceneBlock>
  </>
);

const SchoolCards: React.FC = () => {
  const f = useCurrentFrame();
  const on = w(133, 45.84);
  if (f < on) return null;
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [on, on + 4], [0, 1], clamp) }}>
      <div style={{ position: "absolute", left: 110, top: 560, width: 860, height: 470, background: "#2F4A3A", borderRadius: 10 }} />
      <Skill at={w(134, 46.15)} n="1" word="BANAO" emoji="hammer" left={140} />
      <Skill at={w(142, 48.49)} n="2" word="PAHUNCHO" emoji="speech" left={415} />
      <Skill at={w(146, 49.8)} n="3" word="BECHO" emoji="trolley" left={690} />
    </AbsoluteFill>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.14 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    <Sfx at={2} name="impact" volume={0.5} />
    <Sfx at={w(7, 2.4)} name="pop" volume={0.35} />
    <Sfx at={w(11, 3.34)} name="whoosh" />
    <Sfx at={w(13, 4.41)} name="impact" volume={0.55} />
    <Sfx at={S.crowd[0]} name="whoosh" />
    <Sfx at={w(19, 6.88)} name="pop" volume={0.35} />
    <Sfx at={w(25, 8.22)} name="pop" volume={0.35} />
    <Sfx at={w(30, 9.62)} name="impact" volume={0.4} />
    <Sfx at={S.product[0]} name="whoosh" />
    <Sfx at={w(40, 12.96)} name="pop" volume={0.35} />
    <Sfx at={w(47, 14.64)} name="impact" volume={0.5} />
    <Sfx at={S.india[0]} name="whoosh" />
    <Sfx at={w(50, 16.01)} name="riser" volume={0.25} />
    <Sfx at={w(58, 19.5)} name="ding" volume={0.4} />
    <Sfx at={w(59, 20.05)} name="impact" volume={0.45} />
    <Sfx at={S.split[0]} name="whoosh" />
    {[0, 1, 2, 3, 4].map((i) => <Sfx key={i} at={w(70, 24.57) + i * 4} name="tick" volume={0.35} />)}
    <Sfx at={w(77, 26.89)} name="pop" volume={0.35} />
    <Sfx at={w(82, 29.22)} name="impact" volume={0.5} />
    <Sfx at={S.shop[0]} name="whoosh" />
    {custTimes.map((ct, i) => <Sfx key={i} at={ct + 4} name="ding" volume={0.25} />)}
    <Sfx at={w(96, 34.17)} name="impact" volume={0.45} />
    <Sfx at={S.twist[0]} name="whoosh" />
    <Sfx at={w(110, 38.49)} name="glitch" volume={0.35} />
    <Sfx at={w(117, 41.14)} name="pop" volume={0.35} />
    <Sfx at={S.school[0]} name="whoosh" />
    <Sfx at={w(131, 45.0)} name="glitch" volume={0.3} />
    {[w(134, 46.15), w(142, 48.49), w(146, 49.8)].map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.35} />)}
    <Sfx at={S.ask[0]} name="whoosh" />
    <Sfx at={w(149, 51.21)} name="click" volume={0.3} />
    <Sfx at={S.cta[0]} name="whoosh" />
    <Sfx at={w(158, 54.18)} name="click" volume={0.4} />
    <Sfx at={S.end[0]} name="impact" volume={0.4} />
  </>
);

const ChipUntilEnd: React.FC = () => (useCurrentFrame() >= S.end[0] ? null : <Chip words={words} keys={KEYS} top={1430} />);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <ChipUntilEnd />
    <Sounds />
  </ReelFrame>
);
