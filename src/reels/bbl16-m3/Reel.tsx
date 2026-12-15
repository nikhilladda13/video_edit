// Reel "bbl16-m3" (@odds._.decoded): BBL|16 Match 3 preview, Sydney Thunder vs Adelaide Strikers.
// Same look as the user's reference reel (built first for ind-sl-odi2-full): flat navy-to-steel-blue, players
// that light up from dark when named, calendar + venue pin, stat count-ups, battles, prediction. No subtitles.
// Player images: official Cricbuzz headshots, public/players/bbl/cut/<ID>.png (cutouts) and public/players/bbl/<ID>.png (round).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/bbl16-m3/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/bbl16-m3/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const FONT = "Montserrat";
const WHITE = "#FFFFFF";
const SKY = "#5BC0F2";
const DIM = "rgba(255,255,255,0.22)";
const THUNDER = "#D5ED28"; // Thunder lime (logo)
const STRIKERS = "#2FA8F0"; // Strikers blue, readable on dark
const STRIKERS_BG = "#0085CA"; // Strikers logo blue

const S = {
  hook: [0, w(14, 6.04)],
  fixture: [w(14, 6.04), w(24, 10.49)],
  thunder: [w(24, 10.49), w(40, 17.46)],
  strikers: [w(40, 17.46), w(56, 24.93)],
  h2h: [w(56, 24.93), w(67, 28.98)],
  fifteen: [w(67, 28.98), w(83, 34.1)],
  manuka: [w(83, 34.1), w(95, 38.51)],
  battles: [w(95, 38.51), w(105, 43.38)],
  predict: [w(105, 43.38), w(116, 49.38)],
  cta: [w(116, 49.38), durationInFrames],
} as const;


const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};

/* ---------------------------------------------------------------- building blocks */

