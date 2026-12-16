// Reel "ipl27-pathirana" (@odds._.decoded): IPL 2027 auction, Pathirana to MI for a record ₹28 crore.
// Auction-hall look: navy + gold, spotlights, team badges as bidders, gold price ticker, hammer + SOLD stamp.
// Facts and sources: projects/ipl27-pathirana/script.md. Photos: official Cricbuzz headshots (public/players/ipl).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { DISPLAY, FONTS } from "../../fonts";
import { timing } from "../../timing";
import words from "../../../public/reels/ipl27-pathirana/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ipl27-pathirana/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
const SANS = FONTS.Montserrat;

const GOLD = "#F7C948";
const GOLD2 = "#FFE08A";
const RED = "#E5243B";
const WHITE = "#FFFFFF";
const MI = { code: "MI", bg: "#004BA0", fg: "#F2C14E" };
const CSK = { code: "CSK", bg: "#F9CD05", fg: "#0B2E73" };
const PBKS = { code: "PBKS", bg: "#DD1F2D", fg: "#FFFFFF" };
const DC = { code: "DC", bg: "#17479E", fg: "#EF1B23" };
const KKR = { code: "KKR", bg: "#3A225D", fg: "#F2C14E" };
type Team = typeof MI;

const S = {
  hook: [0, w(10, 4.44)],
  name: [w(10, 4.44), w(18, 8.58)],
  bids: [w(18, 8.58), w(35, 15.48)],
  sold: [w(35, 15.48), w(49, 20.74)],
  record: [w(49, 20.74), w(58, 24.14)],
  twist: [w(58, 24.14), w(77, 30.12)],
  boult: [w(77, 30.12), w(93, 36.16)],
  cta: [w(93, 36.16), durationInFrames],
} as const;

const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};
/** Pop-in with a little overshoot. */
const usePop = (at: number) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [at, at + 6, at + 11], [0.6, 1.08, 1], clamp);
  const o = interpolate(f, [at, at + 4], [0, 1], clamp);
  return { s, o, on: f >= at };
};

/* ---------------------------------------------------------------- building blocks */

/** Auction hall: deep navy-violet, two sweeping spotlights, rising gold dust, a coloured floor glow. */
const AuctionBg: React.FC<{ glow?: string }> = ({ glow = "rgba(247,201,72,0.22)" }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 40) * 6;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #05071A 0%, #0D0F33 45%, #1A0F3C 100%)", overflow: "hidden" }}>
      {[-1, 1].map((side) => (
        <div key={side} style={{ position: "absolute", top: -200, left: side < 0 ? -160 : 640, width: 600, height: 2300,
          background: "linear-gradient(180deg, rgba(255,236,170,0.20), rgba(255,236,170,0.0) 75%)",
          clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)", transformOrigin: "50% 0",
          transform: `rotate(${side * (18 + sway * side)}deg)`, filter: "blur(6px)" }} />
      ))}
      {Array.from({ length: 34 }).map((_, i) => {
        const x = random(`x${i}`) * 1080;
        const sp = 0.6 + random(`s${i}`) * 1.4;
        const y = 1920 - ((f * sp * 3 + random(`y${i}`) * 1920) % 2000);
        const r = 2 + random(`r${i}`) * 4;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: r,
          background: GOLD2, opacity: 0.25 + 0.35 * random(`o${i}`), boxShadow: `0 0 ${r * 3}px ${GOLD}` }} />;
      })}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 35% at 50% 100%, ${glow}, transparent 70%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/** "IPL AUCTION 2027 · LIVE" bar that stays on top of every scene. */
const LiveBar: React.FC = () => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 15) % 2 === 0 ? 1 : 0.3;
  return (
    <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 40,
        background: "rgba(10,12,40,0.75)", border: `2px solid ${GOLD}`, fontFamily: SANS, fontWeight: 800, fontSize: 28,
        color: GOLD, letterSpacing: 3 }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: RED, opacity: blink, boxShadow: `0 0 10px ${RED}` }} />
        IPL AUCTION 2027
      </div>
    </div>
  );
};

// Where each cut-out ends (fraction of its 1000 px canvas): the photo fades out just above that line.
const CUT_END: Record<string, number> = { pathirana: 1.0, pant: 1.0, boult: 0.838 };

