// Reel "pp-2026-report" (Paisa Plot): ₹1 lakh in 5 places through 2026, a school report card.
// Data: Yahoo Finance daily closes (^NSEI, GOLDBEES.NS, SILVERBEES.NS, BTC-INR), 31 Dec 2025 -> 24 Dec 2026;
// FD = SBI 1-year card rate 6.50% (w.e.f. 15.12.2026). Raw JSON in projects/pp-2026-report/.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { ALERT, Chip, DISPLAY, Headline, INK, LIME, MONO, MUTED, PAPER, PlotFrame, Sticker, type Surface } from "../../paisaplot/Plot";
import { Person, StageBG } from "../../paisaplot/People";
import words from "../../../public/reels/pp-2026-report/captions.words.json";

export const AUDIO = "reels/pp-2026-report/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.4) * 30);
export const durationInFrames = END;
const F = (s: number) => Math.round(s * 30);
const T = (i: number) => F(words[i].start);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const WHITE = "#FFFFFF";
const GREEN = "#1FA45B";
const KEYS = /^(₹1|lakh|5|jagah|boring|jeet|gayi|january|hero|bitcoin|₹56,700|silver|₹65,500|gold|neeche|nifty|₹93,500|₹96,700|fd|₹1,06,500|haste|₹1.63|zero|ek|jagah|chart|screenshot|comment|a|b|c|d|dost|follow)[.,!?:]*$/i;

const S = {
  hook: [0, T(15)], loop: [T(15), T(25)], card: [T(25), T(55)], twist: [T(55), T(73)], lesson: [T(73), T(89)],
  chart: [T(89), T(94)], ask: [T(94), T(108)], cta: [T(108), END],
} as const;
const CH = 8;
const ROHAN = { shirt: "#FFFFFF", suit: "#1F2A44", tie: "#C8102E", pants: "#1F2A44", skin: "#C68A5E", hair: "short" as const, glasses: true };
const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string }> = ({ s, surface, ch, label }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} />
);

type Row = { rank: number; name: string; badge: string; bc: string; val: number; pct: string; grade: string; at: number; land: number };
const ROWS: Row[] = [
  { rank: 5, name: "BITCOIN", badge: "₿", bc: "#F7931A", val: 56700, pct: "−43%", grade: "F", at: T(25), land: T(32) },
  { rank: 4, name: "SILVER", badge: "Ag", bc: "#A9B4C2", val: 65500, pct: "−35%", grade: "F", at: T(33), land: T(35) },
  { rank: 3, name: "GOLD", badge: "Au", bc: "#E2B33C", val: 93500, pct: "−6.5%", grade: "D", at: T(36), land: T(38) },
  { rank: 2, name: "NIFTY 50", badge: "N", bc: "#3A6FD8", val: 96700, pct: "−3.3%", grade: "C", at: T(43), land: T(45) },
  { rank: 1, name: "FD", badge: "FD", bc: GREEN, val: 106500, pct: "+6.5%", grade: "A+", at: T(46), land: T(50) },
];
const rowTop = (rank: number) => 520 + (rank - 1) * 148;

const Badge: React.FC<{ t: string; c: string; size?: number }> = ({ t, c, size = 92 }) => (
  <div style={{ width: size, height: size, borderRadius: size, background: c, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: size * 0.42, color: INK, flexShrink: 0 }}>{t}</div>
);

