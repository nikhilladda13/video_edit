// Reel "pp-network": 6 log jo tumhare phone mein hone chahiye. Line-icon look (lime + ink on light grey),
// idea and flow from zorvainx DgKviz4SnJh; our own words, order and drawings. CTA: comment NETWORK for our guide.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx } from "../../motion";
import { DISPLAY, INK, LIME, MONO, UI } from "../../paisaplot/Plot";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-network/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-network/vo.wav";
const w = (i: number, s: number) => t.at(i, s * 30);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 0.8) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BG = "#EDEFEA", RED = "#E0352B";
const ease = Easing.out(Easing.back(1.7));
const pop = (f: number, at: number) => interpolate(f, [at - 3, at + 7], [0, 1], { ...clamp, easing: ease });
const grow = (f: number, at: number, d = 14) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

const S = {
  intro: [0, w(3, 1.62)], net: [w(3, 1.62), w(28, 10.52)],
  n1: [w(28, 10.52), w(47, 18.44)], n2: [w(47, 18.44), w(59, 23.76)], n3: [w(59, 23.76), w(69, 28.63)],
  n4: [w(69, 28.63), w(84, 34.06)], n5: [w(84, 34.06), w(104, 40.16)], n6: [w(104, 40.16), w(124, 47.07)],
  count: [w(124, 47.07), w(135, 49.74)], cta: [w(135, 49.74), w(147, 53.28)], cta2: [w(147, 53.28), END],
} as const;

/* ---------------------------------------------------------------- pieces */
const Header: React.FC<{ top?: string; main: string; at: number }> = ({ top, main, at }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 300, textAlign: "center", fontFamily: DISPLAY, color: INK, opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
      {top ? <div style={{ fontSize: 78, lineHeight: 1 }}>{top}</div> : null}
      <div style={{ display: "inline-block", fontSize: 78, lineHeight: 1.05, background: LIME, padding: "0 18px", marginTop: 6 }}>{main}</div>
    </div>
  );
};

const Card: React.FC<{ at: number; n: number; children: React.ReactNode }> = ({ at, n, children }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", left: 120, top: 500, width: 840, height: 540, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 22, boxShadow: "0 18px 40px rgba(0,0,0,0.12)", transform: `scale(${0.85 + 0.15 * k})`, opacity: k, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 26, top: 22, width: 70, height: 70, borderRadius: 35, background: LIME, border: `5px solid ${INK}`, fontFamily: DISPLAY, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>{n}</div>
      <div data-el="card" data-kind="content" style={{ position: "absolute", inset: 0 }} />
      <svg width="100%" height="100%" viewBox="0 0 840 540" style={{ position: "absolute", inset: 0 }}>{children}</svg>
    </div>
  );
};

const Ticks: React.FC<{ items: [string, number][] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 120, top: 1075, width: 840 }}>
      {items.map(([txt, at], i) => {
        if (f < at - 3) return null;
        const k = pop(f, at);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, height: 66, marginBottom: 12, background: "#FFFFFF", border: `4px solid ${INK}`, borderRadius: 14, padding: "0 22px", opacity: k, transform: `translateX(${(1 - k) * -40}px)` }}>
            <div style={{ width: 38, height: 38, borderRadius: 19, background: LIME, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: UI, fontWeight: 900, fontSize: 22 }}>✓</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 40, color: INK }}>{txt}</div>
          </div>
        );
      })}
    </div>
  );
};

