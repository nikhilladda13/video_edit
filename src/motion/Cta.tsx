// End screen: "Comment KEYWORD" with a pulsing glow and a bouncing arrow.
import React from "react";
import { useCurrentFrame } from "remotion";
import { useBrand } from "../brand-context";
import { useSpringAt } from "./Punch";

export const CommentCta: React.FC<{ keyword: string; lead: string; sub?: string; at: number }> = ({ keyword, lead, sub, at }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const p = useSpringAt(at, 180, 12);
  const k = useSpringAt(at + 8, 260, 9);
  const pulse = 1 + 0.04 * Math.sin((f - at) / 4);
  const glow = 40 + 30 * (0.5 + 0.5 * Math.sin((f - at) / 5));
  return (
    <div data-el="endcard" data-kind="content" style={{ textAlign: "center", fontFamily: b.fontFamily, color: b.colors.text, opacity: f < at ? 0 : 1, transform: `scale(${0.7 + 0.3 * p})` }}>
      <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>{lead}</div>
      <div style={{ marginTop: 34, fontSize: 40, fontWeight: 600, opacity: 0.75 }}>Comment karo</div>
      <div
        style={{
          display: "inline-block",
          marginTop: 16,
          padding: "18px 64px",
          borderRadius: 28,
          fontSize: 150,
          fontWeight: 900,
          letterSpacing: 4,
          color: "#07070F",
          background: `linear-gradient(135deg, ${b.colors.accent2}, ${b.colors.accent})`,
          boxShadow: `0 0 ${glow}px ${b.colors.accent}AA`,
          transform: `scale(${(0.5 + 0.5 * k) * pulse})`,
        }}
      >
        {keyword}
      </div>
      {sub ? <div style={{ marginTop: 28, fontSize: 40, fontWeight: 700, color: b.colors.accent2 }}>{sub}</div> : null}
      <div style={{ marginTop: 18, fontSize: 70, transform: `translateY(${8 * Math.sin((f - at) / 4)}px)` }}>👇</div>
    </div>
  );
};
