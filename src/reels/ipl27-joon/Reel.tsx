// Reel "ipl27-joon" (@odds._.decoded): IPL 2027 auction, uncapped Siddharth Joon to LSG for ₹19.75 crore.
// Built on the IND vs SL ODI template (the page's best performer: 1.8K views): flat deep-blue gradient, big cut-outs that
// light up from dark, left-aligned Montserrat 900 headlines, small accent labels, white pills, a desk, clean stat graphics.
// LSG touches: the logo, LSG gold as the accent, LSG red for the bid/price highlights.
// Facts + sources: projects/ipl27-joon/script.md. Photos: user-supplied, cut out in public/players/ipl/joon-*.png.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ipl27-joon/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ipl27-joon/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const FONT = "Montserrat";
const WHITE = "#FFFFFF";
const ACC = "#FFC72C"; // LSG gold, used where the ODI reel used sky blue
const RED = "#E31C3D"; // LSG red
const GREEN = "#2BD46F";
const DIM = "rgba(255,255,255,0.22)";
const DEEP = "#0A2350";

const S = {
  hook: [0, w(15, 5.0)],
  name: [w(15, 5.0), w(29, 11.02)],
  bids: [w(29, 11.02), w(47, 16.9)],
  record: [w(47, 16.9), w(61, 22.57)],
  stats: [w(61, 22.57), w(79, 30.06)],
  risk: [w(79, 30.06), w(98, 35.43)],
  verdict: [w(98, 35.43), durationInFrames],
} as const;

/** 0 -> 1 over `len` frames from `at` (the "light turns on" reveal). */
const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};

/* ---------------------------------------------------------------- building blocks (ODI template) */

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #040D20 0%, #0A2350 35%, #123C80 70%, #1B4F9E 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(120deg, transparent 42%, rgba(255,255,255,0.05) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(227,28,61,0.16), transparent 60%)" }} />
    </AbsoluteFill>
  );
};

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>
    <span style={{ marginRight: 14 }}>ⓕ ◎ 𝕏</span>@odds._.decoded
  </div>
);

/** Text that is faint until its word, then full colour. */
const T: React.FC<{ at: number; size: number; color?: string; weight?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, size, color = WHITE, weight = 900, style, children }) => {
  const k = useK(at);
  return (
    <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.05, color, opacity: 0.22 + 0.78 * k, letterSpacing: -0.5, ...style }}>
      {children}
    </div>
  );
};

/** First name small (accent), LAST NAME big (white). */
const Name: React.FC<{ first: string; last: string; at: number; size?: number; align?: "left" | "center" | "right"; style?: React.CSSProperties }> = ({ first, last, at, size = 54, align = "center", style }) => {
  const k = useK(at);
  return (
    <div style={{ fontFamily: FONT, textAlign: align, opacity: 0.22 + 0.78 * k, ...style }}>
      <div style={{ fontWeight: 700, fontSize: size * 0.42, color: ACC, letterSpacing: 1 }}>{first.toUpperCase()}</div>
      <div style={{ fontWeight: 900, fontSize: size, color: WHITE, lineHeight: 1 }}>{last.toUpperCase()}</div>
    </div>
  );
};

// Face centre (x) and face top (y), as fractions of each cut-out, so every photo can be centred on the face.
const PHOTO: Record<string, { w: number; h: number; fx: number; fy: number }> = {
  lsg: { w: 888, h: 1407, fx: 444, fy: 209 },
  shh: { w: 1369, h: 2281, fx: 645, fy: 224 },
  arms: { w: 398, h: 640, fx: 223, fy: 56 },
  bat: { w: 957, h: 2287, fx: 540, fy: 151 },
};

