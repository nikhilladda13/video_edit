// Reel "od-rcb-spin" (@odds._.decoded): is RCB's spin the one weak spot? Idea and base script by the page owner.
// Template: "night scoreboard" (RCB black-red, gold numbers, floodlights, price bars and stat duel bars).
// Sources: Wikipedia "List of 2027 Indian Premier League personnel changes" (auction, opened 24 Dec 2026);
// Cricsheet IPL ball-by-ball (Krunal/Suyash 2026; spinners at Chinnaswamy vs other venues, 2023-26, own calculation).
// Photos: RCB squad tiles in public/players/rcb (07 Krunal, 11 Suyash). Badal Rawat has no official photo yet: silhouette.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import words from "../../../public/reels/od-rcb-spin/captions.words.json";

const HEAD = loadBarlowC("normal", { weights: ["700", "800"] }).fontFamily;
const BODY = loadInter("normal", { weights: ["600", "800", "900"] }).fontFamily;
export const AUDIO = "reels/od-rcb-spin/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const LAST = W[W.length - 1].end;
export const durationInFrames = Math.round((LAST + 1.4) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const T = (i: number) => W[i].start;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const RED = "#E0262E", GOLD = "#F2C14E", WHITE = "#FFFFFF", DARK = "#0E0306", PANEL = "#1F070C", MUTED = "rgba(255,255,255,0.6)", GREEN = "#2BD46F";

// ---------- background: night stadium with sweeping floodlights ----------
const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const sweep = Math.sin(f / 45) * 18;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(80% 55% at 50% 40%, #4A0B14 0%, #22050A 55%, ${DARK} 100%)`, overflow: "hidden" }}>
      {[-1, 1].map((s) => (
        <div key={s} style={{ position: "absolute", left: s < 0 ? -200 : 680, top: -200, width: 600, height: 1700, transformOrigin: "50% 0%", transform: `rotate(${s * (28 + sweep)}deg)`, background: "linear-gradient(rgba(255,240,200,0.16), rgba(255,240,200,0))", filter: "blur(10px)" }} />
      ))}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.035) 2px, transparent 2px)", backgroundSize: "60px 60px" }} />
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 60 + i * 72, top: 1270, width: 10, height: 10, borderRadius: 5, background: GOLD, opacity: 0.25 + 0.6 * Math.abs(Math.sin((f + i * 11) / 18)) }} />
      ))}
    </AbsoluteFill>
  );
};

