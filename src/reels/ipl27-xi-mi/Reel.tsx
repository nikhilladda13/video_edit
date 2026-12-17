// Reel "ipl27-xi-mi" (@odds._.decoded): IPL 2027 Rating series, Part 2, Mumbai Indians.
// XI given by the user. Facts and sources: projects/ipl27-xi-mi/script.md.
// Photos: official mumbaiindians.com headshots, cropped head-and-shoulders (public/players/mi, 01-12 = XI order).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
import { timing } from "../../timing";
import words from "../../../public/reels/ipl27-xi-mi/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ipl27-xi-mi/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const DISPLAY = loadBarlowC("italic", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const MONT = loadKanit("italic", { weights: ["600", "800", "900"], subsets: ["latin"] }).fontFamily;
loadKanit("normal", { weights: ["600", "800", "900"], subsets: ["latin"] });
const HEAD: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", letterSpacing: 1 };
const WHITE = "#FFFFFF";
const GOLD = "#D9B45A";
const GOLD2 = "#FFE3A3";
const RED = "#E0262E";
const DIM = "rgba(255,255,255,0.18)";
const DARK = "#030B22";
const PANEL = "rgba(3,11,34,0.6)";
const SHADE = "#020818";
const LOGO = "logos/mi.svg";
const OD_LOGO = "brand/od-mark.png";
const tile = (n: number) => `players/mi/${String(n).padStart(2, "0")}.png`;
/** Studio backdrop behind the transparent official cut-outs (mumbaiindians.com). */
const PHOTO_BG = "radial-gradient(circle at 50% 38%, #2F7BE0 0%, #0F4BA8 55%, #061C4A 100%)";

const S = {
  hook: [0, w(29, 12.10)],
  facts: [w(29, 12.10), w(49, 20.84)],
  home: [w(49, 20.84), w(51, 21.98)],
  xi: [w(51, 21.98), w(82, 36.09)],
  weak: [w(82, 36.09), w(96, 43.18)],
  rating: [w(96, 43.18), w(116, 53.66)],
  cta: [w(116, 53.66), durationInFrames],
} as const;

// Probable XII (user's list). n = photo number, at = the word where the name is spoken.
// #7 (SDNV Prasad) is held back as the "khaali jagah" and revealed in the weakness scene.
type P = { name: string; role: string; n: number; at: number; o?: boolean; c?: boolean; wk?: boolean; imp?: boolean; hold?: boolean };
const XI: P[] = [
  { name: "Rohit Sharma", role: "BAT", n: 1, at: w(57, 23.91), c: true },
  { name: "R. Rickelton", role: "WK", n: 2, at: w(58, 24.51), o: true, wk: true },
  { name: "Tilak Varma", role: "BAT", n: 6, at: w(59, 25.23) },
  { name: "Suryakumar", role: "BAT", n: 4, at: w(61, 26.05) },
  { name: "Will Jacks", role: "ALL-ROUND", n: 5, at: w(62, 26.77), o: true },
  { name: "Naman Dhir", role: "ALL-ROUND", n: 3, at: w(64, 27.57) },
  { name: "SDNV Prasad", role: "BAT", n: 7, at: w(88, 38.58), hold: true },
  { name: "M. Santner", role: "SPIN", n: 8, at: w(68, 29.01), o: true },
  { name: "Arshdeep", role: "PACE", n: 9, at: w(69, 29.64) },
  { name: "J. Bumrah", role: "PACE", n: 10, at: w(70, 30.23) },
  { name: "M. Pathirana", role: "PACE · ₹28 CR", n: 11, at: w(80, 34.57), o: true },
  { name: "Raghu Sharma", role: "SPIN", n: 12, at: w(74, 31.98), imp: true },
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
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${DARK} 0%, #062A6E 40%, #0B4BB0 80%, #1360CF 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 8px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 8px)" }} />
      <Img src={staticFile(LOGO)} style={{ position: "absolute", left: 140, top: 560, width: 800, height: 800, objectFit: "contain", opacity: 0.06 }} />
      <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 42%, rgba(255,227,163,0.08) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 60% at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)" }} />
    </AbsoluteFill>
  );
};