/** Cut-out placed by its FACE: face centre at x = cx, face top at y = faceTop. Dark until `at`, then lights up. */
const Cut: React.FC<{ id: string; at: number; cx: number; faceTop: number; h: number; grey?: boolean; fade?: number; z?: number }> = ({ id, at, cx, faceTop, h, grey, fade = 74, z }) => {
  const k = useK(at, 10);
  const p = PHOTO[id];
  const sc = h / p.h;
  // the LSG photo is cut off at the shoulders, so it fades out in a soft oval instead of a straight line
  const mask = id === "lsg" ? "radial-gradient(ellipse 64% 88% at 50% 30%, #000 74%, transparent 100%)" : `linear-gradient(180deg, #000 ${fade}%, transparent 100%)`;
  return (
    <Img data-el="avatar" src={staticFile(`players/ipl/joon-${id}.png`)} style={{ position: "absolute", left: cx - p.fx * sc, top: faceTop - p.fy * sc, height: h, zIndex: z,
      filter: grey ? `grayscale(1) brightness(${0.16 + 0.5 * k})` : `brightness(${0.16 + 0.84 * k}) saturate(${k})`, transform: `scale(${0.985 + 0.015 * k})`, transformOrigin: "50% 100%",
      WebkitMaskImage: mask, maskImage: mask }} />
  );
};

/** Round headshot with a white ring, centred on the face; dark until `at`. */
const Head: React.FC<{ src: string; at: number; size: number; pos?: string; zoom?: number; grey?: boolean; style?: React.CSSProperties }> = ({ src, at, size, pos = "50% 20%", zoom = 1, grey, style }) => {
  const k = useK(at, 8);
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", border: `${Math.max(3, size / 30)}px solid ${WHITE}`, boxShadow: "0 12px 30px rgba(0,0,0,0.4)", boxSizing: "border-box", background: "radial-gradient(circle at 50% 35%, #1B4F9E, #061430)", flexShrink: 0, ...style }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: pos, filter: grey ? "grayscale(1) brightness(0.7)" : `brightness(${0.16 + 0.84 * k}) saturate(${k})` }} />
    </div>
  );
};

/** White pill with dark text; outlined until lit. */
const Pill: React.FC<{ at: number; text: React.ReactNode; top: number; bg?: string; color?: string }> = ({ at, text, top, bg = WHITE, color = "#0A2350" }) => {
  const k = useK(at);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center" }}>
      <div data-el="pill" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, padding: "12px 34px", borderRadius: 999, background: k > 0.5 ? bg : "rgba(255,255,255,0.08)", color: k > 0.5 ? color : DIM, border: `3px solid ${k > 0.5 ? bg : DIM}`, letterSpacing: 1, display: "inline-flex", alignItems: "center", gap: 12 }}>
        {text}
      </div>
    </div>
  );
};

const Emoji: React.FC<{ name: string; size: number }> = ({ name, size }) => <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, verticalAlign: "middle" }} />;

/** The desk from the ODI hook, with the LSG logo on its front. */
const Desk: React.FC<{ top: number; at: number }> = ({ top, at }) => {
  const k = useK(at, 10);
  return (
    <>
      <div style={{ position: "absolute", left: 50, width: 980, top, height: 70, borderRadius: 14, background: `linear-gradient(180deg, #2E6BC4, #1B4F9E)`, boxShadow: "0 18px 40px rgba(0,0,0,0.35)", zIndex: 3 }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8, background: `linear-gradient(90deg, ${RED}, ${ACC}, ${RED})`, borderRadius: "0 0 14px 14px" }} />
      </div>
      <div style={{ position: "absolute", left: 90, width: 900, top: top + 70, height: 250, background: "linear-gradient(180deg, #164389, #0C2A5E)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3 }}>
        <Img src={staticFile("logos/lsg.png")} style={{ width: 300, opacity: 0.3 + 0.7 * k, filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.5))" }} />
      </div>
    </>
  );
};

/** Simple counter. */
const useCount = (at: number, until: number, to: number, from = 0) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, until], [from, to], { ...clamp, easing: Easing.out(Easing.quad) });
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const price = w(11, 3.6);
  const sold = w(14, 4.55);
  const v = useCount(price, price + 14, 19.75, 0.3);
  return (
    <>
      <T at={-10} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>IPL AUCTION 2027 · UNCAPPED</T>
      <T at={-10} size={84} style={{ position: "absolute", left: 90, top: 294 }}>0 IPL MATCHES.</T>
      <T at={price} size={96} color={ACC} style={{ position: "absolute", left: 90, top: 390, letterSpacing: -2 }}>{f >= price ? `₹${v.toFixed(2)} CRORE!` : "₹?? CRORE"}</T>
      <Cut id="lsg" at={-6} cx={540} faceTop={640} h={720} />
      <Desk top={1150} at={w(7, 2.44)} />
      {f >= sold ? (
        <div style={{ position: "absolute", right: 150, top: 1090, zIndex: 4, transform: `rotate(-8deg) scale(${interpolate(f, [sold, sold + 5, sold + 9], [2, 0.92, 1], clamp)})`, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: WHITE, background: RED, padding: "6px 30px", borderRadius: 14, boxShadow: "0 12px 30px rgba(0,0,0,0.45)", letterSpacing: 3 }}>SOLD</div>
      ) : null}
    </>
  );
};

