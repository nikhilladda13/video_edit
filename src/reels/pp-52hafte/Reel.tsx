// Reel "pp-52hafte" (Paisa Plot): 52 hafte ka challenge -> ₹1,37,800 in 2027.
// Look: the page's ₹1 crore character template (PlotFrame, Headline, Person, Sticker, Chip), with real
// ₹100 notes (RBI "Paisa Bolta Hai" SPECIMEN image, public/notes/100-front.png) as stacks and rain,
// and December's bill as a printed receipt.
// Pure math, no outside facts: 100 x (1+..+52) = 1,37,800; Jan 4 weeks = 1,000; Dec 4 weeks = 20,200.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx, Shake } from "../../motion";
import { ALERT, Chip, DISPLAY, Headline, INK, LIME, MONO, MUTED, PAPER, PlotFrame, Reveal, Sticker, type Surface } from "../../paisaplot/Plot";
import { Person, RoomBG, ShopBG, StageBG, StreetBG } from "../../paisaplot/People";
import words from "../../../public/reels/pp-52hafte/captions.words.json";

export const AUDIO = "reels/pp-52hafte/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.5) * 30);
export const durationInFrames = END;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const rnd = (s: number) => { const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const WHITE = "#FFFFFF";
const KEYS = /^(₹100|2027|₹1,37,800!?|december|rukna|priya|₹200|zyada|₹1,000|pizza|shaadiyaan|₹20,200!?|haar|ulta|january|chart|52|₹5,200|kaato|tight|bonus|darti|a|b|c|comment|screenshot|follow|paisa|plot)[.,!?:]*$/i;

const S = {
  hook: [0, F(5.5)], dec: [F(5.5), F(9.1)], plan: [F(9.1), F(15.3)], jan: [F(15.3), F(18.6)], bill: [F(18.6), F(24.6)],
  quit: [F(24.6), F(26.5)], ulta: [F(26.5), F(29.6)], chart: [F(29.6), F(39.0)], win: [F(39.0), F(41.6)], ask: [F(41.6), F(46.1)], cta: [F(46.1), END],
} as const;
const CH = 11;
const PRIYA = { shirt: "#E8564A", pants: "#2C3E66", hair: "long" as const };
const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);
const Emoji: React.FC<{ name: string; size: number; at: number; left: number; top: number }> = ({ name, size, at, left, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ position: "absolute", left, top, width: size, height: size, transform: `scale(${pop(f, at)})` }} />;
};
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
      <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 22, color: MUTED, marginBottom: 14 }}>PRIYA · 52 HAFTE CHALLENGE</div>
      <BillRow at={a + 6} l="HAFTA 49" r="₹4,900" />
      <BillRow at={a + 10} l="HAFTA 50" r="₹5,000" />
      <BillRow at={a + 14} l="HAFTA 51" r="₹5,100" />
      <BillRow at={a + 18} l="HAFTA 52" r="₹5,200" />
      <BillRow at={F(19.9)} l="shaadi" r="+ ?" c={MUTED} em="ring" />
      <BillRow at={F(20.62)} l="gifts" r="+ ?" c={MUTED} em="party" />
      <BillRow at={F(21.18)} l="party" r="+ ?" c={MUTED} em="fireworks" />
      {f >= F(22.98) && <div style={{ display: "flex", justifyContent: "space-between", fontFamily: DISPLAY, fontSize: 76, color: ALERT, marginTop: 14, transform: `scale(${pop(f, F(22.98))})` }}><span>TOTAL</span><span>₹20,200</span></div>}
    </div>
  );
};

