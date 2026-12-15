// Reel "ind-sl-odi2-preview" (@odds._.decoded): IND vs SL 2nd ODI preview in a 7-section analytics format.
// Intro -> players to watch (squads, not XIs) -> head-to-head -> pitch -> 3 battles -> tactical edge ->
// prediction (our view) -> comment + follow. No player photos or team logos (rights): initial badges + flag emoji.
import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { CAPTION_BOTTOM, SAFE_BOX } from "../../layout";
import { useBrand } from "../../brand-context";
import { BigCaptions, Kinetic, MusicBed, Pill, ProgressBar, Punch, Sfx } from "../../motion";
import { CricketBackground, LogoMark, PitchCard, PlayerBadge, Stamp, type Team } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ind-sl-odi2-preview/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ind-sl-odi2-preview/vo.wav";
export const durationInFrames = t.duration(1.4);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const S = {
  intro: [0, w(27, 8.38)],
  team: [w(27, 8.38), w(53, 16.81)],
  h2h: [w(53, 16.81), w(73, 22.7)],
  pitch: [w(73, 22.7), w(95, 29.7)],
  battles: [w(95, 29.7), w(116, 37.3)],
  tactics: [w(116, 37.3), w(132, 43.27)],
  predict: [w(132, 43.27), w(151, 49.37)],
  cta: [w(151, 49.37), durationInFrames],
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
      {`0${n} / 07 · ${label}`}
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
    <Panel at={at} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 24px", marginTop: 18 }}>
      <div style={{ fontWeight: 900, fontSize: 30, color: b.colors.accent, width: 40 }}>{n}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, width: 330 }}>
        <PlayerBadge initials={a.i} team={a.team} size={96} at={at} />
        <span style={{ fontWeight: 900, fontSize: 38 }}>{a.name}</span>
      </div>
      <Emoji name="swords" size={56} />
      <div style={{ display: "flex", alignItems: "center", gap: 16, width: 330, justifyContent: "flex-end" }}>
        <span style={{ fontWeight: 900, fontSize: 38 }}>{bb.name}</span>
        <PlayerBadge initials={bb.i} team={bb.team} size={96} at={at} />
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

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <CricketBackground />
    <ProgressBar total={durationInFrames} />
    <div style={{ position: "absolute", right: 70, top: 226 }}>
      <LogoMark at={-30} size={96} />
    </div>
    <MusicBed src="music/pulse.wav" volume={0.07} total={durationInFrames} />

    {/* 1. INTRO */}
    <SceneBlock name="intro" from={S.intro[0]} to={S.intro[1]}>
      <Section n={1} label="MATCH PREVIEW" at={-8} />
      <Punch at={-12}>
        <div style={box(320)}>
          <Kinetic size={124} lines={[[{ text: "SERIES", at: -8 }, { text: "ON THE", at: -8 }], [{ text: "LINE!", at: w(5, 1.41), color: "accent" }]]} />
        </div>
        <div style={center(760, 34)}>
          <Emoji name="flag-in" size={130} />
          <span style={{ fontWeight: 900, fontSize: 70, color: "#fff", fontFamily: "Montserrat" }}>VS</span>
          <Emoji name="flag-lk" size={130} />
        </div>
        <div style={center(960)}>
          <Pill text="2ND ODI · WED 16 DEC · 2 PM" at={w(17, 4.98)} tone="accent" />
        </div>
        <div style={center(1070)}>
          <Pill text="CHINNASWAMY, BENGALURU" at={w(19, 5.35)} tone="accent2" />
        </div>
        <div style={center(1200)}>
          <Stamp text="SL LEAD 1-0" at={w(23, 7.29)} size={92} />
        </div>
      </Punch>
      <Sfx at={0} name="whoosh" />
      <Sfx at={w(5, 1.41)} name="impact" />
      <Sfx at={w(17, 4.98)} name="click" />
      <Sfx at={w(23, 7.29)} name="impact" />
    </SceneBlock>

    {/* 2. PLAYERS TO WATCH */}
    <SceneBlock name="team" from={S.team[0]} to={S.team[1]}>
      <Section n={2} label="PLAYERS TO WATCH" at={S.team[0]} />
      <div style={{ ...box(320), display: "flex", justifyContent: "space-between" }}>
        <WatchList team="IND" title="INDIA" at={S.team[0] + 2} names={[{ n: "ROHIT", at: w(31, 9.3) }, { n: "VIRAT", at: w(32, 9.74) }, { n: "BUMRAH", at: w(34, 10.26) }, { n: "GILL (C)", at: 99999 }]} />
        <WatchList team="SL" title="SRI LANKA" at={w(38, 11.66)} names={[{ n: "KUSAL MENDIS", at: w(43, 12.54) }, { n: "NISSANKA", at: w(45, 13.77) }, { n: "HASARANGA", at: w(47, 14.81) }, { n: "RATHNAYAKE", at: 99999 }]} />
      </div>
      <div style={center(860)}>
        <Pill text="GAME CHANGERS" at={w(48, 15.49)} tone="accent" />
      </div>
      <div style={{ ...center(960), fontFamily: "Montserrat", fontWeight: 700, fontSize: 26, color: "#ffffffaa" }}>Squad players · playing XIs after the toss</div>
      <Sfx at={S.team[0]} name="whoosh" />
      <Sfx at={w(31, 9.3)} name="click" />
      <Sfx at={w(43, 12.54)} name="click" />
      <Sfx at={w(48, 15.49)} name="pop" />
    </SceneBlock>

    {/* 3. HEAD TO HEAD */}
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
            <Panel at={w(59, 18.11)} style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 26, opacity: 0.8 }}>ICC ODI RANK</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                <Emoji name="flag-in" size={46} /><span style={{ fontWeight: 900, fontSize: 64 }}>#1</span>
                <span style={{ width: 20 }} />
                <Emoji name="flag-lk" size={46} /><span style={{ fontWeight: 900, fontSize: 64 }}>#6</span>
              </div>
            </Panel>
            <Panel at={w(63, 19.63)} style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 26, opacity: 0.8 }}>THIS SERIES</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                <Emoji name="flag-lk" size={46} /><span style={{ fontWeight: 900, fontSize: 64 }}>1-0</span>
              </div>
            </Panel>
          </div>
        </div>
        <div style={center(1000)}>
          <Stamp text="FIRST PUNCH: SL" at={w(70, 21.51)} size={84} />
        </div>
      </Punch>
      <Sfx at={S.h2h[0]} name="whoosh" />
      <Sfx at={w(59, 18.11)} name="click" />
      <Sfx at={w(70, 21.51)} name="impact" />
    </SceneBlock>

    {/* 4. PITCH */}
    <SceneBlock name="pitch" from={S.pitch[0]} to={S.pitch[1]}>
      <Section n={4} label="PITCH REPORT" at={S.pitch[0]} />
      <Punch at={S.pitch[0]}>
        <div style={box(320)}>
          <PitchCard
            at={S.pitch[0]}
            title="CHINNASWAMY"
            rows={[
              { icon: "🏏", title: "Chhoti boundaries", detail: "India's highest here: 410/4", at: w(75, 23.42) },
              { icon: "🎯", title: "True bounce", detail: "Batting-friendly surface", at: w(77, 24.44) },
              { icon: "💧", title: "Shaam ki dew", detail: "Chasing side ko help", at: w(80, 25.39) },
            ]}
          />
        </div>
        <div style={center(1100)}>
          <Pill text="300+ ON THE CARDS?" at={w(88, 27.64)} tone="accent" />
        </div>
      </Punch>
      <Sfx at={S.pitch[0]} name="whoosh" />
      <Sfx at={w(75, 23.42)} name="click" />
      <Sfx at={w(77, 24.44)} name="click" />
      <Sfx at={w(80, 25.39)} name="click" />
      <Sfx at={w(88, 27.64)} name="pop" />
    </SceneBlock>

    {/* 5. KEY BATTLES */}
    <SceneBlock name="battles" from={S.battles[0]} to={S.battles[1]}>
      <Section n={5} label="KEY BATTLES" at={S.battles[0]} />
      <div style={box(310)}>
        <Battle n={1} at={w(95, 29.7)} a={{ i: "RS", name: "ROHIT", team: "IND" }} b={{ i: "DC", name: "CHAMEERA", team: "SL" }} />
        <Battle n={2} at={w(98, 30.98)} a={{ i: "VK", name: "KOHLI", team: "IND" }} b={{ i: "WH", name: "HASARANGA", team: "SL" }} />
        <Battle n={3} at={w(102, 32.49)} a={{ i: "KM", name: "MENDIS", team: "SL" }} b={{ i: "JB", name: "BUMRAH", team: "IND" }} />
      </div>
      <div style={center(1010)}>
        <Pill text="RESULT YAHIN SE?" at={w(111, 35.84)} tone="accent2" />
      </div>
      <Sfx at={w(95, 29.7)} name="impact" />
      <Sfx at={w(98, 30.98)} name="impact" />
      <Sfx at={w(102, 32.49)} name="impact" />
    </SceneBlock>

    {/* 6. TACTICAL EDGE */}
    <SceneBlock name="tactics" from={S.tactics[0]} to={S.tactics[1]}>
      <Section n={6} label="TACTICAL EDGE · OUR VIEW" at={S.tactics[0]} />
      <div style={box(300)}>
        <Kinetic size={96} lines={[[{ text: "KISKA", at: S.tactics[0] - 4 }, { text: "EDGE?", at: S.tactics[0] - 4, color: "accent" }]]} />
      </div>
      <div style={box(450)}>
        <Panel at={w(119, 37.98)}>
          <Edge at={w(119, 37.98)} dept="Experience" edge="IND" note="Rohit, Kohli, Gill" />
          <Edge at={w(121, 39.01)} dept="Death bowling" edge="IND" note="Bumrah" />
          <Edge at={w(123, 39.47)} dept="Spin" edge="EVEN" note="Kuldeep vs Hasaranga" />
          <Edge at={w(128, 41.64)} dept="Momentum" edge="SL" note="Won the 1st ODI" />
        </Panel>
      </div>
      <Sfx at={S.tactics[0]} name="whoosh" />
      <Sfx at={w(119, 37.98)} name="click" />
      <Sfx at={w(121, 39.01)} name="click" />
      <Sfx at={w(123, 39.47)} name="click" />
      <Sfx at={w(128, 41.64)} name="click" />
    </SceneBlock>

    {/* 7. PREDICTION */}
    <SceneBlock name="predict" from={S.predict[0]} to={S.predict[1]}>
      <Section n={7} label="OUR PREDICTION" at={S.predict[0]} />
      <Punch at={S.predict[0]}>
        <div style={box(320)}>
          <Kinetic size={104} lines={[[{ text: "WHO WINS", at: S.predict[0] }], [{ text: "2ND ODI?", at: S.predict[0] + 4, color: "accent" }]]} />
        </div>
        <div style={box(620)}>
          <Split at={w(135, 44.17)} big left={{ label: "INDIA", v: 55 }} right={{ label: "SRI LANKA", v: 45 }} />
        </div>
        <div style={center(1000)}>
          <Stamp text="EDGE: INDIA" at={w(137, 44.69)} tone="accent" size={72} />
        </div>
        <div style={{ ...center(880), fontFamily: "Montserrat", fontWeight: 700, fontSize: 26, color: "#ffffffaa" }}>Our opinion, not a model or a guarantee</div>
        <div style={center(1220)}>
          <Pill text="SERIES SEAL KAREGA SL?" at={w(148, 48.39)} tone="warn" />
        </div>
      </Punch>
      <Sfx at={S.predict[0]} name="rise" />
      <Sfx at={w(135, 44.17)} name="whoosh" />
      <Sfx at={w(137, 44.69)} name="impact" />
      <Sfx at={w(148, 48.39)} name="pop" />
    </SceneBlock>

    {/* CTA */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Punch at={S.cta[0]}>
        <div style={box(260)}>
          <Kinetic size={100} lines={[[{ text: "INDIA", at: S.cta[0] }, { text: "YA", at: S.cta[0] + 3 }, { text: "SRI LANKA?", at: S.cta[0] + 6, color: "accent" }], [{ text: "COMMENT KARO", at: w(152, 49.52), color: "accent2" }]]} />
        </div>
        <div style={center(640)}>
          <LogoMark at={w(158, 51.72)} size={400} />
        </div>
        <div style={center(1100)}>
          <Pill text="FOLLOW @odds._.decoded" at={w(164, 53.09)} tone="accent" />
        </div>
      </Punch>
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(164, 53.09)} name="ding" />
    </SceneBlock>

    <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: CAPTION_BOTTOM }}>
      <BigCaptions words={words} perChunk={3} size={50} keywords={["India", "Sri", "Lanka", "series", "Chinnaswamy", "Rohit", "Virat", "Kohli", "Bumrah", "Kusal", "Mendis", "Nissanka", "Hasaranga", "Chameera", "edge", "winner", "follow"]} />
    </div>
  </ReelFrame>
);