const NameScene: React.FC = () => {
  const a = S.name[0];
  const rows = [
    { at: w(20, 7.24), t: "DELHI", s: "Home state" },
    { at: w(22, 7.79), t: "20 YEARS OLD", s: "Born 11 Aug 2006" },
    { at: w(25, 8.72), t: "LEFT-HAND BAT", s: "Big-hitting opener" },
    { at: w(27, 9.61), t: "WICKETKEEPER", s: "Keeps + opens" },
  ];
  return (
    <>
      <T at={a - 6} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>NAAM YAAD RAKHNA</T>
      <Name first="Siddharth" last="Joon" at={w(18, 6.0) - 6} size={150} align="left" style={{ position: "absolute", left: 86, top: 300 }} />
      <Cut id="shh" at={w(18, 6.0) - 6} cx={760} faceTop={560} h={1150} />
      <div style={{ position: "absolute", left: 0, top: 560, width: 620, height: 840, background: "linear-gradient(90deg, rgba(4,13,32,0.85) 40%, rgba(4,13,32,0.0))", WebkitMaskImage: "linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent)", maskImage: "linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent)" }} />
      {rows.map((r, i) => (
        <div key={r.t} style={{ position: "absolute", left: 90, width: 460, top: 640 + i * 175, borderBottom: "2px solid rgba(255,255,255,0.18)", paddingBottom: 14 }}>
          <T at={r.at} size={50}>{r.t}</T>
          <T at={r.at} size={26} weight={700} color={ACC} style={{ marginTop: 6 }}>{r.s}</T>
        </div>
      ))}
    </>
  );
};

