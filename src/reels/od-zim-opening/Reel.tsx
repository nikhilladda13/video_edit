// Reel "od-zim-opening" (@odds._.decoded): opening battle vs Zimbabwe, a remake of the user's reference reel (same flow, our words).
// Facts: squad = Wikipedia "Zimbabwean cricket team in India in 2026-27" + CREX (BCCI release); Gaikwad 105 (83) at No.4 vs SA, Raipur,
// 3 Dec 2025 (ICC, Cricket.com); Kishan at No.4 vs Sri Lanka, Dec 2026 (Outlook, ICC). Batting order = our opinion, shown as such.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { PitchPlay } from "../od-ind-zim-squad/PitchPlay";
import words from "../../../public/reels/od-zim-opening/captions.words.json";

const FONT = loadFont("normal", { weights: ["600", "800", "900"] }).fontFamily;
export const AUDIO = "reels/od-zim-opening/vo.wav";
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
const pic = (k: string) => staticFile(`players/${IND[k] ?? k}.png`);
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
const Vs: React.FC<{ t: number; y?: number; word?: string; label?: [string, string] }> = ({ t, y = 520, word = "VS", label = ["OPENER?", "OPENER?"] }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Face k="ruturaj" at={t} x={330} y={y} size={300} label="RUTU" badge="1" />
      <Face k="ishan-kishan" at={t + 0.15} x={750} y={y} size={300} label="KISHAN" badge="2" />
      <div style={{ position: "absolute", left: 480, top: y + 100, width: 120, height: 120, borderRadius: 60, background: GOLD, color: NAVY, fontFamily: FONT, fontWeight: 900, fontSize: word.length > 2 ? 40 : 56, display: "flex", alignItems: "center", justifyContent: "center", border: `5px solid ${WHITE}`, transform: `scale(${pop(f, F(t) + 6)})` }}>{word}</div>
    </>
  );
};

// ---------- batting order board ----------
type Row = { k?: string; name: string; tag?: string; tc?: string; t: number };
const Board: React.FC<{ rows: (Row | null)[]; y?: number; hi?: number[] }> = ({ rows, y = 440, hi = [] }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 130, top: y, width: 820 }}>
      {rows.map((r, i) => {
        const on = r && f >= F(r.t);
        const k = r ? ease(f, F(r.t), 7) : 0;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, height: 104, marginBottom: 14, borderRadius: 18, overflow: "hidden", background: hi.includes(i) ? "rgba(229,56,59,0.35)" : "rgba(10,30,92,0.75)", border: `4px solid ${hi.includes(i) ? RED : "rgba(255,255,255,0.35)"}`, padding: "0 20px" }}>
            <div style={{ width: 64, height: 64, borderRadius: 12, background: GOLD, color: NAVY, fontFamily: FONT, fontWeight: 900, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
            {on && r ? (
              <div style={{ display: "flex", alignItems: "center", gap: 18, flex: 1, minWidth: 0, opacity: k }}>
                {r.k ? <Img src={pic(r.k)} style={{ width: 76, height: 76, borderRadius: 38, objectFit: "cover", objectPosition: "50% 15%", border: `3px solid ${GOLD}`, background: PILL }} /> : null}
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: WHITE, flex: 1, whiteSpace: "nowrap" }}>{r.name}</span>
                {r.tag ? <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 24, color: NAVY, background: r.tc ?? GOLD, borderRadius: 8, padding: "4px 12px" }}>{r.tag}</span> : null}
              </div>
            ) : <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, color: GOLD, flex: 1, textAlign: "center" }}>?</span>}
          </div>
        );
      })}
    </div>
  );
};
const Stat: React.FC<{ t: number; x: number; y: number; big: string; small: string }> = ({ t, x, y, big, small }) => {
  const f = useCurrentFrame();
  if (f < F(t)) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: x - 170, top: y, width: 340, borderRadius: 22, background: "rgba(10,30,92,0.85)", border: `4px solid ${GOLD}`, textAlign: "center", padding: "16px 10px", transform: `scale(${pop(f, F(t))})` }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 76, color: GOLD, lineHeight: 1 }}>{big}</div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: WHITE, marginTop: 8 }}>{small}</div>
    </div>
  );
};

