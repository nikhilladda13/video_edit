// Reel "ipl27-topbuys" (@odds._.decoded): IPL 2027 auction, the top 6 buys as a countdown (#6 -> #1).
// ODI template (the page's best performer): deep-blue gradient, left-aligned Montserrat 900 headlines, accent labels,
// white pills. Each player gets an equal round headshot (face-centred, public/players/ipl/top/*.png), the official
// team logo, and the background glow + ring take that team's colours.
// Facts + sources: projects/ipl27-topbuys/script.md.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ipl27-topbuys/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ipl27-topbuys/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const FONT = "Montserrat";
const WHITE = "#FFFFFF";
const ACC = "#FFC72C"; // auction gold
const RED = "#E31C3D";
const DIM = "rgba(255,255,255,0.22)";
const NAVY = "#0A2350";

type Team = { logo: string; name: string; c1: string; c2: string; bb?: string };
const TEAMS: Record<string, Team> = {
  kkr: { logo: "logos/kkr.svg", name: "KOLKATA KNIGHT RIDERS", c1: "#3A225D", c2: "#B3A123" },
  rr: { logo: "logos/rr.svg", name: "RAJASTHAN ROYALS", c1: "#EA1A85", c2: "#254AA5", bb: "#EA1A85" },
  srh: { logo: "logos/srh.svg", name: "SUNRISERS HYDERABAD", c1: "#F26522", c2: "#1B1B1B" },
  lsg: { logo: "logos/lsg.svg", name: "LUCKNOW SUPER GIANTS", c1: "#0057E2", c2: "#E31C3D" },
  dc: { logo: "logos/dc.svg", name: "DELHI CAPITALS", c1: "#17479E", c2: "#EF1B23" },
  mi: { logo: "logos/mi.svg", name: "MUMBAI INDIANS", c1: "#004BA0", c2: "#D1AB3E" },
};

const S = {
  hook: [0, w(13, 4.2)],
  stokes: [w(13, 4.2), w(34, 10.28)],
  rana: [w(34, 10.28), w(53, 16.39)],
  yes: [w(53, 16.39), w(72, 23.06)],
  joon: [w(72, 23.06), w(90, 28.77)],
  baker: [w(90, 28.77), w(105, 33.58)],
  pat: [w(105, 33.58), w(127, 42.44)],
  cta: [w(127, 42.44), durationInFrames],
} as const;

const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};
const useCount = (at: number, until: number, to: number, from = 0) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, until], [from, to], { ...clamp, easing: Easing.out(Easing.quad) });
};

/* ---------------------------------------------------------------- building blocks */

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #040D20 0%, #0A2350 35%, #123C80 70%, #1B4F9E 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(120deg, transparent 42%, rgba(255,255,255,0.05) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
    </AbsoluteFill>
  );
};

/** Soft team-colour glow behind the headshot; fades in with the scene. */
const TeamGlow: React.FC<{ team: Team; at: number }> = ({ team, at }) => {
  const k = useK(at, 12);
  return (
    <AbsoluteFill style={{ opacity: k, background: `radial-gradient(ellipse 70% 42% at 50% 46%, ${team.c1}AA, transparent 70%), radial-gradient(ellipse 90% 30% at 50% 100%, ${team.c2}40, transparent 70%)` }} />
  );
};

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>
    <span style={{ marginRight: 14 }}>ⓕ ◎ 𝕏</span>@odds._.decoded
  </div>
);

const T: React.FC<{ at: number; size: number; color?: string; weight?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, size, color = WHITE, weight = 900, style, children }) => {
  const k = useK(at);
  return (
    <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.05, color, opacity: 0.22 + 0.78 * k, letterSpacing: -0.5, ...style }}>
      {children}
    </div>
  );
};