/** Official headshot in a gold-ringed circle; the bottom fades into the team colour. */
const Photo: React.FC<{ id: string; size: number; at: number; ring?: string; fill?: string; gray?: boolean; style?: React.CSSProperties }> = ({ id, size, at, ring = GOLD, fill = "#1B2A6B", gray, style }) => {
  const p = usePop(at);
  const sc = (0.47 * size) / 300;
  const end = (CUT_END[id] ?? 0.7) * 100;
  const mask = `linear-gradient(180deg, #000 ${end - 9}%, transparent ${end - 0.5}%)`;
  return (
    <div style={{ width: size, height: size, borderRadius: size, padding: 8, boxSizing: "border-box",
      background: `linear-gradient(160deg, ${ring}, ${GOLD2} 45%, ${ring})`, boxShadow: `0 0 50px ${ring}55, 0 20px 50px rgba(0,0,0,0.55)`,
      opacity: p.o, transform: `scale(${p.s})`, flexShrink: 0, ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: size, overflow: "hidden",
        background: `radial-gradient(circle at 50% 35%, ${fill}, #070A22 80%)` }}>
        <Img src={staticFile(`players/ipl/${id}.png`)} style={{ position: "absolute", width: 1000 * sc, height: 1000 * sc,
          left: (size - 16) / 2 - 500 * sc, top: (size - 16) * 0.17 - 170 * sc, filter: gray ? "grayscale(1) brightness(0.7)" : undefined,
          WebkitMaskImage: mask, maskImage: mask }} />
      </div>
    </div>
  );
};

/** Team badge in team colours (code text, not the trademarked logo). `out` dims it as a bidder who dropped out. */
const Badge: React.FC<{ team: Team; at: number; size?: number; out?: number; win?: number }> = ({ team, at, size = 180, out, win }) => {
  const f = useCurrentFrame();
  const p = usePop(at);
  const dim = out !== undefined ? interpolate(f, [out, out + 8], [1, 0.5], clamp) : 1;
  const glow = win !== undefined ? interpolate(f, [win, win + 8], [0, 1], clamp) : 0;
  const lit = f >= at;
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.24, background: lit ? team.bg : "rgba(255,255,255,0.08)",
      border: `5px solid ${lit ? (glow > 0 ? GOLD : "rgba(255,255,255,0.85)") : "rgba(255,255,255,0.18)"}`, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: size * (team.code.length > 3 ? 0.3 : 0.38),
      color: lit ? team.fg : "rgba(255,255,255,0.25)", letterSpacing: 1, opacity: lit ? p.o * dim : 1,
      transform: `scale(${lit ? p.s * (1 + 0.08 * glow) : 1})`, filter: out !== undefined && f >= out ? "grayscale(0.8)" : undefined,
      boxShadow: lit ? `0 14px 34px rgba(0,0,0,0.5), 0 0 ${60 * glow}px ${GOLD}` : "none", flexShrink: 0, position: "relative" }}>
      {team.code}
      {out !== undefined && f >= out ? (
        <div style={{ position: "absolute", bottom: -46, fontFamily: SANS, fontWeight: 800, fontSize: 26, color: "#ff8a96", letterSpacing: 2 }}>OUT</div>
      ) : null}
    </div>
  );
};

const Txt: React.FC<{ at: number; size: number; color?: string; font?: "display" | "sans"; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, size, color = WHITE, font = "display", style, children }) => {
  const k = useK(at, 7);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, textAlign: "center", fontFamily: font === "display" ? DISPLAY : SANS,
      fontWeight: font === "sans" ? 800 : 400, fontSize: size, lineHeight: 1.08, color, opacity: k,
      transform: `translateY(${(1 - k) * 24}px)`, textShadow: "0 4px 24px rgba(0,0,0,0.6)", ...style }}>
      {children}
    </div>
  );
};