const Bids: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.bids[0];
  const base = w(32, 12.16);
  const dc = w(35, 13.04);
  const lsg = w(37, 13.53);
  const go = w(39, 14.12);
  const top = w(45, 16.46);
  const k = interpolate(f, [go, top], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const price = 0.3 + (19.75 - 0.3) * k;
  const BAR_H = 520;
  const kb = useK(top, 8);
  return (
    <>
      <T at={a - 6} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>AUCTION ROOM</T>
      <T at={a - 6} size={84} style={{ position: "absolute", left: 90, top: 292 }}>BIDDING WAR</T>
      {/* DC vs LSG cards */}
      <div style={{ position: "absolute", left: 90, right: 120, top: 420, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {[
          { at: dc, code: "DC", label: "DELHI CAPITALS", bg: "radial-gradient(circle at 35% 30%, #2D5FC4, #0E2C6E)" },
          { at: lsg, code: "LSG", label: "LUCKNOW", bg: "radial-gradient(circle at 35% 30%, #fff, #E8ECF5)" },
        ].map((t, i) => (
          <React.Fragment key={t.code}>
            {i === 1 ? <T at={lsg} size={64} color={ACC}>VS</T> : null}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: 0.3 + 0.7 * useK(t.at) }}>
              <div style={{ width: 170, height: 170, borderRadius: "50%", border: `6px solid ${t.code === "LSG" ? ACC : WHITE}`, background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", overflow: "hidden" }}>
                {t.code === "LSG" ? <Img src={staticFile("logos/lsg.png")} style={{ width: 140 }} /> : <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: WHITE }}>DC</span>}
              </div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color: WHITE }}>{t.label}</div>
            </div>
          </React.Fragment>
        ))}
      </div>
      {/* bar graph: base vs sold */}
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 860, top: 720, height: BAR_H + 120 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: BAR_H, height: 3, background: "rgba(255,255,255,0.4)" }} />
        {/* base bar */}
        <div style={{ position: "absolute", left: 40, width: 220, bottom: 120, height: Math.max(8, BAR_H * (0.3 / 19.75)), background: WHITE, borderRadius: "10px 10px 0 0", opacity: 0.3 + 0.7 * useK(base) }} />
        <T at={base} size={64} style={{ position: "absolute", left: 40, width: 220, top: BAR_H - 90, textAlign: "center" }}>₹30 L</T>
        <T at={base} size={26} weight={800} color={ACC} style={{ position: "absolute", left: 40, width: 220, top: BAR_H + 16, textAlign: "center" }}>BASE PRICE</T>
        {/* sold bar grows */}
        <div style={{ position: "absolute", left: 470, width: 260, bottom: 120, height: Math.max(8, BAR_H * (price / 19.75)) * (f >= go ? 1 : 0), background: `linear-gradient(180deg, ${ACC}, ${RED})`, borderRadius: "10px 10px 0 0", boxShadow: `0 0 ${40 * kb}px ${ACC}` }} />
        <div style={{ position: "absolute", left: 400, width: 400, bottom: 130 + BAR_H * (price / 19.75), textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 70, color: WHITE, opacity: f >= go ? 1 : 0, letterSpacing: -1 }}>₹{price.toFixed(2)} CR</div>
        <T at={go} size={26} weight={800} color={ACC} style={{ position: "absolute", left: 470, width: 260, top: BAR_H + 16, textAlign: "center" }}>SOLD TO LSG</T>
      </div>
      <Pill at={top} top={1400} bg={GREEN} color="#04210F" text={<>66x · ▲ 6483%</>} />
    </>
  );
};

const Record: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.record[0];
  const pathAt = w(58, 21.29);
  const rows = [
    { at: pathAt, src: "players/ipl/pathirana.png", pos: "50% 10%", zoom: 1.6, first: "Matheesha", last: "Pathirana", team: "MI", cr: 28, color: "#2F7BD8" },
    { at: a, src: "players/ipl/joon-lsg.png", pos: "50% 14%", zoom: 1.5, first: "Siddharth", last: "Joon", team: "LSG · UNCAPPED", cr: 19.75, color: ACC },
  ];
  return (
    <>
      <T at={a - 6} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>IPL HISTORY KA</T>
      <T at={a - 6} size={84} style={{ position: "absolute", left: 90, top: 292 }}>SABSE MEHENGA</T>
      <T at={w(52, 18.95)} size={76} color={ACC} style={{ position: "absolute", left: 90, top: 384 }}>UNCAPPED PLAYER</T>
      <T at={a} size={26} weight={800} color="rgba(255,255,255,0.75)" style={{ position: "absolute", left: 90, top: 540, letterSpacing: 2 }}>IPL 2027 AUCTION · TOP 2 BUYS</T>
      {rows.map((r, i) => {
        const k = interpolate(f, [r.at, r.at + 18], [0, 1], { ...clamp, easing: ease });
        return (
          <div key={r.last} data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 600 + i * 300, height: 260, borderRadius: 22, background: "rgba(10,35,80,0.6)", border: "2px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", gap: 28, padding: "0 30px", boxSizing: "border-box", opacity: 0.35 + 0.65 * useK(r.at) }}>
            <Head src={r.src} at={r.at} size={180} pos={r.pos} zoom={r.zoom} />
            <div style={{ flex: 1 }}>
              <Name first={r.first} last={r.last} at={r.at} size={56} align="left" />
              <div style={{ marginTop: 14, height: 46, width: `${(r.cr / 28) * 100 * k}%`, borderRadius: 10, background: r.color, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 14, boxSizing: "border-box" }}>
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: "#061430", opacity: k > 0.85 ? 1 : 0, whiteSpace: "nowrap" }}>₹{r.cr} CR</span>
              </div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: ACC, marginTop: 8 }}>#{i + 1} · {r.team}</div>
            </div>
          </div>
        );
      })}
      <Pill at={pathAt} top={1230} text="SIRF PATHIRANA AAGE" />
    </>
  );
};