/** Round headshot, team-coloured ring, team logo badge. Dark until `at`, then lights up. */
const Head: React.FC<{ id: string; team?: Team; at: number; size: number; left: number; top: number; badge?: boolean; mystery?: boolean }> = ({ id, team, at, size, left, top, badge = true, mystery }) => {
  const k = useK(at, 10);
  const ring = team ? team.c2 : WHITE;
  return (
    <div style={{ position: "absolute", left, top, width: size, height: size, transform: `scale(${0.94 + 0.06 * k})` }}>
      <div data-el="avatar" style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", boxSizing: "border-box", border: `${Math.max(4, size / 34)}px solid ${k > 0.5 ? WHITE : DIM}`,
        boxShadow: `0 0 0 ${Math.max(3, size / 60)}px ${ring}, 0 20px 50px rgba(0,0,0,0.5)`,
        background: team ? `radial-gradient(circle at 50% 35%, ${team.c1}, #061430 85%)` : "radial-gradient(circle at 50% 35%, #1B4F9E, #061430)" }}>
        <Img src={staticFile(`players/ipl/top/${id}.png`)} style={{ display: "block", width: "100%", height: "100%", filter: mystery ? "brightness(0) opacity(0.85)" : `brightness(${0.16 + 0.84 * k}) saturate(${k})` }} />
      </div>
      {badge && team ? (
        <div style={{ position: "absolute", right: -size * 0.04, bottom: -size * 0.02, width: size * 0.34, height: size * 0.34, borderRadius: "50%", background: team.bb ?? WHITE, boxShadow: "0 10px 26px rgba(0,0,0,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * k})` }}>
          <Img src={staticFile(team.logo)} style={{ width: "78%", height: "78%", objectFit: "contain" }} />
        </div>
      ) : null}
    </div>
  );
};

const Pill: React.FC<{ at: number; text: React.ReactNode; top: number; bg?: string; color?: string; size?: number }> = ({ at, text, top, bg = WHITE, color = NAVY, size = 34 }) => {
  const k = useK(at);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center" }}>
      <div data-el="pill" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, padding: "12px 34px", borderRadius: 999, background: k > 0.5 ? bg : "rgba(255,255,255,0.08)", color: k > 0.5 ? color : DIM, border: `3px solid ${k > 0.5 ? bg : DIM}`, letterSpacing: 1, display: "inline-flex", alignItems: "center", gap: 12 }}>
        {text}
      </div>
    </div>
  );
};

const Emoji: React.FC<{ name: string; size: number }> = ({ name, size }) => <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, verticalAlign: "middle" }} />;

/** "₹14 CR" counter that ticks up on the spoken price. */
const Price: React.FC<{ at: number; to: number; top: number; from?: number; label?: string }> = ({ at, to, top, from = 0, label = "CR" }) => {
  const f = useCurrentFrame();
  const v = useCount(at, at + 14, to, from);
  const k = useK(at, 6);
  const shown = f >= at ? (Number.isInteger(to) ? Math.round(v).toString() : v.toFixed(2)) : "??";
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", left: 60, right: 120, top, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, color: f >= at ? ACC : DIM, letterSpacing: -4, lineHeight: 1,
      transform: `scale(${interpolate(f, [at, at + 5, at + 10], [1, 1.08, 1], clamp)})`, textShadow: k > 0.5 ? "0 10px 40px rgba(255,199,44,0.35)" : "none" }}>
      ₹{shown}<span style={{ fontSize: 70, marginLeft: 14 }}>{label}</span>
    </div>
  );
};

/** Base price vs sold price, two horizontal bars. */
const BaseBars: React.FC<{ at: number; soldAt: number; base: string; baseFrac: number; sold: string; top: number; jump: string }> = ({ at, soldAt, base, baseFrac, sold, top, jump }) => {
  const kb = useK(at, 10);
  const ks = useK(soldAt, 16);
  const row = (label: string, value: string, frac: number, k: number, col: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 20 }}>
      <div style={{ width: 120, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: k > 0.3 ? WHITE : DIM }}>{label}</div>
      <div style={{ flex: 1, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
        <div style={{ width: `${Math.max(1.5, frac * 100 * k)}%`, height: "100%", borderRadius: 12, background: col }} />
      </div>
      <div style={{ width: 200, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: k > 0.3 ? WHITE : DIM, textAlign: "right" }}>{value}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 90, right: 150, top }}>
      {row("BASE", base, baseFrac, kb, "rgba(255,255,255,0.7)")}
      {row("SOLD", sold, 1, ks, ACC)}
      <div style={{ textAlign: "right", fontFamily: FONT, fontWeight: 900, fontSize: 30, color: ks > 0.5 ? "#2BD46F" : DIM }}>▲ {jump}</div>
    </div>
  );
};

