// Reel "od-jaiswal-case" (@odds._.decoded): the curious case of Yashasvi Jaiswal (story format, after ig-viral swipe 29 Dec).
// Facts: CricTracker 25 Dec 2026, Outlook India 23 Dec 2026 (see projects/od-jaiswal-case/script.md).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll, Sfx } from "../../motion";
import { PitchPlay } from "../od-ind-zim-squad/PitchPlay";
import words from "../../../public/reels/od-jaiswal-case/captions.words.json";

const FONT = loadFont("normal", { weights: ["600", "800", "900"] }).fontFamily;
export const AUDIO = "reels/od-jaiswal-case/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const LAST = W[W.length - 1].end;
export const durationInFrames = Math.round((LAST + 1.4) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const GOLD = "#FFC93C", WHITE = "#FFFFFF", NAVY = "#0B2A7A", PILL = "#1E4FD8", GREEN = "#22C55E", RED = "#E5383B";
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]/g, "");
/** Start time (s) of the nth word matching `w` (exact after cleanup). */
const at = (w: string, nth = 0): number => {
  const hits = W.filter((x) => norm(x.word) === norm(w));
  return (hits[Math.min(nth, hits.length - 1)] ?? W[0]).start;
};
const IND: Record<string, string> = { "virat-kohli": "VK", "rohit-sharma": "RS", "shreyas-iyer": "SI", "ishan-kishan": "IK", "shubman-gill": "SG", "kl-rahul": "KLR", "ruturaj": "RG" };
const pic = (k: string) => (k === "jaiswal" ? staticFile("players27/rr/02.png") : staticFile(`players/${IND[k] ?? k}.png`));
const Stage: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 38%, #2C63E0 0%, #143A9E 45%, #0A1E5C 100%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -900, top: -900 + 700, width: 2880, height: 2880, transform: `rotate(${f * 0.08}deg)`, background: "repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,0.06) 0deg 6deg, transparent 6deg 15deg)" }} />
      {Array.from({ length: 40 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 257) % 1080, top: 1180 + ((i * 131) % 260), width: 4, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.5)", opacity: 0.3 + 0.7 * Math.abs(Math.sin((f + i * 13) / 20)) }} />
      ))}
      <svg width={1080} height={420} style={{ position: "absolute", left: 0, top: 1500 }}>
        <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3DDC5A" /><stop offset="1" stopColor="#11802A" /></linearGradient></defs>
        <path d={`M0 90 Q 270 ${40 + Math.sin(f / 30) * 6} 540 70 T 1080 60 V420 H0 Z`} fill="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- building blocks ----------
const _SceneOld: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  if (f < F(from) || f >= F(to)) return null;
  const a = from === 0 ? 1 : ease(f, F(from), 4);
  return <AbsoluteFill style={{ opacity: Math.min(a, 1 - ease(f, F(to) - 3, 3)) }}>{children}</AbsoluteFill>;
};
const _TitleOld: React.FC<{ at: number; kicker: string; a: string; b?: string; br?: boolean }> = ({ at, kicker, a, b, br }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 120, top: 250, width: 840, textAlign: "center", opacity: at <= 0 ? 1 : ease(f, F(at), 5), transform: `scale(${at <= 0 ? 1 : 0.7 + 0.3 * pop(f, F(at), 9)})` }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: "rgba(255,255,255,0.75)" }}>{kicker}</div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 82, lineHeight: 1, color: WHITE, textTransform: "uppercase", marginTop: 6, textShadow: "0 6px 20px rgba(0,0,0,0.35)" }}>
        {a}{br ? <br /> : " "}{b && <span style={{ color: GOLD }}>{b}</span>}
      </div>
    </div>
  );
};
const Face: React.FC<{ k: string; at: number; x: number; y: number; size?: number; label?: string; badge?: string; gray?: boolean; ring?: string }> = ({ k, at, x, y, size = 260, label, badge, gray, ring = GOLD }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y, width: size, transform: `scale(${pop(f, F(at))})` }}>
      <div style={{ width: size, height: size, borderRadius: size / 2, border: `${Math.round(size / 26)}px solid ${ring}`, background: "linear-gradient(#2E6BEA,#0E3BA8)", overflow: "hidden", boxShadow: "0 14px 40px rgba(0,0,0,0.4)", filter: gray ? "grayscale(1) brightness(0.75)" : "none" }}>
        <div style={{ width: "100%", height: "100%", backgroundImage: `url(${pic(k)})`, backgroundSize: "cover", backgroundPosition: "50% 20%", backgroundRepeat: "no-repeat" }} />
      </div>
      {badge && <div style={{ position: "absolute", right: -4, top: -4, width: size * 0.26, height: size * 0.26, borderRadius: "50%", background: GOLD, color: NAVY, fontFamily: FONT, fontWeight: 900, fontSize: size * 0.15, display: "flex", alignItems: "center", justifyContent: "center", border: `4px solid ${WHITE}` }}>{badge}</div>}
      {label && <div style={{ marginTop: 14, textAlign: "center" }}><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: Math.max(22, size * 0.1), color: WHITE, background: PILL, border: `3px solid ${WHITE}`, borderRadius: 10, padding: "4px 14px", whiteSpace: "nowrap" }}>{label}</span></div>}
    </div>
  );
};
const Tag: React.FC<{ at: number; text: string; y: number; color?: string; fg?: string }> = ({ at, text, y, color = GREEN, fg = WHITE }) => {
  const f = useCurrentFrame();
  if (f < F(at)) return null;
  return <div data-el="card" data-kind="content" style={{ position: "absolute", left: 120, top: y, width: 840, textAlign: "center", transform: `scale(${pop(f, F(at))})` }}><span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: fg, background: color, border: `4px solid ${WHITE}`, borderRadius: 14, padding: "8px 26px" }}>{text}</span></div>;
};

