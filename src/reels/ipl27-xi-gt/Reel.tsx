// Reel "ipl27-xi-gt" (@odds._.decoded): IPL 2027 Rating series, Part 4, Gujarat Titans.
// XI given by the user. Facts and sources: projects/ipl27-xi-gt/script.md.
// Photos: official gujarattitansipl.com cut-outs, cropped head-and-shoulders (public/players/gt, 01-12 = XI order).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx as ManualSfx, SoundTrack } from "../../motion";
// Sound design: true = the generated track from `npm run sound -- ipl27-xi-gt` (every motion scored);
// false = the hand-placed effects below.
const AUTO_SFX = true;
const Sfx: typeof ManualSfx = (p) => (AUTO_SFX ? null : <ManualSfx {...p} />);
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
import { timing } from "../../timing";
import words from "../../../public/reels/ipl27-xi-gt/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ipl27-xi-gt/vo.wav";
export const durationInFrames = t.duration(1.2);
/** Times are written on the original take; the final audio is that take sped up 1.06x. */
const TEMPO = 1.06;
const sec = (s: number) => Math.round((s / TEMPO) * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const DISPLAY = loadBarlowC("italic", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const MONT = loadKanit("italic", { weights: ["600", "800", "900"], subsets: ["latin"] }).fontFamily;
loadKanit("normal", { weights: ["600", "800", "900"], subsets: ["latin"] });
const HEAD: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", letterSpacing: 1 };
const WHITE = "#FFFFFF";
const GOLD = "#E2C275"; // GT gold
const GOLD2 = "#F5E3A8";
const RED = "#E0262E";
const DIM = "rgba(255,255,255,0.18)";
const DARK = "#06122B";
const PANEL = "rgba(6,18,43,0.7)";
const SHADE = "#020812";
const LOGO = "logos/gt.svg";
const OD_LOGO = "brand/od-mark.png";
const tile = (n: number) => `players/gt/${String(n).padStart(2, "0")}.png`;
/** Studio backdrop behind the transparent official cut-outs (gujarattitansipl.com). */
const PHOTO_BG = "radial-gradient(circle at 50% 38%, #2E5596 0%, #163063 55%, #08152F 100%)";

const S = {
  hook: [0, sec(14.0)],
  facts: [sec(14.0), sec(21.7)],
  home: [sec(21.7), sec(23.75)],
  xi: [sec(23.75), sec(37.1)],
  weak: [sec(37.1), sec(44.4)],
  rating: [sec(44.4), sec(52.75)],
  cta: [sec(52.75), durationInFrames],
} as const;

// Probable XII (user's list). n = photo number, at = the moment the name is spoken.
// Shedge (#6) and Tewatia (#7) are held back and revealed in the weakness scene.
type P = { name: string; role: string; n: number; at: number; o?: boolean; c?: boolean; wk?: boolean; imp?: boolean; hold?: boolean };
const XI: P[] = [
  { name: "Shubman Gill", role: "BAT", n: 1, at: sec(25.91), c: true },
  { name: "Sai Sudharsan", role: "BAT", n: 2, at: sec(26.71) },
  { name: "Jos Buttler", role: "WK", n: 3, at: sec(27.67), o: true },
  { name: "G. Phillips", role: "ALL-ROUND", n: 4, at: sec(28.71), o: true },
  { name: "W. Sundar", role: "ALL-ROUND", n: 5, at: sec(29.55) },
  { name: "S. Shedge", role: "ALL-ROUND", n: 6, at: sec(39.85), hold: true },
  { name: "R. Tewatia", role: "FINISHER", n: 7, at: sec(41.08), hold: true },
  { name: "Rashid Khan", role: "SPIN", n: 8, at: sec(31.33), o: true },
  { name: "K. Rabada", role: "PACE", n: 9, at: sec(33.66), o: true },
  { name: "Md. Siraj", role: "PACE", n: 10, at: sec(34.24) },
  { name: "Sai Kishore", role: "SPIN", n: 11, at: sec(32.15) },
  { name: "Prasidh K.", role: "PACE", n: 12, at: sec(36.10), imp: true },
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
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${DARK} 0%, #08286B 42%, #0D47A8 82%, #1158C4 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 8px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 8px)" }} />
      <Img src={staticFile(LOGO)} style={{ position: "absolute", left: 140, top: 560, width: 800, height: 800, objectFit: "contain", opacity: 0.07 }} />
      <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 42%, rgba(226,194,117,0.10) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 60% at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)" }} />
    </AbsoluteFill>
  );
};