const Stats: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.stats[0];
  const runs = w(66, 24.57);
  const sr = w(68, 25.68);
  const six = w(72, 27.21);
  const best = w(77, 29.08);
  const nRuns = Math.round(useCount(runs, runs + 20, 327));
  const nSr = useCount(sr, w(70, 26.48), 204.38);
  const dots = Math.round(interpolate(f, [six, six + 20], [0, 34], clamp));
  const bar = (at: number, frac: number) => interpolate(f, [at, at + 18], [0, frac], { ...clamp, easing: ease });
  return (
    <>
      <T at={a - 6} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>DPL 2026 · CENTRAL DELHI KINGS</T>
      <div style={{ position: "absolute", left: 90, top: 300, display: "flex", alignItems: "baseline", gap: 22 }}>
        <T at={runs} size={230} style={{ letterSpacing: -8 }}>{nRuns}</T>
        <T at={runs} size={64} color={ACC}>RUNS</T>
      </div>
      <T at={w(64, 23.86)} size={30} weight={800} color="rgba(255,255,255,0.8)" style={{ position: "absolute", left: 96, top: 545 }}>IN 13 INNINGS</T>
      {/* strike rate bar (scale 0-250) */}
      <div style={{ position: "absolute", left: 90, width: 540, top: 640 }}>
        <T at={sr} size={26} weight={800} color={ACC}>STRIKE RATE</T>
        <T at={sr} size={120} color={GREEN} style={{ letterSpacing: -4 }}>{nSr.toFixed(2)}</T>
        <div style={{ height: 16, borderRadius: 8, background: "rgba(255,255,255,0.15)", marginTop: 6 }}>
          <div style={{ width: `${bar(sr, 204.38 / 250) * 100}%`, height: "100%", borderRadius: 8, background: GREEN }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 700, fontSize: 20, color: "rgba(255,255,255,0.55)", marginTop: 6 }}><span>0</span><span>100</span><span>200</span></div>
      </div>
      {/* sixes */}
      <div style={{ position: "absolute", left: 90, width: 540, top: 960 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <T at={six} size={120} style={{ letterSpacing: -4 }}>{dots}</T>
          <T at={six} size={50} color={ACC}>SIXES</T>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginTop: 8 }}>
          {Array.from({ length: 34 }).map((_, i) => (
            <div key={i} style={{ width: 26, height: 26, borderRadius: "50%", background: i < dots ? WHITE : "rgba(255,255,255,0.15)", boxShadow: i < dots ? "inset -5px -4px 0 rgba(0,0,0,0.15)" : "none" }} />
          ))}
        </div>
      </div>
      <Cut id="bat" at={a - 6} cx={830} faceTop={420} h={1180} fade={70} />
      <Pill at={best} top={1300} text={<>#1 · MOST SIXES IN DPL <Emoji name="fire" size={44} /></>} />
    </>
  );
};