// ---------- blocks ----------
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  if (f < F(from) || f >= F(to)) return null;
  const a = from === 0 ? 1 : ease(f, F(from), 4);
  return <AbsoluteFill style={{ opacity: Math.min(a, 1 - ease(f, F(to) - 3, 3)) }}>{children}</AbsoluteFill>;
};
const Title: React.FC<{ at: number; kicker: string; a: string; b?: string; br?: boolean; ks?: number }> = ({ at, kicker, a, b, br, ks = 30 }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 100, top: 250, width: 860, textAlign: "center", opacity: at <= 0 ? 1 : ease(f, F(at), 5), transform: `scale(${at <= 0 ? 1 : 0.7 + 0.3 * pop(f, F(at), 9)})` }}>
      <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: ks, letterSpacing: ks > 30 ? 2 : 5, color: GOLD }}>{kicker}</div>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 100, lineHeight: 0.95, color: WHITE, textTransform: "uppercase", marginTop: 8, textShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>
        {a}{br ? <br /> : " "}{b && <span style={{ color: RED }}>{b}</span>}
      </div>
    </div>
  );
};
const Tag: React.FC<{ at: number; text: string; y: number; bg?: string; fg?: string; size?: number }> = ({ at, text, y, bg = RED, fg = WHITE, size = 46 }) => {
  const f = useCurrentFrame();
  if (f < F(at)) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 100, top: y, width: 880, textAlign: "center", transform: `scale(${pop(f, F(at))})` }}>
      <span style={{ fontFamily: BODY, fontWeight: 900, fontSize: size, color: fg, background: bg, border: `4px solid ${WHITE}`, borderRadius: 14, padding: "8px 26px", display: "inline-block" }}>{text}</span>
    </div>
  );
};
const Face: React.FC<{ n: string; at: number; x: number; y: number; size?: number; label: string; sub?: string }> = ({ n, at, x, y, size = 300, label, sub }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y, width: size, textAlign: "center", transform: `scale(${pop(f, F(at))})` }}>
      <div style={{ width: size, height: size, borderRadius: size / 2, border: `${Math.round(size / 28)}px solid ${GOLD}`, background: "linear-gradient(#3A0A12,#14030A)", overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
        <Img src={staticFile(`players/rcb/${n}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%", transform: "scale(1.35) translateY(9%)" }} />
      </div>
      <div style={{ marginTop: 14 }}><span style={{ fontFamily: BODY, fontWeight: 900, fontSize: Math.max(24, size * 0.1), color: WHITE, background: RED, border: `3px solid ${WHITE}`, borderRadius: 10, padding: "4px 14px", whiteSpace: "nowrap" }}>{label}</span></div>
      {sub && <div style={{ marginTop: 12, fontFamily: BODY, fontWeight: 800, fontSize: Math.max(22, size * 0.085), color: GOLD, whiteSpace: "nowrap" }}>{sub}</div>}
    </div>
  );
};
// horizontal duel bar: label, value, fill relative to max
const Bar: React.FC<{ at: number; y: number; label: string; value: number; max: number; text: string; color: string; dur?: number }> = ({ at, y, label, value, max, text, color, dur = 20 }) => {
  const f = useCurrentFrame();
  if (f < F(at) - 2) return null;
  const k = ease(f, F(at), dur);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 100, top: y, width: 840, opacity: ease(f, F(at) - 2, 5) }}>
      <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 32, color: WHITE, marginBottom: 10 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ flex: 1, height: 64, borderRadius: 14, background: "rgba(255,255,255,0.1)", border: "3px solid rgba(255,255,255,0.35)", overflow: "hidden" }}>
          <div style={{ width: `${(value / max) * 100 * k}%`, height: "100%", background: color, borderRadius: 10 }} />
        </div>
        <div style={{ width: 200, fontFamily: HEAD, fontWeight: 800, fontSize: 70, color, textAlign: "right", whiteSpace: "nowrap" }}>{text}</div>
      </div>
    </div>
  );
};

// ---------- scenes ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const slot = (i: number, yr: string, at: number, q?: boolean) => (
    <div key={yr} style={{ width: 240, height: 300, borderRadius: 24, background: q ? "rgba(224,38,46,0.18)" : PANEL, border: `5px ${q ? "dashed" : "solid"} ${q ? RED : GOLD}`, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${at <= 0 ? 1 : pop(f, F(at))}) rotate(${q ? Math.sin(f / 4) * 5 : 0}deg)`, opacity: at <= 0 ? 1 : ease(f, F(at), 4) }}>
      <div style={{ fontSize: 130, lineHeight: 1, filter: q ? "grayscale(1) opacity(0.35)" : "none" }}>🏆</div>
      {q && <div style={{ position: "absolute", fontFamily: HEAD, fontWeight: 800, fontSize: 150, color: RED }}>?</div>}
      <div style={{ marginTop: 16, fontFamily: HEAD, fontWeight: 800, fontSize: 54, color: q ? RED : GOLD }}>{yr}</div>
    </div>
  );
  return (
    <Scene from={0} to={T(10) - 0.05}>
      <Title at={0} kicker="PACE ₹2.3 CR | SPIN ₹30 L" ks={46} a="Kya ye ek galti" b="hat-trick rokegi?" br />
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 110, top: 560, width: 840, display: "flex", justifyContent: "space-between" }}>
        {slot(0, "2025", 0)}
        {slot(1, "2026", 0)}
        {slot(2, "2027", T(4), true)}
      </div>
      <Tag at={T(6)} text="HAT-TRICK? 🤔" y={940} />
    </Scene>
  );
};
const Loop: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(10) - 0.05} to={T(21) - 0.05}>
      <Title at={T(10)} kicker="END TAK RUKNA" a="Chinnaswamy ka" b="1 number" br />
      <div style={{ position: "absolute", left: 340, top: 600, width: 400, height: 300, borderRadius: 26, background: PANEL, border: `6px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 220, color: GOLD, transform: `scale(${pop(f, F(T(14)))}) rotate(${Math.sin(f / 6) * 3}deg)`, boxShadow: "0 0 60px rgba(242,193,78,0.35)" }}>?.??</div>
      <Tag at={T(18)} text="sab bata dega 👇" y={960} bg={PANEL} />
    </Scene>
  );
};
const Champ: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(21) - 0.05} to={T(29) - 0.05}>
      <Title at={T(21)} kicker="BACK-TO-BACK" a="Champion" b="RCB" />
      <div style={{ position: "absolute", left: 0, top: 520, width: 1080, textAlign: "center", fontSize: 200, transform: `scale(${pop(f, F(T(21)))})` }}>🏆🏆</div>
      <Tag at={T(21) + 0.3} text="2025 · 2026" y={770} bg={GOLD} fg={DARK} />
      {f >= F(T(24)) && (
        <div data-el="card" data-kind="content" style={{ position: "absolute", left: 0, top: 900, width: 1080, textAlign: "center", transform: `scale(${pop(f, F(T(25)))})` }}>
          <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: 40, color: WHITE }}>BATTING </span>
          <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 130, color: GREEN }}>10/10</span>
          <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 24, color: MUTED }}>humari rating (opinion)</div>
        </div>
      )}
    </Scene>
  );
};
const Spin: React.FC = () => (
  <Scene from={T(29) - 0.05} to={T(35) - 0.05}>
    <Title at={T(29)} kicker="PROVEN SPIN?" a="Sirf" b="do" />
    <Face n="07" at={T(30)} x={300} y={500} label="KRUNAL PANDYA" sub="14 wkt · econ 8.42" />
    <Face n="11" at={T(31)} x={780} y={500} label="SUYASH SHARMA" sub="9 wkt · econ 9.21" />
    <Tag at={T(32)} text="IPL 2026" y={1010} bg={PANEL} size={34} />
  </Scene>
);
const Auction: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(35) - 0.05} to={T(44) - 0.05}>
      <Title at={T(35)} kicker="AUCTION 2027" a="Naya" b="spinner?" />
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 290, top: 480, width: 500, height: 560, borderRadius: 28, background: PANEL, border: `5px solid ${GOLD}`, textAlign: "center", transform: `scale(${pop(f, F(T(38)))})`, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
        <svg width={260} height={260} viewBox="0 0 100 100" style={{ marginTop: 30 }}>
          <circle cx={50} cy={36} r={20} fill="rgba(255,255,255,0.28)" />
          <path d="M14 96 C14 66 30 58 50 58 C70 58 86 66 86 96 Z" fill="rgba(255,255,255,0.28)" />
          <text x={50} y={44} textAnchor="middle" fontSize={22} fontWeight={900} fill={GOLD} fontFamily="sans-serif">?</text>
        </svg>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 76, color: WHITE, lineHeight: 1 }}>BADAL RAWAT</div>
        {f >= F(T(40)) && <div style={{ marginTop: 16 }}><span style={{ fontFamily: BODY, fontWeight: 900, fontSize: 32, color: DARK, background: WHITE, borderRadius: 10, padding: "4px 16px" }}>UNCAPPED</span></div>}
        {f >= F(T(41)) && <div style={{ marginTop: 14, fontFamily: HEAD, fontWeight: 800, fontSize: 96, color: GOLD, transform: `scale(${pop(f, F(T(41)))})` }}>₹30 L</div>}
      </div>
      {f >= F(T(43)) && <div style={{ position: "absolute", left: 640, top: 470, transform: `rotate(12deg) scale(${pop(f, F(T(43)))})` }}><span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 90, color: WHITE, background: RED, border: `5px solid ${WHITE}`, borderRadius: 16, padding: "0 26px" }}>BAS.</span></div>}
    </Scene>
  );
};
const Data: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(44) - 0.05} to={T(67) - 0.05}>
      <Title at={T(44)} kicker="AB WOH NUMBER" a="Spinners ki" b="pitai" />
      {f >= F(T(47)) && <Tag at={T(47)} text="🏟️ CHINNASWAMY vs BAAKI GROUNDS" y={470} bg={PANEL} size={36} />}
      <Bar at={T(51)} y={580} label="Economy · Chinnaswamy" value={9.12} max={10} text="9.12" color={RED} />
      <Bar at={T(54)} y={740} label="Economy · baaki grounds" value={8.46} max={10} text="8.46" color={GREEN} />
      <Bar at={T(58)} y={920} label="1 wicket ke run · Chinnaswamy" value={37} max={40} text="37" color={RED} />
      <Bar at={T(64)} y={1080} label="1 wicket ke run · baaki grounds" value={29} max={40} text="29" color={GREEN} />
      <div style={{ position: "absolute", left: 0, top: 1240, width: 1080, textAlign: "center", fontFamily: BODY, fontWeight: 600, fontSize: 22, color: MUTED }}>Cricsheet data, IPL 2023-26 · spinners · our calculation</div>
    </Scene>
  );
};
const Twist: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(67) - 0.05} to={T(80) - 0.05}>
      <Title at={T(67)} kicker="PAR RUKO..." a="Isi spin se" b="trophy!" br />
      <div style={{ position: "absolute", left: 0, top: 560, width: 1080, textAlign: "center", fontSize: 230, transform: `scale(${pop(f, F(T(73)))}) rotate(${Math.sin(f / 8) * 4}deg)` }}>🏆</div>
      <Tag at={T(75)} text="IPL 2026 CHAMPION" y={850} bg={GOLD} fg={DARK} />
      <Face n="07" at={T(77)} x={330} y={960} size={190} label="KRUNAL" />
      <Face n="11" at={T(77) + 0.2} x={750} y={960} size={190} label="SUYASH" />
    </Scene>
  );
};
const Ask: React.FC = () => (
  <Scene from={T(80) - 0.05} to={T(92) - 0.05}>
    <Title at={T(80)} kicker="SAWAAL EK HI HAI" a="Spin chalega" b="ya doobega?" br />
    <Tag at={T(87)} text="🅰️ CHALEGA" y={640} bg={GREEN} fg={DARK} size={64} />
    <Tag at={T(90)} text="🅱️ HAT-TRICK ROKEGA" y={800} bg={RED} size={64} />
  </Scene>
);
const Cta: React.FC = () => (
  <Scene from={T(92) - 0.05} to={END / 30 + 1}>
    <Title at={T(92)} kicker="COMMENT KARO" a="A ya" b="B?" />
    <Tag at={T(94)} text="🅰️ CHALEGA" y={500} bg={GREEN} fg={DARK} size={56} />
    <Tag at={T(96)} text="🅱️ NAHI CHALEGA" y={640} bg={RED} size={56} />
    <Tag at={T(99)} text="📤 US RCB FAN KO BHEJO" y={820} bg={GOLD} fg={DARK} />
    <Tag at={T(112)} text="🔔 FOLLOW @odds._.decoded" y={950} bg={PANEL} />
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
      <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: 34, background: WHITE, borderRadius: 10, padding: "6px 16px", whiteSpace: "nowrap" }}>
        {W.slice(g.a, g.b + 1).map((w, n) => {
          const c = w.word.replace(/\.\.\.$/, "").replace(/[,!?:]+$/, "").replace(/\.$/, "");
          return <span key={n} style={{ color: sec >= w.start - 0.03 ? (n === g.b - g.a ? RED : DARK) : "rgba(14,3,6,0.35)", marginRight: n === g.b - g.a ? 0 : 10 }}>{c}</span>;
        })}
      </span>
    </div>
  );
};
const Credit: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 1490, left: 0, width: 1080, textAlign: "center", fontFamily: BODY, fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.85)", zIndex: 40 }}>@odds._.decoded</div>
    <div style={{ position: "absolute", top: 1524, left: 0, width: 1080, textAlign: "center", fontFamily: BODY, fontWeight: 600, fontSize: 16, color: "rgba(255,255,255,0.6)", zIndex: 40 }}>auction: Wikipedia · stats: Cricsheet · photos: royalchallengers.com</div>
  </>
);

const CUES: [number, "whoosh" | "pop" | "impact" | "ding" | "riser" | "tick"][] = [
  [0, "impact"], [T(3), "pop"], [T(4), "impact"], [T(6), "ding"], [T(10), "whoosh"], [T(14), "pop"], [T(21), "whoosh"], [T(25), "ding"],
  [T(29), "whoosh"], [T(32), "pop"], [T(34), "pop"], [T(35), "whoosh"], [T(38), "pop"], [T(41), "ding"], [T(43), "impact"],
  [T(44), "riser"], [T(51), "whoosh"], [T(54), "whoosh"], [T(58), "whoosh"], [T(64), "whoosh"], [T(67), "impact"], [T(73), "ding"],
  [T(80), "whoosh"], [T(87), "pop"], [T(90), "pop"], [T(92), "whoosh"], [T(99), "ding"], [T(112), "pop"],
];
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/sport-rcb.wav" volume={0.08} total={END} />
    {CUES.map(([t, n], i) => <Sfx key={i} at={F(t)} name={n} volume={n === "impact" ? 0.4 : 0.26} />)}
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Stage />
    <Hook />
    <Loop />
    <Champ />
    <Spin />
    <Auction />
    <Data />
    <Twist />
    <Ask />
    <Cta />
    <Caption />
    <Credit />
    <Sounds />
  </ReelFrame>
);
