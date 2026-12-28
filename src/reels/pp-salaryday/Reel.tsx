// Reel "pp-salaryday" (Paisa Plot): Salary day rule, script by the user (28 Dec 2026).
// Page template (same as the hits 52 hafte / 12 mahine): Priya character, real ₹100 notes, lime stickers, chapter header.
// The 3 transfers appear one by one, only when the voice names them.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx, Shake } from "../../motion";
import { ALERT, Chip, DISPLAY, Headline, INK, LIME, MONO, MUTED, PAPER, PlotFrame, Sticker, type Surface } from "../../paisaplot/Plot";
import { Person, RoomBG, ShopBG, StageBG, StreetBG } from "../../paisaplot/People";
import words from "../../../public/reels/pp-salaryday/captions.words.json";

export const AUDIO = "reels/pp-salaryday/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.0) * 30);
export const durationInFrames = END;
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const rnd = (s: number) => { const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const WHITE = "#FFFFFF";
const KEYS = /^(salary|10|gayab|order|3|transfer|rent|emi|fixed|20|percent|₹50,000|₹10,000|bachat|₹1,20,000|bijli|phone|recharge|bill|jhatka|tumhara|guilt|rule|pehle|phir|kharcha|ulta|comment|kitne|dost|bhejo)[.,!?:]*$/i;

const S = {
  hook: [0, W(15)], three: [W(15), W(26)], t1: [W(26), W(38)], t2: [W(38), W(59)], year: [W(59), W(68)],
  t3: [W(68), W(84)], free: [W(84), W(96)], rule: [W(96), W(110)], cta: [W(110), END],
} as const;
const CH = 9;
const PRIYA = { shirt: "#E8564A", pants: "#2C3E66", hair: "long" as const };
const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string }> = ({ s, surface, ch, label }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} />
);

/** Big slam card. */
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
const noteStyle = (x: number, y: number, i: number, w: number): React.CSSProperties => ({
  position: "absolute", left: x + (rnd(i + x) - 0.5) * 16, top: y, width: w, transform: `perspective(900px) rotateX(60deg) rotate(${(rnd(i * 3 + x) - 0.5) * 7}deg)`, filter: "drop-shadow(0 5px 2px rgba(0,0,0,0.4))",
});
/** Notes drop in one by one from `at`. */
const Stack: React.FC<{ n: number; x: number; base: number; at: number; step?: number; w?: number; gap?: number; label?: string; lc?: string }> = ({ n, x, base, at, step = 1, w = 300, gap = 13, label, lc = INK }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const shown = Math.min(n, Math.floor((f - at) / step) + 1);
  return (
    <div>
      {Array.from({ length: shown }, (_, i) => {
        const land = at + i * step, k = interpolate(f, [land, land + 5], [1, 0], { ...clamp, easing: Easing.in(Easing.quad) });
        return <Img key={i} src={NOTE} style={noteStyle(x, base - i * gap - k * 160, i, w)} />;
      })}
      {label && <div style={{ position: "absolute", left: x - 30, width: w + 60, top: base + 70, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 28, color: lc }}>{label}</div>}
    </div>
  );
};
/** A full stack that empties between a and b: notes fly up and away. */
const Drain: React.FC<{ n: number; x: number; base: number; a: number; b: number; w?: number; gap?: number }> = ({ n, x, base, a, b, w = 300, gap = 13 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const j = n - 1 - i; // top note leaves first
        const t0 = a + (j / n) * (b - a);
        const k = interpolate(f, [t0, t0 + 10], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
        if (k >= 1) return null;
        const st = noteStyle(x + k * (rnd(i) - 0.3) * 700, base - i * gap - k * 900, i, w);
        return <Img key={i} src={NOTE} style={{ ...st, opacity: 1 - k * 0.6 }} />;
      })}
    </>
  );
};
const NoteRain: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <>
      {Array.from({ length: 20 }, (_, i) => {
        const t0 = at + Math.floor(rnd(i) * 24), y = (f - t0) * (22 + rnd(i + 4) * 14) - 250;
        if (f < t0 || y > 2000) return null;
        return <Img key={i} src={NOTE} style={{ position: "absolute", left: rnd(i + 7) * 900 - 60, top: y, width: 220, transform: `rotate(${(f - t0) * (rnd(i + 2) - 0.5) * 9}deg) rotateX(${(f - t0) * 8}deg)`, opacity: 0.95 }} />;
      })}
    </>
  );
};

