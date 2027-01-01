// Reel "od-xi-no-indian" (@odds._.decoded): World Test XI 2026 by Vaughan & Waugh, not one Indian.
// v2 (1 Jan 2027): 1:1 with reference DhmoOA2uPIz: full-screen clean footage, big mid-screen captions (keyword
// yellow), one clip per named player, and the reference graphics (XI card, parking swap, balloons, bowling
// lanes, matchbox). Clips: user's reel-v2 (+3 from the reference) with burned text removed (clips/*.mp4).
import React from "react";
import { AbsoluteFill, Easing, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Img } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll, Sfx, type SfxName } from "../../motion";
import words from "../../../public/reels/od-xi-no-indian/captions.words.json";

const FONT = loadFont("normal", { weights: ["700", "800", "900"] }).fontFamily;
export const AUDIO = "reels/od-xi-no-indian/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const VO_END = W[W.length - 1].end;
export const durationInFrames = Math.round((VO_END + 1.2) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 9) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const w = (i: number) => W[i].start;

const NAVY = "#1B2340", RED = "#E03A3E", YEL = "#FFD23F", INK = "#1E2433";
const SHADOW = "0 6px 0 rgba(0,0,0,.35), 0 0 30px rgba(0,0,0,.55)";

const T = {
  xi: w(8), notone: w(17), indian: w(19), vaughan: w(22), waugh: w(25),
  names: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 41].map(w), almost: w(42), wanted: w(46), rahul: w(49),
  but: w(52), head: w(57), two: w(59), padikkal: w(66), avg: w(69), more: w(70), suthar: w(77), debut: w(82),
  w23: w(85), t3: w(89), jansen: w(91), w24: w(96), in7: w(97), fair: w(99), five: w(105), butif: w(109),
  who: w(119), cR: w(122), cP: w(123), cS: w(125), leaving: w(126), comment: w(132),
};

// ---------- timeline: footage clips and graphic scenes ----------
type Clip = { a: number; b: number; src: string; rate?: number };
const N = T.names;
const CLIPS: Clip[] = [
  { a: 0, b: w(7) - 0.07, src: "celeb", rate: 0.42 },
  { a: w(7) - 0.07, b: w(8) - 0.03, src: "fans", rate: 0.72 },
  { a: w(22) - 0.08, b: w(30) - 0.12, src: "vaughan", rate: 0.68 },
  { a: w(30) - 0.12, b: N[1], src: "head", rate: 0.6 },
  { a: N[1], b: N[2], src: "ackerman" }, { a: N[2], b: N[3], src: "nicholls" }, { a: N[3], b: N[4], src: "root" },
  { a: N[4], b: N[5], src: "dinusha" }, { a: N[5], b: N[6], src: "phillips", rate: 0.6 }, { a: N[6], b: N[7], src: "blundell" },
  { a: N[7], b: N[8], src: "jansen" }, { a: N[8], b: N[9], src: "robinson" }, { a: N[9], b: N[10], src: "starc" },
  { a: N[10], b: w(42) - 0.06, src: "abbas" },
  { a: w(42) - 0.06, b: w(46) - 0.07, src: "rahul", rate: 0.52 },
  { a: w(59) - 0.06, b: w(66) - 0.04, src: "padikkal", rate: 0.44 },
  { a: w(77) - 0.1, b: w(85) - 0.1, src: "suthar", rate: 0.55 },
  { a: w(109) - 0.05, b: w(115) - 0.03, src: "fans2", rate: 0.6 },
  { a: w(115) - 0.03, b: w(122) - 0.1, src: "arms", rate: 0.4 },
  { a: w(122) - 0.1, b: w(123) - 0.06, src: "rahul2", rate: 0.7 }, { a: w(123) - 0.06, b: w(125) - 0.07, src: "padikkal2", rate: 0.77 }, { a: w(125) - 0.07, b: w(126) - 0.06, src: "suthar2", rate: 0.9 },
];
const G = { xi: [w(8) - 0.03, w(22) - 0.08], park: [w(46) - 0.07, w(59) - 0.06], balloon: [w(66) - 0.04, w(77) - 0.1], lanes: [w(85) - 0.1, w(99) - 0.08], match: [w(99) - 0.08, w(109) - 0.05], end: [w(126) - 0.06, END / 30] };

