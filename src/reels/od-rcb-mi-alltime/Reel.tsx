// Reel "od-rcb-mi-alltime" (@odds._.decoded): All-time RCB XI vs MI XI, 11 position battles in a fighting-game VS look.
// Stats: Cricsheet IPL ball-by-ball 2008 to 31 May 2026, franchise-only (batter = strike rate, bowler = economy).
// Photos: IPL (iplt20.com), Mumbai Indians and RCB official sites; each player in his team's jersey.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import words from "../../../public/reels/od-rcb-mi-alltime/captions.words.json";

const HEAD = loadAnton().fontFamily;
const BODY = loadArchivo().fontFamily;
export const AUDIO = "reels/od-rcb-mi-alltime/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const LAST = W[W.length - 1].end;
export const durationInFrames = Math.round((LAST + 1.6) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const RCB = "#D8141B", RCB2 = "#1A0A0A", MI = "#0B5CD6", MI2 = "#04162F", GOLD = "#FFC83D", INK = "#08080C", WHITE = "#FFFFFF";
const pop = (f: number, at: number, d = 7) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const shake = (f: number, at: number, s = 16, n = 10) => { const k = f >= at && f < at + n ? (1 - (f - at) / n) * s : 0; return `translate(${k * Math.sin(f * 2.9)}px, ${k * Math.cos(f * 3.7)}px)`; };
const img = (k: string) => staticFile(`players/alltime/${k}.png`);
const emoji = (k: string) => staticFile(`emoji/${k}.png`);

// ---------- the 11 battles (times = spoken words in captions.words.json) ----------
type B = { n: number; at: number; r: [string, string, string]; m: [string, string, string]; rv: number; mv: number; win: "R" | "M"; wat: number; bowl?: boolean };
const XI: B[] = [
  { n: 1, at: 7.22, r: ["GAYLE", "rcb01", "153"], m: ["ROHIT", "mi01", "133"], rv: 8.06, mv: 9.02, win: "R", wat: 9.75 },
  { n: 2, at: 10.18, r: ["VIRAT", "rcb02", "135"], m: ["SACHIN", "mi02", "120"], rv: 10.98, mv: 12.12, win: "R", wat: 12.85 },
  { n: 3, at: 13.16, r: ["PATIDAR", "rcb03", "164"], m: ["SURYA", "mi03", "152"], rv: 13.72, mv: 14.92, win: "R", wat: 15.55 },
  { n: 4, at: 15.9, r: ["AB DE VILLIERS", "rcb04", "159"], m: ["ISHAN", "mi04", "137"], rv: 16.62, mv: 17.8, win: "R", wat: 18.5 },
  { n: 5, at: 19.0, r: ["MAXWELL", "rcb05", "159"], m: ["POLLARD", "mi05", "148"], rv: 20.0, mv: 20.82, win: "R", wat: 21.45 },
  { n: 6, at: 21.94, r: ["KARTHIK", "rcb06", "163"], m: ["HARDIK", "mi06", "152"], rv: 22.68, mv: 23.86, win: "R", wat: 24.3 },
  { n: 7, at: 24.42, r: ["SUNDAR", "rcb07", "7.18"], m: ["KRUNAL", "mi07", "7.37"], rv: 25.12, mv: 26.44, win: "R", wat: 27.45, bowl: true },
  { n: 8, at: 31.1, r: ["HARSHAL", "rcb08", "8.48"], m: ["BHAJJI", "mi08", "6.96"], rv: 33.02, mv: 31.84, win: "M", wat: 34.2, bowl: true },
  { n: 9, at: 34.6, r: ["SIRAJ", "rcb09", "8.60"], m: ["MALINGA", "mi09", "7.14"], rv: 36.56, mv: 35.1, win: "M", wat: 37.85, bowl: true },
  { n: 10, at: 38.24, r: ["HAZLEWOOD", "rcb10", "8.83"], m: ["BUMRAH", "mi10", "7.34"], rv: 40.48, mv: 38.68, win: "M", wat: 41.25, bowl: true },
  { n: 11, at: 43.4, r: ["CHAHAL", "rcb11", "7.58"], m: ["BOULT", "mi11", "8.64"], rv: 43.74, mv: 45.1, win: "R", wat: 46.25, bowl: true },
];
const roundEnd = (i: number) => (i === 6 ? 27.9 : i === 9 ? 41.8 : i === 10 ? 46.74 : XI[i + 1].at);
const T_TWIST = 27.9, T_FINAL = 46.74, T_TROPHY = 48.98, T_LESSON = 51.7, T_CTA = 54.0;
const score = (sec: number) => {
  let r = 0, m = 0;
  for (const b of XI) if (sec >= b.wat) b.win === "R" ? r++ : m++;
  return [r, m];
};

// ---------- background: diagonal RCB / MI split with a live lightning seam ----------
const Arena: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  // the seam leans toward MI during the twist, then back
  const lean = interpolate(sec, [29.6, 30.6, 41.0, 41.8], [0, 160, 160, 0], clamp);
  const x = 455 + lean;
  const jag = Array.from({ length: 13 }, (_, i) => `${x + (i % 2 ? 18 : -18) * Math.sin(f * 0.9 + i)}px ${i * 160}px`).join(",");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 0% 40%, ${RCB} 0%, ${RCB2} 70%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 100% 40%, ${MI} 0%, ${MI2} 70%)`, clipPath: `polygon(${x + 140}px 0, 1080px 0, 1080px 1920px, ${x - 140}px 1920px)` }} />
      {/* speed lines */}
      <AbsoluteFill style={{ opacity: 0.1, background: "repeating-linear-gradient(115deg, #fff 0 2px, transparent 2px 60px)", transform: `translateX(${(f * 6) % 60}px)` }} />
      {/* lightning seam */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polyline points={jag.replace(/px/g, "")} transform={`skewX(-4.2)`} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.85} style={{ filter: `drop-shadow(0 0 14px ${GOLD})` }} />
      </svg>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.7) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- health-bar scoreboard ----------
const Scoreboard: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec < XI[0].at - 0.2 || sec >= T_TROPHY) return null;
  const [r, m] = score(sec);
  const lastWin = [...XI].reverse().find((b) => sec >= b.wat);
  const hit = lastWin ? F(lastWin.wat) : -99;
  const seg = (n: number, col: string, dir: 1 | -1) => (
    <div style={{ display: "flex", flexDirection: dir === 1 ? "row" : "row-reverse", gap: 4 }}>
      {Array.from({ length: 11 }, (_, i) => <div key={i} style={{ width: 22, height: 26, borderRadius: 3, background: i < n ? col : "rgba(255,255,255,0.14)", boxShadow: i < n ? `0 0 10px ${col}` : "none", transform: `skewX(${dir * -14}deg)` }} />)}
    </div>
  );
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top: 248, left: 60, width: 790, height: 110, borderRadius: 18, background: "rgba(8,8,12,0.82)", border: `3px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px", transform: shake(f, hit, 10) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Img src={staticFile("logos/rcb.svg")} style={{ width: 58, height: 58 }} />
        <div>{seg(r, RCB, 1)}<div style={{ fontFamily: BODY, fontSize: 16, color: "#ffb3b5", marginTop: 4, letterSpacing: 2 }}>RCB XI</div></div>
      </div>
      <div style={{ fontFamily: HEAD, fontSize: 64, color: WHITE, letterSpacing: 2 }}>
        <span style={{ color: "#FF5A60" }}>{r}</span><span style={{ color: GOLD, margin: "0 8px" }}>-</span><span style={{ color: "#6FA3FF" }}>{m}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ textAlign: "right" }}>{seg(m, MI, -1)}<div style={{ fontFamily: BODY, fontSize: 16, color: "#a9c8ff", marginTop: 4, letterSpacing: 2 }}>MI XI</div></div>
        <Img src={staticFile("logos/mi.svg")} style={{ width: 58, height: 58 }} />
      </div>
    </div>
  );
};

