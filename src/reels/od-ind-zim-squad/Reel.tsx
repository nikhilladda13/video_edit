// Reel "od-ind-zim-squad" (@odds._.decoded): India squad for the 3 ODIs vs Zimbabwe, Jan 2027.
// Template: blue stadium rays + green ground, round headshots, role pills, date cards (news-explainer look).
// Sources: Wikipedia "Zimbabwean cricket team in India in 2026-27"; CREX (BCCI release), opened 23 Dec 2026. Photos: India-jersey headshots already in public/players (used in the IND vs SL preview).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { PitchPlay } from "./PitchPlay";
import words from "../../../public/reels/od-ind-zim-squad/captions.words.json";

const FONT = loadFont("normal", { weights: ["600", "800", "900"] }).fontFamily;
export const AUDIO = "reels/od-ind-zim-squad/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const LAST = W[W.length - 1].end;
export const durationInFrames = Math.round((LAST + 1.6) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const T = (i: number) => W[i].start;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const GOLD = "#FFC93C", WHITE = "#FFFFFF", NAVY = "#0B2A7A", PILL = "#1E4FD8", GREEN = "#22C55E", RED = "#E5383B";
const IND: Record<string, string> = { "virat-kohli": "VK", "rohit-sharma": "RS", "shreyas-iyer": "SI", "ishan-kishan": "IK", "shubman-gill": "SG", "kl-rahul": "KLR" };
const pic = (k: string) => staticFile(`players/${IND[k] ?? k}.png`);
// India-jersey headshots for squad pills (others show initials)
const PILLPIC: Record<string, string> = { "Ishan Kishan": "IK", "Arshdeep Singh": "AS", "Mohammed Siraj": "MS", "Kuldeep Yadav": "KY", "Nitish Kumar Reddy": "NKR", "Gurnoor Brar": "GB" };

// ---------- background: stadium rays + ground ----------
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
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  if (f < F(from) || f >= F(to)) return null;
  const a = from === 0 ? 1 : ease(f, F(from), 4);
  return <AbsoluteFill style={{ opacity: Math.min(a, 1 - ease(f, F(to) - 3, 3)) }}>{children}</AbsoluteFill>;
};
const Title: React.FC<{ at: number; kicker: string; a: string; b?: string; br?: boolean }> = ({ at, kicker, a, b, br }) => {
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
  return <div data-el="card" data-kind="content" style={{ position: "absolute", left: 0, top: y, width: 1080, textAlign: "center", transform: `scale(${pop(f, F(at))})` }}><span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: fg, background: color, border: `4px solid ${WHITE}`, borderRadius: 14, padding: "8px 26px" }}>{text}</span></div>;
};
const ZimFlag: React.FC<{ w: number }> = ({ w }) => {
  const h = w / 2;
  const s = h / 7;
  const cols = ["#319208", "#FFD200", "#DE2010", "#000000", "#DE2010", "#FFD200", "#319208"];
  return (
    <svg width={w} height={h} style={{ border: "4px solid white", borderRadius: 8 }}>
      {cols.map((c, i) => <rect key={i} x={0} y={i * s} width={w} height={s + 0.5} fill={c} />)}
      <polygon points={`0,0 ${h * 0.86},${h / 2} 0,${h}`} fill="#FFFFFF" stroke="#000" strokeWidth={3} />
      <polygon points={`${h * 0.3},${h / 2 - h * 0.12} ${h * 0.34},${h / 2} ${h * 0.3},${h / 2 + h * 0.12} ${h * 0.22},${h / 2}`} fill="#DE2010" />
    </svg>
  );
};
const InFlag: React.FC<{ w: number }> = ({ w }) => {
  const h = w / 1.5;
  return (
    <svg width={w} height={h} style={{ border: "4px solid white", borderRadius: 8 }}>
      <rect width={w} height={h / 3} fill="#FF9933" /><rect y={h / 3} width={w} height={h / 3} fill="#FFFFFF" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#138808" />
      <circle cx={w / 2} cy={h / 2} r={h / 8} fill="none" stroke="#000080" strokeWidth={3} />
    </svg>
  );
};

