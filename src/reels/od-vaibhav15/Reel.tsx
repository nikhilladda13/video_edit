// Reel "od-vaibhav15" (@odds._.decoded): "Jab tum 15 saal ke the..." Vaibhav Sooryavanshi, age by age,
// posted the evening before the IND vs SL T20I series (22 Dec 2026, Rajkot).
// Facts and sources: projects/od-vaibhav15/script.md. Every photo matches its event (user's rule):
// RR = Rajasthan Royals official site, U19 = Cricket Australia (ICC final), India/India A/Asian Games = news photos.
// Ranji (age 12): no Bihar-jersey photo was found, so that beat is a text card with no photo.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, SoundTrack } from "../../motion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
import { timing } from "../../timing";
import words from "../../../public/reels/od-vaibhav15/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/od-vaibhav15/vo.wav";
export const durationInFrames = t.duration(1.2);
const at = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const DISPLAY = loadBarlowC("italic", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const MONT = loadKanit("italic", { weights: ["600", "800", "900"], subsets: ["latin"] }).fontFamily;
loadKanit("normal", { weights: ["600", "800", "900"], subsets: ["latin"] });
const HEAD: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", letterSpacing: 1 };
const WHITE = "#FFFFFF";
const GOLD = "#FFC93C";
const GOLD2 = "#FFE9A6";
const RED = "#FF3B4E";
const PINK = "#EA1A85";
const DARK = "#06122B";
const PANEL = "rgba(6,18,43,0.78)";
const SHADE = "#020812";
const OD_LOGO = "brand/od-mark.png";
const ph = (n: string) => `players/vaibhav/${n}`;

// Beats (seconds on the final 1.06x take; numbers pinned to the voice).
const B = {
  hook: [0, 4.53], r12: [4.53, 6.5], r13: [6.5, 9.5], r14: [9.5, 16.0],
  u19: [16.0, 22.9], ind: [22.9, 25.8], ag: [25.8, 27.3], k204: [27.3, 37.45],
  re: [37.45, 44.65], cta: [44.65, 99],
} as const;
const S = Object.fromEntries(Object.entries(B).map(([k, [a, b]]) => [k, [at(a), Math.min(at(b), durationInFrames)]])) as Record<keyof typeof B, [number, number]>;

const useK = (from: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [from, from + len], [0, 1], { ...clamp, easing: ease });
};
const pop = (f: number, from: number) => (f >= from ? interpolate(f, [from, from + 5, from + 10], [1.3, 0.95, 1], clamp) : 1);

/* ------------------------------------------------------------------ frame */

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${DARK} 0%, #08286B 45%, #0D47A8 85%, #1158C4 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 8px)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 42%, rgba(255,201,60,0.10) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 60% at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

const Header: React.FC = () => (
  <div style={{ position: "absolute", top: 230, left: 60, right: 120, display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: GOLD, letterSpacing: 3 }}>IND vs SL · T20I SERIES · 22 DEC</div>
    <div style={{ marginLeft: "auto", height: 72, width: 98, borderRadius: 16, overflow: "hidden", border: `2px solid ${GOLD}`, background: "#000" }}>
      <Img src={staticFile(OD_LOGO)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  </div>
);

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 56, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ height: 44, width: 60, borderRadius: 10, overflow: "hidden", border: `2px solid ${GOLD}`, background: "#000" }}>
        <Img src={staticFile(OD_LOGO)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 600, fontSize: 26, color: "rgba(255,255,255,0.85)" }}>@odds._.decoded</span>
    </div>
  </div>
);

const Emoji: React.FC<{ name: string; size: number; from?: number; still?: boolean }> = ({ name, size, from, still }) => {
  const f = useCurrentFrame();
  const k = from === undefined ? 1 : interpolate(f, [from, from + 5, from + 9], [0, 1.3, 1], clamp);
  const wob = still ? 0 : Math.sin((f + size) / 7) * 6;
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, display: "inline-block", verticalAlign: "middle",
    transform: `scale(${k}) rotate(${wob}deg)`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.45))" }} />;
};

