// Reel "pp-12mahine" (Paisa Plot): 12 mahine ka challenge -> ₹78,000 in 2027. Monthly version of the 52 hafte hit, same template and flow.
// Pure math, no outside facts: 1,000 x (1+..+12) = 78,000; Jan-Mar = 6,000; December kist = 12,000.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx, Shake } from "../../motion";
import { ALERT, Chip, DISPLAY, Headline, INK, LIME, MONO, MUTED, PAPER, PlotFrame, Sticker, type Surface } from "../../paisaplot/Plot";
import { Person, RoomBG, ShopBG, StageBG, StreetBG } from "../../paisaplot/People";
import words from "../../../public/reels/pp-12mahine-v2/captions.words.json";

export const AUDIO = "reels/pp-12mahine-v2/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.5) * 30);
export const durationInFrames = END;
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const rnd = (s: number) => { const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const WHITE = "#FFFFFF";
const KEYS = /^(₹1,000|2027|₹78,000!?|december|rukna|priya|₹2,000|zyada|₹6,000|aaram|shaadiyaan|₹12,000!?|haar|ulta|january|josh|chart|12|kaato|tight|bonus|darti|a|b|c|comment|screenshot|follow|paisa|plot)[.,!?:]*$/i;

const S = {
  hook: [0, W(11)], dec: [W(11), W(21)], plan: [W(21), W(35)], jan: [W(35), W(42)], bill: [W(42), W(54)],
  quit: [W(54), W(60)], ulta: [W(60), W(71)], chart: [W(71), W(93)], win: [W(93), W(100)], ask: [W(100), W(111)], cta: [W(111), END],
} as const;
const CH = 11;
const PRIYA = { shirt: "#E8564A", pants: "#2C3E66", hair: "long" as const };
const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);
/** Big number slam. */
const Slam: React.FC<{ at: number; text: string; top: number; size?: number; sub?: string; bg?: string; c?: string; left?: number; width?: number }> = ({ at, text, top, size = 170, sub, bg = LIME, c = INK, left = 90, width = 760 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left, width, textAlign: "center", transform: `scale(${pop(f, at)}) rotate(-2deg)` }}>
      <span style={{ display: "inline-block", background: bg, color: c, fontFamily: DISPLAY, fontSize: size, lineHeight: 1.05, padding: "0 28px", border: `6px solid ${INK}`, borderRadius: 18, boxShadow: `12px 12px 0 ${INK}` }}>{text}</span>
      {sub && <div style={{ marginTop: 18, fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: INK }}><span style={{ background: WHITE, padding: "4px 14px", borderRadius: 8, border: `3px solid ${INK}` }}>{sub}</span></div>}
    </div>
  );
};

// ---------- real ₹100 notes ----------
const NOTE = staticFile("notes/100-front.png");
/** A stack of real notes seen at an angle; notes drop in one by one from `at`. */
const Stack: React.FC<{ n: number; x: number; base: number; at: number; step?: number; w?: number; gap?: number; label?: string; lc?: string }> = ({ n, x, base, at, step = 1, w = 300, gap = 13, label, lc = INK }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const shown = Math.min(n, Math.floor((f - at) / step) + 1);
  return (
    <div>
      {Array.from({ length: shown }, (_, i) => {
        const land = at + i * step, k = interpolate(f, [land, land + 5], [1, 0], { ...clamp, easing: Easing.in(Easing.quad) });
        return <Img key={i} src={NOTE} style={{ position: "absolute", left: x + (rnd(i + x) - 0.5) * 16, top: base - i * gap - k * 160, width: w, transform: `perspective(900px) rotateX(60deg) rotate(${(rnd(i * 3 + x) - 0.5) * 7}deg)`, filter: "drop-shadow(0 5px 2px rgba(0,0,0,0.4))" }} />;
      })}
      {label && <div style={{ position: "absolute", left: x - 20, width: w + 40, top: base + 70, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: lc }}>{label}</div>}
    </div>
  );
};
/** Notes raining down (the win). */
const NoteRain: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <>
      {Array.from({ length: 26 }, (_, i) => {
        const t0 = at + Math.floor(rnd(i) * 30), y = (f - t0) * (22 + rnd(i + 4) * 14) - 250;
        if (f < t0 || y > 2000) return null;
        return <Img key={i} src={NOTE} style={{ position: "absolute", left: rnd(i + 7) * 900 - 60, top: y, width: 230, transform: `rotate(${(f - t0) * (rnd(i + 2) - 0.5) * 9}deg) rotateX(${(f - t0) * 8}deg)`, opacity: 0.95 }} />;
      })}
    </>
  );
};

