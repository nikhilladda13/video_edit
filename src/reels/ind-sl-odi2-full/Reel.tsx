// Reel "ind-sl-odi2-full" (@odds._.decoded): IND vs SL 2nd ODI full preview in the reference "probable XI" style.
// Hook -> fixture -> players to watch -> head-to-head -> pitch -> reports -> probable XI on a field circle ->
// key battles -> prediction (our view) -> comment + follow. Player headshots are freely licensed
// (Wikimedia Commons; credits in projects/ind-sl-odi2-full/post.md); players without one get an initial badge.
import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { CAPTION_BOTTOM, SAFE_BOX } from "../../layout";
import { useBrand } from "../../brand-context";
import { BigCaptions, Kinetic, MusicBed, Pill, ProgressBar, Punch, Sfx } from "../../motion";
import { CricketBackground, FixtureCard, LogoMark, PitchCard, PlayerBadge, Stamp, type Team } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ind-sl-odi2-full/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ind-sl-odi2-full/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const S = {
  hook: [0, w(11, 4.12)],
  fixture: [w(11, 4.12), w(21, 7.5)],
  watch: [w(21, 7.5), w(47, 15.62)],
  h2h: [w(47, 15.62), w(67, 21.22)],
  pitch: [w(67, 21.22), w(84, 26.99)],
  report: [w(84, 26.99), w(106, 32.96)],
  xi: [w(106, 32.96), w(125, 40.74)],
  battles: [w(125, 40.74), w(139, 47.05)],
  predict: [w(139, 47.05), w(158, 52.85)],
  cta: [w(158, 52.85), durationInFrames],
} as const;

const box = (top: number): React.CSSProperties => ({ position: "absolute", left: SAFE_BOX.x, top, width: SAFE_BOX.width });
const center = (top: number, gap = 40): React.CSSProperties => ({ ...box(top), display: "flex", justifyContent: "center", alignItems: "center", gap });

const Emoji: React.FC<{ name: string; size: number }> = ({ name, size }) => <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size }} />;
const FLAG: Record<Team, string> = { IND: "flag-in", SL: "flag-lk" };

/** Fade + small rise, the calm entrance used for every panel. */
const useIn = (at: number) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease });
  return { opacity: k, transform: `translateY(${(1 - k) * 24}px)` } as React.CSSProperties;
};

const Panel: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const b = useBrand();
  return (
    <div data-el="card" data-kind="content" style={{ background: b.colors.surface, border: `3px solid ${b.colors.accent}`, borderRadius: b.radius, padding: "22px 28px", color: b.colors.text, fontFamily: b.fontFamily, ...useIn(at), ...style }}>
      {children}
    </div>
  );
};

/** Section header: "0X · LABEL" in the accent colour. */
const Section: React.FC<{ n: number; label: string; at: number }> = ({ n, label, at }) => {
  const b = useBrand();
  return (
    <div style={{ ...box(240), ...useIn(at), fontFamily: b.fontFamily, fontWeight: 800, fontSize: 34, letterSpacing: 4, color: b.colors.accent }}>
      {`${n < 10 ? "0" + n : n} / 08 · ${label}`}
    </div>
  );
};