const Header: React.FC = () => (
  <div style={{ position: "absolute", top: 230, left: 60, right: 120, display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 64, height: 64, borderRadius: 32, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", border: `3px solid ${GOLD}` }}>
      <Img src={staticFile(LOGO)} style={{ width: 50, height: 50, objectFit: "contain" }} />
    </div>
    <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: GOLD, letterSpacing: 3 }}>IPL 2027 RATING · PART 4</div>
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

const Big: React.FC<{ at: number; size: number; color?: string; children: React.ReactNode; top: number; emoji?: string; out?: number }> = ({ at, size, color = WHITE, children, top, emoji, out }) => {
  const f = useCurrentFrame();
  const k = useK(at, 8);
  const o = out === undefined ? 1 : interpolate(f, [out, out + 6], [1, 0], clamp);
  const sc = f >= at ? interpolate(f, [at, at + 5, at + 10], [1.18, 0.97, 1], clamp) : 1;
  const fill = color === WHITE ? `linear-gradient(180deg, #FFFFFF 30%, ${GOLD2} 100%)`
    : color === RED ? `linear-gradient(180deg, #FFB3B8 0%, ${RED} 60%)`
    : `linear-gradient(180deg, #FFF8D6 0%, ${color} 45%, #E0A800 100%)`;
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center", alignItems: "center", gap: size * 0.12,
      opacity: k * o, transform: `translateX(${(1 - k) * -60}px) skewX(${(1 - k) * -12}deg) scale(${sc})` }}>
      <span style={{ ...HEAD, fontSize: size, lineHeight: 1.02, textTransform: "uppercase", background: fill, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
        filter: `drop-shadow(0 4px 0 ${SHADE}) drop-shadow(0 10px 24px rgba(0,0,0,0.55))`, paddingRight: 8 }}>{children}</span>
      {emoji ? <Emoji name={emoji} size={size * 0.9} at={at + 4} /> : null}
    </div>
  );
};

