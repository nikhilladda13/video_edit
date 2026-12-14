// Reel "dm-buttons": 3 data rules for DM automation (Hinglish, Swara voice, motion v2 look).
// Every cut, pop and sound lands on a spoken word (public/reels/dm-buttons/captions.words.json).
import React from "react";
import { brand as myBrand } from "../../brand";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { CAPTION_BOTTOM, SAFE_BOX } from "../../layout";
import { BigCaptions, CommentCta, CompareBars, Kinetic, MotionBackground, MusicBed, Phone, Pill, ProgressBar, Punch, Sfx, StatSlam } from "../../motion";
import { timing } from "../../timing";
import words from "../../../public/reels/dm-buttons/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/dm-buttons/vo.wav";
export const durationInFrames = t.duration(0.9);

const w = (i: number, fb: number) => t.at(i, fb);

// Scene cuts (word index -> frame).
const S = {
  hook: [0, w(11, 4.0)], //    "Aapka DM automation shayad sirf do percent pe chal raha hai."
  why: [w(11, 4.0), w(14, 6.2)], // "Wajah? Teen buttons."
  fix: [w(14, 6.2), w(29, 11.6)], // "Ek button rakho ... thirty two percent ... Solah guna zyada."
  proof: [w(29, 11.6), w(47, 18.5)], // "Ye mera opinion nahi hai. Inro ne lagbhag aath lakh ..."
  r1: [w(47, 18.5), w(51, 20.7)], // "Pehla: sirf ek button."
  r2: [w(51, 20.7), w(70, 28.9)], // "Doosra: link pehle message mein mat bhejo ..."
  r3: [w(70, 28.9), w(90, 38.0)], // "Teesra: pehla message chhota rakho ..."
  twist: [w(90, 38.0), w(103, 42.7)], // "Aur aadhe conversions ... painsath second ke andar ..."
  cta: [w(103, 42.7), durationInFrames], // "DM template chahiye? Comment AUTO, main bhej dungi."
} as const;

const box = (top: number): React.CSSProperties => ({ position: "absolute", left: SAFE_BOX.x, top, width: SAFE_BOX.width });
const centered = (top: number, width: number): React.CSSProperties => ({ position: "absolute", top, left: SAFE_BOX.x + (SAFE_BOX.width - width) / 2 });
const SOURCE = "Source: Inrō data (via Planoly)";

