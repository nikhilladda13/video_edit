// Demo of the Square Explainer kit blocks in a faceless reel (no voice): real page + highlight, checklist, counter.
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SqShot, SqUIInsert, SqChecklist, SqCounterStage, SqCenterWord } from "../../sqkit/Shot";

export const durationInFrames = 300;
const SRC = "reels/sqtest/stills/sbi.png";
export const Reel: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Sequence from={0} durationInFrames={75}>
      <SqShot dur={2.5} offset={0}><SqCenterWord durationSec={2.5} text="EMI" inAt={0.1} sub="bike loan ka asli rate" /></SqShot>
    </Sequence>
    <Sequence from={75} durationInFrames={90}>
      <SqShot dur={3} glitch>
        <SqUIInsert durationSec={3} src={SRC} sourceSize={[1800, 2000]} crop={[200, 900, 1500, 1100]} caption="sbi.bank.in" captionAt={0.3}
          marks={[{ in: 0.8, rect: [476, 1021, 1166, 50] }]} zoom={[{ at: 0.6, x: 1059, y: 1046, s: 1.3 }]} />
      </SqShot>
    </Sequence>
    <Sequence from={165} durationInFrames={75}>
      <SqShot dur={2.5}><SqChecklist durationSec={2.5} title="Bike ka kharcha" items={["EMI", "Petrol", "Insurance"]} titleAt={0.1} firstAt={0.5} secondAt={1.0} thirdAt={1.5} /></SqShot>
    </Sequence>
    <Sequence from={240} durationInFrames={60}>
      <SqShot dur={2}><SqCounterStage durationSec={2} src={SRC} sourceSize={[1800, 2000]} crop={[200, 900, 1500, 1100]} values={[11.85]} decimals={2} unit="%" firstAt={0.2} secondAt={0.6} thirdAt={1.0} /></SqShot>
    </Sequence>
  </AbsoluteFill>
);