/** Gold/white italic headline that slides and slams in. */
const Big: React.FC<{ from: number; size: number; top: number; color?: string; emoji?: string; children: React.ReactNode }> = ({ from, size, top, color = WHITE, emoji, children }) => {
  const f = useCurrentFrame();
  const k = useK(from, 8);
  const fill = color === WHITE ? `linear-gradient(180deg, #FFFFFF 30%, ${GOLD2} 100%)`
    : color === RED ? `linear-gradient(180deg, #FFC2C8 0%, ${RED} 60%)`
    : `linear-gradient(180deg, #FFF8D6 0%, ${GOLD} 50%, #E0A000 100%)`;
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center", alignItems: "center", gap: size * 0.12,
      opacity: k, transform: `translateX(${(1 - k) * -60}px) skewX(${(1 - k) * -12}deg) scale(${f >= from ? interpolate(f, [from, from + 5, from + 10], [1.15, 0.97, 1], clamp) : 1})` }}>
      <span style={{ ...HEAD, fontSize: size, lineHeight: 1.02, textTransform: "uppercase", textAlign: "center", background: fill, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
        filter: `drop-shadow(0 4px 0 ${SHADE}) drop-shadow(0 10px 24px rgba(0,0,0,0.55))`, paddingRight: 8 }}>{children}</span>
      {emoji ? <Emoji name={emoji} size={size * 0.85} from={from + 4} /> : null}
    </div>
  );
};

