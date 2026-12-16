// Reel "ipl27-joon" (@odds._.decoded): IPL 2027 auction, uncapped Siddharth Joon to LSG for ₹19.75 crore.
// Concept: "JOON STOCK". A live market terminal in LSG colours (navy + red stripes + gold, like the 2027 kit):
// a scrolling ticker, a price chart that rockets from ₹30 L, a top-buys bar chart, a strike-rate gauge,
// then a red "risk" screen and a masterstroke/overpay vote. Facts + sources: projects/ipl27-joon/script.md.
// Photos: user-supplied (sportsgully LSG card, DPL photos), cut out in public/players/ipl/joon-*.png.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { DISPLAY, FONTS } from "../../fonts";
import { timing } from "../../timing";
import words from "../../../public/reels/ipl27-joon/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ipl27-joon/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
const SANS = FONTS.Montserrat;

// LSG 2027 kit palette (lucknowsupergiants.in brand tokens + the jersey): navy, red, gold.
const NAVY = "#001A3D";
const NAVY2 = "#0B2E66";
const RED = "#E31C3D";
const RED2 = "#B3122E";
const GOLD = "#F5B70A";
const GOLD2 = "#FFD966";
const GREEN = "#22C55E";
const WHITE = "#FFFFFF";
const DC = { code: "DC", bg: "#17479E", fg: "#EF1B23" };
const MI = { code: "MI", bg: "#004BA0", fg: "#F2C14E" };

const S = {
  hook: [0, w(15, 5.0)],
  name: [w(15, 5.0), w(29, 11.02)],
  chart: [w(29, 11.02), w(47, 16.9)],
  record: [w(47, 16.9), w(61, 22.57)],
  stats: [w(61, 22.57), w(79, 30.06)],
  risk: [w(79, 30.06), w(98, 35.43)],
  verdict: [w(98, 35.43), durationInFrames],
} as const;

const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};
const usePop = (at: number) => {
  const f = useCurrentFrame();
  return {
    s: interpolate(f, [at, at + 6, at + 11], [0.6, 1.08, 1], clamp),
    o: interpolate(f, [at, at + 4], [0, 1], clamp),
    on: f >= at,
  };
};

/* ---------------------------------------------------------------- building blocks */

/** Navy field with slow diagonal kit stripes (red/navy + gold pinstripe), a light sweep and a coloured floor glow. */
const Bg: React.FC<{ mood?: "lsg" | "risk" }> = ({ mood = "lsg" }) => {
  const f = useCurrentFrame();
  const risk = mood === "risk";
  return (
    <AbsoluteFill style={{ background: risk ? "linear-gradient(180deg, #12030A 0%, #2A0612 55%, #3D0A18 100%)" : `linear-gradient(180deg, #000B1F 0%, ${NAVY} 45%, ${NAVY2} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: risk ? 0.1 : 0.16, transform: `translateX(${(f * 0.8) % 140}px) skewX(-18deg) scale(1.4)`,
        background: `repeating-linear-gradient(90deg, ${RED} 0 46px, transparent 46px 66px, ${GOLD} 66px 70px, transparent 70px 140px)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)", transform: `translateX(${((f * 5) % 2600) - 1300}px)` }} />
      {/* faint chart grid, the "terminal" feel */}
      <AbsoluteFill style={{ opacity: 0.07, backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "90px 90px" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 40% at 50% 100%, ${risk ? "rgba(227,28,61,0.35)" : "rgba(227,28,61,0.28)"}, transparent 70%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Market ticker that runs along the top for the whole reel. */
const Ticker: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    ["JOON", "₹19.75 CR", "▲ 6483%"], ["BASE", "₹30 L", ""], ["LSG", "BUY", "▲"], ["PATHIRANA", "₹28 CR", "▲"],
    ["DPL SR", "204.38", "▲"], ["SIXES", "34", "#1"], ["IPL CAPS", "0", ""],
  ];
  const row = (k: string) => (
    <div key={k} style={{ display: "flex", gap: 46, paddingRight: 46 }}>
      {items.map(([a, b, c]) => (
        <span key={a} style={{ whiteSpace: "nowrap" }}>
          <span style={{ color: "rgba(255,255,255,0.7)" }}>{a} </span>
          <span style={{ color: WHITE }}>{b} </span>
          <span style={{ color: c.startsWith("▲") || c.startsWith("#") ? GREEN : WHITE }}>{c}</span>
        </span>
      ))}
    </div>
  );
  const x = -((f * 3) % 1480);
  return (
    <div style={{ position: "absolute", top: 150, left: 0, right: 0, height: 58, background: "rgba(0,0,0,0.55)", borderTop: `2px solid ${GOLD}`, borderBottom: `2px solid ${GOLD}`, overflow: "hidden", zIndex: 20 }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 200, background: RED, zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: SANS, fontWeight: 900, fontSize: 24, color: WHITE, letterSpacing: 2 }}>
        <div style={{ width: 12, height: 12, borderRadius: 6, background: WHITE, opacity: Math.floor(f / 15) % 2 ? 0.35 : 1 }} />
        AUCTION
      </div>
      <div style={{ position: "absolute", left: 220 + x, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: SANS, fontWeight: 800, fontSize: 26 }}>
        {row("a")}{row("b")}{row("c")}
      </div>
    </div>
  );
};

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.8)", letterSpacing: 1, zIndex: 20 }}>
    @odds._.decoded
  </div>
);

