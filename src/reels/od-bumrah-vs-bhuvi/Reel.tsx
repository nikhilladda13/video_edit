// Reel "od-bumrah-vs-bhuvi" v3 (@odds._.decoded): Bumrah vs Bhuvi, 5 rounds, in a 60s POP-ART poster style
// (Lemo-Opuscar "pop-art" grammar: paper, Ben-Day dots, flat red/yellow/blue plates, black key, stamped prints, card flips).
// Numbers: Cricsheet IPL ball-by-ball 2008-2026 (projects/od-bumrah-vs-bhuvi/stats.txt). Purple Cap 2016 + 2017 (SRH): Wikipedia, List of IPL awards.
// Photos: official MI / RCB albums and squad cut-outs, solo shots only, paired by pose; shown clear (no filter), only the frame is pop-art.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadScript } from "@remotion/google-fonts/GreatVibes";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { timing } from "../../timing";
import words from "../../../public/reels/od-bumrah-vs-bhuvi/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/od-bumrah-vs-bhuvi/vo.wav";
export const durationInFrames = Math.round((57.82 + 1.2) * 30);
const s = (x: number) => Math.round(x * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const HEAD = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const SCRIPT = loadScript("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const BODY = loadArchivo("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const RED = "#E4232B";
const YEL = "#FFD21F";
const BLUE = "#1E62B0";
const KEY = "#141414";
const PAPER = "#F8F2E2";

// stamped print: 1.12 -> 1 with the plate sliding into register
const stamp = (f: number, at: number) => {
  if (f < at) return { on: false, sc: 1, off: 0 };
  const p = interpolate(f, [at, at + 6], [0, 1], clamp);
  return { on: true, sc: interpolate(p, [0, 0.6, 1], [1.12, 0.97, 1]), off: interpolate(p, [0, 1], [14, 5]) };
};
const dots = (col: string, size = 22, r = 5) => ({
  backgroundImage: `radial-gradient(${col} ${r}px, transparent ${r + 0.6}px)`,
  backgroundSize: `${size}px ${size}px`,
});

// ---------- data ----------
type Stat = { label: string; value: string; at: number; win?: boolean };
type Rd = {
  key: string; n: string; title: string; sub: string; from: number; to: number;
  bum: string; bhu: string; left: Stat[]; right: Stat[]; result: number; winner: "B" | "H"; dark?: number;
};
const R: Rd[] = [
  { key: "r1", n: "ROUND 1", title: "NAYI BALL", sub: "POWERPLAY · OVERS 1-6", from: s(6.61), to: s(15.38), bum: "bum5", bhu: "bhu4",
    left: [{ label: "PP WICKETS", value: "40", at: s(12.81) }],
    right: [{ label: "PP WICKETS", value: "97", at: s(9.26), win: true }, { label: "IPL HISTORY", value: "#1", at: s(10.5), win: true }],
    result: s(14.42), winner: "H" },
  { key: "r2", n: "ROUND 2", title: "STRIKE RATE", sub: "BALLS PER WICKET", from: s(15.38), to: s(20.8), bum: "bum6", bhu: "bhu2",
    left: [{ label: "BALLS / WICKET", value: "19", at: s(17.21), win: true }],
    right: [{ label: "BALLS / WICKET", value: "20", at: s(18.75) }],
    result: s(19.84), winner: "B" },
  { key: "r3", n: "ROUND 3", title: "DOT BALL", sub: "PRESSURE CONTROL", from: s(20.8), to: s(27.87), bum: "bum3", bhu: "bhu6",
    left: [{ label: "DOT BALLS", value: "42.2%", at: s(22.6) }, { label: "MAIDENS", value: "8", at: s(24.32) }],
    right: [{ label: "DOT BALLS", value: "43.6%", at: s(22.31), win: true }, { label: "MAIDENS", value: "14", at: s(24.32), win: true }],
    result: s(26.57), winner: "H" },
  { key: "r4", n: "ROUND 4", title: "AAKHRI 5 OVER", sub: "DEATH OVERS · 16-20", from: s(27.87), to: s(35.88), bum: "bum7", bhu: "bhu7", dark: s(27.87),
    left: [{ label: "DEATH ECONOMY", value: "8.2", at: s(33.79), win: true }],
    right: [{ label: "DEATH ECONOMY", value: "9.3", at: s(30.8) }],
    result: s(34.87), winner: "B" },
  { key: "r5", n: "DECIDER", title: "POORA CAREER", sub: "IPL 2008-2026", from: s(35.88), to: s(44.15), bum: "bum1c", bhu: "bhu1",
    left: [{ label: "ECONOMY", value: "7.34", at: s(37.15), win: true }, { label: "BEST SPELL", value: "5/10", at: s(41.86), win: true }],
    right: [{ label: "ECONOMY", value: "7.71", at: s(38.69) }, { label: "BEST SPELL", value: "5/19", at: s(40.87) }],
    result: s(43.25), winner: "B" },
];
const score = (f: number) => {
  let b = 0, h = 0;
  R.forEach((r) => { if (f >= r.result) { if (r.winner === "B") b++; else h++; } });
  return { b, h };
};
const PUNCH = [s(0.49), s(3.15), s(5.42), ...R.map((r) => r.result), s(45.55), s(51.43)];

// ---------- pieces ----------
const Paper: React.FC = () => {
  const f = useCurrentFrame();
  const r4 = R[3];
  // round 4 tension: red + blue dots grow over the sheet, then clear at the 2-2
  const dark = f >= r4.from && f < r4.result + 10
    ? interpolate(f, [r4.from, r4.from + 40, r4.result, r4.result + 10], [0, 1, 1, 0], clamp) : 0;
  const last = [...R].reverse().find((r) => f >= r.result && f < r.to + 2);
  const flash = last ? interpolate(f, [last.result, last.result + 3, last.result + 12], [0, 0.9, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <AbsoluteFill style={{ ...dots("rgba(20,20,20,0.07)", 18, 2.2) }} />
      <AbsoluteFill style={{ ...dots(RED, 16, 3 + dark * 4), opacity: dark * 0.85 }} />
      <AbsoluteFill style={{ ...dots(BLUE, 16, 3 + dark * 4), backgroundPosition: "8px 8px", opacity: dark * 0.85 }} />
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

/** Headline: Anton, colour fill, black key outline, offset shadow in another plate. */
const Headline: React.FC<{ at: number; kicker: string; text: React.ReactNode; sub?: string; fill?: string; shadow?: string; size?: number }> = ({ at, kicker, text, sub, fill = YEL, shadow = RED, size = 132 }) => {
  const f = useCurrentFrame();
  const st = stamp(f, at);
  if (!st.on) return null;
  return (
    <div data-kind="content" style={{ position: "absolute", top: 232, left: 60, width: 900, textAlign: "center", transform: `scale(${st.sc})` }}>
      <div style={{ display: "inline-block", position: "relative", transform: "rotate(-2deg)" }}>
        <div style={{ position: "absolute", inset: 0, background: BLUE, transform: `translate(${st.off}px, ${st.off}px)`, border: `4px solid ${KEY}` }} />
        <div style={{ position: "relative", padding: "6px 22px", background: PAPER, border: `4px solid ${KEY}`, fontFamily: BODY, fontSize: 32, color: KEY, letterSpacing: 2 }}>{kicker}</div>
      </div>
      <div style={{ fontFamily: HEAD, fontSize: size, lineHeight: 1.02, color: fill, WebkitTextStroke: `5px ${KEY}`, paintOrder: "stroke fill",
        textShadow: `${st.off + 3}px ${st.off + 3}px 0 ${shadow}`, marginTop: 8, letterSpacing: 1 }}>{text}</div>
      {sub ? <div style={{ fontFamily: BODY, fontSize: 28, color: KEY, marginTop: 2, letterSpacing: 2 }}>{sub}</div> : null}
    </div>
  );
};

/** A printed photo: black key frame, plate-coloured offset block, tilted, stamped in; flips (card turn) when the photo changes. */
const Print: React.FC<{ side: "B" | "H"; photo: string; at: number; flipAt?: number; result?: number; winner?: "B" | "H"; x?: number; w?: number; h?: number; top?: number; tilt?: number }> = ({ side, photo, at, flipAt, result, winner, x, w = 390, h = 470, top = 500, tilt }) => {
  const f = useCurrentFrame();
  const st = stamp(f, at);
  if (!st.on) return null;
  const flip = flipAt !== undefined ? Math.abs(Math.cos(interpolate(f, [flipAt, flipAt + 8], [0, Math.PI], clamp) / 1)) : 1;
  const won = result !== undefined && f >= result && winner === side;
  const lost = result !== undefined && f >= result && winner !== side;
  const col = side === "B" ? BLUE : RED;
  const left = x ?? (side === "B" ? 86 : 548);
  const rot = tilt ?? (side === "B" ? -2.5 : 2.5);
  const isCut = photo === "bum1c" || photo === "bhu1";
  return (
    <div data-kind="content" data-el="card" style={{ position: "absolute", left, top, width: w, height: h,
      transform: `rotate(${rot}deg) scale(${st.sc * (won ? interpolate(f, [result!, result! + 5, result! + 10], [1, 1.07, 1.03], clamp) : 1)}) scaleX(${flip})`,
      filter: lost ? "grayscale(0.85) contrast(0.9)" : "none", opacity: lost ? 0.75 : 1 }}>
      <div style={{ position: "absolute", inset: 0, background: won ? YEL : col, border: `6px solid ${KEY}`, transform: `translate(${st.off + 6}px, ${st.off + 6}px)` }} />
      <div style={{ position: "absolute", inset: 0, border: `7px solid ${KEY}`, overflow: "hidden",
        background: isCut ? col : PAPER, ...(isCut ? dots(side === "B" ? "#3E86E0" : "#FF5A60", 22, 6) : {}) }}>
        <Img src={staticFile(`players/bvb/${photo}.${isCut ? "png" : "jpg"}`)} style={{ position: "absolute", left: 0, top: isCut ? 18 : 0, width: "100%", height: isCut ? "104%" : "100%", objectFit: "cover", objectPosition: "50% 0%" }} />
      </div>
      <div style={{ position: "absolute", left: 10, bottom: -18, padding: "4px 16px", background: PAPER, border: `5px solid ${KEY}`, fontFamily: HEAD, fontSize: 44, color: col, transform: "rotate(-3deg)", letterSpacing: 1 }}>
        {side === "B" ? "BUMRAH" : "BHUVI"}
      </div>
      {won ? (
        <div style={{ position: "absolute", right: -26, top: -30, transform: `rotate(12deg) scale(${stamp(f, result!).sc})` }}>
          <Burst size={150} fill={YEL} text="WIN!" />
        </div>
      ) : null}
    </div>
  );
};

const Burst: React.FC<{ size: number; fill: string; text: string; color?: string; fs?: number }> = ({ size, fill, text, color = KEY, fs }) => {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2, r = i % 2 ? 0.36 : 0.5;
    return `${50 + Math.cos(a) * r * 100},${50 + Math.sin(a) * r * 100}`;
  }).join(" ");
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
        <polygon points={pts} fill={KEY} transform="translate(3 3)" />
        <polygon points={pts} fill={fill} stroke={KEY} strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: HEAD, fontSize: fs ?? size * 0.26, color, lineHeight: 0.95 }}>{text}</div>
    </div>
  );
};

