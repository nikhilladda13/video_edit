// Reel "ipl27-xi-rcb" (@odds._.decoded): IPL 2027 Rating series, Part 1, RCB.
// XI given by the user. Facts: Wikipedia "2026 Indian Premier League final" + "2026 Royal Challengers Bengaluru season".
// Photos: 2027-kit squad tiles (public/squads27tile/rcb, order = src/reels/ipl27-squads/data.ts).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
import { timing } from "../../timing";
import words from "../../../public/reels/ipl27-xi-rcb/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ipl27-xi-rcb/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

/** Sporty slanted headline face + label face (v3 restyle). */
const DISPLAY = loadBarlowC("italic", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const MONT = loadKanit("italic", { weights: ["600", "800", "900"], subsets: ["latin"] }).fontFamily;
loadKanit("normal", { weights: ["600", "800", "900"], subsets: ["latin"] });
const HEAD: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", letterSpacing: 1 };
const WHITE = "#FFFFFF";
const GOLD = "#E6C27A";
const GOLD2 = "#FFE3A3";
const RED = "#E0262E";
const GREEN = "#2BD46F";
const DIM = "rgba(255,255,255,0.18)";
const DARK = "#14030A";
const LOGO = "logos/rcb.svg";
const tile = (n: number) => `players/rcb/${String(n).padStart(2, "0")}.png`;
/** Studio backdrop behind the transparent official cut-outs (royalchallengers.com). */
const PHOTO_BG = "radial-gradient(circle at 50% 38%, #C21A30 0%, #7A0B1B 55%, #2A0610 100%)";

const S = {
  hook: [0, w(29, 10.42)],
  facts: [w(29, 10.42), w(40, 17.38)],
  home: [w(40, 17.38), w(42, 18.64)],
  xi: [w(42, 18.64), w(68, 31.58)],
  weak: [w(68, 31.58), w(84, 38.04)],
  rating: [w(84, 38.04), w(104, 48.32)],
  cta: [w(104, 48.32), durationInFrames],
} as const;

// Probable XII (user's list). n = photo number, at = the word where the name is spoken.
type P = { name: string; role: string; n: number; at: number; o?: boolean; c?: boolean; wk?: boolean; imp?: boolean };
const XI: P[] = [
  { name: "Virat Kohli", role: "BAT", n: 2, at: w(47, 20.42) },
  { name: "Phil Salt", role: "BAT", n: 3, at: w(48, 20.72), o: true },
  { name: "D. Padikkal", role: "BAT", n: 4, at: w(49, 21.18) },
  { name: "Rajat Patidar", role: "BAT", n: 1, at: w(52, 22.52), c: true },
  { name: "Tim David", role: "BAT", n: 6, at: w(54, 24.10), o: true },
  { name: "Jitesh Sharma", role: "WK", n: 5, at: w(56, 24.68), wk: true },
  { name: "Krunal Pandya", role: "ALL-ROUND", n: 7, at: w(57, 25.14) },
  { name: "R. Shepherd", role: "ALL-ROUND", n: 8, at: w(58, 25.60), o: true },
  { name: "Bhuvneshwar", role: "PACE", n: 10, at: w(60, 26.96) },
  { name: "J. Hazlewood", role: "PACE", n: 9, at: w(61, 27.62), o: true },
  { name: "Rasikh Salam", role: "PACE", n: 13, at: w(62, 28.12) },
  { name: "Suyash Sharma", role: "SPIN", n: 11, at: w(66, 30.00), imp: true },
];

const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};
const pop = (f: number, at: number) => (f >= at ? interpolate(f, [at, at + 5, at + 10], [1.25, 0.95, 1], clamp) : 1);

/* ---------------------------------------------------------------- building blocks */

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${DARK} 0%, #4A0609 40%, #9E0F16 80%, #B3141B 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 8px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 8px)" }} />
      <Img src={staticFile(LOGO)} style={{ position: "absolute", left: 140, top: 560, width: 800, height: 800, objectFit: "contain", opacity: 0.05 }} />
      <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 42%, rgba(255,227,163,0.08) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 60% at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)" }} />
    </AbsoluteFill>
  );
};