/** Pill badge that pops in when spoken. */
const Pill: React.FC<{ from: number; top: number; bg?: string; color?: string; size?: number; children: React.ReactNode }> = ({ from, top, bg = WHITE, color = DARK, size = 38, children }) => {
  const f = useCurrentFrame();
  const k = useK(from, 5);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${pop(f, from)})` }}>
      <div data-el="pill" data-kind="content" style={{ padding: "12px 28px", borderRadius: 999, background: bg, color, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: size,
        display: "flex", alignItems: "center", gap: 12, boxShadow: "0 10px 26px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>{children}</div>
    </div>
  );
};

/** Event photo in a framed card, slow push-in (Ken Burns) and a flash on entry. */
const Photo: React.FC<{ src: string; from: number; to: number; pos?: string; tag: string; top?: number; h?: number; gray?: boolean; zoom?: [number, number] }> = ({ src, from, to, pos = "50% 40%", tag, top = 330, h = 600, gray, zoom = [1.04, 1.16] }) => {
  const f = useCurrentFrame();
  const k = useK(from - 4, 6);
  const z = interpolate(f, [from, to], zoom, clamp);
  if (f > to + 1) return null;
  const flash = interpolate(f, [from, from + 3, from + 9], [0, 0.7, 0], clamp);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top, height: h, borderRadius: 28, overflow: "hidden", border: `4px solid ${GOLD}`,
      boxShadow: "0 20px 50px rgba(0,0,0,0.55)", opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(${(1 - k) * -2}deg)` }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img data-fx="zoom" src={staticFile(ph(src))} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z})`, filter: gray ? "grayscale(0.85) contrast(1.1)" : "none" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 60%, rgba(2,8,18,0.75) 100%)" }} />
      <AbsoluteFill style={{ background: WHITE, opacity: flash }} />
      <div style={{ position: "absolute", left: 18, bottom: 16, padding: "6px 16px", borderRadius: 12, background: PANEL, border: `2px solid ${GOLD}`,
        fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 24, color: GOLD2, letterSpacing: 1 }}>{tag}</div>
    </div>
  );
};

/** The thing that carries the reel: the age ladder 12 → 13 → 14 → 15 on the right edge of the card. */
const AgeBadge: React.FC = () => {
  const f = useCurrentFrame();
  const ages: [number, number][] = [[12, S.r12[0]], [13, S.r13[0]], [14, S.r14[0]], [15, S.u19[0]]];
  const k = useK(S.r12[0] - 6, 8);
  if (f < S.r12[0] - 6 || f > S.ag[1]) return null;
  const cur = [...ages].reverse().find(([, s]) => f >= s) ?? ages[0];
  return (
    <div style={{ position: "absolute", top: 945, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 18, opacity: k }}>
      {ages.map(([a, s]) => {
        const on = a === cur[0];
        const done = f >= s;
        return (
          <div key={a} style={{ width: 150, height: 120, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            background: on ? `linear-gradient(180deg, ${GOLD2}, ${GOLD})` : done ? "rgba(255,201,60,0.18)" : "rgba(255,255,255,0.05)",
            border: `3px solid ${on ? GOLD2 : done ? GOLD : "rgba(255,255,255,0.12)"}`, transform: `scale(${on ? pop(f, s) * 1.06 : 1})`,
            boxShadow: on ? `0 0 36px ${GOLD}99` : "none" }}>
            <div style={{ ...HEAD, fontSize: 70, lineHeight: 1, color: on ? DARK : done ? GOLD2 : "rgba(255,255,255,0.3)" }}>{a}</div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 20, color: on ? DARK : "rgba(255,255,255,0.55)", letterSpacing: 2 }}>SAAL</div>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const ladka = at(2.66);
  const india = at(3.42);
  return (
    <>
      <Photo src="indiaA-raise.jpg" from={-8} to={S.hook[1]} pos="52% 30%" tag="VAIBHAV SOORYAVANSHI" h={620} />
      <Big from={-4} size={88} top={980}>JAB TUM 15 SAAL KE THE...</Big>
      <div style={{ opacity: interpolate(f, [ladka, ladka + 6], [0, 1], clamp) }}>
        <Big from={ladka} size={64} top={1200} color={GOLD}>YE LADKA...</Big>
      </div>
      <Pill from={india} top={1295} bg={GOLD} size={40}>INDIA KE LIYE KHEL RAHA HAI <Emoji name="flag-in" size={44} still /></Pill>
    </>
  );
};

const Ranji: React.FC = () => {
  const k = useK(S.r12[0], 8);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 330, height: 600, borderRadius: 28, overflow: "hidden", border: `4px solid ${GOLD}`,
      background: "linear-gradient(160deg, #1B2B57 0%, #0A1533 100%)", opacity: k, transform: `translateY(${(1 - k) * 40}px)`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
      <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2, letterSpacing: 4 }}>JANUARY 2024 · PATNA</div>
      <div style={{ ...HEAD, fontSize: 150, color: WHITE, lineHeight: 1 }}>RANJI TROPHY</div>
      <div style={{ ...HEAD, fontSize: 80, color: GOLD, lineHeight: 1 }}>DEBUT · BIHAR</div>
      <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.8)" }}>vs MUMBAI · 12 SAAL 284 DIN</div>
    </div>
  );
};

const RR13: React.FC = () => {
  const f = useCurrentFrame();
  const k = useK(S.r13[0], 8);
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 330, height: 600, borderRadius: 28, overflow: "hidden", border: `4px solid ${PINK}`,
        background: `radial-gradient(circle at 50% 40%, #3A2B7A 0%, #1B1446 60%, #0B0A22 100%)`, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
        <Img data-fx="zoom" src={staticFile(ph("rr-head.png"))} style={{ position: "absolute", left: 250, bottom: -10, height: 590, transform: `scale(${interpolate(f, [S.r13[0], S.r13[1]], [1, 1.08], clamp)})`, transformOrigin: "50% 100%" }} />
        <div style={{ position: "absolute", left: 24, top: 24, ...HEAD, fontSize: 54, color: WHITE }}>RAJASTHAN<br />ROYALS</div>
        <div style={{ position: "absolute", left: 24, bottom: 20, padding: "6px 16px", borderRadius: 12, background: PINK, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 24, color: WHITE }}>NOV 2024 · IPL CONTRACT</div>
      </div>
      <Pill from={at(8.64)} top={1110} bg={GOLD} size={42}>SABSE KAM UMAR MEIN <Emoji name="mindblown" size={46} still /></Pill>
    </>
  );
};

const IPL14: React.FC = () => (
  <>
    <Photo src="ipl-bat.jpg" from={S.r14[0]} to={at(12.4)} pos="52% 35%" tag="IPL 2025 · vs GT" />
    <Photo src="ipl-cele.jpg" from={at(12.4)} to={S.r14[1]} pos="50% 30%" tag="IPL 2025 · 101 (38)" />
    <Big from={at(10.98)} size={110} top={1090} color={GOLD} emoji="fire">35 BALL 100</Big>
    <Pill from={at(12.41)} top={1235} size={34}>#2 IPL HISTORY MEIN <span style={{ opacity: 0.6 }}>·</span> <span>#1 INDIAN</span></Pill>
  </>
);

