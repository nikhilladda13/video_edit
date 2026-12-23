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
const img = (k: string) => staticFile(`players/alltime/${k}.jpg`);
const emoji = (k: string) => staticFile(`emoji/${k}.png`);

// ---------- the 11 battles (times = spoken words in captions.words.json) ----------
type B = { n: number; role: string; at: number; r: [string, string, string]; m: [string, string, string]; rv: number; mv: number; win: "R" | "M"; wat: number; bowl?: boolean };
const XI: B[] = [
  { n: 1, role: "OPENERS", at: 27.96, r: ["GAYLE", "rcb01", "153"], m: ["ROHIT", "mi01", "133"], rv: 31.49, mv: 33.36, win: "R", wat: 34.42 },
  { n: 2, role: "TOP ORDER", at: 36.3, r: ["VIRAT", "rcb02", "135"], m: ["SACHIN", "mi02", "120"], rv: 37.95, mv: 40.34, win: "R", wat: 41.27 },
  { n: 3, role: "ONE-DOWN", at: 42.92, r: ["PATIDAR", "rcb03", "164"], m: ["SURYA", "mi03", "152"], rv: 44.72, mv: 46.44, win: "R", wat: 47.28 },
  { n: 4, role: "MIDDLE ORDER", at: 48.22, r: ["AB DE VILLIERS", "rcb04", "159"], m: ["ISHAN", "mi04", "137"], rv: 51.37, mv: 53.39, win: "R", wat: 54.5 },
  { n: 5, role: "FINISHERS", at: 55.48, r: ["MAXWELL", "rcb05", "159"], m: ["POLLARD", "mi05", "148"], rv: 57.73, mv: 59.15, win: "R", wat: 60.11 },
  { n: 6, role: "FINISHERS", at: 61.02, r: ["KARTHIK", "rcb06", "163"], m: ["HARDIK", "mi06", "152"], rv: 62.73, mv: 64.53, win: "R", wat: 65.42 },
  { n: 7, role: "ALL-ROUNDERS", at: 66.36, r: ["SUNDAR", "rcb07", "7.18"], m: ["KRUNAL", "mi07", "7.37"], rv: 72.25, mv: 74.21, win: "R", wat: 74.8, bowl: true },
  { n: 8, role: "SPINNER VS PACER", at: 84.65, r: ["HARSHAL", "rcb08", "8.48"], m: ["BHAJJI", "mi08", "6.96"], rv: 87.64, mv: 85.77, win: "M", wat: 88.16, bowl: true },
  { n: 9, role: "PACERS", at: 91.03, r: ["SIRAJ", "rcb09", "8.60"], m: ["MALINGA", "mi09", "7.14"], rv: 93.8, mv: 92.3, win: "M", wat: 94.54, bowl: true },
  { n: 10, role: "PACERS", at: 95.74, r: ["HAZLEWOOD", "rcb10", "8.83"], m: ["BUMRAH", "mi10", "7.34"], rv: 99.1, mv: 96.94, win: "M", wat: 99.99, bowl: true },
  { n: 11, role: "AAKHRI TAKKAR", at: 103.1, r: ["CHAHAL", "rcb11", "7.58"], m: ["BOULT", "mi11", "8.64"], rv: 106.06, mv: 107.99, win: "R", wat: 110.55, bowl: true },
];
const T_RULE = 13.96, T_TWIST = 75.04, T_FINAL = 112.16, T_TROPHY = 115.3, T_LESSON = 120.0, T_CTA = 124.64, T_COMMENT = 127.17, T_FOLLOW = 129.81;
const roundEnd = (i: number) => (i === 6 ? T_TWIST : i === 10 ? T_FINAL : XI[i + 1].at);
const score = (sec: number) => {
  let r = 0, m = 0;
  for (const b of XI) if (sec >= b.wat) b.win === "R" ? r++ : m++;
  return [r, m];
};
// layout: everything centred on x = 540
const CX = 540, COL_L = 60, COL_W = 960, CARD_W = 420, CARD_H = 500, CARD_TOP = 600, GAP = 60;
const CARD_L = CX - GAP / 2 - CARD_W, CARD_R = CX + GAP / 2;