export const Reel: React.FC<ReelProps> = ({ brand = myBrand, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <MotionBackground />
    <ProgressBar total={durationInFrames} />
    <MusicBed src="music/pulse.wav" volume={0.07} total={durationInFrames} />

    {/* HOOK */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Punch at={0}>
        <div style={box(250)}>
          <Kinetic
            size={100}
            lines={[
              [{ text: "Aapka", at: w(0, 0.1) }, { text: "DM", at: w(1, 0.5), color: "accent" }],
              [{ text: "automation", at: w(2, 0.9), color: "accent" }],
              [{ text: "sirf", at: w(4, 1.9) }, { text: "2%", at: w(5, 2.2), color: "warn", big: true }],
            ]}
          />
        </div>
        <div style={centered(790, 460)}>
          <Phone at={4} width={460} height={560} items={[{ at: w(1, 0.5) + 4, kind: "comment", text: "LINK" }, { at: w(8, 3.0), kind: "me", text: "Hey! Yeh raha aapka guide 👇" }]} />
        </div>
      </Punch>
      <Sfx at={0} name="whoosh" />
      <Sfx at={w(1, 0.5) + 4} name="pop" />
      <Sfx at={w(5, 2.2)} name="impact" />
      <Sfx at={w(8, 3.0)} name="ding" />
    </SceneBlock>

    {/* WHY: 3 buttons */}
    <SceneBlock name="why" from={S.why[0]} to={S.why[1]}>
      <Punch at={S.why[0]} from="right">
        <div style={box(260)}>
          <Kinetic size={120} lines={[[{ text: "Wajah?", at: S.why[0] }], [{ text: "3", at: w(12, 4.8), color: "warn", big: true }, { text: "buttons", at: w(13, 5.2) }]]} />
        </div>
        <div style={centered(700, 460)}>
          <Phone
            at={S.why[0]}
            width={460}
            height={640}
            items={[{ at: S.why[0] + 2, kind: "me", text: "Hey! Yeh raha aapka guide 👇", buttons: ["Get the guide", "Free call", "Visit store"], buttonsAt: [w(12, 4.8), w(12, 4.8) + 5, w(12, 4.8) + 10] }]}
          />
        </div>
      </Punch>
      <Sfx at={S.why[0]} name="whoosh" />
      <Sfx at={w(12, 4.8)} name="pop" />
      <Sfx at={w(12, 4.8) + 5} name="pop" />
      <Sfx at={w(12, 4.8) + 10} name="pop" />
    </SceneBlock>

    {/* FIX: 1 button = 32%, 16x */}
    <SceneBlock name="fix" from={S.fix[0]} to={S.fix[1]}>
      <Punch at={S.fix[0]}>
        <div style={box(300)}>
          <CompareBars
            title="Buttons vs conversion"
            titleAt={S.fix[0]}
            rows={[
              { label: "3 buttons", value: 2, tone: "warn", at: S.fix[0] + 4 },
              { label: "1 button", value: 32, tone: "accent2", at: w(20, 8.1) },
            ]}
            source={SOURCE}
          />
        </div>
        <div style={box(860)}>
          <StatSlam value={16} suffix="x" label="zyada conversions" at={w(26, 9.9)} tone="accent" size={250} />
        </div>
      </Punch>
      <Sfx at={S.fix[0]} name="whoosh" />
      <Sfx at={S.fix[0] + 4} name="click" />
      <Sfx at={w(20, 8.1)} name="click" />
      <Sfx at={w(26, 9.9) + 14} name="impact" />
    </SceneBlock>

    {/* PROOF: ~8 lakh conversations */}
    <SceneBlock name="proof" from={S.proof[0]} to={S.proof[1]}>
      <Punch at={S.proof[0]} from="left">
        <div style={box(270)}>
          <Kinetic
            size={100}
            lines={[
              [{ text: "Opinion", at: S.proof[0] + 3 }, { text: "nahi.", at: w(32, 12.6), color: "warn" }],
              [{ text: "Data", at: w(34, 13.4), color: "accent2" }, { text: "hai.", at: w(34, 13.4) + 4 }],
            ]}
          />
        </div>
        <div style={box(640)}>
          <StatSlam value={798041} label="DM conversations analysed" at={w(37, 14.3)} tone="accent" size={170} countFrames={40} />
        </div>
        <div style={{ ...box(1010), display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          <Pill text="SOURCE: INRŌ" at={w(34, 13.4)} tone="accent" />
          <Pill text="3 PATTERNS" at={w(44, 17.2)} tone="accent2" />
        </div>
      </Punch>
      <Sfx at={S.proof[0]} name="whoosh" />
      <Sfx at={w(34, 13.4)} name="pop" />
      <Sfx at={w(37, 14.3)} name="rise" />
      <Sfx at={w(37, 14.3) + 38} name="impact" volume={0.4} />
      <Sfx at={w(44, 17.2)} name="pop" />
    </SceneBlock>

    {/* RULE 1: one button */}
    <SceneBlock name="r1" from={S.r1[0]} to={S.r1[1]}>
      <Punch at={S.r1[0]} from="up">
        <div style={box(260)}>
          <Pill text="RULE 1" at={S.r1[0]} />
        </div>
        <div style={box(370)}>
          <Kinetic size={100} lines={[[{ text: "Sirf", at: w(48, 19.3) }, { text: "1", at: w(49, 19.7), color: "accent2", big: true }, { text: "button", at: w(50, 19.9) }]]} />
        </div>
        <div style={centered(660, 460)}>
          <Phone at={S.r1[0]} width={460} height={480} items={[{ at: S.r1[0] + 3, kind: "me", text: "Hey! Yeh raha aapka guide 👇", buttons: ["Get the guide"], tap: { index: 0, at: w(50, 19.9) + 6 } }]} />
        </div>
      </Punch>
      <Sfx at={S.r1[0]} name="whoosh" />
      <Sfx at={w(50, 19.9) + 6} name="click" />
    </SceneBlock>

    {/* RULE 2: link in 2nd message */}
    <SceneBlock name="r2" from={S.r2[0]} to={S.r2[1]}>
      <Punch at={S.r2[0]} from="up">
        <div style={box(260)}>
          <Pill text="RULE 2" at={S.r2[0]} />
        </div>
        <div style={box(370)}>
          <Kinetic size={90} align="left" lines={[[{ text: "Link", at: S.r2[0] + 3 }, { text: "1st msg", at: w(53, 21.8), color: "warn", strike: true }, { text: "mein", at: w(55, 22.5) }], [{ text: "mat bhejo.", at: w(56, 22.6), color: "accent2" }]]} />
        </div>
        <div style={box(640)}>
          <CompareBars
            title="Link kab bhejein?"
            titleAt={w(58, 23.7)}
            rows={[
              { label: "2nd message", value: 42, tone: "accent2", at: w(62, 25.2) },
              { label: "1st message", value: 29, tone: "warn", at: w(67, 27.4) },
            ]}
            source={SOURCE}
          />
        </div>
      </Punch>
      <Sfx at={S.r2[0]} name="whoosh" />
      <Sfx at={w(53, 21.8) + 8} name="pop" />
      <Sfx at={w(62, 25.2)} name="click" />
      <Sfx at={w(67, 27.4)} name="click" />
    </SceneBlock>

    {/* RULE 3: short first message */}
    <SceneBlock name="r3" from={S.r3[0]} to={S.r3[1]}>
      <Punch at={S.r3[0]} from="up">
        <div style={box(260)}>
          <Pill text="RULE 3" at={S.r3[0]} />
        </div>
        <div style={box(370)}>
          <Kinetic size={90} align="left" lines={[[{ text: "Pehla msg", at: S.r3[0] + 3 }], [{ text: "chhota", at: w(73, 30.5), color: "accent2", big: true }]]} />
        </div>
        <div style={box(690)}>
          <CompareBars
            title="Pehle message ki length"
            titleAt={w(75, 31.6)}
            rows={[
              { label: "120 se kam characters", value: 39, tone: "accent2", at: w(82, 33.8) },
              { label: "320 se zyada", value: 22, tone: "warn", at: w(88, 37.0) },
            ]}
            source={SOURCE}
          />
        </div>
      </Punch>
      <Sfx at={S.r3[0]} name="whoosh" />
      <Sfx at={w(73, 30.5)} name="pop" />
      <Sfx at={w(82, 33.8)} name="click" />
      <Sfx at={w(88, 37.0)} name="click" />
    </SceneBlock>

    {/* TWIST: 65 seconds */}
    <SceneBlock name="twist" from={S.twist[0]} to={S.twist[1]}>
      <Punch at={S.twist[0]}>
        <div style={box(300)}>
          <Kinetic size={100} lines={[[{ text: "Aadhe", at: w(91, 38.4) }, { text: "conversions", at: w(92, 38.7), color: "accent" }]]} />
        </div>
        <div style={box(620)}>
          <StatSlam value={65} suffix=" sec" label="trigger ke andar" at={w(96, 40.4)} tone="accent2" size={260} countFrames={14} />
        </div>
      </Punch>
      <Sfx at={S.twist[0]} name="rise" />
      <Sfx at={w(96, 40.4) + 12} name="impact" />
    </SceneBlock>

    {/* CTA */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Punch at={S.cta[0]}>
        <div style={box(360)}>
          <CommentCta keyword="AUTO" lead="DM template chahiye?" sub="Main bhej dungi" at={S.cta[0]} />
        </div>
      </Punch>
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(107, 44.9)} name="ding" />
    </SceneBlock>

    {/* Captions, always on */}
    <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: CAPTION_BOTTOM }}>
      <BigCaptions words={words} perChunk={3} keywords={["DM", "AUTO", "button", "buttons", "link"]} />
    </div>
  </ReelFrame>
);