/** One team's watch list: flag, team name, 3-4 names lighting up on their words. */
const WatchList: React.FC<{ team: Team; title: string; names: { n: string; at: number }[]; at: number }> = ({ team, title, names, at }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  return (
    <Panel at={at} style={{ width: 430, minHeight: 470 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Emoji name={FLAG[team]} size={58} />
        <span style={{ fontWeight: 900, fontSize: 40 }}>{title}</span>
      </div>
      {names.map((p) => {
        const lit = interpolate(f, [p.at, p.at + 8], [0.28, 1], clamp);
        return (
          <div key={p.n} style={{ marginTop: 22, fontWeight: 900, fontSize: 46, opacity: lit, color: f >= p.at ? b.colors.text : b.colors.text, borderLeft: `6px solid ${f >= p.at ? b.colors.accent : "transparent"}`, paddingLeft: 16 }}>
            {p.n}
          </div>
        );
      })}
    </Panel>
  );
};

/** Two-sided bar (e.g. 55 / 45) that fills on its frame. */
const Split: React.FC<{ at: number; left: { label: string; v: number }; right: { label: string; v: number }; big?: boolean }> = ({ at, left, right, big }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 20], [0, 1], { ...clamp, easing: ease });
  const L = Math.round(left.v * k);
  const R = Math.round(right.v * k);
  const fs = big ? 110 : 64;
  return (
    <div data-el="card" data-kind="content" style={{ fontFamily: b.fontFamily, color: b.colors.text, ...useIn(at) }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Emoji name="flag-in" size={big ? 70 : 50} />
          <span style={{ fontWeight: 900, fontSize: fs, color: b.colors.accent }}>{L}%</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontWeight: 900, fontSize: fs }}>{R}%</span>
          <Emoji name="flag-lk" size={big ? 70 : 50} />
        </div>
      </div>
      <div style={{ display: "flex", height: big ? 54 : 36, marginTop: 14, borderRadius: 999, overflow: "hidden", border: `3px solid ${b.colors.text}` }}>
        <div style={{ width: `${left.v * k}%`, background: b.colors.accent }} />
        <div style={{ flex: 1 }} />
        <div style={{ width: `${right.v * k}%`, background: b.colors.accent2 }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontWeight: 800, fontSize: 28, opacity: 0.8 }}>
        <span>{left.label}</span>
        <span>{right.label}</span>
      </div>
    </div>
  );
};

/** "A vs B" battle row with initial badges. */
const Battle: React.FC<{ at: number; a: { i: string; name: string; team: Team }; b: { i: string; name: string; team: Team }; n: number }> = ({ at, a, b: bb, n }) => {
  const b = useBrand();
  return (
    <Panel at={at} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 18px", marginTop: 26 }}>
      <div style={{ fontWeight: 900, fontSize: 30, color: b.colors.accent, width: 24 }}>{n}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, width: 370 }}>
        <PlayerBadge initials={a.i} team={a.team} size={130} at={at} />
        <span style={{ fontWeight: 900, fontSize: 30 }}>{a.name}</span>
      </div>
      <Emoji name="swords" size={44} />
      <div style={{ display: "flex", alignItems: "center", gap: 14, width: 370, justifyContent: "flex-end" }}>
        <span style={{ fontWeight: 900, fontSize: 30 }}>{bb.name}</span>
        <PlayerBadge initials={bb.i} team={bb.team} size={130} at={at} />
      </div>
    </Panel>
  );
};

/** Department | edge row for the tactical table. */
const Edge: React.FC<{ at: number; dept: string; edge: Team | "EVEN"; note: string }> = ({ at, dept, edge, note }) => {
  const b = useBrand();
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0", borderBottom: `2px solid ${b.colors.text}22`, ...useIn(at) }}>
      <div>
        <div style={{ fontWeight: 900, fontSize: 40 }}>{dept}</div>
        <div style={{ fontWeight: 600, fontSize: 26, opacity: 0.7 }}>{note}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 900, fontSize: 30, padding: "8px 18px", borderRadius: 999, background: edge === "EVEN" ? "transparent" : b.colors.accent, color: edge === "EVEN" ? b.colors.text : b.colors.bg, border: `3px solid ${b.colors.accent}` }}>
        {edge === "EVEN" ? "EVEN" : <><Emoji name={FLAG[edge]} size={36} />{edge}</>}
      </div>
    </div>
  );
};

/** Headshot that lights up on its frame; can carry a small tag (red / gold) and go grey for the bench. */
const Face: React.FC<{ i: string; team: Team; at: number; size: number; label?: string; tag?: { text: string; at: number; tone: "warn" | "accent2" }; grey?: boolean }> = ({ i, team, at, size, label, tag, grey }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const tk = tag ? interpolate(f, [tag.at, tag.at + 10], [0, 1], { ...clamp, easing: ease }) : 0;
  const tone = tag?.tone === "warn" ? b.colors.warn ?? "#FF5A5F" : b.colors.accent2;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative", filter: grey ? "grayscale(1) brightness(0.75)" : "none" }}>
      <PlayerBadge initials={i} team={team} size={size} at={at} label={label} />
      {tag ? (
        <div style={{ position: "absolute", top: size - 26, padding: "4px 14px", borderRadius: 999, background: tone, color: "#051A2C", fontFamily: b.fontFamily, fontWeight: 900, fontSize: Math.max(20, size * 0.13), whiteSpace: "nowrap", opacity: tk, transform: `scale(${0.7 + 0.3 * tk})` }}>
          {tag.text}
        </div>
      ) : null}
    </div>
  );
};