const Chip: React.FC<{ at: number; text: React.ReactNode; label?: string; lost?: boolean }> = ({ at, text, label = "CHAMPS", lost }) => {
  const k = useK(at, 7);
  const f = useCurrentFrame();
  return (
    <div style={{ width: 160, height: 150, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
      background: k > 0.5 ? (lost ? "linear-gradient(180deg, #C9CED8, #8E96A6)" : `linear-gradient(180deg, ${GOLD2}, ${GOLD})`) : "rgba(255,255,255,0.03)",
      border: `3px solid ${k > 0.5 ? GOLD2 : "rgba(255,255,255,0.06)"}`, opacity: 0.25 + 0.75 * k, transform: `scale(${pop(f, at)})`,
      boxShadow: k > 0.5 ? `0 0 40px ${GOLD}88` : "none" }}>
      <div style={{ ...HEAD, fontSize: 50, color: DARK }}>{text}</div>
      <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 22, color: DARK }}><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Emoji name={lost ? "cross" : "trophy"} size={22} still />{label}</span></div>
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
        {p.o ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="plane" size={26} /></div> : null}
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
  // Hook v2 (number first). Times are real seconds of the new take.
  const at = (s: number) => Math.round(s * 30);
  const auction = -6;
  const num = -4;
  const least = at(2.54);
  const fin = at(4.84);
  const finWord = at(6.48);
  const loop1 = useK(at(7.63), 7);
  const loop2 = useK(sec(10.59), 8);
  const kc = useK(auction, 8);
  const kn = useK(num, 6);
  const kl = useK(least, 10);
  const up = interpolate(f, [at(7.63) - 4, at(7.63) + 6], [0, 1], { ...clamp, easing: ease });
  const kfw = useK(finWord, 5);
  const kf = interpolate(f, [fin, fin + 8, at(7.45), at(7.63)], [0, 1, 1, 0], clamp);
  const choice = (at: number, emoji: string, label: string, tilt: number) => {
    const k = interpolate(f, [at, at + 5, at + 9], [0, 1.15, 1], clamp);
    return (
      <div data-el="card" data-kind="content" style={{ width: 400, height: 210, borderRadius: 28, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
        background: "rgba(6,18,43,0.8)", border: `4px solid ${GOLD}`, transform: `scale(${k}) rotate(${tilt}deg)`, boxShadow: `0 0 40px ${GOLD}55` }}>
        <Emoji name={emoji} size={88} />
        <div style={{ ...HEAD, fontSize: 36, color: WHITE, lineHeight: 1, whiteSpace: "nowrap" }}>{label}</div>
      </div>
    );
  };
  const bar = (team: string, cr: number, at: number, me: boolean) => {
    const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 14, height: 46 }}>
        <div style={{ width: 70, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: me ? GOLD2 : "rgba(255,255,255,0.75)" }}>{team}</div>
        <div style={{ flex: 1, height: 34, borderRadius: 17, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
          <div style={{ width: `${k * (cr / 36.8) * 100}%`, minWidth: k > 0 ? 18 : 0, height: "100%", borderRadius: 17, background: me ? RED : `linear-gradient(90deg, ${GOLD}, ${GOLD2})` }} />
        </div>
        <div style={{ width: 150, textAlign: "right", ...HEAD, fontSize: 40, color: me ? "#FF8A9A" : WHITE, opacity: k }}>₹{cr} CR</div>
      </div>
    );
  };
  return (
    <>
      {/* beat 1 (frame 0): the auction, only 3.8 crore */}
      <div data-el="card" data-kind="content" style={{ position: "absolute", top: 330, left: 60, width: 900, boxSizing: "border-box", borderRadius: 30, padding: "22px 22px", background: PANEL,
        border: `4px solid ${GOLD}`, opacity: kc, transform: `translateY(${(1 - kc) * 40}px) scale(${1 - 0.2 * up})`, transformOrigin: "50% 0%" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: GOLD2, letterSpacing: 1 }}>AUCTION 2027 · GT NE KHARCHE</div>
          <Emoji name="money-wings" size={60} still />
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 4, opacity: kn, transform: `translateY(${(1 - kn) * 24}px)` }}>
          <span style={{ ...HEAD, fontSize: 132, color: GOLD, lineHeight: 1, textShadow: `0 0 34px ${GOLD}88` }}>₹3.8 CR</span>
          <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 34, color: WHITE }}>SIRF 3 PLAYERS</span>
        </div>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8, opacity: kl }}>
          {bar("DC", 36.8, least, false)}
          {bar("GT", 3.8, least + 8, true)}
        </div>
        <div style={{ marginTop: 10, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: "#FF8A9A", opacity: useK(at(3.65), 6) }}>10 TEAMS MEIN SABSE KAM!</div>
      </div>
      {/* beat 2: and this team played last season's final */}
      {f >= fin && f < at(7.63) ? (
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 830, left: 60, width: 900, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 26, padding: "22px 30px", borderRadius: 30,
          background: PANEL, border: `4px solid ${GOLD}`, boxShadow: `0 0 40px ${GOLD}55`, opacity: kf, transform: `translateY(${(1 - kf) * 40}px)` }}>
          <Emoji name="trophy" size={130} />
          <div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2, letterSpacing: 1 }}>AUR YEH TEAM...</div>
            <div style={{ ...HEAD, fontSize: 64, color: WHITE, lineHeight: 1.05, whiteSpace: "nowrap" }}>PICHHLE SEASON</div>
            <div style={{ ...HEAD, fontSize: 64, color: GOLD, lineHeight: 1.05, whiteSpace: "nowrap", opacity: kfw, transform: `translateX(${(1 - kfw) * -40}px)` }}>FINAL KHELI!</div>
          </div>
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 820, left: 60, width: 900, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: loop1 }}>
        {choice(at(7.63), "crown", "OVERCONFIDENCE?", -3)}
        <div style={{ ...HEAD, fontSize: 56, color: GOLD2 }}>YA</div>
        {choice(at(8.87), "target", "MASTERPLAN?", 3)}
      </div>
      <div style={{ position: "absolute", top: 1090, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: loop2, transform: `translateY(${(1 - loop2) * 30}px)` }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 34px", borderRadius: 26, background: SHADE, border: `3px solid ${RED}`,
          boxShadow: `0 0 ${30 + 20 * Math.sin(f / 4)}px ${RED}AA` }}>
          <Emoji name="eyes" size={64} />
          <div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, lineHeight: 1.05 }}>END TAK RUKNA...</div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 30, color: "#FF8A9A", opacity: useK(sec(11.70), 6) }}>1 KAMZORI jo sabko nahi dikh rahi</div>
          </div>
        </div>
      </div>
    </>
  );
};