// ---------- fighter card ----------
const Fighter: React.FC<{ side: "R" | "M"; name: string; k: string; val: string; at: number; reveal: number; win: boolean; wat: number; bowl?: boolean }> = ({ side, name, k, val, at, reveal, win, wat, bowl }) => {
  const f = useCurrentFrame();
  const R = side === "R";
  const col = R ? RCB : MI;
  const inX = interpolate(f, [at, at + 8], [R ? -520 : 520, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const decided = f >= wat;
  const lose = decided && !win;
  const glow = decided && win;
  const num = parseFloat(val);
  const shown = interpolate(f, [reveal, reveal + 12], [bowl ? num + 3 : 0, num], { ...clamp, easing: Easing.out(Easing.cubic) });
  const txt = f < reveal ? "?" : bowl ? shown.toFixed(2) : Math.round(shown).toString();
  const left = R ? 60 : 470;
  const sc = glow ? interpolate(f, [wat, wat + 5, wat + 10], [1, 1.06, 1.03], clamp) : 1;
  return (
    <div style={{ position: "absolute", left, top: 560, width: 380, transform: `translateX(${inX}px) scale(${sc})`, transformOrigin: "50% 60%" }}>
      <div data-el="card" data-kind="content" style={{ position: "relative", width: 380, height: 450, borderRadius: 22, overflow: "hidden", border: `5px solid ${glow ? GOLD : col}`, background: `linear-gradient(180deg, ${col} 0%, ${R ? RCB2 : MI2} 100%)`, boxShadow: glow ? `0 0 70px ${GOLD}` : `0 18px 40px rgba(0,0,0,0.5)`, filter: lose ? "grayscale(1) brightness(0.55)" : "none" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.18, background: "repeating-linear-gradient(135deg, #fff 0 3px, transparent 3px 22px)" }} />
        <Img src={img(k)} style={{ position: "absolute", left: 0, bottom: 0, width: 380, height: 437, objectFit: "cover", objectPosition: "50% 0%" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: `linear-gradient(180deg, rgba(0,0,0,0) 0%, ${R ? RCB2 : MI2} 100%)` }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center", fontFamily: HEAD, fontSize: name.length > 10 ? 36 : 48, color: WHITE, letterSpacing: 1, textShadow: "0 3px 10px #000" }}>{name}</div>
      </div>
      {/* stat */}
      <div data-el="headline" data-kind="content" style={{ marginTop: 14, textAlign: "center", fontFamily: HEAD, fontSize: 104, lineHeight: 1, color: glow ? GOLD : lose ? "rgba(255,255,255,0.45)" : WHITE, textShadow: glow ? `0 0 30px ${GOLD}` : "0 4px 14px #000", transform: `scale(${f >= reveal ? pop(f, reveal, 6) * 0.15 + 0.85 : 1})` }}>{txt}</div>
      {/* K.O. stamp on the loser */}
      {lose && (
        <div style={{ position: "absolute", left: 40, top: 150, width: 300, textAlign: "center", fontFamily: HEAD, fontSize: 120, color: "#FF2A2A", border: "8px solid #FF2A2A", borderRadius: 16, background: "rgba(0,0,0,0.35)", transform: `rotate(-14deg) scale(${interpolate(f, [wat, wat + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})`, opacity: ease(f, wat, wat + 3) }}>K.O.</div>
      )}
    </div>
  );
};

const Round: React.FC<{ b: B; i: number }> = ({ b, i }) => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec < b.at - 0.05 || sec >= roundEnd(i)) return null;
  const at = F(b.at);
  const vs = pop(f, at + 4, 8);
  return (
    <div style={{ position: "absolute", inset: 0, transform: shake(f, F(b.wat), 12) }}>
      {/* position title */}
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 392, left: 60, width: 790, textAlign: "center", transform: `scale(${pop(f, at)})` }}>
        <div style={{ fontFamily: HEAD, fontSize: 92, lineHeight: 1, color: WHITE, textShadow: "0 5px 0 #000" }}>NUMBER <span style={{ color: GOLD }}>{b.n}</span></div>
        <div style={{ fontFamily: BODY, fontSize: 26, color: "rgba(255,255,255,0.85)", marginTop: 6, letterSpacing: 3 }}>{b.bowl ? "ECONOMY · KAM = BEHTAR" : "STRIKE RATE · ZYADA = BEHTAR"}</div>
      </div>
      <Fighter side="R" name={b.r[0]} k={b.r[1]} val={b.r[2]} at={at} reveal={F(b.rv)} win={b.win === "R"} wat={F(b.wat)} bowl={b.bowl} />
      <Fighter side="M" name={b.m[0]} k={b.m[1]} val={b.m[2]} at={at + 2} reveal={F(b.mv)} win={b.win === "M"} wat={F(b.wat)} bowl={b.bowl} />
      {/* VS badge */}
      <div style={{ position: "absolute", left: 385, top: 715, width: 140, height: 140, borderRadius: 70, background: INK, border: `6px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontSize: 70, color: GOLD, transform: `scale(${vs}) rotate(${(1 - vs) * 90}deg)`, boxShadow: `0 0 40px ${GOLD}`, zIndex: 5 }}>VS</div>
      {/* +1 for the winner */}
      {f >= F(b.wat) && (
        <div style={{ position: "absolute", top: 1268, left: b.win === "R" ? 60 : 470, width: 380, textAlign: "center", fontFamily: HEAD, fontSize: 54, color: GOLD, transform: `scale(${pop(f, F(b.wat))})` }}>{b.win === "R" ? "RCB +1" : "MI +1"}</div>
      )}
    </div>
  );
};

// ---------- hook ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec >= XI[0].at) return null;
  const out = ease(f, F(XI[0].at) - 6, F(XI[0].at));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: 1 - out }}>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 260, left: 60, width: 790, textAlign: "center", transform: `scale(${interpolate(f, [0, 8], [1.25, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})` }}>
        <div style={{ fontFamily: HEAD, fontSize: 118, lineHeight: 0.95, color: WHITE, textShadow: "0 6px 0 #000" }}>ALL-TIME XI</div>
        <div style={{ fontFamily: HEAD, fontSize: 66, color: GOLD, marginTop: 4 }}>
          <span style={{ color: "#FF5A60" }}>RCB</span> VS <span style={{ color: "#6FA3FF" }}>MI</span>
        </div>
      </div>
      {/* the two captains-of-the-hook */}
      <div style={{ position: "absolute", left: 60, top: 560, transform: `translateX(${interpolate(f, [0, 8], [-70, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)` }}>
        <div data-el="card" data-kind="content" style={{ position: "relative", width: 380, height: 450, borderRadius: 22, overflow: "hidden", border: `5px solid ${RCB}`, background: `linear-gradient(180deg, ${RCB}, ${RCB2})` }}>
          <Img src={img("rcb02")} style={{ position: "absolute", left: 0, bottom: 0, width: 380, height: 437, objectFit: "cover", objectPosition: "50% 0%" }} />
          <Img src={staticFile("logos/rcb.svg")} style={{ position: "absolute", left: 12, top: 12, width: 90, height: 90 }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 470, top: 560, transform: `translateX(${interpolate(f, [0, 8], [70, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)` }}>
        <div data-el="card" data-kind="content" style={{ position: "relative", width: 380, height: 450, borderRadius: 22, overflow: "hidden", border: `5px solid ${MI}`, background: `linear-gradient(180deg, ${MI}, ${MI2})` }}>
          <Img src={img("mi01")} style={{ position: "absolute", left: 0, bottom: 0, width: 380, height: 437, objectFit: "cover", objectPosition: "50% 0%" }} />
          <Img src={staticFile("logos/mi.svg")} style={{ position: "absolute", right: 12, top: 12, width: 90, height: 90 }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 385, top: 715, width: 140, height: 140, borderRadius: 70, background: INK, border: `6px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontSize: 70, color: GOLD, transform: `scale(${interpolate(f, [0, 8], [1.6, 1], { ...clamp, easing: Easing.out(Easing.back(2)) })})`, boxShadow: `0 0 40px ${GOLD}` }}>VS</div>
      {/* 11 positions, 11 battles */}
      {sec >= 2.9 && (
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1036, left: 110, width: 690, textAlign: "center", fontFamily: HEAD, fontSize: 60, color: INK, background: GOLD, borderRadius: 14, padding: "4px 0", transform: `scale(${pop(f, F(2.9))}) rotate(-2deg)` }}>11 POSITION · 11 TAKKAR</div>
      )}
      {sec >= 3.6 && (
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1140, left: 90, width: 730, textAlign: "center", fontFamily: BODY, fontSize: 25, color: WHITE, background: "rgba(8,8,12,0.85)", borderRadius: 12, padding: "10px 14px", lineHeight: 1.45, opacity: ease(f, F(3.6), F(3.6) + 6) }}>
          BATSMAN: STRIKE RATE · BOWLER: ECONOMY<br /><span style={{ color: GOLD }}>SIRF APNI TEAM KE LIYE (IPL 2008-2026)</span>
        </div>
      )}
      {sec >= 5.2 && (
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1262, left: 250, width: 410, textAlign: "center", fontFamily: HEAD, fontSize: 44, color: WHITE, background: MI, border: `4px solid ${WHITE}`, borderRadius: 12, transform: `scale(${pop(f, F(5.2))}) rotate(3deg)` }}>MI FANS, DIL THAAMO</div>
      )}
    </div>
  );
};

// ---------- twist: 7-0 ... bowling aayi ----------
const Big: React.FC<{ from: number; to: number; children: React.ReactNode; shakeAt?: number }> = ({ from, to, children, shakeAt }) => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec < from || sec >= to) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: shakeAt !== undefined ? shake(f, F(shakeAt), 20, 14) : "none" }}>
      <AbsoluteFill style={{ background: "rgba(5,5,8,0.72)", opacity: ease(f, F(from), F(from) + 5) }} />
      {children}
    </div>
  );
};
const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const a = F(T_TWIST), b = F(29.0), c = F(29.9);
  return (
    <Big from={T_TWIST} to={XI[7].at} shakeAt={29.9}>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 470, left: 60, width: 790, textAlign: "center" }}>
        <div style={{ fontFamily: HEAD, fontSize: 250, lineHeight: 1, transform: `scale(${pop(f, a, 8)})` }}><span style={{ color: "#FF5A60" }}>7</span><span style={{ color: GOLD }}>-</span><span style={{ color: "#6FA3FF" }}>0</span></div>
        {f >= b && <div style={{ fontFamily: HEAD, fontSize: 76, color: WHITE, marginTop: 10, transform: `scale(${pop(f, b)})` }}>AB BOWLING AAYI...</div>}
        {f >= c && (
          <div style={{ marginTop: 26, display: "inline-flex", alignItems: "center", gap: 14, background: MI, border: `5px solid ${WHITE}`, borderRadius: 16, padding: "6px 26px", transform: `scale(${pop(f, c)}) rotate(-3deg)` }}>
            <Img src={emoji("zap")} style={{ width: 70, height: 70 }} />
            <span style={{ fontFamily: HEAD, fontSize: 68, color: WHITE }}>GAME PALAT GAYA</span>
          </div>
        )}
      </div>
    </Big>
  );
};
// "7-3, aakhri takkar"
const LastFight: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Big from={41.8} to={XI[10].at} shakeAt={41.8}>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 520, left: 60, width: 790, textAlign: "center" }}>
        <div style={{ fontFamily: HEAD, fontSize: 210, lineHeight: 1, transform: `scale(${pop(f, F(41.8), 8)})` }}><span style={{ color: "#FF5A60" }}>7</span><span style={{ color: GOLD }}>-</span><span style={{ color: "#6FA3FF" }}>3</span></div>
        <div style={{ fontFamily: HEAD, fontSize: 84, color: GOLD, marginTop: 10, transform: `scale(${pop(f, F(42.5))})` }}>AAKHRI TAKKAR</div>
      </div>
    </Big>
  );
};
// final + trophy + lesson
const Finale: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec < T_FINAL || sec >= T_CTA) return null;
  const trophies = (n: number, at: number) => (
    <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
      {Array.from({ length: n }, (_, i) => <Img key={i} src={emoji("trophy")} style={{ width: 92, height: 92, transform: `scale(${pop(f, at + i * 4)})` }} />)}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <AbsoluteFill style={{ background: "rgba(5,5,8,0.6)" }} />
      {sec < T_TROPHY && (
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 430, left: 60, width: 790, textAlign: "center", transform: shake(f, F(T_FINAL), 18, 12) }}>
          <div style={{ fontFamily: HEAD, fontSize: 80, color: WHITE }}>FINAL SCORE</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, transform: `scale(${pop(f, F(T_FINAL), 8)})` }}>
            <Img src={staticFile("logos/rcb.svg")} style={{ width: 150, height: 150 }} />
            <div style={{ fontFamily: HEAD, fontSize: 210, lineHeight: 1 }}><span style={{ color: "#FF5A60" }}>8</span><span style={{ color: GOLD }}>-</span><span style={{ color: "#6FA3FF" }}>3</span></div>
            <Img src={staticFile("logos/mi.svg")} style={{ width: 150, height: 150 }} />
          </div>
          <div style={{ display: "inline-block", marginTop: 20, fontFamily: HEAD, fontSize: 70, color: INK, background: GOLD, borderRadius: 14, padding: "2px 30px", transform: `scale(${pop(f, F(47.4))})` }}>RCB JEETI</div>
        </div>
      )}
      {sec >= T_TROPHY && sec < T_LESSON && (
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 400, left: 60, width: 790, textAlign: "center" }}>
          <div style={{ fontFamily: HEAD, fontSize: 104, color: GOLD, transform: `scale(${pop(f, F(T_TROPHY))})` }}>PAR TROPHY?</div>
          <div data-el="card" style={{ marginTop: 26, background: "rgba(11,92,214,0.9)", borderRadius: 20, padding: "16px 0", border: `4px solid ${WHITE}`, opacity: ease(f, F(50.1), F(50.1) + 4) }}>
            <div style={{ fontFamily: HEAD, fontSize: 64, color: WHITE }}>MI · 5</div>{trophies(5, F(50.2))}
          </div>
          <div data-el="card" style={{ marginTop: 20, background: "rgba(216,20,27,0.9)", borderRadius: 20, padding: "16px 0", border: `4px solid ${WHITE}`, opacity: ease(f, F(51.1), F(51.1) + 4) }}>
            <div style={{ fontFamily: HEAD, fontSize: 64, color: WHITE }}>RCB · 2</div>{trophies(2, F(51.2))}
          </div>
        </div>
      )}
      {sec >= T_LESSON && (
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 480, left: 60, width: 790, textAlign: "center" }}>
          <div style={{ fontFamily: HEAD, fontSize: 88, lineHeight: 1.05, color: WHITE, transform: `scale(${pop(f, F(T_LESSON))})` }}>BATTING<br /><span style={{ color: "#FF5A60" }}>= MATCH</span></div>
          <div style={{ fontFamily: HEAD, fontSize: 88, lineHeight: 1.05, color: WHITE, marginTop: 30, transform: `scale(${pop(f, F(53.3))})` }}>BOWLING<br /><span style={{ color: GOLD }}>= TROPHY</span></div>
        </div>
      )}
    </div>
  );
};

