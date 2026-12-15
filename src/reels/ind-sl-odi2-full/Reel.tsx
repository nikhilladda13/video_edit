// Reel "ind-sl-odi2-full" (@odds._.decoded): IND vs SL 2nd ODI preview, built to match the user's
// reference reel: flat navy-to-steel-blue, big waist-up player cutouts that light up from dark when named,
// calendar + venue pin, white "as per reports" card, openers / No.3, diagonal 4|5, stacked 6/7/8,
// pace attack, field circle that fills with the XI, bench, "comment below". No subtitles (the reference has none).
// India player images: public/players/cut/<ID>.png (cutouts) and public/players/<ID>.png (round headshots).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ind-sl-odi2-full/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ind-sl-odi2-full/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const FONT = "Montserrat";
const WHITE = "#FFFFFF";
const SKY = "#5BC0F2";
const DIM = "rgba(255,255,255,0.22)";

const S = {
  hook: [0, w(11, 4.12)],
  fixture: [w(11, 4.12), w(21, 7.5)],
  watchIn: [w(21, 7.5), w(33, 11.08)],
  watchSl: [w(33, 11.08), w(47, 15.62)],
  h2h: [w(47, 15.62), w(67, 21.22)],
  pitch: [w(67, 21.22), w(84, 26.99)],
  report: [w(84, 26.99), w(102, 31.85)],
  siraj: [w(102, 31.85), w(106, 32.96)],
  top3: [w(106, 32.96), w(114, 35.75)],
  mid: [w(114, 35.75), w(118, 37.09)],
  low: [w(118, 37.09), w(121, 39.08)],
  pace: [w(121, 39.08), w(125, 40.74)],
  battles: [w(125, 40.74), w(139, 47.05)],
  predict: [w(139, 47.05), w(158, 52.85)],
  cta: [w(158, 52.85), durationInFrames],
} as const;

/** 0 -> 1 over 8 frames from `at` (the "light turns on" reveal). */
const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};

/* ---------------------------------------------------------------- building blocks */

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #06182A 0%, #0B2A45 35%, #15507A 70%, #1F6C9C 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(120deg, transparent 42%, rgba(255,255,255,0.05) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(91,192,242,0.18), transparent 60%)" }} />
    </AbsoluteFill>
  );
};

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>
    <span style={{ marginRight: 14 }}>ⓕ ◎ 𝕏</span>@odds._.decoded
  </div>
);

/** Text that is faint until its word, then white (or sky). */
const T: React.FC<{ at: number; size: number; color?: string; weight?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, size, color = WHITE, weight = 900, style, children }) => {
  const k = useK(at);
  return (
    <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.05, color, opacity: 0.22 + 0.78 * k, letterSpacing: -0.5, ...style }}>
      {children}
    </div>
  );
};

/** First name small (sky), LAST NAME big (white). */
const Name: React.FC<{ first: string; last: string; at: number; size?: number; align?: "left" | "center" | "right"; style?: React.CSSProperties; cap?: boolean }> = ({ first, last, at, size = 54, align = "center", style, cap }) => {
  const k = useK(at);
  return (
    <div style={{ fontFamily: FONT, textAlign: align, opacity: 0.22 + 0.78 * k, ...style }}>
      <div style={{ fontWeight: 700, fontSize: size * 0.42, color: SKY, letterSpacing: 1 }}>{first.toUpperCase()}</div>
      <div style={{ fontWeight: 900, fontSize: size, color: WHITE, lineHeight: 1, display: "inline-flex", alignItems: "center", gap: 10 }}>
        {last.toUpperCase()}
        {cap ? <span style={{ fontSize: size * 0.5, width: size * 0.75, height: size * 0.75, borderRadius: "50%", background: WHITE, color: "#0B2A45", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>C</span> : null}
      </div>
    </div>
  );
};

/** Waist-up cutout: a dark silhouette until `at`, then lights up in colour. */
const Cut: React.FC<{ id: string; at: number; x: number; y: number; h: number; z?: number }> = ({ id, at, x, y, h, z }) => {
  const k = useK(at, 10);
  return (
    <Img
      data-el="avatar"
      src={staticFile(`players/cut/${id}.png`)}
      style={{ position: "absolute", left: x, top: y, height: h, zIndex: z, filter: `brightness(${0.16 + 0.84 * k}) saturate(${k})`, transform: `scale(${0.985 + 0.015 * k})`, transformOrigin: "50% 100%", WebkitMaskImage: "linear-gradient(180deg, #000 72%, transparent 100%)", maskImage: "linear-gradient(180deg, #000 72%, transparent 100%)" }}
    />
  );
};

/** Round headshot with a white ring; dark until `at`. */
const Head: React.FC<{ id: string; at: number; size: number; grey?: boolean; style?: React.CSSProperties }> = ({ id, at, size, grey, style }) => {
  const k = useK(at, 8);
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", border: `${Math.max(3, size / 30)}px solid ${WHITE}`, boxShadow: "0 12px 30px rgba(0,0,0,0.4)", boxSizing: "border-box", ...style }}>
      <Img src={staticFile(`players/${id}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: grey ? "grayscale(1) brightness(0.7)" : `brightness(${0.16 + 0.84 * k}) saturate(${k})` }} />
    </div>
  );
};

/** Sri Lanka player (no photo): initials on the SL navy, gold ring. */
const SlHead: React.FC<{ initials: string; at: number; size: number }> = ({ initials, at, size }) => {
  const k = useK(at, 8);
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", border: `${Math.max(3, size / 30)}px solid #FFC94A`, background: "radial-gradient(circle at 35% 30%, #2B3A9E, #0B1340)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: size * 0.36, color: WHITE, opacity: 0.3 + 0.7 * k, boxSizing: "border-box" }}>
      {initials}
    </div>
  );
};

/** White pill with dark text (reference "COULD GET A CHANCE"); outlined until lit. */
const Pill: React.FC<{ at: number; text: string; top: number }> = ({ at, text, top }) => {
  const k = useK(at);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div data-el="pill" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, padding: "12px 34px", borderRadius: 999, background: k > 0.5 ? WHITE : "rgba(255,255,255,0.08)", color: k > 0.5 ? "#0B2A45" : DIM, border: `3px solid ${k > 0.5 ? WHITE : DIM}`, letterSpacing: 1 }}>
        {text}
      </div>
    </div>
  );
};

