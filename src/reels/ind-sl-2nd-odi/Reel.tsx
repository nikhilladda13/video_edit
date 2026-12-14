// Reel "ind-sl-2nd-odi": India vs Sri Lanka 2nd ODI preview (Bengaluru, 16 Dec 2026).
// Cricket-broadcast look (cricketBlue preset), Swara voice, every cut on a spoken word.
import React from "react";
import { cricketBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { CAPTION_BOTTOM, SAFE_BOX } from "../../layout";
import { BigCaptions, Kinetic, MusicBed, Pill, ProgressBar, Punch, Sfx, StatSlam } from "../../motion";
import { CollapseStrip, CricketBackground, FixtureCard, PitchCard, PlayerBadge, PlayerStatCard, RecordGrid, ScoreCompare } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ind-sl-2nd-odi/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ind-sl-2nd-odi/vo.wav";
export const durationInFrames = t.duration(0.9);

const w = (i: number, fb: number) => t.at(i, fb);

const S = {
  hook: [0, w(11, 4.5)],
  tease: [w(11, 4.5), w(27, 9.2)],
  recap: [w(27, 9.2), w(39, 14.0)],
  collapse: [w(39, 14.0), w(51, 17.7)],
  chase: [w(51, 17.7), w(68, 23.8)],
  pitch: [w(68, 23.8), w(80, 28.6)],
  five: [w(80, 28.6), w(85, 30.6)],
  kohli: [w(85, 30.6), w(93, 33.6)],
  rohit: [w(93, 33.6), w(97, 35.8)],
  bumrah: [w(97, 35.8), w(108, 40.1)],
  mendis: [w(108, 40.1), w(113, 42.3)],
  pavan: [w(113, 42.3), w(123, 46.7)],
  record: [w(123, 46.7), w(154, 56.7)],
  cta: [w(154, 56.7), durationInFrames],
} as const;

const box = (top: number): React.CSSProperties => ({ position: "absolute", left: SAFE_BOX.x, top, width: SAFE_BOX.width });
const center = (top: number): React.CSSProperties => ({ ...box(top), display: "flex", justifyContent: "center", gap: 40 });

export const Reel: React.FC<ReelProps> = ({ brand = cricketBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <CricketBackground />
    <ProgressBar total={durationInFrames} />
    <MusicBed src="music/pulse.wav" volume={0.07} total={durationInFrames} />

    {/* HOOK: 340 runs, 2 centuries, still lost */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Punch at={-12}>
        <div style={box(260)}>
          <Kinetic
            size={112}
            lines={[
              [{ text: "340", at: 0, color: "accent2", big: true }, { text: "RUNS", at: w(1, 0.5) }],
              [{ text: "2", at: w(3, 1.4), color: "accent2", big: true }, { text: "CENTURIES", at: w(4, 1.8) }],
              [{ text: "PHIR BHI", at: w(6, 2.8) }],
              [{ text: "HAAR GAYE", at: w(9, 3.6), color: "warn", big: true }],
            ]}
          />
        </div>
      </Punch>
      <Sfx at={0} name="whoosh" />
      <Sfx at={w(0, 0.1) + 2} name="pop" />
      <Sfx at={w(3, 1.4)} name="pop" />
      <Sfx at={w(9, 3.6)} name="impact" />
    </SceneBlock>

    {/* TEASE: fixture + world record "end mein" */}
    <SceneBlock name="tease" from={S.tease[0]} to={S.tease[1]}>
      <Punch at={S.tease[0]} from="up">
        <div style={box(260)}>
          <FixtureCard at={S.tease[0]} month="DEC" day="16" vs="SRI LANKA" match="2ND ODI · 2 PM" venue="BENGALURU" ground="M. Chinnaswamy Stadium" />
        </div>
        <div style={center(1030)}>
          <Pill text="🌍 WORLD RECORD?" at={w(19, 6.6)} tone="accent2" />
          <Pill text="END MEIN 👀" at={w(24, 8.2)} tone="warn" />
        </div>
      </Punch>
      <Sfx at={S.tease[0]} name="whoosh" />
      <Sfx at={w(19, 6.6)} name="rise" />
      <Sfx at={w(24, 8.2)} name="pop" />
    </SceneBlock>

    {/* RECAP: Rohit + Virat 230 stand */}
    <SceneBlock name="recap" from={S.recap[0]} to={S.recap[1]}>
      <Punch at={S.recap[0]}>
        <div style={box(260)}>
          <Kinetic size={96} lines={[[{ text: "VIZAG", at: S.recap[0], color: "accent" }, { text: "POST-MORTEM", at: S.recap[0] + 6 }]]} />
        </div>
        <div style={center(480)}>
          <PlayerBadge initials="RS" team="IND" size={210} at={w(31, 11.3)} label="Rohit" />
          <PlayerBadge initials="VK" team="IND" size={210} at={w(33, 11.8)} label="Virat" />
        </div>
        <div style={box(830)}>
          <StatSlam value={230} label="RUN PARTNERSHIP · 2ND WICKET" at={w(35, 12.4)} tone="accent2" size={230} countFrames={14} />
        </div>
      </Punch>
      <Sfx at={S.recap[0]} name="whoosh" />
      <Sfx at={w(31, 11.3)} name="pop" />
      <Sfx at={w(35, 12.4) + 14} name="impact" />
    </SceneBlock>

    {/* COLLAPSE: 276/2 -> 340 all out */}
    <SceneBlock name="collapse" from={S.collapse[0]} to={S.collapse[1]}>
      <Punch at={S.collapse[0]} from="left">
        <div style={box(280)}>
          <Kinetic size={96} lines={[[{ text: "PHIR", at: S.collapse[0] }, { text: "COLLAPSE", at: S.collapse[0] + 5, color: "warn" }]]} />
        </div>
        <div style={box(520)}>
          <CollapseStrip at={w(40, 14.5)} endAt={w(49, 16.9)} from={{ runs: 276, wkts: 2 }} to={{ runs: 340, wkts: 10 }} />
        </div>
      </Punch>
      <Sfx at={S.collapse[0]} name="whoosh" />
      <Sfx at={w(47, 16.2)} name="click" />
      <Sfx at={w(49, 16.9)} name="impact" />
    </SceneBlock>

    {/* CHASE: SL 345/4, two centuries */}
    <SceneBlock name="chase" from={S.chase[0]} to={S.chase[1]}>
      <Punch at={S.chase[0]} from="right">
        <div style={center(250)}>
          <PlayerBadge initials="KM" team="SL" size={190} at={w(52, 18.0)} label="Mendis 123" />
          <PlayerBadge initials="PR" team="SL" size={190} at={w(55, 19.0)} label="Rathnayake 119" />
        </div>
        <div style={box(620)}>
          <ScoreCompare
            rows={[
              { team: "IND", name: "INDIA", score: "340", overs: "49.5 overs", at: S.chase[0] + 4 },
              { team: "SL", name: "SRI LANKA", score: "345/4", overs: "42.1 overs", at: w(60, 21.0), win: true },
            ]}
            result="47 BALLS BAAKI · SL WIN"
            resultAt={w(61, 21.2)}
          />
        </div>
      </Punch>
      <Sfx at={S.chase[0]} name="whoosh" />
      <Sfx at={w(52, 18.0)} name="pop" />
      <Sfx at={w(55, 19.0)} name="pop" />
      <Sfx at={w(61, 21.2)} name="impact" />
    </SceneBlock>

    {/* PITCH REPORT */}
    <SceneBlock name="pitch" from={S.pitch[0]} to={S.pitch[1]}>
      <Punch at={S.pitch[0]} from="up">
        <div style={box(250)}>
          <PitchCard
            at={S.pitch[0]}
            title="CHINNASWAMY"
            rows={[
              { icon: "🏏", title: "Chhoti boundaries", detail: "Runs ki baarish · avg 1st inns 267", at: w(70, 24.8) },
              { icon: "💧", title: "Shaam ki dew", detail: "Spinners ki grip mushkil", at: w(72, 25.9) },
              { icon: "🎯", title: "Chasing edge", detail: "Chase 15 jeet · Bat first 13", at: w(76, 27.1) },
            ]}
          />
        </div>
      </Punch>
      <Sfx at={S.pitch[0]} name="whoosh" />
      <Sfx at={w(70, 24.8)} name="click" />
      <Sfx at={w(72, 25.9)} name="click" />
      <Sfx at={w(76, 27.1)} name="click" />
    </SceneBlock>

    {/* 5 PLAYERS */}
    <SceneBlock name="five" from={S.five[0]} to={S.five[1]}>
      <Punch at={S.five[0]}>
        <div style={box(330)}>
          <Kinetic size={150} lines={[[{ text: "5", at: S.five[0], color: "accent2", big: true }, { text: "PLAYERS", at: S.five[0] + 4 }], [{ text: "TO WATCH", at: S.five[0] + 10, color: "accent" }]]} />
        </div>
        <div style={center(1000)}>
          {[["VK", "IND"], ["RS", "IND"], ["JB", "IND"], ["KM", "SL"], ["PR", "SL"]].map(([i, tm], k) => (
            <PlayerBadge key={i} initials={i} team={tm as "IND" | "SL"} size={140} at={S.five[0] + 8 + k * 4} />
          ))}
        </div>
      </Punch>
      <Sfx at={S.five[0]} name="rise" />
      <Sfx at={S.five[0] + 8} name="pop" />
    </SceneBlock>

    {/* PLAYER CARDS */}
    <SceneBlock name="kohli" from={S.kohli[0]} to={S.kohli[1]}>
      <Punch at={S.kohli[0]} from="right">
        <div style={box(340)}>
          <PlayerStatCard first="Virat" last="Kohli" initials="VK" team="IND" at={S.kohli[0]} stat="136" statSub="(96)" statLabel="1st ODI, Vizag"
            facts={[{ label: "Strike rate", value: "141.7", at: w(87, 31.6) + 6 }, { label: "Stand with Rohit", value: "230", at: w(87, 31.6) + 12 }]}
            tag="🔥 IN FORM" tagAt={w(89, 32.4)} />
        </div>
      </Punch>
      <Sfx at={S.kohli[0]} name="whoosh" />
      <Sfx at={S.kohli[0] + 14} name="impact" />
    </SceneBlock>

    <SceneBlock name="rohit" from={S.rohit[0]} to={S.rohit[1]}>
      <Punch at={S.rohit[0]} from="left">
        <div style={box(340)}>
          <PlayerStatCard first="Rohit" last="Sharma" initials="RS" team="IND" at={S.rohit[0]} stat="116" statSub="(108)" statLabel="1st ODI, Vizag"
            facts={[{ label: "Strike rate", value: "107.4", at: w(95, 34.6) + 4 }, { label: "200+ stands with VK", value: "6", at: w(95, 34.6) + 10 }]}
            tag="💯 BACK-TO-BACK?" tagAt={w(95, 34.6) + 14} />
        </div>
      </Punch>
      <Sfx at={S.rohit[0]} name="whoosh" />
      <Sfx at={S.rohit[0] + 14} name="impact" />
    </SceneBlock>

    <SceneBlock name="bumrah" from={S.bumrah[0]} to={S.bumrah[1]}>
      <Punch at={S.bumrah[0]} from="right">
        <div style={box(340)}>
          <PlayerStatCard first="Jasprit" last="Bumrah" initials="JB" team="IND" at={S.bumrah[0]} stat="1/49" statSub="(9 ov)" statLabel="Jab baaki sab pite"
            facts={[{ label: "Economy", value: "5.44", at: w(102, 38.1) }, { label: "Spinners' wkts", value: "0", at: w(106, 39.1) }]}
            tag="🛡️ LONE FIGHTER" tagAt={w(106, 39.1) + 6} />
        </div>
      </Punch>
      <Sfx at={S.bumrah[0]} name="whoosh" />
      <Sfx at={S.bumrah[0] + 14} name="impact" />
    </SceneBlock>

    <SceneBlock name="mendis" from={S.mendis[0]} to={S.mendis[1]}>
      <Punch at={S.mendis[0]} from="left">
        <div style={box(340)}>
          <PlayerStatCard first="Kusal" last="Mendis" initials="KM" team="SL" at={S.mendis[0]} stat="123" statSub="(95)" statLabel="Captain · Keeper"
            facts={[{ label: "Strike rate", value: "129.5", at: w(110, 41.2) + 4 }, { label: "3rd-wkt stand", value: "243", at: w(110, 41.2) + 10 }]}
            tag="👑 SL CAPTAIN" tagAt={w(110, 41.2) + 12} />
        </div>
      </Punch>
      <Sfx at={S.mendis[0]} name="whoosh" />
      <Sfx at={S.mendis[0] + 14} name="impact" />
    </SceneBlock>

    <SceneBlock name="pavan" from={S.pavan[0]} to={S.pavan[1]}>
      <Punch at={S.pavan[0]} from="right">
        <div style={box(340)}>
          <PlayerStatCard first="Pavan" last="Rathnayake" initials="PR" team="SL" at={S.pavan[0]} stat="119" statSub="(87)" statLabel="1st ODI, Vizag"
            facts={[{ label: "ODI innings", value: "14", at: w(117, 44.0) }, { label: "ODI centuries", value: "4", at: w(120, 44.9) }]}
            tag="⚡ FASTEST SL TO 4 TONS" tagAt={w(120, 44.9) + 8} />
        </div>
      </Punch>
      <Sfx at={S.pavan[0]} name="whoosh" />
      <Sfx at={w(120, 44.9)} name="impact" />
    </SceneBlock>

    {/* RECORD: 99 -> 100 wins vs one team */}
    <SceneBlock name="record" from={S.record[0]} to={S.record[1]}>
      <Punch at={S.record[0]}>
        <div style={box(240)}>
          <Kinetic size={84} lines={[[{ text: "INDIA vs SL", at: S.record[0] }], [{ text: "ODI WINS", at: w(125, 47.1), color: "accent" }]]} />
        </div>
        <div style={box(530)}>
          <RecordGrid at={w(126, 47.8)} fillEnd={w(133, 49.6) + 8} fill={99} finalAt={w(146, 53.8)} size={60} />
        </div>
        <div style={center(1330)}>
          <Pill text="FIRST TEAM EVER" at={w(150, 55.2)} tone="accent2" />
        </div>
      </Punch>
      <Sfx at={S.record[0]} name="rise" />
      <Sfx at={w(133, 49.6)} name="impact" />
      <Sfx at={w(146, 53.8)} name="ding" />
      <Sfx at={w(150, 55.2)} name="impact" />
    </SceneBlock>

    {/* CTA */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Punch at={S.cta[0]}>
        <div style={box(330)}>
          <Kinetic size={110} lines={[[{ text: "SCORE", at: S.cta[0], color: "accent2" }], [{ text: "PREDICT", at: S.cta[0] + 5 }, { text: "KARO", at: S.cta[0] + 10 }]]} />
        </div>
        <div style={center(700)}>
          <PlayerBadge initials="IND" team="IND" size={200} at={S.cta[0] + 8} label="___ / ___" />
          <PlayerBadge initials="SL" team="SL" size={200} at={S.cta[0] + 12} label="___ / ___" />
        </div>
        <div style={center(1060)}>
          <Pill text="💬 COMMENT BELOW 👇" at={w(157, 57.9)} tone="accent" />
        </div>
      </Punch>
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(157, 57.9)} name="pop" />
    </SceneBlock>

    <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: CAPTION_BOTTOM }}>
      <BigCaptions words={words} perChunk={3} size={64} keywords={["India", "Virat", "Rohit", "Bumrah", "Kusal", "Pavan", "record", "Bengaluru", "Chinnaswamy", "hundred"]} />
    </div>
  </ReelFrame>
);