// ---------- background: diagonal RCB / MI split with a live lightning seam ----------
const Arena: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  // the seam leans toward MI during the twist, then back
  const lean = interpolate(sec, [83.0, 84.0, 102.3, 103.1], [0, 150, 150, 0], clamp);
  const x = CX + lean;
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
  if (sec < XI[0].at - 0.2 || sec >= T_FINAL) return null;
  const [r, m] = score(sec);
  const lastWin = [...XI].reverse().find((b) => sec >= b.wat);
  const hit = lastWin ? F(lastWin.wat) : -99;
  const seg = (n: number, col: string, dir: 1 | -1) => (
    <div style={{ display: "flex", flexDirection: dir === 1 ? "row" : "row-reverse", gap: 5 }}>
      {Array.from({ length: 11 }, (_, i) => <div key={i} style={{ width: 21, height: 28, borderRadius: 3, background: i < n ? col : "rgba(255,255,255,0.14)", boxShadow: i < n ? `0 0 10px ${col}` : "none", transform: `skewX(${dir * -14}deg)` }} />)}
    </div>
  );
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top: 250, left: CX - 450, width: 900, height: 116, borderRadius: 18, background: "rgba(8,8,12,0.84)", border: `3px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", transform: shake(f, hit, 10) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Img src={staticFile("logos/rcb.svg")} style={{ width: 62, height: 62 }} />
        <div>{seg(r, RCB, 1)}<div style={{ fontFamily: BODY, fontSize: 17, color: "#ffb3b5", marginTop: 4, letterSpacing: 2 }}>RCB XI</div></div>
      </div>
      <div style={{ fontFamily: HEAD, fontSize: 70, color: WHITE, letterSpacing: 2 }}>
        <span style={{ color: "#FF5A60" }}>{r}</span><span style={{ color: GOLD, margin: "0 8px" }}>-</span><span style={{ color: "#6FA3FF" }}>{m}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ textAlign: "right" }}>{seg(m, MI, -1)}<div style={{ fontFamily: BODY, fontSize: 17, color: "#a9c8ff", marginTop: 4, letterSpacing: 2 }}>MI XI</div></div>
        <Img src={staticFile("logos/mi.svg")} style={{ width: 62, height: 62 }} />
      </div>
    </div>
  );
};

// ---------- player card (photo, name, stat) ----------
const Card: React.FC<{ side: "R" | "M"; name: string; k: string; logo?: boolean; children?: React.ReactNode; glow?: boolean; lose?: boolean }> = ({ side, name, k, logo, children, glow, lose }) => {
  const R = side === "R";
  const col = R ? RCB : MI;
  return (
    <div data-el="card" data-kind="content" style={{ position: "relative", width: CARD_W, height: CARD_H, borderRadius: 24, overflow: "hidden", border: `6px solid ${glow ? GOLD : col}`, background: R ? RCB2 : MI2, boxShadow: glow ? `0 0 70px ${GOLD}` : `0 18px 40px rgba(0,0,0,0.5)`, filter: lose ? "grayscale(1) brightness(0.5)" : "none" }}>
      <Img src={img(k)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      {logo && <Img src={staticFile(R ? "logos/rcb.svg" : "logos/mi.svg")} style={{ position: "absolute", [R ? "left" : "right"]: 14, top: 14, width: 84, height: 84 }} />}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontFamily: HEAD, fontSize: name.length > 10 ? 40 : 54, color: WHITE, letterSpacing: 1, textShadow: "0 3px 10px #000" }}>{name}</div>
      {children}
    </div>
  );
};

const Fighter: React.FC<{ side: "R" | "M"; name: string; k: string; val: string; at: number; reveal: number; win: boolean; wat: number; bowl?: boolean }> = ({ side, name, k, val, at, reveal, win, wat, bowl }) => {
  const f = useCurrentFrame();
  const R = side === "R";
  const inX = interpolate(f, [at, at + 8], [R ? -560 : 560, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const decided = f >= wat;
  const lose = decided && !win;
  const glow = decided && win;
  const num = parseFloat(val);
  const shown = interpolate(f, [reveal, reveal + 12], [bowl ? num + 3 : 0, num], { ...clamp, easing: Easing.out(Easing.cubic) });
  const txt = f < reveal ? "?" : bowl ? shown.toFixed(2) : Math.round(shown).toString();
  const sc = glow ? interpolate(f, [wat, wat + 5, wat + 10], [1, 1.06, 1.03], clamp) : 1;
  return (
    <div style={{ position: "absolute", left: R ? CARD_L : CARD_R, top: CARD_TOP, width: CARD_W, transform: `translateX(${inX}px) scale(${sc})`, transformOrigin: "50% 60%" }}>
      <Card side={side} name={name} k={k} glow={glow} lose={lose} />
      <div data-el="headline" data-kind="content" style={{ marginTop: 14, textAlign: "center", fontFamily: HEAD, fontSize: 112, lineHeight: 1, color: glow ? GOLD : lose ? "rgba(255,255,255,0.45)" : WHITE, textShadow: glow ? `0 0 30px ${GOLD}` : "0 4px 14px #000", transform: `scale(${f >= reveal ? pop(f, reveal, 6) * 0.15 + 0.85 : 1})` }}>{txt}</div>
      {lose && (
        <div style={{ position: "absolute", left: 50, top: 170, width: 320, textAlign: "center", fontFamily: HEAD, fontSize: 124, color: "#FF2A2A", border: "8px solid #FF2A2A", borderRadius: 16, background: "rgba(0,0,0,0.35)", transform: `rotate(-14deg) scale(${interpolate(f, [wat, wat + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})`, opacity: ease(f, wat, wat + 3) }}>K.O.</div>
      )}
    </div>
  );
};

const VsBadge: React.FC<{ s: number; spin?: number }> = ({ s, spin = 0 }) => (
  <div style={{ position: "absolute", left: CX - 75, top: CARD_TOP + CARD_H / 2 - 75, width: 150, height: 150, borderRadius: 75, background: INK, border: `7px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontSize: 74, color: GOLD, transform: `scale(${s}) rotate(${spin}deg)`, boxShadow: `0 0 40px ${GOLD}`, zIndex: 5 }}>VS</div>
);