/** Stat slip: paper slip, black frame, offset plate block; big Anton number. */
const Slip: React.FC<{ st: Stat; side: "B" | "H"; i: number; resolved: boolean }> = ({ st, side, i, resolved }) => {
  const f = useCurrentFrame();
  const sp = stamp(f, st.at);
  if (!sp.on) return null;
  const win = resolved && st.win;
  const col = side === "B" ? BLUE : RED;
  const left = side === "B" ? 60 + i * 18 : 548 - i * 10;
  return (
    <div data-kind="content" style={{ position: "absolute", left, top: 990 + i * 112, width: 400, transform: `rotate(${side === "B" ? -2 : 2}deg) scale(${sp.sc})`, zIndex: 5 }}>
      <div style={{ position: "absolute", inset: 0, background: win ? YEL : col, border: `4px solid ${KEY}`, transform: `translate(${sp.off}px, ${sp.off}px)` }} />
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px", height: 96, background: PAPER, border: `4px solid ${KEY}` }}>
        <span style={{ fontFamily: BODY, fontSize: 22, color: KEY, letterSpacing: 1, width: 170, lineHeight: 1.1 }}>{st.label}</span>
        <span style={{ fontFamily: HEAD, fontSize: 78, color: col, WebkitTextStroke: win ? `2px ${KEY}` : "0", textShadow: win ? `3px 3px 0 ${YEL}` : "none" }}>{st.value}</span>
      </div>
    </div>
  );
};