const ReportRow: React.FC<{ r: Row }> = ({ r }) => {
  const f = useCurrentFrame();
  if (f < r.at) return null;
  const v = interpolate(f, [r.at + 4, r.land], [100000, r.val], { ...clamp, easing: Easing.out(Easing.cubic) });
  const up = r.val >= 100000;
  const done = f >= r.land;
  const st = interpolate(f, [r.land, r.land + 7], [2.2, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const win = r.rank === 1 && done;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 80, width: 860, top: rowTop(r.rank), height: 128, borderRadius: 18, background: win ? LIME : WHITE, border: `5px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, display: "flex", alignItems: "center", gap: 18, padding: "0 20px", transform: `translateX(${interpolate(f, [r.at, r.at + 8], [-900, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)` }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 56, color: MUTED, width: 64 }}>#{r.rank}</div>
      <Badge t={r.badge} c={r.bc} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 52, color: INK, lineHeight: 1 }}>{r.name}</div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: done ? (up ? GREEN : ALERT) : MUTED }}>{done ? (up ? "▲ " : "▼ ") + r.pct : "..."}</div>
      </div>
      <div style={{ fontFamily: DISPLAY, fontSize: 60, color: done ? (up ? GREEN : ALERT) : INK, width: 236, textAlign: "right" }}>{fmt(v)}</div>
      <div style={{ width: 124, textAlign: "center" }}>
        {done && <span style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: r.grade.length > 1 ? 62 : 76, color: up ? GREEN : ALERT, border: `6px solid ${up ? GREEN : ALERT}`, borderRadius: 60, width: 104, height: 104, lineHeight: "92px", transform: `scale(${st}) rotate(-12deg)`, background: "rgba(255,255,255,0.6)" }}>{r.grade}</span>}
      </div>
    </div>
  );
};

/** Hook: ₹1 lakh splits into 5 badges, the counter shows ₹1,00,000. */
const Split: React.FC = () => {
  const f = useCurrentFrame();
  const at = T(6);
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 140, width: 800, top: 660, textAlign: "center", transform: `scale(${pop(f, T(4))})` }}>
        <span style={{ display: "inline-block", background: LIME, color: INK, fontFamily: DISPLAY, fontSize: 150, padding: "0 30px", border: `6px solid ${INK}`, borderRadius: 18, boxShadow: `12px 12px 0 ${INK}` }}>₹1,00,000</span>
      </div>
      {ROWS.slice().reverse().map((r, i) => {
        const a = at + i * 3;
        if (f < a) return null;
        return <div key={r.name} data-el="card" data-kind="content" style={{ position: "absolute", left: 105 + i * 166, top: 910, transform: `scale(${pop(f, a)}) translateY(${interpolate(f, [a, a + 8], [-120, 0], clamp)}px)` }}><Badge t={r.badge} c={r.bc} size={130} /></div>;
      })}
    </>
  );
};

const PTS: [number, number][] = [[1, 99777], [6, 107529], [9, 106935], [14, 121993], [19, 131342], [22, 128241], [28, 154124], [29, 163352], [33, 102093], [36, 109743], [41, 113178], [44, 107961], [49, 103881], [54, 116126], [57, 114218], [63, 118633], [68, 114654], [71, 117672], [76, 111818], [79, 102075], [84, 102780], [91, 104354], [97, 102135], [100, 105157], [106, 110463], [111, 110203], [114, 105784], [119, 104071], [125, 106248], [128, 111484], [133, 125062], [138, 117514], [141, 116961], [146, 116646], [152, 115833], [155, 114450], [160, 107645], [163, 106652], [168, 108931], [173, 104507], [176, 95887], [182, 98101], [187, 102288], [190, 98849], [195, 96556], [198, 95121], [203, 98905], [208, 98877], [211, 95915], [216, 96249], [219, 102340], [224, 104795], [229, 103797], [232, 104642], [237, 106299], [240, 106958], [245, 100009], [250, 102103], [253, 103760], [259, 101406], [264, 103147], [267, 100241], [272, 97085], [278, 98338], [281, 95562], [286, 96375], [289, 92810], [295, 88159], [300, 84218], [303, 80462], [308, 81855], [313, 81846], [317, 78336], [322, 72297], [327, 67948], [331, 68463], [336, 67140], [341, 69846], [344, 68783], [349, 65269], [358, 65515]];
/** Silver: Jan spike to ₹1.63 L, then the fall to ₹65.5 K. Real daily closes. */
const SilverChart: React.FC<{ at: number; peakAt: number; nowAt: number }> = ({ at, peakAt, nowAt }) => {
  const f = useCurrentFrame();
  const X0 = 100, W = 800, Y0 = 560, H = 560, lo = 50000, hi = 175000;
  const x = (d: number) => X0 + (d / 365) * W, y = (v: number) => Y0 + H - ((v - lo) / (hi - lo)) * H;
  const prog = interpolate(f, [at, nowAt], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const n = Math.max(2, Math.round(PTS.length * prog));
  const path = PTS.slice(0, n).map((p, i) => (i ? "L" : "M") + x(p[0]).toFixed(1) + " " + y(p[1]).toFixed(1)).join(" ");
  const pk = PTS.reduce((a, b) => (b[1] > a[1] ? b : a));
  const last = PTS[PTS.length - 1];
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 80, top: 530, width: 860, height: 640 }}>
      <svg width={860} height={640} viewBox="80 520 860 640" style={{ position: "absolute", left: 0, top: 0, overflow: "hidden" }}>
        <rect x={X0 - 20} y={Y0 - 30} width={W + 40} height={H + 80} rx={18} fill={WHITE} stroke={INK} strokeWidth={5} />
        <line x1={X0} x2={X0 + W} y1={y(100000)} y2={y(100000)} stroke={MUTED} strokeWidth={3} strokeDasharray="12 10" />
        <text x={X0 + W - 4} y={y(100000) - 12} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={26} fill={MUTED}>₹1 LAKH</text>
        <path d={path} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {f >= peakAt && <g transform={`translate(${x(pk[0])} ${y(pk[1])}) scale(${pop(f, peakAt)})`}><circle r={16} fill={LIME} stroke={INK} strokeWidth={5} /><text x={20} y={-24} fontFamily={DISPLAY} fontSize={50} fill={GREEN}>29 JAN: ₹1.63 L 👑</text></g>}
        {f >= nowAt && <g transform={`translate(${x(last[0])} ${y(last[1])}) scale(${pop(f, nowAt)})`}><circle r={16} fill={ALERT} stroke={INK} strokeWidth={5} /><text x={-24} y={70} textAnchor="end" fontFamily={DISPLAY} fontSize={50} fill={ALERT}>AAJ: ₹65.5 K</text></g>}
        <text x={X0} y={Y0 + H + 40} fontFamily={MONO} fontWeight={800} fontSize={24} fill={MUTED}>JAN 2026</text>
        <text x={X0 + W} y={Y0 + H + 40} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={24} fill={MUTED}>24 DEC</text>
      </svg>
    </div>
  );
};

/** Final clean chart (screenshot frame). */
const Bars: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const order = ROWS.slice().sort((a, b) => a.rank - b.rank);
  return (
    <>
      {order.map((r, i) => {
        const a = at + i * 3, k = interpolate(f, [a, a + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const up = r.val >= 100000, w = (r.val / 110000) * 470 * k;
        return (
          <div key={r.name} data-el="card" data-kind="content" style={{ position: "absolute", left: 80, top: 500 + i * 128, width: 860, height: 110, display: "flex", alignItems: "center", gap: 16, opacity: k }}>
            <Badge t={r.badge} c={r.bc} size={84} />
            <div style={{ width: 150, fontFamily: DISPLAY, fontSize: 40, color: PAPER }}>{r.name}</div>
            <div style={{ width: w, height: 64, background: up ? LIME : ALERT, border: `4px solid ${PAPER}`, borderRadius: 10 }} />
            <div style={{ fontFamily: DISPLAY, fontSize: 44, color: up ? LIME : "#FF8A73" }}>{fmt(r.val)}</div>
          </div>
        );
      })}
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 80, top: 1350, width: 860, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED, textAlign: "center" }}>₹1 lakh · 31 Dec 2025 → 24 Dec 2026 · data: Yahoo Finance, SBI (FD 6.50%, aaj ka rate) · advice nahi</div>
    </>
  );
};

const Opt: React.FC<{ at: number; k: string; l: string; top: number; left: number }> = ({ at, k, l, top, left }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, width: 400, top, height: 150, borderRadius: 20, background: WHITE, border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, display: "flex", alignItems: "center", gap: 24, padding: "0 28px", transform: `scale(${pop(f, at)})` }}>
      <span style={{ fontFamily: DISPLAY, fontSize: 100, color: ALERT }}>{k}</span><span style={{ fontFamily: DISPLAY, fontSize: 70, color: INK }}>{l}</span>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="paper" ch={1} label="2026 REPORT CARD" />
      <Headline surface="paper" size={110} top={380} align="left" lines={[[{ t: "₹1 LAKH", at: -10 }, { t: "5 JAGAH", at: -10, accent: true }], [{ t: "1 SAAL.", at: -10 }]]} />
      <Split />
      <Sticker at={T(10)} text="SABSE BORING JEETA? 😳" top={1120} left={90} rotate={-3} tone="alert" size={50} />
      <Person {...ROHAN} x={870} feet={1410} h={300} pose="shrug" mouth="o" at={0} />
    </SceneBlock>

    <SceneBlock name="loop" from={S.loop[0]} to={S.loop[1]}>
      <Frame s="loop" surface="ink" ch={2} label="END TAK RUKO" />
      <Headline surface="ink" size={120} top={330} align="left" lines={[[{ t: "JANUARY KA", at: S.loop[0] + 1 }], [{ t: "HERO?", at: T(22), accent: true }]]} />
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 340, top: 680, width: 400, height: 440, borderRadius: 26, background: "#1E1E1E", border: `6px dashed ${LIME}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 110 }}>👑</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 220, color: LIME, lineHeight: 1 }}>?</div>
      </div>
    </SceneBlock>

    <SceneBlock name="card" from={S.card[0]} to={S.card[1]}>
      <Frame s="card" surface="paper" ch={3} label="RESULT" />
      <Headline surface="paper" size={96} top={380} align="left" lines={[[{ t: "2026 KA", at: S.card[0] + 1 }, { t: "RESULT", at: S.card[0] + 1, accent: true }]]} />
      {ROWS.map((r) => <ReportRow key={r.name} r={r} />)}
      <Sticker at={T(51)} text="JISPE SAB HASTE THE 😂" top={1290} left={150} rotate={-3} tone="lime" size={48} />
    </SceneBlock>

    <SceneBlock name="twist" from={S.twist[0]} to={S.twist[1]}>
      <Frame s="twist" surface="paper" ch={4} label="JANUARY KA HERO" />
      <Headline surface="paper" size={104} top={380} align="left" lines={[[{ t: "SILVER", at: S.twist[0] + 1, accent: true }, { t: "KI KAHANI", at: S.twist[0] + 1 }]]} />
      <SilverChart at={S.twist[0] + 4} peakAt={T(63)} nowAt={T(66)} />
      <Sticker at={T(69)} text="MAHINE KA HERO..." top={1220} left={90} rotate={-3} tone="lime" size={46} />
      <Sticker at={T(72)} text="SAAL KA ZERO 💀" top={1300} left={480} rotate={3} tone="alert" size={50} />
    </SceneBlock>

    <SceneBlock name="lesson" from={S.lesson[0]} to={S.lesson[1]}>
      <Frame s="lesson" surface="paper" ch={5} label="SABAK" />
      <StageBG from={S.lesson[0]} />
      <Headline surface="paper" size={100} top={380} align="left" lines={[[{ t: "TEZ UPAR", at: T(73) }, { t: "=", at: T(78) }], [{ t: "TEZ NEECHE", at: T(80), accent: true }]]} />
      <Sticker at={T(83)} text="❌ SAARA PAISA EK JAGAH" top={690} left={100} rotate={-2} tone="alert" size={50} />
      <Sticker at={T(87)} text="✅ THODA THODA, ALAG JAGAH" top={810} left={100} rotate={2} tone="lime" size={50} />
      <Person {...ROHAN} x={540} feet={1410} h={420} pose="point" mouth="smile" at={S.lesson[0]} />
    </SceneBlock>

    <SceneBlock name="chart" from={S.chart[0]} to={S.chart[1]}>
      <Frame s="chart" surface="ink" ch={6} label="SCREENSHOT LO 📸" />
      <Headline surface="ink" size={92} top={380} align="left" lines={[[{ t: "₹1 LAKH,", at: S.chart[0] + 1 }, { t: "2026 MEIN", at: S.chart[0] + 1, accent: true }]]} />
      <Bars at={S.chart[0]} />
    </SceneBlock>

    <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
      <Frame s="ask" surface="paper" ch={7} label="TUMHARI BAARI" />
      <Headline surface="paper" size={100} top={380} align="left" lines={[[{ t: "TUMHARA PAISA", at: T(94) }], [{ t: "KAHAN THA?", at: T(96), accent: true }]]} />
      <Opt at={T(98)} k="A" l="FD" top={650} left={90} />
      <Opt at={T(100)} k="B" l="GOLD" top={650} left={540} />
      <Opt at={T(102)} k="C" l="SHARE" top={850} left={90} />
      <Opt at={T(104)} k="D" l="CRYPTO" top={850} left={540} />
      <Sticker at={T(106)} text="COMMENT KARO ↓" top={1080} left={300} rotate={-3} tone="alert" size={50} />
    </SceneBlock>

    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={8} label="SCREENSHOT LO 📸" />
      <Headline surface="ink" size={92} top={380} align="left" lines={[[{ t: "₹1 LAKH,", at: -10 }, { t: "2026 MEIN", at: -10, accent: true }]]} />
      <Bars at={S.cta[0] - 40} />
      <Sticker at={T(108)} text="📤 FD PE HASNE WALE DOST KO BHEJO" top={1165} left={90} rotate={-2} tone="lime" size={38} />
      <Sticker at={T(116)} text="🔔 FOLLOW @the.paisa.plot · 7 PM" top={1262} left={170} rotate={2} tone="alert" size={32} />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={1} name="impact" volume={0.45} />
    <Sfx at={T(4)} name="pop" volume={0.4} />
    {[0, 1, 2, 3, 4].map((i) => <Sfx key={"b" + i} at={T(6) + i * 3} name="pop" volume={0.3} />)}
    <Sfx at={T(10)} name="glitch" volume={0.35} />
    {[S.loop, S.card, S.twist, S.lesson, S.chart, S.ask].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    <Sfx at={T(22)} name="riser" volume={0.35} />
    {ROWS.map((r) => <Sfx key={"r" + r.rank} at={r.at} name="whoosh" volume={0.35} />)}
    {ROWS.map((r) => <Sfx key={"g" + r.rank} at={r.land} name={r.rank === 1 ? "ding" : "impact"} volume={r.rank === 1 ? 0.55 : 0.4} />)}
    <Sfx at={T(51)} name="pop" volume={0.35} />
    <Sfx at={T(63)} name="ding" volume={0.45} />
    <Sfx at={T(66)} name="boom" volume={0.5} />
    <Sfx at={T(72)} name="glitch" volume={0.35} />
    {[98, 100, 102, 104].map((i) => <Sfx key={"o" + i} at={T(i)} name="pop" volume={0.35} />)}
    <Sfx at={T(116)} name="click" volume={0.4} />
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
