// Reel "pp-chai" (Paisa Plot, business-money lane): chai ki tapri ka math.
// ₹1 crore character template: Raju (chaiwala), Aman (office job), real-life street/shop backdrops, big numbers.
// Raju's math is an ESTIMATE built on Business Today's example (₹5 cost, ₹15 price); Yewle figures are reported.
// Sources: projects/pp-chai/script.md.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Shake, SoundTrack } from "../../motion";
import { ALERT, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { Ask } from "../../paisaplot/Story";
import { Person, RoomBG, ShopBG, StageBG, StreetBG } from "../../paisaplot/People";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-chai/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-chai/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.2) * 30);
export const durationInFrames = END;
/** Seconds of a spoken word (from voice.words.json) to frames. */
const s = (sec: number) => Math.round(sec * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });

const S = {
  hook: [0, s(5.62)],
  tapri: [s(5.62), s(13.35)],
  math: [s(13.35), s(18.95)],
  vs: [s(18.95), s(22.0)],
  twist: [s(22.0), s(31.4)],
  yewle: [s(31.4), s(39.4)],
  lesson: [s(39.4), s(43.25)],
  ask: [s(43.3), s(48.3)],
  cta: [s(48.3), END],
} as const;
const CH = 9;
const KEYS = /^(₹?15|rupaye|chai|₹90,000|salary|zyada|math|raju|tapri|₹5|₹10|bachat|300|cup|₹3,000|8|lakh|package|₹67,000|ruko|sach|kiraya|gas|helper|5|₹15,000|asli|paisa|pune|yewle|3,000|4,000|₹12|location|brand|tapri|job|family|7|baje|follow|plot)/i;

// cast
const RAJU = { shirt: "#C7553A", hair: "short" as const };
const AMAN = { shirt: "#3B5C8C", hair: "short" as const, glasses: true };

const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s: k, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[k][0]} total={S[k][1] - S[k][0]} wipeFrom={wipeFrom} />
);

const Emoji: React.FC<{ name: string; size: number; at?: number; style?: React.CSSProperties }> = ({ name, size, at, style }) => {
  const f = useCurrentFrame();
  if (at !== undefined && f < at) return null;
  const k = at === undefined ? 1 : pop(f, at);
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, transform: `scale(${k})`, ...style }} />;
};

/** Big number slam with a shake. */
const Slam: React.FC<{ at: number; text: string; top: number; size?: number; sub?: string; bg?: string; left?: number; width?: number; out?: number }> = ({ at, text, top, size = 170, sub, bg = LIME, left = 140, width = 800, out }) => {
  const f = useCurrentFrame();
  if (f < at || (out !== undefined && f >= out)) return null;
  const k = pop(f, at);
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", left, top, width, display: "flex", justifyContent: "center", transform: `scale(${1.4 - 0.4 * k}) rotate(${-3 * k}deg)`, opacity: Math.min(1, k * 1.5) }}>
      <Shake at={at} strength={12} frames={10}>
        <div style={{ background: bg, color: INK, border: `7px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 26, padding: "6px 34px 14px", textAlign: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1, whiteSpace: "nowrap" }}>{text}</div>
          {sub ? <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, marginTop: 4 }}>{sub}</div> : null}
        </div>
      </Shake>
    </div>
  );
};

/** Small "ESTIMATE" tag (checklist: estimates say so on screen). */
const Est: React.FC<{ at: number; top: number; left: number; text?: string }> = ({ at, top, left, text = "ESTIMATE" }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", top, left, padding: "4px 14px", borderRadius: 8, background: INK, color: LIME, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 3, opacity: interpolate(f, [at, at + 6], [0, 1], clamp) }}>{text}</div>
  );
};

/** A paper chai cup (kulhad-style glass) drawn in SVG, with steam. */
const Cup: React.FC<{ size: number; lit?: boolean }> = ({ size, lit = true }) => {
  const f = useCurrentFrame();
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 100 120">
      {lit ? [30, 50, 70].map((x, i) => (
        <path key={x} d={`M${x},28 q-8,-10 0,-18 q8,-8 0,-16`} fill="none" stroke="rgba(18,18,18,0.35)" strokeWidth={4} strokeLinecap="round" transform={`translate(0,${Math.sin((f + i * 9) / 8) * 3})`} />
      )) : null}
      <path d="M14,34 L86,34 L76,112 L24,112 Z" fill={lit ? "#F7F1E3" : "#CFC9BC"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M18,46 L82,46 L80,58 L20,58 Z" fill={lit ? "#B5763A" : "#9C9688"} />
      <rect x={10} y={28} width={80} height={10} rx={4} fill={lit ? "#F7F1E3" : "#CFC9BC"} stroke={INK} strokeWidth={5} />
    </svg>
  );
};

/** Cup economics: ₹5 cost → ₹15 price → ₹10 bachat. */
const CupMath: React.FC<{ at: number; a: number; b: number; c: number; top: number }> = ({ at, a, b, c, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const cell = (on: number, label: string, val: string, hot?: boolean) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: f >= on ? 1 : 0.25, transform: `scale(${f >= on ? pop(f, on) : 1})` }}>
      <div style={{ width: 230, height: 140, borderRadius: 20, border: `5px solid ${INK}`, background: hot ? LIME : "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 96, color: INK }}>{val}</div>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: INK }}>{label}</div>
    </div>
  );
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, top, width: 900, background: PAPER, border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${LIME}`, padding: "22px 10px", display: "flex", justifyContent: "space-around", alignItems: "center", transform: `scale(${pop(f, at)})` }}>
      {cell(a, "KHARCHA", "₹5")}
      <div style={{ fontFamily: DISPLAY, fontSize: 70, color: INK }}>→</div>
      {cell(b, "BIKTA", "₹15")}
      <div style={{ fontFamily: DISPLAY, fontSize: 70, color: INK }}>=</div>
      {cell(c, "BACHAT / CUP", "+₹10", true)}
    </div>
  );
};