/** Gold price with a glow. If `from` is set, counts up from `from` to `to` between at and until. */
const Price: React.FC<{ at: number; to: number; from?: number; until?: number; size: number; top: number; color?: string; suffix?: string }> = ({ at, to, from, until, size, top, color = GOLD, suffix = "CR" }) => {
  const f = useCurrentFrame();
  const p = usePop(at);
  const v = from === undefined ? to : interpolate(f, [at, until ?? at + 30], [from, to], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const shown = Number.isInteger(to) ? Math.round(v).toString() : v.toFixed(1);
  if (!p.on) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 1,
      color, opacity: p.o, transform: `scale(${p.s})`, textShadow: `0 0 40px ${color}88, 0 6px 0 rgba(0,0,0,0.35)` }}>
      ₹{shown} <span style={{ fontSize: size * 0.55 }}>{suffix}</span>
    </div>
  );
};

/** Big rotated red SOLD stamp that slams in. */
const Stamp: React.FC<{ at: number; text?: string; top: number; size?: number; color?: string; rot?: number }> = ({ at, text = "SOLD", top, size = 150, color = RED, rot = -12 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 5, at + 9], [2.4, 0.92, 1], clamp);
  const o = interpolate(f, [at, at + 3], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: size, color, padding: "0 36px", border: `10px solid ${color}`, borderRadius: 24,
        transform: `rotate(${rot}deg) scale(${s})`, opacity: o, background: "rgba(10,0,10,0.35)", letterSpacing: 6,
        boxShadow: `0 0 40px ${color}66`, textShadow: `0 0 20px ${color}88` }}>{text}</div>
    </div>
  );
};

const Emoji: React.FC<{ name: string; at: number; size: number; style?: React.CSSProperties }> = ({ name, at, size, style }) => {
  const p = usePop(at);
  if (!p.on) return null;
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ position: "absolute", width: size, height: size, opacity: p.o, transform: `scale(${p.s})`, ...style }} />;
};

const Chip: React.FC<{ at: number; top: number; children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ at, top, children, bg = "rgba(255,255,255,0.1)", color = WHITE, size = 40 }) => {
  const p = usePop(at);
  if (!p.on) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "14px 32px", borderRadius: 18, background: bg, border: "2px solid rgba(255,255,255,0.25)", fontFamily: SANS,
        fontWeight: 800, fontSize: size, color, letterSpacing: 1, opacity: p.o, transform: `scale(${p.s})`, whiteSpace: "nowrap",
        display: "flex", alignItems: "center", gap: 14 }}>{children}</div>
    </div>
  );
};

/** Hammer that swings down and hits at `hit`. */
const Hammer: React.FC<{ at: number; hit: number; style?: React.CSSProperties }> = ({ at, hit, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const lift = Math.max(at + 1, hit - 4);
  const rot = interpolate(f, [at, lift, hit, hit + 4], [-10, -55, 25, 15], clamp);
  return <Img src={staticFile("emoji/hammer.png")} style={{ position: "absolute", width: 170, height: 170, transformOrigin: "80% 80%", transform: `rotate(${rot}deg)`, ...style }} />;
};

const Flash: React.FC<{ at: number; color?: string }> = ({ at, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 2, at + 9], [0, 0.55, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o }} /> : null;
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const hit = w(8, 2.94);
  const shake = f >= hit && f < hit + 7 ? Math.sin((f - hit) * 1.6) * 7 * (1 - (f - hit) / 7) : 0; // short, settling shake on SOLD
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
      <Txt at={-12} size={44} font="sans" color={GOLD2} style={{ top: 250, letterSpacing: 4 }}>IPL HISTORY KA</Txt>
      <Txt at={-12} size={118} style={{ top: 300 }}>SABSE MEHENGA</Txt>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center" }}>
        <Photo id="pathirana" size={560} at={-12} />
      </div>
      <Price at={-12} to={28} size={230} top={1060} />
      <Chip at={w(2, 0.52)} top={1330} bg="rgba(229,36,59,0.25)" size={38}>
        PICHLE SEASON: SIRF 1 MATCH <Img src={staticFile("emoji/flushed.png")} style={{ width: 52, height: 52 }} />
      </Chip>
      <Stamp at={w(8, 2.94)} top={560} />
    </AbsoluteFill>
  );
};