const Title: React.FC<{ at: number; a: string; b?: string; c?: string }> = ({ at: t, a, b, c }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 120, top: 250, width: 840, textAlign: "center", opacity: t <= 0 ? 1 : ease(f, F(t), 5), transform: `scale(${t <= 0 ? 1 : Math.min(1, 0.7 + 0.3 * pop(f, F(t), 9))})` }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, lineHeight: 1.02, color: WHITE, textTransform: "uppercase", textShadow: "0 6px 20px rgba(0,0,0,0.35)" }}>
        {a} {b && <span style={{ color: GOLD }}>{b}</span>} {c}
      </div>
    </div>
  );
};
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  if (f < F(from) || f >= F(to)) return null;
  return <AbsoluteFill data-scene={`s${Math.round(from)}`}>{children}</AbsoluteFill>;
};

const Big: React.FC<{ t: number; x: number; y: number; big: string; small: string; w?: number; c?: string; size?: number }> = ({ t, x, y, big, small, w = 300, c = GOLD, size = 84 }) => {
  const f = useCurrentFrame();
  if (f < F(t) - 1) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: x - w / 2, top: y, width: w, borderRadius: 22, background: "rgba(10,30,92,0.88)", border: `4px solid ${c}`, textAlign: "center", padding: "14px 8px", transform: `scale(${pop(f, F(t))})` }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color: c, lineHeight: 1 }}><Roll text={big} at={F(t)} dur={14} /></div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: WHITE, marginTop: 8, whiteSpace: "nowrap" }}>{small}</div>
    </div>
  );
};
const Cross: React.FC<{ t: number; x: number; y: number; s?: number }> = ({ t, x, y, s = 200 }) => {
  const f = useCurrentFrame();
  if (f < F(t)) return null;
  const k = interpolate(f, [F(t), F(t) + 5], [2, 1], clamp);
  return <div style={{ position: "absolute", left: x - s / 2, top: y, width: s, height: s, fontFamily: FONT, fontWeight: 900, fontSize: s, lineHeight: `${s}px`, textAlign: "center", color: RED, textShadow: "0 0 0 #fff, 0 8px 24px rgba(0,0,0,0.5)", transform: `scale(${k})` }}>✕</div>;
};
const Quote: React.FC<{ t: number; y: number; a: string; b?: string; bt?: number }> = ({ t, y, a, b, bt }) => {
  const f = useCurrentFrame();
  if (f < F(t) - 1) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 120, top: y, width: 840, borderRadius: 26, background: WHITE, padding: "26px 34px", transform: `scale(${pop(f, F(t))})`, boxShadow: "0 16px 40px rgba(0,0,0,0.35)" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 90, lineHeight: 0.6, color: PILL }}>“</div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, lineHeight: 1.1, color: NAVY }}>{a}</div>
      {b && bt !== undefined && f >= F(bt) && <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, lineHeight: 1.1, color: RED, marginTop: 10, opacity: ease(f, F(bt), 6) }}>{b}</div>}
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "rgba(11,42,122,0.6)", marginTop: 14 }}>AAKASH CHOPRA</div>
    </div>
  );
};