const Header: React.FC = () => (
  <div style={{ position: "absolute", top: 230, left: 60, right: 120, display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 64, height: 64, borderRadius: 32, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", border: `3px solid ${GOLD}` }}>
      <Img src={staticFile(LOGO)} style={{ width: 46, height: 46, objectFit: "contain" }} />
    </div>
    <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: GOLD, letterSpacing: 3 }}>IPL 2027 RATING · PART 1</div>
  </div>
);

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 600, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>
    @odds._.decoded
  </div>
);

/** Apple emoji image with a springy pop-in and a gentle wobble. */
const Emoji: React.FC<{ name: string; size: number; at?: number; still?: boolean }> = ({ name, size, at, still }) => {
  const f = useCurrentFrame();
  const a = at ?? 0;
  const k = at === undefined ? 1 : interpolate(f, [a, a + 5, a + 9], [0, 1.3, 1], clamp);
  const wob = still ? 0 : Math.sin((f + size) / 7) * 6;
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, verticalAlign: "middle", display: "inline-block",
    transform: `scale(${k}) rotate(${wob}deg)`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.45))" }} />;
};

const Big: React.FC<{ at: number; size: number; color?: string; children: React.ReactNode; top: number; emoji?: string }> = ({ at, size, color = WHITE, children, top, emoji }) => {
  const f = useCurrentFrame();
  const k = useK(at, 8);
  const sc = f >= at ? interpolate(f, [at, at + 5, at + 10], [1.18, 0.97, 1], clamp) : 1;
  const fill = color === WHITE ? `linear-gradient(180deg, #FFFFFF 30%, #FFE3A3 100%)` : `linear-gradient(180deg, #FFF4D6 0%, ${color} 45%, #D99A2B 100%)`;
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center", alignItems: "center", gap: size * 0.12,
      opacity: k, transform: `translateX(${(1 - k) * -60}px) skewX(${(1 - k) * -12}deg) scale(${sc})` }}>
      <span style={{ ...HEAD, fontSize: size, lineHeight: 1.02, textTransform: "uppercase", background: fill, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
        filter: "drop-shadow(0 4px 0 #3A050C) drop-shadow(0 10px 24px rgba(0,0,0,0.55))", paddingRight: 8 }}>{children}</span>
      {emoji ? <Emoji name={emoji} size={size * 0.9} at={at + 4} /> : null}
    </div>
  );
};

const Chip: React.FC<{ at: number; text: React.ReactNode; win?: boolean }> = ({ at, text, win }) => {
  const k = useK(at, 7);
  const f = useCurrentFrame();
  return (
    <div style={{ width: 160, height: 150, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
      background: k > 0.5 ? (win ? `linear-gradient(180deg, ${GOLD2}, ${GOLD})` : "rgba(255,255,255,0.08)") : "rgba(255,255,255,0.03)",
      border: `3px solid ${k > 0.5 ? (win ? GOLD2 : "rgba(255,255,255,0.35)") : "rgba(255,255,255,0.06)"}`, opacity: 0.25 + 0.75 * k, transform: `scale(${pop(f, at)})`,
      boxShadow: win && k > 0.5 ? `0 0 40px ${GOLD}88` : "none" }}>
      <div style={{ ...HEAD, fontSize: 50, color: win ? DARK : WHITE }}>{text}</div>
      <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 22, color: win ? DARK : "#FF9AA2" }}><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Emoji name={win ? "trophy" : "cross"} size={22} still />{win ? "CHAMPS" : "RUNNER-UP"}</span></div>
    </div>
  );
};

const FactCard: React.FC<{ at: number; top: number; emoji: string; title: string; sub: string }> = ({ at, top, emoji, title, sub }) => {
  const k = useK(at, 9);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top, boxSizing: "border-box", borderRadius: 26, padding: "24px 30px", display: "flex", alignItems: "center", gap: 24,
      background: "rgba(20,3,10,0.55)", border: `3px solid ${k > 0.5 ? GOLD : "rgba(255,255,255,0.08)"}`, opacity: k, transform: `translateX(${(1 - k) * -40}px)` }}>
      <Emoji name={emoji} size={86} />
      <div>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 42, color: WHITE, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 600, fontSize: 28, color: GOLD2, marginTop: 6 }}>{sub}</div>
      </div>
    </div>
  );
};