// ---------- CTA: both XIs + comment ask ----------
const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec < T_CTA) return null;
  const a = F(T_CTA);
  const row = (side: "rcb" | "mi", top: number, col: string) => (
    <div style={{ position: "absolute", top, left: 60, width: 790, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
      {Array.from({ length: 11 }, (_, i) => (
        <div key={i} style={{ width: 104, height: 104, borderRadius: 52, overflow: "hidden", border: `4px solid ${col}`, background: col, transform: `scale(${pop(f, a + i * 1.5)})` }}>
          <Img src={img(`${side}${String(i + 1).padStart(2, "0")}`)} style={{ width: 104, height: 120, objectFit: "cover", objectPosition: "50% 0%" }} />
        </div>
      ))}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <AbsoluteFill style={{ background: "rgba(5,5,8,0.55)" }} />
      {row("rcb", 250, RCB)}
      {row("mi", 1000, MI)}
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 560, left: 60, width: 790, textAlign: "center" }}>
        <div style={{ fontFamily: HEAD, fontSize: 82, lineHeight: 1.05, color: WHITE, transform: `scale(${pop(f, a)})` }}>TUMHARI XI MEIN<br /><span style={{ color: GOLD }}>KISE BADLOGE?</span></div>
        {sec >= 55.74 && (
          <div style={{ marginTop: 22, display: "inline-flex", alignItems: "center", gap: 12, background: WHITE, borderRadius: 16, padding: "6px 24px", transform: `scale(${pop(f, F(55.74))})` }}>
            <Img src={emoji("speech-balloon")} style={{ width: 62, height: 62 }} />
            <span style={{ fontFamily: HEAD, fontSize: 54, color: INK }}>COMMENT KARO</span>
          </div>
        )}
        {sec >= 56.82 && <div style={{ marginTop: 18, fontFamily: HEAD, fontSize: 44, color: GOLD, transform: `scale(${pop(f, F(56.82))})` }}>FOLLOW @odds._.decoded</div>}
      </div>
    </div>
  );
};