/** Empty fielding spot ("?") that turns into the player's headshot on its frame. */
const Spot: React.FC<{ i: string; name: string; at: number; x: number; y: number; size: number; cap?: boolean }> = ({ i, name, at, x, y, size, cap }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ position: "absolute", left: x - 120, top: y - size / 2, width: 240, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ position: "relative", width: size, height: size }}>
        {k < 1 ? <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `3px dashed ${b.colors.text}55`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: b.fontFamily, fontWeight: 900, fontSize: size * 0.42, color: `${b.colors.text}66`, opacity: 1 - k }}>?</div> : null}
        <div style={{ position: "absolute", inset: 0, opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>
          <PlayerBadge initials={i} team="IND" size={size} at={at} />
        </div>
        {cap ? <div style={{ position: "absolute", right: -6, top: -6, width: 44, height: 44, borderRadius: "50%", background: b.colors.accent2, color: "#051A2C", fontFamily: b.fontFamily, fontWeight: 900, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}>C</div> : null}
      </div>
      <div style={{ marginTop: 6, width: 240, textAlign: "center", fontFamily: b.fontFamily, fontWeight: 900, fontSize: 24, color: b.colors.text, opacity: k, whiteSpace: "nowrap" }}>{name}</div>
    </div>
  );
};

/** Top-down cricket ground: boundary, dashed 30-yard circle, pitch strip. */
const Ground: React.FC<{ w: number; h: number; at: number; short?: boolean }> = ({ w: W, h: H, at, short }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
      <defs>
        <radialGradient id="gr" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#1F7A4A" />
          <stop offset="100%" stopColor="#0E3B2A" />
        </radialGradient>
      </defs>
      <ellipse cx={W / 2} cy={H / 2} rx={W / 2 - 4} ry={H / 2 - 4} fill="url(#gr)" stroke={b.colors.accent} strokeWidth={4} />
      <ellipse cx={W / 2} cy={H / 2} rx={W * 0.27} ry={H * 0.3} fill="none" stroke="#ffffff55" strokeWidth={3} strokeDasharray="14 12" />
      <rect x={W / 2 - 18} y={H / 2 - 70} width={36} height={140} rx={4} fill="#C9A66B" />
      {short ? (
        <>
          <line x1={W * 0.18} y1={H / 2} x2={W * 0.04} y2={H / 2} stroke={b.colors.accent2} strokeWidth={6} />
          <line x1={W * 0.82} y1={H / 2} x2={W * 0.96} y2={H / 2} stroke={b.colors.accent2} strokeWidth={6} />
        </>
      ) : null}
    </svg>
  );
};

/** Fades a group in on its frame (keeps rows hidden until the voice reaches them). */
const FadeIn: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => <div style={useIn(at)}>{children}</div>;