/** Outlined fielding circle with dashed inner ring and the pitch. */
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



/* ---------------------------------------------------------------- reel */

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <div style={{ position: "absolute", right: 48, top: 40 }}>
      <LogoMark at={-30} size={110} />
    </div>
    <Footer />
    <MusicBed src="music/pulse.wav" volume={0.07} total={durationInFrames} />

    {/* 1. HOOK: two players behind the desk */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <T at={-10} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>INDIA vs SRI LANKA · 2ND ODI</T>
      <T at={-10} size={84} style={{ position: "absolute", left: 90, top: 296, width: 860 }}>SERIES ON THE LINE!</T>
      <T at={w(8, 3.02)} size={64} color={SKY} style={{ position: "absolute", left: 90, top: 486 }}>COMEBACK KI JUNG?</T>
      <Cut id="RS" at={-6} x={70} y={640} h={540} />
      <Cut id="VK" at={w(6, 2.1)} x={480} y={650} h={530} />
      <div style={{ position: "absolute", left: 50, width: 980, top: 1150, height: 70, borderRadius: 14, background: "linear-gradient(180deg, #4FA6D6, #2D7DB0)", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", left: 90, width: 900, top: 1220, height: 260, background: "linear-gradient(180deg, #1C5D8A, #123F63)", display: "flex", gap: 8, padding: 18, boxSizing: "border-box" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ flex: 1, border: "3px solid rgba(255,255,255,0.18)", borderRadius: 8 }} />
        ))}
      </div>
      <Sfx at={0} name="whoosh" />
      <Sfx at={w(6, 2.1)} name="click" />
      <Sfx at={w(8, 3.02)} name="impact" />
    </SceneBlock>

    {/* 2. FIXTURE: calendar + venue pin */}
    <SceneBlock name="fixture" from={S.fixture[0]} to={S.fixture[1]}>
      <Fixture at={S.fixture[0]} />
      <Sfx at={S.fixture[0]} name="whoosh" />
      <Sfx at={w(13, 4.49)} name="click" />
      <Sfx at={w(17, 6.47)} name="impact" />
    </SceneBlock>

    {/* 3a. PLAYERS TO WATCH: INDIA (pace-attack composition) */}
    <SceneBlock name="watchIn" from={S.watchIn[0]} to={S.watchIn[1]}>
      <T at={S.watchIn[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>PLAYERS TO WATCH · INDIA</T>
      <Name first="Rohit" last="Sharma" at={w(25, 8.28)} size={50} style={{ position: "absolute", left: 60, top: 330, width: 360 }} />
      <Name first="Virat" last="Kohli" at={w(26, 8.79)} size={50} style={{ position: "absolute", right: 60, top: 330, width: 360 }} />
      <Cut id="RS" at={w(25, 8.28)} x={0} y={560} h={560} />
      <Cut id="VK" at={w(26, 8.79)} x={560} y={570} h={550} />
      <Cut id="JB" at={w(28, 9.48)} x={225} y={640} h={700} z={2} />
      <div style={{ position: "absolute", left: 60, right: 120, top: 1300, height: 200, background: "linear-gradient(180deg, rgba(21,80,122,0), #16547F 55%)", zIndex: 3 }} />
      <Name first="Jasprit" last="Bumrah" at={w(28, 9.48)} size={64} style={{ position: "absolute", left: 60, right: 120, top: 1340, zIndex: 4 }} />
      <Sfx at={S.watchIn[0]} name="whoosh" />
      <Sfx at={w(25, 8.28)} name="click" />
      <Sfx at={w(26, 8.79)} name="click" />
      <Sfx at={w(28, 9.48)} name="impact" />
    </SceneBlock>

    {/* 3b. PLAYERS TO WATCH: SRI LANKA (stacked cards) */}
    <SceneBlock name="watchSl" from={S.watchSl[0]} to={S.watchSl[1]}>
      <T at={S.watchSl[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>PLAYERS TO WATCH · SRI LANKA</T>
      <SlCard top={330} at={w(37, 11.62)} initials="KM" first="Kusal" last="Mendis" role="CAPTAIN · WK-BAT" />
      <SlCard top={630} at={w(39, 12.87)} initials="PN" first="Pathum" last="Nissanka" role="OPENER" flip />
      <SlCard top={930} at={w(41, 13.73)} initials="WH" first="Wanindu" last="Hasaranga" role="LEG-SPIN" />
      <Pill at={w(42, 14.33)} text="GAME CHANGERS" top={1290} />
      <Sfx at={S.watchSl[0]} name="whoosh" />
      <Sfx at={w(37, 11.62)} name="click" />
      <Sfx at={w(39, 12.87)} name="click" />
      <Sfx at={w(41, 13.73)} name="click" />
      <Sfx at={w(42, 14.33)} name="pop" />
    </SceneBlock>

    {/* 4. HEAD TO HEAD: stat style (big number, dots, bar) */}
    <SceneBlock name="h2h" from={S.h2h[0]} to={S.h2h[1]}>
      <H2H />
      <Sfx at={S.h2h[0]} name="whoosh" />
      <Sfx at={w(51, 16.56)} name="impact" />
      <Sfx at={w(53, 17.03)} name="click" />
      <Sfx at={w(63, 19.98)} name="impact" />
    </SceneBlock>

    {/* 5. PITCH */}
    <SceneBlock name="pitch" from={S.pitch[0]} to={S.pitch[1]}>
      <T at={S.pitch[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>PITCH REPORT</T>
      <T at={S.pitch[0]} size={96} style={{ position: "absolute", left: 90, top: 292 }}>CHINNASWAMY</T>
      <Field cx={540} cy={700} r={250} at={S.pitch[0] + 4}>
        <div style={{ position: "absolute", left: -10, top: 235, fontFamily: FONT, fontWeight: 900, fontSize: 26, color: SKY, opacity: 1 }}>◀ SHORT</div>
        <div style={{ position: "absolute", right: -10, top: 235, fontFamily: FONT, fontWeight: 900, fontSize: 26, color: SKY }}>SHORT ▶</div>
      </Field>
      {[
        { a: w(69, 22.1), t: "CHHOTI BOUNDARIES", s: "India's highest here: 410/4" },
        { a: w(71, 23.09), t: "TRUE BOUNCE", s: "Batting-friendly surface" },
        { a: w(74, 24.07), t: "SHAAM KI DEW", s: "Chasing side ko help" },
      ].map((r, i) => (
        <div key={i} style={{ position: "absolute", left: 90, right: 120, top: 990 + i * 95, borderBottom: "2px solid rgba(255,255,255,0.15)", paddingBottom: 10 }}>
          <T at={r.a} size={46}>{r.t}</T>
          <T at={r.a} size={24} weight={700} color={SKY}>{r.s}</T>
        </div>
      ))}
      <Pill at={w(77, 24.81)} text="300+ ON THE CARDS?" top={1290} />
      <Sfx at={S.pitch[0]} name="whoosh" />
      <Sfx at={w(69, 22.1)} name="click" />
      <Sfx at={w(71, 23.09)} name="click" />
      <Sfx at={w(74, 24.07)} name="click" />
      <Sfx at={w(77, 24.81)} name="pop" />
    </SceneBlock>

    {/* 6. AS PER REPORTS: white card with two headshots */}
    <SceneBlock name="report" from={S.report[0]} to={S.report[1]}>
      <Report />
      <Sfx at={S.report[0]} name="whoosh" />
      <Sfx at={w(89, 28.3)} name="click" />
      <Sfx at={w(92, 29.24)} name="click" />
      <Sfx at={w(99, 30.95)} name="click" />
      <Sfx at={w(100, 31.39)} name="impact" />
    </SceneBlock>

    {/* 7. SIRAJ IN? */}
    <SceneBlock name="siraj" from={S.siraj[0]} to={S.siraj[1]}>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 270, top: 290, width: 540, height: 130, border: "4px solid rgba(255,255,255,0.85)", borderRadius: 18, background: "rgba(6,24,42,0.6)", display: "flex", alignItems: "center", gap: 28, padding: "0 30px", boxSizing: "border-box" }}>
        <div style={{ width: 70, height: 70, borderRadius: 12, background: "#1F6C9C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, color: WHITE, fontWeight: 900 }}>↑</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: WHITE }}>SIRAJ</div>
      </div>
      <Cut id="MS" at={S.siraj[0]} x={190} y={520} h={760} />
      <div style={{ position: "absolute", left: 60, right: 120, top: 1240, height: 160, background: "linear-gradient(180deg, rgba(21,80,122,0), #16547F 60%)" }} />
      <T at={w(103, 32.4)} size={60} style={{ position: "absolute", left: 60, right: 120, top: 1310, textAlign: "center" }}>COULD COME IN</T>
      <Sfx at={S.siraj[0]} name="ding" />
    </SceneBlock>

    {/* 8. OPENERS + No.3 */}
    <SceneBlock name="top3" from={S.top3[0]} to={S.top3[1]}>
      <T at={S.top3[0]} size={44} color={SKY} weight={900} style={{ position: "absolute", left: 90, top: 250 }}>OPENERS</T>
      <Cut id="RS" at={w(107, 33.37)} x={70} y={350} h={400} />
      <Cut id="SG" at={w(110, 34.42)} x={530} y={355} h={395} />
      <div style={{ position: "absolute", left: 60, right: 120, top: 750, height: 140, background: "linear-gradient(180deg, #0F3A5E, #0B2E4C)" }} />
      <Name first="Rohit" last="Sharma" at={w(107, 33.37)} size={52} style={{ position: "absolute", left: 90, top: 770, width: 380 }} />
      <Name first="Shubman" last="Gill" at={w(110, 34.42)} size={52} cap style={{ position: "absolute", left: 520, top: 770, width: 380 }} />
      <div style={{ position: "absolute", left: 90, right: 150, top: 905, height: 3, background: SKY, opacity: 0.8 }} />
      <T at={w(111, 34.73)} size={30} weight={800} style={{ position: "absolute", left: 90, top: 930 }}>No.</T>
      <T at={w(111, 34.73)} size={270} color={SKY} style={{ position: "absolute", left: 80, top: 950, letterSpacing: -8 }}>3</T>
      <Name first="Virat" last="Kohli" at={w(113, 35.09)} size={60} align="left" style={{ position: "absolute", left: 90, top: 1250 }} />
      <Cut id="VK" at={w(113, 35.09)} x={480} y={960} h={430} />
      <Sfx at={S.top3[0]} name="whoosh" />
      <Sfx at={w(107, 33.37)} name="click" />
      <Sfx at={w(110, 34.42)} name="click" />
      <Sfx at={w(113, 35.09)} name="impact" />
    </SceneBlock>

    {/* 9. 4 | 5 diagonal split */}
    <SceneBlock name="mid" from={S.mid[0]} to={S.mid[1]}>
      <Diag />
      <Sfx at={S.mid[0]} name="whoosh" />
      <Sfx at={w(115, 35.93)} name="click" />
      <Sfx at={w(117, 36.55)} name="click" />
    </SceneBlock>

    {/* 10. 6 / 7 / 8 stacked cards */}
    <SceneBlock name="low" from={S.low[0]} to={S.low[1]}>
      <Slot n={6} top={260} at={w(118, 37.09)} id="NKR" first="Nitish Kumar" last="Reddy" />
      <Slot n={7} top={630} at={w(119, 37.7)} id="RJ" first="Ravindra" last="Jadeja" flip />
      <Slot n={8} top={1000} at={w(120, 38.32)} id="KY" first="Kuldeep" last="Yadav" />
      <Sfx at={w(118, 37.09)} name="click" />
      <Sfx at={w(119, 37.7)} name="click" />
      <Sfx at={w(120, 38.32)} name="click" />
    </SceneBlock>

    {/* 11. PACE ATTACK */}
    <SceneBlock name="pace" from={S.pace[0]} to={S.pace[1]}>
      <T at={S.pace[0]} size={84} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>PACE ATTACK</T>
      <Name first="Gurnoor" last="Brar" at={w(121, 39.08)} size={46} style={{ position: "absolute", left: 50, top: 380, width: 340 }} />
      <Name first="Mohammed" last="Siraj" at={w(122, 39.51)} size={46} style={{ position: "absolute", right: 130, top: 380, width: 340 }} />
      <Cut id="GB" at={w(121, 39.08)} x={0} y={520} h={600} />
      <Cut id="MS" at={w(122, 39.51)} x={560} y={540} h={560} />
      <Cut id="JB" at={w(124, 40.16)} x={225} y={600} h={720} z={2} />
      <div style={{ position: "absolute", left: 60, right: 120, top: 1290, height: 200, background: "linear-gradient(180deg, rgba(21,80,122,0), #16547F 55%)", zIndex: 3 }} />
      <Name first="Jasprit" last="Bumrah" at={w(124, 40.16)} size={64} style={{ position: "absolute", left: 60, right: 120, top: 1330, zIndex: 4 }} />
      <Sfx at={S.pace[0]} name="whoosh" />
      <Sfx at={w(121, 39.08)} name="click" />
      <Sfx at={w(122, 39.51)} name="click" />
      <Sfx at={w(124, 40.16)} name="impact" />
    </SceneBlock>

    {/* 12. KEY BATTLES */}
    <SceneBlock name="battles" from={S.battles[0]} to={S.battles[1]}>
      <T at={S.battles[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>WHERE THE MATCH IS DECIDED</T>
      <T at={w(126, 41.23)} size={84} style={{ position: "absolute", left: 60, right: 120, top: 292, textAlign: "center" }}>KEY BATTLES</T>
      <Battle top={440} at={w(128, 41.95)} left={{ id: "RS", first: "Rohit", last: "Sharma" }} right={{ sl: "DC", first: "Dushmantha", last: "Chameera" }} />
      <Battle top={760} at={w(131, 43.33)} left={{ id: "VK", first: "Virat", last: "Kohli" }} right={{ sl: "WH", first: "Wanindu", last: "Hasaranga" }} />
      <Battle top={1080} at={w(135, 44.94)} left={{ id: "JB", first: "Jasprit", last: "Bumrah" }} right={{ sl: "KM", first: "Kusal", last: "Mendis" }} />
      <Sfx at={w(128, 41.95)} name="impact" />
      <Sfx at={w(131, 43.33)} name="impact" />
      <Sfx at={w(135, 44.94)} name="impact" />
    </SceneBlock>

    {/* 13. PREDICTION */}
    <SceneBlock name="predict" from={S.predict[0]} to={S.predict[1]}>
      <Predict />
      <Sfx at={S.predict[0]} name="rise" />
      <Sfx at={w(142, 48.07)} name="whoosh" />
      <Sfx at={w(145, 49.05)} name="impact" />
      <Sfx at={w(155, 51.43)} name="pop" />
    </SceneBlock>

    {/* 14. BEST PLAYING XI? field circle fills + bench + comment */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <XiCircle at={S.cta[0]} />
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(163, 54.27)} name="pop" />
      <Sfx at={w(166, 55.05)} name="ding" />
    </SceneBlock>
  </ReelFrame>
);

/* ---------------------------------------------------------------- scenes */

const Fixture: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const cal = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const pinAt = w(13, 4.49);
  const pin = interpolate(f, [pinAt, pinAt + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const wave = interpolate(f, [at + 10, at + 40], [0, 1], { ...clamp, easing: ease });
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top: 290, width: 270, borderRadius: 26, overflow: "hidden", background: WHITE, boxShadow: "0 24px 60px rgba(0,0,0,0.45)", transform: `scale(${0.6 + 0.4 * cal})`, opacity: cal }}>
        <div style={{ background: "#1F7FC4", color: WHITE, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 50, padding: "10px 0", letterSpacing: 3 }}>DEC</div>
        <div style={{ color: "#06182A", textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 1, padding: "14px 0 22px" }}>16</div>
      </div>
      <T at={at} size={32} weight={800} color={SKY} style={{ position: "absolute", left: 410, top: 310 }}>VS</T>
      <T at={at} size={80} style={{ position: "absolute", left: 410, top: 350 }}>SRI LANKA</T>
      <div style={{ position: "absolute", left: 410, top: 450, fontFamily: FONT, fontWeight: 900, fontSize: 34, padding: "8px 26px", borderRadius: 999, background: "#1F7FC4", color: WHITE, opacity: cal }}>2ND ODI · 2 PM</div>
      <svg width={120} height={160} viewBox="0 0 24 32" style={{ position: "absolute", left: 100, top: 700, transform: `translateY(${(1 - pin) * -90}px)`, opacity: Math.min(1, 0.25 + pin) }}>
        <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill={WHITE} />
        <circle cx="12" cy="12" r="5" fill="#1F7FC4" />
      </svg>
      <div style={{ position: "absolute", left: 120, top: 870, width: 80, height: 14, borderRadius: "50%", background: "rgba(0,0,0,0.35)" }} />
      <T at={pinAt} size={30} weight={800} color={SKY} style={{ position: "absolute", left: 260, top: 720 }}>VENUE</T>
      <T at={pinAt} size={92} style={{ position: "absolute", left: 255, top: 760, letterSpacing: -3 }}>BENGALURU</T>
      <T at={pinAt} size={30} weight={700} color={SKY} style={{ position: "absolute", left: 260, top: 875 }}>M. CHINNASWAMY STADIUM</T>
      <svg width={900} height={160} style={{ position: "absolute", left: 90, top: 1000 }}>
        <path d="M0 110 C 120 60, 220 150, 340 100 S 560 40, 640 90 S 820 130, 900 80" fill="none" stroke={WHITE} strokeOpacity={0.6} strokeWidth={5} strokeDasharray="1200" strokeDashoffset={1200 * (1 - wave)} />
      </svg>
      <T at={w(17, 6.47)} size={110} style={{ position: "absolute", left: 60, right: 120, top: 1190, textAlign: "center", letterSpacing: -2 }}>SL LEAD 1-0</T>
    </>
  );
};

const SlCard: React.FC<{ top: number; at: number; initials: string; first: string; last: string; role: string; flip?: boolean }> = ({ top, at, initials, first, last, role, flip }) => {
  const k = useK(at);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, width: 890, top, height: 260, borderRadius: 22, background: `linear-gradient(${flip ? 270 : 90}deg, rgba(31,127,196,${0.35 + 0.5 * k}), rgba(11,42,69,0.9))`, display: "flex", flexDirection: flip ? "row-reverse" : "row", alignItems: "center", justifyContent: "space-between", padding: "0 44px", boxSizing: "border-box" }}>
      <div style={{ textAlign: flip ? "right" : "left" }}>
        <Name first={first} last={last} at={at} size={72} align={flip ? "right" : "left"} />
        <T at={at} size={26} weight={800} color={SKY} style={{ marginTop: 10 }}>{role}</T>
      </div>
      <SlHead initials={initials} at={at} size={170} />
    </div>
  );
};

const H2H: React.FC = () => {
  const f = useCurrentFrame();
  const a = w(51, 16.56);
  const n = Math.round(interpolate(f, [a, a + 22], [0, 99], { ...clamp, easing: ease }));
  const dots = Math.round(interpolate(f, [a, a + 22], [0, 20], clamp));
  return (
    <>
      <T at={S.h2h[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>HEAD TO HEAD · ODIs</T>
      <T at={S.h2h[0]} size={64} style={{ position: "absolute", left: 90, top: 292 }}>INDIA vs SRI LANKA</T>
      <div style={{ position: "absolute", left: 90, top: 400, display: "flex", alignItems: "baseline", gap: 22, fontFamily: FONT }}>
        <T at={a} size={230} style={{ letterSpacing: -8 }}>{n}</T>
        <T at={a} size={70} color={SKY}>INDIA WINS</T>
      </div>
      <div style={{ position: "absolute", left: 90, top: 680, display: "flex", gap: 14 }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} style={{ width: 30, height: 30, borderRadius: "50%", background: i < dots ? WHITE : "rgba(255,255,255,0.18)", boxShadow: i < dots ? "inset -5px -4px 0 rgba(0,0,0,0.15)" : "none" }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 90, top: 760, width: 870, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.15)" }}>
        <div style={{ width: `${(dots / 20) * 100}%`, height: "100%", borderRadius: 5, background: SKY }} />
      </div>
      <div style={{ position: "absolute", left: 90, top: 830, display: "flex", gap: 110 }}>
        <div>
          <T at={w(53, 17.03)} size={110}>#1</T>
          <T at={w(53, 17.03)} size={26} weight={800} color={SKY}>INDIA · ICC ODI RANK</T>
        </div>
        <div>
          <T at={w(53, 17.03)} size={110}>#6</T>
          <T at={w(53, 17.03)} size={26} weight={800} color={SKY}>SRI LANKA · ICC ODI RANK</T>
        </div>
      </div>
      <T at={w(56, 18.08)} size={34} weight={800} color={SKY} style={{ position: "absolute", left: 90, top: 1090 }}>BUT THIS SERIES</T>
      <T at={w(63, 19.98)} size={120} style={{ position: "absolute", left: 90, top: 1130, letterSpacing: -3 }}>SL LEAD 1-0</T>
    </>
  );
};

const Report: React.FC = () => {
  const at = w(89, 28.3);
  return (
    <>
      <T at={S.report[0]} size={30} color={SKY} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>SO, HOW WILL</T>
      <T at={S.report[0]} size={70} style={{ position: "absolute", left: 60, right: 120, top: 290, textAlign: "center" }}>TEAM INDIA'S</T>
      <T at={w(87, 27.65)} size={84} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 370, textAlign: "center" }}>PLAYING XI?</T>
      <T at={at} size={30} weight={800} style={{ position: "absolute", left: 60, right: 120, top: 500, textAlign: "center" }}>AS PER REPORTS</T>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 150, width: 780, top: 550, height: 560, borderRadius: 26, background: WHITE, boxShadow: "0 24px 60px rgba(0,0,0,0.45)", padding: 36, boxSizing: "border-box", opacity: 0.4 + 0.6 * useK(at) }}>
        <div style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 22, color: WHITE, background: "#1F7FC4", borderRadius: 999, padding: "6px 18px" }}>REPORT</div>
        {[0.92, 0.84, 0.7].map((wd, i) => (
          <div key={i} style={{ marginTop: 18, height: 12, width: `${wd * 100}%`, borderRadius: 6, background: "#5BA9DB" }} />
        ))}
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 44 }}>
          {[
            { id: "IK", n: "KISHAN", a: w(92, 29.24), tag: "FITNESS?" },
            { id: "AS", n: "ARSHDEEP", a: w(99, 30.95), tag: "7-0-65-0" },
          ].map((p) => (
            <div key={p.id} style={{ textAlign: "center", fontFamily: FONT }}>
              <Head id={p.id} at={p.a} size={210} style={{ border: "6px solid #1F7FC4" }} />
              <div style={{ marginTop: 12, fontWeight: 900, fontSize: 32, color: "#06182A" }}>{p.n}</div>
              <div style={{ fontWeight: 800, fontSize: 24, color: "#E5383B", opacity: useK(p.a + 6) }}>{p.tag}</div>
            </div>
          ))}
        </div>
      </div>
      <T at={w(100, 31.39)} size={60} style={{ position: "absolute", left: 60, right: 120, top: 1170, textAlign: "center" }}>BOTH COULD SIT OUT</T>
    </>
  );
};