/** One player card in the XI grid: dim slot until named, then the photo lights up. */
const PlayerCard: React.FC<{ p: P; i: number; left: number; top: number; next?: number }> = ({ p, i, left, top, next }) => {
  const f = useCurrentFrame();
  const k = useK(p.at, 8);
  const live = f >= p.at && (next === undefined || f < next + 6);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, top, width: 210, transform: `scale(${f >= p.at ? interpolate(f, [p.at, p.at + 6, p.at + 11], [1.12, 0.97, 1], clamp) : 1})` }}>
      <div style={{ position: "relative", width: 210, height: 190, borderRadius: 20, overflow: "hidden", boxSizing: "border-box",
        border: `4px solid ${k > 0.5 ? (live ? GOLD2 : GOLD) : "rgba(255,255,255,0.12)"}`, background: "rgba(255,255,255,0.05)",
        boxShadow: live ? `0 0 36px ${GOLD}AA` : "0 12px 26px rgba(0,0,0,0.45)" }}>
        <Img src={staticFile(tile(p.n))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: k, filter: `saturate(${0.3 + 0.7 * k})` }} />
        {k < 0.5 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...HEAD, fontSize: 64, color: "rgba(255,255,255,0.22)" }}>{p.imp ? "#12" : `#${i + 1}`}</div> : null}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(255,255,255,0.18), transparent 35%)" }} />
        <div style={{ position: "absolute", left: 8, top: 8, minWidth: 40, height: 40, padding: "0 8px", boxSizing: "border-box", borderRadius: 20, background: p.imp ? RED : DARK,
          border: `2px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: p.imp ? 16 : 22, color: WHITE }}>
          {p.imp ? "IMPACT" : i + 1}
        </div>
        {p.o ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="plane" size={26} /></div> : null}
        {p.c ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 22, color: DARK, opacity: k }}><Emoji name="crown" size={28} still /></div> : null}
        {p.wk ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="gloves" size={28} still /></div> : null}
      </div>
      <div style={{ marginTop: 8, textAlign: "center", opacity: 0.25 + 0.75 * k }}>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 19, color: WHITE, lineHeight: 1.05, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: -0.3 }}>{k > 0.5 ? p.name : "\u00a0"}</div>
        <div style={{ display: "inline-block", marginTop: 5, padding: "3px 12px", borderRadius: 12, background: p.wk ? GOLD : "rgba(255,255,255,0.14)", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 16,
          color: p.wk ? DARK : GOLD2, letterSpacing: 1, opacity: k }}>{p.role}{p.c ? " · CAPTAIN" : ""}</div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const loop1 = useK(w(13, 5.14), 7);
  const loop2 = useK(w(17, 6.84), 8);
  const choice = (at: number, emoji: string, label: string, tilt: number) => {
    const k = interpolate(f, [at, at + 5, at + 9], [0, 1.15, 1], clamp);
    return (
      <div data-el="card" data-kind="content" style={{ width: 370, height: 230, borderRadius: 28, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
        background: "rgba(20,3,10,0.65)", border: `4px solid ${GOLD}`, transform: `scale(${k}) rotate(${tilt}deg)`, boxShadow: `0 0 40px ${GOLD}55` }}>
        <Emoji name={emoji} size={96} />
        <div style={{ ...HEAD, fontSize: 58, color: WHITE, lineHeight: 1, whiteSpace: "nowrap" }}>{label}</div>
      </div>
    );
  };
  return (
    <>
      <div data-el="title" data-kind="content" style={{ position: "absolute", top: 330, left: 60, right: 120, display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
        <Emoji name="trophy" size={60} still /><Emoji name="trophy" size={60} still />
        <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: GOLD2, letterSpacing: 2 }}>BACK-TO-BACK CHAMPIONS</span>
      </div>
      <Big at={-10} size={104} top={410}>AUCTION MEIN</Big>
      <Big at={w(7, 3.70)} size={120} color={GOLD2} top={515}>0 BADA NAAM!</Big>
      <div style={{ position: "absolute", top: 690, left: 60, width: 900, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: loop1 }}>
        {choice(w(13, 5.14), "mindblown", "PAGALPAN?", -3)}
        <div style={{ ...HEAD, fontSize: 60, color: GOLD2 }}>YA</div>
        {choice(w(14, 5.96), "think", "MASTER PLAN?", 3)}
      </div>
      <div style={{ position: "absolute", top: 990, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: loop2, transform: `translateY(${(1 - loop2) * 30}px)` }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 34px", borderRadius: 26, background: "#0B0104", border: `3px solid ${RED}`,
          boxShadow: `0 0 ${30 + 20 * Math.sin(f / 4)}px ${RED}AA` }}>
          <Emoji name="eyes" size={64} />
          <div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, lineHeight: 1.05 }}>END TAK RUKNA...</div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 30, color: "#FF8A9A", opacity: useK(w(22, 8.20), 6) }}>1 KAMZORI jo hat-trick rok sakti hai</div>
          </div>
        </div>
      </div>
    </>
  );
};

const Facts: React.FC = () => {
  const k = useK(w(37, 15.78), 9);
  return (
    <>
      <Big at={S.facts[0]} size={86} color={GOLD2} top={330}>RCB KA SAFAR</Big>
      <div style={{ position: "absolute", top: 470, left: 60, width: 900, display: "flex", justifyContent: "space-between" }}>
        <Chip at={w(29, 10.42)} text="2009" />
        <Chip at={w(29, 10.42) + 4} text="2011" />
        <Chip at={w(29, 10.42) + 8} text="2016" />
        <Chip at={w(35, 12.96)} text="2025" win />
        <Chip at={w(36, 14.42)} text="2026" win />
      </div>
      <div style={{ position: "absolute", top: 650, left: 60, width: 900, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.85)" }}>3 FINAL HAARE... PHIR</div>
      <div style={{ position: "absolute", top: 740, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${pop(useCurrentFrame(), w(37, 15.78))})` }}>
        <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 20, padding: "26px 40px", borderRadius: 30, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`, boxShadow: `0 0 60px ${GOLD}99` }}>
          <Emoji name="trophy" size={110} /><Emoji name="trophy" size={110} />
          <div style={{ ...HEAD, fontSize: 76, color: DARK, lineHeight: 0.95 }}>LAGAATAR<br />DO TITLE!</div>
        </div>
      </div>
    </>
  );
};

const Home: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 600, left: 0, right: 60, display: "flex", justifyContent: "center" }}><Emoji name="stadium" size={150} at={S.home[0]} /></div>
    <Big at={S.home[0]} size={46} color={GOLD2} top={790}>GHAR</Big>
    <Big at={w(41, 17.60)} size={120} top={850}>CHINNASWAMY</Big>
  </>
);

const XIScene: React.FC = () => {
  const f = useCurrentFrame();
  const overseas = XI.filter((p) => p.o && f >= p.at).length;
  const section = f >= w(63, 28.78) ? "AUR NUMBER 12..." : f >= w(59, 26.36) ? "BOWLING" : f >= w(53, 23.42) ? "FINISHING" : "TOP ORDER";
  const tease = f >= w(63, 28.78) && f < w(66, 30.00);
  return (
    <>
      <div style={{ position: "absolute", top: 320, left: 60, width: 900, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ ...HEAD, fontSize: 64, color: WHITE, lineHeight: 1 }}>PLAYING XII</div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: tease ? "#FF8A9A" : GOLD2, letterSpacing: 3, marginTop: 6 }}>{section}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 40, background: "rgba(20,3,10,0.6)", border: `3px solid ${GOLD}` }}>
          <Emoji name="plane" size={34} still />
          <span style={{ ...HEAD, fontSize: 46, color: WHITE }}>{overseas}/4</span>
        </div>
      </div>
      {XI.map((p, i) => (
        <PlayerCard key={p.name} p={p} i={i} left={60 + (i % 4) * 230} top={430 + Math.floor(i / 4) * 290} next={XI[i + 1]?.at} />
      ))}
      {tease ? (
        <div style={{ position: "absolute", left: 60 + 3 * 230 - 10, top: 430 + 2 * 290 - 10, width: 230, height: 210, borderRadius: 26, border: `5px solid ${RED}`,
          boxShadow: `0 0 ${40 + 25 * Math.sin(f / 2)}px ${RED}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ ...HEAD, fontSize: 120, color: WHITE, transform: `scale(${1 + 0.08 * Math.sin(f / 2)})` }}>?</div>
        </div>
      ) : null}
    </>
  );
};