/** 300 cups filling a grid (each cup = 10). */
const CupGrid: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top, width: 840, background: INK, border: `6px solid ${PAPER}`, borderRadius: 26, padding: "16px 16px 20px", transform: `scale(${pop(f, at)})` }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 70, color: LIME, textAlign: "center", lineHeight: 1 }}>300 CUP / DIN</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 6, marginTop: 12, justifyItems: "center" }}>
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} style={{ opacity: f >= at + 2 + i * 0.7 ? 1 : 0.15 }}><Cup size={60} lit={f >= at + 2 + i * 0.7} /></div>
        ))}
      </div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, color: PAPER, opacity: 0.6, textAlign: "center", marginTop: 8, letterSpacing: 2 }}>1 CUP ICON = 10 CUP</div>
    </div>
  );
};

/** Two salary bars: Aman's package vs Raju's tapri. */
const VsBars: React.FC<{ at: number; b: number; top: number }> = ({ at, b, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k1 = interpolate(f, [at, at + 14], [0, 67 / 90], { ...clamp, easing: Easing.out(Easing.cubic) });
  const k2 = interpolate(f, [b, b + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bar = (label: string, frac: number, color: string, val: string) => (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 50, color: INK, lineHeight: 1, marginBottom: 8, whiteSpace: "nowrap" }}>{label}</div>
      <div style={{ position: "relative", height: 96, background: "rgba(0,0,0,0.08)", borderRadius: 16, border: `5px solid ${INK}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${frac * 100}%`, background: color }} />
        <div style={{ position: "absolute", right: 18, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: DISPLAY, fontSize: 54, lineHeight: 1, color: INK }}>{frac > 0.05 ? val : ""}</div>
      </div>
    </div>
  );
  return (
    <div data-el="chart" data-kind="content" style={{ position: "absolute", left: 60, top, width: 900 }}>
      {bar("₹8 LAKH PACKAGE", k1, "#8FB3E0", "₹67,000")}
      {f >= b ? bar("RAJU KI TAPRI", k2, LIME, "₹90,000") : null}
    </div>
  );
};

/** ₹90,000 shrinking as costs bite, landing on ₹15,000. */
const Melt: React.FC<{ at: number; hits: number[]; land: number; top: number }> = ({ at, hits, land, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const n = hits.filter((h) => f >= h).length;
  const steps = [90000, 70000, 55000, 42000, 30000];
  const target = f >= land ? 15000 : steps[Math.min(n, steps.length - 1)];
  const val = Math.round(target / 1000) * 1000;
  const hot = f >= land;
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", left: 140, top, width: 800, display: "flex", justifyContent: "center", transform: `scale(${pop(f, at)})` }}>
      <Shake at={hits.find((h) => f >= h && f < h + 10) ?? land} strength={hot ? 14 : 8} frames={10}>
        <div style={{ background: hot ? ALERT : PAPER, border: `7px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 26, padding: "6px 34px 12px", textAlign: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 150, lineHeight: 1, color: INK }}>₹{val.toLocaleString("en-IN")}</div>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK }}>{hot ? "BHEED WALI JAGAH PE" : "MAHINE KI KAMAI"}</div>
        </div>
      </Shake>
    </div>
  );
};

/** "₹ ??? / DIN" card with spinning digits: the viewer's guess. */
const Guess: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const d = (i: number) => (i === 0 ? "123456789"[Math.floor((f - at) / 3) % 9] : "0123456789"[Math.floor((f - at) / 2 + i * 3) % 10]);
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", left: 140, top, width: 800, display: "flex", justifyContent: "center", transform: `scale(${pop(f, at)}) rotate(-2deg)` }}>
      <div style={{ background: LIME, border: `7px dashed ${INK}`, borderRadius: 26, padding: "8px 34px 14px", textAlign: "center", boxShadow: `12px 12px 0 ${INK}` }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 150, lineHeight: 1, color: INK, whiteSpace: "nowrap" }}>₹{d(0)},{d(1)}{d(2)}{d(3)} ?</div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: INK }}>ROZ KI KAMAI · TUMHARA GUESS</div>
      </div>
    </div>
  );
};

/** Comment box with typing: "Meri gali ki tapri: ₹". */
const TypeBox: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const txt = "Meri gali ki tapri: ₹";
  const n = Math.round(interpolate(f, [at + 4, at + 30], [0, txt.length], clamp));
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, top, width: 900, boxSizing: "border-box", background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${LIME}`, padding: "20px 28px", transform: `scale(${pop(f, at)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 60, height: 60 }} />
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK, opacity: 0.6 }}>COMMENT MEIN NUMBER LIKHO</div>
      </div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 48, color: INK, marginTop: 10, minHeight: 60 }}>
        {txt.slice(0, n)}
        <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: ALERT }}>|</span>
      </div>
    </div>
  );
};

/** Comment box with TAPRI / JOB buttons. */
const Choice: React.FC<{ at: number; a: number; b: number; top: number }> = ({ at, a, b, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const btn = (on: number, label: string, emoji: string, hot?: boolean) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 30px", borderRadius: 22, border: `5px solid ${INK}`, background: f >= on ? (hot ? LIME : "#8FB3E0") : "#FFFFFF", transform: `scale(${f >= on ? pop(f, on) : 1})`, boxShadow: `6px 6px 0 ${INK}` }}>
      <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 64, height: 64 }} />
      <span style={{ fontFamily: DISPLAY, fontSize: 80, color: INK, lineHeight: 1 }}>{label}</span>
    </div>
  );
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, top, width: 900, boxSizing: "border-box", background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${LIME}`, padding: "22px 28px 30px", transform: `scale(${pop(f, at)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 64, height: 64 }} />
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK, opacity: 0.6 }}>COMMENT KARO</div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 26, marginTop: 20 }}>
        {btn(a, "TAPRI", "fire", true)}
        <span style={{ fontFamily: UI, fontWeight: 800, fontSize: 40, color: INK }}>ya</span>
        {btn(b, "JOB", "laptop")}
      </div>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    {/* 1. Hook: ₹15 chai vs ₹90,000 a month */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="CHAI KA MATH" />
      <StageBG from={-10} />
      <Headline surface="ink" size={140} top={340} align="center" lines={[[{ t: "₹15 ki chai", at: -12, accent: true }]]} />
      <div style={{ position: "absolute", left: 420, top: 520 }}><Cup size={240} /></div>
      <Slam at={s(2.46)} text="₹90,000?" sub="HAR MAHINE" top={820} size={170} />
      <Person {...AMAN} x={860} feet={1400} h={360} pose="shrug" mouth="o" worried at={s(3.0)} flip />
      <Sticker at={s(3.27)} text="MERI SALARY SE ZYADA?" top={1090} left={80} rotate={-3} tone="ink" size={46} />
      <Sticker at={s(4.95)} text="MATH DEKHO 👇" top={1200} left={120} rotate={3} tone="lime" size={56} />
    </SceneBlock>

    {/* 2. Raju's tapri: ₹5 cost, ₹15 price, ₹10 per cup */}
    <SceneBlock name="tapri" from={S.tapri[0]} to={S.tapri[1]}>
      <Frame s="tapri" surface="paper" ch={2} label="RAJU KI TAPRI" wipeFrom="ink" />
      <Reveal from={S.tapri[0]}>
        <StreetBG from={S.tapri[0]} />
        <Sticker at={s(5.72)} text="YE HAI RAJU ☕" top={360} left={90} rotate={-4} tone="ink" size={60} />
        <Sticker at={s(6.56)} text="STATION KE BAHAR" top={470} left={420} rotate={3} tone="lime" size={44} />
        <Person {...RAJU} x={420} feet={1400} h={470} pose="hold" mouth="grin" at={s(5.72)} />
        <CupMath at={s(8.35)} a={s(9.29)} b={s(10.54)} c={s(11.93)} top={560} />
        <Est at={s(8.5)} top={545} left={760} />
      </Reveal>
    </SceneBlock>

    {/* 3. 300 cups → ₹3,000/day → ₹90,000/month */}
    <SceneBlock name="math" from={S.math[0]} to={S.math[1]}>
      <Frame s="math" surface="paper" ch={3} label="ROZ KA HISAAB" wipeFrom="paper" />
      <Reveal from={S.math[0]}>
        <ShopBG from={S.math[0]} />
        <CupGrid at={s(13.46)} top={360} />
        <Slam at={s(16.1)} text="₹3,000 / DIN" top={900} size={110} left={60} width={660} />
        <Slam at={s(17.92)} text="₹90,000" sub="HAR MAHINA (30 DIN)" top={1090} size={120} left={60} width={660} />
        <Person {...RAJU} x={830} feet={1400} h={450} pose="cheer" mouth="grin" at={S.math[0] + 2} flip />
        <Est at={s(16.2)} top={885} left={90} />
      </Reveal>
    </SceneBlock>

    {/* 4. ₹8 lakh package = ₹67,000/month vs Raju */}
    <SceneBlock name="vs" from={S.vs[0]} to={S.vs[1]}>
      <Frame s="vs" surface="paper" ch={4} label="JOB vs TAPRI" wipeFrom="paper" />
      <Reveal from={S.vs[0]}>
        <RoomBG from={S.vs[0]} night={false} />
        <Headline surface="paper" size={110} top={340} lines={[[{ t: "₹8 lakh", at: s(19.04), accent: true }, { t: "package?", at: s(19.59) }]]} />
        <VsBars at={s(20.3)} b={s(21.5)} top={560} />
        <Person {...AMAN} x={250} feet={1400} h={400} pose="think" mouth="sad" at={S.vs[0] + 2} />
        <Person {...RAJU} x={800} feet={1400} h={400} pose="cheer" mouth="grin" at={s(21.5)} flip />
      </Reveal>
    </SceneBlock>

    {/* 5. Twist: rent, gas, helper, 5 more tapris → ₹15,000 */}
    <SceneBlock name="twist" from={S.twist[0]} to={S.twist[1]}>
      <Frame s="twist" surface="paper" ch={5} label="POORA SACH" wipeFrom="paper" />
      <Reveal from={S.twist[0]}>
        <StreetBG from={S.twist[0]} />
        <Headline surface="paper" size={120} top={340} lines={[[{ t: "Par ruko...", at: s(22.12), accent: true }]]} />
        <Melt at={s(23.0)} hits={[s(24.19), s(24.87), s(25.25), s(27.16)]} land={s(29.73)} top={500} />
        <Sticker at={s(24.19)} text="KIRAYA" top={780} left={90} rotate={-6} tone="alert" size={56} />
        <Sticker at={s(24.87)} text="GAS" top={790} left={420} rotate={4} tone="alert" size={56} />
        <Sticker at={s(25.25)} text="HELPER" top={780} left={640} rotate={-3} tone="alert" size={56} />
        <Sticker at={s(27.16)} text="+5 AUR TAPRI" top={890} left={300} rotate={3} tone="ink" size={60} />
        <Person {...RAJU} x={540} feet={1400} h={420} pose="shrug" mouth="sad" worried at={s(22.12)} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Person key={i} shirt={["#7A8F3B", "#8A5A9E", "#2F6E73", "#D08A3A", "#5B5246"][i]} hair={(["short", "curly", "short", "long", "grey"] as const)[i]}
            x={[110, 240, 840, 960, 700][i]} feet={1390} h={300} pose="hold" mouth="flat" at={s(27.16) + i * 3} />
        ))}
      </Reveal>
    </SceneBlock>

    {/* 6. Re-hook: Yewle Tea House, Pune */}
    <SceneBlock name="yewle" from={S.yewle[0]} to={S.yewle[1]}>
      <Frame s="yewle" surface="ink" ch={6} label="ASLI PAISA" wipeFrom="paper" />
      <Reveal from={S.yewle[0]}>
        <StageBG from={S.yewle[0]} />
        <Headline surface="ink" size={110} top={340} lines={[[{ t: "Asli paisa", at: s(31.58) }, { t: "kahan?", at: s(32.03), accent: true }]]} />
        <Sticker at={s(32.53)} text="📍 PUNE · YEWLE TEA HOUSE" top={560} left={90} rotate={-3} tone="lime" size={52} />
        <Slam at={s(34.33)} text="3,000–4,000" sub="CUP ROZ" top={700} size={120} />
        <Slam at={s(38.61)} text="₹12 LAKH" sub="HAR MAHINA · REPORTS" top={1000} size={140} />
        <Person {...RAJU} x={880} feet={1400} h={300} pose="point" mouth="o" at={s(32.53)} flip />
      </Reveal>
    </SceneBlock>

    {/* 7. Lesson: same chai, same cup; location + brand */}
    <SceneBlock name="lesson" from={S.lesson[0]} to={S.lesson[1]}>
      <Frame s="lesson" surface="paper" ch={7} label="FARAK KYA HAI" wipeFrom="ink" />
      <Reveal from={S.lesson[0]}>
        <ShopBG from={S.lesson[0]} />
        <div style={{ position: "absolute", left: 140, top: 380, display: "flex", gap: 240 }}>
          <div data-el="card" data-kind="content" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <Cup size={200} />
            <div style={{ fontFamily: DISPLAY, fontSize: 56, color: INK }}>CHAI WAHI</div>
          </div>
          <div data-el="card" data-kind="content" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <Cup size={200} />
            <div style={{ fontFamily: DISPLAY, fontSize: 56, color: INK }}>CUP WAHI</div>
          </div>
        </div>
        <Sticker at={s(41.73)} text="📍 LOCATION" top={760} left={110} rotate={-5} tone="lime" size={72} />
        <Sticker at={s(42.61)} text="👑 BRAND" top={780} left={580} rotate={4} tone="ink" size={72} />
      </Reveal>
    </SceneBlock>

    {/* 8. Twist question: your area's tapri, how much a day? */}
    <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
      <Frame s="ask" surface="paper" ch={8} label="TUMHARI BAARI" wipeFrom="paper" />
      <Reveal from={S.ask[0]}>
        <StreetBG from={S.ask[0]} />
        <Headline surface="paper" size={84} top={340} lines={[[{ t: "Ab batao...", at: s(43.66) }], [{ t: "tumhare area ki", at: s(44.44) }, { t: "tapri?", at: s(45.24), accent: true }]]} />
        <Guess at={s(45.64)} top={640} />
        <TypeBox at={s(47.18)} top={930} />
        <Person {...RAJU} x={850} feet={1400} h={360} pose="think" mouth="o" at={S.ask[0] + 4} flip />
      </Reveal>
    </SceneBlock>

    {/* 9. Follow */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={9} label="PAISA PLOT" wipeFrom="paper" />
      <Headline surface="ink" size={110} top={360} lines={[[{ t: "Roz shaam", at: s(48.37) }, { t: "7 baje.", at: s(49.15), accent: true }], [{ t: "paise ka asli math", at: s(49.58) }]]} />
      <Ask at={s(49.8)} on={s(51.18)} left={330} emoji="bell" word="Follow" sub="Paisa Plot" done="Following" />
      <Person {...RAJU} x={190} feet={1400} h={380} pose="wave" mouth="grin" at={S.cta[0] + 4} />
      <div style={{ position: "absolute", top: 1240, left: 260, width: 720, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 21, letterSpacing: 1, color: PAPER, opacity: 0.55 }}>
        Estimates: Business Today (May 2025) · Yewle: IBTimes report
      </div>
    </SceneBlock>
  </>
);

const ChipUntilEnd: React.FC = () => (useCurrentFrame() >= Math.round((LAST + 0.4) * 30) ? null : <Chip words={words} keys={KEYS} top={1430} />);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <ChipUntilEnd />
    <MusicBed src="music/plotbeat.wav" volume={0.14} total={END} />
    <SoundTrack id="pp-chai" volume={0.85} />
  </ReelFrame>
);