const Name: React.FC = () => {
  const a = S.name[0];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center" }}>
        <Photo id="pathirana" size={600} at={a} />
      </div>
      <Txt at={a} size={66} font="sans" color={GOLD2} style={{ top: 940, letterSpacing: 2 }}>MATHEESHA</Txt>
      <Txt at={a + 4} size={150} style={{ top: 1010 }}>PATHIRANA</Txt>
      <Chip at={a + 10} top={1200} size={34}>
        <Img src={staticFile("emoji/flag-lk.png")} style={{ width: 46, height: 46 }} /> SRI LANKA · FAST BOWLER · 23
      </Chip>
      <Chip at={w(15, 6.86)} top={1310} bg={`linear-gradient(90deg, ${GOLD}, ${GOLD2})`} color="#1A1030" size={38}>
        #1 MOST EXPENSIVE IN IPL HISTORY
      </Chip>
    </AbsoluteFill>
  );
};

const Bids: React.FC = () => {
  const a = S.bids[0];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center" }}>
        <Photo id="pathirana" size={380} at={a} />
      </div>
      <Txt at={a} size={40} font="sans" color="rgba(255,255,255,0.75)" style={{ top: 680, letterSpacing: 4 }}>BASE PRICE</Txt>
      <Price at={w(21, 9.6)} to={2} size={150} top={730} />
      <Txt at={w(23, 10.6)} size={40} font="sans" color={GOLD2} style={{ top: 930, letterSpacing: 4 }}>BIDDERS</Txt>
      <div style={{ position: "absolute", left: 90, right: 150, top: 1000, display: "flex", justifyContent: "space-between" }}>
        <Badge team={CSK} at={w(24, 10.8)} size={180} />
        <Badge team={MI} at={w(27, 11.84)} size={180} />
        <Badge team={PBKS} at={w(28, 12.66)} size={180} />
        <Badge team={DC} at={w(30, 13.56)} size={180} />
      </div>
      <Chip at={w(31, 14.26)} top={1290} bg="rgba(229,36,59,0.3)" size={46}>
        CHAAR TEAMS KI JUNG! <Img src={staticFile("emoji/swords.png")} style={{ width: 58, height: 58 }} />
      </Chip>
    </AbsoluteFill>
  );
};

const Sold: React.FC = () => {
  const a = S.sold[0];
  const hit = w(41, 17.72);
  const soldAt = w(47, 19.84);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 150, right: 150, top: 270, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Badge team={MI} at={a} size={210} win={soldAt} />
        <div style={{ fontFamily: DISPLAY, fontSize: 90, color: WHITE, opacity: 0.85 }}>VS</div>
        <Badge team={DC} at={a} size={210} out={w(40, 17.62)} />
      </div>
      <Txt at={a} size={40} font="sans" color="rgba(255,255,255,0.75)" style={{ top: 620, letterSpacing: 4 }}>CURRENT BID</Txt>
      <Price at={a} from={2} to={28} until={soldAt} size={250} top={680} />
      <Hammer at={w(38, 16.5)} hit={hit} style={{ left: 760, top: 940 }} />
      <Stamp at={soldAt} top={960} size={140} />
      <Chip at={soldAt + 6} top={1240} bg={MI.bg} color={MI.fg} size={44}>TO MUMBAI INDIANS</Chip>
    </AbsoluteFill>
  );
};

