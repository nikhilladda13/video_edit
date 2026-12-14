// Reel "ind-sl-odi2-analysis": IND vs SL 2nd ODI analysis for @odds._.decoded
// (must-win, pitch, predicted XIs, 5 players, record). Swara voice, Odds Decoded brand.
import React from "react";
import { oddsDecoded } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { CAPTION_BOTTOM, SAFE_BOX } from "../../layout";
import { BigCaptions, Kinetic, MusicBed, Pill, ProgressBar, Punch, Sfx } from "../../motion";
import { CricketBackground, LogoMark, PitchCard, PlayerBadge, PlayerStatCard, RecordGrid, ScoreCompare, Stamp, XIBoard } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ind-sl-odi2-analysis/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ind-sl-odi2-analysis/vo.wav";
export const durationInFrames = t.duration(1.2);

const w = (i: number, fb: number) => t.at(i, fb);

const S = {
  hook: [0, w(14, 4.7)],
  vizag: [w(14, 4.7), w(32, 10.0)],
  pitch: [w(32, 10.0), w(51, 18.1)],
  ind: [w(51, 18.1), w(81, 29.0)],
  sl: [w(81, 29.0), w(88, 31.7)],
  five: [w(88, 31.7), w(93, 33.5)],
  kohli: [w(93, 33.5), w(101, 36.6)],
  rohit: [w(101, 36.6), w(105, 38.7)],
  bumrah: [w(105, 38.7), w(116, 43.3)],
  mendis: [w(116, 43.3), w(121, 45.5)],
  pavan: [w(121, 45.5), w(131, 49.9)],
  record: [w(131, 49.9), w(149, 56.4)],
  cta: [w(149, 56.4), durationInFrames],
} as const;