// ---------- 52-week chart ----------
const GX = 70, GY = 470, CW = 195, RH = 58;
const ORDER = Array.from({ length: 50 }, (_, i) => i + 2).sort((p, q) => rnd(p * 3.1) - rnd(q * 3.1));
const doneAt = (k: number) => F(k === 1 ? 36.75 : k === 52 ? 38.6 : 34.3 + ORDER.indexOf(k) * (4.2 / 50));
const Chart: React.FC<{ at: number; fill?: boolean; dark?: boolean }> = ({ at, fill, dark }) => {
  const f = useCurrentFrame();
  const sum = Array.from({ length: 52 }, (_, i) => i + 1).reduce((s, k) => s + (fill && f >= doneAt(k) ? k * 100 : 0), 0);
  return (
    <>
      {Array.from({ length: 52 }, (_, i) => {
        const k = i + 1, x = GX + (i % 4) * CW, y = GY + Math.floor(i / 4) * RH;
        if (f < at + i) return null;
        const done = fill && f >= doneAt(k);
        const hot = fill && ((k === 1 && f >= F(36.2)) || (k === 52 && f >= F(37.3)));
        return (
          <div key={k} data-el="card" data-kind="content" style={{ position: "absolute", left: x + 5, top: y + 5, width: CW - 10, height: RH - 10, borderRadius: 8, background: done ? LIME : dark ? "#1E1E1E" : WHITE, border: `3px solid ${hot ? (k === 1 ? "#3D75FF" : ALERT) : dark && !done ? "#444" : INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 28, color: done || !dark ? INK : WHITE, textDecoration: done && fill ? "line-through" : undefined, transform: `scale(${done && f < doneAt(k) + 4 ? 1.12 : 1})` }}>
            {fmt(k * 100)}
          </div>
        );
      })}
      {fill && f >= F(34.3) && <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 70, width: 780, top: 1236, display: "flex", alignItems: "baseline", gap: 20 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: MUTED }}>BACHAT</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 84, color: f >= F(38.6) ? LIME : WHITE, lineHeight: 1 }}>{fmt(sum)}</div>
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
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, color: INK }}>HAFTA {n} / 52</div>
      <div style={{ marginTop: 12, height: 40, borderRadius: 20, background: WHITE, border: `4px solid ${INK}` }}><div style={{ width: `${(n / 52) * 100}%`, height: "100%", borderRadius: 16, background: f >= stop ? ALERT : INK }} /></div>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    {/* 1 hook */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="52 HAFTE CHALLENGE" />
      <StageBG from={-10} />
      <Headline surface="ink" size={120} top={340} align="center" lines={[[{ t: "₹100", at: -12 }, { t: "SE SHURU", at: -12, accent: true }]]} />
      <Slam at={F(3.82)} text="₹1,37,800" sub="2027 KE END MEIN" top={510} size={150} />
      <Stack n={22} x={520} base={1300} at={F(0.3)} step={4} />
      <Person {...PRIYA} x={290} feet={1400} h={540} pose="point" mouth="grin" at={-12} />
    </SceneBlock>

    {/* 2 December will break it */}
    <SceneBlock name="dec" from={S.dec[0]} to={S.dec[1]}>
      <Frame s="dec" surface="paper" ch={2} label="PAR EK JHATKA" wipeFrom="ink" />
      <Reveal from={S.dec[0]}>
        <RoomBG from={S.dec[0]} night={false} />
        <Headline surface="paper" size={140} top={340} align="center" lines={[[{ t: "PAR", at: S.dec[0] + 2 }, { t: "DECEMBER...", at: F(6.03), accent: true }]]} />
        <Emoji name="spiral-calendar" size={200} at={F(6.03)} left={620} top={820} />
        <Person {...PRIYA} x={300} feet={1400} h={520} pose="shrug" mouth="o" worried at={S.dec[0] + 2} bubble={{ text: "chhod du?", at: F(7.35), side: "right", tone: "alert" }} />
        <Sticker at={F(7.35)} text="CHALLENGE TOOTEGA" top={690} left={430} rotate={-4} tone="alert" size={44} />
        <Sticker at={F(8.27)} text="END TAK RUKNA ↓" top={1060} left={520} rotate={3} tone="ink" size={40} />
      </Reveal>
    </SceneBlock>

    {/* 3 Priya's plan with real notes */}
    <SceneBlock name="plan" from={S.plan[0]} to={S.plan[1]}>
      <Frame s="plan" surface="paper" ch={3} label="PRIYA KA PLAN" />
      <RoomBG from={S.plan[0]} night={false} />
      <Headline surface="paper" size={110} top={340} align="center" lines={[[{ t: "HAR HAFTE", at: S.plan[0] + 2 }, { t: "+₹100", at: F(13.74), accent: true }]]} />
      <Stack n={1} x={320} base={1240} at={F(10.37)} w={170} gap={14} label="H1 · ₹100" />
      <Stack n={2} x={510} base={1240} at={F(11.96)} step={3} w={170} gap={14} label="H2 · ₹200" />
      <Stack n={3} x={700} base={1240} at={F(13.22)} step={3} w={170} gap={14} label="H3 · ₹300" />
      <Person {...PRIYA} x={170} feet={1400} h={460} pose="hold" mouth="smile" at={S.plan[0] + 2} />
    </SceneBlock>

    {/* 4 January: ₹1,000 */}
    <SceneBlock name="jan" from={S.jan[0]} to={S.jan[1]}>
      <Frame s="jan" surface="paper" ch={4} label="POORA JANUARY" />
      <Reveal from={S.jan[0]}>
        <StreetBG from={S.jan[0]} />
        <Slam at={S.jan[0] + 3} text="₹1,000" sub="POORA JANUARY" top={360} size={180} />
        <Emoji name="pizza" size={150} at={F(17.27)} left={660} top={820} />
        <Sticker at={F(17.27)} text="1 PIZZA SE BHI KAM" top={700} left={430} rotate={3} tone="lime" size={40} />
        <Stack n={10} x={110} base={1180} at={F(15.4)} step={2} w={260} />
        <Person {...PRIYA} x={480} feet={1400} h={420} pose="cheer" mouth="grin" at={S.jan[0] + 2} />
      </Reveal>
    </SceneBlock>

    {/* 5 December's bill */}
    <SceneBlock name="bill" from={S.bill[0]} to={S.bill[1]}>
      <Frame s="bill" surface="ink" ch={5} label="PHIR AAYA DECEMBER" wipeFrom="paper" />
      <ShopBG from={S.bill[0]} />
      <Shake at={F(22.98)} strength={18}><Bill /></Shake>
      <Person {...PRIYA} x={790} feet={1400} h={440} pose="shrug" mouth="o" worried at={S.bill[0] + 4} flip bubble={{ text: "₹20,200?!", at: F(23.3), side: "left", tone: "alert" }} />
    </SceneBlock>

    {/* 6 she quits */}
    <SceneBlock name="quit" from={S.quit[0]} to={S.quit[1]}>
      <Frame s="quit" surface="paper" ch={6} label="PRIYA NE HAAR MAAN LI" wipeFrom="ink" />
      <RoomBG from={S.quit[0]} night />
      <Meter at={S.quit[0]} to={48} stop={F(25.6)} />
      <Slam at={F(25.89)} text="QUIT." sub="HAFTA 48 PE" top={760} size={190} bg={ALERT} c={WHITE} />
      <Person {...PRIYA} x={760} feet={1400} h={400} pose="cross" mouth="sad" at={S.quit[0] + 2} flip />
    </SceneBlock>

    {/* 7 reverse */}
    <SceneBlock name="ulta" from={S.ulta[0]} to={S.ulta[1]}>
      <Frame s="ulta" surface="paper" ch={7} label="ULTA CHALO?" />
      <Reveal from={S.ulta[0]}>
        <Headline surface="paper" size={130} top={340} align="center" lines={[[{ t: "ULTA", at: F(26.54), accent: true }, { t: "CHALO?", at: F(26.8) }]]} />
        <Stack n={36} x={90} base={1230} at={F(27.0)} step={1} w={280} gap={14} label="JANUARY" />
        <Stack n={3} x={500} base={1230} at={F(27.3)} step={2} w={280} gap={14} label="DECEMBER" />
        <Sticker at={F(27.51)} text="WAHI ₹20,200" top={620} left={470} rotate={-3} tone="alert" size={52} />
        <Sticker at={F(28.19)} text="BAS JANUARY MEIN" top={740} left={480} rotate={2} tone="ink" size={40} />
      </Reveal>
    </SceneBlock>

    {/* 8 the chart */}
    <SceneBlock name="chart" from={S.chart[0]} to={S.chart[1]}>
      <Frame s="chart" surface="ink" ch={8} label="ASLI JUGAAD" wipeFrom="paper" />
      <Headline surface="ink" size={100} top={330} align="left" lines={[[{ t: "JUGAAD:", at: S.chart[0] + 2 }, { t: "CHART", at: F(30.53), accent: true }]]} />
      <Chart at={F(30.7)} fill dark />
      <Sticker at={F(36.2)} text="TIGHT HAFTA? ₹100" top={GY - 18} left={GX + CW + 10} rotate={-3} tone="lime" size={30} />
      <Sticker at={F(37.3)} text="BONUS AAYA? ₹5,200" top={GY + 12 * RH - 16} left={GX + 10} rotate={2} tone="alert" size={30} />
    </SceneBlock>

    {/* 9 the win: note rain */}
    <SceneBlock name="win" from={S.win[0]} to={S.win[1]}>
      <Frame s="win" surface="paper" ch={9} label="IS BAAR" wipeFrom="ink" />
      <StageBG from={S.win[0]} />
      <NoteRain at={S.win[0]} />
      <Slam at={F(39.04)} text="52 / 52" sub="DECEMBER SE NAHI DARTI" top={360} size={190} />
      <Person {...PRIYA} x={460} feet={1400} h={520} pose="cheer" mouth="grin" at={S.win[0] + 2} bubble={{ text: "December?\neasy!", at: F(40.18), side: "right", tone: "lime" }} />
    </SceneBlock>

    {/* 10 A / B / C */}
    <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
      <Frame s="ask" surface="paper" ch={10} label="TUMHARI BAARI" />
      <Headline surface="paper" size={104} top={330} align="left" lines={[[{ t: "TUM", at: F(41.67) }, { t: "KAUNSA?", at: F(41.84), accent: true }]]} />
      <Opt at={F(42.91)} k="A" l="SEEDHA" top={520} />
      <Opt at={F(43.61)} k="B" l="ULTA" top={700} />
      <Opt at={F(44.78)} k="C" l="CHART" top={880} win={F(45.0)} />
      <Sticker at={F(45.41)} text="COMMENT KARO ↓" top={1080} left={120} rotate={-3} tone="alert" size={46} />
      <Person {...PRIYA} x={790} feet={1400} h={420} pose="think" mouth="smile" at={S.ask[0] + 2} flip />
    </SceneBlock>

    {/* 11 the clean chart for the screenshot */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={11} label="SCREENSHOT LO" wipeFrom="paper" />
      <Headline surface="ink" size={90} top={330} align="left" lines={[[{ t: "52 HAFTE", at: S.cta[0] + 1 }, { t: "CHART", at: S.cta[0] + 1, accent: true }]]} />
      <Chart at={S.cta[0]} />
      <Sticker at={F(47.0)} text="TOTAL ₹1,37,800" top={1250} left={70} rotate={-2} tone="lime" size={44} />
      <Sticker at={F(49.29)} text="FOLLOW @the.paisa.plot" top={1260} left={470} rotate={2} tone="alert" size={28} />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={F(0.05)} name="impact" volume={0.45} />
    {Array.from({ length: 8 }, (_, i) => <Sfx key={"s" + i} at={F(0.3) + i * 10} name="tick" volume={0.25} />)}
    <Sfx at={F(3.82)} name="ding" volume={0.5} />
    {[S.dec, S.plan, S.jan, S.bill, S.quit, S.ulta, S.chart, S.win, S.ask, S.cta].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    <Sfx at={F(7.35)} name="glitch" volume={0.35} />
    {[10.37, 11.96, 13.22, 16.2, 17.27, 19.9, 20.62, 21.18].map((x) => <Sfx key={x} at={F(x)} name="pop" volume={0.35} />)}
    <Sfx at={F(22.98)} name="boom" volume={0.55} />
    <Sfx at={F(25.6)} name="glitch" volume={0.35} />
    <Sfx at={F(25.89)} name="impact" volume={0.5} />
    <Sfx at={F(26.54)} name="rewind" volume={0.4} />
    {[34.4, 35.0, 35.6, 36.2, 36.75, 37.3, 37.9, 38.6].map((x) => <Sfx key={x} at={F(x)} name="tick" volume={0.3} />)}
    <Sfx at={F(38.6)} name="ding" volume={0.45} />
    <Sfx at={F(39.04)} name="boom" volume={0.45} />
    <Sfx at={F(45.0)} name="pop" volume={0.4} />
    <Sfx at={F(49.29)} name="click" volume={0.4} />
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