/** Scene background in team colours. split: Thunder black/lime left, Strikers blue right. */
const TeamBg: React.FC<{ mode: "split" | "thunder" | "strikers" }> = ({ mode }) => {
  const f = useCurrentFrame();
  const base =
    mode === "thunder"
      ? "linear-gradient(180deg, #0A0D06 0%, #141A0A 45%, #26300E 75%, #3D4A12 100%)"
      : mode === "strikers"
        ? "linear-gradient(180deg, #021A33 0%, #03305C 45%, #0067A3 80%, #0085CA 100%)"
        : "linear-gradient(180deg, #06182A 0%, #0B2A45 40%, #15507A 100%)";
  return (
    <AbsoluteFill style={{ background: base, overflow: "hidden" }}>
      {mode === "split" ? (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #0A0D06, #26300E)", clipPath: "polygon(0 0, 54% 0, 46% 100%, 0 100%)", opacity: 0.9 }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #021A33, #0067A3)", clipPath: "polygon(54% 0, 100% 0, 100% 100%, 46% 100%)", opacity: 0.9 }} />
          <AbsoluteFill style={{ background: `linear-gradient(97deg, transparent 49.4%, ${THUNDER} 49.6%, ${THUNDER} 49.9%, ${STRIKERS_BG} 50.1%, ${STRIKERS_BG} 50.4%, transparent 50.6%)`, opacity: 0.18 }} />
        </>
      ) : null}
      <AbsoluteFill style={{ background: "linear-gradient(120deg, transparent 42%, rgba(255,255,255,0.05) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 100%, ${mode === "thunder" ? "rgba(213,237,40,0.22)" : mode === "strikers" ? "rgba(47,168,240,0.28)" : "rgba(91,192,242,0.16)"}, transparent 60%)` }} />
    </AbsoluteFill>
  );
};

/** Team logo tile (official logo on its own colour), dim until `at`. */
const Logo: React.FC<{ team: "thunder" | "strikers"; at: number; size: number; style?: React.CSSProperties }> = ({ team, at, size, style }) => {
  const k = useK(at, 8);
  return (
    <div data-el="logo" style={{ width: size, height: size, borderRadius: size * 0.22, overflow: "hidden", boxShadow: "0 14px 34px rgba(0,0,0,0.45)", border: "4px solid rgba(255,255,255,0.9)", boxSizing: "border-box", opacity: 0.35 + 0.65 * k, transform: `scale(${0.92 + 0.08 * k})`, flexShrink: 0, ...style }}>
      <Img src={staticFile(`teams/${team}.png`)} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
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

const Name: React.FC<{ first: string; last: string; at: number; size?: number; align?: "left" | "center" | "right"; style?: React.CSSProperties; cap?: boolean; tint?: string }> = ({ first, last, at, size = 54, align = "center", style, cap, tint = SKY }) => {
  const k = useK(at);
  return (
    <div style={{ fontFamily: FONT, textAlign: align, opacity: 0.22 + 0.78 * k, ...style }}>
      <div style={{ fontWeight: 700, fontSize: size * 0.42, color: tint, letterSpacing: 1 }}>{first.toUpperCase()}</div>
      <div style={{ fontWeight: 900, fontSize: size, color: WHITE, lineHeight: 1, display: "inline-flex", alignItems: "center", gap: 10 }}>
        {last.toUpperCase()}
        {cap ? <span style={{ fontSize: size * 0.5, width: size * 0.75, height: size * 0.75, borderRadius: "50%", background: WHITE, color: "#0B2A45", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>C</span> : null}
      </div>
    </div>
  );
};

/** Bust cutout (official headshot): dark until `at`, then lights up. `cx` = centre x, `bottom` = y of the bottom edge. */
const Cut: React.FC<{ id: string; at: number; cx: number; bottom: number; h: number; z?: number }> = ({ id, at, cx, bottom, h, z }) => {
  const k = useK(at, 10);
  const hh = h;
  return (
    <div data-el="avatar" style={{ position: "absolute", left: cx - hh * 0.68, width: hh * 1.36, top: bottom - hh, height: hh, zIndex: z, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
      <Img
        src={staticFile(`players/bbl/cut/${id}.png`)}
        style={{ height: hh, filter: `brightness(${0.16 + 0.84 * k}) saturate(${k})`, transform: `scale(${0.985 + 0.015 * k})`, transformOrigin: "50% 100%", WebkitMaskImage: "linear-gradient(180deg, #000 80%, transparent 100%)", maskImage: "linear-gradient(180deg, #000 80%, transparent 100%)" }}
      />
    </div>
  );
};

const TEAM_OF: Record<string, "thunder" | "strikers"> = { DW: "thunder", SB: "thunder", TB: "thunder", LF: "thunder", BS: "strikers", MC: "strikers", HR: "strikers", MSh: "strikers" };

/** Player photo in a circle with his team's colours (ring + background). Dark until `at`. */
const Head: React.FC<{ id: string; at: number; size: number; ring?: string; style?: React.CSSProperties }> = ({ id, at, size, style }) => {
  const k = useK(at, 8);
  const th = TEAM_OF[id] === "thunder";
  return (
    <div data-el="avatar" style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", border: `${Math.max(5, size / 24)}px solid ${th ? THUNDER : STRIKERS_BG}`, background: th ? "radial-gradient(circle at 50% 35%, #2E3A12, #0A0D06 75%)" : "radial-gradient(circle at 50% 35%, #0A5C99, #021A33 75%)", boxShadow: `0 14px 34px rgba(0,0,0,0.45), 0 0 ${size / 6}px ${th ? "rgba(213,237,40,0.25)" : "rgba(0,133,202,0.35)"}`, boxSizing: "border-box", flexShrink: 0, ...style }}>
      <Img src={staticFile(`players/bbl/${id}.png`)} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", filter: `brightness(${0.16 + 0.84 * k}) saturate(${k})` }} />
    </div>
  );
};

const Pill: React.FC<{ at: number; text: string; top: number; color?: string }> = ({ at, text, top, color = WHITE }) => {
  const k = useK(at);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center" }}>
      <div data-el="pill" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, padding: "12px 34px", borderRadius: 999, background: k > 0.5 ? color : "rgba(255,255,255,0.08)", color: k > 0.5 ? "#0B2A45" : DIM, border: `3px solid ${k > 0.5 ? color : DIM}`, letterSpacing: 1 }}>
        {text}
      </div>
    </div>
  );
};

const Field: React.FC<{ cx: number; cy: number; r: number; at: number; children?: React.ReactNode }> = ({ cx, cy, r, at, children }) => {
  const k = useK(at, 12);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, opacity: 0.35 + 0.65 * k }}>
      <svg width={2 * r} height={2 * r} style={{ position: "absolute", inset: 0 }}>
        <circle cx={r} cy={r} r={r - 3} fill="rgba(91,192,242,0.10)" stroke={WHITE} strokeOpacity={0.85} strokeWidth={4} />
        <circle cx={r} cy={r} r={r * 0.55} fill="none" stroke={WHITE} strokeOpacity={0.45} strokeWidth={3} strokeDasharray="12 12" />
        <rect x={r - r * 0.06} y={r - r * 0.22} width={r * 0.12} height={r * 0.44} rx={6} fill={WHITE} fillOpacity={0.9} />
      </svg>
      {children}
    </div>
  );
};

/** Team chip: coloured dot + team name. */
const Chip: React.FC<{ at: number; color: string; text: string; style?: React.CSSProperties }> = ({ at, color, text, style }) => {
  const k = useK(at);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, fontFamily: FONT, fontWeight: 900, fontSize: 30, color: WHITE, padding: "8px 22px", borderRadius: 999, border: `3px solid ${color}`, background: `rgba(6,24,42,0.55)`, opacity: 0.3 + 0.7 * k, ...style }}>
      <span style={{ width: 18, height: 18, borderRadius: "50%", background: color }} />
      {text}
    </div>
  );
};

