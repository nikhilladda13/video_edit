// Reel "pp-copper" (@the.paisa.plot): copper wire recycling business. Flow from the reference reel the user sent
// (01 story, 02 secret, 03 numbers, 04 model, comment COPPER); our own words, drawn visuals, sourced numbers (projects/pp-copper/script.md).
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { timing } from "../../timing";
import { DISPLAY, MONO, UI } from "../../paisaplot/Plot";
import words from "../../../public/reels/pp-copper/captions-v1.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-copper/vo.wav";
const W = (s: string, n = 0) => t.atText(s, 0, n);
const LAST = words[words.length - 1].end;
export const durationInFrames = Math.round((LAST + 0.9) * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.out(Easing.back(1.7));
const pop = (f: number, at: number) => interpolate(f, [at - 3, at + 7], [0, 1], { ...clamp, easing: back });
const grow = (f: number, at: number, d = 14) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const BG = "#111211", PAPER = "#F2EEE4", LIME = "#D8FF3E", CU = "#E0823A", CU2 = "#F6B26B", GREY = "#2A2C2A", RED = "#FF5A4E";

const S = {
  hook: [0, W("Bahar")],
  scrap: [W("Bahar"), W("sawaal")],
  who: [W("sawaal"), W("Yahi")],
  secret: [W("Yahi"), W("International")],
  ica: [W("International"), W("Isiliye")],
  buyers: [W("Isiliye"), W("asli")],
  cost: [W("asli"), W("Upar")],
  extra: [W("Upar"), W("maal")],
  model: [W("maal"), W("Poori", 1)],
  cta: [W("Poori", 1), durationInFrames],
} as const;

/* ---------------------------------------------------------------- building blocks */
const SECTIONS: [string, string, number][] = [["01", "STORY", 0], ["02", "SECRET", S.secret[0]], ["03", "NUMBERS", S.cost[0]], ["04", "MODEL", S.model[0]]];
const Tags: React.FC = () => {
  const f = useCurrentFrame();
  const cur = [...SECTIONS].reverse().find((s) => f >= s[2]) ?? SECTIONS[0];
  return (
    <div style={{ position: "absolute", top: 250, left: 60, width: 900, display: "flex", gap: 12, justifyContent: "center" }}>
      {SECTIONS.map((s) => {
        const on = s === cur;
        return (
          <div key={s[0]} style={{ padding: "8px 18px", borderRadius: 999, border: `2px solid ${on ? LIME : "#3A3D3A"}`, background: on ? LIME : "transparent",
            fontFamily: MONO, fontSize: 22, fontWeight: 700, color: on ? BG : "#8A8F88", letterSpacing: 1, transform: `scale(${on ? 1 + 0.08 * (1 - grow(f, s[2], 8)) : 1})` }}>
            {s[0]} {s[1]}
          </div>
        );
      })}
    </div>
  );
};

const Head: React.FC<{ at: number; top?: string; main: string; hi?: string }> = ({ at, top, main, hi }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top: 360, left: 60, width: 900, textAlign: "center", opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 30}px)` }}>
      {top ? <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 40, color: PAPER, marginBottom: 22, lineHeight: 1.1 }}>{top}</div> : null}
      <div style={{ fontFamily: DISPLAY, fontSize: 84, lineHeight: 1, color: PAPER, textTransform: "uppercase" }}>
        {main}{hi ? <> <span style={{ background: LIME, color: BG, padding: "0 14px", borderRadius: 10 }}>{hi}</span></> : null}
      </div>
    </div>
  );
};

/** The media card in the middle of every beat. */
const Card: React.FC<{ at: number; children: React.ReactNode; top?: number; h?: number }> = ({ at, children, top = 520, h = 620 }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", left: 90, top, width: 840, height: h, borderRadius: 34, background: "#1B1D1B", border: "3px solid #2E312E",
      boxShadow: "0 30px 60px rgba(0,0,0,0.5)", overflow: "hidden", transform: `scale(${0.85 + 0.15 * k}) translateY(${Math.sin(f / 22) * 4}px)`, opacity: Math.min(1, k * 1.5) }}>
      <div data-el="card" data-kind="content" style={{ position: "absolute", inset: 0 }} />
      <svg viewBox={`0 0 840 ${h}`} style={{ width: "100%", height: "100%" }}>{children}</svg>
    </div>
  );
};

const Label: React.FC<{ x: number; y: number; at: number; text: string; color?: string; ink?: string; size?: number }> = ({ x, y, at, text, color = LIME, ink = BG, size = 30 }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  const w = text.length * size * 0.62 + 36;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 2)}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={size * 0.8} fill={color} />
      <text x={0} y={size * 0.28} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={size} fill={ink}>{text}</text>
    </g>
  );
};

/** A tangle of wires: grey insulation with copper ends. */
const Wire: React.FC<{ d: string; k: number; color?: string; w?: number }> = ({ d, k, color = "#6B706A", w = 16 }) => (
  <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
);

const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 30 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={LIME} stroke={BG} strokeWidth={4} />
    <text y={r * 0.36} textAnchor="middle" fontFamily={DISPLAY} fontSize={r * 1.1} fill={BG}>₹</text>
  </g>
);

/* ---------------------------------------------------------------- scenes */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const k = grow(f, -4, 20);
  const money = W("andha");
  return (
    <>
      <Head at={-3} top="Copper wire recycling =" main="ANDHA" hi="PAISA" />
      <Card at={-3}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Wire key={i} k={k} color={i % 2 ? "#5E635D" : "#777C76"} w={18}
            d={`M ${120 + i * 30} ${520 - i * 10} C ${260 + i * 40} ${200 + i * 30}, ${520 - i * 30} ${600 - i * 40}, ${700 - i * 20} ${260 + i * 50}`} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={700 - i * 20} cy={260 + i * 50} r={10 * k} fill={CU} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = money + i * 4;
          const y = interpolate(f, [a, a + 40], [560, 120 + (i % 3) * 40], { ...clamp, easing: Easing.out(Easing.cubic) });
          return f >= a ? <Coin key={i} x={180 + i * 100} y={y} r={34} /> : null;
        })}
      </Card>
    </>
  );
};

const Scrap: React.FC = () => {
  const f = useCurrentFrame();
  const at = S.scrap[0];
  const k = grow(f, at, 18);
  return (
    <>
      <Head at={at} main="BAHAR SE:" hi="KABAAD" />
      <Card at={at}>
        {/* pile */}
        <path d={`M 80 560 Q 420 ${560 - 330 * k} 760 560 Z`} fill="#2C2F2C" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <Wire key={i} k={k} w={12} color={["#6B706A", "#80857F", "#555A54"][i % 3]}
            d={`M ${140 + i * 70} 540 C ${200 + i * 60} ${300 - (i % 3) * 30}, ${300 + i * 50} ${420}, ${200 + i * 70} ${330 + (i % 2) * 60}`} />
        ))}
        {/* cable roll */}
        <g transform={`translate(640 300) rotate(${f * 2})`} opacity={pop(f, W("cable"))}>
          <circle r={80} fill="none" stroke="#7D827C" strokeWidth={30} />
          <circle r={40} fill="none" stroke="#5A5F59" strokeWidth={14} />
        </g>
        {/* winding coil */}
        <g transform="translate(200 250)" opacity={pop(f, W("winding"))}>
          {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={0} cy={i * 18 - 45} rx={70} ry={16} fill="none" stroke={CU} strokeWidth={8} />)}
        </g>
        <Label x={260} y={110} at={W("wire", 1)} text="WIRE" color={PAPER} />
        <Label x={640} y={110} at={W("cable")} text="CABLE" color={PAPER} />
        <Label x={210} y={400} at={W("winding")} text="MOTOR WINDING" color={PAPER} size={26} />
      </Card>
    </>
  );
};

/** Cable cross-section: insulation peels back, copper core glows. */
const Inside: React.FC = () => {
  const f = useCurrentFrame();
  const at = W("andar");
  const peel = grow(f, at, 16);
  const glow = grow(f, W("chamakta"), 12);
  return (
    <g>
      <rect x={60} y={250} width={720} height={120} rx={60} fill="#6B706A" />
      <rect x={60 + 520 * peel} y={250} width={720 - 520 * peel} height={120} rx={60} fill="#6B706A" />
      <rect x={60} y={268} width={660} height={84} rx={42} fill={CU} opacity={peel} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1={80 + i * 90} y1={276} x2={120 + i * 90} y2={344} stroke={CU2} strokeWidth={6} opacity={peel} />)}
      <rect x={60} y={268} width={660} height={84} rx={42} fill="none" stroke={CU2} strokeWidth={4} opacity={peel} style={{ filter: `drop-shadow(0 0 ${30 * glow}px ${CU2})` }} />
      {[0, 1, 2].map((i) => {
        const a = W("chamakta") + i * 5;
        const s = interpolate(f, [a, a + 10, a + 20], [0, 1.2, 0], clamp);
        return <path key={i} transform={`translate(${200 + i * 220} ${230}) scale(${s})`} d="M0 -30 L8 -8 L30 0 L8 8 L0 30 L-8 8 L-30 0 L-8 -8 Z" fill={LIME} />;
      })}
    </g>
  );
};

const Who: React.FC = () => {
  const f = useCurrentFrame();
  const at = S.who[0];
  return (
    <>
      <Head at={at} main="YE COPPER" hi="KHARIDTA KAUN?" />
      <Card at={at}>
        <Inside />
        <g transform={`translate(420 500) scale(${pop(f, W("kaun"))})`}>
          <circle r={70} fill={LIME} />
          <text y={36} textAnchor="middle" fontFamily={DISPLAY} fontSize={110} fill={BG}>?</text>
        </g>
      </Card>
    </>
  );
};

/** Melt loop: bar -> fire -> bar, the counter climbs, the quality bar never drops. */
const Secret: React.FC = () => {
  const f = useCurrentFrame();
  const at = S.secret[0];
  const loops = Math.min(10, Math.max(1, Math.floor((f - W("pighlao")) / 6) + 1));
  const melting = f >= W("pighlao");
  const flame = 1 + 0.15 * Math.sin(f / 3);
  return (
    <>
      <Head at={at} top="Secret:" main="QUALITY" hi="KABHI NAHI GIRTI" />
      <Card at={at}>
        <g transform="translate(220 260)">
          <circle r={150} fill="none" stroke="#3A3D3A" strokeWidth={10} strokeDasharray="20 16" transform={`rotate(${f * 3})`} />
          <rect x={-90} y={-36} width={180} height={72} rx={12} fill={CU} transform={`scale(${melting ? 1 - 0.25 * Math.abs(Math.sin(f / 8)) : 1} 1)`} />
          <g transform={`translate(0 105) scale(${melting ? flame : 0})`}>
            <path d="M0 -60 C 30 -20 40 0 30 25 C 20 45 -20 45 -30 25 C -40 0 -30 -20 0 -60 Z" fill="#FF7A2E" />
            <path d="M0 -30 C 15 -8 18 5 12 18 C 6 28 -6 28 -12 18 C -18 5 -15 -8 0 -30 Z" fill="#FFD04A" />
          </g>
        </g>
        <text x={220} y={500} textAnchor="middle" fontFamily={DISPLAY} fontSize={64} fill={PAPER} opacity={melting ? 1 : 0}>{loops}x PIGHLAYA</text>
        <text x={620} y={150} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#9AA096">QUALITY</text>
        <rect x={570} y={180} width={100} height={360} rx={18} fill="#2A2C2A" />
        <rect x={570} y={180 + 360 * (1 - grow(f, at + 6, 20))} width={100} height={360 * grow(f, at + 6, 20)} rx={18} fill={LIME} />
        <text x={620} y={590} textAnchor="middle" fontFamily={DISPLAY} fontSize={56} fill={LIME}>100%</text>
        <Label x={620} y={110} at={W("girti")} text="SAME!" />
      </Card>
    </>
  );
};

const Ica: React.FC = () => {
  const f = useCurrentFrame();
  const at = S.ica[0];
  const bar = (x: number, label: string, a: number, color: string) => {
    const k = grow(f, a, 16);
    return (
      <g>
        <rect x={x} y={470 - 300 * k} width={200} height={300 * k} rx={20} fill={color} />
        <text x={x + 100} y={530} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={PAPER}>{label}</text>
      </g>
    );
  };
  return (
    <>
      <Head at={at} main="RECYCLED =" hi="KHADAAN WALA" />
      <Card at={at}>
        {bar(140, "RECYCLED", W("recycled"), CU)}
        {bar(500, "KHADAAN", W("khadaan"), CU2)}
        <g transform={`translate(420 300) scale(${pop(f, W("farq"))})`}>
          <circle r={62} fill={LIME} />
          <text y={30} textAnchor="middle" fontFamily={DISPLAY} fontSize={90} fill={BG}>=</text>
        </g>
        <Label x={420} y={90} at={W("farq")} text="KOI FARQ NAHI" />
        <text x={420} y={585} textAnchor="middle" fontFamily={MONO} fontSize={22} fill="#8A8F88" opacity={grow(f, at, 10)}>Source: International Copper Association</text>
      </Card>
    </>
  );
};

const Buyers: React.FC = () => {
  const f = useCurrentFrame();
  const at = S.buyers[0];
  const pct = W("30%");
  const k = grow(f, pct, 24);
  const items: [string, number, string][] = [["BRASS", W("brass"), "M -40 30 L 0 -40 L 40 30 Z"], ["BARTAN", W("bartan"), "M -50 -10 L 50 -10 L 35 40 L -35 40 Z"], ["SCRAP COPPER", W("scrap"), "M -50 -20 L 50 -20 L 50 20 L -50 20 Z"]];
  return (
    <>
      <Head at={at} main="KHARIDAAR" hi="LINE MEIN" />
      <Card at={at}>
        {f < pct - 6
          ? items.map(([lab, a, d], i) => (
              <g key={lab} transform={`translate(${150 + i * 270} 300) scale(${pop(f, a)})`}>
                <circle r={100} fill="#262826" stroke={i === 2 ? LIME : CU} strokeWidth={6} />
                <path d={d} fill={i === 2 ? LIME : CU} />
                <text y={160} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={i === 2 ? 26 : 32} fill={PAPER}>{lab}</text>
              </g>
            ))
          : (
            <g>
              <circle cx={420} cy={290} r={180} fill="none" stroke="#2E312E" strokeWidth={50} />
              <circle cx={420} cy={290} r={180} fill="none" stroke={LIME} strokeWidth={50} pathLength={100} strokeDasharray={`${30 * k} 100`} transform="rotate(-90 420 290)" />
              <text x={420} y={310} textAnchor="middle" fontFamily={DISPLAY} fontSize={120} fill={PAPER}>{Math.round(30 * k)}%+</text>
              <text x={420} y={540} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={30} fill={PAPER}>duniya ki copper zaroorat recycling se</text>
              <text x={420} y={588} textAnchor="middle" fontFamily={MONO} fontSize={20} fill="#8A8F88">Source: International Copper Association</text>
            </g>
          )}
      </Card>
    </>
  );
};

const StatCard: React.FC<{ at: number; top: number; big: string; small: string; sub: string; accent?: string }> = ({ at, top, big, small, sub, accent = LIME }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top, width: 840, height: 220, borderRadius: 30, background: "#1B1D1B", border: `3px solid ${accent}`,
      display: "flex", alignItems: "center", gap: 30, padding: "0 40px", boxSizing: "border-box", transform: `scale(${k})`, opacity: Math.min(1, k * 1.6) }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 104, color: accent, lineHeight: 1, whiteSpace: "nowrap" }}>{big}</div>
      <div>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 38, color: PAPER }}>{small}</div>
        <div style={{ fontFamily: MONO, fontSize: 24, color: "#9AA096", marginTop: 6 }}>{sub}</div>
      </div>
    </div>
  );
};

const Cost: React.FC = () => {
  const at = S.cost[0];
  return (
    <>
      <Head at={at} main="SHURU KARNE KA" hi="KHARCHA?" />
      <StatCard at={W("Chhoti")} top={540} big="₹3.5L" small="Mini wire granulator" sub="se listed · IndiaMART" />
      <StatCard at={W("300")} top={800} big="₹14.5L" small="300 kg / ghanta machine" sub="listed price · IndiaMART" accent={CU2} />
    </>
  );
};

const Extra: React.FC = () => {
  const f = useCurrentFrame();
  const at = S.extra[0];
  const rows: [string, number][] = [["Granulator machine", at], ["Working capital (scrap ke liye)", W("working")], ["Pollution Board permission", W("Pollution")]];
  return (
    <>
      <Head at={at} main="CHECKLIST" hi="✓" />
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top: 540, width: 840, borderRadius: 30, background: "#1B1D1B", border: "3px solid #2E312E", padding: "34px 40px", boxSizing: "border-box",
        display: "flex", flexDirection: "column", gap: 30, opacity: Math.min(1, pop(f, at) * 1.5) }}>
        {rows.map(([lab, a]) => {
          const k = pop(f, a);
          return (
            <div key={lab} style={{ display: "flex", alignItems: "center", gap: 24, opacity: 0.3 + 0.7 * Math.min(1, k) }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: f >= a ? LIME : "#2A2C2A", display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: DISPLAY, fontSize: 48, color: BG, transform: `scale(${f >= a ? k : 1})` }}>{f >= a ? "✓" : ""}</div>
              <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 40, color: PAPER }}>{lab}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};

const Model: React.FC = () => {
  const f = useCurrentFrame();
  const at = S.model[0];
  const src: [string, number][] = [["KABAADI", W("Kabaadi")], ["ELECTRICIAN", W("electrician")], ["DEMOLITION", W("building")]];
  const flow = (f - at) / 30;
  return (
    <>
      <Head at={at} main="MAAL" hi="KAHAN SE?" />
      <Card at={at}>
        {src.map(([lab, a], i) => {
          const y = 120 + i * 180;
          const k = grow(f, a, 12);
          return (
            <g key={lab}>
              <g transform={`translate(160 ${y}) scale(${pop(f, a)})`}>
                <rect x={-130} y={-50} width={260} height={100} rx={24} fill="#262826" stroke={PAPER} strokeWidth={4} />
                <text y={12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={PAPER}>{lab}</text>
              </g>
              <line x1={300} y1={y} x2={300 + 260 * k} y2={300 + (y - 300) * (1 - k)} stroke={CU} strokeWidth={8} strokeDasharray="18 14" strokeDashoffset={-flow * 60} />
            </g>
          );
        })}
        <g transform={`translate(660 300) scale(${pop(f, W("electrician"))})`}>
          <rect x={-120} y={-110} width={240} height={220} rx={30} fill={LIME} />
          <path d="M -70 50 L -70 -20 L -30 -50 L -30 -20 L 10 -50 L 10 -20 L 50 -50 L 50 50 Z" fill={BG} />
          <text y={90} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={BG}>TUMHARI UNIT</text>
        </g>
      </Card>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const at = S.cta[0];
  const fol = W("follow");
  const typed = W("COPPER", 8);
  const dm = W("DM");
  const n = Math.max(0, Math.min(6, Math.floor((f - typed) / 3)));
  const click = fol + 8;
  return (
    <>
      <Head at={at} main="POORI" hi="GUIDE CHAHIYE?" />
      {/* guide card */}
      <div style={{ position: "absolute", left: 330, top: 500, width: 420, height: 300, borderRadius: 26, background: LIME, transform: `rotate(${-4 + Math.sin(f / 13) * 2}deg) scale(${pop(f, at)})`,
        boxShadow: "0 30px 60px rgba(0,0,0,0.5)", padding: 30, boxSizing: "border-box" }}>
        <div data-el="card" data-kind="content" style={{ position: "absolute", inset: 0 }} />
        <div style={{ fontFamily: MONO, fontSize: 22, color: BG, fontWeight: 700 }}>PAISA PLOT · GUIDE</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 64, color: BG, lineHeight: 1, marginTop: 14 }}>COPPER<br />RECYCLING</div>
        <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: BG, marginTop: 12 }}>machine · licence · maal · kharidaar</div>
      </div>
      {/* follow button */}
      <div style={{ position: "absolute", left: 190, top: 860, width: 700, height: 130, borderRadius: 28, background: PAPER, display: "flex", alignItems: "center", gap: 24, padding: "0 30px", boxSizing: "border-box",
        transform: `scale(${pop(f, fol)})` }}>
        <div data-el="card" data-kind="content" style={{ position: "absolute", inset: 0 }} />
        <div style={{ width: 80, height: 80, borderRadius: 40, background: LIME, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 26, color: BG, lineHeight: 0.9, textAlign: "center" }}>paisa<br />plot.</div>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 34, color: BG }}>the.paisa.plot</div>
        <div style={{ marginLeft: "auto", padding: "12px 26px", borderRadius: 14, background: f >= click ? "#DDD" : "#0095F6", fontFamily: UI, fontWeight: 800, fontSize: 30, color: f >= click ? BG : "#fff",
          transform: `scale(${f >= click ? interpolate(f, [click, click + 4, click + 8], [1, 0.9, 1], clamp) : 1})` }}>{f >= click ? "Following ✓" : "Follow"}</div>
      </div>
      {/* comment box */}
      <div style={{ position: "absolute", left: 190, top: 1040, width: 700, height: 110, borderRadius: 55, background: "#1B1D1B", border: `3px solid ${LIME}`, display: "flex", alignItems: "center", padding: "0 34px",
        boxSizing: "border-box", transform: `scale(${pop(f, W("comment"))})` }}>
        <div data-el="pill" data-kind="content" style={{ position: "absolute", inset: 0 }} />
        <span style={{ fontFamily: UI, fontWeight: 800, fontSize: 40, color: PAPER }}>{"COPPER".slice(0, n)}</span>
        <span style={{ width: 4, height: 46, background: LIME, marginLeft: 4, opacity: Math.floor(f / 8) % 2 }} />
        <span style={{ marginLeft: "auto", fontFamily: UI, fontWeight: 800, fontSize: 28, color: LIME, opacity: grow(f, dm, 8) }}>guide DM mein 📩</span>
      </div>
    </>
  );
};

/* ---------------------------------------------------------------- captions + sound */
const KEY = /^(copper|andha|paisa|kabaad|wire|cable|winding|andar|chamakta|kaun|secret|quality|girti|pighlao|farq|recycled|khadaan|brass|bartan|scrap|30%|recycling|kharcha|granulator|3\.5|lakh|300|14\.5|working|capital|pollution|board|permission|maal|kabaadi|electrician|contractor|guide|follow|comment|dm)$/i;
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  if (f >= S.cta[0]) return null;
  let cur = -1;
  for (let i = 0; i < words.length; i++) { if (words[i].start <= s) cur = i; else break; }
  if (cur < 0) return null;
  const s0 = Math.floor(cur / 3) * 3;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1330, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 12, whiteSpace: "nowrap" }}>
      {words.slice(s0, s0 + 3).map((x, i) => {
        const on = s0 + i === cur;
        const clean = x.word.replace(/[^\w%.]/g, "").replace(/\.+$/, "");
        const key = KEY.test(clean);
        return (
          <span key={i} style={{ fontFamily: DISPLAY, fontSize: 64, textTransform: "uppercase", padding: "0 12px", borderRadius: 10, color: on ? BG : key ? LIME : PAPER,
            background: on ? LIME : "transparent", opacity: s0 + i <= cur ? 1 : 0.4 }}>{x.word.replace(/[,!?:]+$/, "").replace(/\.+$/, "")}</span>
        );
      })}
    </div>
  );
};

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/pulse.wav" volume={0.1} total={durationInFrames} />
    <Sfx at={0} name="impact" />
    <Sfx at={W("andha")} name="ding" />
    {Object.values(S).slice(1).map((s, i) => <Sfx key={i} at={s[0]} name="whoosh" />)}
    <Sfx at={W("chamakta")} name="ding" />
    <Sfx at={W("kaun")} name="pop" />
    <Sfx at={W("girti")} name="impact" />
    <Sfx at={W("farq")} name="pop" />
    <Sfx at={W("30%")} name="riser" />
    <Sfx at={W("Chhoti")} name="pop" />
    <Sfx at={W("300")} name="pop" />
    <Sfx at={W("working")} name="click" />
    <Sfx at={W("Pollution")} name="click" />
    <Sfx at={W("follow") + 8} name="click" />
    <Sfx at={W("DM")} name="ding" />
  </>
);

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BG }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(#252725 2px, transparent 2px)", backgroundSize: "36px 36px", backgroundPosition: `0 ${f * 0.6}px`, opacity: 0.8 }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 40% at 50% 55%, ${CU}22, transparent 70%)` }} />
    </AbsoluteFill>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Bg />
    <Tags />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    <SceneBlock name="scrap" from={S.scrap[0]} to={S.scrap[1]}><Scrap /></SceneBlock>
    <SceneBlock name="who" from={S.who[0]} to={S.who[1]}><Who /></SceneBlock>
    <SceneBlock name="secret" from={S.secret[0]} to={S.secret[1]}><Secret /></SceneBlock>
    <SceneBlock name="ica" from={S.ica[0]} to={S.ica[1]}><Ica /></SceneBlock>
    <SceneBlock name="buyers" from={S.buyers[0]} to={S.buyers[1]}><Buyers /></SceneBlock>
    <SceneBlock name="cost" from={S.cost[0]} to={S.cost[1]}><Cost /></SceneBlock>
    <SceneBlock name="extra" from={S.extra[0]} to={S.extra[1]}><Extra /></SceneBlock>
    <SceneBlock name="model" from={S.model[0]} to={S.model[1]}><Model /></SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}><Cta /></SceneBlock>
    <Captions />
    <Sounds />
  </ReelFrame>
);