/** Cut-out photo that rises in and lights up; `dim` greys it for the risk screen. */
const Cut: React.FC<{ id: string; at: number; h: number; x: number; y: number; dim?: boolean; fade?: number; flip?: boolean; style?: React.CSSProperties }> = ({ id, at, h, x, y, dim, fade = 78, flip, style }) => {
  const k = useK(at, 12);
  const mask = id === "lsg"
    ? `linear-gradient(180deg, #000 ${fade}%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 12%, #000 86%, transparent 100%)`
    : `linear-gradient(180deg, #000 ${fade}%, transparent 100%)`;
  return (
    <Img data-el="avatar" src={staticFile(`players/ipl/joon-${id}.png`)} style={{ position: "absolute", left: x, top: y + (1 - k) * 60, height: h, opacity: k,
      filter: dim ? "grayscale(0.85) brightness(0.55) contrast(1.1)" : `drop-shadow(0 0 40px rgba(227,28,61,0.35))`,
      transform: flip ? "scaleX(-1)" : undefined, WebkitMaskImage: mask, maskImage: mask, WebkitMaskComposite: "source-in", maskComposite: "intersect", ...style }} />
  );
};

/** Circle headshot from a cut-out (object-position picks the face). */
const Head: React.FC<{ src: string; size: number; at: number; ring?: string; pos?: string; zoom?: number }> = ({ src, size, at, ring = GOLD, pos = "50% 8%", zoom = 1 }) => {
  const p = usePop(at);
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", padding: 6, boxSizing: "border-box", background: `linear-gradient(160deg, ${ring}, ${GOLD2}, ${ring})`, opacity: p.o, transform: `scale(${p.s})`, flexShrink: 0, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: `radial-gradient(circle at 50% 35%, ${NAVY2}, #000814)` }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: pos }} />
      </div>
    </div>
  );
};

const Txt: React.FC<{ at: number; size: number; color?: string; font?: "display" | "sans"; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, size, color = WHITE, font = "display", style, children }) => {
  const k = useK(at, 7);
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", left: 60, right: 120, textAlign: "center", fontFamily: font === "display" ? DISPLAY : SANS,
      fontWeight: font === "sans" ? 800 : 400, fontSize: size, lineHeight: 1.05, color, opacity: k, transform: `translateY(${(1 - k) * 24}px)`,
      textShadow: "0 4px 24px rgba(0,0,0,0.6)", ...style }}>{children}</div>
  );
};

const Chip: React.FC<{ at: number; children: React.ReactNode; bg?: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ at, children, bg = "rgba(255,255,255,0.1)", color = WHITE, size = 36, style }) => {
  const p = usePop(at);
  return (
    <div data-el="pill" data-kind="content" style={{ padding: "12px 26px", borderRadius: 16, background: bg, border: "2px solid rgba(255,255,255,0.25)", fontFamily: SANS, fontWeight: 800,
      fontSize: size, color, letterSpacing: 1, opacity: p.o, transform: `scale(${p.s})`, whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 12, ...style }}>{children}</div>
  );
};

const Emoji: React.FC<{ name: string; size: number; at?: number; style?: React.CSSProperties }> = ({ name, size, at = -30, style }) => {
  const p = usePop(at);
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, opacity: p.o, transform: `scale(${p.s})`, ...style }} />;
};

const Stamp: React.FC<{ at: number; text: string; size?: number; color?: string; rot?: number; style?: React.CSSProperties }> = ({ at, text, size = 130, color = RED, rot = -10, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 5, at + 9], [2.3, 0.92, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 60, display: "flex", justifyContent: "center", ...style }}>
      <div style={{ fontFamily: DISPLAY, fontSize: size, color, padding: "0 30px", border: `9px solid ${color}`, borderRadius: 22, transform: `rotate(${rot}deg) scale(${s})`,
        opacity: interpolate(f, [at, at + 3], [0, 1], clamp), background: "rgba(0,0,0,0.35)", letterSpacing: 5, boxShadow: `0 0 40px ${color}66`, textShadow: `0 0 20px ${color}88` }}>{text}</div>
    </div>
  );
};