/** Fade so bust cutouts end softly above a name. */
const Fade: React.FC<{ top: number; height?: number; z?: number }> = ({ top, height = 200, z = 3 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, height, background: "linear-gradient(180deg, rgba(21,80,122,0), #15507A 60%)", zIndex: z }} />
);

/* ---------------------------------------------------------------- reel */

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <MusicBed src="music/pulse.wav" volume={0.07} total={durationInFrames} />

    {/* 1. HOOK: Warner vs Stokes */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <TeamBg mode="split" />
      <T at={-10} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>BBL|16 · MATCH 3</T>
      <T at={-10} size={78} style={{ position: "absolute", left: 90, top: 296, width: 860 }}>WARNER vs STOKES</T>
      <T at={w(7, 2.88)} size={60} color={SKY} style={{ position: "absolute", left: 90, top: 400, width: 860 }}>PEHLA BLOCKBUSTER!</T>
      <Head id="DW" at={-6} size={380} style={{ position: "absolute", left: 70, top: 640 }} />
      <Head id="BS" at={w(4, 1.51)} size={380} style={{ position: "absolute", left: 580, top: 640 }} />
      <T at={w(4, 1.51)} size={84} color={WHITE} style={{ position: "absolute", left: 465, top: 780, zIndex: 4 }}>VS</T>
      <div style={{ position: "absolute", left: 185, right: 245, top: 1050, display: "flex", justifyContent: "space-between", zIndex: 4 }}>
        <Logo team="thunder" at={0} size={150} />
        <Logo team="strikers" at={w(4, 1.51)} size={150} />
      </div>
      <T at={w(11, 4.88)} size={64} style={{ position: "absolute", left: 60, right: 120, top: 1320, textAlign: "center" }}>AAJ, CANBERRA</T>
      <Sfx at={0} name="whoosh" />
      <Sfx at={w(4, 1.51)} name="impact" />
      <Sfx at={w(11, 4.88)} name="click" />
    </SceneBlock>

    {/* 2. FIXTURE */}
    <SceneBlock name="fixture" from={S.fixture[0]} to={S.fixture[1]}>
      <TeamBg mode="split" />
      <Fixture at={S.fixture[0]} />
      <Sfx at={S.fixture[0]} name="whoosh" />
      <Sfx at={w(17, 7.24)} name="click" />
      <Sfx at={w(22, 9.41)} name="impact" />
    </SceneBlock>

    {/* 3. THUNDER */}
    <SceneBlock name="thunder" from={S.thunder[0]} to={S.thunder[1]}>
      <TeamBg mode="thunder" />
      <TeamScene
        title="SYDNEY THUNDER" tint={THUNDER} at={S.thunder[0]} team="thunder"
        star={{ id: "DW", first: "David", last: "Warner", at: w(28, 11.88), cap: true, tag: "CAPTAIN" }}
        rows={[
          { id: "SB", first: "Sam", last: "Billings", at: w(30, 13.19), tag: "WK-BAT" },
          { id: "TB", first: "Trent", last: "Boult", at: w(35, 14.89), tag: "LEFT-ARM PACE" },
          { id: "LF", first: "Lockie", last: "Ferguson", at: w(38, 16.19), tag: "EXPRESS PACE" },
        ]}
      />
      <Sfx at={S.thunder[0]} name="whoosh" />
      <Sfx at={w(28, 11.88)} name="impact" />
      <Sfx at={w(30, 13.19)} name="click" />
      <Sfx at={w(35, 14.89)} name="click" />
      <Sfx at={w(38, 16.19)} name="click" />
    </SceneBlock>

    {/* 4. STRIKERS */}
    <SceneBlock name="strikers" from={S.strikers[0]} to={S.strikers[1]}>
      <TeamBg mode="strikers" />
      <TeamScene
        title="ADELAIDE STRIKERS" tint={STRIKERS} at={S.strikers[0]} team="strikers" sub="3 NEW INTERNATIONALS"
        star={{ id: "BS", first: "Ben", last: "Stokes", at: w(46, 19.9), tag: "NEW SIGNING" }}
        rows={[
          { id: "MC", first: "Mark", last: "Chapman", at: w(48, 20.78), tag: "NEW · NZ" },
          { id: "HR", first: "Haris", last: "Rauf", at: w(51, 22.14), tag: "NEW · PAK" },
          { id: "MSh", first: "Matt", last: "Short", at: w(53, 23.16), tag: "CAPTAIN", cap: true },
        ]}
      />
      <Sfx at={S.strikers[0]} name="whoosh" />
      <Sfx at={w(46, 19.9)} name="impact" />
      <Sfx at={w(48, 20.78)} name="click" />
      <Sfx at={w(51, 22.14)} name="click" />
      <Sfx at={w(53, 23.16)} name="click" />
    </SceneBlock>

    {/* 5. HEAD TO HEAD */}
    <SceneBlock name="h2h" from={S.h2h[0]} to={S.h2h[1]}>
      <TeamBg mode="split" />
      <H2H />
      <Sfx at={S.h2h[0]} name="whoosh" />
      <Sfx at={w(62, 26.89)} name="impact" />
      <Sfx at={w(64, 27.84)} name="click" />
    </SceneBlock>

    {/* 6. THE 15 ALL OUT */}
    <SceneBlock name="fifteen" from={S.fifteen[0]} to={S.fifteen[1]}>
      <TeamBg mode="thunder" />
      <Fifteen />
      <Sfx at={S.fifteen[0]} name="rise" />
      <Sfx at={w(76, 32.29)} name="impact" />
    </SceneBlock>

    {/* 7. MANUKA */}
    <SceneBlock name="manuka" from={S.manuka[0]} to={S.manuka[1]}>
      <TeamBg mode="split" />
      <Manuka />
      <Sfx at={S.manuka[0]} name="whoosh" />
      <Sfx at={w(89, 36.01)} name="click" />
      <Sfx at={w(93, 37.34)} name="click" />
    </SceneBlock>

    {/* 8. BATTLES */}
    <SceneBlock name="battles" from={S.battles[0]} to={S.battles[1]}>
      <TeamBg mode="split" />
      <T at={S.battles[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>WHERE THE MATCH IS DECIDED</T>
      <T at={S.battles[0]} size={84} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center" }}>BIG BATTLES</T>
      <Battle top={450} at={w(97, 39.32)} at2={w(99, 40.2)} a={{ id: "DW", first: "David", last: "Warner", tag: "BAT" }} b={{ id: "HR", first: "Haris", last: "Rauf", tag: "PACE" }} />
      <Battle top={850} at={w(102, 41.52)} at2={w(104, 42.7)} swap a={{ id: "TB", first: "Trent", last: "Boult", tag: "SWING" }} b={{ id: "BS", first: "Ben", last: "Stokes", tag: "BAT" }} />
      <Sfx at={w(97, 39.32)} name="impact" />
      <Sfx at={w(99, 40.2)} name="click" />
      <Sfx at={w(102, 41.52)} name="impact" />
      <Sfx at={w(104, 42.7)} name="click" />
    </SceneBlock>

    {/* 9. PREDICTION */}
    <SceneBlock name="predict" from={S.predict[0]} to={S.predict[1]}>
      <TeamBg mode="strikers" />
      <Predict />
      <Sfx at={S.predict[0]} name="rise" />
      <Sfx at={w(107, 44.34)} name="whoosh" />
      <Sfx at={w(113, 47.88)} name="impact" />
    </SceneBlock>

    {/* 10. CTA */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <TeamBg mode="split" />
      <T at={S.cta[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>AAPKE HISAAB SE</T>
      <T at={S.cta[0]} size={90} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center" }}>KAUN JEETEGA?</T>
      <div style={{ position: "absolute", left: 60, right: 120, top: 470, display: "flex", justifyContent: "space-around", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <Head id="DW" at={S.cta[0]} size={280} ring={THUNDER} />
          <Logo team="thunder" at={S.cta[0]} size={120} />
        </div>
        <T at={S.cta[0]} size={80} color={SKY}>VS</T>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <Head id="BS" at={S.cta[0]} size={280} ring={STRIKERS} />
          <Logo team="strikers" at={S.cta[0]} size={120} />
        </div>
      </div>
      <Pill at={w(121, 50.91)} text="💬 COMMENT BELOW" top={1060} />
      <T at={w(124, 51.81)} size={34} weight={800} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 1170, textAlign: "center" }}>FOLLOW @odds._.decoded</T>
      <T at={w(124, 51.81)} size={26} weight={700} color="rgba(255,255,255,0.75)" style={{ position: "absolute", left: 60, right: 120, top: 1225, textAlign: "center" }}>har match ka breakdown</T>
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(121, 50.91)} name="pop" />
      <Sfx at={w(124, 51.81)} name="ding" />
    </SceneBlock>
    <div style={{ position: "absolute", right: 48, top: 40 }}>
      <LogoMark at={-30} size={110} />
    </div>
    <Footer />
  </ReelFrame>
);

/* ---------------------------------------------------------------- scenes */

const Fixture: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const cal = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const pinAt = w(17, 7.24);
  const pin = interpolate(f, [pinAt, pinAt + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const wave = interpolate(f, [at + 10, at + 40], [0, 1], { ...clamp, easing: ease });
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top: 290, width: 270, borderRadius: 26, overflow: "hidden", background: WHITE, boxShadow: "0 24px 60px rgba(0,0,0,0.45)", transform: `scale(${0.6 + 0.4 * cal})`, opacity: cal }}>
        <div style={{ background: "#1F7FC4", color: WHITE, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 50, padding: "10px 0", letterSpacing: 3 }}>DEC</div>
        <div style={{ color: "#06182A", textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 1, padding: "14px 0 22px" }}>16</div>
      </div>
      <T at={at} size={32} weight={800} color={SKY} style={{ position: "absolute", left: 410, top: 300 }}>MATCH 3</T>
      <div style={{ position: "absolute", left: 410, top: 345, display: "flex", alignItems: "center", gap: 22 }}>
        <Logo team="thunder" at={at} size={130} />
        <T at={at} size={48} color={SKY}>VS</T>
        <Logo team="strikers" at={at} size={130} />
      </div>
      <div style={{ position: "absolute", left: 410, top: 500, fontFamily: FONT, fontWeight: 900, fontSize: 30, padding: "8px 24px", borderRadius: 999, background: "#1F7FC4", color: WHITE, opacity: cal }}>1:45 PM IST</div>
      <svg width={120} height={160} viewBox="0 0 24 32" style={{ position: "absolute", left: 100, top: 700, transform: `translateY(${(1 - pin) * -90}px)`, opacity: Math.min(1, 0.25 + pin) }}>
        <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill={WHITE} />
        <circle cx="12" cy="12" r="5" fill="#1F7FC4" />
      </svg>
      <div style={{ position: "absolute", left: 120, top: 870, width: 80, height: 14, borderRadius: "50%", background: "rgba(0,0,0,0.35)" }} />
      <T at={pinAt} size={30} weight={800} color={SKY} style={{ position: "absolute", left: 260, top: 720 }}>VENUE</T>
      <T at={pinAt} size={96} style={{ position: "absolute", left: 255, top: 760, letterSpacing: -3 }}>CANBERRA</T>
      <T at={pinAt} size={30} weight={700} color={SKY} style={{ position: "absolute", left: 260, top: 875 }}>MANUKA OVAL</T>
      <svg width={860} height={160} style={{ position: "absolute", left: 90, top: 1000 }}>
        <path d="M0 110 C 120 60, 220 150, 340 100 S 560 40, 640 90 S 800 130, 860 80" fill="none" stroke={WHITE} strokeOpacity={0.6} strokeWidth={5} strokeDasharray="1200" strokeDashoffset={1200 * (1 - wave)} />
      </svg>
      <T at={w(19, 8.39)} size={34} weight={800} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 1180, textAlign: "center" }}>DONO TEAMS KA</T>
      <T at={w(22, 9.41)} size={100} style={{ position: "absolute", left: 60, right: 120, top: 1225, textAlign: "center", letterSpacing: -2 }}>SEASON OPENER</T>
    </>
  );
};

