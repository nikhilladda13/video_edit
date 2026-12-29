// Rolling numbers (user rule, 29 Dec 2026): every amount on screen scrolls into place, never pops in static.
// <Roll text="₹9,250" at={frame} /> : each digit scrolls like a slot / odometer from 0 to its value, right digit last.
// <CountUp to={9250} at={frame} format={(n) => "₹" + n.toLocaleString("en-IN")} /> : plain count from 0.
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Slot-style digit roll. Non-digits (₹ , . % space letters) stay fixed. `dur` = frames until the last digit lands. */
export const Roll: React.FC<{ text: string; at: number; dur?: number; spins?: number }> = ({ text, at, dur = 18, spins = 1 }) => {
  const f = useCurrentFrame();
  // Frame-1 rule (user, 29 Dec 2026: 52 hafte v2 opened on a wrong "₹8,56,522" mid-roll, 136 views):
  // a number that is on screen from the reel's first frame (at <= 0) shows its real value, no roll.
  if (at <= 0) return <span style={{ whiteSpace: "pre" }}>{text}</span>;
  const chars = Array.from(text);
  const digitIdx = chars.map((c, i) => (/\d/.test(c) ? i : -1)).filter((i) => i >= 0);
  return (
    <span style={{ display: "inline-flex", alignItems: "baseline", whiteSpace: "nowrap" }}>
      {chars.map((c, i) => {
        if (!/\d/.test(c)) return <span key={i} style={{ whiteSpace: "pre" }}>{c === " " ? "\u00A0" : c}</span>;
        const order = digitIdx.indexOf(i); // left digits land first
        const land = at + Math.round(((order + 1) / digitIdx.length) * dur);
        const target = Number(c) + 10 * spins;
        const pos = interpolate(f, [at - 1, land], [0, target], { ...clamp, easing: Easing.out(Easing.cubic) });
        const shown = Math.floor(pos + 0.5) % 10;
        const frac = pos - Math.floor(pos);
        const blur = f < land ? Math.min(3, (land - f) * 0.4) : 0;
        return (
          <span key={i} style={{ display: "inline-block", position: "relative", overflow: "hidden", height: "1.05em", lineHeight: "1.05em", verticalAlign: "bottom" }}>
            <span style={{ display: "inline-block", transform: `translateY(${f < land ? (frac - 0.5) * -0.6 : 0}em)`, filter: blur ? `blur(${blur}px)` : undefined }}>{f < land ? shown : c}</span>
          </span>
        );
      })}
    </span>
  );
};

/** Count from 0 (or `from`) to `to` between `at` and `at + dur`. */
export const CountUp: React.FC<{ to: number; at: number; dur?: number; from?: number; format?: (n: number) => string }> = ({ to, at, dur = 20, from = 0, format = (n) => n.toLocaleString("en-IN") }) => {
  const f = useCurrentFrame();
  if (at <= 0) return <span style={{ fontVariantNumeric: "tabular-nums" }}>{format(to)}</span>;
  const n = interpolate(f, [at, at + dur], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{format(Math.round(n))}</span>;
};
