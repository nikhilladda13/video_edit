// Reel "od-bumrah-vs-bhuvi" (@odds._.decoded): Bumrah vs Bhuvi, 5 rounds, data decides.
// Format from the user's reference reel (two cards, VS, rounds, running score, winner colour).
// Numbers: Cricsheet IPL ball-by-ball 2008-2026, see projects/od-bumrah-vs-bhuvi/stats.txt.
// Photos: official mumbaiindians.com and royalchallengers.com albums and squad cut-outs (public/players/bvb).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { timing } from "../../timing";
import words from "../../../public/reels/od-bumrah-vs-bhuvi/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/od-bumrah-vs-bhuvi/vo.wav";
export const durationInFrames = Math.round((56.11 + 1.5) * 30);
const sec = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const COND = loadBarlowC("normal", { weights: ["700", "800", "900"], subsets: ["latin"] }).fontFamily;
const BODY = loadKanit("normal", { weights: ["600", "800", "900"], subsets: ["latin"] }).fontFamily;
const INK = "#0E1220";
const BLUE = "#1C4FB0";
const BLUE2 = "#2F6BE0";
const RED = "#C8102E";
const RED2 = "#E23A4E";
const GOLD = "#FFC53D";
const PANEL = "#111827";
const BG_N = "#DDEDE3";
const BG_B = "#D3E2FA";
const BG_R = "#F8D9DC";
const BG_D = "#F4EBCF";

const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};
const pop = (f: number, at: number) => (f >= at ? interpolate(f, [at, at + 5, at + 10], [1.22, 0.95, 1], clamp) : 0);

// ---------- rounds ----------
type Stat = { label: string; value: string; at: number; win?: boolean };
type Round = {
  key: string; tag: string; title: string; sub: string; from: number; to: number;
  bg: [number, string][]; bum: string; bhu: string;
  left: Stat[]; right: Stat[]; result: number; winner: "B" | "H";
};
const R: Round[] = [
  {
    key: "r1", tag: "01 · POWERPLAY (OV 1-6)", title: "POWERPLAY", sub: "nayi ball, pehle 6 over", from: sec(5.82), to: sec(14.62),
    bg: [[sec(5.82), BG_N], [sec(13.84), BG_R]], bum: "bum2.jpg", bhu: "bhu2.jpg",
    left: [{ label: "PP ECONOMY", value: "6.94", at: sec(8.41) }],
    right: [{ label: "PP ECONOMY", value: "6.55", at: sec(10.11), win: true }, { label: "PP WICKETS", value: "97", at: sec(11.82), win: true }],
    result: sec(13.84), winner: "H",
  },
  {
    key: "r2", tag: "02 · WICKET EFFICIENCY", title: "STRIKE RATE", sub: "kitni ball pe ek wicket", from: sec(14.62), to: sec(20.66),
    bg: [[sec(14.62), BG_R], [sec(15.3), BG_N], [sec(19.77), BG_B]], bum: "bum4.jpg", bhu: "bhu4.jpg",
    left: [{ label: "BALLS / WICKET", value: "19.4", at: sec(18.95), win: true }],
    right: [{ label: "BALLS / WICKET", value: "20.4", at: sec(16.94) }],
    result: sec(19.77), winner: "B",
  },
  {
    key: "r3", tag: "03 · PRESSURE CONTROL", title: "DOT BALLS", sub: "har doosri ball dot", from: sec(20.66), to: sec(29.82),
    bg: [[sec(20.66), BG_B], [sec(21.3), BG_N], [sec(28.64), BG_R]], bum: "bum3.jpg", bhu: "bhu5.jpg",
    left: [{ label: "DOT BALLS", value: "42.2%", at: sec(22.63) }, { label: "MAIDENS", value: "8", at: sec(26.75) }],
    right: [{ label: "DOT BALLS", value: "43.6%", at: sec(24.52), win: true }, { label: "MAIDENS", value: "14", at: sec(26.75), win: true }],
    result: sec(28.64), winner: "H",
  },
  {
    key: "r4", tag: "04 · DEATH OVERS (OV 16-20)", title: "DEATH OVERS", sub: "aakhri 5 over ka pressure", from: sec(29.82), to: sec(37.68),
    bg: [[sec(29.82), BG_R], [sec(30.5), BG_N], [sec(36.79), BG_B]], bum: "bum5.jpg", bhu: "bhu3.jpg",
    left: [{ label: "DEATH ECONOMY", value: "8.2", at: sec(34.45), win: true }, { label: "DEATH WICKETS", value: "102", at: sec(35.48), win: true }],
    right: [{ label: "DEATH ECONOMY", value: "9.3", at: sec(32.77) }],
    result: sec(36.79), winner: "B",
  },
  {
    key: "r5", tag: "05 · THE DECIDER (2-2)", title: "THE DECIDER", sub: "poora IPL career", from: sec(37.68), to: sec(46.74),
    bg: [[sec(37.68), BG_B], [sec(38.3), BG_D], [sec(45.99), BG_B]], bum: "bum6.jpg", bhu: "bhu1.png",
    left: [{ label: "CAREER ECONOMY", value: "7.34", at: sec(42.75), win: true }, { label: "BEST SPELL", value: "5/10", at: sec(44.33), win: true }],
    right: [{ label: "CAREER ECONOMY", value: "7.71", at: sec(39.0) }, { label: "BEST SPELL", value: "5/19", at: sec(41.26) }],
    result: sec(45.99), winner: "B",
  },
];
const scoreAt = (f: number) => {
  let b = 0, h = 0;
  const badges: { r: number; w: "B" | "H" }[] = [];
  R.forEach((r, i) => { if (f >= r.result) { if (r.winner === "B") b++; else h++; badges.push({ r: i + 1, w: r.winner }); } });
  return { b, h, badges };
};