const Score: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  const { b, h } = score(f);
  const last = [...R].reverse().find((r) => f >= r.result);
  const dot = (side: "B" | "H", n: number) => {
    const col = side === "B" ? BLUE : RED;
    const hit = last && last.winner === side ? stamp(f, last.result).sc : 1;
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexDirection: side === "B" ? "row" : "row-reverse" }}>
        <div style={{ width: 92, height: 92, borderRadius: 46, background: col, border: `5px solid ${KEY}`, boxShadow: `4px 4px 0 ${KEY}`, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: HEAD, fontSize: 64, color: PAPER, transform: `scale(${hit})` }}>{n}</div>
        <span style={{ fontFamily: HEAD, fontSize: 36, color: KEY }}>{side === "B" ? "MI · BUMRAH" : "RCB · BHUVI"}</span>
      </div>
    );
  };
  return (
    <div data-kind="content" style={{ position: "absolute", top: 1218, left: 70, width: 880, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      {dot("B", b)}
      <span style={{ fontFamily: HEAD, fontSize: 40, color: KEY }}>VS</span>
      {dot("H", h)}
    </div>
  );
};

const ResultStamp: React.FC<{ r: Rd }> = ({ r }) => {
  const f = useCurrentFrame();
  const sp = stamp(f, r.result);
  if (!sp.on) return null;
  const { b, h } = score(f);
  const txt = r.winner === "B" ? `BUMRAH ${b}-${h}!` : `BHUVI ${h}-${b}!`;
  const extra = r.key === "r4" ? "PALAT GAYA!" : r.key === "r5" ? "KING!" : null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 640, display: "flex", justifyContent: "center", zIndex: 20, transform: `scale(${sp.sc * 1.0}) rotate(-6deg)` }}>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: KEY, transform: "translate(10px,10px)" }} />
        <div style={{ position: "relative", padding: "6px 30px", background: r.winner === "B" ? BLUE : RED, border: `6px solid ${KEY}`, fontFamily: HEAD, fontSize: 110, color: YEL, WebkitTextStroke: `4px ${KEY}`, paintOrder: "stroke fill" }}>{txt}</div>
        {extra ? <div style={{ position: "absolute", right: -70, top: -96, transform: "rotate(14deg)" }}><Burst size={190} fill={YEL} text={extra} fs={40} /></div> : null}
      </div>
    </div>
  );
};