const LsgLogo: React.FC<{ at: number; width: number; style?: React.CSSProperties }> = ({ at, width, style }) => {
  const p = usePop(at);
  return <Img src={staticFile("logos/lsg.png")} style={{ width, opacity: p.o, transform: `scale(${p.s})`, filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.5))", ...style }} />;
};

const TeamTag: React.FC<{ team: typeof DC; size?: number }> = ({ team, size = 34 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "4px 14px", borderRadius: 10, background: team.bg, color: team.fg, fontFamily: DISPLAY, fontSize: size, letterSpacing: 1 }}>{team.code}</span>
);

const Flash: React.FC<{ at: number; color?: string }> = ({ at, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 2, at + 9], [0, 0.5, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o }} /> : null;
};

/** Number that counts from `from` to `to` between at and until. */
const Count: React.FC<{ at: number; until: number; from?: number; to: number; dp?: number }> = ({ at, until, from = 0, to, dp = 0 }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, until], [from, to], { ...clamp, easing: Easing.out(Easing.quad) });
  return <>{v.toFixed(dp)}</>;
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const price = w(11, 3.6);
  const sold = w(14, 4.55);
  const shake = f >= sold && f < sold + 7 ? Math.sin((f - sold) * 1.6) * 6 * (1 - (f - sold) / 7) : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
      <div style={{ position: "absolute", left: 60, right: 120, top: 240, display: "flex", justifyContent: "center" }}>
        <Chip at={-12} bg="rgba(0,0,0,0.45)" size={34}>IPL MATCHES KHELE: <span style={{ color: RED, fontFamily: DISPLAY, fontSize: 46 }}>0</span></Chip>
      </div>
      {/* big outline "JOON" behind the player */}
      <div style={{ position: "absolute", left: -40, right: -40, top: 330, textAlign: "center", fontFamily: DISPLAY, fontSize: 380, lineHeight: 1, color: "transparent", WebkitTextStroke: `3px rgba(245,183,10,0.35)`, letterSpacing: 10 }}>JOON</div>
      <Cut id="lsg" at={-14} h={900} x={115} y={360} fade={80} />
      <LsgLogo at={w(7, 2.44)} width={230} style={{ position: "absolute", left: 70, top: 980 }} />
      <div style={{ position: "absolute", left: 0, right: 60, top: 1180, textAlign: "center", fontFamily: DISPLAY, fontSize: 210, lineHeight: 1, color: GOLD, opacity: f >= price ? 1 : 0, textShadow: `0 0 50px ${GOLD}88, 0 8px 0 rgba(0,0,0,0.4)` }}>
        ₹<Count at={price} until={price + 14} from={0.3} to={19.75} dp={2} /> <span style={{ fontSize: 110 }}>CR</span>
      </div>
      <Txt at={-12} size={38} font="sans" color="rgba(255,255,255,0.85)" style={{ top: f >= price ? 1410 : 1250, letterSpacing: 3 }}>BASE PRICE SIRF ₹30 LAKH THA</Txt>
      <Stamp at={sold} text="SOLD" size={130} style={{ top: 1010, left: 560, right: 60 }} rot={-12} />
    </AbsoluteFill>
  );
};

