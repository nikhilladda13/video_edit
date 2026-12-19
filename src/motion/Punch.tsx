// Scene entrance + impact helpers.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/** Wrap a scene's content: it punches in (zoom + blur + optional whip) at frame `at`. */
export const Punch: React.FC<{ at: number; from?: "zoom" | "left" | "right" | "up"; children: React.ReactNode }> = ({ at, from = "zoom", children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 16, stiffness: 190, mass: 0.7 } });
  const blur = interpolate(f - at, [0, 6], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dist = 260 * (1 - p);
  const move = from === "left" ? `translateX(${-dist}px)` : from === "right" ? `translateX(${dist}px)` : from === "up" ? `translateY(${dist}px)` : "";
  const scale = from === "zoom" ? 1.18 - 0.18 * p : 1;
  return (
    <div data-fx="punch" style={{ position: "absolute", inset: 0, transform: `${move} scale(${scale})`, filter: blur > 0.2 ? `blur(${blur}px)` : undefined, opacity: Math.min(1, p * 1.6) }}>
      {children}
    </div>
  );
};

/** A short decaying screen shake that starts at frame `at`. Wrap the thing that should shake. */
export const Shake: React.FC<{ at: number; strength?: number; frames?: number; children: React.ReactNode }> = ({ at, strength = 14, frames = 10, children }) => {
  const f = useCurrentFrame() - at;
  const k = f >= 0 && f < frames ? (1 - f / frames) * strength : 0;
  const x = k * Math.sin(f * 2.9);
  const y = k * Math.cos(f * 3.7);
  return <div data-fx="shake" style={{ transform: `translate(${x}px, ${y}px)` }}>{children}</div>;
};

/** Spring value 0 -> 1 starting at `at` (for custom animations). */
export const useSpringAt = (at: number, stiffness = 170, damping = 13) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping, stiffness, mass: 0.8 } });
};