const Round: React.FC<{ b: B; i: number }> = ({ b, i }) => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec < b.at - 0.05 || sec >= roundEnd(i) - 0.05) return null;
  const at = F(b.at);
  const vs = pop(f, at + 4, 8);
  return (
    <div style={{ position: "absolute", inset: 0, transform: shake(f, F(b.wat), 12) }}>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 400, left: COL_L, width: COL_W, textAlign: "center", transform: `scale(${pop(f, at)})` }}>
        <div style={{ fontFamily: HEAD, fontSize: 96, lineHeight: 1, color: WHITE, textShadow: "0 5px 0 #000" }}>NUMBER <span style={{ color: GOLD }}>{b.n}</span> <span style={{ fontSize: 56, color: "rgba(255,255,255,0.85)" }}>· {b.role}</span></div>
        <div style={{ display: "inline-block", fontFamily: BODY, fontSize: 30, color: INK, background: b.bowl ? "#7FE0A8" : GOLD, borderRadius: 10, padding: "4px 18px", marginTop: 10, letterSpacing: 2 }}>{b.bowl ? "ECONOMY · KAM = BEHTAR" : "STRIKE RATE · ZYADA = BEHTAR"}</div>
      </div>
      <Fighter side="R" name={b.r[0]} k={b.r[1]} val={b.r[2]} at={at} reveal={F(b.rv)} win={b.win === "R"} wat={F(b.wat)} bowl={b.bowl} />
      <Fighter side="M" name={b.m[0]} k={b.m[1]} val={b.m[2]} at={at + 2} reveal={F(b.mv)} win={b.win === "M"} wat={F(b.wat)} bowl={b.bowl} />
      <VsBadge s={vs} spin={(1 - vs) * 90} />
      {f >= F(b.wat) && (
        <div style={{ position: "absolute", top: 1262, left: b.win === "R" ? CARD_L : CARD_R, width: CARD_W, textAlign: "center", fontFamily: HEAD, fontSize: 58, color: GOLD, transform: `scale(${pop(f, F(b.wat))})` }}>{b.win === "R" ? "RCB +1" : "MI +1"}</div>
      )}
      {/* round 7: economy switch explained */}
      {b.n === 7 && sec >= 68.0 && sec < 71.1 && (
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1240, left: CX - 330, width: 660, textAlign: "center", fontFamily: HEAD, fontSize: 52, color: INK, background: "#7FE0A8", borderRadius: 14, padding: "4px 0", transform: `scale(${pop(f, F(68.0))})` }}>AB SE ECONOMY: KAM = BEHTAR</div>
      )}
      {/* round 10: comeback */}
      {b.n === 10 && sec >= 101.08 && (
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1240, left: CX - 330, width: 660, textAlign: "center", fontFamily: HEAD, fontSize: 56, color: WHITE, background: MI, border: `4px solid ${WHITE}`, borderRadius: 14, padding: "2px 0", transform: `scale(${pop(f, F(101.08))}) rotate(-2deg)` }}>7-3 · MI WAPAS AA RAHI HAI</div>
      )}
    </div>
  );
};