// ---------- pieces ----------
const Emoji: React.FC<{ name: string; size: number; at: number; style?: React.CSSProperties }> = ({ name, size, at, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, transform: `scale(${pop(f, at)}) rotate(${Math.sin((f - at) / 9) * 6}deg)`, ...style }} />;
};

const Heading: React.FC<{ tag: string; title: React.ReactNode; sub?: string; at: number }> = ({ tag, title, sub, at }) => {
  const k = useK(at, 9);
  return (
    <div data-kind="content" style={{ position: "absolute", top: 236, left: 60, width: 900, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * -30}px)` }}>
      <span style={{ display: "inline-block", padding: "8px 22px", borderRadius: 40, background: INK, color: "#fff", fontFamily: BODY, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>{tag}</span>
      <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 112, lineHeight: 0.98, color: INK, marginTop: 10, letterSpacing: 1 }}>{title}</div>
      {sub ? <div style={{ fontFamily: BODY, fontWeight: 600, fontStyle: "italic", fontSize: 30, color: "rgba(14,18,32,0.62)", marginTop: 2 }}>{sub}</div> : null}
    </div>
  );
};

const CardStat: React.FC<{ s: Stat; side: "B" | "H"; resolved: boolean }> = ({ s, side, resolved }) => {
  const f = useCurrentFrame();
  const k = useK(s.at - 4, 8);
  if (f < s.at - 4) return <div style={{ height: 96 }} />;
  const win = resolved && s.win;
  return (
    <div style={{ height: 88, marginBottom: 8, borderRadius: 14, background: PANEL, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px",
      opacity: k, transform: `translateY(${(1 - k) * 30}px)`, boxShadow: win ? `0 0 0 4px ${GOLD}` : "none" }}>
      <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 20, color: "rgba(255,255,255,0.7)", letterSpacing: 1, lineHeight: 1.1, width: 150 }}>{s.label}</div>
      <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 66, color: win ? GOLD : side === "B" ? "#9CC0FF" : "#FF9AA8", transform: `scale(${pop(f, s.at) || 1})`, transformOrigin: "100% 50%" }}>{s.value}</div>
    </div>
  );
};

const PlayerCard: React.FC<{ side: "B" | "H"; photo: string; stats: Stat[]; result?: number; winner?: "B" | "H"; at: number; tagline?: React.ReactNode }> = ({ side, photo, stats, result, winner, at, tagline }) => {
  const f = useCurrentFrame();
  const k = useK(at, 10);
  const resolved = result !== undefined && f >= result;
  const won = resolved && winner === side;
  const lost = resolved && winner !== side;
  const col = side === "B" ? BLUE : RED;
  const col2 = side === "B" ? BLUE2 : RED2;
  const x = side === "B" ? 72 : 548;
  const isCut = photo.endsWith(".png");
  return (
    <div data-kind="content" data-el="card" style={{ position: "absolute", top: 468, left: x, width: 400, opacity: k * (lost ? 0.5 : 1),
      transform: `translateX(${(1 - k) * (side === "B" ? -80 : 80)}px) scale(${won ? interpolate(f, [result!, result! + 6, result! + 12], [1, 1.05, 1.02], clamp) : 1})`,
      filter: lost ? "grayscale(0.6)" : "none" }}>
      <div style={{ borderRadius: 22, overflow: "hidden", background: "#fff", boxShadow: won ? `0 0 0 7px ${GOLD}, 0 18px 40px rgba(0,0,0,0.25)` : "0 14px 34px rgba(0,0,0,0.18)" }}>
        <div style={{ position: "relative", height: 430, background: `repeating-linear-gradient(135deg, ${col} 0 18px, ${col2} 18px 36px)`, overflow: "hidden" }}>
          <Img src={staticFile(`players/bvb/${photo}`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: isCut ? "50% 0%" : "50% 18%" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, background: `linear-gradient(0deg, ${col}EE, ${col}00)` }} />
          <div style={{ position: "absolute", left: 18, bottom: 10, fontFamily: BODY, fontWeight: 900, fontSize: 30, color: "#fff", letterSpacing: 1 }}>
            {side === "B" ? "BUMRAH · MI" : "BHUVI · RCB"}
          </div>
          {won ? <div style={{ position: "absolute", right: 12, top: 12, padding: "6px 16px", borderRadius: 30, background: GOLD, fontFamily: BODY, fontWeight: 900, fontSize: 26, color: INK, transform: `scale(${pop(f, result!)})` }}>WINNER</div> : null}
        </div>
        <div style={{ padding: "12px 12px 4px", minHeight: 104 }}>
          {tagline}
          {stats.map((s) => <CardStat key={s.label} s={s} side={side} resolved={resolved} />)}
        </div>
      </div>
    </div>
  );
};

const Vs: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 540 - 46, top: 640, width: 92, height: 92, borderRadius: 46, background: GOLD, border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: COND, fontWeight: 900, fontSize: 46, color: INK, transform: `scale(${pop(f, at) || 0}) rotate(${Math.sin(f / 14) * 5}deg)`, zIndex: 5 }}>VS</div>
  );
};

const Scoreboard: React.FC = () => {
  const f = useCurrentFrame();
  const k = useK(sec(5.2), 10);
  const { b, h, badges } = scoreAt(f);
  const last = [...R].reverse().find((r) => f >= r.result);
  const box = (side: "B" | "H", n: number) => {
    const col = side === "B" ? BLUE : RED;
    const hit = last && last.winner === side ? pop(f, last.result) || 1 : 1;
    return (
      <div style={{ width: 400, height: 96, borderRadius: 18, background: "#fff", border: `4px solid ${col}`, display: "flex", alignItems: "center", padding: "0 18px", gap: 14 }}>
        <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 22, color: col, lineHeight: 1.05, width: 110 }}>{side === "B" ? "MI\nBUMRAH" : "RCB\nBHUVI"}</div>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 74, color: INK, transform: `scale(${hit})` }}>{n}</div>
        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end", gap: 6 }}>
          {badges.filter((x) => x.w === side).map((x) => (
            <span key={x.r} style={{ padding: "4px 9px", borderRadius: 8, background: col, color: "#fff", fontFamily: BODY, fontWeight: 900, fontSize: 20 }}>R{x.r}</span>
          ))}
        </div>
      </div>
    );
  };
  return (
    <div data-kind="content" style={{ position: "absolute", top: 1196, left: 72, width: 876, display: "flex", justifyContent: "space-between", opacity: k, whiteSpace: "pre" }}>
      {box("B", b)}
      {box("H", h)}
    </div>
  );
};

/** Short subtitle pill under the score, 3-4 words at a time (the reference's bottom pill). */
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  const W = words as { word: string; start: number; end: number }[];
  const groups: { a: number; b: number; i: number }[] = [];
  let i = 0;
  while (i < W.length) {
    let j = i;
    while (j < W.length - 1 && j - i < 3 && !/[.?!,:]$/.test(W[j].word)) j++;
    groups.push({ a: i, b: j, i: groups.length });
    i = j + 1;
  }
  const g = groups.find((x, n) => s >= W[x.a].start - 0.05 && (n === groups.length - 1 || s < W[groups[n + 1].a].start - 0.05));
  if (!g || s > W[W.length - 1].end + 0.6) return null;
  const KEY = /^(\d|bumrah|bhuvi|king|data|round|powerplay|economy|wicket|strike|dot|maiden|death|decider|best|comment|follow|odds|decoded|bhejo)/i;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1336, left: 60, width: 900, display: "flex", justifyContent: "center", zIndex: 50 }}>
      <div style={{ padding: "12px 26px", borderRadius: 16, background: "#fff", border: `3px solid ${INK}`, boxShadow: `0 6px 0 ${INK}`, fontFamily: BODY, fontWeight: 900, fontSize: 40, color: INK, whiteSpace: "nowrap", letterSpacing: 0.5 }}>
        {W.slice(g.a, g.b + 1).map((w, n) => {
          const on = s >= w.start - 0.03;
          const clean = w.word.replace(/[.,!?:]+$/, "");
          return <span key={n} style={{ color: KEY.test(clean) ? (on ? (/bhuvi/i.test(clean) ? RED : BLUE) : "#9AA3B2") : on ? INK : "#9AA3B2", marginRight: 12 }}>{clean.toUpperCase()}</span>;
        })}
      </div>
    </div>
  );
};

const Background: React.FC = () => {
  const f = useCurrentFrame();
  const stops: [number, string][] = [[0, BG_N], ...R.flatMap((r) => r.bg), [sec(46.74), BG_R], [sec(49.3), BG_N]];
  stops.sort((a, b) => a[0] - b[0]);
  let c = stops[0][1];
  for (let n = 0; n < stops.length; n++) {
    const [at, col] = stops[n];
    if (f >= at) c = f < at + 8 && n > 0 ? interpolateColors(f, [at, at + 8], [stops[n - 1][1], col]) : col;
  }
  return (
    <AbsoluteFill style={{ background: c }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(14,18,32,0.06) 2px, transparent 2px)", backgroundSize: "26px 26px" }} />
    </AbsoluteFill>
  );
};

const Footer: React.FC = () => (
  <div style={{ position: "absolute", top: 1452, left: 60, width: 900, textAlign: "center", fontFamily: BODY, fontWeight: 700, fontSize: 20, color: "rgba(14,18,32,0.5)", letterSpacing: 1 }}>
    IPL 2008-2026 · DATA: CRICSHEET BALL-BY-BALL · PHOTOS: MI, RCB · @odds._.decoded
  </div>
);

// ---------- scenes ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const q = sec(1.96);
  return (
    <>
      <Heading at={-12} tag="IPL PACE KING · 5 ROUNDS" title={<>BHUVI: <span style={{ color: RED }}>+39</span> WICKETS</>} sub={f >= q ? "phir bhi king Bumrah?" : "fans nahi, sirf data"} />
      <PlayerCard side="B" at={-12} photo="bum1.png" stats={[{ label: "IPL WICKETS", value: "187", at: -12 }]} />
      <PlayerCard side="H" at={-12} photo="bhu1.png" stats={[{ label: "IPL WICKETS", value: "226", at: -12, win: true }]} result={0} winner="H" />
      <Vs at={-6} />
      <Emoji name="crown" size={110} at={q} style={{ position: "absolute", left: 340, top: 440, zIndex: 8 }} />
      <Emoji name="thinking" size={90} at={q + 8} style={{ position: "absolute", left: 90, top: 760, zIndex: 8 }} />
      {f >= sec(5.0) ? (
        <div style={{ position: "absolute", top: 1100, left: 0, width: 1080, display: "flex", justifyContent: "center", gap: 12 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} style={{ padding: "8px 16px", borderRadius: 10, background: INK, color: GOLD, fontFamily: BODY, fontWeight: 900, fontSize: 28, transform: `scale(${pop(f, sec(5.0) + n * 2) || 0})` }}>R{n}</span>
          ))}
        </div>
      ) : null}
    </>
  );
};

const RoundScene: React.FC<{ r: Round }> = ({ r }) => {
  const f = useCurrentFrame();
  const bumPhoto = r.key === "r5" && f >= r.result ? "bum2.jpg" : r.bum;
  return (
    <>
      <Heading at={r.from} tag={r.tag} title={r.title} sub={r.sub} />
      <PlayerCard side="B" at={r.from} photo={bumPhoto} stats={r.left} result={r.result} winner={r.winner} />
      <PlayerCard side="H" at={r.from} photo={r.bhu} stats={r.right} result={r.result} winner={r.winner} />
      <Vs at={r.from + 3} />
      {f >= r.result ? (
        <div style={{ position: "absolute", top: 1112, left: 60, width: 900, textAlign: "center", zIndex: 6 }}>
          <span style={{ display: "inline-block", padding: "6px 22px", borderRadius: 12, background: r.winner === "B" ? BLUE : RED, color: "#fff", fontFamily: COND, fontWeight: 900, fontSize: 48,
            transform: `scale(${pop(f, r.result)}) rotate(-2deg)` }}>
            {r.winner === "B" ? `BUMRAH ${scoreAt(f).b}-${scoreAt(f).h}` : `BHUVI ${scoreAt(f).h}-${scoreAt(f).b}`}
          </span>
        </div>
      ) : null}
    </>
  );
};

const Tribute: React.FC = () => {
  const at = sec(46.74);
  return (
    <>
      <Heading at={at} tag="FINAL · BUMRAH 3-2" title={<>PAR NAYI BALL?</>} sub="swing ka asli raja" />
      <PlayerCard side="B" at={at} photo="bum2.jpg" stats={[{ label: "ROUNDS WON", value: "3", at, win: true }]} result={at} winner="B" />
      <PlayerCard side="H" at={at} photo="bhu2.jpg" stats={[{ label: "PP WICKETS", value: "97", at: sec(47.8), win: true }]}
        tagline={<div style={{ fontFamily: BODY, fontWeight: 900, fontSize: 24, color: RED, marginBottom: 6 }}>NEW-BALL KING 👑</div>} />
      <Vs at={at + 3} />
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const ask = sec(49.33);
  const opt = (at: number, side: "B" | "H") => {
    const col = side === "B" ? BLUE : RED;
    return (
      <div style={{ flex: 1, height: 150, borderRadius: 24, background: col, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, transform: `scale(${pop(f, at) || 0})`, boxShadow: `0 8px 0 ${INK}` }}>
        <span style={{ fontFamily: COND, fontWeight: 900, fontSize: 80, color: "#fff" }}>{side === "B" ? "BUMRAH" : "BHUVI"}</span>
      </div>
    );
  };
  return (
    <>
      <Heading at={ask} tag="AB TUMHARI BAARI" title="KAUN HAI KING?" sub="comment mein ek naam likho" />
      <div data-kind="content" data-el="card" style={{ position: "absolute", top: 520, left: 90, width: 840, display: "flex", gap: 30, alignItems: "center" }}>
        {opt(sec(49.91), "B")}
        <span style={{ fontFamily: COND, fontWeight: 900, fontSize: 54, color: INK }}>YA</span>
        {opt(sec(50.72), "H")}
      </div>
      <div data-kind="content" data-el="card" style={{ position: "absolute", top: 740, left: 90, width: 840, display: "flex", alignItems: "center", gap: 18, padding: "22px 28px", borderRadius: 22, background: "#fff", border: `4px solid ${INK}`,
        opacity: useK(sec(51.3), 8), transform: `translateY(${(1 - useK(sec(51.3), 8)) * 40}px)` }}>
        <Emoji name="send" size={70} at={sec(51.36)} />
        <span style={{ fontFamily: BODY, fontWeight: 900, fontSize: 42, color: INK }}>Bhuvi fan dost ko bhejo</span>
      </div>
      <div data-kind="content" data-el="card" style={{ position: "absolute", top: 900, left: 90, width: 840, display: "flex", alignItems: "center", gap: 22, padding: "24px 28px", borderRadius: 22, background: INK,
        transform: `scale(${pop(f, sec(53.15)) || 0})` }}>
        <Img src={staticFile("brand/od-mark.png")} style={{ width: 96, height: 96, borderRadius: 48 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 56, color: "#fff", lineHeight: 1 }}>@odds._.decoded</div>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 26, color: GOLD }}>agla king, data chunega</div>
        </div>
        <div style={{ padding: "14px 26px", borderRadius: 16, background: f >= sec(53.5) ? GOLD : "#2A3247", fontFamily: BODY, fontWeight: 900, fontSize: 34, color: INK }}>{f >= sec(53.5) ? "FOLLOW ✓" : "FOLLOW"}</div>
      </div>
      <Emoji name="crown" size={110} at={sec(54.86)} style={{ position: "absolute", left: 485, top: 1090 }} />
    </>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <MusicBed src="music/sport-verdict.wav" volume={0.16} total={durationInFrames} />
    <SceneBlock name="hook" from={0} to={R[0].from}>
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={sec(1.96)} name="boom" />
      <Sfx at={sec(5.0)} name="tick" />
    </SceneBlock>
    {R.map((r) => (
      <SceneBlock key={r.key} name={r.key} from={r.from} to={r.to}>
        <RoundScene r={r} />
        <Sfx at={r.from} name="whoosh" />
        {[...r.left, ...r.right].map((s, n) => <Sfx key={n} at={s.at} name="click" />)}
        <Sfx at={r.result} name={r.key === "r5" ? "boom" : "ding"} />
      </SceneBlock>
    ))}
    <SceneBlock name="tribute" from={sec(46.74)} to={sec(49.3)}>
      <Tribute />
      <Sfx at={sec(46.74)} name="whoosh" />
    </SceneBlock>
    <SceneBlock name="cta" from={sec(49.3)} to={durationInFrames}>
      <Cta />
      <Sfx at={sec(49.91)} name="pop" />
      <Sfx at={sec(50.72)} name="pop" />
      <Sfx at={sec(53.15)} name="ding" />
    </SceneBlock>
    <Scoreboard />
    <Caption />
    <Footer />
  </ReelFrame>
);