const box = (top: number): React.CSSProperties => ({ position: "absolute", left: SAFE_BOX.x, top, width: SAFE_BOX.width });
const center = (top: number, gap = 40): React.CSSProperties => ({ ...box(top), display: "flex", justifyContent: "center", alignItems: "center", gap });

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecoded, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <CricketBackground />
    <ProgressBar total={durationInFrames} />
    <MusicBed src="music/pulse.wav" volume={0.07} total={durationInFrames} />

    {/* HOOK: must win */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Punch at={-12}>
        <div style={box(250)}>
          <Kinetic
            size={118}
            lines={[
              [{ text: "KAL", at: 0 }, { text: "HAARE", at: w(1, 0.3), color: "warn" }],
              [{ text: "=", at: w(2, 1.0) }, { text: "SERIES", at: w(3, 1.1), color: "accent" }, { text: "GAYI", at: w(4, 1.5), color: "accent" }],
            ]}
          />
        </div>
        <div style={center(640)}>
          <Pill text="🇱🇰 SL LEAD 1-0" at={w(5, 2.1)} tone="warn" />
          <Pill text="DEC 16 · 2 PM" at={w(8, 2.8)} tone="accent" />
        </div>
        <div style={center(800)}>
          <Stamp text="MUST WIN" at={w(10, 3.5)} size={120} />
        </div>
        <div style={center(1060)}>
          <Pill text="📍 CHINNASWAMY, BENGALURU" at={w(8, 2.8) + 4} tone="accent2" />
        </div>
      </Punch>
      <Sfx at={0} name="whoosh" />
      <Sfx at={w(1, 0.3)} name="pop" />
      <Sfx at={w(5, 2.1)} name="click" />
      <Sfx at={w(10, 3.5)} name="impact" />
    </SceneBlock>

    {/* VIZAG CONTEXT */}
    <SceneBlock name="vizag" from={S.vizag[0]} to={S.vizag[1]}>
      <Punch at={S.vizag[0]} from="up">
        <div style={box(280)}>
          <Kinetic size={84} lines={[[{ text: "1ST ODI", at: S.vizag[0], color: "accent" }, { text: "· VIZAG", at: S.vizag[0] + 4 }]]} />
        </div>
        <div style={box(470)}>
          <ScoreCompare
            rows={[
              { team: "IND", name: "INDIA", score: "340", overs: "49.5 overs", at: S.vizag[0] + 3 },
              { team: "SL", name: "SRI LANKA", score: "345/4", overs: "42.1 overs", at: w(22, 7.0), win: true },
            ]}
            result="SL WON · 47 BALLS LEFT"
            resultAt={w(25, 7.7)}
          />
        </div>
      </Punch>
      <Sfx at={S.vizag[0]} name="whoosh" />
      <Sfx at={w(16, 5.3)} name="click" />
      <Sfx at={w(22, 7.0)} name="click" />
      <Sfx at={w(25, 7.7)} name="impact" />
    </SceneBlock>

    {/* PITCH */}
    <SceneBlock name="pitch" from={S.pitch[0]} to={S.pitch[1]}>
      <Punch at={S.pitch[0]}>
        <div style={box(250)}>
          <PitchCard
            at={S.pitch[0]}
            title="CHINNASWAMY"
            rows={[
              { icon: "🏏", title: "Chhoti boundaries", detail: "Avg 1st-innings score: 267", at: w(36, 11.9) },
              { icon: "💧", title: "Shaam ki dew", detail: "Gend geeli, spinners ko mushkil", at: w(38, 13.1) },
              { icon: "🎯", title: "Chasing edge", detail: "Chasing 15 jeet · Batting first 13", at: w(42, 14.3) },
            ]}
          />
        </div>
        <div style={center(1080)}>
          <Pill text="🪙 TOSS JEETO → CHASE" at={w(47, 16.1)} tone="accent2" />
        </div>
      </Punch>
      <Sfx at={S.pitch[0]} name="whoosh" />
      <Sfx at={w(36, 11.9)} name="click" />
      <Sfx at={w(38, 13.1)} name="click" />
      <Sfx at={w(42, 14.3)} name="click" />
      <Sfx at={w(47, 16.1)} name="pop" />
    </SceneBlock>

    {/* INDIA PREDICTED XI */}
    <SceneBlock name="ind" from={S.ind[0]} to={S.ind[1]}>
      <Punch at={S.ind[0]} from="left">
        <div style={box(250)}>
          <XIBoard
            team="IND"
            title="INDIA · PREDICTED XI"
            at={S.ind[0]}
            players={[
              { name: "ROHIT" },
              { name: "GILL (C)" },
              { name: "KOHLI" },
              { name: "KISHAN", flagAt: w(76, 27.0), note: "FITNESS?", swapTo: "IYER", swapAt: w(80, 28.4) },
              { name: "RAHUL (WK)" },
              { name: "JADEJA", flagAt: w(55, 19.8), note: "6-0-37-0" },
              { name: "NITISH" },
              { name: "KULDEEP", flagAt: w(55, 19.8) + 4, note: "10-1-79-0" },
              { name: "BRAR" },
              { name: "ARSHDEEP", flagAt: w(65, 23.0), note: "7-0-65-0", swapTo: "SIRAJ", swapAt: w(72, 25.7) },
              { name: "BUMRAH" },
            ]}
          />
        </div>
        <div style={center(1200)}>
          <Pill text="SPINNERS: 16 OVERS, 0 WKTS" at={w(57, 20.6)} tone="warn" />
        </div>
      </Punch>
      <Sfx at={S.ind[0]} name="whoosh" />
      <Sfx at={w(55, 19.8)} name="impact" />
      <Sfx at={w(65, 23.0)} name="click" />
      <Sfx at={w(72, 25.7)} name="ding" />
      <Sfx at={w(76, 27.0)} name="click" />
      <Sfx at={w(80, 28.4)} name="ding" />
    </SceneBlock>

    {/* SRI LANKA XI */}
    <SceneBlock name="sl" from={S.sl[0]} to={S.sl[1]}>
      <Punch at={S.sl[0]} from="right">
        <div style={box(250)}>
          <XIBoard
            team="SL"
            title="SRI LANKA · XI"
            at={S.sl[0] - 20}
            players={[
              { name: "AVISHKA" }, { name: "NISSANKA" }, { name: "MENDIS (C)" },
              { name: "RATHNAYAKE" }, { name: "LIYANAGE" }, { name: "SHANAKA" },
              { name: "HASARANGA" }, { name: "WELLALAGE" }, { name: "CHAMEERA" },
              { name: "ASITHA" }, { name: "MADUSHANKA" },
            ]}
          />
        </div>
        <div style={center(1170)}>
          <Stamp text="SAME XI" at={w(87, 30.8)} tone="accent2" size={80} />
        </div>
      </Punch>
      <Sfx at={S.sl[0]} name="whoosh" />
      <Sfx at={w(87, 30.8)} name="impact" />
    </SceneBlock>

    {/* 5 PLAYERS */}
    <SceneBlock name="five" from={S.five[0]} to={S.five[1]}>
      <Punch at={S.five[0]}>
        <div style={box(330)}>
          <Kinetic size={150} lines={[[{ text: "5", at: S.five[0], color: "accent", big: true }, { text: "PLAYERS", at: S.five[0] + 4 }], [{ text: "TO WATCH", at: S.five[0] + 10, color: "accent2" }]]} />
        </div>
        <div style={center(1000, 30)}>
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
          <PlayerStatCard first="Virat" last="Kohli" initials="VK" team="IND" at={S.kohli[0]} stat="136" statSub="(96)" statLabel="Last match, Vizag"
            facts={[{ label: "Strike rate", value: "141.7", at: w(95, 34.5) + 6 }, { label: "Stand with Rohit", value: "230", at: w(98, 35.3) }]}
            tag="🔥 IN FORM" tagAt={w(99, 35.5)} />
        </div>
      </Punch>
      <Sfx at={S.kohli[0]} name="whoosh" />
      <Sfx at={S.kohli[0] + 14} name="impact" />
    </SceneBlock>

    <SceneBlock name="rohit" from={S.rohit[0]} to={S.rohit[1]}>
      <Punch at={S.rohit[0]} from="left">
        <div style={box(340)}>
          <PlayerStatCard first="Rohit" last="Sharma" initials="RS" team="IND" at={S.rohit[0]} stat="116" statSub="(108)" statLabel="Last match, Vizag"
            facts={[{ label: "Strike rate", value: "107.4", at: w(103, 37.6) + 4 }, { label: "200+ stands with VK", value: "6", at: w(104, 37.8) + 6 }]}
            tag="💯 BACK-TO-BACK?" tagAt={w(104, 37.8) + 12} />
        </div>
      </Punch>
      <Sfx at={S.rohit[0]} name="whoosh" />
      <Sfx at={S.rohit[0] + 14} name="impact" />
    </SceneBlock>

    <SceneBlock name="bumrah" from={S.bumrah[0]} to={S.bumrah[1]}>
      <Punch at={S.bumrah[0]} from="right">
        <div style={box(340)}>
          <PlayerStatCard first="Jasprit" last="Bumrah" initials="JB" team="IND" at={S.bumrah[0]} stat="5.44" statSub="econ" statLabel="Jab baaki sab pite"
            facts={[{ label: "Figures", value: "1/49", at: w(107, 40.0) }, { label: "Overs", value: "9", at: w(109, 40.4) }]}
            tag="🛡️ LONE FIGHTER" tagAt={w(112, 41.9)} />
        </div>
      </Punch>
      <Sfx at={S.bumrah[0]} name="whoosh" />
      <Sfx at={S.bumrah[0] + 14} name="impact" />
    </SceneBlock>

    <SceneBlock name="mendis" from={S.mendis[0]} to={S.mendis[1]}>
      <Punch at={S.mendis[0]} from="left">
        <div style={box(340)}>
          <PlayerStatCard first="Kusal" last="Mendis" initials="KM" team="SL" at={S.mendis[0]} stat="123" statSub="(95)" statLabel="Captain · Keeper"
            facts={[{ label: "Strike rate", value: "129.5", at: w(118, 44.4) + 4 }, { label: "3rd-wkt stand", value: "243", at: w(119, 44.7) + 6 }]}
            tag="👑 SL CAPTAIN" tagAt={w(120, 44.9) + 4} />
        </div>
      </Punch>
      <Sfx at={S.mendis[0]} name="whoosh" />
      <Sfx at={S.mendis[0] + 14} name="impact" />
    </SceneBlock>

    <SceneBlock name="pavan" from={S.pavan[0]} to={S.pavan[1]}>
      <Punch at={S.pavan[0]} from="right">
        <div style={box(340)}>
          <PlayerStatCard first="Pavan" last="Rathnayake" initials="PR" team="SL" at={S.pavan[0]} stat="119" statSub="(87)" statLabel="Last match, Vizag"
            facts={[{ label: "ODI innings", value: "14", at: w(125, 47.3) }, { label: "ODI centuries", value: "4", at: w(128, 48.2) }]}
            tag="⚡ FASTEST SL TO 4 TONS" tagAt={w(130, 49.0)} />
        </div>
      </Punch>
      <Sfx at={S.pavan[0]} name="whoosh" />
      <Sfx at={w(128, 48.2)} name="impact" />
    </SceneBlock>

    {/* RECORD */}
    <SceneBlock name="record" from={S.record[0]} to={S.record[1]}>
      <Punch at={S.record[0]}>
        <div style={box(240)}>
          <Kinetic size={84} lines={[[{ text: "INDIA vs SL", at: S.record[0] }], [{ text: "ODI WINS", at: S.record[0] + 6, color: "accent" }]]} />
        </div>
        <div style={box(530)}>
          <RecordGrid at={S.record[0] + 6} fillEnd={w(138, 52.1)} fill={99} finalAt={w(139, 52.4)} size={60} />
        </div>
        <div style={center(1330)}>
          <Pill text="🌍 FIRST TEAM EVER" at={w(145, 54.9)} tone="accent2" />
        </div>
      </Punch>
      <Sfx at={S.record[0]} name="rise" />
      <Sfx at={w(139, 52.4)} name="ding" />
      <Sfx at={w(145, 54.9)} name="impact" />
    </SceneBlock>

    {/* CTA */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Punch at={S.cta[0]}>
        <div style={box(260)}>
          <Kinetic size={104} lines={[[{ text: "APNI", at: S.cta[0] }, { text: "INDIA XI", at: w(150, 56.8), color: "accent" }], [{ text: "COMMENT KARO", at: w(152, 57.4), color: "accent2" }]]} />
        </div>
        <div style={center(620)}>
          <LogoMark at={S.cta[0] + 6} size={420} />
        </div>
        <div style={center(1080)}>
          <Pill text="FOLLOW @odds._.decoded" at={S.cta[0] + 12} tone="accent" />
        </div>
      </Punch>
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(152, 57.4)} name="pop" />
    </SceneBlock>

    <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: CAPTION_BOTTOM }}>
      <BigCaptions words={words} perChunk={3} size={64} keywords={["India", "series", "Chinnaswamy", "Siraj", "Iyer", "Virat", "Rohit", "Bumrah", "Kusal", "Pavan", "sauvi", "eleven"]} />
    </div>
  </ReelFrame>
);