const Header: React.FC = () => (
  <div style={{ position: "absolute", top: 230, left: 60, right: 120, display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 64, height: 64, borderRadius: 32, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", border: `3px solid ${GOLD}` }}>
      <Img src={staticFile(LOGO)} style={{ width: 50, height: 50, objectFit: "contain" }} />
    </div>
    <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: GOLD, letterSpacing: 3 }}>IPL 2027 RATING · PART 2</div>
    <div style={{ marginLeft: "auto", height: 72, width: 98, borderRadius: 16, overflow: "hidden", border: `2px solid ${GOLD}`, background: "#000", boxShadow: "0 6px 16px rgba(0,0,0,0.5)" }}>
      <Img src={staticFile(OD_LOGO)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  </div>
);

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 56, display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
    <div style={{ height: 44, width: 60, borderRadius: 10, overflow: "hidden", border: `2px solid ${GOLD}`, background: "#000" }}>
      <Img src={staticFile(OD_LOGO)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 600, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>@odds._.decoded</span>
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
  const fill = color === WHITE ? `linear-gradient(180deg, #FFFFFF 30%, #FFE3A3 100%)`
    : color === RED ? `linear-gradient(180deg, #FFB3B8 0%, ${RED} 60%)`
    : `linear-gradient(180deg, #FFF4D6 0%, ${color} 45%, #D99A2B 100%)`;
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center", alignItems: "center", gap: size * 0.12,
      opacity: k, transform: `translateX(${(1 - k) * -60}px) skewX(${(1 - k) * -12}deg) scale(${sc})` }}>
      <span style={{ ...HEAD, fontSize: size, lineHeight: 1.02, textTransform: "uppercase", background: fill, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
        filter: `drop-shadow(0 4px 0 ${SHADE}) drop-shadow(0 10px 24px rgba(0,0,0,0.55))`, paddingRight: 8 }}>{children}</span>
      {emoji ? <Emoji name={emoji} size={size * 0.9} at={at + 4} /> : null}
    </div>
  );
};

const Chip: React.FC<{ at: number; text: React.ReactNode }> = ({ at, text }) => {
  const k = useK(at, 7);
  const f = useCurrentFrame();
  return (
    <div style={{ width: 160, height: 150, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
      background: k > 0.5 ? `linear-gradient(180deg, ${GOLD2}, ${GOLD})` : "rgba(255,255,255,0.03)",
      border: `3px solid ${k > 0.5 ? GOLD2 : "rgba(255,255,255,0.06)"}`, opacity: 0.25 + 0.75 * k, transform: `scale(${pop(f, at)})`,
      boxShadow: k > 0.5 ? `0 0 40px ${GOLD}88` : "none" }}>
      <div style={{ ...HEAD, fontSize: 50, color: DARK }}>{text}</div>
      <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 22, color: DARK }}><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Emoji name="trophy" size={22} still />CHAMPS</span></div>
    </div>
  );
};

