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
  hook: [0, w(23, 7.40)],
  facts: [w(23, 7.40), w(44, 17.01)],
  home: [w(44, 17.01), w(49, 19.67)],
  xi: [w(49, 19.67), w(104, 40.87)],
  verdict: [w(104, 40.87), w(115, 45.37)],
  rating: [w(115, 45.37), w(125, 49.17)],
  cta: [w(125, 49.17), durationInFrames],
} as const;

// Probable XI (user's list). n = tile number in the squad data, at = the word where the name is spoken.
type P = { name: string; role: string; n: number; at: number; o?: boolean; c?: boolean; wk?: boolean; imp?: boolean };
const XI: P[] = [
  { name: "Virat Kohli", role: "BAT", n: 2, at: w(53, 21.00) },
  { name: "Phil Salt", role: "BAT", n: 3, at: w(56, 21.97), o: true },
  { name: "D. Padikkal", role: "BAT", n: 4, at: w(60, 23.43) },
  { name: "Rajat Patidar", role: "BAT", n: 1, at: w(66, 26.23), c: true },
  { name: "Tim David", role: "BAT", n: 6, at: w(70, 28.11), o: true },
  { name: "Jitesh Sharma", role: "WK", n: 5, at: w(74, 29.25), wk: true },
  { name: "Krunal Pandya", role: "ALL-ROUND", n: 7, at: w(77, 30.45) },
  { name: "R. Shepherd", role: "ALL-ROUND", n: 8, at: w(80, 31.64), o: true },
  { name: "Bhuvneshwar", role: "PACE", n: 10, at: w(83, 33.43) },
  { name: "J. Hazlewood", role: "PACE", n: 9, at: w(84, 34.05), o: true },
  { name: "Rasikh Salam", role: "PACE", n: 13, at: w(86, 35.01) },
  { name: "Suyash Sharma", role: "SPIN", n: 11, at: w(89, 36.57), imp: true },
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
  const buys: [number, string][] = [[21, "TOM CURRAN"], [22, "SHAHRUKH KHAN"], [25, "MANVANTH"], [24, "BADAL RAWAT"]];
  return (
    <>
      <div data-el="title" data-kind="content" style={{ position: "absolute", top: 330, left: 60, right: 120, display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
        <Emoji name="trophy" size={64} /><Emoji name="trophy" size={64} />
        <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: GOLD2, letterSpacing: 2 }}>BACK-TO-BACK CHAMPIONS</span>
      </div>
      <Big at={-10} size={118} top={420}>BADA NAAM</Big>
      <Big at={w(13, 4.21)} size={118} color={GOLD2} top={548} emoji="think">KYUN NAHI?</Big>
      <div style={{ position: "absolute", top: 720, left: 60, width: 900, display: "grid", gridTemplateColumns: "repeat(4, 210px)", gap: 20 }}>
        {buys.map(([n, nm], i) => {
          const at = w(8, 2.99) + i * 5;
          const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease });
          return (
            <div key={nm} data-el="card" data-kind="content" style={{ opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(${(i % 2 ? 2 : -2) * k}deg)` }}>
              <div style={{ position: "relative", width: 210, height: 210, borderRadius: 18, overflow: "hidden", border: `4px solid ${WHITE}`, boxShadow: "0 14px 30px rgba(0,0,0,0.5)" }}>
                <Img src={staticFile(tile(n))} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", background: PHOTO_BG, objectPosition: "50% 0%" }} />
                <div style={{ position: "absolute", right: 8, bottom: 8, padding: "3px 10px", borderRadius: 8, background: "#FFE14D", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 18, color: DARK }}>NEW</div>
              </div>
              <div style={{ marginTop: 8, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 17, color: WHITE, whiteSpace: "nowrap" }}>{nm}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 1080, left: 60, right: 120, display: "flex", justifyContent: "center" }}>
        <div data-el="pill" data-kind="content" style={{ padding: "16px 40px", borderRadius: 999, background: GOLD, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 42, color: DARK,
          transform: `scale(${pop(f, w(16, 5.26))})`, opacity: useK(w(16, 5.26), 6), boxShadow: `0 0 40px ${GOLD}88` }}><span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>JAWAAB: PLAYING XII <Emoji name="point-down" size={48} /></span></div>
      </div>
    </>
  );
};

const Facts: React.FC = () => (
  <>
    <Big at={S.facts[0]} size={86} color={GOLD2} top={330}>RCB KA SAFAR</Big>
    <div style={{ position: "absolute", top: 470, left: 60, width: 900, display: "flex", justifyContent: "space-between" }}>
      <Chip at={w(23, 7.40)} text="2009" />
      <Chip at={w(23, 7.40) + 4} text="2011" />
      <Chip at={w(23, 7.40) + 8} text="2016" />
      <Chip at={w(28, 9.02)} text="2025" win />
      <Chip at={w(30, 10.24)} text="2026" win />
    </div>
    <div style={{ position: "absolute", top: 640, left: 60, width: 900, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 28, color: "rgba(255,255,255,0.8)" }}>5 IPL FINALS</div>
    <FactCard at={w(31, 11.60)} top={730} emoji="trophy" title="Back-to-back champions" sub="Only the 3rd team ever to do it" />
    <FactCard at={w(34, 13.18)} top={930} emoji="fire" title="IPL + WPL, same year" sub="First team ever to win both (2026)" />
  </>
);

const Home: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", top: 560, left: 0, right: 60, display: "flex", justifyContent: "center", transform: `scale(${pop(f, S.home[0])})` }}><Emoji name="stadium" size={140} at={S.home[0]} /></div>
      <Big at={S.home[0]} size={44} color={GOLD2} top={720}>HOME GROUND</Big>
      <Big at={w(46, 17.70)} size={116} top={790}>M. CHINNASWAMY</Big>
      <Big at={w(47, 17.97)} size={116} top={910}>STADIUM</Big>
      <Big at={w(48, 18.77)} size={52} color={GOLD2} top={1050}>BENGALURU</Big>
    </>
  );
};

const XIScene: React.FC = () => {
  const f = useCurrentFrame();
  const overseas = XI.filter((p) => p.o && f >= p.at).length;
  const section = f >= w(92, 37.92) ? "+ NEW BACKUPS" : f >= w(82, 32.82) ? "BOWLING" : f >= w(68, 27.55) ? "FINISHING" : "TOP ORDER";
  const bk = useK(w(96, 39.02), 9);
  return (
    <>
      <div style={{ position: "absolute", top: 320, left: 60, width: 900, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ ...HEAD, fontSize: 64, color: WHITE, lineHeight: 1 }}>PLAYING XII</div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: GOLD2, letterSpacing: 3, marginTop: 6 }}>{section}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 40, background: "rgba(20,3,10,0.6)", border: `3px solid ${GOLD}` }}>
          <Emoji name="plane" size={34} />
          <span style={{ ...HEAD, fontSize: 46, color: WHITE }}>{overseas}/4</span>
        </div>
      </div>
      {XI.map((p, i) => (
        <PlayerCard key={p.name} p={p} i={i} left={60 + (i % 4) * 230} top={430 + Math.floor(i / 4) * 290} next={XI[i + 1]?.at} />
      ))}
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 1300, height: 110, boxSizing: "border-box", borderRadius: 22, padding: "0 20px", display: "flex", alignItems: "center", gap: 16,
        background: "rgba(20,3,10,0.7)", border: `3px solid ${GOLD}`, opacity: bk, transform: `translateY(${(1 - bk) * 30}px)` }}>
        <div style={{ ...HEAD, fontSize: 34, color: GOLD2, lineHeight: 1 }}>NEW<br />BACKUPS</div>
        {[[21, "TOM CURRAN", "₹2 CR", w(96, 39.02)], [22, "SHAHRUKH KHAN", "₹1.6 CR", w(99, 39.93)]].map(([n, nm, pr, at]) => (
          <div key={nm as string} style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, opacity: f >= (at as number) ? 1 : 0.2 }}>
            <Img src={staticFile(tile(n as number))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: 76, height: 83, objectFit: "cover", borderRadius: 12, border: `2px solid ${GOLD}` }} />
            <div><div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 24, color: WHITE }}>{nm}</div><div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 22, color: GOLD2 }}>{pr}</div></div>
          </div>
        ))}
      </div>
    </>
  );
};

const Verdict: React.FC = () => {
  const k = useK(S.verdict[0], 9);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 420, boxSizing: "border-box", borderRadius: 28, padding: "34px 34px",
      background: "rgba(20,3,10,0.6)", border: `4px solid ${RED}`, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div style={{ ...HEAD, fontSize: 78, color: "#FF8A9A", display: "flex", alignItems: "center", gap: 14 }}>BAS EK SAWAAL <Emoji name="eyes" size={70} /></div>
      <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: WHITE, marginTop: 10, lineHeight: 1.1 }}>Spin sirf 2 ke bharose</div>
      <div style={{ display: "flex", gap: 30, marginTop: 30, justifyContent: "center" }}>
        {[[7, "KRUNAL PANDYA", w(110, 43.48)], [11, "SUYASH SHARMA", w(112, 44.15)]].map(([n, nm, at]) => (
          <div key={nm as string} style={{ textAlign: "center", opacity: useK(at as number, 7) }}>
            <Img src={staticFile(tile(n as number))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: 300, height: 328, objectFit: "cover", borderRadius: 22, border: `5px solid ${GOLD}` }} />
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: WHITE, marginTop: 10 }}>{nm}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Rating: React.FC = () => {
  const f = useCurrentFrame();
  const at = w(117, 46.63);
  const n = f >= at ? 9 : Math.floor(interpolate(f, [S.rating[0], at], [0, 8.9], clamp));
  return (
    <>
      <Big at={S.rating[0]} size={64} color={GOLD2} top={420}>HUMARI RATING</Big>
      <div style={{ position: "absolute", top: 560, left: 0, right: 60, textAlign: "center", transform: `scale(${pop(f, at)}) rotate(${f >= at ? -4 : 0}deg)` }}>
        <span style={{ ...HEAD, fontSize: 420, color: f >= at ? GOLD2 : WHITE, lineHeight: 1, textShadow: `0 0 80px ${GOLD}99` }}>{n}</span>
        <span style={{ ...HEAD, fontSize: 160, color: WHITE }}>/10</span>
      </div>
      <div style={{ position: "absolute", top: 1080, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: useK(at, 8) }}>
        <div style={{ padding: "10px 30px", borderRadius: 40, border: `3px solid ${GOLD}`, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: GOLD2 }}>OUR RATING · OPINION</div>
      </div>
      <Big at={w(121, 47.53)} size={84} color={GOLD2} top={1170} emoji="trophy">HAT-TRICK LOADING</Big>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const q1 = useK(w(128, 49.80), 8);
  const q2 = useK(w(135, 52.46), 8);
  return (
    <>
      <Big at={S.cta[0]} size={92} top={330} emoji="speech">AB AAP BATAO</Big>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 470, boxSizing: "border-box", borderRadius: 26, padding: "24px 26px", background: "rgba(20,3,10,0.6)",
        border: `4px solid ${GOLD}`, opacity: q1, transform: `translateY(${(1 - q1) * 30}px)` }}>
        <div style={{ ...HEAD, fontSize: 56, color: GOLD2, textAlign: "center" }}>NO. 3 PE KAUN?</div>
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", marginTop: 16 }}>
          {[[4, "PADIKKAL", "btn-a", w(131, 50.62)], [14, "VENKATESH IYER", "btn-b", w(133, 51.51)]].map(([n, nm, tag, at], i) => (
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
      <div style={{ position: "absolute", top: 1170, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, w(141, 54.23))})`, opacity: useK(w(141, 54.23), 5) }}>
        <div data-el="pill" data-kind="content" style={{ padding: "16px 36px", borderRadius: 999, background: WHITE, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: DARK, display: "flex", alignItems: "center", gap: 12 }}>
          COMMENT MEIN APNI PLAYING 11 LIKHO <Emoji name="write" size={46} />
        </div>
      </div>
    </>
  );
};

/** Caption bar: the current 4 spoken words, keywords in gold. */
const KEY = /^(rcb|champion|bada|naam|kyun|jawaab|xii|2025|2026|title|ipl|wpl|pehli|chinnaswamy|zero|surprise|kohli|salt|padikkal|patidar|david|jitesh|krunal|romario|shepherd|bhuvi|hazlewood|rasikh|suyash|tom|curran|shahrukh|khan|spin|9|hat-trick|venkatesh|iyer|comment|xi|playing|11|lekin|sawaal)/i;
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  let cur = -1;
  for (let i = 0; i < words.length; i++) { if (words[i].start <= sec) cur = i; else break; }
  if (cur < 0 || sec > words[words.length - 1].end + 0.4) return null;
  const s0 = Math.floor(cur / 3) * 3;
  const chunk = words.slice(s0, s0 + 3);
  return (
    <div style={{ position: "absolute", top: 1440, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 10, whiteSpace: "nowrap" }}>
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
    <Caption />
    <MusicBed src="music/anthem-rcb.wav" volume={0.19} total={durationInFrames} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={w(13, 4.21)} name="boom" />
      <Sfx at={w(16, 5.26)} name="click" />
    </SceneBlock>
    <SceneBlock name="facts" from={S.facts[0]} to={S.facts[1]}>
      <Facts />
      <Sfx at={S.facts[0]} name="whoosh" />
      <Sfx at={w(28, 9.02)} name="ding" />
      <Sfx at={w(30, 10.24)} name="ding" />
      <Sfx at={w(31, 11.60)} name="pop" />
      <Sfx at={w(34, 13.18)} name="pop" />
    </SceneBlock>
    <SceneBlock name="home" from={S.home[0]} to={S.home[1]}>
      <Home />
      <Sfx at={S.home[0]} name="whoosh" />
    </SceneBlock>
    <SceneBlock name="xi" from={S.xi[0]} to={S.xi[1]}>
      <XIScene />
      <Sfx at={S.xi[0]} name="whoosh" />
      {XI.map((p) => <Sfx key={p.name} at={p.at} name="click" />)}
      <Sfx at={w(96, 39.02)} name="pop" />
    </SceneBlock>
    <SceneBlock name="verdict" from={S.verdict[0]} to={S.verdict[1]}>
      <Verdict />
      <Sfx at={S.verdict[0]} name="glitch" />
    </SceneBlock>
    <SceneBlock name="rating" from={S.rating[0]} to={S.rating[1]}>
      <Rating />
      <Sfx at={S.rating[0]} name="riser" />
      <Sfx at={w(117, 46.63)} name="boom" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={w(128, 49.80)} name="pop" />
      <Sfx at={w(135, 52.46)} name="pop" />
      <Sfx at={w(141, 54.23)} name="ding" />
    </SceneBlock>
  </ReelFrame>
);