type Stat = { v: string; l: string; hot?: boolean };

/** A stat card: small title, then tiles (big value, small label). Lights up on `at`. */
const StatCard: React.FC<{ title: string; at: number; items: Stat[]; top: number; cols?: number }> = ({ title, at, items, top, cols }) => {
  const f = useCurrentFrame();
  const k = useK(at, 8);
  const n = cols ?? items.length;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top, boxSizing: "border-box", padding: "18px 20px 20px", borderRadius: 24,
      background: k > 0.3 ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.04)", border: `2px solid ${k > 0.3 ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.08)"}`,
      opacity: 0.35 + 0.65 * k, transform: `translateY(${(1 - k) * 16}px)` }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: ACC, letterSpacing: 2, marginBottom: 12 }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${n}, 1fr)`, rowGap: 14, columnGap: 10 }}>
        {items.map((it, i) => {
          const ki = interpolate(f, [at + i * 2, at + i * 2 + 8], [0, 1], { ...clamp, easing: ease });
          return (
            <div key={it.l} style={{ textAlign: "center", opacity: 0.3 + 0.7 * ki }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: n > 4 ? 46 : 52, color: it.hot ? RED : WHITE, lineHeight: 1.05, letterSpacing: -1 }}>{it.v}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 20, color: "rgba(255,255,255,0.7)", letterSpacing: 1, marginTop: 4 }}>{it.l}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** White record pill with a trophy, left-aligned under the cards. */
const Record: React.FC<{ at: number; text: string; top: number; emoji?: string }> = ({ at, text, top, emoji = "trophy" }) => {
  const k = useK(at, 8);
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 90, width: 870, top, display: "flex", justifyContent: "center" }}>
      <div data-el="pill" data-kind="content" style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "12px 28px", borderRadius: 999, fontFamily: FONT, fontWeight: 900, fontSize: 30,
        background: k > 0.5 ? WHITE : "rgba(255,255,255,0.08)", color: k > 0.5 ? NAVY : DIM, border: `3px solid ${k > 0.5 ? WHITE : DIM}`,
        transform: `scale(${f >= at ? interpolate(f, [at, at + 5, at + 9], [1.12, 0.97, 1], clamp) : 1})` }}>
        <Emoji name={emoji} size={42} /> {text}
      </div>
    </div>
  );
};