/** One player card in the XI grid: dim slot until named, then the photo lights up. */
const PlayerCard: React.FC<{ p: P; i: number; left: number; top: number; live: boolean }> = ({ p, i, left, top, live }) => {
  const f = useCurrentFrame();
  const k = useK(p.at, 8);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, top, width: 210, transform: `scale(${f >= p.at ? interpolate(f, [p.at, p.at + 6, p.at + 11], [1.12, 0.97, 1], clamp) : 1})` }}>
      <div style={{ position: "relative", width: 210, height: 190, borderRadius: 20, overflow: "hidden", boxSizing: "border-box",
        border: `4px solid ${k > 0.5 ? (live ? GOLD2 : GOLD) : p.hold ? `${RED}99` : "rgba(255,255,255,0.12)"}`, background: "rgba(255,255,255,0.05)",
        boxShadow: live ? `0 0 36px ${GOLD}AA` : "0 12px 26px rgba(0,0,0,0.45)" }}>
        <Img src={staticFile(tile(p.n))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: k, filter: `saturate(${0.3 + 0.7 * k})` }} />
        {k < 0.5 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...HEAD, fontSize: p.hold ? 96 : 64,
          color: p.hold ? "rgba(255,120,130,0.75)" : "rgba(255,255,255,0.22)" }}>{p.hold ? "?" : p.imp ? "#12" : `#${i + 1}`}</div> : null}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(255,255,255,0.18), transparent 35%)" }} />
        <div style={{ position: "absolute", left: 8, top: 8, minWidth: 40, height: 40, padding: "0 8px", boxSizing: "border-box", borderRadius: 20, background: p.imp ? RED : DARK,
          border: `2px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: p.imp ? 16 : 22, color: WHITE }}>
          {p.imp ? "IMPACT" : i + 1}
        </div>
        {p.o && !p.wk ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="plane" size={26} /></div> : null}
        {p.c ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="crown" size={28} still /></div> : null}
        {p.wk ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="gloves" size={28} still /></div> : null}
      </div>
      <div style={{ marginTop: 8, textAlign: "center", opacity: 0.25 + 0.75 * k }}>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 19, color: WHITE, lineHeight: 1.05, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: -0.3 }}>{k > 0.5 ? p.name : "\u00a0"}</div>
        <div style={{ display: "inline-block", marginTop: 5, padding: "3px 12px", borderRadius: 12, background: p.wk ? GOLD : "rgba(255,255,255,0.14)", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 16,
          color: p.wk ? DARK : GOLD2, letterSpacing: 1, opacity: k, whiteSpace: "nowrap" }}>{p.role}{p.c ? " · CAPTAIN" : ""}</div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const nine = 6;
  const money = w(10, 4.01);
  const loop1 = useK(w(12, 5.44), 7);
  const loop2 = useK(w(17, 8.35), 8);
  const choice = (at: number, emoji: string, label: string, tilt: number) => {
    const k = interpolate(f, [at, at + 5, at + 9], [0, 1.15, 1], clamp);
    return (
      <div data-el="card" data-kind="content" style={{ width: 370, height: 210, borderRadius: 28, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
        background: "rgba(3,11,34,0.7)", border: `4px solid ${GOLD}`, transform: `scale(${k}) rotate(${tilt}deg)`, boxShadow: `0 0 40px ${GOLD}55` }}>
        <Emoji name={emoji} size={88} />
        <div style={{ ...HEAD, fontSize: 52, color: WHITE, lineHeight: 1, whiteSpace: "nowrap" }}>{label}</div>
      </div>
    );
  };
  const kn = useK(nine, 6);
  const km = useK(money, 6);
  // the two hook facts sit side by side until the choice cards arrive, then shrink up
  const up = interpolate(f, [w(12, 5.44) - 4, w(12, 5.44) + 6], [0, 1], { ...clamp, easing: ease });
  return (
    <>
      <Big at={-10} size={64} color={GOLD2} top={320}>PICHHLE SAAL...</Big>
      <div style={{ position: "absolute", top: 410, left: 60, width: 900, display: "flex", justifyContent: "space-between", alignItems: "stretch",
        transform: `scale(${1 - 0.22 * up}) translateY(${-30 * up}px)`, transformOrigin: "50% 0%" }}>
        <div data-el="card" data-kind="content" style={{ width: 400, height: 300, borderRadius: 30, boxSizing: "border-box", background: "rgba(3,11,34,0.72)", border: `4px solid ${RED}`,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: kn, transform: `scale(${pop(f, nine)})`, boxShadow: `0 0 40px ${RED}66` }}>
          <div style={{ ...HEAD, fontSize: 170, lineHeight: 0.9, color: WHITE, textShadow: `0 0 30px ${RED}` }}>#9</div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: "#FF9AA2", letterSpacing: 2 }}>IPL 2026 TABLE</div>
        </div>
        <div style={{ ...HEAD, fontSize: 60, color: GOLD2, alignSelf: "center", opacity: km }}>→</div>
        <div data-el="card" data-kind="content" style={{ width: 400, height: 300, borderRadius: 30, boxSizing: "border-box", background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: km, transform: `scale(${pop(f, money)})`, boxShadow: `0 0 60px ${GOLD}99` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Emoji name="money-bag" size={70} at={money} /><span style={{ ...HEAD, fontSize: 150, lineHeight: 0.9, color: DARK }}>₹28</span></div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: DARK, letterSpacing: 2 }}>CRORE · EK BOWLER</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 690, left: 60, width: 900, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: loop1 }}>
        {choice(w(12, 5.44), "mindblown", "PAGALPAN?", -3)}
        <div style={{ ...HEAD, fontSize: 60, color: GOLD2 }}>YA</div>
        {choice(w(14, 6.72), "fire", "PALTAN WAPSI?", 3)}
      </div>
      <div style={{ position: "absolute", top: 960, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: loop2, transform: `translateY(${(1 - loop2) * 30}px)` }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 34px", borderRadius: 26, background: "#020818", border: `3px solid ${RED}`,
          boxShadow: `0 0 ${30 + 20 * Math.sin(f / 4)}px ${RED}AA` }}>
          <Emoji name="eyes" size={64} />
          <div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, lineHeight: 1.05 }}>END TAK RUKNA...</div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 30, color: "#FF8A9A", opacity: useK(w(20, 9.63), 6) }}>1 KHAALI JAGAH jo sab bigaad sakti hai</div>
          </div>
        </div>
      </div>
    </>
  );
};

const Facts: React.FC = () => {
  const f = useCurrentFrame();
  const drought = w(38, 16.48);
  const kd = useK(drought, 9);
  const k26 = useK(w(43, 18.23), 9);
  return (
    <>
      <Big at={S.facts[0]} size={86} color={GOLD2} top={320}>MI KA SAFAR</Big>
      <div style={{ position: "absolute", top: 450, left: 60, width: 900, display: "flex", justifyContent: "space-between" }}>
        {["2013", "2015", "2017", "2019", "2020"].map((y, i) => <Chip key={y} at={w(29, 12.10) + i * 5} text={y} />)}
      </div>
      <div style={{ position: "absolute", top: 625, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2,
        opacity: useK(w(29, 12.10) + 20, 8) }}>5 TROPHY · JOINT-MOST IN IPL</div>
      <div style={{ position: "absolute", top: 720, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: kd, transform: `scale(${pop(f, drought)})` }}>
        <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 40px", borderRadius: 30, background: "rgba(3,11,34,0.8)", border: `4px solid ${RED}`, boxShadow: `0 0 40px ${RED}66` }}>
          <Emoji name="spiral-calendar" size={96} />
          <div>
            <div style={{ ...HEAD, fontSize: 84, color: WHITE, lineHeight: 0.95 }}>6 SAAL · <span style={{ color: "#FF8A9A" }}>0 TROPHY</span></div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 28, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>2021 → 2026</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 960, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: k26, transform: `translateY(${(1 - k26) * 30}px)` }}>
        <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 26, padding: "20px 36px", borderRadius: 26, background: PANEL, border: `3px solid ${GOLD}` }}>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: GOLD2 }}>IPL 2026</div>
          <div style={{ ...HEAD, fontSize: 70, color: WHITE, transform: `scale(${pop(f, w(47, 19.83))})` }}>{f >= w(47, 19.83) ? "4" : "?"}<span style={{ fontSize: 40, color: "rgba(255,255,255,0.7)" }}>/14 JEET</span></div>
          <div style={{ padding: "6px 16px", borderRadius: 14, background: RED, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: WHITE }}>9TH</div>
        </div>
      </div>
    </>
  );
};

const Home: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 600, left: 0, right: 60, display: "flex", justifyContent: "center" }}><Emoji name="stadium" size={150} at={S.home[0]} /></div>
    <Big at={S.home[0]} size={46} color={GOLD2} top={790}>GHAR</Big>
    <Big at={w(50, 21.20)} size={140} top={850}>WANKHEDE</Big>
  </>
);

const XIScene: React.FC = () => {
  const f = useCurrentFrame();
  const overseas = XI.filter((p) => p.o && f >= p.at).length;
  const teaseAt = w(76, 32.94);
  const pAt = w(80, 34.57);
  const section = f >= pAt ? "PACE ATTACK" : f >= teaseAt ? "AUR ₹28 CRORE WALA..." : f >= w(66, 28.27) ? "BOWLING" : f >= w(60, 25.83) ? "MIDDLE ORDER" : "TOP ORDER";
  const tease = f >= teaseAt && f < pAt;
  const kp = useK(pAt, 6);
  const lastNamed = XI.filter((p) => f >= p.at).sort((a, b) => b.at - a.at)[0];
  return (
    <>
      <div style={{ position: "absolute", top: 320, left: 60, width: 900, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ ...HEAD, fontSize: 64, color: WHITE, lineHeight: 1 }}>PLAYING XII</div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: tease ? "#FF8A9A" : GOLD2, letterSpacing: 3, marginTop: 6 }}>{section}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 40, background: PANEL, border: `3px solid ${GOLD}` }}>
          <Emoji name="plane" size={34} still />
          <span style={{ ...HEAD, fontSize: 46, color: WHITE }}>{overseas}/4</span>
        </div>
      </div>
      {XI.map((p, i) => (
        <PlayerCard key={p.name} p={p} i={i} left={60 + (i % 4) * 230} top={430 + Math.floor(i / 4) * 290} live={lastNamed === p && f < p.at + 30} />
      ))}
      {tease ? (
        <div style={{ position: "absolute", left: 60 + 2 * 230 - 10, top: 430 + 2 * 290 - 10, width: 230, height: 210, borderRadius: 26, border: `5px solid ${GOLD2}`,
          boxShadow: `0 0 ${40 + 25 * Math.sin(f / 2)}px ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Emoji name="money-bag" size={110} />
        </div>
      ) : null}
      {f >= pAt ? (
        <div style={{ position: "absolute", top: 1300, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: kp, transform: `scale(${pop(f, pAt)})` }}>
          <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 26px", borderRadius: 18, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})` }}>
            <Emoji name="zap" size={40} still />
            <span style={{ ...HEAD, fontSize: 42, color: DARK }}>BUMRAH · ARSHDEEP · PATHIRANA</span>
          </div>
        </div>
      ) : null}
    </>
  );
};