const Note: React.FC<{ text: string; top: number; size?: number }> = ({ text, top, size = 26 }) => (
  <div style={{ ...center(top), fontFamily: "Montserrat", fontWeight: 700, fontSize: size, color: "#ffffffaa", textAlign: "center" }}>{text}</div>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <CricketBackground />
    <ProgressBar total={durationInFrames} />
    <div style={{ position: "absolute", right: 70, top: 226 }}>
      <LogoMark at={-30} size={96} />
    </div>
    <MusicBed src="music/pulse.wav" volume={0.07} total={durationInFrames} />

    {/* HOOK */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Section n={1} label="MATCH PREVIEW" at={-8} />
      <Punch at={-12}>
        <div style={box(330)}>
          <Kinetic size={124} lines={[[{ text: "SERIES", at: -8 }, { text: "ON THE", at: -8 }], [{ text: "LINE!", at: -8, color: "accent" }]]} />
        </div>
        <div style={{ ...center(700, 50) }}>
          <Face i="RS" team="IND" at={-4} size={230} />
          <span style={{ fontWeight: 900, fontSize: 70, color: "#fff", fontFamily: "Montserrat" }}>VS</span>
          <Face i="WH" team="SL" at={w(6, 2.1)} size={230} />
        </div>
        <div style={center(1000, 30)}>
          <Emoji name="flag-in" size={80} />
          <Pill text="COMEBACK KI JUNG" at={w(8, 3.02)} tone="warn" />
          <Emoji name="flag-lk" size={80} />
        </div>
      </Punch>
      <Sfx at={0} name="whoosh" />
      <Sfx at={w(6, 2.1)} name="impact" />
      <Sfx at={w(8, 3.02)} name="pop" />
    </SceneBlock>

    {/* FIXTURE */}
    <SceneBlock name="fixture" from={S.fixture[0]} to={S.fixture[1]}>
      <Section n={1} label="MATCH PREVIEW" at={S.fixture[0] - 30} />
      <div style={box(330)}>
        <FixtureCard at={S.fixture[0]} month="DEC" day="16" vs="SRI LANKA" match="2ND ODI · 2 PM" venue="BENGALURU" ground="M. CHINNASWAMY STADIUM" />
      </div>
      <div style={center(1060)}>
        <Stamp text="SL LEAD 1-0" at={w(17, 6.47)} size={92} />
      </div>
      <Sfx at={S.fixture[0]} name="whoosh" />
      <Sfx at={S.fixture[0] + 12} name="click" />
      <Sfx at={w(17, 6.47)} name="impact" />
    </SceneBlock>

    {/* PLAYERS TO WATCH */}
    <SceneBlock name="watch" from={S.watch[0]} to={S.watch[1]}>
      <Section n={2} label="PLAYERS TO WATCH" at={S.watch[0]} />
      <div data-el="title" data-kind="content" style={{ ...box(300), display: "flex", alignItems: "center", gap: 16 }}>
        <Emoji name="flag-in" size={54} />
        <span style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: 44, color: "#fff" }}>INDIA</span>
      </div>
      <FadeIn at={w(25, 8.28)}>
      <div data-el="card" data-kind="content" style={{ ...center(380, 60), alignItems: "flex-start" }}>
        <Face i="RS" team="IND" at={w(25, 8.28)} size={220} label="Rohit" />
        <Face i="VK" team="IND" at={w(26, 8.79)} size={220} label="Virat" />
        <Face i="JB" team="IND" at={w(28, 9.48)} size={220} label="Bumrah" />
      </div>
      </FadeIn>
      <FadeIn at={w(37, 11.62)}>
      <div style={{ ...box(720), display: "flex", alignItems: "center", gap: 16 }}>
        <Emoji name="flag-lk" size={54} />
        <span style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: 44, color: "#fff" }}>SRI LANKA</span>
      </div>
      <div data-el="card" data-kind="content" style={{ ...center(800, 60), alignItems: "flex-start" }}>
        <Face i="KM" team="SL" at={w(37, 11.62)} size={220} label="Kusal Mendis" />
        <Face i="PN" team="SL" at={w(39, 12.87)} size={220} label="Nissanka" />
        <Face i="WH" team="SL" at={w(41, 13.73)} size={220} label="Hasaranga" />
      </div>
      </FadeIn>
      <div style={center(1150)}>
        <Pill text="GAME CHANGERS" at={w(42, 14.33)} tone="accent2" />
      </div>
      <Sfx at={S.watch[0]} name="whoosh" />
      <Sfx at={w(25, 8.28)} name="click" />
      <Sfx at={w(26, 8.79)} name="click" />
      <Sfx at={w(28, 9.48)} name="click" />
      <Sfx at={w(37, 11.62)} name="click" />
      <Sfx at={w(39, 12.87)} name="click" />
      <Sfx at={w(41, 13.73)} name="click" />
      <Sfx at={w(42, 14.33)} name="pop" />
    </SceneBlock>

    {/* HEAD TO HEAD */}
    <SceneBlock name="h2h" from={S.h2h[0]} to={S.h2h[1]}>
      <Section n={3} label="HEAD TO HEAD" at={S.h2h[0]} />
      <Punch at={S.h2h[0]}>
        <div style={box(320)}>
          <Panel at={S.h2h[0] + 2}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <Emoji name="flag-in" size={70} />
              <div>
                <div style={{ fontWeight: 900, fontSize: 120, lineHeight: 1 }}>99</div>
                <div style={{ fontWeight: 800, fontSize: 30, opacity: 0.8 }}>INDIA ODI WINS vs SRI LANKA</div>
              </div>
            </div>
          </Panel>
          <div style={{ display: "flex", gap: 20, marginTop: 24 }}>
            <Panel at={w(53, 17.03)} style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 26, opacity: 0.8 }}>ICC ODI RANK</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                <Emoji name="flag-in" size={46} /><span style={{ fontWeight: 900, fontSize: 64 }}>#1</span>
                <span style={{ width: 20 }} />
                <Emoji name="flag-lk" size={46} /><span style={{ fontWeight: 900, fontSize: 64 }}>#6</span>
              </div>
            </Panel>
            <Panel at={w(58, 18.35)} style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 26, opacity: 0.8 }}>THIS SERIES</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                <Emoji name="flag-lk" size={46} /><span style={{ fontWeight: 900, fontSize: 64 }}>1-0</span>
              </div>
            </Panel>
          </div>
        </div>
        <div style={center(1000)}>
          <Stamp text="FIRST PUNCH: SL" at={w(63, 19.98)} size={66} />
        </div>
      </Punch>
      <Sfx at={S.h2h[0]} name="whoosh" />
      <Sfx at={w(53, 17.03)} name="click" />
      <Sfx at={w(58, 18.35)} name="click" />
      <Sfx at={w(63, 19.98)} name="impact" />
    </SceneBlock>

    {/* PITCH */}
    <SceneBlock name="pitch" from={S.pitch[0]} to={S.pitch[1]}>
      <Section n={4} label="PITCH REPORT" at={S.pitch[0]} />
      <div style={{ ...box(300), height: 300, left: SAFE_BOX.x + 150, width: 600 }}>
        <div style={{ position: "relative", width: 600, height: 300 }}>
          <Ground w={600} h={300} at={S.pitch[0]} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 118, textAlign: "center", fontFamily: "Montserrat", fontWeight: 900, fontSize: 30, color: "#fff", textShadow: "0 3px 10px #000" }}>
            <span style={{ marginRight: 120 }}>◀ SHORT</span><span>SHORT ▶</span>
          </div>
        </div>
      </div>
      <div style={box(640)}>
        <PitchCard
          at={S.pitch[0] + 4}
          title="CHINNASWAMY"
          rows={[
            { icon: "🏏", title: "Chhoti boundaries", detail: "India's highest here: 410/4", at: w(69, 22.1) },
            { icon: "🎯", title: "True bounce", detail: "Batting-friendly surface", at: w(71, 23.09) },
            { icon: "💧", title: "Shaam ki dew", detail: "Chasing side ko help", at: w(74, 24.07) },
          ]}
        />
      </div>
      <div style={center(1290)}>
        <Pill text="300+ ON THE CARDS?" at={w(77, 24.81)} tone="accent2" />
      </div>
      <Sfx at={S.pitch[0]} name="whoosh" />
      <Sfx at={w(69, 22.1)} name="click" />
      <Sfx at={w(71, 23.09)} name="click" />
      <Sfx at={w(74, 24.07)} name="click" />
      <Sfx at={w(77, 24.81)} name="pop" />
    </SceneBlock>

    {/* REPORTS */}
    <SceneBlock name="report" from={S.report[0]} to={S.report[1]}>
      <Section n={5} label="TEAM NEWS" at={S.report[0]} />
      <div style={box(310)}>
        <Kinetic size={100} lines={[[{ text: "INDIA KA", at: S.report[0] }], [{ text: "PLAYING XI?", at: w(87, 27.65), color: "accent" }]]} />
      </div>
      <div style={box(590)}>
        <div data-el="card" data-kind="content" style={{ background: "#fff", color: "#051A2C", borderRadius: 26, padding: "26px 30px", fontFamily: "Montserrat", boxShadow: "0 24px 70px rgba(0,0,0,0.5)", ...useIn(w(89, 28.3)) }}>
          <div style={{ fontWeight: 900, fontSize: 34, letterSpacing: 3, color: "#1E88E5" }}>AS PER REPORTS</div>
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: 26 }}>
            <Face i="IK" team="IND" at={w(92, 29.24)} size={190} tag={{ text: "FITNESS?", at: w(94, 29.66), tone: "warn" }} />
            <Face i="AS" team="IND" at={w(99, 30.95)} size={190} tag={{ text: "OUT?", at: w(100, 31.39), tone: "warn" }} />
            <Face i="MS" team="IND" at={w(102, 31.85)} size={190} tag={{ text: "IN?", at: w(103, 32.4), tone: "accent2" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: 34, fontWeight: 900, fontSize: 30 }}>
            <span style={{ width: 230, textAlign: "center" }}>Ishan Kishan</span>
            <span style={{ width: 230, textAlign: "center" }}>Arshdeep</span>
            <span style={{ width: 230, textAlign: "center" }}>Siraj</span>
          </div>
        </div>
      </div>
      <div style={center(1130)}>
        <Stamp text="BIG CHANGE?" at={w(103, 32.4)} size={80} />
      </div>
      <Sfx at={S.report[0]} name="whoosh" />
      <Sfx at={w(89, 28.3)} name="click" />
      <Sfx at={w(94, 29.66)} name="impact" />
      <Sfx at={w(100, 31.39)} name="impact" />
      <Sfx at={w(103, 32.4)} name="ding" />
    </SceneBlock>

    {/* PROBABLE XI */}
    <SceneBlock name="xi" from={S.xi[0]} to={S.xi[1]}>
      <Section n={5} label="TEAM NEWS" at={S.xi[0] - 30} />
      <div style={{ ...box(290), display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: 64, color: "#fff" }}>PROBABLE <span style={{ color: "#4FC3F7" }}>XI</span></span>
        <Emoji name="flag-in" size={64} />
      </div>
      <div style={{ ...box(380), height: 820 }}>
        <div data-el="card" data-kind="content" style={{ position: "relative", width: SAFE_BOX.width, height: 820 }}>
          <Ground w={SAFE_BOX.width} h={820} at={S.xi[0]} />
          <Spot i="RS" name="ROHIT" at={w(107, 33.37)} x={330} y={95} size={124} />
          <Spot i="SG" name="GILL" at={w(110, 34.42)} x={570} y={95} size={124} cap />
          <Spot i="VK" name="KOHLI" at={w(113, 35.09)} x={180} y={290} size={124} />
          <Spot i="SI" name="IYER" at={w(115, 35.93)} x={450} y={270} size={124} />
          <Spot i="KLR" name="RAHUL (WK)" at={w(117, 36.55)} x={720} y={290} size={124} />
          <Spot i="NKR" name="NITISH" at={w(118, 37.09)} x={180} y={500} size={124} />
          <Spot i="RJ" name="JADEJA" at={w(119, 37.7)} x={720} y={500} size={124} />
          <Spot i="KY" name="KULDEEP" at={w(120, 38.32)} x={450} y={545} size={124} />
          <Spot i="GB" name="BRAR" at={w(121, 39.08)} x={250} y={700} size={124} />
          <Spot i="MS" name="SIRAJ" at={w(122, 39.51)} x={450} y={725} size={124} />
          <Spot i="JB" name="BUMRAH" at={w(124, 40.16)} x={650} y={700} size={124} />
        </div>
      </div>
      <div style={{ ...box(1226), display: "flex", alignItems: "center", justifyContent: "center", gap: 26, fontFamily: "Montserrat", fontWeight: 900, fontSize: 30, color: "#fff" }}>
        <span style={{ letterSpacing: 3, opacity: 0.8 }}>BENCH</span>
        <Face i="IK" team="IND" at={S.xi[0] + 6} size={92} grey />
        <Face i="AS" team="IND" at={S.xi[0] + 6} size={92} grey />
        <span style={{ fontSize: 22, opacity: 0.6, fontWeight: 700 }}>Prediction, not team news</span>
      </div>
      <Sfx at={S.xi[0]} name="whoosh" />
      {[107, 110, 113, 115, 117, 118, 119, 120, 121, 122, 124].map((i) => (
        <Sfx key={i} at={w(i, 33.4)} name="click" />
      ))}
    </SceneBlock>

    {/* KEY BATTLES */}
    <SceneBlock name="battles" from={S.battles[0]} to={S.battles[1]}>
      <Section n={6} label="KEY BATTLES" at={S.battles[0]} />
      <div style={box(300)}>
        <Kinetic size={96} lines={[[{ text: "BADE", at: S.battles[0] }, { text: "BATTLES", at: w(127, 41.45), color: "accent" }]]} />
      </div>
      <div style={box(440)}>
        <Battle n={1} at={w(128, 41.95)} a={{ i: "RS", name: "ROHIT", team: "IND" }} b={{ i: "DC", name: "CHAMEERA", team: "SL" }} />
        <Battle n={2} at={w(131, 43.33)} a={{ i: "VK", name: "KOHLI", team: "IND" }} b={{ i: "WH", name: "HASARANGA", team: "SL" }} />
        <Battle n={3} at={w(135, 44.94)} a={{ i: "KM", name: "MENDIS", team: "SL" }} b={{ i: "JB", name: "BUMRAH", team: "IND" }} />
      </div>
      <div style={center(1080)}>
        <Pill text="RESULT YAHIN SE? ⚔" at={w(137, 46.0)} tone="accent2" />
      </div>
      <Sfx at={w(128, 41.95)} name="impact" />
      <Sfx at={w(131, 43.33)} name="impact" />
      <Sfx at={w(135, 44.94)} name="impact" />
    </SceneBlock>

    {/* PREDICTION */}
    <SceneBlock name="predict" from={S.predict[0]} to={S.predict[1]}>
      <Section n={7} label="OUR PREDICTION" at={S.predict[0]} />
      <Punch at={S.predict[0]}>
        <div style={box(320)}>
          <Kinetic size={104} lines={[[{ text: "WHO WINS", at: S.predict[0] }], [{ text: "2ND ODI?", at: S.predict[0] + 4, color: "accent" }]]} />
        </div>
        <div style={box(620)}>
          <Split at={w(142, 48.07)} big left={{ label: "INDIA", v: 55 }} right={{ label: "SRI LANKA", v: 45 }} />
        </div>
        <Note text="Our opinion, not a model or a guarantee" top={880} />
        <div style={center(1000)}>
          <Stamp text="EDGE: INDIA" at={w(145, 49.05)} tone="accent" size={72} />
        </div>
        <div style={center(1220)}>
          <Pill text="SERIES SEAL KAREGA SL?" at={w(155, 51.43)} tone="warn" />
        </div>
      </Punch>
      <Sfx at={S.predict[0]} name="rise" />
      <Sfx at={w(142, 48.07)} name="whoosh" />
      <Sfx at={w(145, 49.05)} name="impact" />
      <Sfx at={w(155, 51.43)} name="pop" />
    </SceneBlock>

    {/* CTA */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Section n={8} label="YOUR CALL" at={S.cta[0]} />
      <Punch at={S.cta[0]}>
        <div style={box(300)}>
          <Kinetic size={92} lines={[[{ text: "APNA WINNER", at: S.cta[0] }], [{ text: "+ PLAYING XI", at: w(161, 53.64), color: "accent" }]]} />
        </div>
        <div style={center(560)}>
          <Pill text="COMMENT BELOW 👇" at={w(163, 54.27)} tone="accent2" />
        </div>
        <div style={center(680)}>
          <LogoMark at={w(165, 55)} size={340} />
        </div>
        <div style={center(1080)}>
          <Pill text="FOLLOW @odds._.decoded" at={w(166, 55.05)} tone="accent" />
        </div>
        <Note text="Photos: Wikimedia Commons (PMO India GODL, CC BY / BY-SA). Credits in caption." top={1200} size={22} />
      </Punch>
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(163, 54.27)} name="pop" />
      <Sfx at={w(166, 55.05)} name="ding" />
    </SceneBlock>

    <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: CAPTION_BOTTOM }}>
      <BigCaptions words={words} perChunk={3} size={50} keywords={["India", "Sri", "Lanka", "series", "Chinnaswamy", "Rohit", "Virat", "Kohli", "Bumrah", "Kusal", "Mendis", "Nissanka", "Hasaranga", "Chameera", "Gill", "Siraj", "Kishan", "Arshdeep", "eleven?", "edge", "winner", "follow"]} />
    </div>
  </ReelFrame>
);
