// Reel "pp-fdloan": FD pe loan ki kahani (Mohan + bank manager Verma ji).
// Same story, flow, twist, numbers and look as the reference the user chose
// (the_business_unboxed_official, reel DhP3cnFR6wj); our own names, lines and drawings.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import { DISPLAY, INK, LIME, MONO, PAPER, UI } from "../../paisaplot/Plot";
import { Person, ShopBG, StreetBG } from "../../paisaplot/People";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-fdloan/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-fdloan/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.2) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.out(Easing.back(1.8));
const pop = (f: number, at: number) => interpolate(f, [at - 4, at + 6], [0, 1], { ...clamp, easing: back });
const RED = "#E0352B", GREEN = "#1F9D55", GOLD = "#F2B705";

// cast
const MOHAN = { shirt: "#7FA7D9", pants: "#3B3F46", hair: "short" as const, skin: "#C68A5E" };
const VERMA = { suit: "#2B2F36", shirt: "#FFFFFF", tie: "#8B1E2D", pants: "#2B2F36", hair: "grey" as const, glasses: true, skin: "#E2B48C" };

// scene cuts (word index, fallback seconds)
const C = (i: number, s: number) => w(i, s * 30);
const S = {
  fd: [0, C(11, 4.3)], loan: [C(11, 4.3), C(26, 10.2)], shop: [C(26, 10.2), C(35, 12.7)], laugh: [C(35, 12.7), C(47, 17.4)],
  loss: [C(47, 17.4), C(59, 22.3)], exit: [C(59, 22.3), C(71, 26.7)], bazaar: [C(71, 26.7), C(96, 34.2)], grid: [C(96, 34.2), C(108, 39.8)],
  file: [C(108, 39.8), C(122, 44.1)], score: [C(122, 44.1), C(144, 52.0)], stranger: [C(144, 52.0), C(169, 59.7)], trust: [C(169, 59.7), C(182, 64.2)],
  sanction: [C(182, 64.2), C(190, 69.5)], total: [C(190, 69.5), C(201, 73.1)], godown: [C(201, 73.1), C(210, 76.5)], corner: [C(210, 76.5), C(224, 80.3)],
  door: [C(224, 80.3), C(243, 87.0)], deed: [C(243, 87.0), C(256, 90.7)], rent: [C(256, 90.7), C(272, 98.0)], grow: [C(272, 98.0), C(283, 102.0)],
  owner: [C(283, 102.0), C(295, 107.2)], shock: [C(295, 107.2), C(310, 112.6)], keys: [C(310, 112.6), C(322, 116.5)], flash: [C(322, 116.5), C(342, 122.7)],
  notice: [C(342, 122.7), C(351, 125.9)], tenant: [C(351, 125.9), C(362, 129.5)], cta: [C(362, 129.5), END],
} as const;

/* ------------------------------------------------------------------ backdrops */
const Fade: React.FC<{ from: number; children: React.ReactNode }> = ({ children }) => <AbsoluteFill>{children}</AbsoluteFill>;

const NoticeBoard: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={0} width={230} height={170} rx={8} fill="#B07A45" stroke={INK} strokeWidth={5} />
    <rect x={14} y={14} width={202} height={142} fill="#C99560" />
    <rect x={26} y={24} width={92} height={60} fill="#FFFFFF" stroke={INK} strokeWidth={2} transform="rotate(-4 72 54)" />
    <rect x={124} y={30} width={80} height={52} fill="#FFF3B0" stroke={INK} strokeWidth={2} transform="rotate(3 164 56)" />
    <rect x={40} y={92} width={150} height={56} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
    <text x={115} y={112} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={13} fill={RED}>PREMISES REQUIRED</text>
    <text x={115} y={130} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={11} fill={INK}>corner building</text>
    <text x={115} y={143} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={11} fill={INK}>agle saal</text>
    {[[70, 24], [164, 30], [115, 92]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={6} fill={RED} stroke={INK} strokeWidth={2} />)}
  </g>
);