/** Subtitle: paper slip at the bottom centre, 3-4 words at a time. */
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  const W = words as { word: string; start: number; end: number }[];
  const groups: { a: number; b: number }[] = [];
  let i = 0;
  while (i < W.length) {
    let j = i;
    while (j < W.length - 1 && j - i < 3 && !/[.?!,]$/.test(W[j].word)) j++;
    groups.push({ a: i, b: j }); i = j + 1;
  }
  const g = groups.find((x, n) => sec >= W[x.a].start - 0.05 && (n === groups.length - 1 || sec < W[groups[n + 1].a].start - 0.05));
  if (!g || sec > W[W.length - 1].end + 0.6) return null;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1352, left: 60, width: 900, display: "flex", justifyContent: "center", zIndex: 50 }}>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: YEL, border: `4px solid ${KEY}`, transform: "translate(7px,7px)" }} />
        <div style={{ position: "relative", padding: "10px 24px", background: PAPER, border: `4px solid ${KEY}`, fontFamily: BODY, fontSize: 38, color: KEY, whiteSpace: "nowrap" }}>
          {W.slice(g.a, g.b + 1).map((w, n) => {
            const c = w.word.replace(/[.,!?]+$/, "").replace(/\.\.\.$/, "");
            const on = sec >= w.start - 0.03;
            const hot = /^(\d|bumrah|bhuvi|king|data|round|palat|wicket|purple|trophy|record|comment|follow)/i.test(c);
            return <span key={n} style={{ color: !on ? "#B9B2A0" : hot ? (/bhuvi/i.test(c) ? RED : BLUE) : KEY, marginRight: 12 }}>{c.toUpperCase()}</span>;
          })}
        </div>
      </div>
    </div>
  );
};

