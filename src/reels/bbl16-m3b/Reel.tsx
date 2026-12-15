// Reel "bbl16-m3b" (@odds._.decoded): BBL|16 Match 3 preview, Sydney Thunder vs Adelaide Strikers.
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
import words from "../../../public/reels/bbl16-m3b/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/bbl16-m3b/vo.wav";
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
  hook: [0, w(13, 5.98)],
  match: [w(13, 5.98), w(30, 13.65)],
  squads: [w(30, 13.65), w(47, 20.61)],
  h2h: [w(47, 20.61), w(55, 24.23)],
  battles: [w(55, 24.23), w(64, 28.91)],
  pick: [w(64, 28.91), w(76, 33.72)],
  cta: [w(76, 33.72), durationInFrames],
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
// Views format (projects/odds-decoded/PLAYBOOK.md): strongest fact on screen from frame 0, ~38 s,
// a new visual every 2-4 s, one clear comment question at the end.

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <MusicBed src="music/pulse.wav" volume={0.08} total={durationInFrames} />

    {/* 1. HOOK: the 15 all out, readable from the very first frame */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <TeamBg mode="thunder" />
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={w(7, 3.1)} name="whoosh" />
      <Sfx at={w(12, 4.62)} name="impact" />
    </SceneBlock>

    {/* 2. THE MATCH: Warner vs Stokes, today */}
    <SceneBlock name="match" from={S.match[0]} to={S.match[1]}>
      <TeamBg mode="split" />
      <T at={S.match[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>BBL|16 · MATCH 3</T>
      <T at={S.match[0]} size={72} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center", whiteSpace: "nowrap" }}>WARNER vs STOKES</T>
      <Head id="DW" at={S.match[0]} size={360} style={{ position: "absolute", left: 80, top: 440 }} />
      <Head id="BS" at={w(17, 7.4)} size={360} style={{ position: "absolute", left: 580, top: 440 }} />
      <T at={w(17, 7.4)} size={80} style={{ position: "absolute", left: 470, top: 570 }}>VS</T>
      <div style={{ position: "absolute", left: 175, right: 235, top: 830, display: "flex", justifyContent: "space-between" }}>
        <Logo team="thunder" at={S.match[0]} size={130} />
        <Logo team="strikers" at={w(17, 7.4)} size={130} />
      </div>
      <T at={w(20, 8.89)} size={70} color={THUNDER} style={{ position: "absolute", left: 60, right: 120, top: 1010, textAlign: "center" }}>PEHLA BLOCKBUSTER</T>
      <Pill at={w(24, 11.2)} text="AAJ · 1:45 PM IST · CANBERRA" top={1120} />
      <Sfx at={S.match[0]} name="whoosh" />
      <Sfx at={w(17, 7.4)} name="impact" />
      <Sfx at={w(24, 11.2)} name="click" />
    </SceneBlock>

    {/* 3. SQUADS side by side */}
    <SceneBlock name="squads" from={S.squads[0]} to={S.squads[1]}>
      <TeamBg mode="split" />
      <T at={S.squads[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>KISKE PAAS KAUN?</T>
      <Squad x={70} team="thunder" at={S.squads[0]} c={THUNDER} players={[
        { id: "DW", last: "Warner", at: w(33, 14.42), tag: "CAPTAIN" },
        { id: "TB", last: "Boult", at: w(34, 14.88), tag: "PACE" },
        { id: "LF", last: "Ferguson", at: w(36, 15.4), tag: "EXPRESS" },
      ]} />
      <Squad x={545} team="strikers" at={w(37, 16.25)} c={STRIKERS} players={[
        { id: "BS", last: "Stokes", at: w(40, 17.32), tag: "NEW" },
        { id: "HR", last: "Rauf", at: w(42, 18.39), tag: "NEW" },
        { id: "MSh", last: "Short", at: w(45, 19.72), tag: "CAPTAIN" },
      ]} />
      <Sfx at={S.squads[0]} name="whoosh" />
      <Sfx at={w(33, 14.42)} name="click" />
      <Sfx at={w(34, 14.88)} name="click" />
      <Sfx at={w(36, 15.4)} name="click" />
      <Sfx at={w(40, 17.32)} name="click" />
      <Sfx at={w(42, 18.39)} name="click" />
      <Sfx at={w(45, 19.72)} name="click" />
    </SceneBlock>

    {/* 4. HEAD TO HEAD */}
    <SceneBlock name="h2h" from={S.h2h[0]} to={S.h2h[1]}>
      <TeamBg mode="split" />
      <H2H />
      <Sfx at={S.h2h[0]} name="whoosh" />
      <Sfx at={w(53, 23.04)} name="impact" />
      <Sfx at={w(54, 23.55)} name="click" />
    </SceneBlock>

    {/* 5. BATTLES */}
    <SceneBlock name="battles" from={S.battles[0]} to={S.battles[1]}>
      <TeamBg mode="split" />
      <T at={S.battles[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>MATCH YAHAN DECIDE HOGA</T>
      <T at={S.battles[0]} size={84} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center" }}>ASLI JUNG</T>
      <Battle top={450} at={w(57, 25.2)} at2={w(59, 26.26)} a={{ id: "DW", first: "David", last: "Warner", tag: "BAT" }} b={{ id: "HR", first: "Haris", last: "Rauf", tag: "PACE" }} />
      <Battle top={850} at={w(61, 27.11)} at2={w(63, 27.93)} swap a={{ id: "TB", first: "Trent", last: "Boult", tag: "SWING" }} b={{ id: "BS", first: "Ben", last: "Stokes", tag: "BAT" }} />
      <Sfx at={w(57, 25.2)} name="impact" />
      <Sfx at={w(61, 27.11)} name="impact" />
    </SceneBlock>

    {/* 6. OUR PICK + the twist */}
    <SceneBlock name="pick" from={S.pick[0]} to={S.pick[1]}>
      <TeamBg mode="strikers" />
      <Pick />
      <Sfx at={S.pick[0]} name="rise" />
      <Sfx at={w(66, 29.77)} name="impact" />
      <Sfx at={w(68, 31.11)} name="whoosh" />
    </SceneBlock>

    {/* 7. ONE QUESTION */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <TeamBg mode="split" />
      <T at={S.cta[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>AAP KISKE SAATH HO?</T>
      <div style={{ position: "absolute", left: 60, right: 120, top: 330, display: "flex", justifyContent: "space-around", alignItems: "center" }}>
        <Logo team="thunder" at={w(83, 36.12)} size={260} />
        <T at={S.cta[0]} size={70}>ya</T>
        <Logo team="strikers" at={w(85, 37.23)} size={260} />
      </div>
      <T at={w(83, 36.12)} size={96} color={THUNDER} style={{ position: "absolute", left: 60, right: 120, top: 660, textAlign: "center" }}>THUNDER</T>
      <T at={w(84, 36.9)} size={50} style={{ position: "absolute", left: 60, right: 120, top: 770, textAlign: "center" }}>ya</T>
      <T at={w(85, 37.23)} size={96} color={STRIKERS} style={{ position: "absolute", left: 60, right: 120, top: 830, textAlign: "center" }}>STRIKERS?</T>
      <Pill at={w(80, 35.28)} text="💬 COMMENT MEIN LIKHO" top={990} />
      <T at={w(80, 35.28)} size={30} weight={800} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 1100, textAlign: "center" }}>FOLLOW @odds._.decoded · har match ka breakdown</T>
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(80, 35.28)} name="pop" />
    </SceneBlock>

    <div style={{ position: "absolute", right: 48, top: 40 }}>
      <LogoMark at={-30} size={110} />
    </div>
    <Footer />
  </ReelFrame>
);

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const n = 15;
  const s2 = w(12, 4.62);
  return (
    <>
      <T at={-10} size={34} color={THUNDER} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>THUNDER vs STRIKERS · DEC 2022</T>
      <T at={-10} size={480} color={THUNDER} style={{ position: "absolute", left: 60, right: 120, top: 290, textAlign: "center", letterSpacing: -20, lineHeight: 1 }}>{n}</T>
      <T at={-10} size={130} style={{ position: "absolute", left: 60, right: 120, top: 760, textAlign: "center", letterSpacing: -3 }}>ALL OUT!</T>
      <div style={{ position: "absolute", left: 60, right: 120, top: 920, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: WHITE, background: "#E5383B", padding: "12px 30px", borderRadius: 12, transform: "rotate(-3deg)" }}>BBL KA SABSE CHHOTA SCORE</div>
      </div>
      <T at={w(8, 3.41)} size={44} weight={800} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 1060, textAlign: "center" }}>AUR AAJ PHIR SAAMNE...</T>
      <div style={{ position: "absolute", left: 60, right: 120, top: 1130, display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>
        <Logo team="strikers" at={s2} size={170} />
        <T at={s2} size={80} color={STRIKERS}>STRIKERS</T>
      </div>
    </>
  );
};

type SP = { id: string; last: string; at: number; tag: string };
const Squad: React.FC<{ x: number; team: "thunder" | "strikers"; at: number; c: string; players: SP[] }> = ({ x, team, at, c, players }) => (
  <div style={{ position: "absolute", left: x, top: 310, width: 420, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
    <Logo team={team} at={at} size={150} />
    {players.map((p) => (
      <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 20, width: 400 }}>
        <Head id={p.id} at={p.at} size={170} />
        <div>
          <T at={p.at} size={48}>{p.last.toUpperCase()}</T>
          <T at={p.at} size={24} weight={800} color={c}>{p.tag}</T>
        </div>
      </div>
    ))}
  </div>
);

const H2H: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.h2h[0] + 4;
  const b = S.h2h[0] + 10;
  const nS = Math.round(interpolate(f, [a, a + 14], [0, 13], { ...clamp, easing: ease }));
  const nT = Math.round(interpolate(f, [b, b + 14], [0, 10], { ...clamp, easing: ease }));
  return (
    <>
      <T at={S.h2h[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>HEAD TO HEAD · BBL</T>
      <T at={S.h2h[0]} size={84} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center" }}>STRIKERS AAGE</T>
      <div style={{ position: "absolute", left: 80, right: 140, top: 450, display: "flex", justifyContent: "space-between" }}>
        {[
          { team: "thunder" as const, n: nT, at: b, c: THUNDER, label: "THUNDER" },
          { team: "strikers" as const, n: nS, at: a, c: STRIKERS, label: "STRIKERS" },
        ].map((x) => (
          <div key={x.team} style={{ width: 400, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Logo team={x.team} at={x.at} size={170} />
            <T at={x.at} size={260} color={x.c} style={{ letterSpacing: -8, textAlign: "center", marginTop: 10 }}>{x.n}</T>
            <T at={x.at} size={36} weight={800} style={{ textAlign: "center" }}>{x.label} WINS</T>
          </div>
        ))}
      </div>
      <T at={b + 8} size={26} weight={700} color="rgba(255,255,255,0.75)" style={{ position: "absolute", left: 60, right: 120, top: 1080, textAlign: "center" }}>25 BBL matches · 2 no result</T>
    </>
  );
};

const Pick: React.FC = () => {
  const p = w(66, 29.77);
  const t = w(68, 31.11);
  return (
    <>
      <T at={S.pick[0]} size={40} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 260, textAlign: "center" }}>OUR PICK</T>
      <div style={{ position: "absolute", left: 60, right: 120, top: 330, display: "flex", justifyContent: "center" }}>
        <Logo team="strikers" at={p} size={300} />
      </div>
      <T at={p} size={120} style={{ position: "absolute", left: 60, right: 120, top: 660, textAlign: "center", letterSpacing: -3 }}>STRIKERS</T>
      <T at={p} size={24} weight={700} color="rgba(255,255,255,0.7)" style={{ position: "absolute", left: 60, right: 120, top: 800, textAlign: "center" }}>Our opinion, not a guarantee</T>
      <div style={{ position: "absolute", left: 120, right: 180, top: 880, display: "flex", alignItems: "center", gap: 30, padding: 24, borderRadius: 24, background: "rgba(10,13,6,0.75)", border: `3px solid ${THUNDER}`, opacity: 0.25 + 0.75 * useK(t) }}>
        <Head id="DW" at={t} size={170} />
        <div>
          <T at={t} size={30} weight={800} color={THUNDER}>PAR AGAR</T>
          <T at={t} size={58}>WARNER CHALE...</T>
          <T at={w(72, 32.52)} size={44} color={THUNDER}>GAME PALAT!</T>
        </div>
      </div>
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