const T = (i: number) => W[i].start;
const Visuals: React.FC = () => {
  const s = { intro: T(9), vht: T(16), tot: T(34), ind: T(40), sq: T(48), cho: T(60), why: T(73), t20: T(87), cta: T(91) };
  return (
    <>
      <Scene from={0} to={s.intro}>
        <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 120, top: 240, width: 840, textAlign: "center" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: WHITE }}>AVERAGE</div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 230, lineHeight: 0.95, color: GOLD, textShadow: "0 10px 30px rgba(0,0,0,0.4)" }}><Roll text="255" at={0} dur={16} /></div>
        </div>
        <Face k="jaiswal" at={-0.5} x={540} y={600} size={400} label="YASHASVI JAISWAL" />
        <Tag at={T(2)} text="PHIR BHI TEAM SE BAHAR!" y={1110} color={RED} />
      </Scene>

      <Scene from={s.intro} to={s.vht}>
        <Title at={-1} a="Ek" b="ajeeb" c="kahani" />
        <Face k="jaiswal" at={s.intro - 0.4} x={540} y={430} size={460} label="YASHASVI JAISWAL" />
        <Tag at={T(14)} text="THE CURIOUS CASE" y={1060} color={GOLD} fg={NAVY} />
      </Scene>

      <Scene from={s.vht} to={s.tot}>
        <Title at={-1} a="Vijay Hazare" b="Trophy" />
        <Big t={T(20)} x={540} y={420} w={760} big="106*" small="vs JHARKHAND" size={110} />
        <Big t={T(24)} x={540} y={640} w={760} big="166*" small="vs SAURASHTRA · SIRF 111 BALL" size={110} />
        <Big t={T(31)} x={540} y={860} w={760} big="133*" small="vs HYDERABAD" size={110} />
        <Tag at={T(31) + 0.3} text="3 CENTURY LAGATAR" y={1100} color={GREEN} />
      </Scene>

      <Scene from={s.tot} to={s.ind}>
        <Title at={-1} a="Poore" b="tournament" c="mein" />
        <Big t={s.tot} x={330} y={430} big="5" small="INNINGS" />
        <Big t={T(36)} x={750} y={430} big="511" small="RUN" />
        <Big t={T(38)} x={540} y={700} w={700} big="255.50" small="AVERAGE" size={170} />
      </Scene>

      <Scene from={s.ind} to={s.sq}>
        <Title at={-1} a="India ke" b="liye" c="bhi" />
        <Face k="jaiswal" at={s.ind - 0.4} x={540} y={410} size={300} />
        <Big t={T(44)} x={330} y={790} big="6" small="ODI" />
        <Big t={T(46)} x={750} y={790} big="71.25" small="AVERAGE · 2 CENTURY" />
      </Scene>

      <Scene from={s.sq} to={s.cho}>
        <Title at={-1} a="Zimbabwe" b="series" c="squad" />
        <Tag at={s.sq} text="3 JAN SE · 3 ODI" y={400} color={GOLD} fg={NAVY} />
        <Face k="jaiswal" at={s.sq - 0.4} x={540} y={520} size={400} gray={false} ring={RED} />
        <Cross t={T(57)} x={540} y={560} s={320} />
        <Tag at={T(57)} text="NAAM HI NAHI" y={1040} color={RED} />
      </Scene>

      <Scene from={s.cho} to={s.why}>
        <Title at={-1} a="Aakash Chopra" b="bole" />
        <Quote t={s.cho} y={420} a="Jaise mission pe ho..." b="kaash iska naam Ishan Kishan hota!" bt={T(67)} />
        <Face k="ishan-kishan" at={T(70)} x={540} y={830} size={230} label="KISHAN · VICE-CAPTAIN" />
      </Scene>

      <Scene from={s.why} to={s.t20}>
        <Title at={-1} a="Wajah" b="kya" c="hai?" />
        <Big t={T(74)} x={540} y={430} w={760} big="21 JAN" small="BORDER-GAVASKAR TROPHY · NAGPUR" size={120} />
        <Tag at={T(79)} text="TEST KE LIYE BACHAYA" y={720} color={GOLD} fg={NAVY} />
        <Face k="jaiswal" at={T(79) + 0.2} x={540} y={830} size={240} />
      </Scene>

      <Scene from={s.t20} to={s.cta}>
        <Title at={-1} a="Aakhri" b="T20I?" />
        <Big t={T(89)} x={540} y={470} w={700} big="JULY 2024" small="TAB SE INDIA KI T20 TEAM SE BAHAR" size={130} c={RED} />
        <Face k="jaiswal" at={s.t20 - 0.3} x={540} y={800} size={260} gray />
      </Scene>

      <Scene from={s.cta} to={END / 30 + 1}>
        <Title at={-1} a="Aaram" b="ya" c="nainsaafi?" />
        <Face k="jaiswal" at={s.cta - 0.3} x={540} y={400} size={300} />
        <Tag at={T(99)} text="SAHI" y={800} color={GREEN} />
        <Tag at={T(101)} text="GALAT" y={900} color={RED} />
        <Tag at={T(97)} text="COMMENT KARO" y={1010} color={GOLD} fg={NAVY} />
        <Tag at={T(102)} text="FOLLOW ODDS DECODED" y={1110} color={PILL} />
      </Scene>
    </>
  );
};
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  const groups: { a: number; b: number }[] = [];
  let i = 0;
  while (i < W.length) { let j = i; while (j < W.length - 1 && j - i < 3 && !/[.?!,:]$/.test(W[j].word)) j++; groups.push({ a: i, b: j }); i = j + 1; }
  const g = groups.find((x, n) => sec >= W[x.a].start - 0.05 && (n === groups.length - 1 || sec < W[groups[n + 1].a].start - 0.05));
  if (!g || sec > LAST + 0.4) return null;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1415, left: 0, width: 1080, textAlign: "center", zIndex: 50 }}>
      <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, background: WHITE, borderRadius: 10, padding: "6px 16px", whiteSpace: "nowrap" }}>
        {W.slice(g.a, g.b + 1).map((w, n) => {
          const c = w.word.replace(/\.\.\.$/, "").replace(/[,!?:]+$/, "").replace(/\.$/, "");
          return <span key={n} style={{ color: sec >= w.start - 0.03 ? (n === g.b - g.a ? "#1E4FD8" : NAVY) : "rgba(11,42,122,0.35)", marginRight: n === g.b - g.a ? 0 : 10 }}>{c}</span>;
        })}
      </span>
    </div>
  );
};

