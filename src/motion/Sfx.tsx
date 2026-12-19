// Sound design: short effects at frames, plus an optional music bed under the voice.
// Effects live in public/sfx/*.wav (made by `npm run sfx`, generated with ffmpeg, no licence issues).
import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export type SfxName = "whoosh" | "pop" | "ding" | "impact" | "click" | "rise" | "heartbeat" | "tick" | "boom" | "rewind" | "glitch" | "riser";

const DEFAULT_VOL: Record<SfxName, number> = { whoosh: 0.35, pop: 0.45, ding: 0.5, impact: 0.55, click: 0.4, rise: 0.3, heartbeat: 0.7, tick: 0.35, boom: 0.6, rewind: 0.35, glitch: 0.3, riser: 0.35 };

export const Sfx: React.FC<{ at: number; name: SfxName; volume?: number }> = ({ at, name, volume }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={80} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume ?? DEFAULT_VOL[name]} />
  </Sequence>
);

/** Background music, kept low so the voice stays clear. Fades in and out. */
export const MusicBed: React.FC<{ src: string; volume?: number; total: number }> = ({ src, volume = 0.1, total }) => (
  <Audio
    src={staticFile(src)}
    loop
    volume={(f) => {
      const fadeIn = Math.min(1, f / 15);
      const fadeOut = Math.min(1, Math.max(0, (total - f) / 30));
      return volume * fadeIn * fadeOut;
    }}
  />
);

/** The generated sound-design track from `npm run sound -- <id>` (public/reels/<id>/sfx.wav). */
export const SoundTrack: React.FC<{ id: string; volume?: number }> = ({ id, volume = 0.8 }) => (
  <Audio src={staticFile(`reels/${id}/sfx.wav`)} volume={volume} />
);
