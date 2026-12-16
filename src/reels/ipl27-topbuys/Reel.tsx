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
  hook: [0, w(14, 5.0)],
  stokes: [w(14, 5.0), w(26, 9.29)],
  rana: [w(26, 9.29), w(46, 16.38)],
  yes: [w(46, 16.38), w(60, 21.93)],
  joon: [w(60, 21.93), w(76, 28.27)],
  baker: [w(76, 28.27), w(84, 31.52)],
  pat: [w(84, 31.52), w(96, 37.36)],
  cta: [w(96, 37.36), durationInFrames],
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

/** One countdown slot: rank label, name, headshot + logo, price, extra line. */
const Player: React.FC<{
  rank: string; first: string; last: string; id: string; team: Team; a: number; nameAt: number; priceAt: number; price: number;
  children?: React.ReactNode;
}> = ({ rank, first, last, id, team, a, nameAt, priceAt, price, children }) => {
  const kn = useK(nameAt - 4);
  return (
    <>
      <TeamGlow team={team} at={a} />
      <T at={a - 4} size={32} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>IPL AUCTION 2027 · TOP BUYS</T>
      <div style={{ position: "absolute", left: 90, top: 292, display: "flex", alignItems: "flex-end", gap: 24 }}>
        <T at={a - 4} size={150} color={ACC} style={{ letterSpacing: -6 }}>#{rank}</T>
        <div style={{ fontFamily: FONT, opacity: 0.22 + 0.78 * kn, paddingBottom: 14 }}>
          <div style={{ fontWeight: 700, fontSize: 34, color: ACC, letterSpacing: 1 }}>{first.toUpperCase()}</div>
          <div style={{ fontWeight: 900, fontSize: last.length > 8 ? 78 : 96, color: WHITE, lineHeight: 1 }}>{last.toUpperCase()}</div>
        </div>
      </div>
      <Head id={id} team={team} at={nameAt - 4} size={580} left={230} top={500} />
      <T at={nameAt} size={30} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 1115, textAlign: "center", letterSpacing: 2 }}>{team.name}</T>
      <Price at={priceAt} to={price} top={1165} />
      {children}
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
  const record = w(2, 1.33);
  const rest = w(8, 3.39);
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

const Stokes: React.FC = () => {
  const a = S.stokes[0];
  return (
    <Player rank="6" first="Ben" last="Stokes" id="stokes" team={TEAMS.kkr} a={a} nameAt={w(16, 5.84)} priceAt={w(24, 8.83)} price={14}>
      <Pill at={w(18, 6.61)} top={1370} text={<>KKR BEAT RCB <Emoji name="swords" size={40} /></>} />
    </Player>
  );
};

const Rana: React.FC = () => {
  const a = S.rana[0];
  return (
    <Player rank="5" first="Nahid" last="Rana" id="rana" team={TEAMS.rr} a={a} nameAt={w(28, 10.2)} priceAt={w(38, 13.1)} price={15}>
      <Pill at={w(30, 10.92)} top={1340} bg={RED} color={WHITE} size={30} text={<>0 IPL MATCHES <Emoji name="flushed" size={38} /></>} />
      <Pill at={w(40, 14.05)} top={1430} size={28} text={<>MOST EXPENSIVE BANGLADESH PLAYER</>} />
      <T at={w(40, 14.05)} size={26} weight={700} color={ACC} style={{ position: "absolute", left: 60, right: 120, top: 1515, textAlign: "center" }}>BASE PRICE ₹2 CR</T>
    </Player>
  );
};

const Yeswanth: React.FC = () => {
  const a = S.yes[0];
  return (
    <Player rank="4" first="B" last="Yeswanth" id="yeswanth" team={TEAMS.srh} a={a} nameAt={w(48, 17.13)} priceAt={w(55, 20.14)} price={15.25}>
      <BaseBars at={w(52, 18.93)} soldAt={w(55, 20.14)} base="₹30 L" baseFrac={0.3 / 15.25} sold="₹15.25 CR" top={1345} jump="51x" />
    </Player>
  );
};

const Joon: React.FC = () => {
  const a = S.joon[0];
  return (
    <Player rank="3" first="Siddharth" last="Joon" id="joon" team={TEAMS.lsg} a={a} nameAt={w(62, 22.73)} priceAt={w(66, 25.27)} price={19.75}>
      <Pill at={w(64, 23.84)} top={1370} text={<>UNCAPPED RECORD <Emoji name="fire" size={40} /></>} />
    </Player>
  );
};

