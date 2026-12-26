// Reel "pp-tareekh" (@the.paisa.plot): tareekh wala saving challenge. ₹10 x date; 2027 date sum 5,738 -> ₹57,380; 31st = ₹310; a 31-day month = ₹4,960.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx, Shake } from "../../motion";
import { ALERT, Chip, DISPLAY, Headline, INK, LIME, MONO, MUTED, PAPER, PlotFrame, Sticker, type Surface } from "../../paisaplot/Plot";
import { Person, RoomBG, ShopBG, StageBG, StreetBG } from "../../paisaplot/People";
import words from "../../../public/reels/pp-tareekh/captions.words.json";

export const AUDIO = "reels/pp-tareekh/vo.wav";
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
const KEYS = /^(₹57,380\.*|2027|calendar|tareekh\??|₹50|₹200\.?|rukna|priya|₹10,?|₹20\.*|aasaan!?|31|₹310\.*,?|salary|nahi!?|khaali,?|haar|ulta|chart|khaane,?|kaato|a|b|c|comment|screenshot|follow|paisa|plot)[.,!?:]*$/i;

const S = {
  hook: [0, W(8)], ex: [W(8), W(16)], cliff: [W(16), W(27)], plan: [W(27), W(38)], d31: [W(38), W(46)], salary: [W(46), W(57)],
  quit: [W(57), W(63)], ulta: [W(63), W(76)], chart: [W(76), W(92)], ask: [W(92), W(103)], cta: [W(103), END],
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

// ---------- tear-off calendar page ----------
const Cal: React.FC<{ at: number; day: number | string; top: number; left: number; w?: number; tag?: string; tagBg?: string; tilt?: number; red?: boolean }> = ({ at, day, top, left, w = 300, tag, tagBg = LIME, tilt = -3, red }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", top, left, width: w, transform: `scale(${k}) rotate(${tilt}deg)` }}>
      <div data-el="card" data-kind="content" style={{ background: "#FBFAF6", border: `5px solid ${INK}`, borderRadius: 18, boxShadow: `10px 10px 0 ${INK}`, textAlign: "center" }}>
        <div style={{ borderRadius: "12px 12px 0 0", background: red ? ALERT : INK, color: WHITE, fontFamily: MONO, fontWeight: 800, fontSize: w * 0.1, letterSpacing: 3, padding: "8px 0" }}>TAREEKH</div>
        <div style={{ fontFamily: DISPLAY, fontSize: w * 0.5, lineHeight: 1.2, color: red ? ALERT : INK, padding: "6px 0 6px" }}>{day}</div>
      </div>
      {tag && <div style={{ marginTop: 18, textAlign: "center" }}><span style={{ display: "inline-block", background: tagBg, color: tagBg === ALERT ? WHITE : INK, fontFamily: DISPLAY, fontSize: w * 0.24, padding: "2px 22px", border: `5px solid ${INK}`, borderRadius: 14, boxShadow: `6px 6px 0 ${INK}`, transform: `scale(${pop(f, at + 6)})` }}>{tag}</span></div>}
    </div>
  );
};
/** A row of the "31 tareekh" bill. */
const Row: React.FC<{ at: number; l: string; r: string; c?: string; em?: string }> = ({ at, l, r, c = INK, em }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: MONO, fontWeight: 800, fontSize: 34, color: c, padding: "10px 0", borderBottom: "2px dashed #CFCBC2", opacity: interpolate(f, [at, at + 4], [0, 1], clamp) }}>
      <span>{em && <Img src={staticFile(`emoji/${em}.png`)} style={{ width: 42, height: 42, verticalAlign: "middle", marginRight: 10 }} />}{l}</span><span>{r}</span>
    </div>
  );
};
const Bill: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.salary[0];
  const slide = interpolate(f, [a, a + 12], [-700, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top: 340, width: 580, transform: `translateY(${slide}px) rotate(-2deg)`, background: "#FBFAF6", padding: "34px 40px 40px", border: `4px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 6 }}>
      <div style={{ textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK }}>31 TAREEKH</div>
      <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 22, color: MUTED, marginBottom: 14 }}>PRIYA · TAREEKH CHALLENGE</div>
      <Row at={W(47)} l="salary" r="abhi nahi" c={MUTED} em="spiral-calendar" />
      <Row at={W(52)} l="jeb" r="₹0" c={MUTED} em="money-wings" />
      <Row at={W(54)} l="AAJ KI KIST" r="₹310" />
      {f >= W(55) && <div style={{ display: "flex", justifyContent: "space-between", fontFamily: DISPLAY, fontSize: 76, color: ALERT, marginTop: 14, transform: `scale(${pop(f, W(55))})` }}><span>SABSE BADI</span><span>₹310</span></div>}
    </div>
  );
};

// ---------- 31-box chart ----------
const COLS = 5, GX = 90, GY = 470, CW = 150, RH = 104;
const ORDER = Array.from({ length: 31 }, (_, i) => i + 1).sort((p, q) => rnd(p * 3.1) - rnd(q * 3.1));
const doneAt = (k: number) => W(86) + Math.round(ORDER.indexOf(k) * ((W(91) + 12 - W(86)) / 31));
const Chart: React.FC<{ at: number; fill?: boolean; dark?: boolean }> = ({ at, fill, dark }) => {
  const f = useCurrentFrame();
  const sum = ORDER.reduce((s, k) => s + (fill && f >= doneAt(k) ? k * 10 : 0), 0);
  return (
    <>
      {Array.from({ length: 31 }, (_, i) => {
        const k = i + 1, x = GX + (i % COLS) * CW, y = GY + Math.floor(i / COLS) * RH;
        if (f < at + Math.floor(i / 2)) return null;
        const done = fill && f >= doneAt(k);
        const hot = fill && ((k === 1 && f >= W(81)) || (k === 31 && f >= W(83)));
        return (
          <div key={k} data-el="card" data-kind="content" style={{ position: "absolute", left: x + 6, top: y + 6, width: CW - 12, height: RH - 12, borderRadius: 12, background: done ? LIME : dark ? "#1E1E1E" : WHITE, border: `4px solid ${hot ? (k === 1 ? "#3D75FF" : ALERT) : dark && !done ? "#444" : INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 42, color: done || !dark ? INK : WHITE, textDecoration: done ? "line-through" : undefined }}>
            {fmt(k * 10)}
          </div>
        );
      })}
      {fill && f >= W(86) && <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 90, width: 760, top: 1215, display: "flex", alignItems: "baseline", gap: 20 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: MUTED }}>1 MAHINA</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 84, color: sum >= 4960 ? LIME : WHITE, lineHeight: 1 }}>{fmt(sum)}</div>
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
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, color: INK }}>TAREEKH {n} / 31</div>
      <div style={{ marginTop: 12, height: 40, borderRadius: 20, background: WHITE, border: `4px solid ${INK}` }}><div style={{ width: `${(n / 31) * 100}%`, height: "100%", borderRadius: 16, background: f >= stop ? ALERT : INK }} /></div>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="TAREEKH CHALLENGE" />
      <StageBG from={-10} />
      <Slam at={-12} text="₹57,380" top={330} size={210} />
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 640, left: 60, right: 120, textAlign: "center", fontFamily: DISPLAY, fontSize: 64, color: PAPER, lineHeight: 1.05 }}>SIRF <span style={{ background: LIME, color: INK, padding: "0 12px", border: `4px solid ${INK}`, borderRadius: 10 }}>TAREEKH</span> DEKHO</div>
      <Cal at={W(3)} day="?" top={820} left={340} w={280} tilt={3} />
      <NoteRain at={F(0.4)} />
    </SceneBlock>

    <SceneBlock name="ex" from={S.ex[0]} to={S.ex[1]}>
      <Frame s="ex" surface="paper" ch={2} label="KAISE?" />
      <RoomBG from={S.ex[0] - 15} night={false} />
      <Headline surface="paper" size={110} top={330} align="center" lines={[[{ t: "TAREEKH", at: S.ex[0] + 2 }, { t: "× ₹10", at: W(9), accent: true }]]} />
      <Cal at={W(9)} day={5} top={540} left={100} w={300} tag="₹50" tilt={-4} />
      <Cal at={W(13)} day={20} top={540} left={500} w={300} tag="₹200" tagBg={ALERT} tilt={4} />
    </SceneBlock>

    <SceneBlock name="cliff" from={S.cliff[0]} to={S.cliff[1]}>
      <Frame s="cliff" surface="paper" ch={3} label="PAR..." />
      <RoomBG from={S.cliff[0] - 15} night={false} />
      <Headline surface="paper" size={110} top={340} align="center" lines={[[{ t: "EK TAREEKH", at: S.cliff[0] + 2 }, { t: "HARATI HAI", at: W(21), accent: true }]]} />
      <Cal at={S.cliff[0] + 4} day="?" top={600} left={560} w={260} red tilt={5} />
      <Person {...PRIYA} x={290} feet={1400} h={520} pose="shrug" mouth="o" worried at={S.cliff[0] - 15} />
      <Sticker at={W(24)} text="END TAK RUKNA ↓" top={1080} left={500} rotate={3} tone="ink" size={40} />
    </SceneBlock>

    <SceneBlock name="plan" from={S.plan[0]} to={S.plan[1]}>
      <Frame s="plan" surface="paper" ch={4} label="SHURUAAT" />
      <RoomBG from={S.plan[0] - 15} night={false} />
      <Headline surface="paper" size={104} top={340} align="center" lines={[[{ t: "ROZ", at: S.plan[0] + 2 }, { t: "+₹10", at: W(33), accent: true }]]} />
      <Cal at={W(31)} day={1} top={540} left={430} w={200} tag="₹10" tilt={-3} />
      <Cal at={W(34)} day={2} top={540} left={680} w={200} tag="₹20" tilt={3} />
      <Sticker at={W(37)} text="AASAAN!" top={960} left={560} rotate={-3} tone="lime" size={50} />
      <Person {...PRIYA} x={170} feet={1400} h={460} pose="cheer" mouth="grin" at={S.plan[0] - 15} />
    </SceneBlock>

    <SceneBlock name="d31" from={S.d31[0]} to={S.d31[1]}>
      <Frame s="d31" surface="paper" ch={5} label="PHIR AAYI..." />
      <ShopBG from={S.d31[0] - 15} />
      <Shake at={W(45)} strength={16}>
        <Cal at={W(40)} day={31} top={330} left={290} w={460} red tilt={-2} />
        <Slam at={W(45)} text="₹310" sub="EK DIN MEIN" top={900} size={190} bg={ALERT} c={WHITE} />
      </Shake>
    </SceneBlock>

    <SceneBlock name="salary" from={S.salary[0]} to={S.salary[1]}>
      <Frame s="salary" surface="paper" ch={6} label="SALARY?" />
      <ShopBG from={S.salary[0] - 15} />
      <Shake at={W(55)} strength={18}><Bill /></Shake>
      <Person {...PRIYA} x={790} feet={1400} h={440} pose="shrug" mouth="o" worried at={S.salary[0] - 15} flip bubble={{ text: "salary\nkab?!", at: W(51), side: "left", tone: "alert" }} />
    </SceneBlock>

    <SceneBlock name="quit" from={S.quit[0]} to={S.quit[1]}>
      <Frame s="quit" surface="paper" ch={7} label="PRIYA" />
      <RoomBG from={S.quit[0] - 15} night />
      <Meter at={S.quit[0]} to={31} stop={W(60)} />
      <Slam at={W(60)} text="QUIT." sub="31 TAREEKH PE" top={760} size={190} bg={ALERT} c={WHITE} />
      <Person {...PRIYA} x={760} feet={1400} h={400} pose="cross" mouth="sad" at={S.quit[0] - 15} flip />
    </SceneBlock>

    <SceneBlock name="ulta" from={S.ulta[0]} to={S.ulta[1]}>
      <Frame s="ulta" surface="paper" ch={8} label="ULTA CHALO?" />
      <Headline surface="paper" size={130} top={340} align="center" lines={[[{ t: "ULTA", at: W(63), accent: true }, { t: "CHALO?", at: W(64) }]]} />
      <Sticker at={W(65)} text="SALARY AAI 💸" top={540} left={110} rotate={-3} tone="lime" size={40} />
      <Cal at={W(68)} day={1} top={660} left={100} w={300} tag="₹310" tilt={-4} />
      <Cal at={W(72)} day={31} top={660} left={500} w={300} tag="₹10" tagBg={WHITE} tilt={4} />
    </SceneBlock>

    <SceneBlock name="chart" from={S.chart[0]} to={S.chart[1]}>
      <Frame s="chart" surface="ink" ch={9} label="ASLI JUGAAD" />
      <Headline surface="ink" size={96} top={320} align="left" lines={[[{ t: "JUGAAD:", at: S.chart[0] + 2 }, { t: "CHART", at: W(78), accent: true }]]} />
      <Chart at={W(79)} fill dark />
    </SceneBlock>

    <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
      <Frame s="ask" surface="paper" ch={10} label="TUMHARI BAARI" />
      <Headline surface="paper" size={104} top={330} align="left" lines={[[{ t: "TUM", at: W(92) }, { t: "KAUNSA?", at: W(93), accent: true }]]} />
      <Opt at={W(95)} k="A" l="SEEDHA" top={520} />
      <Opt at={W(97)} k="B" l="ULTA" top={700} />
      <Opt at={W(99)} k="C" l="CHART" top={880} win={W(100)} />
      <Sticker at={W(101)} text="COMMENT KARO ↓" top={1080} left={120} rotate={-3} tone="alert" size={46} />
      <Person {...PRIYA} x={790} feet={1400} h={420} pose="think" mouth="smile" at={S.ask[0] - 15} flip />
    </SceneBlock>

    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={11} label="SCREENSHOT LO" />
      <Headline surface="ink" size={86} top={320} align="left" lines={[[{ t: "TAREEKH", at: S.cta[0] + 1 }, { t: "CHART", at: S.cta[0] + 1, accent: true }]]} />
      <Chart at={S.cta[0]} />
      <Sticker at={W(106)} text="2027 = ₹57,380" top={1215} left={90} rotate={-2} tone="lime" size={42} />
      <Sticker at={W(113)} text="FOLLOW @the.paisa.plot" top={1225} left={500} rotate={2} tone="alert" size={26} />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={F(0.05)} name="impact" volume={0.45} />
    {Array.from({ length: 8 }, (_, i) => <Sfx key={"s" + i} at={F(0.3) + i * 10} name="tick" volume={0.25} />)}
    {[S.ex, S.cliff, S.plan, S.d31, S.salary, S.quit, S.ulta, S.chart, S.ask, S.cta].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    {[9, 13, 31, 34, 47, 52, 54, 68, 72].map((i) => <Sfx key={"p" + i} at={W(i)} name="pop" volume={0.35} />)}
    <Sfx at={W(21)} name="glitch" volume={0.35} />
    <Sfx at={W(37)} name="ding" volume={0.45} />
    <Sfx at={W(40)} name="heartbeat" volume={0.4} />
    <Sfx at={W(45)} name="boom" volume={0.55} />
    <Sfx at={W(55)} name="impact" volume={0.5} />
    <Sfx at={W(60)} name="impact" volume={0.5} />
    <Sfx at={W(63)} name="rewind" volume={0.4} />
    {Array.from({ length: 10 }, (_, i) => <Sfx key={"t" + i} at={W(86) + i * 5} name="tick" volume={0.25} />)}
    <Sfx at={W(100)} name="pop" volume={0.4} />
    <Sfx at={W(113)} name="click" volume={0.4} />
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
