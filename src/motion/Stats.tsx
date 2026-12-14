// Data visuals: compare bars and a giant stat that lands with a shake.
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { useBrand } from "../brand-context";
import { Shake, useSpringAt } from "./Punch";

type Tone = "accent" | "accent2" | "warn";

export type BarRow = { label: string; value: number; tone: Tone; at: number };

/** Horizontal bars that grow on their frame, with a count-up percent. Values are 0-100. */
export const CompareBars: React.FC<{ rows: BarRow[]; title?: string; titleAt?: number; source?: string }> = ({ rows, title, titleAt = 0, source }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const max = Math.max(...rows.map((r) => r.value), 1);
  const tone = (t: Tone) => (t === "warn" ? b.colors.warn ?? "#FF4D6D" : b.colors[t]);
  const tp = useSpringAt(titleAt);
  return (
    <div
      data-el="card"
      data-kind="content"
      style={{
        background: `${b.colors.surface}E6`,
        border: `2px solid ${b.colors.text}14`,
        borderRadius: b.radius + 8,
        padding: "44px 44px 36px",
        fontFamily: b.fontFamily,
        color: b.colors.text,
        boxShadow: `0 30px 90px rgba(0,0,0,0.45)`,
        transform: `scale(${0.85 + 0.15 * tp})`,
        opacity: Math.min(1, tp * 2),
      }}
    >
      {title ? <div style={{ fontSize: 40, fontWeight: 800, marginBottom: 26 }}>{title}</div> : null}
      {rows.map((r, i) => {
        const k = interpolate(f - r.at, [0, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        const visible = f >= r.at;
        return (
          <div key={i} style={{ marginTop: i ? 30 : 0, opacity: visible ? 1 : 0.15 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 36, fontWeight: 700 }}>
              <span>{r.label}</span>
              <span style={{ fontSize: 64, fontWeight: 900, color: tone(r.tone) }}>{Math.round(r.value * k)}%</span>
            </div>
            <div style={{ marginTop: 12, height: 30, borderRadius: 16, background: `${b.colors.text}12`, overflow: "hidden" }}>
              <div
                style={{
                  width: `${(r.value / max) * 100 * k}%`,
                  minWidth: visible ? 12 : 0,
                  height: "100%",
                  borderRadius: 16,
                  background: tone(r.tone),
                  boxShadow: `0 0 30px ${tone(r.tone)}88`,
                }}
              />
            </div>
          </div>
        );
      })}
      {source ? <div style={{ marginTop: 28, fontSize: 24, opacity: 0.55, fontWeight: 500 }}>{source}</div> : null}
    </div>
  );
};

/** A giant number/word that slams in and shakes, with a small label. */
export const StatSlam: React.FC<{ value: number; prefix?: string; suffix?: string; label?: React.ReactNode; at: number; tone?: Tone; size?: number; countFrames?: number }> = ({
  value,
  prefix = "",
  suffix = "",
  label,
  at,
  tone = "accent",
  size = 300,
  countFrames = 16,
}) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const p = useSpringAt(at, 240, 11);
  const v = interpolate(f - at, [0, countFrames], [0, value], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const color = tone === "warn" ? b.colors.warn ?? "#FF4D6D" : b.colors[tone];
  return (
    <Shake at={at + countFrames - 2} strength={18}>
      <div data-el="number" data-kind="content" style={{ textAlign: "center", fontFamily: b.fontFamily, opacity: f < at ? 0 : 1, transform: `scale(${0.3 + 0.7 * p})` }}>
        <div style={{ fontSize: size, fontWeight: 900, lineHeight: 0.95, letterSpacing: -6, color, textShadow: `0 0 60px ${color}77`, fontVariantNumeric: "tabular-nums" }}>
          {prefix}
          {Math.round(v).toLocaleString("en-US")}
          {suffix}
        </div>
        {label ? <div style={{ marginTop: 14, fontSize: 46, fontWeight: 800, color: b.colors.text }}>{label}</div> : null}
      </div>
    </Shake>
  );
};

/** Small pill badge, e.g. "RULE 1" or a source tag. */
export const Pill: React.FC<{ text: string; at: number; tone?: Tone }> = ({ text, at, tone = "accent2" }) => {
  const b = useBrand();
  const p = useSpringAt(at);
  const f = useCurrentFrame();
  const color = tone === "warn" ? b.colors.warn ?? "#FF4D6D" : b.colors[tone];
  return (
    <div
      data-el="pill"
      data-kind="content"
      style={{
        display: "inline-block",
        opacity: f < at ? 0 : 1,
        transform: `scale(${0.5 + 0.5 * p})`,
        transformOrigin: "left center",
        background: `${color}22`,
        border: `3px solid ${color}`,
        color,
        borderRadius: 999,
        padding: "12px 30px",
        fontFamily: b.fontFamily,
        fontSize: 38,
        fontWeight: 800,
        letterSpacing: 2,
      }}
    >
      {text}
    </div>
  );
};