/** The weakness reveal: dark, red, the empty No. 7 slot. */
const Weak: React.FC = () => {
  const f = useCurrentFrame();
  const seven = w(86, 37.99);
  const who = w(88, 38.58);
  const unc = w(90, 40.36);
  const doom = useK(w(91, 41.14), 8);
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.35), rgba(0,0,0,0.85))", opacity: useK(S.weak[0], 10) }} />
      <Big at={S.weak[0]} size={70} color={RED} top={320}>LEKIN... WO KHAALI JAGAH?</Big>
      <div style={{ position: "absolute", top: 420, left: 0, right: 60, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 18, opacity: useK(seven, 5),
        transform: `scale(${pop(f, seven)})` }}>
        <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 60, color: WHITE }}>NO.</span>
        <span style={{ ...HEAD, fontSize: 200, lineHeight: 1, color: RED, textShadow: `0 0 50px ${RED}, 0 8px 0 #000` }}>7</span>
      </div>
      <div style={{ position: "absolute", top: 680, left: 0, right: 60, display: "flex", justifyContent: "center" }}>
        <div data-el="card" data-kind="content" style={{ position: "relative", width: 460, textAlign: "center", opacity: useK(who, 6), transform: `scale(${pop(f, who)})` }}>
          <Img src={staticFile(tile(7))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: 330, height: 340, objectFit: "cover", borderRadius: 26, border: `5px solid ${RED}`, display: "block", margin: "0 auto" }} />
          <div style={{ position: "absolute", right: 10, top: 24, padding: "8px 18px", borderRadius: 14, background: RED, ...HEAD, fontSize: 40, color: WHITE, transform: `rotate(8deg) scale(${pop(f, unc)})`,
            opacity: useK(unc, 4), boxShadow: "0 8px 20px rgba(0,0,0,0.5)" }}>UNCAPPED</div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 38, color: WHITE, marginTop: 10 }}>SDNV PRASAD</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1170, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: doom, transform: `translateY(${(1 - doom) * 30}px)` }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 32px", borderRadius: 22, background: RED, boxShadow: `0 0 40px ${RED}` }}>
          <Emoji name="think" size={54} />
          <span style={{ ...HEAD, fontSize: 58, color: WHITE }}>DEATH OVERS: FINISHER KAUN?</span>
        </div>
      </div>
    </>
  );
};