const BankBG: React.FC<{ from: number; dim?: boolean }> = ({ from, dim }) => {
  const f = useCurrentFrame();
  const sec = (f / 30) * 6;
  return (
    <Fade from={from}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: dim ? "sepia(0.6) brightness(0.9)" : undefined }}>
        <rect x={0} y={0} width={1080} height={1920} fill="#F3E3C3" />
        <rect x={0} y={1000} width={1080} height={160} fill="#2F7C80" />
        <rect x={0} y={1000} width={1080} height={14} fill="#245F62" />
        {/* window */}
        <rect x={60} y={360} width={330} height={430} fill="#BFE0EE" stroke={INK} strokeWidth={8} />
        <line x1={225} y1={360} x2={225} y2={790} stroke={INK} strokeWidth={6} />
        <line x1={60} y1={575} x2={390} y2={575} stroke={INK} strokeWidth={6} />
        <circle cx={320} cy={440} r={34} fill="#FFD35C" />
        <rect x={90} y={650} width={110} height={120} fill="#A9C7D3" />
        {/* clock */}
        <circle cx={600} cy={470} r={86} fill="#FFFFFF" stroke="#6B4A2B" strokeWidth={14} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={600 + Math.sin(a) * 62} y1={470 - Math.cos(a) * 62} x2={600 + Math.sin(a) * 72} y2={470 - Math.cos(a) * 72} stroke={INK} strokeWidth={4} />;
        })}
        <line x1={600} y1={470} x2={600 + Math.sin(sec / 60) * 40} y2={470 - Math.cos(sec / 60) * 40} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <line x1={600} y1={470} x2={600 + Math.sin(sec / 5) * 60} y2={470 - Math.cos(sec / 5) * 60} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <NoticeBoard x={790} y={400} />
        <text x={540} y={330} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} letterSpacing={6} fill="#2F7C80">PAISA BANK · MAIN BRANCH</text>
        <rect x={0} y={1160} width={1080} height={760} fill="#E9D7B4" />
        {Array.from({ length: 9 }).map((_, j) => <line key={j} x1={j * 135} y1={1160} x2={j * 135 - 80} y2={1920} stroke="#D8C39C" strokeWidth={4} />)}
      </svg>
    </Fade>
  );
};

/** Bank counter drawn in front of the manager. */
const Counter: React.FC<{ from: number }> = ({ from }) => (
  <Fade from={from}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={470} y={1010} width={610} height={30} fill="#8A5A33" stroke={INK} strokeWidth={5} />
      <rect x={490} y={1040} width={590} height={330} fill="#A8743F" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <rect key={i} x={520 + i * 190} y={1075} width={160} height={260} fill="#96652F" stroke={INK} strokeWidth={3} />)}
      <rect x={600} y={960} width={240} height={52} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <text x={720} y={994} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={22} fill={INK}>V. VERMA · MANAGER</text>
      <rect x={880} y={860} width={150} height={110} rx={6} fill="#2B2F36" stroke={INK} strokeWidth={4} />
      <rect x={892} y={872} width={126} height={78} fill="#6FB3C9" />
    </svg>
  </Fade>
);

const BuildingBG: React.FC<{ from: number; sign?: string; owner?: boolean }> = ({ from, sign, owner }) => (
  <Fade from={from}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#CFE6F2" />
      <circle cx={900} cy={420} r={70} fill="#FFE07A" />
      <rect x={180} y={560} width={720} height={780} fill="#E7D2B0" stroke={INK} strokeWidth={7} />
      <rect x={160} y={530} width={760} height={40} fill="#B8875A" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={225 + c * 165} y={600 + r * 150} width={135} height={110} fill="#7FB8D4" stroke={INK} strokeWidth={5} />))}
      <rect x={180} y={1050} width={720} height={290} fill="#2B3A55" stroke={INK} strokeWidth={7} />
      <rect x={430} y={1130} width={220} height={210} fill="#9FD0E6" stroke={INK} strokeWidth={6} />
      {sign ? (
        <g>
          <rect x={230} y={1065} width={620} height={58} fill={sign === "BANK" ? "#0B4F8A" : "#FFFFFF"} stroke={INK} strokeWidth={5} />
          <text x={540} y={1106} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} letterSpacing={4} fill={sign === "BANK" ? "#FFFFFF" : INK}>{sign === "BANK" ? "PAISA BANK · NEW BRANCH" : sign}</text>
        </g>
      ) : null}
      {owner ? (
        <g>
          <rect x={360} y={470} width={360} height={60} fill={LIME} stroke={INK} strokeWidth={5} />
          <text x={540} y={512} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill={INK}>OWNER · MOHAN</text>
        </g>
      ) : null}
      <rect x={0} y={1340} width={1080} height={580} fill="#9C988F" />
      <rect x={0} y={1340} width={1080} height={22} fill="#BDB6A8" />
    </svg>
  </Fade>
);