const Diag: React.FC = () => {
  const a = w(115, 35.93);
  const b = w(117, 36.55);
  const kb = useK(b);
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, right: 120, top: 260, height: 1120, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #2A86C2, #1B5F8F)", clipPath: "polygon(0 0, 56% 0, 46% 100%, 0 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(14,52,84,${0.6 + 0.4 * kb}), #0B2A45)`, clipPath: "polygon(57% 0, 100% 0, 100% 100%, 47% 100%)" }} />
        <T at={a} size={260} style={{ position: "absolute", left: 70, top: 30, letterSpacing: -8 }}>4</T>
        <T at={b} size={260} color={SKY} style={{ position: "absolute", right: 150, top: 30, letterSpacing: -8 }}>5</T>
        <Cut id="SI" at={a} x={-40} y={480} h={560} />
        <Cut id="KLR" at={b} x={520} y={470} h={580} />
        <div style={{ position: "absolute", left: 60, right: 120, top: 920, height: 200, background: "linear-gradient(180deg, transparent, rgba(6,24,42,0.9))" }} />
        <Name first="Shreyas" last="Iyer" at={a} size={62} align="left" style={{ position: "absolute", left: 70, top: 980 }} />
        <Name first="KL" last="Rahul" at={b} size={62} align="right" style={{ position: "absolute", right: 150, top: 980 }} />
      </div>
      <Pill at={b + 6} text="MIDDLE ORDER" top={1405} />
    </>
  );
};