// ---------- hook: trophies first, then the two XIs ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec >= T_RULE) return null;
  const out = ease(f, F(T_RULE) - 6, F(T_RULE));
  const B2 = 4.56;
  const tro = (n: number, at: number) => (
    <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 8 }}>
      {Array.from({ length: n }, (_, i) => <Img key={i} src={emoji("trophy")} style={{ width: 104, height: 104, transform: `scale(${pop(f, F(at) + i * 3)})` }} />)}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, opacity: 1 - out }}>
      {sec < B2 ? (
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 330, left: COL_L, width: COL_W, textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 22, transform: `scale(${interpolate(f, [0, 8], [1.3, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})` }}>
            <Img src={staticFile("logos/mi.svg")} style={{ width: 130, height: 130 }} />
            <div style={{ fontFamily: HEAD, fontSize: 116, color: WHITE, textShadow: "0 6px 0 #000" }}>5 TROPHY</div>
          </div>
          {tro(5, 1.0)}
          <div style={{ marginTop: 70, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, opacity: ease(f, F(2.0), F(2.0) + 5) }}>
            <Img src={staticFile("logos/rcb.svg")} style={{ width: 130, height: 130 }} />
            <div style={{ fontFamily: HEAD, fontSize: 116, color: WHITE, textShadow: "0 6px 0 #000" }}>SIRF <span style={{ color: "#FF5A60" }}>2</span></div>
          </div>
          {sec >= 3.4 && tro(2, 3.4)}
        </div>
      ) : (
        <>
          <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 300, left: COL_L, width: COL_W, textAlign: "center", transform: `scale(${pop(f, F(B2), 8)})` }}>
            <div style={{ fontFamily: HEAD, fontSize: 124, lineHeight: 0.95, color: WHITE, textShadow: "0 6px 0 #000" }}>ALL-TIME XI</div>
            <div style={{ fontFamily: HEAD, fontSize: 70, color: GOLD, marginTop: 4 }}><span style={{ color: "#FF5A60" }}>RCB</span> VS <span style={{ color: "#6FA3FF" }}>MI</span></div>
          </div>
          <div style={{ position: "absolute", left: CARD_L, top: CARD_TOP, transform: `translateX(${interpolate(f, [F(B2), F(B2) + 8], [-560, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)` }}><Card side="R" name="VIRAT" k="rcb02" logo /></div>
          <div style={{ position: "absolute", left: CARD_R, top: CARD_TOP, transform: `translateX(${interpolate(f, [F(B2), F(B2) + 8], [560, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)` }}><Card side="M" name="ROHIT" k="mi01" logo /></div>
          <VsBadge s={pop(f, F(B2) + 5, 8)} />
          {sec >= 7.89 && (
            <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1118, left: CX - 400, width: 800, textAlign: "center", fontFamily: HEAD, fontSize: 46, color: WHITE, background: MI, border: `4px solid ${WHITE}`, borderRadius: 14, padding: "4px 0", transform: `scale(${pop(f, F(7.89))}) rotate(-2deg)` }}>RESULT MI FANS KO PASAND NAHI AAYEGA</div>
          )}
          {sec >= 10.82 && (
            <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1255, left: CX - 330, width: 660, textAlign: "center", fontFamily: HEAD, fontSize: 64, color: INK, background: GOLD, borderRadius: 14, padding: "4px 0", transform: `scale(${pop(f, F(10.82))}) rotate(2deg)` }}>11 POSITION · 11 TAKKAR</div>
          )}
        </>
      )}
    </div>
  );
};