const Name: React.FC = () => {
  const a = S.name[0];
  const facts = [
    { at: w(20, 7.24), k: "FROM", v: "DELHI" },
    { at: w(22, 7.79), k: "AGE", v: "20" },
    { at: w(25, 8.72), k: "BATS", v: "LEFT" },
    { at: w(27, 9.61), k: "ROLE", v: "WK-BAT" },
  ];
  return (
    <AbsoluteFill>
      <Cut id="shh" at={a - 10} h={1300} x={430} y={250} fade={70} />
      <Txt at={a - 8} size={34} font="sans" color={GOLD} style={{ top: 260, left: 70, textAlign: "left", letterSpacing: 4 }}>NAAM YAAD RAKHNA</Txt>
      <Txt at={a - 4} size={86} font="sans" style={{ top: 320, left: 70, textAlign: "left", fontWeight: 900 }}>SIDDHARTH</Txt>
      <Txt at={w(19, 6.71)} size={250} color={GOLD} style={{ top: 400, left: 64, textAlign: "left", textShadow: `0 0 40px ${GOLD}66, 0 8px 0 rgba(0,0,0,0.4)` }}>JOON</Txt>
      <div style={{ position: "absolute", left: 70, top: 720, display: "flex", flexDirection: "column", gap: 22 }}>
        {facts.map((x) => {
          const p = usePop(x.at);
          return (
            <div key={x.k} data-el="card" data-kind="content" style={{ width: 400, height: 128, borderRadius: 20, overflow: "hidden", display: "flex", opacity: p.o, transform: `translateX(${(1 - p.o) * -60}px)`, boxShadow: "0 14px 34px rgba(0,0,0,0.45)" }}>
              <div style={{ width: 22, background: `linear-gradient(180deg, ${RED}, ${RED2})` }} />
              <div style={{ flex: 1, background: "rgba(0,10,31,0.82)", padding: "16px 24px", boxSizing: "border-box", borderTop: `2px solid ${GOLD}55`, borderBottom: `2px solid ${GOLD}55` }}>
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: GOLD, letterSpacing: 3 }}>{x.k}</div>
                <div style={{ fontFamily: DISPLAY, fontSize: 66, color: WHITE, lineHeight: 1 }}>{x.v}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// price chart geometry (inside an 880 x 620 svg)
const CW = 880, CH = 620, PAD_L = 110, PAD_B = 60, PAD_T = 40;
const yOf = (cr: number) => CH - PAD_B - (cr / 20) * (CH - PAD_B - PAD_T);
const PTS: [number, number][] = [
  [0.0, 0.3], [0.1, 0.3], [0.18, 1.2], [0.27, 2.6], [0.36, 3.9], [0.45, 6.1], [0.54, 8.0], [0.63, 10.9], [0.72, 13.4], [0.81, 15.8], [0.9, 18.2], [1.0, 19.75],
];
const xOf = (u: number) => PAD_L + u * (CW - PAD_L - 30);

const Chart: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.chart[0];
  const base = a - 4;
  const go = w(39, 14.12);
  const top = w(45, 16.46);
  const prog = interpolate(f, [go, top], [0.1, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  // walk along the polyline to the current progress
  const shown: [number, number][] = [];
  for (let i = 0; i < PTS.length; i++) {
    const [u, v] = PTS[i];
    if (u <= prog) shown.push([u, v]);
    else {
      const [u0, v0] = PTS[i - 1];
      const r = (prog - u0) / (u - u0);
      shown.push([prog, v0 + (v - v0) * r]);
      break;
    }
  }
  const baseOn = f >= base ? 1 : 0;
  const path = shown.map(([u, v], i) => `${i ? "L" : "M"}${xOf(u)},${yOf(v)}`).join(" ");
  const area = `${path} L${xOf(shown[shown.length - 1][0])},${CH - PAD_B} L${xOf(0)},${CH - PAD_B} Z`;
  const tip = shown[shown.length - 1];
  const glow = interpolate(f, [top, top + 10], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Txt at={a} size={34} font="sans" color={GOLD} style={{ top: 250, letterSpacing: 4 }}>JOON KA PRICE CHART</Txt>
      <div style={{ position: "absolute", left: 60, right: 120, top: 310, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <Chip at={w(35, 13.04)} bg={DC.bg} size={38}>DELHI CAPITALS</Chip>
        <span style={{ fontFamily: DISPLAY, fontSize: 56, color: WHITE, opacity: f >= w(37, 13.53) ? 1 : 0 }}>VS</span>
        <Chip at={w(37, 13.53)} bg={RED} size={38}>LUCKNOW</Chip>
      </div>
      <svg data-el="card" data-kind="content" width={CW} height={CH} style={{ position: "absolute", left: 60, top: 450 }}>
        <defs>
          <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={GREEN} stopOpacity={0.45} />
            <stop offset="1" stopColor={GREEN} stopOpacity={0} />
          </linearGradient>
        </defs>
        {[0, 5, 10, 15, 20].map((v) => (
          <g key={v}>
            <line x1={PAD_L} x2={CW - 20} y1={yOf(v)} y2={yOf(v)} stroke="rgba(255,255,255,0.15)" strokeWidth={2} strokeDasharray="6 8" />
            <text x={PAD_L - 16} y={yOf(v) + 10} textAnchor="end" fill="rgba(255,255,255,0.6)" fontFamily={SANS} fontWeight={700} fontSize={26}>{v === 0 ? "0" : `${v} CR`}</text>
          </g>
        ))}
        {baseOn ? <path d={area} fill="url(#ar)" /> : null}
        {baseOn ? <path d={path} fill="none" stroke={GREEN} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${GREEN})` }} /> : null}
        {/* bid candles: alternate DC (blue) / LSG (red) as the price climbs */}
        {PTS.slice(2, -1).map(([u, v], i) =>
          u <= prog ? (
            <rect key={u} x={xOf(u) - 13} y={yOf(v) + 16} width={26} height={CH - PAD_B - yOf(v) - 16} rx={5} fill={i % 2 ? RED : DC.bg} opacity={0.55} />
          ) : null,
        )}
        {baseOn ? (
          <g>
            <circle cx={xOf(tip[0])} cy={yOf(tip[1])} r={16 + 8 * glow} fill={f >= top ? GOLD : GREEN} style={{ filter: `drop-shadow(0 0 ${14 + 20 * glow}px ${f >= top ? GOLD : GREEN})` }} />
          </g>
        ) : null}
        <text x={xOf(0) + 30} y={yOf(0.3) - 24} fill={WHITE} fontFamily={DISPLAY} fontSize={44} opacity={baseOn}>BASE ₹30 L</text>
      </svg>
      <div style={{ position: "absolute", left: 60, right: 120, top: 1100, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div data-el="card" data-kind="content" style={{ fontFamily: DISPLAY, fontSize: 130, color: f >= top ? GOLD : WHITE, lineHeight: 1, textShadow: f >= top ? `0 0 40px ${GOLD}88` : "none", opacity: interpolate(f, [a - 4, a + 4], [0, 1], clamp) }}>
          {f < go ? <>₹30 <span style={{ fontSize: 70 }}>LAKH</span></> : <>₹{(0.3 + (19.75 - 0.3) * interpolate(f, [go, top], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) })).toFixed(2)}
          <span style={{ fontSize: 70 }}> CR</span></>}
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 40, color: f >= go ? GREEN : "rgba(255,255,255,0.7)" }}>{f >= go ? "▲ LIVE" : "BASE"}</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 120, top: 1280, display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>
        <Stamp at={top} text="66x" size={170} color={GOLD} rot={-6} style={{ position: "relative", left: 0, right: 0 }} />
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 40, color: WHITE, lineHeight: 1.15, opacity: glow }}>BASE PRICE SE<br /><span style={{ color: GREEN }}>▲ 6483%</span></div>
      </div>
    </AbsoluteFill>
  );
};

const Record: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.record[0];
  const joonAt = a - 4;
  const pathAt = w(58, 21.29);
  const bar = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const rows = [
    { at: pathAt, name: "PATHIRANA", sub: "MI", cr: 28, color: MI.bg, head: "players/ipl/pathirana.png", pos: "50% 12%", zoom: 1.5, rank: 1 },
    { at: joonAt, name: "JOON", sub: "LSG · UNCAPPED", cr: 19.75, color: RED, head: "players/ipl/joon-lsg.png", pos: "50% 18%", zoom: 1.25, rank: 2 },
  ];
  const MAXW = 560;
  return (
    <AbsoluteFill>
      <Txt at={a - 8} size={34} font="sans" color={GOLD} style={{ top: 250, letterSpacing: 4 }}>IPL HISTORY KA</Txt>
      <Txt at={a - 8} size={104} style={{ top: 300 }}>SABSE MEHENGA</Txt>
      <Txt at={w(52, 18.95)} size={104} color={GOLD} style={{ top: 410, textShadow: `0 0 40px ${GOLD}66` }}>UNCAPPED PLAYER</Txt>
      <Txt at={a - 4} size={32} font="sans" color="rgba(255,255,255,0.8)" style={{ top: 620, letterSpacing: 3 }}>IPL 2027 AUCTION · TOP BUYS</Txt>
      <div style={{ position: "absolute", left: 60, right: 120, top: 690, display: "flex", flexDirection: "column", gap: 40 }}>
        {rows.map((r) => {
          const k = bar(r.at);
          return (
            <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 22, opacity: f >= r.at ? 1 : 0.15 }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 70, color: r.rank === 1 ? GOLD : WHITE, width: 70 }}>#{r.rank}</div>
              <Head src={r.head} size={150} at={r.at} pos={r.pos} zoom={r.zoom} ring={r.rank === 1 ? GOLD : RED} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 36, color: WHITE }}>{r.name} <span style={{ fontSize: 24, color: "rgba(255,255,255,0.7)" }}>{r.sub}</span></div>
                <div style={{ marginTop: 10, height: 62, width: MAXW * (r.cr / 28) * k, borderRadius: 12, background: `linear-gradient(90deg, ${r.color}, ${r.rank === 1 ? "#2F7BD8" : "#FF4D6A"})`, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 14, boxSizing: "border-box", boxShadow: "0 10px 26px rgba(0,0,0,0.4)" }}>
                  <span style={{ fontFamily: DISPLAY, fontSize: 44, color: WHITE, opacity: k > 0.8 ? 1 : 0, whiteSpace: "nowrap" }}>₹{r.cr} CR</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, right: 120, top: 1180, display: "flex", justifyContent: "center" }}>
        <Chip at={w(52, 18.95)} bg={`linear-gradient(90deg, ${GOLD}, ${GOLD2})`} color="#1A1030" size={40}>
          <Emoji name="rocket" size={56} at={w(52, 18.95)} /> RECORD: UNCAPPED #1
        </Chip>
      </div>
      <Txt at={pathAt} size={40} font="sans" color="rgba(255,255,255,0.85)" style={{ top: 1310 }}>Is auction mein sirf <span style={{ color: GOLD }}>Pathirana</span> aage</Txt>
    </AbsoluteFill>
  );
};

/** Semicircle gauge 0..250 with a needle that swings to `value`. */
const Gauge: React.FC<{ at: number; value: number; size: number }> = ({ at, value, size }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 22], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const v = value * k;
  const ang = -180 + (Math.min(v, 250) / 250) * 180;
  const r = size / 2 - 20;
  const cx = size / 2, cy = size / 2;
  const arc = (from: number, to: number) => {
    const p = (d: number) => [cx + r * Math.cos((d * Math.PI) / 180), cy + r * Math.sin((d * Math.PI) / 180)];
    const [x1, y1] = p(from); const [x2, y2] = p(to);
    return `M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`;
  };
  return (
    <svg width={size} height={size / 2 + 30} style={{ overflow: "visible" }}>
      <path d={arc(-180, -108)} stroke="rgba(255,255,255,0.25)" strokeWidth={30} fill="none" />
      <path d={arc(-106, -36)} stroke={GOLD} strokeOpacity={0.7} strokeWidth={30} fill="none" />
      <path d={arc(-34, 0)} stroke={GREEN} strokeWidth={30} fill="none" />
      <line x1={cx} y1={cy} x2={cx + (r - 30) * Math.cos((ang * Math.PI) / 180)} y2={cy + (r - 30) * Math.sin((ang * Math.PI) / 180)} stroke={WHITE} strokeWidth={10} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={18} fill={WHITE} />
      <text x={20} y={cy + 44} fill="rgba(255,255,255,0.6)" fontFamily={SANS} fontWeight={700} fontSize={22}>0</text>
      <text x={size - 20} y={cy + 44} textAnchor="end" fill="rgba(255,255,255,0.6)" fontFamily={SANS} fontWeight={700} fontSize={22}>250</text>
    </svg>
  );
};

const Stats: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.stats[0];
  const runs = w(66, 24.57);
  const sr = w(68, 25.68);
  const six = w(72, 27.21);
  const best = w(77, 29.08);
  const dots = Math.round(interpolate(f, [six, six + 20], [0, 34], clamp));
  const tile = (at: number): React.CSSProperties => ({ borderRadius: 24, background: "rgba(0,10,31,0.78)", border: `2px solid ${GOLD}44`, padding: "18px 24px", boxSizing: "border-box",
    opacity: interpolate(f, [at, at + 6], [0.15, 1], clamp), boxShadow: "0 16px 40px rgba(0,0,0,0.45)" });
  return (
    <AbsoluteFill>
      <Cut id="bat" at={a - 10} h={1200} x={-40} y={300} fade={72} style={{ opacity: 0.95 }} />
      <Txt at={a} size={34} font="sans" color={GOLD} style={{ top: 250, left: 420, textAlign: "left", letterSpacing: 3 }}>DPL 2026</Txt>
      <Txt at={a} size={30} font="sans" color="rgba(255,255,255,0.8)" style={{ top: 296, left: 420, textAlign: "left" }}>CENTRAL DELHI KINGS · <span style={{ color: WHITE }}>13 INNINGS</span></Txt>
      <div style={{ position: "absolute", left: 420, width: 540, top: 360, display: "flex", flexDirection: "column", gap: 20 }}>
        <div data-el="card" data-kind="content" style={tile(runs)}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: GOLD, letterSpacing: 3 }}>RUNS</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 110, color: WHITE, lineHeight: 1 }}><Count at={runs} until={runs + 18} to={327} /></div>
        </div>
        <div data-el="card" data-kind="content" style={{ ...tile(sr), display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ alignSelf: "flex-start", fontFamily: SANS, fontWeight: 800, fontSize: 24, color: GOLD, letterSpacing: 3 }}>STRIKE RATE</div>
          <Gauge at={sr} value={204.38} size={360} />
          <div style={{ fontFamily: DISPLAY, fontSize: 92, color: GREEN, lineHeight: 1, marginTop: -6, textShadow: `0 0 30px ${GREEN}66` }}><Count at={sr} until={w(70, 26.48)} to={204.38} dp={2} /></div>
        </div>
        <div data-el="card" data-kind="content" style={tile(six)}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: GOLD, letterSpacing: 3 }}>SIXES</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 110, color: WHITE, lineHeight: 1 }}>{dots}</div>
            </div>
            <Emoji name="fire" size={90} at={six} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
            {Array.from({ length: 34 }).map((_, i) => (
              <div key={i} style={{ width: 22, height: 22, borderRadius: 11, background: i < dots ? RED : "rgba(255,255,255,0.12)", boxShadow: i < dots ? `0 0 8px ${RED}` : "none" }} />
            ))}
          </div>
        </div>
      </div>
      <Stamp at={best} text="#1 IN DPL" size={86} color={GOLD} rot={-5} style={{ top: 1390 }} />
    </AbsoluteFill>
  );
};

const Risk: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.risk[0];
  const avg = w(85, 31.59);
  const sd = w(86, 32.32);
  const deb = w(95, 34.63);
  const tally = Math.round(interpolate(f, [sd, sd + 14], [0, 13], clamp));
  const row = (at: number): React.CSSProperties => ({ display: "flex", alignItems: "center", gap: 24, padding: "22px 28px", borderRadius: 22, background: "rgba(0,0,0,0.45)", border: `2px solid ${RED}88`,
    opacity: interpolate(f, [at, at + 6], [0, 1], clamp), transform: `translateX(${interpolate(f, [at, at + 8], [-60, 0], { ...clamp, easing: ease })}px)` });
  return (
    <AbsoluteFill>
      <Cut id="arms" at={a - 10} h={900} x={470} y={560} dim fade={70} />
      <div style={{ position: "absolute", left: 60, right: 120, top: 250, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <Txt at={a - 8} size={120} color={RED} style={{ position: "relative", left: 0, right: 0, textShadow: `0 0 40px ${RED}aa` }}>RED FLAGS</Txt>
        <Emoji name="eyes" size={100} at={a + 4} />
      </div>
      <div style={{ position: "absolute", left: 60, width: 640, top: 470, display: "flex", flexDirection: "column", gap: 26 }}>
        <div data-el="card" data-kind="content" style={row(w(83, 30.99))}>
          <div style={{ fontFamily: DISPLAY, fontSize: 64, color: RED }}>▼</div>
          <div>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, color: "rgba(255,255,255,0.75)", letterSpacing: 3 }}>AVERAGE</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 96, color: WHITE, lineHeight: 1 }}>{f >= avg ? "27.25" : "--"}</div>
          </div>
        </div>
        <div data-el="card" data-kind="content" style={{ ...row(sd), flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, color: "rgba(255,255,255,0.75)", letterSpacing: 3 }}>SINGLE-DIGIT SCORES</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 96, color: RED, lineHeight: 1 }}>5</span>
            <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: WHITE }}>of 13 innings</span>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            {Array.from({ length: 13 }).map((_, i) => (
              <div key={i} style={{ width: 34, height: 34, borderRadius: 8, background: i >= tally ? "rgba(255,255,255,0.1)" : i >= 8 ? RED : "rgba(255,255,255,0.75)" }} />
            ))}
          </div>
        </div>
        <div data-el="card" data-kind="content" style={row(w(90, 33.53))}>
          <div style={{ width: 70, height: 70, borderRadius: 35, background: RED, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 44, color: WHITE, flexShrink: 0, opacity: f >= deb ? 1 : 0.3 }}>✕</div>
          <div>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, color: "rgba(255,255,255,0.75)", letterSpacing: 3 }}>DELHI SENIOR DEBUT</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 78, color: WHITE, lineHeight: 1 }}>ABHI NAHI</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.verdict[0];
  const pulse = 1 + 0.035 * Math.sin((f - a) / 5);
  const opts = [
    { t: "MASTERSTROKE", e: "fire", at: w(103, 37.05), bg: `linear-gradient(160deg, #1E9E5A, #0E6B3B)` },
    { t: "OVERPAY", e: "money-wings", at: w(106, 38.71), bg: `linear-gradient(160deg, ${RED}, ${RED2})` },
  ];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: -40, right: -40, top: 250, textAlign: "center", fontFamily: DISPLAY, fontSize: 300, lineHeight: 1, color: "transparent", WebkitTextStroke: `3px rgba(245,183,10,0.3)` }}>₹19.75</div>
      <Cut id="lsg" at={a - 10} h={620} x={255} y={270} fade={78} />
      <LsgLogo at={a + 4} width={190} style={{ position: "absolute", left: 70, top: 300 }} />
      <Txt at={a - 4} size={80} style={{ top: 920 }}>LSG KA DAAV <Emoji name="think" size={80} at={w(99, 35.64)} style={{ verticalAlign: "middle" }} /></Txt>
      <div style={{ position: "absolute", left: 60, right: 120, top: 1050, display: "flex", justifyContent: "space-between" }}>
        {opts.map((o) => {
          const p = usePop(o.at);
          return (
            <div key={o.t} data-el="card" data-kind="content" style={{ width: 430, height: 230, borderRadius: 32, background: o.bg, border: "4px solid rgba(255,255,255,0.85)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
              opacity: p.o, transform: `scale(${p.s * (p.on ? pulse : 1)})`, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
              <Img src={staticFile(`emoji/${o.e}.png`)} style={{ width: 84, height: 84 }} />
              <div style={{ fontFamily: DISPLAY, fontSize: o.t.length > 8 ? 62 : 72, color: WHITE }}>{o.t}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, right: 120, top: 1320, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
        <Chip at={w(107, 39.42)} bg={`linear-gradient(90deg, ${GOLD}, ${GOLD2})`} color="#1A1030" size={44}>
          COMMENT KARO <Emoji name="point-down" size={56} at={w(107, 39.42)} />
        </Chip>
        <LogoMark at={w(111, 40.56)} size={120} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- reel */

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <MusicBed src="music/tension.wav" volume={0.08} total={durationInFrames} />

    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Bg />
      <Hook />
      <Flash at={w(14, 4.55)} color={GOLD} />
      <Sfx at={0} name="impact" />
      <Sfx at={w(7, 2.44)} name="pop" />
      <Sfx at={w(11, 3.6)} name="riser" />
      <Sfx at={w(14, 4.55)} name="boom" />
    </SceneBlock>

    <SceneBlock name="name" from={S.name[0]} to={S.name[1]}>
      <Bg />
      <Name />
      <Sfx at={S.name[0]} name="whoosh" />
      <Sfx at={w(19, 6.71)} name="impact" />
      <Sfx at={w(20, 7.24)} name="tick" />
      <Sfx at={w(22, 7.79)} name="tick" />
      <Sfx at={w(25, 8.72)} name="tick" />
      <Sfx at={w(27, 9.61)} name="tick" />
    </SceneBlock>

    <SceneBlock name="chart" from={S.chart[0]} to={S.chart[1]}>
      <Bg />
      <Chart />
      <Sfx at={S.chart[0]} name="whoosh" />
      <Sfx at={w(32, 12.16)} name="click" />
      <Sfx at={w(35, 13.04)} name="pop" />
      <Sfx at={w(37, 13.53)} name="pop" />
      <Sfx at={w(39, 14.12)} name="riser" />
      <Sfx at={w(45, 16.46)} name="boom" />
    </SceneBlock>

    <SceneBlock name="record" from={S.record[0]} to={S.record[1]}>
      <Bg />
      <Record />
      <Sfx at={S.record[0]} name="whoosh" />
      <Sfx at={w(49, 17.82)} name="rise" />
      <Sfx at={w(52, 18.95)} name="ding" />
      <Sfx at={w(58, 21.29)} name="rise" />
    </SceneBlock>

    <SceneBlock name="stats" from={S.stats[0]} to={S.stats[1]}>
      <Bg />
      <Stats />
      <Sfx at={S.stats[0]} name="whoosh" />
      <Sfx at={w(66, 24.57)} name="click" />
      <Sfx at={w(68, 25.68)} name="rise" />
      <Sfx at={w(72, 27.21)} name="tick" />
      <Sfx at={w(77, 29.08)} name="impact" />
    </SceneBlock>

    <SceneBlock name="risk" from={S.risk[0]} to={S.risk[1]}>
      <Bg mood="risk" />
      <Risk />
      <Sfx at={S.risk[0]} name="glitch" />
      <Sfx at={w(85, 31.59)} name="click" />
      <Sfx at={w(86, 32.32)} name="heartbeat" />
      <Sfx at={w(95, 34.63)} name="impact" />
    </SceneBlock>

    <SceneBlock name="verdict" from={S.verdict[0]} to={S.verdict[1]}>
      <Bg />
      <Verdict />
      <Sfx at={S.verdict[0]} name="whoosh" />
      <Sfx at={w(103, 37.05)} name="pop" />
      <Sfx at={w(106, 38.71)} name="pop" />
      <Sfx at={w(107, 39.42)} name="ding" />
    </SceneBlock>

    <Ticker />
    <Footer />
  </ReelFrame>
);