const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  const groups: { a: number; b: number }[] = [];
  let i = 0;
  while (i < W.length) { let j = i; while (j < W.length - 1 && j - i < 3 && !/[.?!,]$/.test(W[j].word)) j++; groups.push({ a: i, b: j }); i = j + 1; }
  const g = groups.find((x, n) => sec >= W[x.a].start - 0.05 && (n === groups.length - 1 || sec < W[groups[n + 1].a].start - 0.05));
  if (!g || sec > LAST + 0.6 || sec >= T_CTA) return null;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1360, left: 60, width: 790, display: "flex", justifyContent: "center", zIndex: 50 }}>
      <div style={{ padding: "8px 22px", background: "rgba(8,8,12,0.86)", borderRadius: 12, fontFamily: BODY, fontSize: 38, whiteSpace: "nowrap" }}>
        {W.slice(g.a, g.b + 1).map((w, n) => {
          const c = w.word.replace(/\.\.\.$/, "").replace(/[,!?]+$/, "").replace(/\.$/, "");
          const on = sec >= w.start - 0.03;
          const col = /^rcb$/i.test(c) ? "#FF6B70" : /^mi$/i.test(c) ? "#7FA8FF" : /^\d|trophy|takkar/i.test(c) ? GOLD : WHITE;
          return <span key={n} style={{ color: on ? col : "rgba(255,255,255,0.35)", marginRight: 12 }}>{c.toUpperCase()}</span>;
        })}
      </div>
    </div>
  );
};
const Credit: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 1466, left: 60, width: 790, textAlign: "center", fontFamily: BODY, fontSize: 15, color: "rgba(255,255,255,0.55)", letterSpacing: 1 }}>DATA: CRICSHEET (IPL 2008-2026, SIRF US TEAM KE MATCH) · PHOTOS: IPL, MI, RCB</div>
    <div style={{ position: "absolute", top: 1490, left: 60, width: 790, textAlign: "center", fontFamily: BODY, fontSize: 15, color: "rgba(255,255,255,0.55)" }}>@odds._.decoded</div>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/sport-verdict.wav" volume={0.12} total={END} />
    <Sfx at={0} name="impact" volume={0.55} />
    <Sfx at={8} name="whoosh" volume={0.4} />
    <Sfx at={F(2.9)} name="pop" volume={0.35} />
    <Sfx at={F(5.2)} name="pop" volume={0.35} />
    {XI.map((b) => <Sfx key={`w${b.n}`} at={F(b.at)} name="whoosh" volume={0.45} />)}
    {XI.flatMap((b) => [b.rv, b.mv]).map((t) => <Sfx key={`t${t}`} at={F(t)} name="tick" volume={0.3} />)}
    {XI.map((b) => <Sfx key={`k${b.n}`} at={F(b.wat)} name="impact" volume={0.55} />)}
    <Sfx at={F(T_TWIST)} name="boom" volume={0.5} />
    <Sfx at={F(29.9)} name="glitch" volume={0.4} />
    <Sfx at={F(41.8)} name="heartbeat" volume={0.45} />
    <Sfx at={F(T_FINAL)} name="boom" volume={0.5} />
    <Sfx at={F(T_TROPHY)} name="rise" volume={0.35} />
    <Sfx at={F(T_LESSON)} name="whoosh" volume={0.4} />
    <Sfx at={F(T_CTA)} name="whoosh" volume={0.4} />
    <Sfx at={F(55.74)} name="pop" volume={0.4} />
    <Sfx at={F(56.82)} name="ding" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: INK }} />
    <Arena />
    <Hook />
    {XI.map((b, i) => <Round key={b.n} b={b} i={i} />)}
    <Twist />
    <LastFight />
    <Scoreboard />
    <Finale />
    <Cta />
    <Caption />
    <Credit />
    <Sounds />
  </ReelFrame>
);