const Record: React.FC = () => {
  const f = useCurrentFrame();
  const crack = w(56, 23.52);
  const k = interpolate(f, [crack, crack + 6], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Txt at={S.record[0]} size={96} style={{ top: 250 }}>RECORD TOOTA</Txt>
      <div style={{ position: "absolute", left: 70, right: 70, top: 420, display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: 440, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, position: "relative",
          filter: k > 0 ? `grayscale(${k})` : undefined, opacity: 1 - 0.35 * k }}>
          <Photo id="pant" size={380} at={w(49, 20.74)} ring="#9AA3B8" fill="#1B2A6B" />
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 38, color: WHITE }}>RISHABH PANT</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 110, color: "#C9D1E6" }}>₹27 CR</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: "rgba(255,255,255,0.7)" }}>2025 AUCTION</div>
          {k > 0 ? (
            <div style={{ position: "absolute", left: -20, right: -20, top: 540, height: 12, background: RED, transform: `rotate(-14deg) scaleX(${k})`, boxShadow: `0 0 20px ${RED}` }} />
          ) : null}
        </div>
        <div style={{ width: 440, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <Photo id="pathirana" size={380} at={w(52, 21.8)} ring={GOLD} fill={MI.bg} />
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 38, color: WHITE, opacity: f >= w(52, 21.8) ? 1 : 0 }}>PATHIRANA</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 110, color: GOLD, textShadow: `0 0 30px ${GOLD}88`, opacity: f >= w(52, 21.8) ? 1 : 0 }}>₹28 CR</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: GOLD2, opacity: f >= w(52, 21.8) ? 1 : 0 }}>2027 AUCTION</div>
        </div>
      </div>
      <Stamp at={crack} text="NEW RECORD" top={1240} size={96} color={GOLD} rot={-6} />
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const a = S.twist[0];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
        <Txt at={a} size={120} color={GOLD} style={{ position: "relative", left: 0, right: 0 }}>TWIST</Txt>
        <Emoji name="eyes" at={a + 4} size={110} style={{ position: "relative" }} />
      </div>
      <Txt at={a + 6} size={40} font="sans" color="rgba(255,255,255,0.75)" style={{ top: 420, letterSpacing: 4 }}>PICHLE SEASON</Txt>
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
        <Badge team={KKR} at={a + 6} size={220} />
        <Photo id="pathirana" size={300} at={a + 6} gray fill={KKR.bg} ring="#8E7CC3" />
      </div>
      <Price at={w(65, 26.6)} to={18} size={170} top={780} />
      <Chip at={w(68, 27.46)} top={1000} bg="rgba(229,36,59,0.3)" size={46}>
        INJURY <Img src={staticFile("emoji/bandage.png")} style={{ width: 60, height: 60 }} />
      </Chip>
      <Txt at={w(74, 28.84)} size={60} font="sans" color="rgba(255,255,255,0.8)" style={{ top: 1130 }}>KHELA SIRF</Txt>
      <Txt at={w(75, 29.54)} size={210} color={RED} style={{ top: 1190, textShadow: `0 0 40px ${RED}88` }}>1 MATCH</Txt>
    </AbsoluteFill>
  );
};

