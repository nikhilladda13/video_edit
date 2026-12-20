// Reel "od-vaibhav15" v6 (@odds._.decoded): mystery format. Records 1-6 stack one by one on ONE page with no face
// and no name (user, 20 Dec); line 7 reveals the photo and "Bihar ka Boss Baby... Vaibhav Sooryavanshi"; then the
// India T20I twist, the 22 Dec IND vs SL 1st T20I at Rajkot, comment HAAN/NAHI, follow. Sources: projects/od-vaibhav15/script-v6.txt.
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


// Beats (seconds on the 1.06x take; word starts from captions.words.json).
const B = { hook: [0, 3.2], list: [3.2, 26.95], reveal: [26.95, 29.9], twist: [29.9, 33.4], end: [33.4, 99] } as const;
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


/* ------------------------------------------------------------------ scenes */

/** Black silhouette with a pulsing "?" : the face stays hidden until the reveal. */
const Mystery: React.FC<{ top: number; size: number }> = ({ top, size }) => {
  const f = useCurrentFrame();
  const pulse = 1 + Math.sin(f / 6) * 0.04;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 540 - size / 2 - 30, width: size, height: size, borderRadius: "50%", overflow: "hidden",
      background: "radial-gradient(circle at 50% 35%, #1D3A7A 0%, #0A1638 70%)", border: `5px solid ${GOLD}`, boxShadow: `0 0 ${30 + 14 * Math.sin(f / 5)}px ${GOLD}88`, transform: `scale(${pulse})` }}>
      <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <circle cx="50" cy="40" r="17" fill="#000" />
        <path d="M18 100 C18 70 32 60 50 60 C68 60 82 70 82 100 Z" fill="#000" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...HEAD, fontSize: size * 0.42, color: GOLD, paddingTop: size * 0.04,
        textShadow: `0 6px 0 ${SHADE}` }}>?</div>
    </div>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const hil = at(1.56);
  return (
    <>
      <Mystery top={360} size={420} />
      <Big from={-4} size={100} top={860} color={GOLD}>15 SAAL KA LADKA...</Big>
      <div style={{ opacity: interpolate(f, [hil, hil + 5], [0, 1], clamp) }}>
        <Big from={hil} size={72} top={1010} emoji="mindblown">RECORDS SUNKE HIL JAOGE</Big>
      </div>
    </>
  );
};