const DUR: Record<string, number> = { celeb: 0.83, fans: 0.8, vaughan: 1.5, head: 0.55, ackerman: 0.5, nicholls: 0.5, root: 0.5, dinusha: 0.5, phillips: 0.22, blundell: 0.5, jansen: 0.75, robinson: 0.75, starc: 0.5, abbas: 0.5, rahul: 0.6, padikkal: 0.8, suthar: 1.65, fans2: 0.8, arms: 0.83, rahul2: 0.5, padikkal2: 0.5, suthar2: 0.5 };
const rateOf = (c: Clip) => Math.min(1, (DUR[c.src] - 0.04) / (c.b - c.a + 0.05));
const Footage: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {CLIPS.map((c, i) => {
        const a = F(c.a), b = F(c.b);
        if (f < a - 1 || f >= b) return null;
        const z = 1 + (f - a) * 0.0012;
        return (
          <Sequence key={i} from={a} durationInFrames={b - a} layout="none">
            <AbsoluteFill style={{ background: "#000" }}>
              <OffthreadVideo src={staticFile(`reels/od-xi-no-indian/clips/${c.src}.mp4`)} playbackRate={rateOf(c)} muted
                style={{ width: 1080, height: 1920, objectFit: "cover", transform: `scale(${z})` }} />
              <AbsoluteFill style={{ background: "linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.45) 75%,rgba(0,0,0,.2))" }} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </>
  );
};

// Light grid stage with vignette, like the reference.
const Stage: React.FC<{ children: React.ReactNode; win: number[] }> = ({ children, win }) => {
  const f = useCurrentFrame();
  if (f < F(win[0]) || f >= F(win[1])) return null;
  return (
    <AbsoluteFill style={{ background: "#F4F4F2" }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.055) 2px,transparent 2px),linear-gradient(90deg,rgba(0,0,0,.055) 2px,transparent 2px)", backgroundSize: "54px 54px" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0) 45%, rgba(0,0,0,.22) 100%)" }} />
      {children}
    </AbsoluteFill>
  );
};

// ---------- captions (reference style: 1-3 big words, keyword yellow) ----------
const KEY = /^(2026|NOT|ONE|Indian|Vaughan|Waugh|almost|KL|Rahul|Travis|Head|two|Indians|Padikkal|97\.60|XI|Suthar|June|23|3|Tests|Jansen|24|7|FIVE|who|leaving|Comment|Test|single)/i;
const NAMEIDX = new Set([30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 41]);
const chunks: number[][] = (() => {
  const out: number[][] = []; let cur: number[] = [];
  W.forEach((x, i) => {
    cur.push(i);
    const endP = /[.,?!…]$/.test(x.word) || NAMEIDX.has(i) || cur.length >= 3;
    if (endP) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
})();
const inGraphic = (t: number) => Object.values(G).some(([a, b]) => t >= a && t < b);
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  if (inGraphic(t)) return null;
  const ci = chunks.findIndex((c) => W[c[0]].start <= t && (chunks[chunks.indexOf(c) + 1] ? t < W[chunks[chunks.indexOf(c) + 1][0]].start : t < VO_END + 0.5));
  if (ci < 0) return null;
  const c = chunks[ci];
  const p = pop(f, F(W[c[0]].start), 6);
  const isName = c.length === 1 && NAMEIDX.has(c[0]);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1180, height: 340, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: isName ? 120 : 96, lineHeight: 1.02, letterSpacing: -2, textShadow: SHADOW, transform: `scale(${0.75 + 0.25 * p})`, textTransform: isName ? "none" : "uppercase" }}>
        {c.map((i) => {
          const wd = W[i].word.replace(/[,]$/, "");
          const on = W[i].start <= t + 0.02;
          const key = isName || KEY.test(wd.replace(/[^A-Za-z0-9.]/g, ""));
          return <span key={i} style={{ color: key ? YEL : "#fff", opacity: on ? 1 : 0, marginRight: 22, display: "inline-block" }}>{wd}</span>;
        })}
      </div>
    </div>
  );
};