/* ------------------------------------------------------------------ cards */
const Paper: React.FC<{ at: number; x: number; y: number; w?: number; rot?: number; title: string; children: React.ReactNode; tone?: string }> = ({ at, x, y, w: wd = 620, rot = 0, title, children, tone = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  if (f < at - 4) return null;
  const k = pop(f, at);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: x, top: y, width: wd, transform: `translateY(${(1 - k) * 60}px) rotate(${rot}deg) scale(${0.8 + 0.2 * k})`, opacity: k, background: tone, border: `6px solid ${INK}`, borderRadius: 18, boxShadow: `10px 10px 0 rgba(0,0,0,0.28)`, padding: "22px 30px 26px" }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: "#555", borderBottom: "3px dashed #BBB", paddingBottom: 10, marginBottom: 12 }}>{title}</div>
      {children}
    </div>
  );
};
const Row: React.FC<{ k: string; v: string; c?: string; big?: boolean }> = ({ k, v, c = INK, big }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "6px 0" }}>
    <span style={{ fontFamily: UI, fontWeight: 700, fontSize: 34, color: "#444" }}>{k}</span>
    <span style={{ fontFamily: DISPLAY, fontSize: big ? 84 : 58, color: c, lineHeight: 1.05 }}>{v}</span>
  </div>
);
const Stamp: React.FC<{ at: number; text: string; x: number; y: number; c?: string; rot?: number }> = ({ at, text, x, y, c = GREEN, rot = -10 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg) scale(${k})`, opacity: Math.min(1, (f - at) / 3), border: `8px solid ${c}`, color: c, borderRadius: 14, padding: "4px 26px", fontFamily: DISPLAY, fontSize: 74, letterSpacing: 3, background: "rgba(255,255,255,0.6)" }}>
      {text}
    </div>
  );
};
const Slam: React.FC<{ at: number; text: string; top: number; size?: number; sub?: string; bg?: string; color?: string }> = ({ at, text, top, size = 150, sub, bg = LIME, color = INK }) => {
  const f = useCurrentFrame();
  if (f < at - 4) return null;
  const s = pop(f, at);
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top, display: "flex", justifyContent: "center", transform: `scale(${1.3 - 0.3 * s}) rotate(${-2 * s}deg)`, opacity: Math.min(1, s * 1.5) }}>
      <Shake at={at} strength={10} frames={9}>
        <div style={{ background: bg, color, border: `7px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 26, padding: "8px 36px 14px", textAlign: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1 }}>{text}</div>
          {sub ? <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 2, marginTop: 6 }}>{sub}</div> : null}
        </div>
      </Shake>
    </div>
  );
};
const Bubble: React.FC<{ at: number; text: string; x: number; y: number; tone?: string; size?: number; tailLeft?: boolean }> = ({ at, text, x, y, tone = "#FFFFFF", size = 58, tailLeft = true }) => {
  const f = useCurrentFrame();
  if (f < at - 4) return null;
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${k})`, transformOrigin: tailLeft ? "0% 100%" : "100% 100%", background: tone, border: `6px solid ${INK}`, borderRadius: 30, padding: "14px 28px 18px", fontFamily: DISPLAY, fontSize: size, lineHeight: 1.05, color: INK, boxShadow: `8px 8px 0 ${INK}`, whiteSpace: "pre", textAlign: "center" }}>
      {text}
      <div style={{ position: "absolute", bottom: -28, [tailLeft ? "left" : "right"]: 40, width: 0, height: 0, borderLeft: "18px solid transparent", borderRight: "18px solid transparent", borderTop: `26px solid ${INK}` }} />
    </div>
  );
};

/** 12-month interest grid; months tick PAID one by one. */
const MonthGrid: React.FC<{ at: number; to: number }> = ({ at, to }) => {
  const f = useCurrentFrame();
  if (f < at - 4) return null;
  const n = Math.floor(interpolate(f, [at + 6, to], [0, 12], clamp));
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 120, top: 430, width: 840, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 22, padding: 26, opacity: pop(f, at), boxShadow: "10px 10px 0 rgba(0,0,0,0.28)" }}>
      <div style={{ textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: "#555", letterSpacing: 3 }}>HAR MAHINE KA BYAAJ</div>
      <div style={{ textAlign: "center", fontFamily: DISPLAY, fontSize: 110, lineHeight: 1.05 }}>₹31,875</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 14 }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const paid = i < n;
          return (
            <div key={i} style={{ border: `4px solid ${INK}`, borderRadius: 14, padding: "10px 0", textAlign: "center", background: paid ? "#DDF5E4" : "#F4F1EA" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 22, color: "#666" }}>MAHINA</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 52, lineHeight: 1 }}>{i + 1}</div>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 22, color: paid ? GREEN : "#AAA" }}>{paid ? "✓ PAID" : "—"}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 16, textAlign: "center", background: "#1F2A44", color: "#FFF", borderRadius: 12, padding: "10px 0", fontFamily: UI, fontWeight: 800, fontSize: 30 }}>Har baar due date se pehle</div>
    </div>
  );
};

/** Credit score gauge, needle sweeps to ~760. */
const Gauge: React.FC<{ at: number; to: number }> = ({ at, to }) => {
  const f = useCurrentFrame();
  if (f < at - 4) return null;
  const v = interpolate(f, [at + 6, to], [300, 762], { ...clamp, easing: Easing.out(Easing.cubic) });
  const a = Math.PI * (1 - (v - 300) / 600);
  const R = 300, cx = 540, cy = 980;
  const arc = (from: number, toV: number, c: string) => {
    const a1 = Math.PI * (1 - (from - 300) / 600), a2 = Math.PI * (1 - (toV - 300) / 600);
    return <path d={`M${cx + R * Math.cos(a1)},${cy - R * Math.sin(a1)} A${R},${R} 0 0 1 ${cx + R * Math.cos(a2)},${cy - R * Math.sin(a2)}`} stroke={c} strokeWidth={60} fill="none" />;
  };
  return (
    <div style={{ position: "absolute", inset: 0, opacity: pop(f, at) }}>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 100, top: 470, width: 860, height: 640, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 24, boxShadow: "10px 10px 0 rgba(0,0,0,0.28)" }} />
      <div style={{ position: "absolute", left: 100, top: 500, width: 880, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#555" }}>CREDIT SCORE · MOHAN</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {arc(300, 550, "#E8574A")}
        {arc(550, 700, "#F2B705")}
        {arc(700, 900, "#2FB36B")}
        <line x1={cx} y1={cy} x2={cx + (R - 40) * Math.cos(a)} y2={cy - (R - 40) * Math.sin(a)} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={24} fill={INK} />
        <text x={cx - R} y={cy + 60} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={INK}>300</text>
        <text x={cx + R} y={cy + 60} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={INK}>900</text>
      </svg>
      <div style={{ position: "absolute", left: 100, top: 1010, width: 880, textAlign: "center", fontFamily: DISPLAY, fontSize: 90, color: v > 700 ? GREEN : INK }}>{Math.round(v)}</div>
    </div>
  );
};

/** Rent vs EMI bars growing every 5 years. */
const RentGrow: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at - 4) return null;
  const data = [{ y: "Saal 1-5", r: 105000 }, { y: "Saal 6-10", r: 126000 }, { y: "Saal 11-15", r: 151200 }];
  const emi = 104000, max = 160000;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 100, top: 440, width: 850, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 24, padding: 30, opacity: pop(f, at), boxShadow: "10px 10px 0 rgba(0,0,0,0.28)" }}>
      <div style={{ textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: "#555", marginBottom: 14 }}>KIRAYA vs EMI (har mahine)</div>
      {data.map((d, i) => {
        const k = interpolate(f, [at + 6 + i * 12, at + 18 + i * 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div key={i} style={{ marginTop: 18 }}>
            <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30 }}>{d.y}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6 }}>
              <div style={{ width: `${(d.r / max) * 74 * k}%`, height: 46, background: GREEN, borderRadius: 8 }} />
              <span style={{ fontFamily: DISPLAY, fontSize: 46, color: GREEN, opacity: k }}>₹{d.r.toLocaleString("en-IN")}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6 }}>
              <div style={{ width: `${(emi / max) * 74 * k}%`, height: 30, background: "#E8574A", borderRadius: 8 }} />
              <span style={{ fontFamily: DISPLAY, fontSize: 36, color: "#E8574A", opacity: k }}>EMI ₹1,04,000</span>
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 22, display: "flex", gap: 26, fontFamily: MONO, fontWeight: 800, fontSize: 24 }}>
        <span style={{ color: GREEN }}>■ KIRAYA (+20% har 5 saal)</span><span style={{ color: "#E8574A" }}>■ EMI (same)</span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ captions (reference style) */
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  if (f >= END - 20) return null;
  let i = words.findIndex((x) => x.start <= s && s < x.end + 0.25);
  if (i < 0) { i = words.findIndex((x) => x.start > s) - 1; if (i < 0) return null; }
  if (words[i].end + 0.6 < s) return null;
  const g = Math.floor(i / 3) * 3;
  const group = words.slice(g, g + 3);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1330, textAlign: "center", fontFamily: DISPLAY, fontSize: 92, lineHeight: 1.1, textTransform: "none" }}>
      {group.map((x, j) => {
        const on = g + j === i;
        return (
          <span key={j} style={{ color: on ? GOLD : "#FFFFFF", WebkitTextStroke: `4px ${INK}`, paintOrder: "stroke fill", textShadow: `0 6px 0 ${INK}`, margin: "0 12px", display: "inline-block", transform: on ? "scale(1.08)" : undefined }}>
            {x.word.replace(/^["“]|["”]$/g, "").replace(/[.,!?…"]+$/g, "")}
          </span>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ scenes */
const Visuals: React.FC = () => (
  <>
    {/* 1. FD */}
    <SceneBlock name="fd" from={S.fd[0]} to={S.fd[1]}>
      <BankBG from={0} />
      <Person {...VERMA} x={760} feet={1250} h={520} pose="stand" mouth="smile" />
      <Counter from={0} />
      <Person {...MOHAN} x={300} feet={1440} h={640} pose="hold" box tag="₹50 L" mouth="smile" />
      <Paper at={0} x={300} y={420} w={560} rot={-3} title="FIXED DEPOSIT">
        <Row k="Mohan" v="₹50,00,000" />
        <Row k="Byaaj" v="6.5%" c={GREEN} big />
      </Paper>
    </SceneBlock>

    {/* 2. Loan on the same FD */}
    <SceneBlock name="loan" from={S.loan[0]} to={S.loan[1]}>
      <AbsoluteFill style={{ background: "#7A5636" }} />
      <Paper at={S.loan[0]} x={110} y={420} w={500} rot={-5} title="FIXED DEPOSIT">
        <Row k="FD" v="₹50 L" />
        <Row k="Byaaj" v="6.5%" c={GREEN} />
      </Paper>
      <Paper at={w(18, 195)} x={380} y={660} w={560} rot={4} title="LOAN AGREEMENT">
        <Row k="Loan (FD pe)" v="₹45,00,000" />
        <Row k="Byaaj" v="8.5%" c={RED} big />
      </Paper>
      <Stamp at={w(23, 246)} text="SIGNED" x={560} y={1040} c="#1F4FA8" />
    </SceneBlock>

    {/* 3. Shop */}
    <SceneBlock name="shop" from={S.shop[0]} to={S.shop[1]}>
      <ShopBG from={S.shop[0] - 10} />
      <div style={{ position: "absolute", left: 140, top: 420, width: 800, textAlign: "center", background: "#C8102E", color: "#FFF", border: `6px solid ${INK}`, borderRadius: 14, fontFamily: DISPLAY, fontSize: 84, padding: "6px 0" }}>MOHAN HARDWARE</div>
      <Person {...MOHAN} x={360} feet={1400} h={600} pose="hold" box walk={[S.shop[0], S.shop[0] + 24]} walkFrom={-100} />
      <Person shirt="#9A6B3C" hair="curly" x={780} feet={1400} h={560} pose="hold" box at={S.shop[0] + 8} />
    </SceneBlock>

    {/* 4. Verma laughs (notice board behind him) */}
    <SceneBlock name="laugh" from={S.laugh[0]} to={S.laugh[1]}>
      <BankBG from={S.laugh[0]} />
      <Person {...VERMA} x={760} feet={1250} h={560} pose="shrug" mouth="grin" />
      <Counter from={S.laugh[0]} />
      <Person {...MOHAN} x={260} feet={1440} h={620} pose="stand" mouth="flat" />
      <Bubble at={w(40, 432)} text={"PAISA CHAHIYE THA?\nFD TOD DETE! 😂"} x={420} y={520} size={56} tailLeft={false} />
    </SceneBlock>

    {/* 5. The loss */}
    <SceneBlock name="loss" from={S.loss[0]} to={S.loss[1]}>
      <AbsoluteFill style={{ background: "#F3E3C3" }} />
      <Paper at={S.loss[0]} x={140} y={430} w={800} title="APNE HI PAISE PAR">
        <Row k="Loan ka byaaj" v="8.5%" c={RED} />
        <Row k="FD ka byaaj" v="− 6.5%" c={GREEN} />
        <div style={{ borderTop: `4px solid ${INK}`, margin: "10px 0" }} />
        <Row k="Zyada byaaj" v="2%" big />
      </Paper>
      <Slam at={w(56, 609)} text="−₹90,000" sub="HAR SAAL · SEEDHA NUKSAAN" top={1000} bg={RED} color="#FFFFFF" />
    </SceneBlock>

    {/* 6. Mohan walks out */}
    <SceneBlock name="exit" from={S.exit[0]} to={S.exit[1]}>
      <BankBG from={S.exit[0]} />
      <Person {...VERMA} x={760} feet={1250} h={520} pose="cross" mouth="smile" />
      <Counter from={S.exit[0]} />
      <Person {...MOHAN} x={-160} walkFrom={320} walk={[w(67, 750), w(70, 786) + 20]} feet={1440} h={620} pose="stand" mouth="flat" flip />
    </SceneBlock>

    {/* 7. Bazaar gossip */}
    <SceneBlock name="bazaar" from={S.bazaar[0]} to={S.bazaar[1]}>
      <StreetBG from={S.bazaar[0] - 10} />
      <Person shirt="#C7553A" hair="short" x={280} feet={1420} h={560} pose="point" mouth="o" />
      <Person shirt="#3B5C8C" hair="bun" x={790} feet={1420} h={540} pose="think" mouth="o" flip />
      <Bubble at={w(75, 840)} text={"MOHAN KI DUKAAN\nDOOB RAHI HAI? 😳"} x={90} y={560} size={52} />
      <Bubble at={w(89, 975)} text={"BLACK MONEY KA\nCHAKKAR HAI! 🤫"} x={430} y={780} size={52} tailLeft={false} />
    </SceneBlock>

    {/* 8. 12 months of interest */}
    <SceneBlock name="grid" from={S.grid[0]} to={S.grid[1]}>
      <AbsoluteFill style={{ background: "#7A5636" }} />
      <MonthGrid at={S.grid[0]} to={S.grid[1] - 8} />
    </SceneBlock>

    {/* 9. Loan closed + ₹1 crore file */}
    <SceneBlock name="file" from={S.file[0]} to={S.file[1]}>
      <AbsoluteFill style={{ background: "#7A5636" }} />
      <Paper at={S.file[0]} x={140} y={430} w={800} rot={-2} title="LOAN ACCOUNT · ₹45 LAKH">
        <Row k="Baaki" v="₹0" c={GREEN} big />
      </Paper>
      <Stamp at={w(112, 1236)} text="CLOSED" x={600} y={520} c={GREEN} />
      <Paper at={w(114, 1275)} x={160} y={820} w={760} rot={3} title="NAYI LOAN APPLICATION">
        <Row k="Amount" v="₹1,00,00,000" />
        <Row k="Naam" v="Mohan Hardware" />
      </Paper>
    </SceneBlock>

    {/* 10. Credit score */}
    <SceneBlock name="score" from={S.score[0]} to={S.score[1]}>
      <BankBG from={S.score[0]} />
      <Gauge at={S.score[0] + 2} to={w(141, 1512)} />
      <Sticker at={w(134, 1455)} text="✓ 12/12 TIME PE · DERI: 0 DIN" top={1150} />
    </SceneBlock>

    {/* 11. Stranger to the bank */}
    <SceneBlock name="stranger" from={S.stranger[0]} to={S.stranger[1]}>
      <ShopBG from={S.stranger[0] - 10} />
      <div style={{ position: "absolute", left: 140, top: 420, width: 800, textAlign: "center", background: "#C8102E", color: "#FFF", border: `6px solid ${INK}`, borderRadius: 14, fontFamily: DISPLAY, fontSize: 70, padding: "6px 0" }}>₹ KARODON KA DHANDHA</div>
      {[180, 400, 680, 900].map((x, i) => <Person key={i} shirt={["#C7553A", "#3B5C8C", "#7A8F3B", "#9A6B3C"][i]} hair={i % 2 ? "bun" : "short"} x={x} feet={1400} h={420} pose="hold" box at={S.stranger[0] + i * 4} />)}
      <Paper at={w(162, 1719)} x={180} y={600} w={720} title="BANK KI NAZAR MEIN · MOHAN">
        <Row k="Credit history" v="NIL" c={RED} big />
        <Row k="Purana loan" v="0" />
      </Paper>
    </SceneBlock>

    {/* 12. Price of trust */}
    <SceneBlock name="trust" from={S.trust[0]} to={S.trust[1]}>
      <AbsoluteFill style={{ background: INK }} />
      <Slam at={S.trust[0] + 2} text="₹90,000" top={560} size={190} bg="#FFFFFF" />
      <StrikeWord at={w(171, 1818)} text="NUKSAAN" top={900} />
      <Slam at={w(177, 1872)} text="BHAROSE KI KEEMAT" top={1080} size={92} />
    </SceneBlock>

    {/* 13. Loan sanctioned */}
    <SceneBlock name="sanction" from={S.sanction[0]} to={S.sanction[1]}>
      <AbsoluteFill style={{ background: "#F3E3C3" }} />
      <Paper at={S.sanction[0]} x={130} y={430} w={820} title="LOAN SANCTION · ₹1,00,00,000">
        <Row k="Byaaj" v="9.5%" />
        <Row k="Samay" v="15 saal" />
        <Row k="EMI" v="₹1,04,000" c={RED} big />
      </Paper>
      <Stamp at={w(183, 1935)} text="APPROVED" x={300} y={960} c={GREEN} />
    </SceneBlock>

    {/* 14. Total money */}
    <SceneBlock name="total" from={S.total[0]} to={S.total[1]}>
      <AbsoluteFill style={{ background: "#7A5636" }} />
      <Paper at={S.total[0]} x={180} y={430} w={720} title="MOHAN KA ACCOUNT">
        <Row k="FD wapas" v="₹50,00,000" />
        <Row k="Naya loan" v="₹1,00,00,000" />
        <div style={{ borderTop: `4px solid ${INK}`, margin: "10px 0" }} />
        <Row k="Total" v="₹1.5 CR" c={GREEN} big />
      </Paper>
    </SceneBlock>

    {/* 15. Godown? */}
    <SceneBlock name="godown" from={S.godown[0]} to={S.godown[1]}>
      <BankBG from={S.godown[0]} />
      <Person {...VERMA} x={720} feet={1250} h={560} pose="think" mouth="flat" />
      <Counter from={S.godown[0]} />
      <Bubble at={w(205, 2241)} text={"BADA GODOWN\nKHOLEGA? 🤔"} x={110} y={560} size={60} />
    </SceneBlock>

    {/* 16. Corner building for the new branch */}
    <SceneBlock name="corner" from={S.corner[0]} to={S.corner[1]}>
      <BuildingBG from={S.corner[0]} />
      <Sticker at={w(220, 2367)} text="NAYI BRANCH · CORNER BUILDING ✓" top={400} />
    </SceneBlock>

    {/* 17. Agreement day, the door opens */}
    <SceneBlock name="door" from={S.door[0]} to={S.door[1]}>
      <BankBG from={S.door[0]} />
      <Person {...VERMA} x={760} feet={1250} h={520} pose="stand" mouth="flat" />
      <Counter from={S.door[0]} />
      <Door at={w(235, 2499)} />
      <Person {...MOHAN} x={250} walkFrom={-150} walk={[w(237, 2538), w(241, 2574)]} feet={1440} h={620} pose="wave" mouth="smile" at={w(237, 2538)} />
      <Bubble at={w(241, 2574)} text="🔑" x={330} y={720} size={90} />
    </SceneBlock>

    {/* 18. Sale deed */}
    <SceneBlock name="deed" from={S.deed[0]} to={S.deed[1]}>
      <AbsoluteFill style={{ background: "#7A5636" }} />
      <Paper at={S.deed[0]} x={150} y={420} w={780} title="PROPERTY SALE DEED">
        <Row k="Corner building" v="₹1,50,00,000" />
        <Row k="Owner" v="MOHAN" c={GREEN} big />
      </Paper>
      <Stamp at={w(253, 2700)} text="REGISTERED" x={250} y={900} c={RED} />
    </SceneBlock>

    {/* 19. Rent vs EMI */}
    <SceneBlock name="rent" from={S.rent[0]} to={S.rent[1]}>
      <BuildingBG from={S.rent[0]} sign="BANK" />
      <Paper at={w(256, 2721)} x={70} y={420} w={460} rot={-3} title="RENT AGREEMENT">
        <Row k="Kiraya" v="₹1,05,000" c={GREEN} />
      </Paper>
      <Paper at={w(259, 2790)} x={530} y={460} w={420} rot={3} title="EMI SCHEDULE">
        <Row k="EMI" v="₹1,04,000" c={RED} />
      </Paper>
      <Slam at={w(265, 2895)} text="KIRAYA ➜ EMI" sub="BANK KA KIRAYA, BANK KI EMI" top={760} size={110} />
    </SceneBlock>

    {/* 20. Rent grows, EMI fixed */}
    <SceneBlock name="grow" from={S.grow[0]} to={S.grow[1]}>
      <AbsoluteFill style={{ background: "#F3E3C3" }} />
      <RentGrow at={S.grow[0]} />
    </SceneBlock>

    {/* 21. 15 years later */}
    <SceneBlock name="owner" from={S.owner[0]} to={S.owner[1]}>
      <BuildingBG from={S.owner[0]} sign="BANK" owner />
      <Sticker at={w(286, 3105)} text="15 SAAL BAAD · LOAN ₹0" top={1180} />
    </SceneBlock>

    {/* 22. Verma shocked */}
    <SceneBlock name="shock" from={S.shock[0]} to={S.shock[1]}>
      <BankBG from={S.shock[0]} />
      <Person {...VERMA} x={720} feet={1250} h={600} pose="shrug" mouth="o" worried />
      <Counter from={S.shock[0]} />
      <Bubble at={w(303, 3270)} text={"MOHAN, POORA SAAL\nBEWAKOOF BANAYA?"} x={90} y={540} size={54} />
    </SceneBlock>

    {/* 23. Keys on the table */}
    <SceneBlock name="keys" from={S.keys[0]} to={S.keys[1]}>
      <BankBG from={S.keys[0]} />
      <Person {...VERMA} x={760} feet={1250} h={540} pose="stand" mouth="o" />
      <Counter from={S.keys[0]} />
      <Person {...MOHAN} x={300} feet={1440} h={640} pose="point" mouth="grin" />
      <Bubble at={w(312, 3390)} text="🔑" x={560} y={860} size={80} />
    </SceneBlock>

    {/* 24. Flashback: he laughed, the notice was behind him */}
    <SceneBlock name="flash" from={S.flash[0]} to={S.flash[1]}>
      <BankBG from={S.flash[0]} dim />
      <Person {...VERMA} x={640} feet={1250} h={520} pose="shrug" mouth="grin" />
      <Counter from={S.flash[0]} />
      <Person {...MOHAN} x={260} feet={1440} h={600} pose="stand" mouth="flat" />
      <Sticker at={S.flash[0] + 2} text="EK SAAL PEHLE..." top={380} />
      <Spot at={w(337, 3639)} />
    </SceneBlock>

    {/* 25. The notice */}
    <SceneBlock name="notice" from={S.notice[0]} to={S.notice[1]}>
      <AbsoluteFill style={{ background: "#B07A45" }} />
      <Paper at={S.notice[0]} x={120} y={460} w={840} rot={-2} tone="#FFF8D6" title="📌 NOTICE">
        <div style={{ fontFamily: DISPLAY, fontSize: 84, color: RED, lineHeight: 1.05 }}>PREMISES REQUIRED</div>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 46, marginTop: 14 }}>Nayi branch ke liye</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 70, marginTop: 6, background: LIME, display: "inline-block", padding: "0 14px" }}>CORNER BUILDING</div>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 46, marginTop: 14 }}>Agle saal chahiye</div>
      </Paper>
    </SceneBlock>

    {/* 26. Landlord Mohan, tenant bank */}
    <SceneBlock name="tenant" from={S.tenant[0]} to={S.tenant[1]}>
      <BuildingBG from={S.tenant[0]} sign="BANK" owner />
      <Paper at={S.tenant[0] + 2} x={190} y={640} w={700} title="RENT AGREEMENT">
        <Row k="Malik" v="MOHAN" c={GREEN} big />
        <Row k="Kirayedaar" v="BANK" big />
      </Paper>
    </SceneBlock>

    {/* 27. CTA */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <AbsoluteFill style={{ background: INK }} />
      <Slam at={S.cta[0] + 2} text="Tumhari credit history?" top={520} size={84} sub="COMMENT KARO 👇" />
      <Person {...MOHAN} x={540} feet={1290} h={420} pose="wave" mouth="grin" at={S.cta[0] + 6} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 40, color: LIME }}>FOLLOW @the.paisa.plot</div>
    </SceneBlock>
  </>
);

const Sticker: React.FC<{ at: number; text: string; top: number }> = ({ at, text, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: `scale(${pop(f, at)}) rotate(-2deg)`, background: LIME, color: INK, border: `5px solid ${INK}`, borderRadius: 16, padding: "10px 26px", fontFamily: DISPLAY, fontSize: 52, boxShadow: `6px 6px 0 ${INK}` }}>{text}</div>
    </div>
  );
};
const StrikeWord: React.FC<{ at: number; text: string; top: number }> = ({ at, text, top }) => {
  const f = useCurrentFrame();
  if (f < at - 10) return null;
  const k = interpolate(f, [at, at + 8], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center" }}>
      <span style={{ position: "relative", fontFamily: DISPLAY, fontSize: 110, color: "#FFFFFF" }}>
        {text}
        <span style={{ position: "absolute", left: -10, top: "48%", height: 14, width: `${k * 110}%`, background: RED, borderRadius: 6, transform: "rotate(-5deg)" }} />
      </span>
    </div>
  );
};
const Door: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={60} y={820} width={360} height={620} fill="#FFF3D0" stroke={INK} strokeWidth={6} />
      <rect x={60} y={820} width={360 * (1 - 0.8 * k)} height={620} fill="#8A5A33" stroke={INK} strokeWidth={6} />
    </svg>
  );
};
const Spot: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle 190px at 905px 485px, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 85%, rgba(0,0,0,${0.62 * k}) 100%)` }}>
      <div style={{ position: "absolute", left: 770, top: 360, width: 270, height: 250, border: `8px solid ${LIME}`, borderRadius: 140, opacity: k }} />
    </AbsoluteFill>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.1 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    {Object.values(S).map(([a], i) => (i ? <Sfx key={i} at={a} name="whoosh" volume={0.35} /> : null))}
    <Sfx at={w(4, 33)} name="pop" volume={0.35} />
    <Sfx at={w(18, 195)} name="pop" volume={0.35} />
    <Sfx at={w(23, 246)} name="impact" volume={0.45} />
    <Sfx at={w(56, 609)} name="impact" volume={0.55} />
    <Sfx at={w(112, 1236)} name="impact" volume={0.45} />
    <Sfx at={w(141, 1512)} name="ding" volume={0.45} />
    <Sfx at={w(171, 1818)} name="glitch" volume={0.3} />
    <Sfx at={w(183, 1935)} name="impact" volume={0.5} />
    <Sfx at={w(241, 2574)} name="ding" volume={0.4} />
    <Sfx at={w(253, 2700)} name="impact" volume={0.5} />
    <Sfx at={w(265, 2895)} name="impact" volume={0.5} />
    <Sfx at={w(337, 3639)} name="riser" volume={0.3} />
    <Sfx at={S.notice[0]} name="impact" volume={0.5} />
  </>
);

const Handle: React.FC = () => (
  <div style={{ position: "absolute", left: 60, top: 250, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: INK, background: "rgba(255,255,255,0.75)", padding: "4px 12px", borderRadius: 8 }}>@the.paisa.plot</div>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Handle />
    <Captions />
    <Sounds />
  </ReelFrame>
);