const Credit: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 1470, left: 60, width: 900, textAlign: "center", fontFamily: BODY, fontSize: 15, color: "rgba(20,20,20,0.5)", letterSpacing: 1 }}>
      DATA: CRICSHEET · PHOTOS: MUMBAI INDIANS, RCB
    </div>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1772, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, zIndex: 60 }}>
      <Img src={staticFile("brand/od-round.png")} style={{ width: 56, height: 56, borderRadius: 28, boxShadow: "0 2px 6px rgba(0,0,0,0.25)" }} />
      <span style={{ fontFamily: SCRIPT, fontSize: 50, color: KEY, lineHeight: 1 }}>@odds._.decoded</span>
    </div>
  </>
);

const Emoji: React.FC<{ name: string; size: number; at: number; style?: React.CSSProperties }> = ({ name, size, at, style }) => {
  const f = useCurrentFrame();
  const sp = stamp(f, at);
  if (!sp.on) return null;
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ position: "absolute", width: size, height: size, transform: `scale(${sp.sc}) rotate(${Math.sin((f - at) / 8) * 8}deg)`, zIndex: 12, ...style }} />;
};

// ---------- scenes ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const q = s(2.17);
  return (
    <>
      {f < q
        ? <Headline at={-8} kicker="IPL PACE KING · 5 ROUNDS" text={<>BHUVI: <span style={{ color: RED }}>+39</span> WICKETS</>} sub="MORE THAN BUMRAH" size={108} />
        : <Headline at={q} kicker="PHIR BHI..." text={<>KING <span style={{ color: BLUE }}>BUMRAH?</span></>} fill={YEL} shadow={BLUE} size={150} />}
      <Print side="B" photo="bum1c" at={-8} />
      <Print side="H" photo="bhu1" at={-4} />
      <Slip st={{ label: "IPL WICKETS", value: "187", at: -8 }} side="B" i={0} resolved={false} />
      <Slip st={{ label: "IPL WICKETS", value: "226", at: s(0.49), win: true }} side="H" i={0} resolved />
      <Emoji name="crown" size={140} at={s(3.15)} style={{ left: 210, top: 420 }} />
      <Emoji name="thinking" size={110} at={s(3.6)} style={{ left: 440, top: 640 }} />
      {f >= s(4.38) ? (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 1104, display: "flex", justifyContent: "center", gap: 14, zIndex: 8 }}>
          {[1, 2, 3, 4, 5].map((n) => {
            const sp = stamp(f, s(4.38) + n * 2);
            const hot = n === 4 && f >= s(5.42);
            return <div key={n} style={{ width: 96, height: 96, borderRadius: 48, background: hot ? RED : PAPER, border: `5px solid ${KEY}`, boxShadow: `4px 4px 0 ${KEY}`, display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: HEAD, fontSize: 40, color: hot ? YEL : KEY, transform: `scale(${sp.on ? sp.sc * (hot ? 1.25 : 1) : 0})` }}>R{n}</div>;
          })}
        </div>
      ) : null}
      {f >= s(5.42) ? <div style={{ position: "absolute", left: 770, top: 420, transform: "rotate(10deg)", zIndex: 9 }}><Burst size={190} fill={YEL} text="SAB PALAT!" fs={42} /></div> : null}
    </>
  );
};