const Risk: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.risk[0];
  const avg = w(83, 30.99);
  const sd = w(86, 32.32);
  const deb = w(90, 33.53);
  const tally = Math.round(interpolate(f, [sd, sd + 14], [0, 13], clamp));
  const k = useK(a - 4);
  return (
    <>
      <T at={a - 6} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>PAR SACH BHI SUNO</T>
      <T at={a - 6} size={84} color={RED} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center" }}>RED FLAGS</T>
      {/* white "report" card from the ODI template */}
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 110, width: 780, top: 430, height: 900, borderRadius: 26, background: WHITE, boxShadow: "0 24px 60px rgba(0,0,0,0.45)", padding: 36, boxSizing: "border-box", opacity: 0.4 + 0.6 * k }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Head src="players/ipl/joon-arms.png" at={a} size={150} pos="56% 10%" zoom={1.6} grey style={{ border: `6px solid ${RED}` }} />
          <div>
            <div style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 22, color: WHITE, background: RED, borderRadius: 999, padding: "6px 18px" }}>RISK REPORT</div>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, color: "#061430", marginTop: 8 }}>JOON</div>
          </div>
        </div>
        {[
          { at: avg, label: "AVERAGE", value: "27.25", sub: "SR 204, par average sirf 27" },
          { at: sd, label: "SINGLE-DIGIT SCORES", value: "5 / 13", sub: "innings mein" },
          { at: deb, label: "DELHI SENIOR DEBUT", value: "ABHI NAHI", sub: "IPL matches: 0" },
        ].map((r, i) => (
          <div key={r.label} style={{ marginTop: i ? 22 : 34, paddingBottom: 18, borderBottom: i < 2 ? "2px solid #E3E8F2" : "none", opacity: 0.25 + 0.75 * interpolate(f, [r.at, r.at + 8], [0, 1], clamp) }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: "#5A6B8C", letterSpacing: 2 }}>{r.label}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 76, color: RED, letterSpacing: -2 }}>▼ {r.value}</span>
            </div>
            {i === 1 ? (
              <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                {Array.from({ length: 13 }).map((_, j) => (
                  <div key={j} style={{ width: 36, height: 36, borderRadius: 8, background: j >= tally ? "#E3E8F2" : j >= 8 ? RED : "#1B4F9E" }} />
                ))}
              </div>
            ) : (
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "#1B4F9E" }}>{r.sub}</div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.verdict[0];
  const m = w(103, 37.05);
  const o = w(106, 38.71);
  const pulse = 1 + 0.03 * Math.sin((f - a) / 5);
  return (
    <>
      <T at={a - 6} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>₹19.75 CRORE KA DAAV</T>
      <T at={a - 6} size={84} style={{ position: "absolute", left: 90, top: 292 }}>MASTERSTROKE</T>
      <T at={o} size={84} color={ACC} style={{ position: "absolute", left: 90, top: 380 }}>YA OVERPAY?</T>
      <Cut id="lsg" at={a - 6} cx={540} faceTop={600} h={620} />
      <div style={{ position: "absolute", left: 60, right: 120, top: 1020, height: 140, background: "linear-gradient(180deg, rgba(18,60,128,0), #123C80 70%)" }} />
      <div style={{ position: "absolute", left: 90, right: 150, top: 1080, display: "flex", justifyContent: "space-between" }}>
        {[
          { at: m, t: "MASTERSTROKE", e: "fire", bg: WHITE, c: "#0A2350" },
          { at: o, t: "OVERPAY", e: "money-wings", bg: RED, c: WHITE },
        ].map((b) => {
          const k = useK(b.at);
          return (
            <div key={b.t} data-el="card" data-kind="content" style={{ width: 400, height: 160, borderRadius: 26, background: k > 0.5 ? b.bg : "rgba(255,255,255,0.08)", border: `3px solid ${k > 0.5 ? b.bg : DIM}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "0 16px", boxSizing: "border-box",
              transform: `scale(${k > 0.5 ? pulse : 1})`, boxShadow: k > 0.5 ? "0 18px 40px rgba(0,0,0,0.4)" : "none" }}>
              <Img src={staticFile(`emoji/${b.e}.png`)} style={{ width: 52, height: 52, opacity: 0.3 + 0.7 * k }} />
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: b.t.length > 8 ? 34 : 48, color: k > 0.5 ? b.c : DIM }}>{b.t}</span>
            </div>
          );
        })}
      </div>
      <Pill at={w(107, 39.42)} top={1290} text={<>COMMENT BELOW <Emoji name="point-down" size={44} /></>} />
      <T at={w(111, 40.56)} size={30} weight={800} color={ACC} style={{ position: "absolute", left: 60, right: 120, top: 1400, textAlign: "center" }}>FOLLOW @odds._.decoded</T>
    </>
  );
};

/* ---------------------------------------------------------------- reel */

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <div style={{ position: "absolute", right: 48, top: 40 }}>
      <LogoMark at={-30} size={110} />
    </div>
    <Footer />
    <MusicBed src="music/pulse.wav" volume={0.07} total={durationInFrames} />

    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Hook />
      <Sfx at={0} name="whoosh" />
      <Sfx at={w(7, 2.44)} name="click" />
      <Sfx at={w(11, 3.6)} name="riser" />
      <Sfx at={w(14, 4.55)} name="impact" />
    </SceneBlock>

    <SceneBlock name="name" from={S.name[0]} to={S.name[1]}>
      <NameScene />
      <Sfx at={S.name[0]} name="whoosh" />
      <Sfx at={w(18, 6.0)} name="impact" />
      <Sfx at={w(20, 7.24)} name="click" />
      <Sfx at={w(22, 7.79)} name="click" />
      <Sfx at={w(25, 8.72)} name="click" />
      <Sfx at={w(27, 9.61)} name="click" />
    </SceneBlock>

    <SceneBlock name="bids" from={S.bids[0]} to={S.bids[1]}>
      <Bids />
      <Sfx at={S.bids[0]} name="whoosh" />
      <Sfx at={w(32, 12.16)} name="click" />
      <Sfx at={w(35, 13.04)} name="click" />
      <Sfx at={w(37, 13.53)} name="click" />
      <Sfx at={w(39, 14.12)} name="riser" />
      <Sfx at={w(45, 16.46)} name="impact" />
    </SceneBlock>

    <SceneBlock name="record" from={S.record[0]} to={S.record[1]}>
      <Record />
      <Sfx at={S.record[0]} name="whoosh" />
      <Sfx at={w(52, 18.95)} name="impact" />
      <Sfx at={w(58, 21.29)} name="click" />
    </SceneBlock>

    <SceneBlock name="stats" from={S.stats[0]} to={S.stats[1]}>
      <Stats />
      <Sfx at={S.stats[0]} name="whoosh" />
      <Sfx at={w(66, 24.57)} name="click" />
      <Sfx at={w(68, 25.68)} name="rise" />
      <Sfx at={w(72, 27.21)} name="click" />
      <Sfx at={w(77, 29.08)} name="pop" />
    </SceneBlock>

    <SceneBlock name="risk" from={S.risk[0]} to={S.risk[1]}>
      <Risk />
      <Sfx at={S.risk[0]} name="whoosh" />
      <Sfx at={w(83, 30.99)} name="click" />
      <Sfx at={w(86, 32.32)} name="click" />
      <Sfx at={w(90, 33.53)} name="impact" />
    </SceneBlock>

    <SceneBlock name="verdict" from={S.verdict[0]} to={S.verdict[1]}>
      <Verdict />
      <Sfx at={S.verdict[0]} name="rise" />
      <Sfx at={w(103, 37.05)} name="pop" />
      <Sfx at={w(106, 38.71)} name="pop" />
      <Sfx at={w(107, 39.42)} name="ding" />
    </SceneBlock>
  </ReelFrame>
);