const U19: React.FC = () => (
  <>
    <Photo src="u19.jpg" from={S.u19[0]} to={S.u19[1]} pos="78% 30%" tag="U19 WORLD CUP FINAL · vs ENG" zoom={[1.0, 1.1]} />
    <Big from={at(20.59)} size={120} top={1090} color={GOLD}>175 <span style={{ fontSize: 70 }}>(80)</span></Big>
    <Pill from={at(21.74)} top={1240} bg={GOLD} size={40}>INDIA CHAMPION <Emoji name="trophy" size={44} still /></Pill>
  </>
);

const India: React.FC = () => (
  <>
    <Photo src="india.jpg" from={S.ind[0]} to={S.ind[1]} pos="45% 30%" tag="TEAM INDIA · T20I" />
    <Big from={at(24.59)} size={78} top={1100}>SABSE CHHOTA INDIA PLAYER</Big>
  </>
);

const Asiad: React.FC = () => (
  <>
    <Photo src="asiad.jpg" from={S.ag[0]} to={S.ag[1]} pos="62% 40%" tag="ASIAN GAMES 2026" />
    <Pill from={at(26.4)} top={1110} bg={GOLD} size={46}><Emoji name="trophy" size={50} still /> GOLD MEDAL</Pill>
  </>
);

const Big204: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(28.62), at(29.95)], [0, 204], { ...clamp, easing: ease }));
  const shake = f >= at(29.72) && f < at(29.72) + 10 ? Math.sin(f * 3) * 5 : 0;
  return (
    <>
      <Photo src="indiaA-bat.jpg" from={S.k204[0]} to={at(32.1)} pos="45% 35%" tag="INDIA A vs UAE · 24 NOV" />
      <Photo src="indiaA-raise.jpg" from={at(32.1)} to={S.k204[1]} pos="52% 30%" tag="204 (53) · DOHA" />
      <Pill from={S.k204[0]} top={960} bg={RED} color={WHITE} size={34}>PICHHLE MAHINE...</Pill>
      <div data-fx="shake" style={{ transform: `translateX(${shake}px)` }}>
        <Big from={at(28.62)} size={136} top={1050} color={GOLD}>{n} <span style={{ fontSize: 66 }}>(53)</span></Big>
      </div>
      <Pill from={at(31.0)} top={1225} size={38}>28 CHHAKKE <Emoji name="fire" size={42} still /> SABSE ZYADA</Pill>
      <Pill from={at(34.77)} top={1310} bg={GOLD} size={32}>LIST A KI SABSE TEZ 200 <Emoji name="rocket" size={36} still /></Pill>
    </>
  );
};