const Slot: React.FC<{ n: number; top: number; at: number; id: string; first: string; last: string; flip?: boolean }> = ({ n, top, at, id, first, last, flip }) => {
  const k = useK(at);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top, height: 340, borderRadius: 22, overflow: "hidden", background: `linear-gradient(180deg, rgba(42,134,194,${0.25 + 0.75 * k}), rgba(27,95,143,${0.25 + 0.75 * k}))` }}>
      <T at={at} size={150} style={{ position: "absolute", [flip ? "right" : "left"]: 40, top: 10, letterSpacing: -4 }}>{n}</T>
      <Name first={first} last={last} at={at} size={62} align={flip ? "right" : "left"} style={{ position: "absolute", [flip ? "right" : "left"]: 44, top: 200 }} />
      <Cut id={id} at={at} x={flip ? 40 : 520} y={40} h={300} />
    </div>
  );
};

const Battle: React.FC<{ top: number; at: number; left: { id: string; first: string; last: string }; right: { sl: string; first: string; last: string } }> = ({ top, at, left, right }) => (
  <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top, height: 280, borderRadius: 22, background: "rgba(11,42,69,0.55)", border: "2px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", boxSizing: "border-box", opacity: 0.35 + 0.65 * useK(at) }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 330 }}>
      <Head id={left.id} at={at} size={170} />
      <Name first={left.first} last={left.last} at={at} size={38} style={{ marginTop: 8 }} />
    </div>
    <T at={at} size={64} color={SKY}>VS</T>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 330 }}>
      <SlHead initials={right.sl} at={at} size={170} />
      <Name first={right.first} last={right.last} at={at} size={38} style={{ marginTop: 8 }} />
    </div>
  </div>
);