const Facts: React.FC = () => {
  const f = useCurrentFrame();
  const y26 = sec(16.53);
  const k26 = useK(y26, 9);
  const loss = sec(20.31);
  const kb = useK(loss, 8);
  return (
    <>
      <Big at={S.facts[0]} size={86} color={GOLD} top={320}>GT KA SAFAR</Big>
      <div style={{ position: "absolute", top: 450, left: 60, width: 900, display: "flex", justifyContent: "center", gap: 40 }}>
        <Chip at={sec(15.91)} text="2022" label="CHAMPS" />
        <Chip at={loss} text="2026" label="FINAL" lost />
      </div>
      <div style={{ position: "absolute", top: 625, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2,
        opacity: useK(sec(16.0), 8) }}>PEHLE HI SAAL CHAMPION!</div>
      <div style={{ position: "absolute", top: 720, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: k26, transform: `translateY(${(1 - k26) * 30}px)` }}>
        <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 26, padding: "20px 36px", borderRadius: 26, background: PANEL, border: `3px solid ${GOLD}` }}>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: GOLD2 }}>IPL 2026</div>
          <div style={{ ...HEAD, fontSize: 70, color: WHITE, transform: `scale(${pop(f, sec(18.33))})` }}>{f >= sec(18.33) ? "9" : "?"}<span style={{ fontSize: 40, color: "rgba(255,255,255,0.7)" }}>/14 JEET</span></div>
          <div style={{ padding: "6px 16px", borderRadius: 14, background: GOLD, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: DARK, transform: `scale(${pop(f, sec(19.21))})`, opacity: useK(sec(19.21), 5) }}>FINAL</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 900, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: kb, transform: `scale(${pop(f, loss)})` }}>
        <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 36px", borderRadius: 30, background: RED, boxShadow: `0 0 50px ${RED}88` }}>
          <Emoji name="cross" size={90} />
          <div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: WHITE, letterSpacing: 1 }}>FINAL 2026</div>
            <div style={{ ...HEAD, fontSize: 76, color: WHITE, lineHeight: 0.95 }}>PHIR HAAR, RCB SE</div>
          </div>
        </div>
      </div>
    </>
  );
};

const Home: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 560, left: 0, right: 60, display: "flex", justifyContent: "center" }}><Emoji name="stadium" size={150} at={S.home[0]} /></div>
    <Big at={S.home[0]} size={46} color={GOLD} top={750}>GHAR</Big>
    <Big at={sec(22.23)} size={130} top={810}>NARENDRA MODI</Big>
    <Big at={sec(22.99)} size={130} color={GOLD} top={950}>STADIUM</Big>
  </>
);

const XIScene: React.FC = () => {
  const f = useCurrentFrame();
  const overseas = XI.filter((p) => p.o && f >= p.at).length;
  const section = f >= sec(34.98) ? "IMPACT PLAYER" : f >= sec(32.99) ? "PACE" : f >= sec(30.86) ? "SPIN" : f >= sec(28.49) ? "MIDDLE ORDER" : "TOP ORDER";
  const lastNamed = XI.filter((p) => f >= p.at).sort((a, b) => b.at - a.at)[0];
  return (
    <>
      <div style={{ position: "absolute", top: 320, left: 60, width: 900, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ ...HEAD, fontSize: 64, color: WHITE, lineHeight: 1 }}>PLAYING XII</div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: GOLD2, letterSpacing: 3, marginTop: 6 }}>{section}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 40, background: PANEL, border: `3px solid ${GOLD}` }}>
          <Emoji name="plane" size={34} still />
          <span style={{ ...HEAD, fontSize: 46, color: WHITE }}>{overseas}/4</span>
        </div>
      </div>
      {XI.map((p, i) => (
        <PlayerCard key={p.name} p={p} i={i} left={60 + (i % 4) * 230} top={430 + Math.floor(i / 4) * 290} live={lastNamed === p && f < p.at + 30} />
      ))}
    </>
  );
};