// ---------- scenes ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const c = F(T(8));
  return (
    <Scene from={0} to={T(17) - 0.05}>
      <Title at={0} kicker="BREAKING 🚨" a="Virat" b="wapas!" />
      <Face k="virat-kohli" at={-1} x={540} y={470} size={420} label="VIRAT KOHLI" />
      {f >= c && (
        <div data-el="card" data-kind="content" style={{ position: "absolute", left: 0, top: 1000, width: 1080, textAlign: "center", transform: `scale(${pop(f, c)})` }}>
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 92, color: GOLD, textShadow: "0 6px 20px rgba(0,0,0,0.4)" }}>{Math.round(interpolate(f, [c, c + 30], [0, 88], clamp))}</span>
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 60, color: WHITE }}> / 100 💯?</span>
          <div style={{ margin: "14px auto 0", width: 640, height: 26, borderRadius: 13, background: "rgba(255,255,255,0.2)", border: `3px solid ${WHITE}`, overflow: "hidden" }}>
            <div style={{ width: `${interpolate(f, [c, c + 30], [0, 88], clamp)}%`, height: "100%", background: GOLD }} />
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.85)", marginTop: 12 }}>international centuries</div>
        </div>
      )}
    </Scene>
  );
};
const Tease: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(17) - 0.05} to={T(31) - 0.05}>
      <Title at={T(17)} kicker="END MEIN EK BAAT 👀" a="25 saal mein" b="pehli baar" br />
      <div style={{ position: "absolute", left: 390, top: 580, width: 300, height: 300, borderRadius: 150, background: "rgba(255,255,255,0.1)", border: `6px dashed ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 200, color: GOLD, transform: `scale(${pop(f, F(T(20)))}) rotate(${Math.sin(f / 5) * 4}deg)` }}>?</div>
      <Tag at={T(23)} text="ANT TAK DEKHO 👇" y={960} color={RED} />
    </Scene>
  );
};
const Squad: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(31) - 0.05} to={T(54) - 0.05}>
      <Title at={T(31)} kicker="3 ODI SERIES · JAN 2027" a="India" b="vs Zimbabwe" />
      <div style={{ position: "absolute", left: 0, top: 470, width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 40, transform: `scale(${pop(f, F(T(31)))})` }}>
        <InFlag w={220} />
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color: GOLD }}>VS</div>
        <ZimFlag w={260} />
      </div>
      {f < F(T(41)) && <Tag at={T(34)} text="SQUAD ANNOUNCED ✅" y={760} />}
      {f >= F(T(41)) && (
        <>
          <Tag at={T(41)} text="🚨 BADI NEWS" y={700} color={RED} />
          <Face k="rohit-sharma" at={T(44)} x={330} y={800} size={290} label="ROHIT SHARMA" />
          <Face k="virat-kohli" at={T(47)} x={750} y={800} size={290} label="VIRAT KOHLI" />
          <Tag at={T(49)} text="DONO KHELENGE ✅" y={1200} />
        </>
      )}
    </Scene>
  );
};
const Captain: React.FC = () => (
  <Scene from={T(54) - 0.05} to={T(69) - 0.05}>
    <Title at={T(54)} kicker="ODI SERIES" a="Captain:" b="Shreyas" />
    <Face k="shreyas-iyer" at={T(56)} x={330} y={520} size={290} label="SHREYAS IYER" badge="C" />
    <Face k="shubman-gill" at={T(59)} x={750} y={520} size={290} label="SHUBMAN GILL" gray ring={RED} />
    <Tag at={T(61)} text="🇦🇺 AUS TEST SERIES KI TAIYARI" y={950} color={NAVY} />
  </Scene>
);

type Sec = { from: number; to: number; head: string; icon: string; names: [string, number, string?][] };
const SECS: Sec[] = [
  { from: T(69), to: T(78), head: "BATTING + KEEPER", icon: "🏏", names: [["Ishan Kishan", T(70), "VC · WK"], ["Ruturaj Gaikwad", T(75)], ["Tilak Varma", T(76)], ["Kumar Kushagra", T(77), "WK"]] },
  { from: T(78), to: T(83), head: "ALL-ROUNDERS", icon: "⚡", names: [["Axar Patel", T(78)], ["Nitish Kumar Reddy", T(81)], ["Naman Dhir", T(79)]] },
  { from: T(83), to: T(89), head: "BOWLING", icon: "🔥", names: [["Arshdeep Singh", T(83)], ["Mohammed Siraj", T(84), "1-2 ODI"], ["Kuldeep Yadav", T(88), "1-2 ODI"], ["Prasidh Krishna", T(82)], ["Gurnoor Brar", T(85)]] },
];
const Rest: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  const sec = SECS.find((x) => s >= x.from - 0.05 && s < x.to - 0.05) ?? SECS[SECS.length - 1];
  return (
    <Scene from={T(69) - 0.05} to={T(89) - 0.05}>
      <Title at={T(69)} kicker="TEAM INDIA" a="Poori" b="squad" />
      <div key={sec.head} style={{ position: "absolute", left: 0, top: 440, width: 1080, textAlign: "center", transform: `scale(${pop(f, F(sec.from))})` }}>
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 38, color: NAVY, background: GOLD, borderRadius: 12, padding: "6px 24px" }}>{sec.icon} {sec.head}</span>
      </div>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 150, top: 540, width: 780 }}>
        {sec.names.map(([n, at, tag]) => f >= F(at) - 2 && (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 18, height: 112, marginBottom: 18, padding: "0 24px", borderRadius: 18, background: PILL, border: `4px solid ${WHITE}`, transform: `translateX(${(1 - ease(f, F(at) - 2, 7)) * -80}px)`, opacity: ease(f, F(at) - 2, 5), boxShadow: "0 8px 20px rgba(0,0,0,0.3)" }}>
            {PILLPIC[n] ? <Img src={staticFile(`players/${PILLPIC[n]}.png`)} style={{ width: 80, height: 80, borderRadius: 40, objectFit: "cover", objectPosition: "50% 20%", border: `3px solid ${GOLD}` }} /> : <div style={{ width: 80, height: 80, borderRadius: 40, background: GOLD, color: NAVY, fontFamily: FONT, fontWeight: 900, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>{n.split(" ").map((p) => p[0]).join("").slice(0, 2)}</div>}
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 48, color: WHITE, flex: 1 }}>{n}</div>
            {tag && <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 22, color: NAVY, background: WHITE, borderRadius: 8, padding: "4px 10px" }}>{tag}</div>}
          </div>
        ))}
      </div>
    </Scene>
  );
};
const Swap: React.FC<{ at: number; inAt: number; out: string; inn: string; y: number }> = ({ at, inAt, out, inn, y }) => {
  const f = useCurrentFrame();
  if (f < F(at)) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, transform: `scale(${pop(f, F(at))})` }}>
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: WHITE, background: RED, border: `4px solid ${WHITE}`, borderRadius: 14, padding: "10px 22px", textDecoration: "line-through" }}>{out}</span>
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 60, color: GOLD, opacity: ease(f, F(inAt)) }}>→</span>
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: WHITE, background: GREEN, border: `4px solid ${WHITE}`, borderRadius: 14, padding: "10px 22px", opacity: ease(f, F(inAt)), transform: `scale(${0.6 + 0.4 * pop(f, F(inAt))})` }}>✅ {inn}</span>
    </div>
  );
};
const Changes: React.FC = () => (
  <Scene from={T(89) - 0.05} to={T(104) - 0.05}>
    <Title at={T(89)} kicker="SIRF TEESRA ODI" a="2" b="badlaav" />
    <Tag at={T(90)} text="3RD ODI · 9 JAN · MUMBAI" y={470} color={WHITE} fg={NAVY} />
    <Swap at={T(93)} inAt={T(98)} out="KULDEEP" inn="HARSH DUBEY" y={640} />
    <Swap at={T(95)} inAt={T(101)} out="SIRAJ" inn="ANSHUL KAMBOJ" y={800} />
  </Scene>
);
const DATES: [string, string, string, string, number][] = [["3", "1ST ODI", "KOLKATA", "Eden Gardens", T(106)], ["6", "2ND ODI", "HYDERABAD", "Rajiv Gandhi Stadium", T(110)], ["9", "3RD ODI", "MUMBAI", "Wankhede", T(115)]];
const Schedule: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(104) - 0.05} to={T(120) - 0.05}>
      <Title at={T(104)} kicker="SCHEDULE" a="3 ODI," b="3 shehar" />
      {DATES.map(([d, n, c, v, at], i) => f >= F(at) - 3 && (
        <div key={c} data-el="card" data-kind="content" style={{ position: "absolute", left: 160, top: 460 + i * 190, width: 760, height: 160, borderRadius: 22, background: WHITE, display: "flex", alignItems: "center", gap: 28, padding: "0 28px", boxSizing: "border-box", transform: `scale(${pop(f, F(at) - 3)})`, boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>
          <div style={{ width: 110, height: 116, borderRadius: 16, background: GOLD, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, color: NAVY }}><div style={{ fontSize: 60, lineHeight: 1 }}>{d}</div><div style={{ fontSize: 22 }}>JAN</div></div>
          <div><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: "#2C63E0" }}>{n}</div><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 58, color: NAVY, lineHeight: 1 }}>{c}</div><div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 22, color: "#55607A" }}>{v}</div></div>
        </div>
      ))}
    </Scene>
  );
};
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const r = F(T(125));
  return (
    <Scene from={T(120) - 0.05} to={T(136) - 0.05}>
      <Title at={T(120)} kicker="ZIMBABWE KA INDIA TOUR" a="25 saal" b="baad!" />
      <div style={{ position: "absolute", left: 0, top: 470, width: 1080, display: "flex", justifyContent: "center", transform: `scale(${pop(f, F(T(120)))})` }}><ZimFlag w={300} /></div>
      <div style={{ position: "absolute", left: 0, top: 650, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 260, lineHeight: 1, color: GOLD, textShadow: "0 10px 40px rgba(0,0,0,0.4)", transform: `scale(${f >= r ? pop(f, r, 10) : 0.85})`, opacity: f >= r ? 1 : 0.35 }}>{f >= r ? Math.round(interpolate(f, [r, r + 20], [0, 25], clamp)) : "?"}</div>
      <Tag at={T(127)} text="SAAL BAAD! 😮" y={940} color={GOLD} fg={NAVY} />
      <Tag at={T(130)} text="Last bilateral tour of India: 2002" y={1060} color={NAVY} />
    </Scene>
  );
};
const Cta: React.FC = () => (
  <Scene from={T(136) - 0.05} to={END / 30 + 1}>
    <Title at={T(136)} kicker="AAPKA" a="Favourite" b="kaun?" />
    <Face k="rohit-sharma" at={T(136)} x={260} y={500} size={230} label="ROHIT" />
    <Face k="virat-kohli" at={T(137)} x={540} y={500} size={230} label="VIRAT" />
    <Face k="shreyas-iyer" at={T(138)} x={820} y={500} size={230} label="SHREYAS" />
    <Tag at={T(141)} text="💬 COMMENT KARO" y={880} color={GOLD} fg={NAVY} />
    <Tag at={T(145)} text="🔔 FOLLOW @odds._.decoded" y={990} color={RED} />
  </Scene>
);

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
    <div style={{ position: "absolute", top: 1524, left: 0, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 16, color: "rgba(255,255,255,0.7)", zIndex: 40 }}>source: BCCI via CREX, Wikipedia</div>
  </>
);

const CUES: [number, "whoosh" | "pop" | "impact" | "ding" | "riser"][] = [
  [0, "impact"], [T(8), "riser"], [T(31), "whoosh"], [T(34), "ding"], [T(41), "impact"], [T(44), "pop"], [T(47), "pop"], [T(49), "ding"],
  [T(54), "whoosh"], [T(56), "pop"], [T(59), "pop"], [T(69), "whoosh"], [T(70), "pop"], [T(78), "whoosh"], [T(83), "whoosh"],
  [T(89), "whoosh"], [T(93), "pop"], [T(95), "pop"], [T(98), "ding"], [T(101), "ding"], [T(104), "whoosh"], [T(106), "pop"], [T(110), "pop"], [T(115), "pop"],
  [T(120), "riser"], [T(125), "impact"], [T(136), "whoosh"], [T(141), "ding"],
];
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/sport-verdict.wav" volume={0.08} total={END} />
    {CUES.map(([t, n], i) => <Sfx key={i} at={F(t)} name={n} volume={n === "impact" ? 0.4 : 0.26} />)}
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Stage />
    <PitchPlay />
    <Hook />
    <Tease />
    <Squad />
    <Captain />
    <Rest />
    <Changes />
    <Schedule />
    <Reveal />
    <Cta />
    <Caption />
    <Credit />
    <Sounds />
  </ReelFrame>
);
