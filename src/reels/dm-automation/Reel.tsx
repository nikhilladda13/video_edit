// Reel "dm-automation": Instagram comment-to-DM automation (Hinglish, ~48 s).
// Scene cuts and pop-ins are taken from spoken words (public/reels/dm-automation/captions.words.json).
import React from "react";
import { brand as myBrand } from "../../brand";
import { Avatar } from "../../avatars/Avatar";
import { useMouth } from "../../avatars/useMouth";
import type { PoseCue } from "../../avatars/SpritePlayer";
import { BigNumber, Card, EndCard, Karaoke, Line, ReelFrame, SceneBlock, Sticker, Title, type ReelProps } from "../../components";
import { AVATAR_BOX, CAPTION_BOTTOM, SAFE, SAFE_BOX } from "../../layout";
import { timing } from "../../timing";
import mouth from "../../../public/reels/dm-automation/mouth.json";
import words from "../../../public/reels/dm-automation/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/dm-automation/vo.wav";
export const durationInFrames = t.duration();

// Scene cuts on spoken words (word index -> frame). Fallback seconds in case words change.
const S = {
  hook: [0, t.at(8, 3.6)], //                 "Ek comment, aur DM apne aap chala gaya."
  what: [t.at(8, 3.6), t.at(15, 7.1)], //     "Isse kehte hain comment to DM automation."
  step1: [t.at(15, 7.1), t.at(25, 11.6)], //  "Koi aapki reel par keyword comment ... LINK."
  step2: [t.at(25, 11.6), t.at(35, 15.8)], // "Aur tool turant uske DM mein link bhej deta hai."
  rules: [t.at(35, 15.8), t.at(40, 18.5)], // "Par teen rules yaad rakho."
  r1: [t.at(40, 18.5), t.at(51, 23.0)], //    "Rule one: ... saat din ..."
  r2: [t.at(51, 23.0), t.at(60, 27.0)], //    "Rule two: ... sirf ek private reply."
  r3: [t.at(60, 27.0), t.at(75, 33.0)], //    "Rule three: ... chaubees ghante ..."
  myth: [t.at(75, 33.0), t.at(84, 36.4)], //  "Aur woh do sau DMs per hour wali limit?"
  truth: [t.at(84, 36.4), t.at(99, 42.2)], // "Meta ke docs mein ... saade saat sau per hour ..."
  end: [t.at(99, 42.2), t.duration()], //     "Setup guide chahiye? Comment AUTO karo ..."
} as const;

const poseCues: PoseCue[] = [
  { at: 0, pose: "idle" },
  { at: 3.6, pose: "explain" },
  { at: 7.1, pose: "phone" },
  { at: 15.8, pose: "three" },
  { at: 18.5, pose: "one" },
  { at: 23.0, pose: "two" },
  { at: 27.0, pose: "three" },
  { at: 33.0, pose: "shrug" },
  { at: 36.4, pose: "finger-up" },
  { at: 42.2, pose: "point-down" },
];

const box = (top: number): React.CSSProperties => ({ position: "absolute", left: SAFE_BOX.x, top, width: SAFE_BOX.width });