const Round: React.FC<{ r: Rd }> = ({ r }) => {
  const res = useCurrentFrame() >= r.result;
  return (
  <>
    <Headline at={r.from} kicker={r.n} text={r.title} sub={r.sub} fill={r.key === "r4" ? PAPER : YEL} shadow={r.key === "r4" ? KEY : RED} />
    <Print side="B" photo={r.bum} at={r.from} flipAt={r.from} result={r.result} winner={r.winner} />
    <Print side="H" photo={r.bhu} at={r.from + 2} flipAt={r.from + 2} result={r.result} winner={r.winner} />
    {r.left.map((st, i) => <Slip key={"l" + i} st={st} side="B" i={i} resolved={res} />)}
    {r.right.map((st, i) => <Slip key={"r" + i} st={st} side="H" i={i} resolved={res} />)}
    <ResultStamp r={r} />
    {r.key === "r5" ? <Emoji name="crown" size={150} at={r.result + 6} style={{ left: 200, top: 410 }} /> : null}
  </>
  );
};

const Tribute: React.FC = () => {
  const f = useCurrentFrame();
  const split = s(49.86);
  const cap = (at: number, year: string, left: number, top: number, rot: number) =>
    f >= at ? <div style={{ position: "absolute", left, top, transform: `rotate(${rot}deg) scale(${stamp(f, at).sc})`, zIndex: 9 }}><Burst size={210} fill="#9B4BC8" color={PAPER} text={`PURPLE CAP ${year}`} fs={38} /></div> : null;
  return (
    <>
      {f < s(45.55)
        ? <Headline at={s(44.15)} kicker="PAR EK BAAT..." text="MAT BHOOLNA" fill={PAPER} shadow={RED} />
        : <Headline at={s(45.55)} kicker="SEASON KE SABSE ZYADA WICKET" text={<span style={{ color: "#9B4BC8" }}>PURPLE CAP</span>} fill={YEL} shadow={KEY} />}
      {f < split
        ? <Print side="H" photo="bhu2" at={s(44.15)} x={255} w={570} h={600} top={500} tilt={-1.5} />
        : <>
            <Print side="B" photo="bum5" at={split} flipAt={split} result={s(51.43)} winner="H" />
            <Print side="H" photo="bhu2" at={split + 2} result={s(51.43)} winner="H" />
          </>}
      {f < split ? cap(s(47.85), "2016", 70, 880, -10) : null}
      {f < split ? cap(s(48.81), "2017", 740, 900, 9) : null}
      {f >= s(46.88) && f < split ? <div style={{ position: "absolute", left: 0, width: 1080, top: 1150, textAlign: "center", fontFamily: BODY, fontSize: 30, color: KEY, zIndex: 9 }}>DONO BAAR SUNRISERS HYDERABAD KE SAATH</div> : null}
      {f >= split ? <Slip st={{ label: "PURPLE CAP", value: "0", at: s(51.43) }} side="B" i={0} resolved /> : null}
      {f >= split ? <Slip st={{ label: "PURPLE CAP", value: "2", at: s(49.86), win: true }} side="H" i={0} resolved /> : null}
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const btn = (at: number, side: "B" | "H") => {
    const sp = stamp(f, at);
    return (
      <div style={{ position: "relative", width: 380, height: 170, transform: `rotate(${side === "B" ? -3 : 3}deg) scale(${sp.on ? sp.sc : 0})` }}>
        <div style={{ position: "absolute", inset: 0, background: KEY, transform: "translate(9px,9px)" }} />
        <div style={{ position: "absolute", inset: 0, background: side === "B" ? BLUE : RED, border: `6px solid ${KEY}`, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: HEAD, fontSize: 96, color: YEL, WebkitTextStroke: `3px ${KEY}`, paintOrder: "stroke fill", ...dots("rgba(255,255,255,0.12)", 20, 4) }}>{side === "B" ? "BUMRAH" : "BHUVI"}</div>
      </div>
    );
  };
  const fol = stamp(f, s(55.23));
  return (
    <>
      <Headline at={s(52.12)} kicker="AB TUMHARI BAARI" text="TUMHARA KING?" fill={YEL} shadow={RED} />
      <div data-kind="content" data-el="card" style={{ position: "absolute", top: 560, left: 80, width: 860, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {btn(s(53.95), "B")}
        {btn(s(54.63), "H")}
      </div>
      <Emoji name="speech-balloon" size={120} at={s(53.07)} style={{ left: 480, top: 760 }} />
      {fol.on ? (
        <div data-kind="content" data-el="card" style={{ position: "absolute", top: 900, left: 110, width: 800, transform: `rotate(-1.5deg) scale(${fol.sc})` }}>
          <div style={{ position: "absolute", inset: 0, background: YEL, border: `5px solid ${KEY}`, transform: `translate(${fol.off + 4}px, ${fol.off + 4}px)` }} />
          <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 20, padding: "20px 26px", background: PAPER, border: `5px solid ${KEY}` }}>
            <Img src={staticFile("brand/od-mark.png")} style={{ width: 96, height: 96, borderRadius: 48, border: `4px solid ${KEY}` }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: HEAD, fontSize: 56, color: KEY, lineHeight: 1 }}>FOLLOW @odds._.decoded</div>
              <div style={{ fontFamily: BODY, fontSize: 24, color: RED }}>AGLA KING BHI DATA HI CHUNEGA</div>
            </div>
          </div>
        </div>
      ) : null}
      <Emoji name="crown" size={120} at={s(56.49)} style={{ left: 480, top: 1080 }} />
    </>
  );
};