/** The weakness reveal: dark, red, spin. */
const Weak: React.FC = () => {
  const f = useCurrentFrame();
  const spin = w(71, 33.66);
  const doom = useK(w(76, 35.58), 8);
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.35), rgba(0,0,0,0.85))", opacity: useK(S.weak[0], 10) }} />
      <Big at={S.weak[0]} size={70} color="#FF8A9A" top={330}>LEKIN... WO KAMZORI?</Big>
      <div style={{ position: "absolute", top: 440, left: 0, right: 60, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: useK(spin, 5),
        transform: `scale(${pop(f, spin)}) rotate(${f >= spin ? Math.sin(f / 3) * 1.5 : 0}deg)` }}>
        <Emoji name="cyclone" size={150} />
        <span style={{ ...HEAD, fontSize: 210, lineHeight: 1, color: RED, textShadow: `0 0 50px ${RED}, 0 8px 0 #000` }}>SPIN</span>
      </div>
      <div style={{ position: "absolute", top: 720, left: 60, width: 900, display: "flex", justifyContent: "center", gap: 60 }}>
        {[[7, "KRUNAL", w(73, 34.50)], [11, "SUYASH", w(75, 34.98)]].map(([n, nm, at]) => (
          <div key={nm as string} data-el="card" data-kind="content" style={{ textAlign: "center", opacity: useK(at as number, 6), transform: `scale(${pop(f, at as number)})` }}>
            <Img src={staticFile(tile(n as number))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: 280, height: 300, objectFit: "cover", borderRadius: 24, border: `5px solid ${RED}`,
              filter: f >= w(76, 35.58) ? "grayscale(0.6) brightness(0.8)" : "none" }} />
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: WHITE, marginTop: 8 }}>SIRF {nm}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1150, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: doom, transform: `translateY(${(1 - doom) * 30}px)` }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 32px", borderRadius: 22, background: RED, boxShadow: `0 0 40px ${RED}` }}>
          <Emoji name="cross" size={54} still />
          <span style={{ ...HEAD, fontSize: 58, color: WHITE }}>1 FAIL = GAME KHATAM</span>
        </div>
      </div>
    </>
  );
};