// ---------- the rule, said out loud and shown ----------
const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec < T_RULE || sec >= XI[0].at) return null;
  const row = (at: number, icon: string, a: string, b: string, col: string) => sec >= at && (
    <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 22, background: "rgba(8,8,12,0.86)", border: `4px solid ${col}`, borderRadius: 20, padding: "18px 26px", marginTop: 26, transform: `translateX(${interpolate(f, [F(at), F(at) + 7], [-80, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)`, opacity: ease(f, F(at), F(at) + 5) }}>
      <Img src={emoji(icon)} style={{ width: 84, height: 84 }} />
      <div style={{ textAlign: "left" }}>
        <div style={{ fontFamily: HEAD, fontSize: 56, lineHeight: 1.05, color: WHITE }}>{a}</div>
        <div style={{ fontFamily: BODY, fontSize: 28, color: col, marginTop: 4 }}>{b}</div>
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <AbsoluteFill style={{ background: "rgba(5,5,8,0.55)" }} />
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 300, left: COL_L, width: COL_W, textAlign: "center", fontFamily: HEAD, fontSize: 120, color: GOLD, textShadow: "0 6px 0 #000", transform: `scale(${pop(f, F(T_RULE), 8)})` }}>RULE SIMPLE HAI</div>
      <div style={{ position: "absolute", top: 470, left: CX - 430, width: 860 }}>
        {row(14.76, "swords", "HAR TEAM KI BEST XI", "UNKE ASLI ROLES MEIN", GOLD)}
        {row(17.76, "cricket", "BATSMAN = STRIKE RATE", "JITNA ZYADA, UTNA BEHTAR", "#FF8A8E")}
        {row(19.74, "target", "BOWLER = ECONOMY", "JITNI KAM, UTNI BEHTAR", "#7FE0A8")}
        {row(21.48, "check", "SIRF RCB / MI KE MATCH", "IPL 2008 SE 2026 TAK", "#8FB6FF")}
      </div>
    </div>
  );
};