/** Whole-poster punch on the hard beats (the pause lands, then the stamp). */
const Punch: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  let sc = 1, dx = 0;
  for (const p of PUNCH) {
    if (f >= p && f < p + 10) { sc = interpolate(f, [p, p + 3, p + 10], [1, 1.035, 1], clamp); dx = Math.sin((f - p) * 2.4) * interpolate(f, [p, p + 10], [7, 0], clamp); }
  }
  return <AbsoluteFill style={{ transform: `translateX(${dx}px) scale(${sc})` }}>{children}</AbsoluteFill>;
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Paper />
    <MusicBed src="music/sport-verdict.wav" volume={0.13} total={durationInFrames} />
    <Punch>
      <SceneBlock name="hook" from={0} to={R[0].from}>
        <Hook />
        <Sfx at={0} name="impact" />
        <Sfx at={s(0.49)} name="pop" />
        <Sfx at={s(2.17)} name="impact" />
        <Sfx at={s(3.15)} name="ding" />
        <Sfx at={s(5.42)} name="boom" />
      </SceneBlock>
      {R.map((r) => (
        <SceneBlock key={r.key} name={r.key} from={r.from} to={r.to}>
          <Round r={r} />
          <Sfx at={r.from} name="whoosh" />
          {[...r.left, ...r.right].map((st, n) => <Sfx key={n} at={st.at} name="pop" />)}
          <Sfx at={r.result} name={r.key === "r4" || r.key === "r5" ? "boom" : "impact"} />
          {r.key === "r4" ? <Sfx at={r.from + 10} name="heartbeat" /> : null}
        </SceneBlock>
      ))}
      <SceneBlock name="tribute" from={s(44.15)} to={s(52.12)}>
        <Tribute />
        <Sfx at={s(44.15)} name="whoosh" />
        <Sfx at={s(45.55)} name="impact" />
        <Sfx at={s(47.85)} name="ding" />
        <Sfx at={s(48.81)} name="ding" />
        <Sfx at={s(49.86)} name="whoosh" />
        <Sfx at={s(51.43)} name="boom" />
      </SceneBlock>
      <SceneBlock name="cta" from={s(52.12)} to={durationInFrames}>
        <Cta />
        <Sfx at={s(53.95)} name="impact" />
        <Sfx at={s(54.63)} name="impact" />
        <Sfx at={s(55.23)} name="ding" />
      </SceneBlock>
      <Score from={0} />
    </Punch>
    <Caption />
    <Credit />
  </ReelFrame>
);