/** Countdown scorecard: three bars, then the overall number lands. */
const Rating: React.FC = () => {
  const f = useCurrentFrame();
  const hit = w(95, 44.38);
  const rows: [string, number, number, string][] = [["BATTING", 10, w(88, 40.30), "cricket"], ["PACE", 9, w(90, 41.82), "zap"], ["SPIN", 6, w(92, 43.24), "cyclone"]];
  const pre = useK(w(93, 43.56), 6);
  const k9 = f >= hit ? interpolate(f, [hit, hit + 5, hit + 11], [2.2, 0.92, 1], clamp) : 0;
  return (
    <>
      <Big at={S.rating[0]} size={66} color={GOLD2} top={320}>HUMARI RATING</Big>
      <div style={{ position: "absolute", top: 430, left: 60, width: 900, display: "flex", flexDirection: "column", gap: 22 }}>
        {rows.map(([lab, v, at, em]) => {
          const k = useK(at - 6, 12);
          const red = v < 8;
          return (
            <div key={lab} data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 18, opacity: 0.25 + 0.75 * useK(at - 8, 6) }}>
              <Emoji name={em} size={56} still />
              <div style={{ width: 210, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 38, color: WHITE }}>{lab}</div>
              <div style={{ flex: 1, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                <div style={{ width: `${k * v * 10}%`, height: "100%", borderRadius: 22, background: red ? `linear-gradient(90deg, #7A0B1B, ${RED})` : `linear-gradient(90deg, ${GOLD}, ${GOLD2})` }} />
              </div>
              <div style={{ width: 76, textAlign: "right", ...HEAD, fontSize: 60, color: red ? "#FF8A9A" : GOLD2, transform: `scale(${pop(f, at)})`, transformOrigin: "100% 50%" }}>{f >= at ? v : ""}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 790, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, opacity: pre, letterSpacing: 2 }}>OVERALL...</div>
      <div style={{ position: "absolute", top: 830, left: 0, right: 60, textAlign: "center", transform: `scale(${k9}) rotate(-4deg)`, opacity: f >= hit ? 1 : 0 }}>
        <span style={{ ...HEAD, fontSize: 330, lineHeight: 1, background: `linear-gradient(180deg, #FFF4D6, ${GOLD2} 45%, #D99A2B)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          filter: `drop-shadow(0 0 40px ${GOLD}) drop-shadow(0 6px 0 #3A050C)` }}>9</span>
        <span style={{ ...HEAD, fontSize: 130, color: WHITE }}>/10</span>
      </div>
      <Big at={w(99, 46.38)} size={76} color={GOLD2} top={1190} emoji="trophy">HAT-TRICK LOADING</Big>
      <div style={{ position: "absolute", top: 1300, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.7)", letterSpacing: 2, opacity: useK(hit, 8) }}>OUR RATING · OPINION</div>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const q1 = useK(S.cta[0] - 7, 8);
  const q2 = useK(w(114, 52.14), 8);
  return (
    <>
      <Big at={S.cta[0] - 7} size={92} top={330} emoji="speech">AB AAP BATAO</Big>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 470, boxSizing: "border-box", borderRadius: 26, padding: "24px 26px", background: "rgba(20,3,10,0.6)",
        border: `4px solid ${GOLD}`, opacity: q1, transform: `translateY(${(1 - q1) * 30}px)` }}>
        <div style={{ ...HEAD, fontSize: 56, color: GOLD2, textAlign: "center" }}>NO. 3 PE KAUN?</div>
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", marginTop: 16 }}>
          {[[4, "PADIKKAL", "btn-a", w(110, 50.24)], [14, "VENKATESH IYER", "btn-b", w(112, 51.22)]].map(([n, nm, tag, at], i) => (
            <React.Fragment key={nm as string}>
              {i === 1 ? <div style={{ ...HEAD, fontSize: 64, color: WHITE }}>YA</div> : null}
              <div style={{ textAlign: "center", transform: `scale(${pop(f, at as number)})` }}>
                <Img src={staticFile(tile(n as number))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: 240, height: 262, objectFit: "cover", borderRadius: 20, border: `5px solid ${f >= (at as number) ? GOLD2 : DIM}` }} />
                <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: WHITE, marginTop: 8 }}><span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Emoji name={tag as string} size={36} still />{nm}</span></div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 1000, boxSizing: "border-box", borderRadius: 26, padding: "22px 26px", background: "rgba(20,3,10,0.6)",
        border: `4px solid ${GOLD}`, opacity: q2, transform: `translateY(${(1 - q2) * 30}px)`, textAlign: "center" }}>
        <div style={{ ...HEAD, fontSize: 56, color: WHITE }}>9/10: <span style={{ color: GOLD2 }}>KAM YA ZYADA?</span></div>
      </div>
      <div style={{ position: "absolute", top: 1170, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, w(120, 54.16))})`, opacity: useK(w(120, 54.16), 5) }}>
        <div data-el="pill" data-kind="content" style={{ padding: "16px 30px", borderRadius: 999, background: WHITE, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: DARK, display: "flex", alignItems: "center", gap: 12 }}>
          COMMENT MEIN APNI PLAYING 11 LIKHO <Emoji name="write" size={46} />
        </div>
      </div>
    </>
  );
};

/** Caption bar: the current 4 spoken words, keywords in gold. */
const KEY = /^(rcb|champion|bada|naam|kyun|jawaab|xii|2025|2026|title|ipl|wpl|pehli|chinnaswamy|zero|surprise|kohli|salt|padikkal|patidar|david|jitesh|krunal|romario|shepherd|bhuvi|hazlewood|rasikh|suyash|tom|curran|shahrukh|khan|spin|9|hat-trick|venkatesh|iyer|comment|xi|playing|11|lekin|sawaal|pagalpan|master|plan|kamzori|end|rukna|ghar|fail|khatam|batting|pace|10|6|overall|ek|bhi|top|order|socho|yaar|dekho|team|out|batao)/i;
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  let cur = -1;
  for (let i = 0; i < words.length; i++) { if (words[i].start <= sec) cur = i; else break; }
  if (cur < 0 || sec > words[words.length - 1].end + 0.4) return null;
  const s0 = Math.floor(cur / 3) * 3;
  const chunk = words.slice(s0, s0 + 3);
  return (
    <div style={{ position: "absolute", top: 1440, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 10, whiteSpace: "nowrap", zIndex: 50 }}>
      {chunk.map((x, i) => {
        const on = s0 + i === cur;
        const said = s0 + i <= cur;
        const key = KEY.test(x.word.replace(/[^\w-]/g, ""));
        const st = Math.round(words[s0 + i].start * 30);
        const sc = on ? interpolate(f, [st, st + 3, st + 6], [0.85, 1.12, 1.04], clamp) : 1;
        return (
          <span key={i} style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 46, textTransform: "uppercase", padding: "2px 12px", borderRadius: 12,
            color: on ? DARK : key ? GOLD2 : WHITE, background: on ? "linear-gradient(180deg, #FFE98A, #F5B731)" : "transparent", opacity: said ? 1 : 0.45,
            transform: `scale(${sc}) rotate(${on ? -2 : 0}deg)`, WebkitTextStroke: on ? "0px" : "2px #2A0610",
            textShadow: on ? "none" : "0 4px 0 #2A0610, 0 8px 18px rgba(0,0,0,0.6)", boxShadow: on ? "0 8px 20px rgba(0,0,0,0.45)" : "none" }}>
            {x.word.replace(/[.,!?:]+$/, "").replace(/^XI$/, "XII")}
          </span>
        );
      })}
    </div>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <Header />
    <Footer />
    <MusicBed src="music/anthem-rcb.wav" volume={0.19} total={durationInFrames} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={w(7, 3.70)} name="boom" />
      <Sfx at={w(13, 5.14)} name="pop" />
      <Sfx at={w(14, 5.96)} name="pop" />
      <Sfx at={w(17, 6.84)} name="glitch" />
    </SceneBlock>
    <SceneBlock name="facts" from={S.facts[0]} to={S.facts[1]}>
      <Facts />
      <Sfx at={S.facts[0]} name="whoosh" />
      <Sfx at={w(35, 12.96)} name="ding" />
      <Sfx at={w(36, 14.42)} name="ding" />
      <Sfx at={w(37, 15.78)} name="boom" />
    </SceneBlock>
    <SceneBlock name="home" from={S.home[0]} to={S.home[1]}>
      <Home />
      <Sfx at={S.home[0]} name="whoosh" />
    </SceneBlock>
    <SceneBlock name="xi" from={S.xi[0]} to={S.xi[1]}>
      <XIScene />
      {XI.map((p) => <Sfx key={p.name} at={p.at} name="click" />)}
      <Sfx at={w(66, 30.00)} name="boom" />
    </SceneBlock>
    <SceneBlock name="weak" from={S.weak[0]} to={S.weak[1]}>
      <Weak />
      <Sfx at={S.weak[0]} name="glitch" />
      <Sfx at={w(71, 33.66)} name="impact" />
      <Sfx at={w(76, 35.58)} name="glitch" />
    </SceneBlock>
    <SceneBlock name="rating" from={S.rating[0]} to={S.rating[1]}>
      <Rating />
      <Sfx at={w(88, 40.30)} name="click" />
      <Sfx at={w(90, 41.82)} name="click" />
      <Sfx at={w(92, 43.24)} name="click" />
      <Sfx at={w(95, 44.38)} name="boom" />
      <Sfx at={w(99, 46.38)} name="ding" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={S.cta[0]} name="pop" />
      <Sfx at={w(114, 52.14)} name="pop" />
      <Sfx at={w(120, 54.16)} name="ding" />
    </SceneBlock>
    <Caption />
  </ReelFrame>
);