// ---------- big moments (dark overlay = a pause the viewer feels) ----------
const Big: React.FC<{ from: number; to: number; children: React.ReactNode; shakeAt?: number }> = ({ from, to, children, shakeAt }) => {
  const f = useCurrentFrame();
  const sec = f / 30;
  if (sec < from || sec >= to) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: shakeAt !== undefined ? shake(f, F(shakeAt), 20, 14) : "none" }}>
      <AbsoluteFill style={{ background: "rgba(5,5,8,0.74)", opacity: ease(f, F(from), F(from) + 5) }} />
      {children}
    </div>
  );
};
const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const a = F(T_TWIST), b = F(77.86), c = F(80.49), d = F(83.08);
  return (
    <Big from={T_TWIST} to={XI[7].at} shakeAt={83.08}>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 420, left: COL_L, width: COL_W, textAlign: "center" }}>
        <div style={{ fontFamily: HEAD, fontSize: 270, lineHeight: 1, transform: `scale(${pop(f, a, 8)})` }}><span style={{ color: "#FF5A60" }}>7</span><span style={{ color: GOLD }}>-</span><span style={{ color: "#6FA3FF" }}>0</span></div>
        {f >= b && f < c && <div style={{ display: "inline-block", marginTop: 30, fontFamily: HEAD, fontSize: 62, color: WHITE, background: MI, border: `4px solid ${WHITE}`, borderRadius: 14, padding: "4px 26px", transform: `scale(${pop(f, b)}) rotate(-2deg)` }}>MI FANS, REEL BAND MAT KARNA</div>}
        {f >= c && <div style={{ fontFamily: HEAD, fontSize: 70, color: WHITE, marginTop: 24, transform: `scale(${pop(f, c)})` }}>AB AATE HAIN MI KE<br /><span style={{ color: GOLD }}>ASLI HATHIYAAR...</span></div>}
        {f >= d && (
          <div style={{ marginTop: 26, display: "inline-flex", alignItems: "center", gap: 14, background: MI, border: `5px solid ${WHITE}`, borderRadius: 16, padding: "6px 30px", transform: `scale(${pop(f, d)}) rotate(-3deg)` }}>
            <Img src={emoji("zap")} style={{ width: 80, height: 80 }} />
            <span style={{ fontFamily: HEAD, fontSize: 84, color: WHITE }}>BOWLERS</span>
          </div>
        )}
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
      {Array.from({ length: n }, (_, i) => <Img key={i} src={emoji("trophy")} style={{ width: 96, height: 96, transform: `scale(${pop(f, at + i * 4)})` }} />)}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <AbsoluteFill style={{ background: "rgba(5,5,8,0.62)" }} />
      {sec < T_TROPHY && (
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 430, left: COL_L, width: COL_W, textAlign: "center", transform: shake(f, F(T_FINAL), 18, 12) }}>
          <div style={{ fontFamily: HEAD, fontSize: 86, color: WHITE }}>FINAL SCORE</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28, transform: `scale(${pop(f, F(112.9), 8)})` }}>
            <Img src={staticFile("logos/rcb.svg")} style={{ width: 160, height: 160 }} />
            <div style={{ fontFamily: HEAD, fontSize: 230, lineHeight: 1 }}><span style={{ color: "#FF5A60" }}>8</span><span style={{ color: GOLD }}>-</span><span style={{ color: "#6FA3FF" }}>3</span></div>
            <Img src={staticFile("logos/mi.svg")} style={{ width: 160, height: 160 }} />
          </div>
          <div style={{ display: "inline-block", marginTop: 24, fontFamily: HEAD, fontSize: 76, color: INK, background: GOLD, borderRadius: 14, padding: "2px 34px", transform: `scale(${pop(f, F(113.4))})` }}>MATCH RCB KA</div>
        </div>
      )}
      {sec >= T_TROPHY && sec < T_LESSON && (
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 380, left: CX - 400, width: 800, textAlign: "center" }}>
          <div style={{ fontFamily: HEAD, fontSize: 110, color: GOLD, transform: `scale(${pop(f, F(T_TROPHY))})` }}>PAR RUKO. TROPHY?</div>
          {sec >= 116.95 && <div data-el="card" style={{ marginTop: 26, background: "rgba(11,92,214,0.92)", borderRadius: 20, padding: "16px 0", border: `4px solid ${WHITE}`, transform: `scale(${pop(f, F(116.95))})` }}>
            <div style={{ fontFamily: HEAD, fontSize: 70, color: WHITE }}>MI · 5</div>{trophies(5, F(117.0))}
          </div>}
          {sec >= 117.9 && <div data-el="card" style={{ marginTop: 22, background: "rgba(216,20,27,0.92)", borderRadius: 20, padding: "16px 0", border: `4px solid ${WHITE}`, transform: `scale(${pop(f, F(117.9))})` }}>
            <div style={{ fontFamily: HEAD, fontSize: 70, color: WHITE }}>RCB · 2</div>{trophies(2, F(118.0))}
          </div>}
        </div>
      )}
      {sec >= T_LESSON && (
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 470, left: COL_L, width: COL_W, textAlign: "center" }}>
          <div style={{ fontFamily: HEAD, fontSize: 100, lineHeight: 1.05, color: WHITE, transform: `scale(${pop(f, F(T_LESSON))})` }}>BATTING SE<br /><span style={{ color: "#FF5A60" }}>MATCH</span></div>
          {sec >= 122.3 && <div style={{ fontFamily: HEAD, fontSize: 100, lineHeight: 1.05, color: WHITE, marginTop: 40, transform: `scale(${pop(f, F(122.3))})` }}>BOWLING SE<br /><span style={{ color: GOLD }}>TROPHY</span></div>}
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
    <div style={{ position: "absolute", top, left: CX - 420, width: 840, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
      {Array.from({ length: 11 }, (_, i) => (
        <div key={i} style={{ width: 128, height: 128, borderRadius: 64, overflow: "hidden", border: `5px solid ${col}`, background: col, transform: `scale(${pop(f, a + i * 1.5)})` }}>
          <Img src={img(`${side}${String(i + 1).padStart(2, "0")}`)} style={{ width: 128, height: 154, objectFit: "cover", objectPosition: "50% 10%" }} />
        </div>
      ))}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <AbsoluteFill style={{ background: "rgba(5,5,8,0.55)" }} />
      {row("rcb", 240, RCB)}
      {row("mi", 1060, MI)}
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 560, left: COL_L, width: COL_W, textAlign: "center" }}>
        <div style={{ fontFamily: HEAD, fontSize: 88, lineHeight: 1.05, color: WHITE, transform: `scale(${pop(f, a)})` }}>TUMHARI XI MEIN<br /><span style={{ color: GOLD }}>KISE BADLOGE?</span></div>
        {sec >= T_COMMENT && (
          <div style={{ marginTop: 24, display: "inline-flex", alignItems: "center", gap: 12, background: WHITE, borderRadius: 16, padding: "6px 26px", transform: `scale(${pop(f, F(T_COMMENT))})` }}>
            <Img src={emoji("speech-balloon")} style={{ width: 64, height: 64 }} />
            <span style={{ fontFamily: HEAD, fontSize: 58, color: INK }}>COMMENT KARO</span>
          </div>
        )}
        {sec >= T_FOLLOW && <div style={{ marginTop: 20, fontFamily: HEAD, fontSize: 48, color: GOLD, transform: `scale(${pop(f, F(T_FOLLOW))})` }}>FOLLOW @odds._.decoded</div>}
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
    <div data-kind="caption" style={{ position: "absolute", top: 1370, left: COL_L, width: COL_W, display: "flex", justifyContent: "center", zIndex: 50 }}>
      <div style={{ padding: "8px 24px", background: "rgba(8,8,12,0.86)", borderRadius: 12, fontFamily: BODY, fontSize: 40, whiteSpace: "nowrap" }}>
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
    <div style={{ position: "absolute", top: 1470, left: COL_L, width: COL_W, textAlign: "center", fontFamily: BODY, fontSize: 16, color: "rgba(255,255,255,0.55)", letterSpacing: 1 }}>DATA: CRICSHEET (IPL 2008-2026, SIRF US TEAM KE MATCH) · PHOTOS: IPL, MI, RCB</div>
    <div style={{ position: "absolute", top: 1496, left: COL_L, width: COL_W, textAlign: "center", fontFamily: BODY, fontSize: 16, color: "rgba(255,255,255,0.55)" }}>@odds._.decoded</div>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/sport-verdict.wav" volume={0.11} total={END} />
    <Sfx at={0} name="impact" volume={0.55} />
    <Sfx at={F(1.0)} name="ding" volume={0.3} />
    <Sfx at={F(3.4)} name="ding" volume={0.3} />
    <Sfx at={F(4.56)} name="whoosh" volume={0.45} />
    <Sfx at={F(7.89)} name="pop" volume={0.35} />
    <Sfx at={F(10.82)} name="pop" volume={0.35} />
    <Sfx at={F(T_RULE)} name="whoosh" volume={0.4} />
    {[14.76, 17.76, 19.74, 21.48].map((t) => <Sfx key={`r${t}`} at={F(t)} name="click" volume={0.35} />)}
    {XI.map((b) => <Sfx key={`w${b.n}`} at={F(b.at)} name="whoosh" volume={0.45} />)}
    {XI.flatMap((b) => [b.rv, b.mv]).map((t) => <Sfx key={`t${t}`} at={F(t)} name="tick" volume={0.3} />)}
    {XI.map((b) => <Sfx key={`k${b.n}`} at={F(b.wat)} name="impact" volume={0.55} />)}
    <Sfx at={F(T_TWIST)} name="boom" volume={0.5} />
    <Sfx at={F(77.86)} name="heartbeat" volume={0.4} />
    <Sfx at={F(83.08)} name="glitch" volume={0.45} />
    <Sfx at={F(103.1)} name="heartbeat" volume={0.45} />
    <Sfx at={F(T_FINAL)} name="boom" volume={0.5} />
    <Sfx at={F(T_TROPHY)} name="rise" volume={0.35} />
    <Sfx at={F(T_LESSON)} name="whoosh" volume={0.4} />
    <Sfx at={F(T_CTA)} name="whoosh" volume={0.4} />
    <Sfx at={F(T_COMMENT)} name="pop" volume={0.4} />
    <Sfx at={F(T_FOLLOW)} name="ding" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: INK }} />
    <Arena />
    <Hook />
    <Rule />
    {XI.map((b, i) => <Round key={b.n} b={b} i={i} />)}
    <Twist />
    <Scoreboard />
    <Finale />
    <Cta />
    <Caption />
    <Credit />
    <Sounds />
  </ReelFrame>
);