/** One countdown slot: rank + name, headshot + logo on the left, team / role / price on the right, then cards. */
const Player: React.FC<{
  rank: string; first: string; last: string; id: string; team: Team; role: string; a: number; nameAt: number; priceAt: number; price: number;
  children?: React.ReactNode;
}> = ({ rank, first, last, id, team, role, a, nameAt, priceAt, price, children }) => {
  const f = useCurrentFrame();
  const kn = useK(nameAt - 4);
  const v = useCount(priceAt, priceAt + 14, price);
  const shown = f >= priceAt ? (Number.isInteger(price) ? Math.round(v).toString() : v.toFixed(2)) : "??";
  return (
    <>
      <TeamGlow team={team} at={a} />
      <T at={a - 4} size={30} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 240 }}>IPL AUCTION 2027 · TOP 6 BUYS</T>
      <div style={{ position: "absolute", left: 90, top: 278, display: "flex", alignItems: "flex-end", gap: 22 }}>
        <T at={a - 4} size={130} color={ACC} style={{ letterSpacing: -6 }}>#{rank}</T>
        <div style={{ fontFamily: FONT, opacity: 0.22 + 0.78 * kn, paddingBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 32, color: ACC, letterSpacing: 1 }}>{first.toUpperCase()}</div>
          <div style={{ fontWeight: 900, fontSize: last.length > 8 ? 74 : 90, color: WHITE, lineHeight: 1 }}>{last.toUpperCase()}</div>
        </div>
      </div>
      <Head id={id} team={team} at={nameAt - 4} size={370} left={90} top={460} />
      <div style={{ position: "absolute", left: 510, width: 450, top: 480 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: 0.22 + 0.78 * kn }}>
          <div style={{ width: 70, height: 70, borderRadius: "50%", background: team.bb ?? WHITE, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Img src={staticFile(team.logo)} style={{ width: "80%", height: "80%", objectFit: "contain" }} />
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color: WHITE, lineHeight: 1.1, letterSpacing: 1 }}>{team.name}</div>
        </div>
        <div style={{ marginTop: 20, display: "inline-block", fontFamily: FONT, fontWeight: 800, fontSize: 24, color: NAVY, background: kn > 0.5 ? ACC : DIM, padding: "8px 18px", borderRadius: 10, letterSpacing: 1 }}>{role}</div>
        <div data-el="title" data-kind="content" style={{ marginTop: 22, fontFamily: FONT, fontWeight: 900, fontSize: 112, color: f >= priceAt ? ACC : DIM, letterSpacing: -4, lineHeight: 1,
          transform: `scale(${interpolate(f, [priceAt, priceAt + 5, priceAt + 10], [1, 1.08, 1], clamp)})`, transformOrigin: "0% 50%", textShadow: f >= priceAt ? "0 10px 40px rgba(255,199,44,0.35)" : "none" }}>
          ₹{shown}<span style={{ fontSize: 52, marginLeft: 10 }}>CR</span>
        </div>
      </div>
      {children}
      <div style={{ position: "absolute", left: 90, width: 870, top: 1505, textAlign: "right", fontFamily: FONT, fontWeight: 600, fontSize: 18, color: "rgba(255,255,255,0.5)" }}>Stats: Cricbuzz, Wikipedia · Dec 2026</div>
    </>
  );
};

/* ---------------------------------------------------------------- scenes */

