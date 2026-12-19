// A generic phone with a chat thread (not a copy of any app's UI). Bubbles pop in on frames.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { useBrand } from "../brand-context";
import { useSpringAt } from "./Punch";

export type ChatItem = {
  at: number;
  /** comment = a public comment card, them = incoming DM, me = your auto-DM, typing = three dots until `until` */
  kind: "comment" | "them" | "me" | "typing";
  text?: string;
  /** Buttons under a "me" bubble. */
  buttons?: string[];
  /** Optional frame for each button to pop in (default: with the bubble). */
  buttonsAt?: number[];
  /** Index of a button to highlight (tap), and when. */
  tap?: { index: number; at: number };
  /** Grey out these buttons from this frame (e.g. "too many buttons"). */
  dimButtons?: { from: number; keep: number };
  until?: number;
};

const Bubble: React.FC<{ item: ChatItem }> = ({ item }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const p = useSpringAt(item.at, 200, 14);
  if (f < item.at || (item.until !== undefined && f >= item.until)) return null;
  const pop: React.CSSProperties = { transform: `translateY(${(1 - p) * 30}px) scale(${0.7 + 0.3 * p})`, opacity: Math.min(1, p * 2) };

  if (item.kind === "comment") {
    return (
      <div style={{ ...pop, transformOrigin: "left top", display: "flex", gap: 18, alignItems: "flex-start", background: `${b.colors.text}10`, borderRadius: 26, padding: "20px 22px" }}>
        <div style={{ width: 56, height: 56, borderRadius: 28, flexShrink: 0, background: `linear-gradient(135deg, ${b.colors.accent2}, ${b.colors.accent})` }} />
        <div>
          <div style={{ fontSize: 24, opacity: 0.6, fontWeight: 600 }}>commented on your reel</div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>{item.text}</div>
        </div>
      </div>
    );
  }
  if (item.kind === "typing") {
    return (
      <div style={{ ...pop, alignSelf: "flex-end", display: "flex", gap: 10, background: `${b.colors.accent}55`, borderRadius: 30, padding: "22px 26px" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: b.colors.text, opacity: 0.35 + 0.65 * Math.abs(Math.sin((f + i * 6) / 6)) }} />
        ))}
      </div>
    );
  }
  const mine = item.kind === "me";
  return (
    <div style={{ ...pop, transformOrigin: mine ? "right top" : "left top", alignSelf: mine ? "flex-end" : "flex-start", maxWidth: "86%" }}>
      <div
        style={{
          background: mine ? `linear-gradient(135deg, ${b.colors.accent}, #6A4BFF)` : `${b.colors.text}18`,
          color: b.colors.text,
          borderRadius: 30,
          borderBottomRightRadius: mine ? 8 : 30,
          borderBottomLeftRadius: mine ? 30 : 8,
          padding: "20px 26px",
          fontSize: 34,
          fontWeight: 600,
          lineHeight: 1.25,
        }}
      >
        {item.text}
      </div>
      {item.buttons?.map((t, i) => {
        const bAt = item.buttonsAt?.[i] ?? item.at;
        if (f < bAt) return null;
        const bp = Math.min(1, (f - bAt) / 6);
        const dim = item.dimButtons && f >= item.dimButtons.from && i !== item.dimButtons.keep;
        const tapped = item.tap && item.tap.index === i && f >= item.tap.at;
        const pulse = tapped ? interpolate(f - (item.tap?.at ?? 0), [0, 5, 12], [1, 0.9, 1], { extrapolateRight: "clamp" }) : 1;
        return (
          <div
            key={i}
            style={{
              marginTop: 10,
              textAlign: "center",
              borderRadius: 22,
              padding: "16px 20px",
              fontSize: 30,
              fontWeight: 700,
              background: tapped ? b.colors.accent2 : `${b.colors.text}14`,
              color: tapped ? "#04140E" : b.colors.text,
              opacity: dim ? 0.18 : 1,
              transform: `scale(${pulse * (0.7 + 0.3 * bp)})`,
            }}
          >
            {t}
          </div>
        );
      })}
    </div>
  );
};

export const Phone: React.FC<{ items: ChatItem[]; at: number; title?: string; width?: number; height?: number }> = ({ items, at, title = "Messages", width = 560, height = 900 }) => {
  const b = useBrand();
  const p = useSpringAt(at, 160, 15);
  return (
    <div
      data-el="phone"
      data-kind="content"
      style={{
        width,
        height,
        borderRadius: 64,
        padding: 18,
        background: "linear-gradient(160deg, #2A2A40, #0E0E18)",
        boxShadow: `0 40px 120px rgba(0,0,0,0.6), 0 0 0 2px ${b.colors.text}22, 0 0 90px ${b.colors.accent}40`,
        transform: `translateY(${(1 - p) * 140}px) rotate(${(1 - p) * 6}deg)`,
        opacity: Math.min(1, p * 2),
        fontFamily: b.fontFamily,
        color: b.colors.text,
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: 48, background: "#0B0B16", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "34px 30px 22px", borderBottom: `1px solid ${b.colors.text}14` }}>
          <div style={{ width: 54, height: 54, borderRadius: 27, background: `linear-gradient(135deg, ${b.colors.accent}, ${b.colors.accent2})` }} />
          <div style={{ fontSize: 30, fontWeight: 700 }}>{title}</div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, padding: 26, justifyContent: "flex-start" }}>
          {items.map((it, i) => (
            <Bubble key={i} item={it} />
          ))}
        </div>
      </div>
    </div>
  );
};