const Boult: React.FC = () => {
  const f = useCurrentFrame();
  const out = w(84, 32.5);
  const k = interpolate(f, [out, out + 8], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Txt at={S.boult[0]} size={40} font="sans" color="rgba(255,255,255,0.75)" style={{ top: 250, letterSpacing: 4 }}>AUR MUMBAI NE CHHODA</Txt>
      <div style={{ position: "absolute", left: 0, right: 0, top: 310, display: "flex", justifyContent: "center" }}>
        <Photo id="boult" size={440} at={S.boult[0]} fill="#0B3A7A" />
      </div>
      <Txt at={S.boult[0] + 4} size={96} style={{ top: 770 }}>TRENT BOULT</Txt>
      <div style={{ position: "absolute", left: 80, right: 150, top: 930, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, opacity: 1 - 0.45 * k }}>
          <Badge team={MI} at={S.boult[0] + 8} size={170} />
          <div style={{ position: "relative", fontFamily: DISPLAY, fontSize: 86, color: "#C9D1E6" }}>
            ₹12.5 CR
            <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 9, background: RED, transform: `scaleX(${k})`, transformOrigin: "0 50%" }} />
          </div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 28, color: "rgba(255,255,255,0.7)" }}>2025 AUCTION</div>
        </div>
        <div style={{ fontFamily: DISPLAY, fontSize: 110, color: GOLD, opacity: k }}>→</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <Badge team={PBKS} at={w(85, 32.97)} size={170} />
          <div style={{ fontFamily: DISPLAY, fontSize: 86, color: GOLD, opacity: f >= w(90, 34.48) ? 1 : 0, textShadow: `0 0 30px ${GOLD}88` }}>₹5.2 CR</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 28, color: GOLD2, opacity: f >= w(90, 34.48) ? 1 : 0 }}>2027 AUCTION</div>
        </div>
      </div>
      <Stamp at={out} text="RELEASED" top={1250} size={84} rot={-8} />
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const a = S.cta[0];
  const f = useCurrentFrame();
  const pulse = 1 + 0.04 * Math.sin((f - a) / 5);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center" }}>
        <Photo id="pathirana" size={420} at={a} fill={MI.bg} />
      </div>
      <Txt at={a} size={110} style={{ top: 700 }}>₹28 CRORE...</Txt>
      <div style={{ position: "absolute", left: 80, right: 80, top: 860, display: "flex", justifyContent: "space-between" }}>
        {[{ t: "WORTH IT", e: "fire", at: w(96, 37.52), bg: "linear-gradient(160deg, #1E9E5A, #0E6B3B)" },
          { t: "OVERPAID", e: "money-wings", at: w(99, 38.5), bg: "linear-gradient(160deg, #E5243B, #8E1022)" }].map((b) => {
          const p = usePop(b.at);
          return (
            <div key={b.t} style={{ width: 430, height: 260, borderRadius: 36, background: b.bg, border: "4px solid rgba(255,255,255,0.85)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, opacity: p.o,
              transform: `scale(${p.s * (p.on ? pulse : 1)})`, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
              <Img src={staticFile(`emoji/${b.e}.png`)} style={{ width: 90, height: 90 }} />
              <div style={{ fontFamily: DISPLAY, fontSize: 76, color: WHITE }}>{b.t}</div>
            </div>
          );
        })}
      </div>
      <Chip at={w(100, 38.96)} top={1180} bg={`linear-gradient(90deg, ${GOLD}, ${GOLD2})`} color="#1A1030" size={48}>
        COMMENT KARO <Img src={staticFile("emoji/point-down.png")} style={{ width: 60, height: 60 }} />
      </Chip>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1320, display: "flex", justifyContent: "center" }}>
        <LogoMark at={w(103, 40.26)} size={150} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- reel */

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <MusicBed src="music/tension.wav" volume={0.08} total={durationInFrames} />

    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <AuctionBg />
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={w(2, 0.52)} name="pop" />
      <Sfx at={w(8, 2.94)} name="boom" />
    </SceneBlock>

    <SceneBlock name="name" from={S.name[0]} to={S.name[1]}>
      <AuctionBg />
      <Name />
      <Sfx at={S.name[0]} name="whoosh" />
      <Sfx at={w(15, 6.86)} name="ding" />
    </SceneBlock>

    <SceneBlock name="bids" from={S.bids[0]} to={S.bids[1]}>
      <AuctionBg />
      <Bids />
      <Sfx at={S.bids[0]} name="whoosh" />
      <Sfx at={w(21, 9.6)} name="click" />
      <Sfx at={w(24, 10.8)} name="tick" />
      <Sfx at={w(27, 11.84)} name="tick" />
      <Sfx at={w(28, 12.66)} name="tick" />
      <Sfx at={w(30, 13.56)} name="tick" />
      <Sfx at={w(31, 14.26)} name="impact" />
    </SceneBlock>

    <SceneBlock name="sold" from={S.sold[0]} to={S.sold[1]}>
      <AuctionBg glow="rgba(0,75,160,0.45)" />
      <Sold />
      <Flash at={w(47, 19.84)} />
      <Sfx at={S.sold[0]} name="riser" />
      <Sfx at={w(41, 17.72)} name="impact" />
      <Sfx at={w(47, 19.84)} name="boom" />
    </SceneBlock>

    <SceneBlock name="record" from={S.record[0]} to={S.record[1]}>
      <AuctionBg />
      <Record />
      <Sfx at={S.record[0]} name="whoosh" />
      <Sfx at={w(56, 23.52)} name="glitch" />
    </SceneBlock>

    <SceneBlock name="twist" from={S.twist[0]} to={S.twist[1]}>
      <AuctionBg glow="rgba(58,34,93,0.5)" />
      <Twist />
      <Sfx at={S.twist[0]} name="rewind" />
      <Sfx at={w(65, 26.6)} name="click" />
      <Sfx at={w(75, 29.54)} name="impact" />
    </SceneBlock>

    <SceneBlock name="boult" from={S.boult[0]} to={S.boult[1]}>
      <AuctionBg glow="rgba(221,31,45,0.35)" />
      <Boult />
      <Sfx at={S.boult[0]} name="whoosh" />
      <Sfx at={w(84, 32.5)} name="impact" />
      <Sfx at={w(90, 34.48)} name="ding" />
    </SceneBlock>

    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <AuctionBg />
      <Cta />
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(100, 38.96)} name="pop" />
    </SceneBlock>

    <LiveBar />
  </ReelFrame>
);
