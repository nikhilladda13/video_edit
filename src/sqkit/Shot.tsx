// Use the Square Explainer kit's blocks (src/sqkit/SqBlocks.tsx) inside our own faceless reels.
// The blocks expect the kit's ReelContext; <SqShot> gives them one, with no camera video or face track.
// Times inside a block are seconds from the shot's own start (the kit's plan loader is not used here).
//   <Sequence from={F(3.2)} durationInFrames={F(2)}><SqShot dur={2}><SqUIInsert durationSec={2} ... /></SqShot></Sequence>
import React from "react";
import { useVideoConfig } from "remotion";
import { ReelContext } from "./context";
import { Glitch } from "./Glitch";

export const SqShot: React.FC<{ dur: number; offset?: number; stage?: string; cam?: "push" | "none"; glitch?: boolean; children: React.ReactNode }> = ({
  dur, offset = 1, stage = "#4B4B4B", cam = "push", glitch, children,
}) => {
  useVideoConfig();
  const body = (
    <ReelContext.Provider value={{ video: "", face: { samples: [] }, offsetSec: offset, durSec: dur, stage, cam }}>{children}</ReelContext.Provider>
  );
  return glitch ? <Glitch>{body}</Glitch> : body;
};
export * from "./SqBlocks";