const Coin: React.FC<{ x: number; y: number; r?: number; k?: number }> = ({ x, y, r = 26, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={k}>
    <circle r={r} fill={LIME} stroke={INK} strokeWidth={4} />
    <text y={r * 0.32} textAnchor="middle" fontFamily={DISPLAY} fontSize={r * 0.9} fill={INK}>₹</text>
  </g>
);

/* ---------------------------------------------------------------- icons */
const CalcIcon: React.FC<{ at: number; notice: number }> = ({ at, notice }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + 90], [122542, 141923], clamp));
  const bad = f >= notice;
  return (
    <>
      {[0, 1, 2].map((i) => <rect key={i} x={140 + i * 46} y={400 - [70, 110, 150][i] * grow(f, at + 4 + i * 4)} width={34} height={[70, 110, 150][i] * grow(f, at + 4 + i * 4)} fill={i === 2 ? INK : LIME} stroke={INK} strokeWidth={4} />)}
      <rect x={330} y={110} width={200} height={300} rx={18} fill={INK} />
      <rect x={350} y={130} width={160} height={60} rx={6} fill={bad ? RED : LIME} />
      <text x={500} y={172} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={30} fill={bad ? "#FFF" : INK}>{bad ? "NOTICE!" : v.toLocaleString("en-IN")}</text>
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={355 + (i % 3) * 52} y={210 + Math.floor(i / 3) * 46} width={40} height={32} rx={5} fill={i % 4 === 3 ? LIME : "#FFFFFF"} />)}
      <Coin x={640} y={190} r={40} k={grow(f, at + 10)} />
      <g transform="translate(640,320)" opacity={grow(f, at + 16)}><circle r={34} fill="#FFF" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={DISPLAY} fontSize={36} fill={INK}>%</text></g>
      {bad ? <g transform={`translate(700,90) scale(${pop(f, notice)})`}><path d="M0,-50 L48,34 L-48,34 Z" fill={RED} stroke={INK} strokeWidth={5} /><text y={24} textAnchor="middle" fontFamily={DISPLAY} fontSize={50} fill="#FFF">!</text></g> : null}
    </>
  );
};

const BankIcon: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <>
      <path d="M200,220 L420,120 L640,220 Z" fill={LIME} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={210} y={220} width={420} height={22} fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={240 + i * 80} y={252} width={34} height={130} fill="#FFF" stroke={INK} strokeWidth={5} />)}
      <rect x={190} y={384} width={460} height={20} fill={INK} /><rect x={170} y={404} width={500} height={20} fill={INK} />
      <Coin x={420} y={180} r={24} />
      {[[130, 160], [720, 200], [110, 330], [740, 360]].map(([x, y], i) => <Coin key={i} x={x} y={y + Math.sin((f + i * 20) / 10) * 6} r={24} k={grow(f, at + 6 + i * 5)} />)}
    </>
  );
};

const DealIcon: React.FC<{ at: number; bad: number; sink: number }> = ({ at, bad, sink }) => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [sink, sink + 30], [0, 1], clamp);
  return (
    <>
      <rect x={250} y={80} width={300} height={380} rx={12} fill="#FFF" stroke={INK} strokeWidth={6} />
      <text x={400} y={130} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={INK}>AGREEMENT</text>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={285} y={160 + i * 34} width={(i % 3 === 2 ? 150 : 230) * grow(f, at + i * 3, 10)} height={12} rx={6} fill="#C9CCC4" />)}
      <path d="M290,410 q30,-30 50,0 t50,0" stroke={INK} strokeWidth={4} fill="none" />
      {f >= bad - 3 ? <g transform={`translate(470,330) rotate(-14) scale(${pop(f, bad)})`}><rect x={-110} y={-40} width={220} height={80} rx={10} fill="none" stroke={RED} strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily={DISPLAY} fontSize={46} fill={RED}>GALAT</text></g> : null}
      {[0, 1, 2, 3].map((i) => <Coin key={i} x={640 + (i % 2) * 70} y={170 + i * 30 + drop * (360 - i * 20)} r={24} k={1 - drop * 0.6} />)}
      <rect x={590} y={470} width={200} height={14} rx={7} fill={INK} opacity={drop} />
    </>
  );
};

const ChartIcon: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const h = [60, 110, 150, 200, 270];
  const k = grow(f, at + 4, 40);
  return (
    <>
      <line x1={180} y1={90} x2={180} y2={440} stroke={INK} strokeWidth={6} /><line x1={180} y1={440} x2={680} y2={440} stroke={INK} strokeWidth={6} />
      {h.map((v, i) => { const kk = grow(f, at + 6 + i * 6); return <rect key={i} x={220 + i * 88} y={440 - v * kk} width={60} height={v * kk} fill={i === 4 ? INK : LIME} stroke={INK} strokeWidth={4} />; })}
      <polyline points={h.map((v, i) => `${250 + i * 88},${400 - v}`).join(" ")} fill="none" stroke={INK} strokeWidth={5} strokeDasharray={900} strokeDashoffset={900 * (1 - k)} />
      <Coin x={640} y={110} r={34} k={grow(f, at + 30)} />
    </>
  );
};