/** Records 1-6 on one page, one by one, as the voice says them. */
const ROWS: { from: number; age: string; main: string; sub: string; subAt: number; emoji: string; hot?: boolean }[] = [
  { from: 3.24, age: "12", main: "RANJI DEBUT", sub: "BIHAR", subAt: 4.16, emoji: "cricket" },
  { from: 5.13, age: "13", main: "IPL CONTRACT", sub: "SABSE KAM UMAR", subAt: 6.0, emoji: "money-bag" },
  { from: 7.92, age: "14", main: "35 BALL IPL 100", sub: "#1 INDIAN", subAt: 10.76, emoji: "fire" },
  { from: 12.49, age: "15", main: "U19 WC FINAL: 175", sub: "INDIA CHAMPION", subAt: 15.88, emoji: "trophy" },
  { from: 17.17, age: "15", main: "SABSE CHHOTA INDIA PLAYER", sub: "ASIAN GAMES GOLD", subAt: 19.33, emoji: "flag-in" },
  { from: 20.93, age: "NOV", main: "204 (53) · 28 CHHAKKE", sub: "WORLD RECORD", subAt: 25.75, emoji: "rocket", hot: true },
];
const List: React.FC = () => {
  const f = useCurrentFrame();
  const cur = [...ROWS].reverse().findIndex((r) => f >= at(r.from));
  const curIdx = cur < 0 ? -1 : ROWS.length - 1 - cur;
  return (
    <>
      <Mystery top={318} size={170} />
      <div style={{ position: "absolute", top: 352, left: 640, right: 120, ...HEAD, fontSize: 40, lineHeight: 1.05, color: GOLD2 }}>15 SAAL<br />KA LADKA</div>
      <div style={{ position: "absolute", top: 352, left: 60, width: 280, ...HEAD, fontSize: 40, lineHeight: 1.05, color: WHITE, textAlign: "right" }}>KAUN<br />HAI YE?</div>
      {ROWS.map((r, i) => {
        const st = at(r.from);
        const k = interpolate(f, [st, st + 7], [0, 1], { ...clamp, easing: ease });
        if (f < st - 1) return null;
        const on = i === curIdx;
        const subOn = f >= at(r.subAt);
        const top = 520 + i * 150;
        const accent = r.hot ? RED : GOLD;
        return (
          <div key={i} data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, height: 132, boxSizing: "border-box", borderRadius: 24,
            display: "flex", alignItems: "center", gap: 18, padding: "0 20px",
            background: on ? (r.hot ? "rgba(255,59,78,0.22)" : "rgba(255,201,60,0.16)") : PANEL, border: `4px solid ${on ? accent : "rgba(255,201,60,0.35)"}`,
            boxShadow: on ? `0 0 30px ${accent}77` : "none", opacity: k * (on ? 1 : 0.82),
            transform: `translateX(${(1 - k) * -120}px) scale(${on ? pop(f, st) : 0.97})` }}>
            <div style={{ width: 112, height: 96, flex: "0 0 auto", borderRadius: 18, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ ...HEAD, fontSize: r.age.length > 2 ? 44 : 58, lineHeight: 1, color: DARK }}>{r.age}</div>
              <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 16, color: DARK, letterSpacing: 2 }}>{r.age.length > 2 ? "2026" : "SAAL"}</div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ ...HEAD, fontSize: r.main.length > 20 ? 46 : 56, lineHeight: 1.02, color: WHITE, whiteSpace: "nowrap" }}>{r.main}</div>
              <div data-fx="pop" style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, letterSpacing: 1, color: r.hot ? "#FFC2C8" : GOLD2,
                opacity: subOn ? 1 : 0, transform: `scale(${subOn ? pop(f, at(r.subAt)) : 1})`, transformOrigin: "0 50%" }}>{r.sub}</div>
            </div>
            <Emoji name={r.emoji} size={70} from={st + 3} still={!on} />
          </div>
        );
      })}
    </>
  );
};