export const Reel: React.FC<ReelProps> = ({ brand = myBrand, avatar = "flat", debugSafeZones, probe }) => {
  const m = useMouth(mouth, words);
  return (
    <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
      {/* Hook */}
      <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
        <div style={box(SAFE.top + 40)}>
          <Title text="1 comment = auto DM" highlight="auto DM" at={t.at(0)} size={118} />
        </div>
        <Sticker text="no typing" at={t.at(3, 1.1)} rotate={7} style={{ position: "absolute", left: 600, top: 640 }} />
      </SceneBlock>

      {/* What it is */}
      <SceneBlock name="what" from={S.what[0]} to={S.what[1]}>
        <div style={box(SAFE.top + 40)}>
          <Title text="Comment → DM automation" highlight="automation" at={S.what[0]} size={104} />
        </div>
        <Sticker text="24x7 on autopilot" at={t.at(13, 5.1)} rotate={-6} style={{ position: "absolute", left: 470, top: 700 }} />
      </SceneBlock>

      {/* Step 1: viewer comments a keyword */}
      <SceneBlock name="step1" from={S.step1[0]} to={S.step1[1]}>
        <div style={box(300)}>
          <Card at={S.step1[0]}>
            <Line first at={S.step1[0] + 3}>1 &nbsp;Viewer comments a keyword</Line>
            <Line at={t.at(24, 10.4)}>💬 &nbsp;"LINK"</Line>
          </Card>
        </div>
        <Sticker text="keyword" at={t.at(19, 8.4)} rotate={-7} style={{ position: "absolute", left: 640, top: 720 }} />
      </SceneBlock>

      {/* Step 2: tool sends the DM */}
      <SceneBlock name="step2" from={S.step2[0]} to={S.step2[1]}>
        <div style={box(300)}>
          <Card at={S.step2[0]}>
            <Line first at={S.step2[0] + 3}>2 &nbsp;Tool sends a DM</Line>
            <Line at={t.at(31, 13.4)}>📩 &nbsp;"Here is your link"</Line>
          </Card>
        </div>
        <Sticker text="instant" at={t.at(27, 12.1)} rotate={6} style={{ position: "absolute", left: 660, top: 720 }} />
      </SceneBlock>

      {/* 3 rules */}
      <SceneBlock name="rules" from={S.rules[0]} to={S.rules[1]}>
        <div style={box(SAFE.top + 40)}>
          <Title text="3 rules yaad rakho" highlight="3 rules" at={S.rules[0]} size={118} showHandle={false} />
        </div>
        <Sticker text="Meta ke rules" at={t.at(38, 16.8)} rotate={-5} style={{ position: "absolute", left: 560, top: 640 }} />
      </SceneBlock>

      {/* Rule 1: 7 days */}
      <SceneBlock name="r1" from={S.r1[0]} to={S.r1[1]}>
        <div style={box(300)}>
          <Card at={S.r1[0]}>
            <Line first at={S.r1[0]}>Rule 1</Line>
            <div style={{ height: 24 }} />
            <BigNumber to={7} suffix=" din" at={t.at(42, 19.1)} countFrames={30} layout="stack" label="to send the private reply" tracked={false} size={200} />
          </Card>
        </div>
      </SceneBlock>

      {/* Rule 2: 1 reply */}
      <SceneBlock name="r2" from={S.r2[0]} to={S.r2[1]}>
        <div style={box(300)}>
          <Card at={S.r2[0]}>
            <Line first at={S.r2[0]}>Rule 2</Line>
            <div style={{ height: 24 }} />
            <BigNumber to={1} at={t.at(53, 23.5)} countFrames={8} label={<>private reply<br />per comment</>} tracked={false} size={200} />
          </Card>
        </div>
      </SceneBlock>

      {/* Rule 3: 24 hours */}
      <SceneBlock name="r3" from={S.r3[0]} to={S.r3[1]}>
        <div style={box(300)}>
          <Card at={S.r3[0]}>
            <Line first at={S.r3[0]}>Rule 3: user replies first</Line>
            <div style={{ height: 24 }} />
            <BigNumber to={24} suffix=" hrs" at={t.at(68, 30.0)} layout="stack" label="to keep chatting" tracked={false} size={180} />
          </Card>
        </div>
        <Sticker text="no spam" at={t.at(71, 31.1)} rotate={-6} style={{ position: "absolute", left: 700, top: 1080 }} />
      </SceneBlock>

      {/* Twist part 1: the myth */}
      <SceneBlock name="myth" from={S.myth[0]} to={S.myth[1]}>
        <div style={box(300)}>
          <Card at={S.myth[0]}>
            <Line first at={t.at(77, 33.4)}><s>200 DMs / hour</s></Line>
            <Line at={t.at(83, 35.2)}>Official limit?</Line>
          </Card>
        </div>
        <Sticker text="myth?" at={t.at(82, 34.8)} rotate={8} style={{ position: "absolute", left: 700, top: 700 }} />
      </SceneBlock>

      {/* Twist part 2: what Meta's docs say */}
      <SceneBlock name="truth" from={S.truth[0]} to={S.truth[1]}>
        <div style={box(300)}>
          <Card at={S.truth[0]}>
            <Line first at={t.at(84, 36.4)}>Meta docs: private replies</Line>
            <div style={{ height: 24 }} />
            <BigNumber to={750} at={t.at(88, 37.4)} countFrames={40} suffix="/h" tracked={false} size={200} />
          </Card>
        </div>
      </SceneBlock>

      {/* CTA */}
      <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
        <div style={box(300)}>
          <EndCard keyword="AUTO" lead="Setup guide chahiye?" sub="Main DM kar dunga" at={S.end[0]} />
        </div>
      </SceneBlock>

      {/* Always on: character + captions */}
      {avatar !== "none" ? (
        <div style={{ position: "absolute", left: AVATAR_BOX.x, top: AVATAR_BOX.y }}>
          <Avatar style={avatar} mouth={m} cues={poseCues} size={AVATAR_BOX.size} />
        </div>
      ) : null}
      <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: CAPTION_BOTTOM }}>
        <Karaoke words={words} perChunk={4} keywords={["DM", "AUTO", "LINK", "automation"]} />
      </div>
    </ReelFrame>
  );
};