/** The weakness reveal: dark, red, the middle order. */
const Weak: React.FC = () => {
  const f = useCurrentFrame();
  const mid = sec(38.77);
  const doom = useK(sec(42.11), 8);
  const people: [number, string, number][] = [[6, "SURYANSH SHEDGE", sec(39.85)], [7, "RAHUL TEWATIA", sec(41.08)]];
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.35), rgba(0,0,0,0.85))", opacity: useK(S.weak[0], 10) }} />
      <Big at={S.weak[0]} size={70} color={RED} top={320}>LEKIN... WO KAMZORI?</Big>
      <div style={{ position: "absolute", top: 430, left: 0, right: 60, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: useK(mid, 5),
        transform: `scale(${pop(f, mid)}) rotate(${f >= mid ? Math.sin(f / 3) * 1.5 : 0}deg)` }}>
        <Emoji name="bandage" size={100} />
        <span style={{ ...HEAD, fontSize: 124, lineHeight: 1, color: RED, textShadow: `0 0 50px ${RED}, 0 8px 0 #000`, whiteSpace: "nowrap" }}>MIDDLE ORDER</span>
      </div>
      <div style={{ position: "absolute", top: 640, left: 60, width: 900, display: "flex", justifyContent: "center", gap: 60 }}>
        {people.map(([n, nm, at]) => (
          <div key={nm} data-el="card" data-kind="content" style={{ textAlign: "center", width: 320, opacity: useK(at, 6), transform: `scale(${pop(f, at)})` }}>
            <Img src={staticFile(tile(n))} style={{ background: PHOTO_BG, objectPosition: "50% 0%", width: 280, height: 300, objectFit: "cover", borderRadius: 24, border: `5px solid ${RED}`, display: "block", margin: "0 auto",
              filter: f >= sec(42.11) ? "grayscale(0.5) brightness(0.85)" : "none" }} />
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: WHITE, marginTop: 8, whiteSpace: "nowrap" }}>{nm}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1110, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: doom, transform: `translateY(${(1 - doom) * 30}px)` }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 28px", borderRadius: 22, background: RED, boxShadow: `0 0 40px ${RED}` }}>
          <Emoji name="think" size={54} />
          <span style={{ ...HEAD, fontSize: 42, color: WHITE, whiteSpace: "nowrap" }}>TOP 3 OUT: MATCH KAUN KHATAM KAREGA?</span>
        </div>
      </div>
    </>
  );
};

