// Big kinetic headline: words slam in one by one on the frames you give.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { useBrand } from "../brand-context";
import { useSpringAt } from "./Punch";

export type KWord = { text: string; at: number; color?: "accent" | "accent2" | "warn" | "text"; big?: boolean; strike?: boolean };

const Word: React.FC<{ w: KWord; size: number }> = ({ w, size }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const p = useSpringAt(w.at, 220, 12);
  const color = w.color === "warn" ? b.colors.warn ?? "#FF4D6D" : w.color ? b.colors[w.color] : b.colors.text;
  const strike = w.strike ? interpolate(f - w.at, [8, 16], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <span
      style={{
        display: "inline-block",
        position: "relative",
        fontSize: w.big ? size * 1.7 : size,
        color,
        opacity: f < w.at ? 0 : 1,
        transform: `translateY(${(1 - p) * 70}px) scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -6}deg)`,
        textShadow: w.color && w.color !== "text" ? `0 0 40px ${color}66` : undefined,
      }}
    >
      {w.text}
      {w.strike ? <span style={{ position: "absolute", left: 0, top: "52%", height: size * 0.12, width: `${strike}%`, background: b.colors.warn ?? "#FF4D6D", borderRadius: 8 }} /> : null}
    </span>
  );
};

/** Lines of words; each word pops at its own frame. */
export const Kinetic: React.FC<{ lines: KWord[][]; size?: number; align?: "left" | "center" }> = ({ lines, size = 110, align = "center" }) => {
  const b = useBrand();
  return (
    <div data-el="title" data-kind="content" style={{ fontFamily: b.fontFamily, fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, textAlign: align }}>
      {lines.map((line, i) => (
        <div key={i} style={{ display: "flex", flexWrap: "wrap", gap: `0 ${Math.round(size * 0.28)}px`, justifyContent: align === "center" ? "center" : "flex-start", alignItems: "baseline" }}>
          {line.map((w, j) => (
            <Word key={j} w={w} size={size} />
          ))}
        </div>
      ))}
    </div>
  );
};