/** Countdown scorecard: three bars, then the overall number lands. */
const Rating: React.FC = () => {
  const f = useCurrentFrame();
  const hit = w(107, 50.93);
  const rows: [string, number, number, string][] = [["BATTING", 9, w(100, 46.17), "cricket"], ["PACE", 10, w(102, 47.38), "zap"], ["FINISHING", 6, w(104, 48.57), "stopwatch"]];
  const pre = useK(w(106, 49.62), 6);
  const k8 = f >= hit ? interpolate(f, [hit, hit + 5, hit + 11], [2.2, 0.92, 1], clamp) : 0;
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
              <div style={{ width: 240, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 38, color: WHITE }}>{lab}</div>
              <div style={{ flex: 1, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                <div style={{ width: `${k * v * 10}%`, height: "100%", borderRadius: 22, background: red ? `linear-gradient(90deg, #7A0B1B, ${RED})` : `linear-gradient(90deg, ${GOLD}, ${GOLD2})` }} />
              </div>
              <div style={{ width: 76, textAlign: "right", ...HEAD, fontSize: 60, color: red ? "#FF8A9A" : GOLD2, transform: `scale(${pop(f, at)})`, transformOrigin: "100% 50%" }}>{f >= at ? v : ""}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 790, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, opacity: pre, letterSpacing: 2 }}>OVERALL...</div>
      <div style={{ position: "absolute", top: 830, left: 0, right: 60, textAlign: "center", transform: `scale(${k8}) rotate(-4deg)`, opacity: f >= hit ? 1 : 0 }}>
        <span style={{ ...HEAD, fontSize: 330, lineHeight: 1, background: `linear-gradient(180deg, #FFF4D6, ${GOLD2} 45%, #D99A2B)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          filter: `drop-shadow(0 0 40px ${GOLD}) drop-shadow(0 6px 0 ${SHADE})` }}>8</span>
        <span style={{ ...HEAD, fontSize: 130, color: WHITE }}>/10</span>
      </div>
      <Big at={w(111, 52.14)} size={76} color={GOLD2} top={1190} emoji="fire">PALTAN WAPAS!</Big>
      <div style={{ position: "absolute", top: 1300, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.7)", letterSpacing: 2, opacity: useK(hit, 8) }}>OUR RATING · OPINION</div>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const q1 = useK(S.cta[0] - 7, 8);
  const ask = w(119, 54.60);
  const pill = w(123, 55.77);
  return (
    <>
      <Big at={S.cta[0] - 7} size={92} top={330} emoji="speech">AB AAP BATAO</Big>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 470, boxSizing: "border-box", borderRadius: 26, padding: "24px 26px", background: PANEL,
        border: `4px solid ${GOLD}`, opacity: q1, transform: `translateY(${(1 - q1) * 30}px)` }}>
        <div style={{ ...HEAD, fontSize: 56, color: GOLD2, textAlign: "center" }}>NO. 7 PE KAUN?</div>
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", marginTop: 16 }}>
          <div style={{ textAlign: "center", transform: `scale(${pop(f, ask)})` }}>
            <Img src={staticFile(tile(7))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: 240, height: 262, objectFit: "cover", borderRadius: 20, border: `5px solid ${f >= ask ? GOLD2 : DIM}`, display: "block" }} />
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: WHITE, marginTop: 8 }}><span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Emoji name="btn-a" size={36} still />SDNV PRASAD</span></div>
          </div>
          <div style={{ ...HEAD, fontSize: 64, color: WHITE }}>YA</div>
          <div style={{ textAlign: "center", transform: `scale(${pop(f, ask + 8)})` }}>
            <div style={{ width: 240, height: 262, borderRadius: 20, boxSizing: "border-box", border: `5px dashed ${f >= ask + 8 ? GOLD2 : DIM}`, background: "rgba(255,255,255,0.06)",
              display: "flex", alignItems: "center", justifyContent: "center", ...HEAD, fontSize: 150, color: GOLD2 }}>?</div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: WHITE, marginTop: 8 }}><span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Emoji name="btn-b" size={36} still />AAPKA PICK</span></div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1060, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, pill)})`, opacity: useK(pill, 5) }}>
        <div data-el="pill" data-kind="content" style={{ padding: "16px 30px", borderRadius: 999, background: WHITE, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: DARK, display: "flex", alignItems: "center", gap: 12 }}>
          COMMENT MEIN APNI PLAYING 11 LIKHO <Emoji name="write" size={46} />
        </div>
      </div>
    </>
  );
};