type P = { id: string; first: string; last: string; at: number; tag: string; cap?: boolean };

/** Team page: big star cutout at the top, three player rows below. */
const TeamScene: React.FC<{ title: string; tint: string; at: number; sub?: string; star: P; rows: P[]; team: "thunder" | "strikers" }> = ({ title, tint, at, sub, star, rows, team }) => (
  <>
    <Logo team={team} at={at} size={150} style={{ position: "absolute", left: 80, top: 495 }} />
    <T at={at} size={34} color={tint} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>{sub ?? "PLAYERS TO WATCH"}</T>
    <T at={at} size={76} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center" }}>{title}</T>
    <Head id={star.id} at={star.at} size={300} style={{ position: "absolute", left: 390, top: 420 }} />
    <Name first={star.first} last={star.last} at={star.at} size={68} cap={star.cap} tint={tint} style={{ position: "absolute", left: 60, right: 120, top: 780, zIndex: 4 }} />
    <T at={star.at} size={24} weight={800} color={tint} style={{ position: "absolute", left: 60, right: 120, top: 882, textAlign: "center", zIndex: 4 }}>{star.tag}</T>
    {rows.map((r, i) => (
      <Row key={r.id} top={950 + i * 160} p={r} tint={tint} />
    ))}
  </>
);