const ReHook: React.FC = () => {
  const f = useCurrentFrame();
  const cell = (from: number, big: string, small: string, red?: boolean) => {
    const k = useK(from, 6);
    return (
      <div data-el="card" data-kind="content" style={{ width: 270, height: 200, borderRadius: 24, background: red ? "rgba(255,59,78,0.18)" : PANEL, border: `4px solid ${red ? RED : GOLD}`,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: k, transform: `scale(${pop(f, from)})` }}>
        <div style={{ ...HEAD, fontSize: 96, lineHeight: 1, color: red ? RED : WHITE }}>{big}</div>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: red ? "#FFC2C8" : GOLD2 }}>{small}</div>
      </div>
    );
  };
  return (
    <>
      <Photo src="india.jpg" from={S.re[0]} to={S.re[1]} pos="45% 30%" tag="INDIA · T20I RECORD" gray h={460} />
      <Big from={S.re[0]} size={70} top={810}>PAR INDIA KE LIYE?</Big>
      <div style={{ position: "absolute", top: 920, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 18 }}>
        {cell(at(38.62), "10", "T20I")}
        {cell(at(39.59), "295", "RUN")}
        {cell(at(41.23), "0", "CENTURY", true)}
      </div>
      <Big from={at(42.35)} size={64} top={1160} color={GOLD} emoji="think">ASLI VAIBHAV ABHI BAAKI?</Big>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const k = useK(S.cta[0], 8);
  const opt = (from: number, tag: string, label: string, emoji: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 26px", borderRadius: 22, background: f >= from ? "rgba(255,201,60,0.16)" : "rgba(255,255,255,0.05)",
      border: `4px solid ${f >= from ? GOLD : "rgba(255,255,255,0.18)"}`, transform: `scale(${pop(f, from)})` }}>
      <Emoji name={tag} size={42} still />
      <span style={{ ...HEAD, fontSize: 56, color: WHITE, whiteSpace: "nowrap" }}>{label}</span>
      <Emoji name={emoji} size={50} />
    </div>
  );
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 330, boxSizing: "border-box", borderRadius: 26, padding: "26px", background: PANEL,
        border: `4px solid ${GOLD}`, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
          <Emoji name="flag-in" size={64} still /><span style={{ ...HEAD, fontSize: 64, color: WHITE }}>vs</span><Emoji name="flag-lk" size={64} still />
        </div>
        <div style={{ ...HEAD, fontSize: 84, color: GOLD, lineHeight: 1.05 }}>22 DEC · RAJKOT</div>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 32, color: GOLD2 }}>1st T20I · 7 PM</div>
      </div>
      <Big from={at(47.25)} size={88} top={700} emoji="target">PEHLI T20I 100?</Big>
      <div style={{ position: "absolute", top: 840, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 22 }}>
        {opt(at(49.92), "btn-a", "HAAN", "fire")}
        {opt(at(50.64), "btn-b", "ABHI NAHI", "cross")}
      </div>
      <Pill from={at(51.43)} top={1000} size={30}>US DOST KO BHEJO JO SIRF GAME KHELTA THA <Emoji name="laugh" size={34} still /></Pill>
      <div style={{ position: "absolute", top: 1100, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: useK(at(54.24), 6), transform: `scale(${pop(f, at(55.47))})` }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px", borderRadius: 24, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`,
          boxShadow: f >= at(55.47) ? `0 0 ${36 + 18 * Math.sin(f / 4)}px ${GOLD}` : "none" }}>
          <Emoji name="bell" size={56} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 24, color: DARK, letterSpacing: 1 }}>CRICKET KE ASLI AANKDE</div>
            <div style={{ ...HEAD, fontSize: 50, color: DARK, lineHeight: 1 }}>FOLLOW @ODDS._.DECODED</div>
          </div>
        </div>
      </div>
    </>
  );
};

/** Caption bar: the current 3 spoken words, numbers and key words in gold. */
const KEY = /^(15|12|13|14|ranji|ipl|35|century|history|tez|u19|world|cup|final|80|175|india|champion|chhota|asian|games|gold|53|204|28|chhakke|zyada|double|10|t20i|295|nahi|vaibhav|22|rajkot|haan|abhi|follow|odds|decoded)/i;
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

const Credit: React.FC = () => (
  <div style={{ position: "absolute", left: 60, right: 120, bottom: 150, textAlign: "center", fontFamily: MONT, fontWeight: 600, fontSize: 16, color: "rgba(255,255,255,0.5)" }}>
    Photos: Rajasthan Royals · ICC/Cricket Australia · Outlook · Gulf News · Onmanorama · CricTracker
  </div>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <Header />
    <Footer />
    <Credit />
    <MusicBed src="music/anthem-rcb.wav" volume={0.18} total={durationInFrames} />
    <SoundTrack id="od-vaibhav15" volume={0.9} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    <SceneBlock name="r12" from={S.r12[0]} to={S.r12[1]}><Ranji /></SceneBlock>
    <SceneBlock name="r13" from={S.r13[0]} to={S.r13[1]}><RR13 /></SceneBlock>
    <SceneBlock name="r14" from={S.r14[0]} to={S.r14[1]}><IPL14 /></SceneBlock>
    <SceneBlock name="u19" from={S.u19[0]} to={S.u19[1]}><U19 /></SceneBlock>
    <SceneBlock name="ind" from={S.ind[0]} to={S.ind[1]}><India /></SceneBlock>
    <SceneBlock name="ag" from={S.ag[0]} to={S.ag[1]}><Asiad /></SceneBlock>
    <AgeBadge />
    <SceneBlock name="k204" from={S.k204[0]} to={S.k204[1]}><Big204 /></SceneBlock>
    <SceneBlock name="re" from={S.re[0]} to={S.re[1]}><ReHook /></SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}><Cta /></SceneBlock>
    <Caption />
  </ReelFrame>
);