const ORDER = [
  { id: "stokes", team: TEAMS.kkr, p: "14" },
  { id: "rana", team: TEAMS.rr, p: "15" },
  { id: "yeswanth", team: TEAMS.srh, p: "15.25" },
  { id: "joon", team: TEAMS.lsg, p: "19.75" },
  { id: "baker", team: TEAMS.dc, p: "24" },
  { id: "pathirana", team: TEAMS.mi, p: "28" },
];

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const record = w(2, 0.85);
  const rest = w(8, 2.54);
  return (
    <>
      <TeamGlow team={TEAMS.mi} at={-10} />
      <T at={-10} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>IPL AUCTION 2027</T>
      <Price at={0} to={28} top={300} />
      <T at={record} size={58} style={{ position: "absolute", left: 90, right: 150, top: 470, textAlign: "center" }}>SABSE MEHNGI BOLI EVER</T>
      <Head id="pathirana" at={9999} size={500} left={270} top={590} badge={false} mystery />
      <div style={{ position: "absolute", left: 270, top: 590, width: 500, height: 500, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 200, color: ACC, opacity: interpolate(f, [6, 14], [0, 1], clamp) }}>?</div>
      <T at={rest} size={44} color={ACC} style={{ position: "absolute", left: 60, right: 120, top: 1170, textAlign: "center" }}>TOP 6 BUYS · COUNTDOWN</T>
      <div style={{ position: "absolute", left: 90, right: 150, top: 1250, display: "flex", justifyContent: "space-between" }}>
        {ORDER.map((o, i) => {
          const k = interpolate(f, [rest + i * 3, rest + i * 3 + 8], [0, 1], { ...clamp, easing: ease });
          return (
            <div key={o.id} style={{ width: 128, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, textAlign: "center" }}>
              <div style={{ width: 128, height: 128, borderRadius: "50%", overflow: "hidden", border: `4px solid ${DIM}`, boxSizing: "border-box", background: "#061430" }}>
                <Img src={staticFile(`players/ipl/top/${o.id}.png`)} style={{ width: "100%", height: "100%", filter: "brightness(0) opacity(0.9)" }} />
              </div>
              <div style={{ marginTop: 10, fontFamily: FONT, fontWeight: 900, fontSize: 28, color: WHITE }}>#{6 - i}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};

const Stokes: React.FC = () => (
  <Player rank="6" first="Ben" last="Stokes" id="stokes" team={TEAMS.kkr} role="ALL-ROUNDER" a={S.stokes[0]} nameAt={w(15, 4.82)} priceAt={w(18, 5.9)} price={14}>
    <StatCard title="T20I BATTING" at={w(19, 6.24)} top={900} items={[{ v: "43", l: "MATCHES" }, { v: "585", l: "RUNS" }, { v: "128.01", l: "STRIKE RATE" }, { v: "52", l: "HIGHEST" }]} />
    <StatCard title="T20I BOWLING" at={w(20, 6.49)} top={1100} items={[{ v: "26", l: "WICKETS" }, { v: "8.39", l: "ECONOMY" }, { v: "32.92", l: "AVERAGE" }, { v: "3/26", l: "BEST" }]} />
    <Record at={w(25, 8.11)} top={1310} text="T20 WORLD CUP 2022 · 52* IN FINAL" />
    <T at={w(25, 8.11)} size={24} weight={700} color={ACC} style={{ position: "absolute", left: 90, width: 870, top: 1405, textAlign: "center" }}>IPL: 935 RUNS · 2 HUNDREDS · 28 WICKETS</T>
  </Player>
);

const Rana: React.FC = () => (
  <Player rank="5" first="Nahid" last="Rana" id="rana" team={TEAMS.rr} role="FAST BOWLER · BAN" a={S.rana[0]} nameAt={w(36, 11.0)} priceAt={w(40, 12.35)} price={15}>
    <StatCard title="T20I BOWLING" at={w(42, 13.0)} top={900} cols={3} items={[{ v: "5", l: "MATCHES" }, { v: "8", l: "WICKETS" }, { v: "4/26", l: "BEST" }, { v: "18.38", l: "AVERAGE" }, { v: "9.48", l: "ECONOMY" }, { v: "0", l: "IPL MATCHES", hot: true }]} />
    <Record at={w(48, 14.96)} top={1250} text="MOST EXPENSIVE BANGLADESH PLAYER" emoji="flushed" />
    <T at={w(48, 14.96)} size={24} weight={700} color={ACC} style={{ position: "absolute", left: 90, width: 870, top: 1345, textAlign: "center" }}>BASE PRICE ₹2 CR → SOLD ₹15 CR</T>
  </Player>
);

const Yeswanth: React.FC = () => (
  <Player rank="4" first="Bailapudi" last="Yeswanth" id="yeswanth" team={TEAMS.srh} role="LEG-SPINNER · UNCAPPED" a={S.yes[0]} nameAt={w(55, 16.84)} priceAt={w(63, 19.72)} price={15.25}>
    <BaseBars at={w(59, 18.76)} soldAt={w(63, 19.72)} base="₹30 L" baseFrac={0.3 / 15.25} sold="₹15.25 CR" top={900} jump="51x" />
    <StatCard title="SMAT 2026-27 · DOMESTIC T20" at={w(67, 21.02)} top={1100} items={[{ v: "12", l: "WICKETS" }, { v: "11", l: "MATCHES" }, { v: "115", l: "KPH LEG-SPIN" }]} />
    <Record at={w(71, 22.52)} top={1310} text="APL CHAMPION · VIZAG WARRIORS" />
  </Player>
);

const Joon: React.FC = () => (
  <Player rank="3" first="Siddharth" last="Joon" id="joon" team={TEAMS.lsg} role="WK-BATTER · UNCAPPED" a={S.joon[0]} nameAt={w(74, 23.64)} priceAt={w(77, 25.01)} price={19.75}>
    <StatCard title="DPL 2026 · DOMESTIC T20" at={w(81, 26.2)} top={900} items={[{ v: "13", l: "MATCHES" }, { v: "327", l: "RUNS" }, { v: "204.38", l: "STRIKE RATE" }, { v: "34", l: "SIXES (MOST)", hot: true }]} />
    <StatCard title="U-23 T20" at={w(84, 27.15)} top={1100} items={[{ v: "231.91", l: "STRIKE RATE" }, { v: "18", l: "SIXES" }]} />
    <Record at={w(88, 27.79)} top={1310} text="MOST EXPENSIVE UNCAPPED EVER" emoji="fire" />
  </Player>
);

const Baker: React.FC = () => (
  <Player rank="2" first="Sonny" last="Baker" id="baker" team={TEAMS.dc} role="FAST BOWLER · ENG" a={S.baker[0]} nameAt={w(92, 29.12)} priceAt={w(96, 30.69)} price={24}>
    <StatCard title="T20I BOWLING" at={w(97, 31.13)} top={900} items={[{ v: "4", l: "MATCHES" }, { v: "6", l: "WICKETS" }]} />
    <StatCard title="THE HUNDRED 2026" at={w(100, 31.95)} top={1100} items={[{ v: "9", l: "MATCHES" }, { v: "13", l: "WICKETS" }]} />
    <Record at={w(102, 32.45)} top={1310} text="THE HUNDRED 2026 CHAMPION" />
  </Player>
);

const Pathirana: React.FC = () => {
  const f = useCurrentFrame();
  const rec = w(125, 41.58);
  return (
    <Player rank="1" first="Matheesha" last="Pathirana" id="pathirana" team={TEAMS.mi} role="FAST BOWLER · SL" a={S.pat[0]} nameAt={w(108, 34.52)} priceAt={w(112, 36.55)} price={28}>
      <StatCard title="T20I BOWLING" at={w(114, 37.52)} top={900} cols={5} items={[{ v: "28", l: "MATCHES" }, { v: "40", l: "WICKETS" }, { v: "18.4", l: "AVERAGE" }, { v: "8.48", l: "ECONOMY" }, { v: "4/24", l: "BEST" }]} />
      <StatCard title="IPL BOWLING" at={w(116, 38.42)} top={1100} cols={5} items={[{ v: "33", l: "MATCHES" }, { v: "47", l: "WICKETS" }, { v: "21.81", l: "AVERAGE" }, { v: "8.66", l: "ECONOMY" }, { v: "4/28", l: "BEST" }]} />
      <Record at={w(118, 39.75)} top={1310} text="IPL 2023 CHAMPION WITH CSK" />
      {f >= rec ? (
        <div style={{ position: "absolute", left: 300, top: 440, zIndex: 4, transform: `rotate(-10deg) scale(${interpolate(f, [rec, rec + 5, rec + 9], [2, 0.92, 1], clamp)})`, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: WHITE, background: RED, padding: "8px 20px", borderRadius: 14, boxShadow: "0 12px 30px rgba(0,0,0,0.45)", letterSpacing: 2, textAlign: "center", lineHeight: 1.1 }}>
          ALL-TIME<br />RECORD
        </div>
      ) : null}
    </Player>
  );
};

const Cta: React.FC = () => {
  const a = S.cta[0];
  const f = useCurrentFrame();
  const ov = w(129, 43.13);
  return (
    <>
      <T at={a - 4} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>IPL AUCTION 2027 · TOP 6</T>
      <T at={a - 4} size={84} style={{ position: "absolute", left: 90, top: 292 }}>SABSE BADA</T>
      <T at={ov} size={96} color={ACC} style={{ position: "absolute", left: 90, top: 382 }}>OVERPAY?</T>
      <div style={{ position: "absolute", left: 90, right: 150, top: 560, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", rowGap: 50 }}>
        {[...ORDER].reverse().map((o, i) => {
          const k = interpolate(f, [a + i * 3, a + i * 3 + 8], [0, 1], { ...clamp, easing: ease });
          return (
            <div key={o.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: k, transform: `scale(${0.85 + 0.15 * k})` }}>
              <div style={{ position: "relative", width: 230, height: 230 }}>
                <div style={{ width: 230, height: 230, borderRadius: "50%", overflow: "hidden", border: `7px solid ${WHITE}`, boxShadow: `0 0 0 4px ${o.team.c2}, 0 14px 30px rgba(0,0,0,0.45)`, boxSizing: "border-box", background: `radial-gradient(circle at 50% 35%, ${o.team.c1}, #061430 85%)` }}>
                  <Img src={staticFile(`players/ipl/top/${o.id}.png`)} style={{ width: "100%", height: "100%" }} />
                </div>
                <div style={{ position: "absolute", right: -6, bottom: -4, width: 78, height: 78, borderRadius: "50%", background: o.team.bb ?? WHITE, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 16px rgba(0,0,0,0.4)" }}>
                  <Img src={staticFile(o.team.logo)} style={{ width: "78%", height: "78%", objectFit: "contain" }} />
                </div>
              </div>
              <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: ACC }}>₹{o.p} CR</div>
            </div>
          );
        })}
      </div>
      <Pill at={w(131, 44.03)} top={1370} text={<>COMMENT BELOW <Emoji name="point-down" size={44} /></>} />
      <T at={w(135, 44.81)} size={30} weight={800} color={ACC} style={{ position: "absolute", left: 60, right: 120, top: 1470, textAlign: "center" }}>FOLLOW @odds._.decoded</T>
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
      <Sfx at={0} name="impact" />
      <Sfx at={w(8, 2.54)} name="riser" />
    </SceneBlock>
    <SceneBlock name="stokes" from={S.stokes[0]} to={S.stokes[1]}>
      <Stokes />
      <Sfx at={S.stokes[0]} name="whoosh" />
      <Sfx at={w(18, 5.9)} name="ding" />
      <Sfx at={w(19, 6.24)} name="click" />
      <Sfx at={w(20, 6.49)} name="click" />
      <Sfx at={w(25, 8.11)} name="pop" />
    </SceneBlock>
    <SceneBlock name="rana" from={S.rana[0]} to={S.rana[1]}>
      <Rana />
      <Sfx at={S.rana[0]} name="whoosh" />
      <Sfx at={w(40, 12.35)} name="ding" />
      <Sfx at={w(42, 13.0)} name="click" />
      <Sfx at={w(48, 14.96)} name="pop" />
    </SceneBlock>
    <SceneBlock name="yeswanth" from={S.yes[0]} to={S.yes[1]}>
      <Yeswanth />
      <Sfx at={S.yes[0]} name="whoosh" />
      <Sfx at={w(59, 18.76)} name="click" />
      <Sfx at={w(63, 19.72)} name="rise" />
      <Sfx at={w(67, 21.02)} name="click" />
      <Sfx at={w(71, 22.52)} name="pop" />
    </SceneBlock>
    <SceneBlock name="joon" from={S.joon[0]} to={S.joon[1]}>
      <Joon />
      <Sfx at={S.joon[0]} name="whoosh" />
      <Sfx at={w(77, 25.01)} name="ding" />
      <Sfx at={w(81, 26.2)} name="click" />
      <Sfx at={w(88, 27.79)} name="pop" />
    </SceneBlock>
    <SceneBlock name="baker" from={S.baker[0]} to={S.baker[1]}>
      <Baker />
      <Sfx at={S.baker[0]} name="whoosh" />
      <Sfx at={w(96, 30.69)} name="ding" />
      <Sfx at={w(97, 31.13)} name="click" />
      <Sfx at={w(102, 32.45)} name="pop" />
    </SceneBlock>
    <SceneBlock name="pathirana" from={S.pat[0]} to={S.pat[1]}>
      <Pathirana />
      <Sfx at={S.pat[0]} name="riser" />
      <Sfx at={w(112, 36.55)} name="impact" />
      <Sfx at={w(114, 37.52)} name="click" />
      <Sfx at={w(118, 39.75)} name="pop" />
      <Sfx at={w(125, 41.58)} name="boom" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(131, 44.03)} name="ding" />
    </SceneBlock>
  </ReelFrame>
);