// ---------- bills card ----------
const BillRow: React.FC<{ at: number; l: string; em: string; paid: number }> = ({ at, l, em, paid }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: MONO, fontWeight: 800, fontSize: 40, color: INK, padding: "10px 0", borderBottom: "2px dashed #CFCBC2", opacity: interpolate(f, [at, at + 4], [0, 1], clamp) }}>
      <span><Img src={staticFile(`emoji/${em}.png`)} style={{ width: 48, height: 48, verticalAlign: "middle", marginRight: 12 }} />{l}</span>
      {f >= paid && <span style={{ background: LIME, border: `3px solid ${INK}`, borderRadius: 8, padding: "0 10px", fontSize: 26, transform: `rotate(-6deg) scale(${pop(f, paid)})` }}>PAID</span>}
    </div>
  );
};
const Bills: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.t3[0];
  const slide = interpolate(f, [a, a + 12], [-700, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top: 520, width: 560, transform: `translateY(${slide}px) rotate(-2deg)`, background: "#FBFAF6", padding: "30px 36px 34px", border: `4px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 6 }}>
      <div style={{ textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK }}>SALARY WALE DIN</div>
      <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 22, color: MUTED, marginBottom: 10 }}>SAARE BILL · EK SAATH</div>
      <BillRow at={W(70)} l="BIJLI" em="zap" paid={W(75)} />
      <BillRow at={W(71)} l="PHONE" em="mobile-phone" paid={W(75) + 4} />
      <BillRow at={W(72)} l="RECHARGE" em="battery" paid={W(75) + 8} />
    </div>
  );
};

/** Numbered card (rule and A/B/C). */
const Row: React.FC<{ at: number; n: string; l: string; top: number; size?: number; bg?: string; c?: string; w?: number; left?: number }> = ({ at, n, l, top, size = 70, bg = WHITE, c = INK, w = 600, left = 90 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, width: w, top, borderRadius: 20, background: bg, border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, display: "flex", alignItems: "center", gap: 26, padding: "14px 28px", transform: `scale(${pop(f, at)})` }}>
      <span style={{ fontFamily: DISPLAY, fontSize: size * 1.25, color: c, lineHeight: 1 }}>{n}</span><span style={{ fontFamily: DISPLAY, fontSize: size, color: c, lineHeight: 1 }}>{l}</span>
    </div>
  );
};

const RuleRows: React.FC = () => {
  const f = useCurrentFrame();
  const flip = f >= W(103);
  const k = interpolate(f, [W(103), W(103) + 10], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <>
      <Shake at={W(106)} strength={14}>
        <div style={{ position: "absolute", inset: 0 }}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${k * 190}px)` }}><Row at={W(99)} n="1" l="PEHLE TRANSFER" top={520} size={66} w={640} bg={flip ? ALERT : LIME} c={flip ? WHITE : INK} /></div>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${-k * 190}px)` }}><Row at={W(101)} n="2" l="PHIR KHARCHA" top={710} size={66} w={640} bg={flip ? ALERT : WHITE} c={flip ? WHITE : INK} /></div>
        </div>
      </Shake>
      {flip && <Sticker at={W(103)} text="ULTA KIYA?" top={920} left={110} rotate={-3} tone="ink" size={44} />}
      <Slam at={W(106)} text="SALARY GAYAB!" top={1030} left={60} width={640} size={96} bg={ALERT} c={WHITE} />
    </>
  );
};

const Visuals: React.FC = () => (
  <>
    {/* 1 hook: salary gayab */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="SALARY DAY RULE" />
      <StageBG from={-10} />
      <Headline surface="ink" size={108} top={330} align="center" lines={[[{ t: "SALARY GAYAB", at: -12, accent: true }], [{ t: "KYUN HO JAATI HAI?", at: -12 }]]} />
      <Drain n={20} x={520} base={1300} a={W(3)} b={W(6) + 2} />
      <Slam at={W(6)} text="10 DIN MEIN ₹0" top={700} size={110} bg={ALERT} c={WHITE} />
      <Sticker at={W(7)} text="GALTI KHARCHE KI NAHI..." top={900} left={420} rotate={3} tone="ink" size={36} />
      <Slam at={W(12)} text="ORDER KI!" top={1010} left={380} width={520} size={110} />
      <Person {...PRIYA} x={270} feet={1400} h={520} pose="shrug" mouth="o" worried at={-12} />
    </SceneBlock>

    {/* 2 sirf 3 transfer (nothing named yet) */}
    <SceneBlock name="three" from={S.three[0]} to={S.three[1]}>
      <Frame s="three" surface="paper" ch={2} label="SALARY WALE DIN" />
      <RoomBG from={S.three[0] - 15} night={false} />
      <Headline surface="paper" size={130} top={340} align="center" lines={[[{ t: "SALARY WALE DIN", at: S.three[0] + 1 }], [{ t: "SIRF", at: W(18) }, { t: "3 TRANSFER", at: W(19), accent: true }]]} />
      <Sticker at={W(23)} text="KHARCHA BAAD MEIN" top={760} left={450} rotate={-3} tone="alert" size={44} />
      <Stack n={16} x={560} base={1260} at={S.three[0]} step={1} w={280} label="SALARY ₹50,000" />
      <Person {...PRIYA} x={270} feet={1400} h={500} pose="point" mouth="smile" at={S.three[0] - 15} />
    </SceneBlock>

    {/* 3 transfer 1: rent + EMI */}
    <SceneBlock name="t1" from={S.t1[0]} to={S.t1[1]}>
      <Frame s="t1" surface="paper" ch={3} label="PEHLA TRANSFER" />
      <RoomBG from={S.t1[0] - 15} night={false} />
      <Headline surface="paper" size={110} top={330} align="left" lines={[[{ t: "TRANSFER", at: S.t1[0] + 2 }, { t: "#1", at: S.t1[0] + 2, accent: true }]]} />
      <Slam at={W(28)} text="RENT + EMI" top={520} size={130} />
      <Sticker at={W(31)} text="FIXED. ISSE BHAAGNA NAHI" top={760} left={330} rotate={2} tone="ink" size={38} />
      <Stack n={7} x={560} base={1260} at={W(28)} step={2} w={260} label="RENT + EMI" />
      <Person {...PRIYA} x={250} feet={1400} h={480} pose="hold" mouth="flat" at={S.t1[0] - 15} />
    </SceneBlock>

    {/* 4 transfer 2: 20% bachat */}
    <SceneBlock name="t2" from={S.t2[0]} to={S.t2[1]}>
      <Frame s="t2" surface="paper" ch={4} label="DUSRA TRANSFER" />
      <StreetBG from={S.t2[0] - 15} />
      <Headline surface="paper" size={110} top={330} align="left" lines={[[{ t: "TRANSFER", at: S.t2[0] + 2 }, { t: "#2", at: S.t2[0] + 2, accent: true }]]} />
      <Slam at={W(42)} text="20% BACHAT" top={500} size={130} />
      <Sticker at={W(47)} text="₹50,000 SALARY" top={720} left={110} rotate={-3} tone="ink" size={40} />
      <Sticker at={W(51)} text="= ₹10,000 ALAG" top={720} left={500} rotate={3} tone="lime" size={44} />
      <Sticker at={W(56)} text="YE CHHUNA NAHI!" top={860} left={420} rotate={-2} tone="alert" size={44} />
      <Stack n={4} x={600} base={1260} at={W(51)} step={3} w={240} label="BACHAT ACCOUNT" />
      <Person {...PRIYA} x={290} feet={1400} h={460} pose="hold" mouth="smile" at={S.t2[0] - 15} />
    </SceneBlock>

    {/* 5 a year of it */}
    <SceneBlock name="year" from={S.year[0]} to={S.year[1]}>
      <Frame s="year" surface="ink" ch={5} label="SAAL BHAR MEIN" />
      <StageBG from={S.year[0] - 15} />
      <Headline surface="ink" size={90} top={330} align="center" lines={[[{ t: "SAAL BHAR MEIN", at: S.year[0] + 1 }]]} />
      <Slam at={W(62)} text="₹1,20,000" sub="12 × ₹10,000" top={470} size={160} />
      <Sticker at={W(66)} text="BINA SOCHE" top={800} left={500} rotate={3} tone="lime" size={46} />
      <Stack n={30} x={560} base={1290} at={S.year[0]} step={1} w={280} />
      <Person {...PRIYA} x={290} feet={1400} h={520} pose="cheer" mouth="grin" at={S.year[0] - 15} />
    </SceneBlock>

    {/* 6 transfer 3: bills */}
    <SceneBlock name="t3" from={S.t3[0]} to={S.t3[1]}>
      <Frame s="t3" surface="paper" ch={6} label="TEESRA TRANSFER" />
      <ShopBG from={S.t3[0] - 15} />
      <Headline surface="paper" size={110} top={330} align="left" lines={[[{ t: "TRANSFER", at: S.t3[0] + 2 }, { t: "#3", at: S.t3[0] + 2, accent: true }]]} />
      <Bills />
      <Sticker at={W(81)} text="BEECH MAHINE JHATKA NAHI" top={1010} left={100} rotate={-2} tone="ink" size={36} />
      <Person {...PRIYA} x={800} feet={1400} h={440} pose="point" mouth="smile" at={S.t3[0] - 15} flip />
    </SceneBlock>

    {/* 7 what's left is yours */}
    <SceneBlock name="free" from={S.free[0]} to={S.free[1]}>
      <Frame s="free" surface="paper" ch={7} label="JO BACHA" />
      <StreetBG from={S.free[0] - 15} />
      <Headline surface="paper" size={130} top={340} align="center" lines={[[{ t: "JO BACHA...", at: S.free[0] + 1 }], [{ t: "WOH", at: W(88) }, { t: "TUMHARA", at: W(89), accent: true }]]} />
      <NoteRain at={W(91)} />
      <Sticker at={W(91)} text="BINA GUILT KHARCH KARO" top={720} left={300} rotate={-3} tone="lime" size={42} />
      <Person {...PRIYA} x={460} feet={1400} h={520} pose="cheer" mouth="grin" at={S.free[0] - 15} bubble={{ text: "party!", at: W(92), side: "right", tone: "lime" }} />
    </SceneBlock>

    {/* 8 the rule, then flipped */}
    <SceneBlock name="rule" from={S.rule[0]} to={S.rule[1]}>
      <Frame s="rule" surface="paper" ch={8} label="RULE YAAD RAKHO" />
      <Headline surface="paper" size={120} top={330} align="left" lines={[[{ t: "RULE:", at: S.rule[0] + 2, accent: true }]]} />
      <RuleRows />
      <Person {...PRIYA} x={800} feet={1400} h={420} pose="think" mouth="smile" at={S.rule[0] - 15} flip />
    </SceneBlock>

    {/* 9 comment + share */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={9} label="TUMHARI BAARI" />
      <Headline surface="ink" size={100} top={330} align="left" lines={[[{ t: "TUMHARI SALARY", at: S.cta[0] + 2 }], [{ t: "KITNE DIN?", at: W(115), accent: true }]]} />
      <Row at={W(116)} n="A" l="10 DIN" top={620} size={64} w={420} />
      <Row at={W(117)} n="B" l="20 DIN" top={780} size={64} w={420} />
      <Row at={W(118)} n="C" l="POORA MAHINA" top={940} size={64} w={600} />
      <Sticker at={W(110)} text="COMMENT KARO ↓" top={560} left={560} rotate={3} tone="alert" size={38} />
      <Sticker at={W(121)} text="DOST KO BHEJO" top={1110} left={120} rotate={-2} tone="lime" size={46} />
      <Person {...PRIYA} x={820} feet={1400} h={420} pose="point" mouth="grin" at={S.cta[0] - 15} flip />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={F(0.05)} name="impact" volume={0.45} />
    {Array.from({ length: 6 }, (_, i) => <Sfx key={"d" + i} at={W(3) + i * 4} name="whoosh" volume={0.15} />)}
    <Sfx at={W(6)} name="glitch" volume={0.4} />
    <Sfx at={W(12)} name="impact" volume={0.5} />
    {[S.three, S.t1, S.t2, S.year, S.t3, S.free, S.rule, S.cta].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    <Sfx at={W(19)} name="boom" volume={0.4} />
    {[23, 28, 31, 42, 47, 51, 56, 66, 70, 71, 72, 81, 91, 99, 101, 116, 117, 118, 121].map((i) => <Sfx key={"p" + i} at={W(i)} name="pop" volume={0.35} />)}
    <Sfx at={W(62)} name="ding" volume={0.5} />
    {[0, 4, 8].map((d) => <Sfx key={"pd" + d} at={W(75) + d} name="click" volume={0.35} />)}
    <Sfx at={W(103)} name="rewind" volume={0.4} />
    <Sfx at={W(106)} name="boom" volume={0.5} />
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