/** Countdown scorecard: three bars, then the overall number lands. */
const Rating: React.FC = () => {
  const f = useCurrentFrame();
  const hit = sec(51.28);
  const rows: [string, number, number, string][] = [["TOP ORDER", 10, sec(46.82), "cricket"], ["BOWLING", 9, sec(48.14), "zap"], ["MIDDLE ORDER", 6, sec(49.59), "bandage"]];
  const pre = useK(sec(50.44), 6);
  const k8 = f >= hit ? interpolate(f, [hit, hit + 5, hit + 11], [2.2, 0.92, 1], clamp) : 0;
  return (
    <>
      <Big at={S.rating[0]} size={66} color={GOLD} top={320}>HUMARI RATING</Big>
      <div style={{ position: "absolute", top: 430, left: 60, width: 900, display: "flex", flexDirection: "column", gap: 22 }}>
        {rows.map(([lab, v, at, em]) => {
          const k = useK(at - 6, 12);
          const red = v < 8;
          return (
            <div key={lab} data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, opacity: 0.25 + 0.75 * useK(at - 8, 6) }}>
              <Emoji name={em} size={54} still />
              <div style={{ width: 250, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: WHITE, whiteSpace: "nowrap" }}>{lab}</div>
              <div style={{ flex: 1, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                <div style={{ width: `${k * v * 10}%`, height: "100%", borderRadius: 22, background: red ? `linear-gradient(90deg, #7A0B1B, ${RED})` : `linear-gradient(90deg, ${GOLD}, ${GOLD2})` }} />
              </div>
              <div style={{ width: 86, textAlign: "right", ...HEAD, fontSize: 60, color: red ? "#FF8A9A" : GOLD2, transform: `scale(${pop(f, at)})`, transformOrigin: "100% 50%" }}>{f >= at ? v : ""}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 790, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, opacity: pre, letterSpacing: 2 }}>OVERALL...</div>
      <div style={{ position: "absolute", top: 830, left: 0, right: 60, textAlign: "center", transform: `scale(${k8}) rotate(-4deg)`, opacity: f >= hit ? 1 : 0 }}>
        <span style={{ ...HEAD, fontSize: 330, lineHeight: 1, background: `linear-gradient(180deg, #FFF8E6, ${GOLD2} 45%, #C99A3B)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          filter: `drop-shadow(0 0 40px ${GOLD}) drop-shadow(0 6px 0 ${SHADE})` }}>8</span>
        <span style={{ ...HEAD, fontSize: 130, color: WHITE }}>/10</span>
      </div>
      <div style={{ position: "absolute", top: 1240, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.7)", letterSpacing: 2, opacity: useK(hit, 8) }}>OUR RATING · OPINION</div>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const q1 = useK(S.cta[0] - 7, 8);
  const ask = sec(54.65);
  const pill = sec(55.54);
  const baaki = sec(57.72);
  const follow = sec(59.51);
  const opt = (at: number, tag: string, emoji: string, label: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 30px", borderRadius: 22, background: f >= at ? "rgba(226,194,117,0.16)" : "rgba(255,255,255,0.05)",
      border: `4px solid ${f >= at ? GOLD : DIM}`, transform: `scale(${pop(f, at)})` }}>
      <Emoji name={tag} size={44} still />
      <span style={{ ...HEAD, fontSize: 62, color: WHITE }}>{label}</span>
      <Emoji name={emoji} size={56} />
    </div>
  );
  return (
    <>
      <Big at={S.cta[0] - 7} size={92} top={330} emoji="speech">AB TUM BATAO</Big>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 470, boxSizing: "border-box", borderRadius: 26, padding: "26px 26px", background: PANEL,
        border: `4px solid ${GOLD}`, opacity: q1, transform: `translateY(${(1 - q1) * 30}px)`, textAlign: "center" }}>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2 }}>IS BAAR TROPHY...</div>
        <div style={{ ...HEAD, fontSize: 88, color: WHITE, lineHeight: 1.05, display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>GT KI? <Emoji name="trophy" size={80} /></div>
        <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 22 }}>
          {opt(ask, "btn-a", "fire", "HAAN")}
          {opt(ask + 8, "btn-b", "cross", "NAHI")}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1000, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, pill)})`, opacity: useK(pill, 5) }}>
        <div data-el="pill" data-kind="content" style={{ padding: "16px 30px", borderRadius: 999, background: WHITE, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: DARK, display: "flex", alignItems: "center", gap: 12 }}>
          COMMENT MEIN APNI PLAYING 11 LIKHO <Emoji name="write" size={46} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1130, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, follow)})`, opacity: useK(baaki, 6) }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px", borderRadius: 24, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`,
          boxShadow: f >= follow ? `0 0 ${36 + 18 * Math.sin(f / 4)}px ${GOLD}` : "none" }}>
          <Emoji name="bell" size={56} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: DARK, letterSpacing: 1 }}>BAAKI 6 TEAMS KI RATING</div>
            <div style={{ ...HEAD, fontSize: 52, color: DARK, lineHeight: 1 }}>FOLLOW @ODDS._.DECODED</div>
          </div>
        </div>
      </div>
    </>
  );
};

