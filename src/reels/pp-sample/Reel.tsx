// Reel "pp-sample": Paisa Plot style sample (EP 01 cold open: Rohan's first salary).
// Directed voice (tools/voice/directed.py), daily template (src/paisaplot/Template.tsx).
import React from "react";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { CAPTION_BOTTOM, SAFE_BOX } from "../../layout";
import { BigCaptions, MusicBed, Punch, Sfx, Shake } from "../../motion";
import { CORAL, Chip, LIME, Money, NextEpisode, PPFrame, RohanScene, SalaryBar, Say, SmsPhone } from "../../paisaplot/Template";
import { timing } from "../../timing";
import { FONTS } from "../../fonts";
import words from "../../../public/reels/pp-sample/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-sample/vo.wav";
const END_AT = t.at(62, 31.3) + 26;
export const durationInFrames = END_AT + 3 * 30;

const w = (i: number, fb: number) => t.at(i, fb);
const S = {
  hook: [0, w(10, 6.15)],
  rohan: [w(10, 6.15), w(19, 10.07)],
  chart: [w(19, 10.07), w(39, 19.42)],
  punch: [w(39, 19.42), w(44, 22.69)],
  soft: [w(44, 22.69), w(51, 25.93)],
  cliff: [w(51, 25.93), END_AT],
  end: [END_AT, durationInFrames],
} as const;
const box = (top: number): React.CSSProperties => ({ position: "absolute", left: SAFE_BOX.x, top, width: SAFE_BOX.width });
const center = (top: number): React.CSSProperties => ({ ...box(top), display: "flex", justifyContent: "center", gap: 18, flexWrap: "wrap" });

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <PPFrame ep="EP 01" series="rohan ki kahani" total={durationInFrames} />
    <MusicBed src="music/pulse.wav" volume={0.05} total={durationInFrames} />

    {/* HOOK */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <div style={box(480)}>
        <Say size={150} words={[{ t: "pehli", at: 0 }, { t: "salary.", at: w(1, 0.6), c: LIME }]} />
      </div>
      <div style={box(720)}>
        <Shake at={w(9, 4.76)} strength={18}>
          <Money at={w(2, 1.38)} to={32000} dur={22} size={230} strike={false} />
        </Shake>
      </div>
      <div style={box(1010)}>
        <Say size={96} words={[{ t: "5 din mein...", at: w(5, 3.04) }]} />
      </div>
      <div style={box(1110)}>
        <Say size={170} words={[{ t: "khatam.", at: w(9, 4.76), c: CORAL }]} />
      </div>
      <Sfx at={w(2, 1.38)} name="rise" />
      <Sfx at={w(9, 4.76)} name="impact" />
    </SceneBlock>

    {/* ROHAN */}
    <SceneBlock name="rohan" from={S.rohan[0]} to={S.rohan[1]}>
      <Punch at={S.rohan[0]} from="up">
        <div style={box(330)}>
          <Say size={110} words={[{ t: "ye", at: S.rohan[0] }, { t: "rohan", at: w(11, 6.43), c: LIME }, { t: "hai.", at: w(12, 6.71) }]} />
        </div>
        <div style={box(500)}>
          <RohanScene at={S.rohan[0] + 4} />
        </div>
        <div style={center(1300)}>
          <Chip text="24 saal" at={w(13, 7.29)} />
          <Chip text="📍 pune" at={w(15, 8.35)} />
          <Chip text="pehli naukri" at={w(17, 8.86)} tone="lime" />
        </div>
      </Punch>
      <Sfx at={S.rohan[0]} name="whoosh" />
      <Sfx at={w(13, 7.29)} name="pop" />
      <Sfx at={w(17, 8.86)} name="pop" />
    </SceneBlock>

    {/* CHART */}
    <SceneBlock name="chart" from={S.chart[0]} to={S.chart[1]}>
      <Punch at={S.chart[0]} from="right">
        <div style={box(360)}>
          <SalaryBar
            salary={32000}
            leftAt={w(39, 19.42) - 2}
            items={[
              { label: "rent", icon: "🏠", amount: 11000, at: w(19, 10.07) },
              { label: "ghar bheje", icon: "👨‍👩‍👧", amount: 8000, at: w(22, 11.73) },
              { label: "phone EMI", icon: "📱", amount: 4500, at: w(26, 13.63) },
              { label: "party + swiggy", icon: "🍕", amount: 7700, at: w(32, 16.21) },
            ]}
          />
        </div>
      </Punch>
      <Sfx at={S.chart[0]} name="whoosh" />
      {[19, 22, 26, 32].map((i, k) => (
        <Sfx key={i} at={w(i, 10 + k * 2)} name="click" />
      ))}
    </SceneBlock>

    {/* PUNCH: 800 left */}
    <SceneBlock name="punch" from={S.punch[0]} to={S.punch[1]}>
      <div style={box(560)}>
        <Say size={120} words={[{ t: "aur", at: S.punch[0] }, { t: "bache?", at: w(40, 19.68) }]} />
      </div>
      <div style={box(760)}>
        <Shake at={w(41, 20.67)} strength={14}>
          <Money at={w(41, 20.67)} from={32000} to={800} dur={14} size={300} color={CORAL} />
        </Shake>
        <div style={{ fontFamily: FONTS.Bricolage, color: "#F5F5EF", opacity: w(41, 20.67) ? 0.6 : 0, fontSize: 46, fontWeight: 600, marginTop: 10 }}>₹32,000 mein se.</div>
      </div>
      <Sfx at={w(41, 20.67) + 12} name="impact" />
    </SceneBlock>

    {/* SOFT: you are Rohan */}
    <SceneBlock name="soft" from={S.soft[0]} to={S.soft[1]}>
      <div style={box(560)}>
        <Say size={120} words={[{ t: "sach batao...", at: S.soft[0] }, { t: "aap bhi", at: w(46, 23.91) }, { t: "rohan", at: w(48, 24.41), c: LIME }, { t: "ho na?", at: w(49, 24.76) }]} />
      </div>
      <div style={center(1030)}>
        <Chip text="🙋 haan, main hoon" at={w(49, 24.76)} tone="lime" />
        <Chip text="nahi, mera hisaab sahi hai" at={w(50, 24.94)} />
      </div>
      <Sfx at={w(50, 24.94)} name="pop" />
    </SceneBlock>

    {/* CLIFFHANGER */}
    <SceneBlock name="cliff" from={S.cliff[0]} to={S.cliff[1]}>
      <div style={box(340)}>
        <Say size={96} words={[{ t: "aur tabhi...", at: S.cliff[0] }]} />
      </div>
      <div style={{ ...center(480) }}>
        <SmsPhone at={w(57, 28.41)} from="HDFC-Offers" preview="Congratulations Rohan! Aapke liye ₹2,00,000 ka pre-approved loan ready hai. Abhi claim karein:" blurAfter={4} />
      </div>
      <Sfx at={w(57, 28.41)} name="ding" />
    </SceneBlock>

    {/* NEXT EPISODE */}
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
      <NextEpisode at={END_AT} next="EP 02" title="₹2 lakh ka 'free' loan. sach mein free?" />
      <Sfx at={END_AT} name="whoosh" />
    </SceneBlock>

    <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: CAPTION_BOTTOM }}>
      <BigCaptions words={words} perChunk={3} size={62} lowercase pill="accent" keywords={["Rohan", "Khatam", "salary", "SMS"]} />
    </div>
  </ReelFrame>
);