// ---------- XI card ----------
const TEAM = [
  ["HEAD", "#F5B800"], ["ACKERMAN", "#1E9E55"], ["NICHOLLS", "#151515"], ["ROOT", "#D7263D"],
  ["DINUSHA", "#6C3FB5"], ["PHILLIPS", "#151515"], ["BLUNDELL", "#151515"], ["JANSEN", "#1E9E55"],
  ["ROBINSON", "#D7263D"], ["STARC", "#F5B800"], ["ABBAS", "#138A4A"],
] as const;
const Person: React.FC<{ c: string; size: number }> = ({ c, size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="0" y="0" width="100" height="100" rx="14" fill={c} />
    <circle cx="50" cy="38" r="17" fill="#fff" />
    <path d="M18 92 C20 66 36 58 50 58 C64 58 80 66 82 92 Z" fill="#fff" />
  </svg>
);
const XICard: React.FC<{ at: number; hiIdx?: number }> = ({ at, hiIdx }) => {
  const f = useCurrentFrame();
  const p = pop(f, F(at), 12);
  return (
    <div style={{ width: 860, background: "#fff", borderRadius: 34, boxShadow: "0 30px 70px rgba(0,0,0,.22)", padding: "0 0 34px", transform: `translateY(${(1 - p) * 300}px) scale(${0.85 + 0.15 * p})`, opacity: p, overflow: "hidden" }}>
      <div style={{ background: NAVY, color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 46, textAlign: "center", padding: "20px 0" }}>WORLD TEST XI 2026</div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "26px 30px", padding: "34px 40px 0" }}>
        {TEAM.map(([n, c], i) => {
          const q = pop(f, F(at + 0.25 + i * 0.07), 8);
          const hi = hiIdx === i;
          return (
            <div key={n} style={{ width: 160, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${q})`, opacity: q }}>
              <div style={{ borderRadius: 18, boxShadow: hi ? `0 0 0 8px ${RED}` : "none" }}><Person c={c} size={132} /></div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: INK, marginTop: 8 }}>{n}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
const SceneXI: React.FC = () => {
  const f = useCurrentFrame();
  const inA = F(T.xi + 1.2), rej = F(T.notone - 0.15);
  const fly = ease(f, inA, 14), out = ease(f, rej, 12);
  const st = pop(f, F(T.notone), 10), st2 = pop(f, F(T.indian), 10);
  return (
    <Stage win={G.xi}>
      <div style={{ position: "absolute", top: 400, left: 110 }}><XICard at={G.xi[0]} /></div>
      <div style={{ position: "absolute", left: 470, top: 770, transform: `translate(${(1 - fly) * 700 + out * 760}px, ${out * -120}px) rotate(${out * 30}deg)`, opacity: fly * (1 - out * 0.3) }}>
        <div style={{ width: 150, padding: 10, background: "#fff", borderRadius: 18, boxShadow: "0 20px 40px rgba(0,0,0,.3)", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Person c="#1F6FE0" size={128} /><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 24, color: INK }}>INDIA</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1330, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 110, lineHeight: 1, letterSpacing: -2 }}>
        <div style={{ color: NAVY, opacity: st, transform: `scale(${0.6 + 0.4 * st})` }}>NOT ONE</div>
        <div style={{ color: RED, opacity: st2, transform: `scale(${0.6 + 0.4 * st2})` }}>INDIAN</div>
      </div>
    </Stage>
  );
};

// ---------- opener parking ----------
const Car: React.FC<{ c: string; label: string }> = ({ c, label }) => (
  <svg width="230" height="400" viewBox="0 0 230 400">
    <rect x="15" y="10" width="200" height="380" rx="70" fill={c} />
    <rect x="40" y="70" width="150" height="80" rx="24" fill="#CFE6FF" opacity=".9" />
    <rect x="40" y="270" width="150" height="60" rx="22" fill="#CFE6FF" opacity=".75" />
    <rect x="50" y="165" width="130" height="95" rx="16" fill="rgba(255,255,255,.18)" />
    <rect x="0" y="95" width="20" height="60" rx="8" fill="#222" /><rect x="210" y="95" width="20" height="60" rx="8" fill="#222" />
    <rect x="0" y="260" width="20" height="60" rx="8" fill="#222" /><rect x="210" y="260" width="20" height="60" rx="8" fill="#222" />
    <text x="115" y="226" textAnchor="middle" fontFamily="Montserrat" fontWeight="900" fontSize="38" fill="#fff">{label}</text>
  </svg>
);
const ScenePark: React.FC = () => {
  const f = useCurrentFrame();
  const inR = ease(f, F(G.park[0]), 22);
  const outR = interpolate(f, [F(T.but - 0.2), F(T.but + 0.6)], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const inH = ease(f, F(T.but + 0.7), 20);
  return (
    <Stage win={G.park}>
      <div style={{ position: "absolute", left: 190, top: 420, width: 700, height: 1000, background: "#3A3F55", borderRadius: 40, boxShadow: "0 30px 60px rgba(0,0,0,.3)", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 70, color: YEL }}>OPENER</div>
        <div style={{ position: "absolute", left: 180, top: 160, width: 340, height: 540, borderLeft: "12px solid #fff", borderRight: "12px solid #fff", borderTop: "12px solid #fff" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 830, borderTop: "10px solid #fff" }} />
        <div style={{ position: "absolute", left: 235, top: 230, transform: `translateY(${(1 - inR) * 900 + outR * 900}px)` }}><Car c="#2F6FE4" label="RAHUL" /></div>
        <div style={{ position: "absolute", left: 235, top: 230, transform: `translateY(${(1 - inH) * 900}px)` }}><Car c="#1E9E55" label="HEAD" /></div>
      </div>
    </Stage>
  );
};

// ---------- balloons ----------
const Balloon: React.FC<{ c: string; size: number; label?: string; big?: string }> = ({ c, size, label, big }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: size * 1.6 }}>
    <div style={{ width: size, height: size * 1.12, borderRadius: "50% 50% 46% 46%", background: `radial-gradient(circle at 35% 30%, #fff8 0, ${c} 40%, ${c} 100%)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: size * 0.45, color: "#fff", boxShadow: "inset -10px -14px 0 rgba(0,0,0,.12)" }}>{big}</div>
    <div style={{ width: 3, height: size * 0.35, background: "#8A8F99" }} />
    <div style={{ width: size * 0.22, height: size * 0.16, background: "#8B5A2B", borderRadius: 4 }} />
    {label ? <div style={{ marginTop: 6, fontFamily: FONT, fontWeight: 800, fontSize: Math.max(20, size * 0.2), color: INK }}>{label}</div> : null}
  </div>
);
const SceneBalloons: React.FC = () => {
  const f = useCurrentFrame();
  const others: [string, string, number, number][] = [["HEAD", "#F5B800", 110, 1000], ["ACKERMAN", "#1E9E55", 250, 880], ["NICHOLLS", "#6E7480", 380, 960], ["ROOT", "#D7263D", 520, 900], ["DINUSHA", "#6C3FB5", 700, 800], ["PHILLIPS", "#6E7480", 790, 960], ["BLUNDELL", "#6E7480", 880, 1080]];
  const rise = interpolate(f, [F(T.padikkal), F(T.avg + 0.3)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ab = pop(f, F(T.more), 10);
  return (
    <Stage win={G.balloon}>
      {others.map(([n, c, x, y], i) => {
        const q = pop(f, F(G.balloon[0] + i * 0.08), 10);
        const bob = Math.sin((f + i * 11) / 16) * 10;
        return <div key={n} style={{ position: "absolute", left: x - 60, top: y + bob, transform: `scale(${q})`, opacity: q }}><Balloon c={c} size={80} label={n} /></div>;
      })}
      <div style={{ position: "absolute", left: 330, top: 1180 - 820 * rise }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Balloon c="#2F80ED" size={250} big={f >= F(T.avg) ? undefined : ""} />
          <div style={{ position: "absolute", top: 70, fontFamily: FONT, fontWeight: 900, fontSize: 110, color: "#fff", opacity: f >= F(T.avg) ? 1 : 0 }}><Roll text="97" at={F(T.avg)} /></div>
          <div style={{ marginTop: -60, background: RED, color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 44, padding: "6px 22px", borderRadius: 10 }}>PADIKKAL</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 92, color: NAVY, opacity: ab, transform: `scale(${0.6 + 0.4 * ab})`, letterSpacing: -2 }}>ABOVE THEM ALL</div>
    </Stage>
  );
};

// ---------- bowling lanes (wickets) ----------
const Lane: React.FC<{ name: string; n: number; a: number; b: number; tests: string; tAt: number; c: string }> = ({ name, n, a, b, tests, tAt, c }) => {
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [F(a), F(b)], [0, n], clamp));
  const started = f >= F(a);
  const hitPhase = ((f - F(a)) % 8) / 8;
  const ballY = started && k < n ? 860 - hitPhase * 760 : 900;
  const tg = pop(f, F(tAt), 8);
  return (
    <div style={{ position: "relative", width: 330, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, color: started ? INK : "#A0A4AC", marginBottom: 14 }}>{name}</div>
      <div style={{ position: "relative", width: 300, height: 900, background: "linear-gradient(90deg,#E8C48E,#F3D6A6 50%,#E8C48E)", borderRadius: 18, boxShadow: "0 20px 40px rgba(0,0,0,.18)", overflow: "hidden", opacity: started ? 1 : 0.5 }}>
        {Array.from({ length: 24 }).map((_, i) => {
          const gone = i < k;
          return <div key={i} style={{ position: "absolute", left: 24 + (i % 6) * 44, top: 30 + Math.floor(i / 6) * 60, width: 30, height: 46, borderRadius: "40% 40% 30% 30%", background: "#fff", border: "3px solid #D9D2C4", opacity: gone ? 0 : 1, transform: gone ? "translateY(-30px)" : "none" }} />;
        })}
        {started && k < n ? <div style={{ position: "absolute", left: 125, top: ballY, width: 50, height: 50, borderRadius: 25, background: RED, boxShadow: "inset -6px -6px 0 rgba(0,0,0,.2)" }} /> : null}
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 120, color: c, lineHeight: 1.1, opacity: started ? 1 : 0 }}>{k}</div>
      <div style={{ background: c, color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 34, padding: "4px 16px", borderRadius: 10, opacity: tg, transform: `scale(${tg})` }}>{tests}</div>
    </div>
  );
};
const SceneLanes: React.FC = () => (
  <Stage win={G.lanes}>
    <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 90 }}>
      <Lane name="SUTHAR" n={23} a={G.lanes[0] + 0.05} b={T.w23 + 0.9} tests="3 TESTS" tAt={T.t3} c={RED} />
      <Lane name="JANSEN" n={24} a={T.jansen} b={T.w24} tests="7 TESTS" tAt={T.in7} c={NAVY} />
    </div>
  </Stage>
);

// ---------- matchbox ----------
const SceneMatch: React.FC = () => {
  const f = useCurrentFrame();
  const jf = pop(f, F(T.five), 10);
  return (
    <Stage win={G.match}>
      <div style={{ position: "absolute", left: 250, top: 380, width: 580, height: 820 }}>
        <div style={{ position: "absolute", left: 40, right: 40, top: 0, height: 560, background: "#C79A5C", borderRadius: 20, boxShadow: "inset 0 0 0 12px #A97B3F" }} />
        {Array.from({ length: 5 }).map((_, i) => {
          const p = pop(f, F(G.match[0] + 0.15 + i * 0.28), 10);
          return (
            <div key={i} style={{ position: "absolute", left: 110 + i * 82, top: 40 + (1 - p) * -220, opacity: p, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 40, height: 52, borderRadius: "50% 50% 45% 45%", background: RED }} />
              <div style={{ width: 20, height: 420, background: "#F1DDB5", borderRadius: 6 }} />
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, height: 440, background: NAVY, borderRadius: 30, border: `10px solid ${YEL}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 60px rgba(0,0,0,.35)" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 120, color: "#fff", lineHeight: 1 }}>INDIA</div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: YEL }}>TEST MATCHES</div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 110, color: "#fff", lineHeight: 1 }}>2026</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1290, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, color: RED, opacity: jf, transform: `scale(${0.5 + 0.5 * jf})`, letterSpacing: -3 }}>JUST FIVE</div>
    </Stage>
  );
};

// ---------- end: XI card + who are you leaving out ----------
const SceneEnd: React.FC = () => {
  const f = useCurrentFrame();
  const lo = pop(f, F(T.leaving), 10);
  const cm = pop(f, F(T.comment), 10);
  const hop = f >= F(T.leaving) ? [2, 7, 5, 9, 0][Math.floor((f - F(T.leaving)) / 9) % 5] : undefined;
  return (
    <Stage win={G.end}>
      <div style={{ position: "absolute", top: 110, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Img src={staticFile("brand/od-round.png")} style={{ width: 170, height: 170 }} /></div>
      <div style={{ position: "absolute", top: 300, left: 110 }}><XICard at={G.end[0] - 0.3} hiIdx={hop} /></div>
      <div style={{ position: "absolute", top: 1290, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 88, lineHeight: 1.02, letterSpacing: -2, opacity: lo, transform: `scale(${0.6 + 0.4 * lo})` }}>
        <div style={{ color: NAVY }}>WHO ARE YOU</div><div style={{ color: RED }}>LEAVING OUT?</div>
      </div>
      <div style={{ position: "absolute", top: 1530, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: cm, transform: `scale(${0.6 + 0.4 * cm})` }}>
        <div style={{ background: NAVY, color: "#fff", borderRadius: 50, padding: "12px 34px", fontFamily: FONT, fontWeight: 900, fontSize: 44, display: "flex", alignItems: "center", gap: 14 }}>
          <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 52, height: 52 }} />COMMENT BELOW
        </div>
      </div>
    </Stage>
  );
};

const Sounds: React.FC = () => {
  const cues: [number, SfxName, number?][] = [
    [0.05, "impact", 0.35], [w(7) - 0.07, "whoosh"], [G.xi[0], "whoosh"], [T.xi + 1.2, "whoosh"], [T.notone - 0.15, "rewind", 0.3], [T.notone, "boom", 0.45],
    [w(22) - 0.08, "whoosh"], ...N.map((t) => [t, "click", 0.28] as [number, SfxName, number]),
    [w(42) - 0.06, "whoosh"], [G.park[0], "whoosh"], [T.but, "rewind", 0.3], [T.but + 0.7, "whoosh"], [w(59) - 0.06, "whoosh"],
    [G.balloon[0], "whoosh"], [T.padikkal, "riser", 0.3], [T.avg, "ding", 0.4], [T.more, "impact", 0.35], [w(77) - 0.1, "whoosh"],
    [G.lanes[0], "whoosh"], [T.w23 + 0.9, "impact", 0.3], [T.w24, "impact", 0.3], [G.match[0], "whoosh"], [T.five, "boom", 0.4],
    [w(109) - 0.05, "whoosh"], [w(122) - 0.1, "whoosh"], [w(123) - 0.06, "whoosh"], [w(125) - 0.07, "whoosh"], [G.end[0], "whoosh"], [T.leaving, "impact", 0.35], [T.comment, "ding", 0.35],
  ];
  return (
    <>
      <MusicBed src="music/sport-verdict.wav" volume={0.1} total={END} />
      {cues.map(([t, n, v], i) => <Sfx key={i} at={F(t)} name={n} volume={v ?? 0.26} />)}
    </>
  );
};

const Corner: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= F(G.end[0])) return null;
  return <Img src={staticFile("brand/od-round.png")} style={{ position: "absolute", top: 240, left: 60, width: 110, height: 110, borderRadius: 55, border: "4px solid #fff", filter: "drop-shadow(0 4px 10px rgba(0,0,0,.35))" }} />;
};
export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: "#000" }} />
    <Footage />
    <SceneXI />
    <ScenePark />
    <SceneBalloons />
    <SceneLanes />
    <SceneMatch />
    <SceneEnd />
    <Captions />
    <Sounds />
    <Corner />
  </ReelFrame>
);
