// Moving background: two soft colour glows drifting, a scrolling dot grid and a vignette.
// Purely decorative (no data-el), so the self-check ignores it.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useBrand } from "../brand-context";
import { HEIGHT, WIDTH } from "../layout";

export const MotionBackground: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const glow = (color: string, x: number, y: number, r: number, a: number) => (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color} 0%, transparent 65%)`,
        opacity: a * intensity,
      }}
    />
  );
  const gx = WIDTH * 0.25 + Math.sin(f / 70) * 160;
  const gy = HEIGHT * 0.28 + Math.cos(f / 90) * 140;
  const hx = WIDTH * 0.8 + Math.cos(f / 80) * 150;
  const hy = HEIGHT * 0.72 + Math.sin(f / 60) * 160;
  return (
    <AbsoluteFill style={{ backgroundColor: b.colors.bg, overflow: "hidden" }}>
      {glow(b.colors.accent, gx, gy, 700, 0.42)}
      {glow(b.colors.accent2, hx, hy, 620, 0.22)}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${b.colors.text}22 2px, transparent 2.5px)`,
          backgroundSize: "54px 54px",
          backgroundPosition: `0px ${(f * 0.6) % 54}px`,
          opacity: 0.55,
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Thin progress bar along the top of the safe box (decorative). */
export const ProgressBar: React.FC<{ total: number }> = ({ total }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const p = Math.min(1, f / Math.max(1, total - 1));
  return (
    <div style={{ position: "absolute", left: 60, right: 120, top: 196, height: 8, borderRadius: 8, background: `${b.colors.text}1F` }}>
      <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 8, background: `linear-gradient(90deg, ${b.colors.accent}, ${b.colors.accent2})` }} />
    </div>
  );
};