/** Line 7: white flash, his photo, nickname, then the name. */
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const boss = at(27.85);
  const name = at(28.67);
  const flash = interpolate(f, [boss - 2, boss + 1, boss + 10], [0, 1, 0], clamp);
  const k = interpolate(f, [boss - 1, boss + 6], [0, 1], { ...clamp, easing: ease });
  const z = interpolate(f, [boss, S.reveal[1]], [1.12, 1.0], clamp);
  return (
    <>
      {f < boss - 1 ? <Mystery top={420} size={420} /> : null}
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 330, height: 700, borderRadius: 28, overflow: "hidden", border: `5px solid ${GOLD}`,
        boxShadow: `0 0 50px ${GOLD}66`, opacity: k }}>
        <Img data-fx="zoom" src={staticFile(ph("indiaA-raise.jpg"))} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "52% 28%", transform: `scale(${z})` }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 55%, rgba(2,8,18,0.8) 100%)" }} />
      </div>
      <Big from={at(27.04)} size={64} top={1060} color={WHITE} emoji="crown">BIHAR KA BOSS BABY</Big>
      <Big from={name} size={92} top={1170} color={GOLD}>VAIBHAV SOORYAVANSHI</Big>
      <AbsoluteFill style={{ background: WHITE, opacity: flash, pointerEvents: "none" }} />
    </>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const cell = (from: number, big: string, small: string, red?: boolean) => {
    const k = useK(from, 6);
    return (
      <div data-el="card" data-kind="content" style={{ width: 380, height: 210, borderRadius: 24, background: red ? "rgba(255,59,78,0.18)" : PANEL, border: `4px solid ${red ? RED : GOLD}`,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: k, transform: `scale(${pop(f, from)})` }}>
        <div style={{ ...HEAD, fontSize: 110, lineHeight: 1, color: red ? RED : WHITE }}>{big}</div>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: red ? "#FFC2C8" : GOLD2 }}>{small}</div>
      </div>
    );
  };
  const z = interpolate(f, [S.twist[0], S.twist[1]], [1.04, 1.14], clamp);
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 330, height: 470, borderRadius: 28, overflow: "hidden", border: `4px solid ${GOLD}` }}>
        <Img data-fx="zoom" src={staticFile(ph("india.jpg"))} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 30%", transform: `scale(${z})`, filter: "grayscale(0.85) contrast(1.1)" }} />
        <div style={{ position: "absolute", left: 18, bottom: 16, padding: "6px 16px", borderRadius: 12, background: PANEL, border: `2px solid ${GOLD}`,
          fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 24, color: GOLD2 }}>TEAM INDIA · T20I</div>
      </div>
      <Big from={S.twist[0]} size={80} top={830}>PAR INDIA KE LIYE?</Big>
      <div style={{ position: "absolute", top: 960, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 24 }}>
        {cell(at(31.26), "10", "T20I")}
        {cell(at(32.15), "0", "CENTURY", true)}
      </div>
    </>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const k = useK(S.end[0], 8);
  const opt = (from: number, tag: string, label: string, emoji: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 30px", borderRadius: 22, background: f >= from ? "rgba(255,201,60,0.16)" : "rgba(255,255,255,0.05)",
      border: `4px solid ${f >= from ? GOLD : "rgba(255,255,255,0.18)"}`, transform: `scale(${pop(f, from)})` }}>
      <Emoji name={tag} size={44} still />
      <span style={{ ...HEAD, fontSize: 62, color: WHITE, whiteSpace: "nowrap" }}>{label}</span>
      <Emoji name={emoji} size={52} />
    </div>
  );
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 330, boxSizing: "border-box", borderRadius: 26, padding: "26px", background: PANEL,
        border: `4px solid ${GOLD}`, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
          <Emoji name="flag-in" size={80} from={at(34.72)} still /><span style={{ ...HEAD, fontSize: 70, color: WHITE }}>vs</span><Emoji name="flag-lk" size={80} from={at(35.31)} still />
        </div>
        <div style={{ ...HEAD, fontSize: 96, color: GOLD, lineHeight: 1.05 }}>22 DEC · RAJKOT</div>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2, opacity: useK(at(36.06), 5) }}>PEHLA T20I · SHAAM 7 BAJE</div>
      </div>
      <Big from={at(37.1)} size={84} top={740} emoji="target">PEHLI CENTURY YAHAN?</Big>
      <div style={{ position: "absolute", top: 880, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 26, opacity: useK(at(37.6), 6) }}>
        {opt(at(39.35), "btn-a", "HAAN", "fire")}
        {opt(at(39.84), "btn-b", "NAHI", "cross")}
      </div>
      <div style={{ position: "absolute", top: 1060, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: useK(at(40.23), 6), transform: `scale(${pop(f, at(40.85))})` }}>
        <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px", borderRadius: 24, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`,
          boxShadow: f >= at(40.85) ? `0 0 ${36 + 18 * Math.sin(f / 4)}px ${GOLD}` : "none" }}>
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
const KEY = /^(15|12|13|14|ranji|ipl|35|century|tez|u19|world|cup|final|175|india|champion|chhota|asian|games|gold|53|204|28|chhakke|record|boss|baby|vaibhav|sooryavanshi|10|t20i|nahi|22|december|rajkot|sri|lanka|haan|follow|odds|decoded)/i;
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
    Photos: Onmanorama · Gulf News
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
    <SceneBlock name="list" from={S.list[0]} to={S.list[1]}><List /></SceneBlock>
    <SceneBlock name="reveal" from={S.reveal[0]} to={S.reveal[1]}><Reveal /></SceneBlock>
    <SceneBlock name="twist" from={S.twist[0]} to={S.twist[1]}><Twist /></SceneBlock>
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}><End /></SceneBlock>
    <Caption />
  </ReelFrame>
);