const Baker: React.FC = () => {
  const a = S.baker[0];
  return (
    <Player rank="2" first="Sonny" last="Baker" id="baker" team={TEAMS.dc} a={a} nameAt={w(78, 28.71)} priceAt={w(82, 30.59)} price={24}>
      <Pill at={w(80, 29.77)} top={1370} text={<>ENGLAND PACER</>} />
    </Player>
  );
};

const Pathirana: React.FC = () => {
  const a = S.pat[0];
  const f = useCurrentFrame();
  const rec = w(93, 35.62);
  return (
    <Player rank="1" first="Matheesha" last="Pathirana" id="pathirana" team={TEAMS.mi} a={a} nameAt={w(87, 32.51)} priceAt={w(91, 34.67)} price={28}>
      {f >= rec ? (
        <div style={{ position: "absolute", left: 650, top: 500, zIndex: 4, transform: `rotate(-10deg) scale(${interpolate(f, [rec, rec + 5, rec + 9], [2, 0.92, 1], clamp)})`, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: WHITE, background: RED, padding: "8px 24px", borderRadius: 14, boxShadow: "0 12px 30px rgba(0,0,0,0.45)", letterSpacing: 2, textAlign: "center", lineHeight: 1.1 }}>
          ALL-TIME<br />RECORD
        </div>
      ) : null}
      <Pill at={rec} top={1370} text={<>IPL HISTORY KI SABSE BADI BOLI <Emoji name="hammer" size={40} /></>} size={28} />
    </Player>
  );
};

const Cta: React.FC = () => {
  const a = S.cta[0];
  const f = useCurrentFrame();
  const ov = w(100, 38.66);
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
      <Pill at={w(102, 39.62)} top={1370} text={<>COMMENT BELOW <Emoji name="point-down" size={44} /></>} />
      <T at={w(106, 40.74)} size={30} weight={800} color={ACC} style={{ position: "absolute", left: 60, right: 120, top: 1470, textAlign: "center" }}>FOLLOW @odds._.decoded</T>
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
      <Sfx at={w(8, 3.39)} name="riser" />
    </SceneBlock>
    <SceneBlock name="stokes" from={S.stokes[0]} to={S.stokes[1]}>
      <Stokes />
      <Sfx at={S.stokes[0]} name="whoosh" />
      <Sfx at={w(18, 6.61)} name="click" />
      <Sfx at={w(24, 8.83)} name="ding" />
    </SceneBlock>
    <SceneBlock name="rana" from={S.rana[0]} to={S.rana[1]}>
      <Rana />
      <Sfx at={S.rana[0]} name="whoosh" />
      <Sfx at={w(30, 10.92)} name="click" />
      <Sfx at={w(38, 13.1)} name="ding" />
      <Sfx at={w(40, 14.05)} name="pop" />
    </SceneBlock>
    <SceneBlock name="yeswanth" from={S.yes[0]} to={S.yes[1]}>
      <Yeswanth />
      <Sfx at={S.yes[0]} name="whoosh" />
      <Sfx at={w(52, 18.93)} name="click" />
      <Sfx at={w(55, 20.14)} name="rise" />
    </SceneBlock>
    <SceneBlock name="joon" from={S.joon[0]} to={S.joon[1]}>
      <Joon />
      <Sfx at={S.joon[0]} name="whoosh" />
      <Sfx at={w(64, 23.84)} name="click" />
      <Sfx at={w(66, 25.27)} name="ding" />
    </SceneBlock>
    <SceneBlock name="baker" from={S.baker[0]} to={S.baker[1]}>
      <Baker />
      <Sfx at={S.baker[0]} name="whoosh" />
      <Sfx at={w(82, 30.59)} name="ding" />
    </SceneBlock>
    <SceneBlock name="pathirana" from={S.pat[0]} to={S.pat[1]}>
      <Pathirana />
      <Sfx at={S.pat[0]} name="riser" />
      <Sfx at={w(91, 34.67)} name="impact" />
      <Sfx at={w(93, 35.62)} name="boom" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(102, 39.62)} name="ding" />
    </SceneBlock>
  </ReelFrame>
);