const Visuals: React.FC = () => {
  const f = useCurrentFrame();
  const s = {
    hook: 0, gill: at("Gill"), agar: at("Agar"), ruko: at("Lekin"), rahul: at("Jawab:"), khel: at("Ab"), raay: at("Hamari"),
    wajah: at("Rutu", 4), khatra: at("Lekin", 1), cta: at("Tum"),
  };
  const kishanOpen = f >= F(at("aur", 1));
  const iyerIn = f >= F(at("Iyer"));
  return (
    <>
      <Scene from={0} to={s.gill}>
        <Title at={0} a="Opening ki" b="ladai" />
        <Vs t={-0.3} y={480} />
        {f < F(at("captain")) ? null : <Face k="shreyas-iyer" at={at("captain")} x={540} y={930} size={250} label="CAPTAIN IYER" gray={false} ring={RED} />}
        <Tag at={at("khatre")} text="ASLI KHATRA KISE?" y={850} color={RED} />
      </Scene>

      <Scene from={s.gill} to={s.agar}>
        <Title at={s.gill} a="Opening" b="kaun" c="karega?" />
        {f < F(at("Rohit")) ? <Face k="shubman-gill" at={s.gill} x={540} y={470} size={340} label="IS SERIES MEIN NAHI" gray ring={RED} /> : (
          <>
            <Face k="rohit-sharma" at={at("Rohit")} x={330} y={500} size={300} label="ROHIT" />
            <div style={{ position: "absolute", left: 600, top: 500, width: 300, height: 300, borderRadius: 150, border: `10px dashed ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 160, color: GOLD, transform: `scale(${pop(f, F(at("Rohit")) + 5)})` }}>?</div>
          </>
        )}
      </Scene>

      <Scene from={s.agar} to={s.rahul}>
        <Title at={s.agar} a={f >= F(s.ruko) ? "Captain" : "Agar"} b={f >= F(s.ruko) ? "kahan" : kishanOpen ? "Kishan" : "Rutu"} c={f >= F(s.ruko) ? "khelenge?" : "opening?"} />
        <Board hi={iyerIn ? [3] : []} rows={[
          { k: "rohit-sharma", name: "ROHIT", t: s.agar },
          kishanOpen ? { k: "ishan-kishan", name: "KISHAN", tag: "WK", t: at("aur", 1) } : { k: "ruturaj", name: "RUTU", t: at("Rutu", 1) },
          { k: "virat-kohli", name: "KOHLI", t: s.agar },
          iyerIn ? { k: "shreyas-iyer", name: "IYER", tag: "CAPTAIN", tc: RED, t: at("Iyer") } : kishanOpen ? { k: "ruturaj", name: "RUTU", t: at("Rutu", 2) } : { k: "ishan-kishan", name: "KISHAN", tag: "WK", t: at("Kishan", 1) },
          null,
        ]} />
        <Tag at={at("kahan")} text="CAPTAIN KAHAN?" y={1060} color={RED} />
      </Scene>

      <Scene from={s.rahul} to={s.khel}>
        <Title at={s.rahul} a="Jawab yahan" b="chhupa" c="hai" />
        {f < F(at("yaani")) ? <Face k="kl-rahul" at={s.rahul} x={540} y={470} size={340} label="IS SERIES MEIN NAHI" gray ring={RED} /> : (
          <Board rows={[
            { k: "rohit-sharma", name: "ROHIT", t: -1 }, { k: "ruturaj", name: "RUTU", t: -1 }, { k: "virat-kohli", name: "KOHLI", t: -1 }, { k: "ishan-kishan", name: "KISHAN", tag: "WK", t: -1 },
            { name: "KHAALI JAGAH!", tag: "NO. 5", tc: GREEN, t: at("khaali") },
          ]} hi={[4]} />
        )}
      </Scene>

      <Scene from={s.khel} to={s.raay}>
        <Title at={s.khel} a="No. 4 ke" b="2 daavedaar" />
        {f < F(at("Kishan", 3)) ? <Tag at={s.khel} text="ASLI KHEL" y={640} color={GOLD} fg={NAVY} /> : null}
        <Face k="ishan-kishan" at={at("Kishan", 3)} x={320} y={430} size={260} label="KISHAN" badge="1" />
        <Stat t={at("Sri")} x={320} y={790} big="NO. 4" small="vs SRI LANKA, DEC 2026" />
        <Face k="ruturaj" at={at("Rutu", 3)} x={760} y={430} size={260} label="RUTU" badge="2" />
        <Stat t={at("105")} x={760} y={790} big="105" small="83 BALLS · NO. 4 PAR" />
        <Tag at={at("dono")} text="DONO OPENER BHI!" y={1040} color={GREEN} />
      </Scene>

      <Scene from={s.raay} to={s.wajah}>
        <Title at={s.raay} a="Hamara" b="batting order" />
        <Board rows={[
          { k: "rohit-sharma", name: "ROHIT", t: at("Rohit-Rutu") },
          { k: "ruturaj", name: "RUTU", t: at("Rohit-Rutu") + 0.4 },
          { k: "virat-kohli", name: "KOHLI", t: at("Kohli,") },
          { k: "ishan-kishan", name: "KISHAN", tag: "WK", t: at("Kishan", 4) },
          { k: "shreyas-iyer", name: "IYER", tag: "CAPTAIN", t: at("Iyer", 1) },
        ]} />
        <Tag at={s.raay + 0.3} text="YE HAMARI RAAY HAI" y={1060} color={GOLD} fg={NAVY} />
      </Scene>

      <Scene from={s.wajah} to={s.khatra}>
        <Title at={s.wajah} a="Wajah" b="saaf" c="hai" />
        <Face k="ruturaj" at={s.wajah} x={320} y={460} size={290} label="OPENING = ASLI ROLE" />
        <Face k="ishan-kishan" at={at("beech")} x={760} y={460} size={290} label="NO.4 PAR LEFT-HANDER" />
      </Scene>

      <Scene from={s.khatra} to={s.cta}>
        <Title at={s.khatra} a="Lekin ek" b="khatra!" />
        {f < F(at("toh", 5)) ? <Face k="shreyas-iyer" at={s.khatra} x={540} y={440} size={340} label="NO.4 NAHI CHHODA TO?" ring={RED} /> : (
          <>
            <Vs t={at("toh", 5)} y={470} word="YA" />
            <Tag at={at("bahar.")} text="EK BAHAR BAITHEGA!" y={880} color={RED} />
          </>
        )}
      </Scene>

      <Scene from={s.cta} to={END / 30 + 1}>
        <Title at={s.cta} a="Aap captain" b="hote" c="toh?" />
        <Tag at={s.cta + 0.2} text="ROHIT KE SAATH OPENER KAUN?" y={400} color={RED} />
        <Vs t={at("kise")} y={520} word="YA" />
        <Tag at={at("Comment")} text="COMMENT KARO 👇" y={940} color={GOLD} fg={NAVY} />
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
    <div style={{ position: "absolute", top: 1524, left: 0, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 16, color: "rgba(255,255,255,0.7)", zIndex: 40 }}>source: BCCI via CREX, ICC, Outlook · batting order = our opinion</div>
  </>
);
const Sounds: React.FC = () => {
  const cues: [number, "whoosh" | "pop" | "impact" | "ding" | "riser"][] = [
    [0, "impact"], [at("khatre"), "riser"], [at("Gill"), "whoosh"], [at("Rohit"), "pop"], [at("Agar"), "whoosh"], [at("Rutu", 1), "pop"], [at("Kishan", 1), "pop"],
    [at("aur", 1), "whoosh"], [at("Lekin"), "impact"], [at("Iyer"), "pop"], [at("Jawab:"), "whoosh"], [at("khaali"), "ding"], [at("Ab"), "riser"],
    [at("Sri"), "pop"], [at("105"), "impact"], [at("dono"), "ding"], [at("Hamari"), "whoosh"], [at("Kohli,"), "pop"], [at("Kishan", 4), "pop"], [at("Iyer", 1), "pop"],
    [at("Rutu", 4), "whoosh"], [at("Lekin", 1), "impact"], [at("bahar."), "impact"], [at("Tum"), "whoosh"], [at("Comment"), "ding"],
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