// ---------- December's bill ----------
const BillRow: React.FC<{ at: number; l: string; r: string; c?: string; em?: string }> = ({ at, l, r, c = INK, em }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: MONO, fontWeight: 800, fontSize: 34, color: c, padding: "8px 0", borderBottom: "2px dashed #CFCBC2", opacity: interpolate(f, [at, at + 4], [0, 1], clamp) }}>
      <span>{em && <Img src={staticFile(`emoji/${em}.png`)} style={{ width: 40, height: 40, verticalAlign: "middle", marginRight: 10 }} />}{l}</span><span>{r}</span>
    </div>
  );
};
const Bill: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.bill[0];
  const slide = interpolate(f, [a, a + 12], [-700, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top: 340, width: 560, transform: `translateY(${slide}px) rotate(-2deg)`, background: "#FBFAF6", padding: "34px 40px 40px", border: `4px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 6 }}>
      <div style={{ textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK }}>DECEMBER KA BILL</div>
      <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 22, color: MUTED, marginBottom: 14 }}>PRIYA · 12 MAHINE CHALLENGE</div>
      <BillRow at={W(45)} l="shaadi" r="₹ ?" c={MUTED} em="ring" />
      <BillRow at={W(46)} l="gifts" r="₹ ?" c={MUTED} em="party" />
      <BillRow at={W(47)} l="party" r="₹ ?" c={MUTED} em="fireworks" />
      <BillRow at={W(49)} l="MAHINA 12 KI KIST" r="₹12,000" />
      {f >= W(53) && <div style={{ display: "flex", justifyContent: "space-between", fontFamily: DISPLAY, fontSize: 76, color: ALERT, marginTop: 14, transform: `scale(${pop(f, W(53))})` }}><span>KIST</span><span>₹12,000</span></div>}
    </div>
  );
};

// ---------- 12-month chart ----------
const COLS = 3, GX = 90, GY = 480, CW = 260, RH = 150;
const ORDER = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].sort((p, q) => rnd(p * 3.1) - rnd(q * 3.1));
const doneAt = (k: number) => (k === 1 ? W(89) : k === 12 ? W(92) : W(82) + Math.round(ORDER.indexOf(k) * ((W(87) - W(82)) / 10)));
const Chart: React.FC<{ at: number; fill?: boolean; dark?: boolean }> = ({ at, fill, dark }) => {
  const f = useCurrentFrame();
  const sum = Array.from({ length: 12 }, (_, i) => i + 1).reduce((s, k) => s + (fill && f >= doneAt(k) ? k * 1000 : 0), 0);
  return (
    <>
      {Array.from({ length: 12 }, (_, i) => {
        const k = i + 1, x = GX + (i % COLS) * CW, y = GY + Math.floor(i / COLS) * RH;
        if (f < at + i * 2) return null;
        const done = fill && f >= doneAt(k);
        const hot = fill && ((k === 1 && f >= W(87)) || (k === 12 && f >= W(90)));
        return (
          <div key={k} data-el="card" data-kind="content" style={{ position: "absolute", left: x + 8, top: y + 8, width: CW - 16, height: RH - 16, borderRadius: 14, background: done ? LIME : dark ? "#1E1E1E" : WHITE, border: `4px solid ${hot ? (k === 1 ? "#3D75FF" : ALERT) : dark && !done ? "#444" : INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 58, color: done || !dark ? INK : WHITE, textDecoration: done ? "line-through" : undefined, transform: `scale(${done && f < doneAt(k) + 4 ? 1.12 : 1})` }}>
            {fmt(k * 1000)}
          </div>
        );
      })}
      {fill && f >= W(82) && <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 90, width: 780, top: 1100, display: "flex", alignItems: "baseline", gap: 20 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: MUTED }}>BACHAT</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 96, color: f >= W(92) ? LIME : WHITE, lineHeight: 1 }}>{fmt(sum)}</div>
      </div>}
    </>
  );
};
const Opt: React.FC<{ at: number; k: string; l: string; top: number; win?: number }> = ({ at, k, l, top, win }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const w = win !== undefined && f >= win;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 560, top, height: 150, borderRadius: 20, background: w ? LIME : WHITE, border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, display: "flex", alignItems: "center", gap: 30, padding: "0 34px", transform: `scale(${pop(f, at) * (w ? 1.05 : 1)})` }}>
      <span style={{ fontFamily: DISPLAY, fontSize: 110, color: INK }}>{k}</span><span style={{ fontFamily: DISPLAY, fontSize: 86, color: INK }}>{l}</span>
    </div>
  );
};
const Meter: React.FC<{ at: number; to: number; stop: number }> = ({ at, to, stop }) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at, stop], [1, to], clamp));
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 740, top: 560 }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, color: INK }}>MAHINA {n} / 12</div>
      <div style={{ marginTop: 12, height: 40, borderRadius: 20, background: WHITE, border: `4px solid ${INK}` }}><div style={{ width: `${(n / 12) * 100}%`, height: "100%", borderRadius: 16, background: f >= stop ? ALERT : INK }} /></div>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    {/* 1 hook */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="12 MAHINE CHALLENGE" />
      <StageBG from={-10} />
      <Slam at={-12} text="₹78,000" top={330} size={210} />
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 640, left: 60, right: 120, textAlign: "center", fontFamily: DISPLAY, fontSize: 64, color: PAPER, lineHeight: 1.05 }}>MAHINE KA SIRF <span style={{ background: LIME, color: INK, padding: "0 12px", border: `4px solid ${INK}`, borderRadius: 10 }}>₹1,000</span> BADHAO</div>
      <Stack n={22} x={520} base={1300} at={F(0.3)} step={4} />
      <Person {...PRIYA} x={290} feet={1400} h={540} pose="point" mouth="grin" at={-12} />
    </SceneBlock>

    {/* 2 December will break it */}
    <SceneBlock name="dec" from={S.dec[0]} to={S.dec[1]}>
      <Frame s="dec" surface="paper" ch={2} label="PAR EK JHATKA" />
      <RoomBG from={S.dec[0] - 15} night={false} />
      <Headline surface="paper" size={140} top={340} align="center" lines={[[{ t: "PAR", at: S.dec[0] + 2 }, { t: "DECEMBER...", at: W(12), accent: true }]]} />
      <Person {...PRIYA} x={300} feet={1400} h={520} pose="shrug" mouth="o" worried at={S.dec[0] - 15} bubble={{ text: "chhod du?", at: W(16), side: "right", tone: "alert" }} />
      <Sticker at={W(16)} text="CHALLENGE TOOTEGA" top={690} left={430} rotate={-4} tone="alert" size={44} />
      <Sticker at={W(18)} text="END TAK RUKNA ↓" top={1060} left={520} rotate={3} tone="ink" size={40} />
    </SceneBlock>

    {/* 3 Priya's plan */}
    <SceneBlock name="plan" from={S.plan[0]} to={S.plan[1]}>
      <Frame s="plan" surface="paper" ch={3} label="PRIYA KA PLAN" />
      <RoomBG from={S.plan[0] - 15} night={false} />
      <Headline surface="paper" size={104} top={340} align="center" lines={[[{ t: "HAR MAHINE", at: S.plan[0] + 2 }, { t: "+₹1,000", at: W(33), accent: true }]]} />
      <Stack n={2} x={320} base={1240} at={W(26)} step={3} w={170} gap={14} label="JAN · ₹1,000" />
      <Stack n={4} x={510} base={1240} at={W(28)} step={3} w={170} gap={14} label="FEB · ₹2,000" />
      <Stack n={6} x={700} base={1240} at={W(30)} step={3} w={170} gap={14} label="MAR · ₹3,000" />
      <Person {...PRIYA} x={170} feet={1400} h={460} pose="hold" mouth="smile" at={S.plan[0] - 15} />
    </SceneBlock>

    {/* 4 first three months: ₹6,000 */}
    <SceneBlock name="jan" from={S.jan[0]} to={S.jan[1]}>
      <Frame s="jan" surface="paper" ch={4} label="PEHLE 3 MAHINE" />
      <StreetBG from={S.jan[0] - 15} />
      <Slam at={S.jan[0] + 3} text="₹6,000" sub="JAN + FEB + MAR" top={360} size={180} />
      <Sticker at={W(40)} text="AARAM SE" top={760} left={470} rotate={3} tone="lime" size={44} />
      <Stack n={12} x={110} base={1180} at={S.jan[0]} step={2} w={260} />
      <Person {...PRIYA} x={480} feet={1400} h={420} pose="cheer" mouth="grin" at={S.jan[0] - 15} />
    </SceneBlock>

    {/* 5 December's bill */}
    <SceneBlock name="bill" from={S.bill[0]} to={S.bill[1]}>
      <Frame s="bill" surface="ink" ch={5} label="PHIR AAYA DECEMBER" />
      <ShopBG from={S.bill[0] - 15} />
      <Shake at={W(53)} strength={18}><Bill /></Shake>
      <Person {...PRIYA} x={790} feet={1400} h={440} pose="shrug" mouth="o" worried at={S.bill[0] - 15} flip bubble={{ text: "₹12,000?!", at: W(53) + 6, side: "left", tone: "alert" }} />
    </SceneBlock>

    {/* 6 she quits */}
    <SceneBlock name="quit" from={S.quit[0]} to={S.quit[1]}>
      <Frame s="quit" surface="paper" ch={6} label="PRIYA NE HAAR MAAN LI" />
      <RoomBG from={S.quit[0] - 15} night />
      <Meter at={S.quit[0]} to={12} stop={W(57)} />
      <Slam at={W(57)} text="QUIT." sub="AAKHRI MAHINE PE" top={760} size={190} bg={ALERT} c={WHITE} />
      <Person {...PRIYA} x={760} feet={1400} h={400} pose="cross" mouth="sad" at={S.quit[0] - 15} flip />
    </SceneBlock>

    {/* 7 reverse */}
    <SceneBlock name="ulta" from={S.ulta[0]} to={S.ulta[1]}>
      <Frame s="ulta" surface="paper" ch={7} label="ULTA CHALO?" />
      <Headline surface="paper" size={130} top={340} align="center" lines={[[{ t: "ULTA", at: W(60), accent: true }, { t: "CHALO?", at: W(61) }]]} />
      <Stack n={36} x={90} base={1230} at={W(62)} step={1} w={280} gap={14} label="JANUARY" />
      <Stack n={3} x={500} base={1230} at={W(62) + 6} step={2} w={280} gap={14} label="DECEMBER" />
      <Sticker at={W(62)} text="₹12,000 JANUARY MEIN" top={620} left={430} rotate={-3} tone="alert" size={40} />
      <Sticker at={W(66)} text="NAYE SAAL KA JOSH" top={740} left={450} rotate={2} tone="ink" size={36} />
    </SceneBlock>

    {/* 8 the chart */}
    <SceneBlock name="chart" from={S.chart[0]} to={S.chart[1]}>
      <Frame s="chart" surface="ink" ch={8} label="ASLI JUGAAD" />
      <Headline surface="ink" size={100} top={330} align="left" lines={[[{ t: "JUGAAD:", at: S.chart[0] + 2 }, { t: "CHART", at: W(73), accent: true }]]} />
      <Chart at={W(74)} fill dark />
      <Sticker at={W(87)} text="TIGHT MAHINA? ₹1,000" top={GY + 6} left={GX + CW - 20} rotate={-3} tone="lime" size={30} />
      <Sticker at={W(90)} text="BONUS AAYA? ₹12,000" top={GY + 4 * RH + 170} left={420} rotate={2} tone="alert" size={30} />
    </SceneBlock>

    {/* 9 the win: note rain */}
    <SceneBlock name="win" from={S.win[0]} to={S.win[1]}>
      <Frame s="win" surface="paper" ch={9} label="IS BAAR" />
      <StageBG from={S.win[0] - 15} />
      <NoteRain at={S.win[0]} />
      <Slam at={W(93)} text="12 / 12" sub="DECEMBER SE NAHI DARTI" top={360} size={190} />
      <Person {...PRIYA} x={460} feet={1400} h={520} pose="cheer" mouth="grin" at={S.win[0] - 15} bubble={{ text: "December?\neasy!", at: W(96), side: "right", tone: "lime" }} />
    </SceneBlock>

    {/* 10 A / B / C */}
    <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
      <Frame s="ask" surface="paper" ch={10} label="TUMHARI BAARI" />
      <Headline surface="paper" size={104} top={330} align="left" lines={[[{ t: "TUM", at: W(100) }, { t: "KAUNSA?", at: W(101), accent: true }]]} />
      <Opt at={W(103)} k="A" l="SEEDHA" top={520} />
      <Opt at={W(105)} k="B" l="ULTA" top={700} />
      <Opt at={W(107)} k="C" l="CHART" top={880} win={W(108)} />
      <Sticker at={W(109)} text="COMMENT KARO ↓" top={1080} left={120} rotate={-3} tone="alert" size={46} />
      <Person {...PRIYA} x={790} feet={1400} h={420} pose="think" mouth="smile" at={S.ask[0] - 15} flip />
    </SceneBlock>

    {/* 11 the clean chart for the screenshot */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={11} label="SCREENSHOT LO" />
      <Headline surface="ink" size={90} top={330} align="left" lines={[[{ t: "12 MAHINE", at: S.cta[0] + 1 }, { t: "CHART", at: S.cta[0] + 1, accent: true }]]} />
      <Chart at={S.cta[0]} />
      <Sticker at={W(114)} text="TOTAL ₹78,000" top={1110} left={90} rotate={-2} tone="lime" size={44} />
      <Sticker at={W(121)} text="FOLLOW @the.paisa.plot" top={1120} left={490} rotate={2} tone="alert" size={28} />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={F(0.05)} name="impact" volume={0.45} />
    {Array.from({ length: 8 }, (_, i) => <Sfx key={"s" + i} at={F(0.3) + i * 10} name="tick" volume={0.25} />)}
    <Sfx at={W(8)} name="ding" volume={0.5} />
    {[S.dec, S.plan, S.jan, S.bill, S.quit, S.ulta, S.chart, S.win, S.ask, S.cta].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    <Sfx at={W(16)} name="glitch" volume={0.35} />
    {[26, 28, 30, 38, 45, 46, 47, 49].map((i) => <Sfx key={"p" + i} at={W(i)} name="pop" volume={0.35} />)}
    <Sfx at={W(53)} name="boom" volume={0.55} />
    <Sfx at={W(57)} name="impact" volume={0.5} />
    <Sfx at={W(60)} name="rewind" volume={0.4} />
    {[82, 83, 84, 85, 86, 87, 89, 92].map((i) => <Sfx key={"t" + i} at={W(i)} name="tick" volume={0.3} />)}
    <Sfx at={W(92)} name="ding" volume={0.45} />
    <Sfx at={W(93)} name="boom" volume={0.45} />
    <Sfx at={W(108)} name="pop" volume={0.4} />
    <Sfx at={W(121)} name="click" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: PAPER }} />
    <Visuals />
    <Chip words={words} keys={KEYS} top={1430} />
    <Sounds />
  </ReelFrame>
);