const Credit: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 1490, left: 0, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.85)", zIndex: 40 }}>@odds._.decoded</div>
    <div style={{ position: "absolute", top: 1524, left: 0, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 16, color: "rgba(255,255,255,0.7)", zIndex: 40 }}>source: CricTracker, Outlook India · photo: Rajasthan Royals</div>
  </>
);
const Sounds: React.FC = () => {
  const cues: [number, "whoosh" | "pop" | "impact" | "ding" | "riser"][] = [
    [0, "impact"], [T(2), "riser"], [T(8), "impact"], [T(9), "whoosh"], [T(16), "whoosh"], [T(20), "pop"], [T(24), "pop"], [T(31), "pop"], [T(31) + 0.3, "ding"],
    [T(34), "whoosh"], [T(36), "pop"], [T(38), "impact"], [T(40), "whoosh"], [T(44), "pop"], [T(46), "pop"], [T(48), "whoosh"], [T(57), "impact"],
    [T(60), "whoosh"], [T(67), "pop"], [T(70), "pop"], [T(73), "whoosh"], [T(74), "impact"], [T(79), "ding"], [T(87), "whoosh"], [T(89), "impact"],
    [T(91), "whoosh"], [T(97), "ding"], [T(99), "pop"], [T(101), "pop"], [T(102), "ding"],
  ];
  return (
    <>
      <MusicBed src="music/sport-verdict.wav" volume={0.08} total={END} />
      {cues.map(([t, n], i) => <Sfx key={i} at={F(t)} name={n} volume={n === "impact" ? 0.4 : 0.26} />)}
    </>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Stage />
    <PitchPlay />
    <Visuals />
    <Caption />
    <Credit />
    <Sounds />
  </ReelFrame>
);
