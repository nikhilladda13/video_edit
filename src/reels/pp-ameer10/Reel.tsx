// Reel "pp-ameer10" (Paisa Plot): 10 cheezein jin pe ameer log kanjoosi nahi karte. Script v3 approved 31 Dec 2026.
// Template "Keynote" (user picked look 2 of 3 sample frames, 31 Dec): Apple-launch style. Near-black gradient,
// hairline grid, soft moving light, one lime accent. Each point = lime label, a huge white-to-grey hero line that
// blurs into focus, a grey sub line and a glass UI card with a line icon inside a progress ring (n/10).
// Open loops: the ₹20 item is held to #2, "sabse sasti" to #10 (locked cards tease them); ends on an
// Instagram-style comment "LIST" → DM mock, then loops back to ₹20.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll } from "../../motion";
import { INK, LIME } from "../../paisaplot/Plot";
import { PPEndGraphic } from "../../paisaplot/EndGraphic";
import { FONTS } from "../../fonts";
import words from "../../../public/reels/pp-ameer10/captions.words.json";

export const AUDIO = "reels/pp-ameer10/vo.wav";
const IN = FONTS.Inter;
const W = (i: number) => words[i].start;
const F = (s: number) => Math.round(s * 30);
const END_AT = W(132) + 0.2; // end graphic lands on "aaj"; the last words play over its lime fade-in
export const durationInFrames = F(END_AT) + 70;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 9) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const sp = (f: number, a: number, damping = 18) => (f < a ? 0 : spring({ frame: f - a, fps: 30, config: { damping, stiffness: 150, mass: 0.8 } }));
const KEYS = /^(₹20|₹2|lakh|₹1,000|₹2\.3|10|2027|kanjoosi|list|dm|khud|sasti|kamaau|aaj)$/i;
const HERO_GRAD: React.CSSProperties = { background: "linear-gradient(180deg, #FFFFFF 0%, #B4B8C0 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };

// ---------------------------------------------------------------- line icons (48 grid, white stroke)
const P = (d: string) => <path d={d} />;
const ICONS: Record<string, React.ReactNode> = {
  shield: <>{P("M24 5 L39 11 V23 C39 32 32 39 24 43 C16 39 9 32 9 23 V11 Z")}{P("M24 17 V31 M17 24 H31")}</>,
  umbrella: <>{P("M6 24 C6 14 14 7 24 7 C34 7 42 14 42 24 Z")}{P("M24 24 V38 C24 42 18 42 18 38")}{P("M24 4 V7")}</>,
  safe: <>{P("M8 10 H40 V38 H8 Z")}{P("M24 18 A6 6 0 1 1 23.99 18 Z")}{P("M24 24 L28 20 M12 38 V42 M36 38 V42")}</>,
  chart: <>{P("M8 40 H42 M8 40 V8")}{P("M13 32 L21 24 L27 29 L39 15")}{P("M32 15 H39 V22")}</>,
  heart: <>{P("M24 40 C10 31 6 24 6 17 C6 11 11 7 16 7 C20 7 23 9 24 12 C25 9 28 7 32 7 C37 7 42 11 42 17 C42 24 38 31 24 40 Z")}{P("M12 22 H18 L21 17 L25 27 L28 22 H36")}</>,
  bag: <>{P("M10 16 H38 L36 42 H12 Z")}{P("M17 16 V13 C17 9 20 6 24 6 C28 6 31 9 31 13 V16")}{P("M19 26 L23 30 L30 22")}</>,
  clock: <>{P("M24 8 A16 16 0 1 1 23.99 8 Z")}{P("M24 15 V24 L30 28")}{P("M20 4 H28")}</>,
  book: <>{P("M24 12 C19 8 12 8 6 10 V38 C12 36 19 36 24 40 C29 36 36 36 42 38 V10 C36 8 29 8 24 12 Z")}{P("M24 12 V40")}</>,
  people: <>{P("M17 20 A6 6 0 1 1 16.99 20 Z")}{P("M33 22 A5 5 0 1 1 32.99 22 Z")}{P("M6 40 C6 32 11 28 17 28 C23 28 28 32 28 40")}{P("M27 30 C29 29 31 28 33 28 C38 28 42 31 42 38")}</>,
  rocket: <>{P("M24 4 C32 10 34 20 30 32 H18 C14 20 16 10 24 4 Z")}{P("M24 18 A3 3 0 1 1 23.99 18 Z")}{P("M18 32 L12 38 L16 26 M30 32 L36 38 L32 26 M21 36 L24 44 L27 36")}</>,
  lock: <>{P("M12 22 H36 V42 H12 Z")}{P("M17 22 V15 C17 10 20 7 24 7 C28 7 31 10 31 15 V22")}{P("M24 30 V35")}</>,
};
const Icon: React.FC<{ name: string; size: number; color?: string }> = ({ name, size, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>
);

type Item = { n: number; at: number; sub: number; icon: string; label: string; hero: string; heroNum?: boolean; line: string; card: string; cardNum?: boolean; small: string };
const ITEMS: Item[] = [
  { n: 1, at: W(30), sub: W(33), icon: "shield", label: "Suraksha", hero: "Health insurance", line: "Ek hospital bill...", card: "Saalon ki bachat", small: "ek hi bill mein khatam" },
  { n: 2, at: W(43), sub: W(47), icon: "umbrella", label: "PM Suraksha Bima", hero: "₹2 lakh", heroNum: true, line: "accident cover, sirf", card: "₹20 / saal", cardNum: true, small: "bank se auto-debit · Source: PIB" },
  { n: 3, at: W(56), sub: W(59), icon: "safe", label: "Emergency fund", hero: "6 mahine", heroNum: true, line: "ka kharcha alag", card: "Investment safe", small: "mushkil waqt mein todna nahi padega" },
  { n: 4, at: W(64), sub: W(66), icon: "chart", label: "SIP", hero: "₹2.3 lakh", heroNum: true, line: "₹1,000 mahina × 10 saal", card: "12% maan ke", small: "estimate hai, guarantee nahi" },
  { n: 5, at: W(84), sub: W(85), icon: "heart", label: "Lifestyle", hero: "Sehat", line: "Health hi asli wealth", card: "Pehla investment", small: "khud ki body" },
  { n: 6, at: W(86), sub: W(90), icon: "bag", label: "Lifestyle", hero: "Roz ki cheezein", line: "Joote aur bistar", card: "Quality > sasta", small: "baar-baar khareedna nahi" },
  { n: 7, at: W(94), sub: W(95), icon: "clock", label: "Lifestyle", hero: "Time", line: "Ghanton wala kaam", card: "Kisi aur se karwao", small: "tum kamaai pe dhyan do" },
  { n: 8, at: W(102), sub: W(103), icon: "book", label: "Mindset", hero: "Paise ki samajh", line: "Seekhte raho", card: "Roz thoda", small: "sahi salah lo" },
  { n: 9, at: W(106), sub: W(107), icon: "people", label: "Mindset", hero: "Achhe log", line: "Sahi network", card: "Jaise log", small: "waisi soch" },
  { n: 10, at: W(115), sub: W(117), icon: "rocket", label: "Sabse sasti, sabse kamaau", hero: "Khud pe", line: "Nayi skill", card: "Nayi skill", small: "= nayi kamaai" },
];
const HOOK_END = ITEMS[0].at;
const REHOOK = W(73);
const TEN_TEASE = W(109);
const CTA = W(119);
const LOOP = W(128);
const activeAt = (f: number) => ITEMS.filter((it) => f >= F(it.at)).length;

// ---------------------------------------------------------------- scene window: everything inside fades out before the next scene starts
const Scene: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const f = useCurrentFrame();
  if (f < F(a) - 1 || f >= F(b)) return null;
  const out = interpolate(f, [F(b) - 6, F(b)], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out, transform: `translateY(${(1 - out) * -24}px)`, filter: out < 1 ? `blur(${(1 - out) * 8}px)` : undefined }}>{children}</AbsoluteFill>
  );
};
/** Apple-style reveal: blur to sharp, small rise */
const Reveal: React.FC<{ at: number; top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, top, children, style }) => {
  const f = useCurrentFrame();
  const k = at <= 0 ? 1 : io(f, F(at), 12);
  if (f < F(at) - 1) return null;
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", opacity: k, filter: k < 1 ? `blur(${(1 - k) * 16}px)` : undefined, transform: `translateY(${(1 - k) * 36}px) scale(${0.96 + 0.04 * k})`, ...style }}>{children}</div>
  );
};
const Label: React.FC<{ at: number; text: React.ReactNode; top?: number }> = ({ at, text, top = 470 }) => (
  <Reveal at={at} top={top}><div style={{ fontFamily: IN, fontWeight: 600, fontSize: 42, color: LIME }}>{text}</div></Reveal>
);
const heroSize = (text: string) => (text.length <= 4 ? 250 : text.length <= 7 ? 200 : text.length <= 10 ? 160 : text.length <= 13 ? 128 : 112);
const Hero: React.FC<{ at: number; text: string; num?: boolean; top?: number; size?: number; roll?: boolean }> = ({ at, text, num, top = 540, size, roll }) => {
  const s = size ?? heroSize(text);
  return (
    <Reveal at={at} top={top}>
      <div style={{ fontFamily: IN, fontWeight: 800, fontSize: s, lineHeight: 1.02, letterSpacing: num && roll !== false ? "-0.03em" : "-0.055em", paddingBottom: 10,
        ...(num && roll !== false ? { color: "#F4F5F7", textShadow: "0 20px 60px rgba(0,0,0,0.5)" } : HERO_GRAD) }}>
        {num && roll !== false ? <Roll text={text} at={F(at)} dur={16} /> : text}
      </div>
    </Reveal>
  );
};
const Sub: React.FC<{ at: number; text: React.ReactNode; top?: number }> = ({ at, text, top = 800 }) => (
  <Reveal at={at} top={top}><div style={{ fontFamily: IN, fontWeight: 500, fontSize: 50, color: "rgba(255,255,255,0.6)" }}>{text}</div></Reveal>
);
/** glass UI card: icon in a lime progress ring + big line + small line */
const Card: React.FC<{ at: number; icon: string; ring: number; big: React.ReactNode; small: string; top?: number; dashed?: boolean; shake?: boolean }> = ({ at, icon, ring, big, small, top = 905, dashed, shake }) => {
  const f = useCurrentFrame();
  const k = sp(f, F(at));
  if (f < F(at) - 1) return null;
  const r = 42, C = 2 * Math.PI * r;
  const ringK = io(f, F(at) + 4, 16);
  const sx = shake ? Math.sin(f * 1.4) * 3 : 0;
  return (
    <div style={{ position: "absolute", top, left: 130, right: 130, height: 290, borderRadius: 52, background: "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.035))",
      border: dashed ? "1.5px dashed rgba(216,255,62,0.5)" : "1px solid rgba(255,255,255,0.14)", boxShadow: "0 30px 90px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)",
      display: "flex", alignItems: "center", padding: "0 48px", gap: 40, opacity: Math.min(1, k * 1.5), transform: `translate(${sx}px, ${(1 - k) * 120}px) scale(${0.94 + 0.06 * k})` }}>
      <div style={{ position: "relative", width: 170, height: 170, flexShrink: 0 }}>
        <svg width={170} height={170} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
          <circle cx={50} cy={50} r={r} stroke="rgba(255,255,255,0.12)" strokeWidth={6} fill="none" />
          <circle cx={50} cy={50} r={r} stroke={LIME} strokeWidth={6} fill="none" strokeDasharray={C} strokeDashoffset={C * (1 - ring * ringK)} strokeLinecap="round" transform="rotate(-90 50 50)" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} size={82} /></div>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: IN, fontWeight: 800, fontSize: 62, color: "#FFFFFF", letterSpacing: "-0.03em", lineHeight: 1.05 }}>{big}</div>
        {small ? <div style={{ fontFamily: IN, fontWeight: 500, fontSize: 32, color: "rgba(255,255,255,0.5)", marginTop: 12 }}>{small}</div> : null}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- background + header
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const lx = 50 + Math.sin(f / 80) * 12;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${lx}% 18%, #25272C 0%, #111214 45%, #050506 100%)` }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "120px 120px",
        maskImage: "radial-gradient(ellipse at 50% 40%, black 0%, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", left: 540 - 450, top: 560 - 450, width: 900, height: 900, borderRadius: 450, background: "radial-gradient(circle, rgba(216,255,62,0.07) 0%, transparent 65%)", transform: `scale(${1 + Math.sin(f / 50) * 0.05})` }} />
    </AbsoluteFill>
  );
};
const Header: React.FC = () => {
  const f = useCurrentFrame();
  const act = activeAt(f);
  return (
    <div style={{ position: "absolute", top: 250, left: 90, right: 90, opacity: io(f, 0, 10) }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: IN, fontWeight: 600, fontSize: 32, color: "rgba(255,255,255,0.55)" }}>
        <span>10 cheezein jin pe ameer log paisa lagate hain</span>
        <span style={{ color: "#FFFFFF" }}>{String(act).padStart(2, "0")} <span style={{ opacity: 0.4 }}>/ 10</span></span>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
        {ITEMS.map((it) => (
          <div key={it.n} style={{ flex: 1, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.14)", overflow: "hidden" }}>
            <div style={{ width: `${io(f, F(it.at), 12) * 100}%`, height: "100%", background: LIME }} />
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- scenes
const lime = (t: string) => <span style={{ color: LIME, WebkitTextFillColor: LIME }}>{t}</span>;
const HookScenes: React.FC = () => (
  <>
    <Scene a={0} b={W(3)}>
      <Hero at={0} text="₹20" num top={620} size={330} />
      <Sub at={0} text="saal ka" top={980} />
    </Scene>
    <Scene a={W(3)} b={W(8)}>
      <Label at={W(3)} text="Accident cover" />
      <Hero at={W(3)} text="₹2,00,000" num size={190} />
      <Sub at={W(6)} text="milega" top={790} />
    </Scene>
    <Scene a={W(8)} b={W(19)}>
      <Label at={W(8)} text="2027" />
      <Hero at={W(13)} text="10 cheezein" size={170} />
      <Sub at={W(15)} text={<>jin pe ameer log {lime("kanjoosi")} nahi karenge</>} top={780} />
    </Scene>
    <Scene a={W(19)} b={W(23)}>
      <Hero at={W(19)} text="Tum kitni" size={170} top={600} roll={false} />
      <Sub at={W(20)} text="karte ho?" top={820} />
    </Scene>
    <Scene a={W(23)} b={HOOK_END}>
      <Label at={W(23)} text="Locked" />
      <Hero at={W(23)} text="₹20 wali cheez?" size={120} top={560} />
      <Card at={W(25)} icon="lock" ring={0.2} big={<>Number {lime("02")} pe</>} small="pehle number 1" dashed />
    </Scene>
  </>
);
const ItemScene: React.FC<{ it: Item; b: number }> = ({ it, b }) => {
  const big = it.cardNum ? <Roll text={it.card} at={F(it.sub) + 6} dur={14} /> : it.card;
  const subTop = Math.round(540 + heroSize(it.hero) * 1.05 + 36);
  return (
    <Scene a={it.at} b={b}>
      <Label at={it.at} text={<><span style={{ color: "rgba(255,255,255,0.5)" }}>{String(it.n).padStart(2, "0")} · </span>{it.label}</>} />
      <Hero at={it.at + 0.05} text={it.hero} num={it.heroNum} />
      <Sub at={it.sub - 0.2} text={it.line} top={subTop} />
      <Card at={it.sub} icon={it.icon} ring={it.n / 10} big={big} small={it.small} top={subTop + 110} />
    </Scene>
  );
};
const ReHookScenes: React.FC = () => (
  <>
    <Scene a={REHOOK} b={W(78)}>
      <Label at={REHOOK} text="Ab tak" />
      <Hero at={REHOOK} text="? / 4" size={250} />
      <Sub at={REHOOK + 0.3} text="kitni karte ho?" />
    </Scene>
    <Scene a={W(78)} b={ITEMS[4].at}>
      <Label at={W(78)} text="Ruko..." />
      <Hero at={W(79)} text="#10" size={260} roll={false} />
      <Card at={W(81)} icon="lock" ring={1} big={<>Sabse {lime("sasti")}</>} small="end mein batata hoon" dashed />
    </Scene>
    <Scene a={TEN_TEASE} b={ITEMS[9].at}>
      <Label at={TEN_TEASE} text="Aur das..." />
      <Hero at={TEN_TEASE} text="#10" size={260} roll={false} />
      <Card at={W(111)} icon="lock" ring={1} big={<>Sabse sasti...</>} small="sabse kamaau" dashed shake />
    </Scene>
  </>
);
const CtaScene: React.FC = () => {
  const f = useCurrentFrame();
  const c = sp(f, F(W(122))), d = sp(f, F(W(125)));
  const typed = "LIST".slice(0, Math.max(0, Math.min(4, Math.floor((f - F(W(122))) / 2))));
  return (
    <Scene a={CTA} b={LOOP}>
      <Label at={CTA} text="Free" />
      <Hero at={CTA} text="Poori list?" size={150} />
      <div style={{ position: "absolute", top: 800, left: 120, right: 120, height: 130, borderRadius: 65, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)",
        display: "flex", alignItems: "center", padding: "0 22px", gap: 22, opacity: Math.min(1, c * 1.5), transform: `translateY(${(1 - c) * 60}px)` }}>
        <div style={{ width: 86, height: 86, borderRadius: 43, background: "linear-gradient(135deg, #3A3D45, #1C1E22)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: IN, fontWeight: 800, fontSize: 30, color: "#fff" }}>Tum</div>
        <div style={{ flex: 1, fontFamily: IN, fontWeight: 800, fontSize: 58, color: "#FFFFFF" }}>{typed}<span style={{ opacity: f % 20 < 10 ? 1 : 0, color: LIME }}>|</span></div>
        <div style={{ fontFamily: IN, fontWeight: 700, fontSize: 38, color: LIME }}>Post</div>
      </div>
      <div style={{ position: "absolute", top: 990, left: 120, right: 120, display: "flex", justifyContent: "flex-end", opacity: Math.min(1, d * 1.5), transform: `translateY(${(1 - d) * 60}px)` }}>
        <div style={{ background: LIME, borderRadius: "44px 44px 10px 44px", padding: "26px 38px", fontFamily: IN, fontWeight: 800, fontSize: 50, color: INK }}>List aapke DM mein ✓</div>
      </div>
    </Scene>
  );
};
const LoopScene: React.FC = () => {
  const f = useCurrentFrame();
  const p = sp(f, F(W(131)), 14);
  return (
    <Scene a={LOOP} b={END_AT + 2}>
      <Hero at={LOOP} text="₹20" size={330} top={560} roll={false} />
      <Sub at={W(129) + 0.2} text="wala kaam" top={920} />
      <div style={{ position: "absolute", top: 1030, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${p})` }}>
        <div style={{ background: LIME, color: INK, fontFamily: IN, fontWeight: 800, fontSize: 80, padding: "10px 40px", borderRadius: 24, letterSpacing: "-0.02em" }}>aaj hi karo</div>
      </div>
    </Scene>
  );
};

// ---------------------------------------------------------------- captions (no box)
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const groups: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => { cur.push(i); if (/[.,!?…:]$/.test(w.word) || cur.length >= 3) { groups.push(cur); cur = []; } });
  if (cur.length) groups.push(cur);
  const gi = groups.findIndex((g, i) => words[g[0]].start - 0.04 <= t && t < (groups[i + 1] ? words[groups[i + 1][0]].start - 0.04 : words[g[g.length - 1]].end + 0.4));
  if (gi < 0 || t >= END_AT) return null;
  const g = groups[gi];
  const k = io(f, F(words[g[0]].start), 5);
  return (
    <div style={{ position: "absolute", top: 1330, left: 60, right: 60, textAlign: "center", fontFamily: IN, fontWeight: 700, fontSize: 56, letterSpacing: "-0.01em",
      textShadow: "0 4px 18px rgba(0,0,0,0.9)", opacity: k, transform: `translateY(${(1 - k) * 10}px)` }}>
      {g.map((i, n) => {
        const raw = words[i].word.replace(/[.,!?…:]+$/, "");
        const on = words[i].start <= t + 0.02;
        return <span key={i} style={{ marginLeft: n ? 14 : 0, color: !on ? "rgba(255,255,255,0.3)" : KEYS.test(raw) ? LIME : "#FFFFFF" }}>{raw}</span>;
      })}
    </div>
  );
};

// ---------------------------------------------------------------- sound (soft, keynote-like)
const SFX: [number, string, number][] = [
  [0, "whoosh_deep", 0.09], [W(3), "rise", 0.07], [W(8), "whoosh_soft", 0.07], [W(13), "click", 0.08], [W(19), "whoosh_soft", 0.07],
  [W(23), "whoosh_soft", 0.07], [W(25), "click", 0.08],
  ...ITEMS.flatMap((it): [number, string, number][] => [[it.at - 0.05, "whoosh_soft", 0.08], [it.sub, "click", 0.07]]),
  [REHOOK, "whoosh_soft", 0.07], [W(78), "click", 0.08], [TEN_TEASE, "rise", 0.08], [ITEMS[9].at, "whoosh_deep", 0.09],
  [CTA, "whoosh_soft", 0.07], [W(122), "key_2", 0.09], [W(125), "swipe", 0.08],
  [LOOP, "whoosh_soft", 0.07], [W(131), "pop", 0.08], [END_AT, "whoosh_deep", 0.09],
];
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.07} total={durationInFrames} />
    {SFX.map(([t, n, v], i) => (
      <Sequence key={i} from={Math.max(0, F(t))} layout="none"><Audio src={staticFile(`sfx/sq/${n}.wav`)} volume={v} /></Sequence>
    ))}
  </>
);

const nextOf = (i: number) => (i === 3 ? REHOOK : i === 8 ? TEN_TEASE : i === 9 ? CTA : ITEMS[i + 1].at);
export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: "#000000" }} />
    <Bg />
    <HookScenes />
    {ITEMS.map((it, i) => <ItemScene key={it.n} it={it} b={nextOf(i)} />)}
    <ReHookScenes />
    <CtaScene />
    <LoopScene />
    <Header />
    <Captions />
    <Sequence from={F(END_AT)} layout="none"><AbsoluteFill><PPEndGraphic /></AbsoluteFill></Sequence>
    <Sounds />
  </ReelFrame>
);