const ShopIcon: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const open = f >= at + 10;
  return (
    <>
      <rect x={210} y={200} width={420} height={250} fill="#FFF" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${210 + i * 60},170 h60 v30 a30,30 0 0 1 -60,0 Z`} fill={i % 2 ? "#FFF" : LIME} stroke={INK} strokeWidth={5} />)}
      <rect x={210} y={150} width={420} height={22} fill={INK} />
      <rect x={340} y={100} width={160} height={46} rx={6} fill={INK} />
      <text x={420} y={133} textAnchor="middle" fontFamily={DISPLAY} fontSize={32} fill={open ? LIME : "#555"}>{open ? "OPEN" : "CLOSED"}</text>
      <rect x={250} y={260} width={90} height={80} fill="#E6F2D0" stroke={INK} strokeWidth={4} /><rect x={500} y={260} width={90} height={80} fill="#E6F2D0" stroke={INK} strokeWidth={4} />
      <rect x={380} y={330} width={80} height={120} fill={INK} /><circle cx={445} cy={392} r={5} fill={LIME} />
      <g transform={`translate(150,${380 - grow(f, at + 6) * 60})`} opacity={grow(f, at + 6)}><path d="M0,-40 L30,0 H12 V40 H-12 V0 H-30 Z" fill={LIME} stroke={INK} strokeWidth={4} /></g>
      {[[700, 230], [720, 320], [690, 410]].map(([x, y], i) => <Coin key={i} x={x} y={y} r={20} k={grow(f, at + 14 + i * 5)} />)}
    </>
  );
};

const GovIcon: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const flag = Math.sin(f / 5) * 6;
  return (
    <>
      <line x1={420} y1={60} x2={420} y2={150} stroke={INK} strokeWidth={5} />
      <path d={`M420,62 q30,${flag} 60,0 v40 q-30,${-flag} -60,0 Z`} fill={INK} /><circle cx={450} cy={82} r={7} fill={LIME} />
      <path d="M190,230 L420,150 L650,230 Z" fill={LIME} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={200} y={230} width={440} height={20} fill={INK} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={225 + i * 70} y={258} width={26} height={140} fill="#FFF" stroke={INK} strokeWidth={5} />)}
      <rect x={180} y={400} width={480} height={20} fill={INK} /><rect x={160} y={420} width={520} height={20} fill={INK} />
      {[[120, 220], [720, 260], [130, 380], [730, 400]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10 * grow(f, at + 6 + i * 4)} fill={LIME} stroke={INK} strokeWidth={3} />)}
    </>
  );
};

/* ---------------------------------------------------------------- network diagram */
const LABELS = ["CA", "BANKER", "LAWYER", "INVESTOR", "OWNER", "SYSTEM"];
const Network: React.FC<{ at: number; show: number; labels?: boolean; ask?: boolean; cy?: number }> = ({ at, show, labels, ask, cy = 860 }) => {
  const f = useCurrentFrame();
  const cx = 540, R = 300;
  const pts = Array.from({ length: 6 }).map((_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 6;
    return [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
  });
  return (
    <>
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 190, top: cy - 360, width: 700, height: 720 }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {[0, 1].map((j) => { const p = ((f - at + j * 20) % 40) / 40; return <circle key={j} cx={cx} cy={cy} r={110 + p * 180} fill="none" stroke={LIME} strokeWidth={6} opacity={1 - p} />; })}
      {pts.map(([x, y], i) => {
        const k = grow(f, show + i * 4, 10);
        if (k <= 0) return null;
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={cx + (x - cx) * k} y2={cy + (y - cy) * k} stroke={INK} strokeWidth={5} />
            <g transform={`translate(${x},${y}) scale(${pop(f, show + i * 4 + 6)})`}>
              <circle r={50} fill={INK} /><text y={18} textAnchor="middle" fontFamily={DISPLAY} fontSize={50} fill={LIME}>{i + 1}</text>
              {labels ? <text y={92} textAnchor="middle" fontFamily={DISPLAY} fontSize={36} fill={INK}>{LABELS[i]}</text> : null}
            </g>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={110} fill={LIME} stroke={INK} strokeWidth={8} />
      <text x={cx} y={cy + 24} textAnchor="middle" fontFamily={DISPLAY} fontSize={72} fill={INK}>YOU</text>
      {ask ? [[150, cy - 330], [930, cy + 330], [900, cy - 360]].map(([x, y], i) => <text key={i} x={x} y={y + Math.sin((f + i * 15) / 8) * 10} textAnchor="middle" fontFamily={DISPLAY} fontSize={110} fill={INK} opacity={pop(f, at + i * 6)}>?</text>) : null}
    </svg>
    </>
  );
};

/* ---------------------------------------------------------------- captions */
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  if (f >= S.cta[0]) return null;
  let i = words.findIndex((x) => x.start <= s && s < x.end + 0.2);
  if (i < 0) { i = words.findIndex((x) => x.start > s) - 1; if (i < 0) return null; }
  if (words[i].end + 0.5 < s) return null;
  const g = Math.floor(i / 3) * 3;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1352, textAlign: "center", fontFamily: DISPLAY, fontSize: 62, lineHeight: 1.1 }}>
      {words.slice(g, g + 3).map((x, j) => (
        <span key={j} style={{ margin: "0 10px", color: INK, background: g + j === i ? LIME : "transparent", padding: "0 8px", borderRadius: 8 }}>{x.word.replace(/[.,!?…"]+$/g, "")}</span>
      ))}
    </div>
  );
};

/* ---------------------------------------------------------------- scenes */
const Briefcase: React.FC = () => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [0, 70], [8651359, 10000000], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <>
      <div data-el="number" data-kind="content" style={{ position: "absolute", left: 170, top: 520, width: 740, height: 190, background: INK, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: "#9A9A9A" }}>TARGET</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 104, color: LIME }}>₹{v.toLocaleString("en-IN")}</div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={430} y={770} width={220} height={60} rx={20} fill="none" stroke={INK} strokeWidth={18} />
        <rect x={300} y={820} width={480} height={300} rx={34} fill={INK} />
        <rect x={300} y={930} width={480} height={34} fill={LIME} /><rect x={510} y={912} width={60} height={70} rx={8} fill={LIME} stroke={INK} strokeWidth={5} />
        {[[230, 800], [850, 860], [240, 1080], [860, 1100]].map(([x, y], i) => <Coin key={i} x={x} y={y + Math.sin((f + i * 12) / 9) * 8} r={34} k={grow(f, 6 + i * 4)} />)}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1160, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `rotate(-4deg) scale(${pop(f, w(6, 1.82))})`, background: LIME, border: `5px solid ${INK}`, borderRadius: 12, padding: "8px 40px", fontFamily: DISPLAY, fontSize: 60 }}>BUSINESS</div>
      </div>
    </>
  );
};

const Guide: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 300, top: 510, width: 480, height: 640, background: LIME, border: `6px solid ${INK}`, borderRadius: 18, padding: 36, transform: `translateY(${Math.sin((f - at) / 9) * 14}px) rotate(${-4 * k + Math.sin((f - at) / 13) * 3}deg) scale(${0.8 + 0.2 * k + interpolate(f, [at, at + 110], [0, 0.08], clamp)})`, opacity: k, boxShadow: `14px 14px 0 ${INK}` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 20, letterSpacing: 3 }}>PAISA PLOT · FREE GUIDE</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 76, lineHeight: 0.95, marginTop: 30 }}>6 people.<br />1 network.<br />Real leverage.</div>
      <svg width={400} height={220} viewBox="0 0 420 300" style={{ marginTop: 16 }}>
        {[[210, 40], [330, 90], [330, 220], [210, 265], [90, 220], [90, 90]].map(([x, y], i) => <g key={i}><line x1={210} y1={150} x2={x} y2={y} stroke={INK} strokeWidth={4} /><circle cx={x} cy={y} r={24} fill="#FFF" stroke={INK} strokeWidth={4} /></g>)}
        <circle cx={210} cy={150} r={46} fill={INK} /><text x={210} y={162} textAnchor="middle" fontFamily={DISPLAY} fontSize={32} fill={LIME}>YOU</text>
      </svg>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: BG }} />

    <SceneBlock name="intro" from={S.intro[0]} to={S.intro[1]}>
      <Header top="CROREPATI" main="BANNA HAI?" at={-10} />
      <Briefcase />
    </SceneBlock>

    <SceneBlock name="net" from={S.net[0]} to={S.net[1]}>
      <Header top="YE 6 LOG AAPKI" main="CONTACT LIST MEIN" at={S.net[0]} />
      <Network at={S.net[0]} show={w(5, 1.89)} cy={880} />
      {useCurrentFrame() < w(17, 7.10) ? <Tag at={w(6, 2.11)} text="6 LOG · 1 NETWORK" /> : null}
      {useCurrentFrame() >= w(17, 7.10) ? <div style={{ position: "absolute", left: 60, right: 120, top: 1230, textAlign: "center" }}><span style={{ display: "inline-block", transform: "rotate(-2deg)", background: RED, color: "#FFF", border: `5px solid ${INK}`, borderRadius: 12, padding: "6px 26px", fontFamily: DISPLAY, fontSize: 46, lineHeight: 1.1 }}>NO. 6 = SABSE POWERFUL<br />END TAK RUKNA ↓</span></div> : null}
    </SceneBlock>

    <SceneBlock name="n1" from={S.n1[0]} to={S.n1[1]}>
      <Header top="NUMBER 1:" main="CA" at={S.n1[0]} />
      <Card at={S.n1[0]} n={1}><CalcIcon at={S.n1[0]} notice={w(45, 17.68)} /></Card>
      <Ticks items={[["TAX", w(31, 12.03)], ["GST", w(32, 13.27)], ["PAISON KA HISAAB", w(36, 14.62)]]} />
    </SceneBlock>

    <SceneBlock name="n2" from={S.n2[0]} to={S.n2[1]}>
      <Header top="NUMBER 2:" main="BANKER" at={S.n2[0]} />
      <Card at={S.n2[0]} n={2}><BankIcon at={S.n2[0]} /></Card>
      <Ticks items={[["LOAN", w(50, 20.29)], ["CREDIT", w(51, 20.89)], ["NAYI SCHEME, SABSE PEHLE", w(54, 21.81)]]} />
    </SceneBlock>

    <SceneBlock name="n3" from={S.n3[0]} to={S.n3[1]}>
      <Header top="NUMBER 3:" main="LAWYER" at={S.n3[0]} />
      <Card at={S.n3[0]} n={3}><DealIcon at={S.n3[0]} bad={w(63, 25.82)} sink={w(68, 28.13)} /></Card>
      <Ticks items={[["AGREEMENT", w(64, 26.04)], ["KAMAI KI SURAKSHA", w(68, 28.13)]]} />
    </SceneBlock>

    <SceneBlock name="n4" from={S.n4[0]} to={S.n4[1]}>
      <Header top="NUMBER 4:" main="INVESTOR" at={S.n4[0]} />
      <Card at={S.n4[0]} n={4}><ChartIcon at={S.n4[0]} /></Card>
      <Ticks items={[["PAISA KAHAN LAGANA", w(72, 30.27)], ["BUSINESS KO PARAKHNA", w(76, 31.36)]]} />
    </SceneBlock>

    <SceneBlock name="n5" from={S.n5[0]} to={S.n5[1]}>
      <Header top="NUMBER 5:" main="BUSINESS OWNER" at={S.n5[0]} />
      <Card at={S.n5[0]} n={5}><ShopIcon at={S.n5[0]} /></Card>
      <Ticks items={[["EXPERIENCE", w(89, 36.25)], ["10 MINUTE KI SALAH", w(94, 37.34)], ["MAHINON KI GALTI BACHI", w(100, 39.16)]]} />
    </SceneBlock>

    <SceneBlock name="n6" from={S.n6[0]} to={S.n6[1]}>
      <Header top="NUMBER 6:" main="SARKARI SYSTEM" at={S.n6[0]} />
      <Card at={S.n6[0]} n={6}><GovIcon at={S.n6[0]} /></Card>
      <Ticks items={[["LICENSE", w(111, 42.98)], ["PERMISSION", w(112, 43.53)], ["SARKARI SCHEMES", w(113, 43.99)]]} />
    </SceneBlock>

    <SceneBlock name="count" from={S.count[0]} to={S.count[1]}>
      <Header top="AB GINO..." main="KITNE HAIN?" at={S.count[0]} />
      <Network at={S.count[0]} show={S.count[0] - 30} labels ask cy={880} />
    </SceneBlock>

    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Header top="APNA NETWORK" main="BUILD KARO" at={S.cta[0]} />
      <Guide at={S.cta[0] + 2} />
    </SceneBlock>

    <SceneBlock name="cta2" from={S.cta2[0]} to={S.cta2[1]}>
      <Header top="FOLLOW +" main="COMMENT KARO" at={S.cta2[0]} />
      <FollowBtn at={S.cta2[0] + 2} click={w(149, 53.47)} />
      <CommentBox at={w(152, 54.29)} />
    </SceneBlock>
  </>
);

const Tag: React.FC<{ at: number; text: string }> = ({ at, text }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1240, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: `scale(${pop(f, at)})`, background: LIME, border: `5px solid ${INK}`, borderRadius: 14, padding: "8px 34px", fontFamily: DISPLAY, fontSize: 54 }}>{text}</div>
    </div>
  );
};

const FollowBtn: React.FC<{ at: number; click: number }> = ({ at, click }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  const done = f >= click + 4;
  const press = interpolate(f, [click, click + 3, click + 7], [1, 0.9, 1], clamp);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 190, top: 540, width: 700, height: 190, display: "flex", alignItems: "center", gap: 28, background: "#FFF", border: `5px solid ${INK}`, borderRadius: 26, padding: "0 30px", opacity: pop(f, at) }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: LIME, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 34, lineHeight: 0.9, textAlign: "center" }}>paisa<br />plot.</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 40 }}>the.paisa.plot</div>
        <div style={{ marginTop: 12, display: "inline-block", transform: `scale(${press})`, background: done ? "#FFF" : INK, color: done ? INK : LIME, border: `4px solid ${INK}`, borderRadius: 14, padding: "8px 34px", fontFamily: DISPLAY, fontSize: 40 }}>{done ? "Following ✓" : "Follow"}</div>
      </div>
      {f >= click - 6 && f < click + 14 ? <div style={{ position: "absolute", left: 360, top: 120, fontSize: 70, transform: `translateY(${interpolate(f, [click - 6, click], [40, 0], clamp)}px)` }}>👆</div> : null}
    </div>
  );
};

const CommentBox: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  const typed = "NETWORK".slice(0, Math.max(0, Math.floor((f - at) / 3)));
  return (
    <div style={{ position: "absolute", left: 140, top: 820, width: 800, opacity: pop(f, at), transform: `translateY(${(1 - pop(f, at)) * 40}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: "#FFF", border: `5px solid ${INK}`, borderRadius: 999, padding: "16px 30px" }}>
        <span style={{ fontSize: 46 }}>💬</span>
        <span style={{ fontFamily: DISPLAY, fontSize: 56, color: INK }}>{typed}<span style={{ opacity: f % 20 < 10 ? 1 : 0 }}>|</span></span>
      </div>
      <div style={{ textAlign: "center", marginTop: 18, fontFamily: DISPLAY, fontSize: 46 }}>
        <span style={{ background: LIME, padding: "2px 16px" }}>guide DM mein 📩</span>
      </div>
    </div>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/pulse.wav")} loop volume={(f) => 0.1 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    {Object.values(S).map(([a], i) => (i ? <Sfx key={i} at={a} name="whoosh" volume={0.35} /> : null))}
    <Sfx at={2} name="impact" volume={0.45} />
    <Sfx at={w(6, 1.82)} name="pop" volume={0.4} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Sfx key={i} at={w(5, 1.89) + i * 4 + 6} name="pop" volume={0.25} />)}
    <Sfx at={w(45, 17.68)} name="glitch" volume={0.35} />
    <Sfx at={w(63, 25.82)} name="impact" volume={0.45} />
    <Sfx at={w(125, 47.14)} name="riser" volume={0.25} />
    <Sfx at={w(152, 54.29)} name="click" volume={0.4} />
    <Sfx at={w(160, 57.14)} name="ding" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Captions />
    <Sounds />
  </ReelFrame>
);