/** Caption bar: the current 3 spoken words, keywords in gold. */
const KEY = /^(pichhle|season|final|haar|auction|3\.8|crore|kharch|dasso|sabse|kam|overconfidence|masterplan|end|rukna|kamzori|nahi|2022|champion|2026|14|9|jeet|rcb|ghar|narendra|modi|stadium|team|top|order|captain|shubman|gill|sai|sudharsan|jos|buttler|glenn|phillips|washington|sundar|spin|rashid|khan|kishore|pace|rabada|siraj|impact|prasidh|krishna|lekin|middle|suryansh|shedge|rahul|tewatia|teen|out|kaun|khatam|rating|10|bowling|6|overall|8|batao|trophy|gt|comment|playing|11|likho|dekho|zaroor|baaki|follow|odds|decoded)/i;
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  let cur = -1;
  for (let i = 0; i < words.length; i++) { if (words[i].start <= s) cur = i; else break; }
  if (cur < 0 || s > words[words.length - 1].end + 0.4) return null;
  const s0 = Math.floor(cur / 3) * 3;
  const chunk = words.slice(s0, s0 + 3);
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1440, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 10, whiteSpace: "nowrap", zIndex: 50 }}>
      {chunk.map((x, i) => {
        const on = s0 + i === cur;
        const said = s0 + i <= cur;
        const key = KEY.test(x.word.replace(/[^\w.-]/g, "").replace(/\.+$/, ""));
        const st = Math.round(words[s0 + i].start * 30);
        const sc = on ? interpolate(f, [st, st + 3, st + 6], [0.85, 1.12, 1.04], clamp) : 1;
        return (
          <span key={i} style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 46, textTransform: "uppercase", padding: "2px 12px", borderRadius: 12,
            color: on ? DARK : key ? GOLD2 : WHITE, background: on ? "linear-gradient(180deg, #FFE98A, #F5B731)" : "transparent", opacity: said ? 1 : 0.45,
            transform: `scale(${sc}) rotate(${on ? -2 : 0}deg)`, WebkitTextStroke: on ? "0px" : `2px ${SHADE}`,
            textShadow: on ? "none" : `0 4px 0 ${SHADE}, 0 8px 18px rgba(0,0,0,0.6)`, boxShadow: on ? "0 8px 20px rgba(0,0,0,0.45)" : "none" }}>
            {x.word.replace(/[,!?:]+$/, "").replace(/\.+$/, "")}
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
    {AUTO_SFX ? <SoundTrack id="ipl27-xi-gt" volume={0.9} /> : null}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={sec(2.11)} name="boom" />
      <Sfx at={sec(2.95)} name="whoosh" />
      <Sfx at={sec(4.39)} name="impact" />
      <Sfx at={sec(6.52)} name="riser" />
      <Sfx at={sec(7.40)} name="glitch" />
      <Sfx at={sec(8.32)} name="pop" />
      <Sfx at={sec(9.52)} name="pop" />
      <Sfx at={sec(10.59)} name="glitch" />
    </SceneBlock>
    <SceneBlock name="facts" from={S.facts[0]} to={S.facts[1]}>
      <Facts />
      <Sfx at={S.facts[0]} name="whoosh" />
      <Sfx at={sec(15.91)} name="ding" />
      <Sfx at={sec(18.33)} name="click" />
      <Sfx at={sec(20.31)} name="boom" />
    </SceneBlock>
    <SceneBlock name="home" from={S.home[0]} to={S.home[1]}>
      <Home />
      <Sfx at={S.home[0]} name="whoosh" />
    </SceneBlock>
    <SceneBlock name="xi" from={S.xi[0]} to={S.xi[1]}>
      <XIScene />
      {XI.filter((p) => !p.hold).map((p) => <Sfx key={p.name} at={p.at} name="click" />)}
    </SceneBlock>
    <SceneBlock name="weak" from={S.weak[0]} to={S.weak[1]}>
      <Weak />
      <Sfx at={S.weak[0]} name="glitch" />
      <Sfx at={sec(38.77)} name="impact" />
      <Sfx at={sec(39.85)} name="click" />
      <Sfx at={sec(41.08)} name="click" />
      <Sfx at={sec(42.11)} name="glitch" />
    </SceneBlock>
    <SceneBlock name="rating" from={S.rating[0]} to={S.rating[1]}>
      <Rating />
      <Sfx at={sec(46.82)} name="click" />
      <Sfx at={sec(48.14)} name="click" />
      <Sfx at={sec(49.59)} name="click" />
      <Sfx at={sec(51.28)} name="boom" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={S.cta[0]} name="pop" />
      <Sfx at={sec(54.65)} name="pop" />
      <Sfx at={sec(55.54)} name="ding" />
      <Sfx at={sec(59.51)} name="ding" />
    </SceneBlock>
    <Caption />
  </ReelFrame>
);