/** Caption bar: the current 3 spoken words, keywords in gold. */
const KEY = /^(mi|mumbai|paltan|9th|28|crore|bowler|pagalpan|wapsi|end|rukna|khaali|jagah|paanch|trophy|2013|2020|2026|chhe|saal|nahi|4|jeet|ghar|wankhede|team|top|order|captain|rohit|rickelton|naman|dhir|surya|will|jacks|tilak|bowling|santner|arshdeep|bumrah|matheesha|pathirana|lekin|number|7|sdnv|prasad|uncapped|finisher|kaun|rating|batting|pace|10|finishing|6|overall|8|out|batao|comment|playing|11|likho|dekho)/i;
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
            transform: `scale(${sc}) rotate(${on ? -2 : 0}deg)`, WebkitTextStroke: on ? "0px" : `2px ${SHADE}`,
            textShadow: on ? "none" : `0 4px 0 ${SHADE}, 0 8px 18px rgba(0,0,0,0.6)`, boxShadow: on ? "0 8px 20px rgba(0,0,0,0.45)" : "none" }}>
            {x.word.replace(/[.,!?:]+$/, "")}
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
      <Sfx at={w(2, 1.20)} name="glitch" />
      <Sfx at={w(10, 4.01)} name="boom" />
      <Sfx at={w(12, 5.44)} name="pop" />
      <Sfx at={w(14, 6.72)} name="pop" />
      <Sfx at={w(17, 8.35)} name="glitch" />
    </SceneBlock>
    <SceneBlock name="facts" from={S.facts[0]} to={S.facts[1]}>
      <Facts />
      <Sfx at={S.facts[0]} name="whoosh" />
      {[0, 1, 2, 3, 4].map((i) => <Sfx key={i} at={w(29, 12.10) + i * 5} name="ding" />)}
      <Sfx at={w(38, 16.48)} name="impact" />
      <Sfx at={w(47, 19.83)} name="click" />
    </SceneBlock>
    <SceneBlock name="home" from={S.home[0]} to={S.home[1]}>
      <Home />
      <Sfx at={S.home[0]} name="whoosh" />
    </SceneBlock>
    <SceneBlock name="xi" from={S.xi[0]} to={S.xi[1]}>
      <XIScene />
      {XI.filter((p) => !p.hold).map((p) => <Sfx key={p.name} at={p.at} name="click" />)}
      <Sfx at={w(80, 34.57)} name="boom" />
    </SceneBlock>
    <SceneBlock name="weak" from={S.weak[0]} to={S.weak[1]}>
      <Weak />
      <Sfx at={S.weak[0]} name="glitch" />
      <Sfx at={w(86, 37.99)} name="impact" />
      <Sfx at={w(90, 40.36)} name="glitch" />
    </SceneBlock>
    <SceneBlock name="rating" from={S.rating[0]} to={S.rating[1]}>
      <Rating />
      <Sfx at={w(100, 46.17)} name="click" />
      <Sfx at={w(102, 47.38)} name="click" />
      <Sfx at={w(104, 48.57)} name="click" />
      <Sfx at={w(107, 50.93)} name="boom" />
      <Sfx at={w(111, 52.14)} name="ding" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={S.cta[0]} name="pop" />
      <Sfx at={w(119, 54.60)} name="pop" />
      <Sfx at={w(123, 55.77)} name="ding" />
    </SceneBlock>
    <Caption />
  </ReelFrame>
);