const Predict: React.FC = () => {
  const f = useCurrentFrame();
  const a = w(142, 48.07);
  const k = interpolate(f, [a, a + 22], [0, 1], { ...clamp, easing: ease });
  return (
    <>
      <T at={S.predict[0]} size={34} color={SKY} weight={800} style={{ position: "absolute", left: 90, top: 250 }}>OUR PREDICTION</T>
      <T at={S.predict[0]} size={84} style={{ position: "absolute", left: 90, top: 292 }}>WHO WINS</T>
      <T at={S.predict[0]} size={84} color={SKY} style={{ position: "absolute", left: 90, top: 380 }}>2ND ODI?</T>
      <div style={{ position: "absolute", left: 90, right: 120, top: 540, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <T at={a} size={190} style={{ letterSpacing: -6 }}>{Math.round(55 * k)}%</T>
          <T at={a} size={34} weight={800} color={SKY}>INDIA</T>
        </div>
        <div style={{ textAlign: "right" }}>
          <T at={a} size={130} style={{ letterSpacing: -4, opacity: 0.75 }}>{Math.round(45 * k)}%</T>
          <T at={a} size={34} weight={800} color={SKY}>SRI LANKA</T>
        </div>
      </div>
      <div style={{ position: "absolute", left: 90, width: 870, top: 840, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.15)", display: "flex", overflow: "hidden" }}>
        <div style={{ width: `${55 * k}%`, background: WHITE }} />
        <div style={{ flex: 1 }} />
        <div style={{ width: `${45 * k}%`, background: SKY }} />
      </div>
      <Pill at={w(145, 49.05)} text="EDGE: INDIA" top={930} />
      <T at={w(145, 49.05)} size={24} weight={700} color="rgba(255,255,255,0.7)" style={{ position: "absolute", left: 60, right: 120, top: 1030, textAlign: "center" }}>Our opinion, not a model or a guarantee</T>
      <T at={w(151, 50.22)} size={34} weight={800} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 1150, textAlign: "center" }}>LEKIN KYA SRI LANKA</T>
      <T at={w(155, 51.43)} size={76} style={{ position: "absolute", left: 60, right: 120, top: 1195, textAlign: "center" }}>SERIES SEAL KAREGA?</T>
    </>
  );
};

const XI_POS: [string, number, number][] = [
  ["RS", -120, -280], ["SG", 120, -280],
  ["VK", -275, -125], ["SI", -115, -120], ["KLR", 115, -120], ["NKR", 275, -125],
  ["RJ", -280, 95], ["KY", 280, 95],
  ["GB", -170, 255], ["MS", 0, 290], ["JB", 170, 255],
];

const XiCircle: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const cx = 540;
  const cy = 830;
  const r = 380;
  return (
    <>
      <T at={at} size={28} weight={800} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center" }}>WITHOUT KISHAN & ARSHDEEP</T>
      <T at={at} size={56} style={{ position: "absolute", left: 60, right: 120, top: 288, textAlign: "center" }}>TEAM INDIA'S</T>
      <T at={at + 4} size={80} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 345, textAlign: "center" }}>BEST PLAYING XI?</T>
      <Field cx={cx} cy={cy} r={r} at={at}>
        {XI_POS.map(([id, dx, dy], i) => {
          const s = at + 6 + i * 3;
          const k = interpolate(f, [s, s + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
          return (
            <div key={id} style={{ position: "absolute", left: r + dx - 58, top: r + dy - 58, transform: `scale(${k})`, opacity: Math.min(1, k * 1.5) }}>
              <Head id={id} at={s} size={116} />
            </div>
          );
        })}
      </Field>
      <div style={{ position: "absolute", left: 60, right: 120, top: 1240, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, fontFamily: FONT, fontWeight: 900, fontSize: 28, color: WHITE }}>
        <span style={{ letterSpacing: 3, opacity: 0.85 }}>BENCH</span>
        <Head id="IK" at={at} size={84} grey />
        <Head id="AS" at={at} size={84} grey />
      </div>
      <Pill at={w(163, 54.27)} text="💬 COMMENT BELOW" top={1350} />
      <T at={w(166, 55.05)} size={30} weight={800} color={SKY} style={{ position: "absolute", left: 60, right: 120, top: 1450, textAlign: "center" }}>FOLLOW @odds._.decoded</T>
    </>
  );
};