const Row: React.FC<{ top: number; p: P; tint: string }> = ({ top, p, tint }) => {
  const k = useK(p.at);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, width: 870, top, height: 148, borderRadius: 22, background: `linear-gradient(90deg, rgba(31,127,196,${0.25 + 0.55 * k}), rgba(11,42,69,0.85))`, borderLeft: `8px solid ${k > 0.5 ? tint : DIM}`, display: "flex", alignItems: "center", gap: 28, padding: "0 30px", boxSizing: "border-box" }}>
      <Head id={p.id} at={p.at} size={110} />
      <Name first={p.first} last={p.last} at={p.at} size={48} align="left" cap={p.cap} tint={tint} />
      <div style={{ marginLeft: "auto", fontFamily: FONT, fontWeight: 800, fontSize: 24, color: tint, opacity: 0.3 + 0.7 * k, textAlign: "right" }}>{p.tag}</div>
    </div>
  );
};

const H2H: React.FC = () => {
  const f = useCurrentFrame();
  const a = w(62, 26.89); // "terah" (Strikers 13)
  const b = w(64, 27.84); // "Thunder ki das"
  const nS = Math.round(interpolate(f, [a, a + 18], [0, 13], { ...clamp, easing: ease }));
  const nT = Math.round(interpolate(f, [b, b + 18], [0, 10], { ...clamp, easing: ease }));
  return (
    <>
      <T at={S.h2h[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>HEAD TO HEAD · BBL</T>
      <T at={S.h2h[0]} size={76} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center" }}>STRIKERS AAGE</T>
      <div style={{ position: "absolute", left: 80, right: 140, top: 420, display: "flex", justifyContent: "space-between" }}>
        {[
          { id: "DW", team: "thunder" as const, n: nT, at: b, c: THUNDER, label: "THUNDER WINS", big: false },
          { id: "MSh", team: "strikers" as const, n: nS, at: a, c: STRIKERS, label: "STRIKERS WINS", big: true },
        ].map((x) => (
          <div key={x.id} style={{ width: 400, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <Head id={x.id} at={x.at} size={260} />
              <Logo team={x.team} at={x.at} size={96} style={{ position: "absolute", right: -30, bottom: -10 }} />
            </div>
            <T at={x.at} size={190} color={x.c} style={{ letterSpacing: -6, marginTop: 20, textAlign: "center" }}>{x.n}</T>
            <T at={x.at} size={34} weight={800} style={{ textAlign: "center" }}>{x.label}</T>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 120, top: 1090, width: 780, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
        {Array.from({ length: 25 }).map((_, i) => {
          const c = i < 10 ? (i < nT ? THUNDER : "rgba(255,255,255,0.15)") : i < 23 ? (i - 10 < nS ? STRIKERS : "rgba(255,255,255,0.15)") : "rgba(255,255,255,0.35)";
          return <div key={i} style={{ width: 48, height: 48, borderRadius: "50%", background: c }} />;
        })}
      </div>
      <T at={b + 10} size={26} weight={700} color="rgba(255,255,255,0.75)" style={{ position: "absolute", left: 60, right: 120, top: 1250, textAlign: "center" }}>25 matches · 2 no result</T>
    </>
  );
};

const Fifteen: React.FC = () => {
  const f = useCurrentFrame();
  const a = w(76, 32.29);
  const n = Math.round(interpolate(f, [a, a + 16], [0, 15], { ...clamp, easing: ease }));
  return (
    <>
      <T at={S.fifteen[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>YAAD HAI? · DEC 2022</T>
      <T at={w(70, 29.73)} size={64} style={{ position: "absolute", left: 60, right: 120, top: 300, textAlign: "center" }}>THUNDER vs STRIKERS</T>
      <T at={a} size={420} color={THUNDER} style={{ position: "absolute", left: 60, right: 120, top: 400, textAlign: "center", letterSpacing: -16 }}>{n}</T>
      <T at={w(79, 33.08)} size={110} style={{ position: "absolute", left: 60, right: 120, top: 860, textAlign: "center", letterSpacing: -2 }}>ALL OUT</T>
      <div style={{ position: "absolute", left: 140, right: 200, top: 1020, display: "flex", justifyContent: "center" }}>
        <div data-el="pill" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: WHITE, background: "#E5383B", padding: "12px 30px", borderRadius: 12, transform: "rotate(-3deg)", opacity: useK(w(79, 33.08)) }}>BBL KA SABSE CHHOTA SCORE</div>
      </div>
      <T at={w(79, 33.08)} size={24} weight={700} color="rgba(255,255,255,0.75)" style={{ position: "absolute", left: 60, right: 120, top: 1120, textAlign: "center" }}>Thunder 15 all out vs Strikers, Sydney, 16 Dec 2022</T>
      <div style={{ position: "absolute", left: 60, right: 120, top: 1190, display: "flex", justifyContent: "center", gap: 30 }}>
        <Logo team="thunder" at={w(79, 33.08)} size={120} style={{ filter: "grayscale(0.6)" }} />
        <Logo team="strikers" at={w(79, 33.08)} size={120} />
      </div>
    </>
  );
};

const Manuka: React.FC = () => {
  const a = w(89, 36.01);
  const b = w(93, 37.34);
  return (
    <>
      <T at={S.manuka[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>AT MANUKA OVAL</T>
      <T at={S.manuka[0]} size={76} style={{ position: "absolute", left: 90, top: 292 }}>LAST 2 MEETINGS</T>
      <Field cx={540} cy={640} r={210} at={S.manuka[0] + 4} />
      {[
        { at: b, date: "JAN 2024", win: "STRIKERS", by: "won by 9 wickets", c: STRIKERS },
        { at: a, date: "DEC 2024", win: "THUNDER", by: "won by 2 wickets", c: THUNDER },
      ].map((r, i) => (
        <div key={r.date} data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 840, top: 900 + i * 170, height: 140, borderRadius: 22, background: "rgba(11,42,69,0.7)", borderLeft: `10px solid ${r.c}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px", boxSizing: "border-box", opacity: 0.3 + 0.7 * useK(r.at) }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: SKY }}>{r.date}</div>
          <div style={{ fontFamily: FONT, textAlign: "right" }}>
            <div style={{ fontWeight: 900, fontSize: 52, color: r.c }}>{r.win}</div>
            <div style={{ fontWeight: 700, fontSize: 24, color: WHITE }}>{r.by}</div>
          </div>
        </div>
      ))}
      <Pill at={b + 6} text="1 - 1" top={1250} />
    </>
  );
};

const Battle: React.FC<{ top: number; at: number; at2: number; swap?: boolean; a: { id: string; first: string; last: string; tag: string }; b: { id: string; first: string; last: string; tag: string } }> = ({ top, at, at2, swap, a, b }) => (
  <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top, height: 372, borderRadius: 22, background: "rgba(11,42,69,0.55)", border: "2px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", boxSizing: "border-box", opacity: 0.35 + 0.65 * useK(at) }}>
    {[{ p: a, t: swap ? at2 : at, c: a.id === "DW" || a.id === "TB" ? THUNDER : STRIKERS }, null, { p: b, t: swap ? at : at2, c: b.id === "DW" || b.id === "TB" ? THUNDER : STRIKERS }].map((x, i) =>
      x ? (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 330 }}>
          <Head id={x.p.id} at={x.t} size={190} ring={x.c} />
          <Name first={x.p.first} last={x.p.last} at={x.t} size={44} style={{ marginTop: 10 }} tint={x.c} />
        </div>
      ) : (
        <T key={i} at={at} size={72} color={SKY}>VS</T>
      ),
    )}
  </div>
);

const Predict: React.FC = () => {
  const f = useCurrentFrame();
  const a = w(107, 44.34);
  const k = interpolate(f, [a, a + 22], [0, 1], { ...clamp, easing: ease });
  const pick = w(113, 47.88);
  return (
    <>
      <T at={S.predict[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>OUR PREDICTION</T>
      <T at={S.predict[0]} size={84} style={{ position: "absolute", left: 90, top: 292 }}>WHO WINS</T>
      <T at={S.predict[0]} size={84} color={SKY} style={{ position: "absolute", left: 90, top: 380 }}>MATCH 3?</T>
      <div style={{ position: "absolute", left: 90, right: 120, top: 540, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <T at={a} size={190} color={STRIKERS} style={{ letterSpacing: -6 }}>{Math.round(55 * k)}%</T>
          <T at={a} size={34} weight={800}>STRIKERS</T>
        </div>
        <div style={{ textAlign: "right" }}>
          <T at={a} size={130} color={THUNDER} style={{ letterSpacing: -4, opacity: 0.8 }}>{Math.round(45 * k)}%</T>
          <T at={a} size={34} weight={800}>THUNDER</T>
        </div>
      </div>
      <div style={{ position: "absolute", left: 90, width: 870, top: 840, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.15)", display: "flex", overflow: "hidden" }}>
        <div style={{ width: `${55 * k}%`, background: STRIKERS }} />
        <div style={{ flex: 1 }} />
        <div style={{ width: `${45 * k}%`, background: THUNDER }} />
      </div>
      <T at={pick} size={34} weight={800} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 920, textAlign: "center" }}>OUR PICK</T>
      <div style={{ position: "absolute", left: 60, right: 120, top: 970, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
        <Logo team="strikers" at={pick} size={170} />
        <T at={pick} size={92} color={WHITE}>STRIKERS</T>
      </div>
      <T at={pick} size={24} weight={700} color="rgba(255,255,255,0.7)" style={{ position: "absolute", left: 60, right: 120, top: 1180, textAlign: "center" }}>Our opinion, not a model or a guarantee</T>
    </>
  );
};
