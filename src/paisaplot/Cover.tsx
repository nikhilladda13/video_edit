// Reel covers (1080x1920). Key content sits inside the centre 1080x1440 band,
// so the 3:4 profile-grid crop still shows the full hook.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ALERT, DISPLAY, INK, LIME, MONO, PAPER, UI } from "./Plot";

const Badge: React.FC<{ l: string; tone: "lime" | "paper" }> = ({ l, tone }) => (
  <div style={{ width: 210, height: 210, borderRadius: "50%", background: tone === "lime" ? LIME : PAPER, color: INK, border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${tone === "lime" ? PAPER : LIME}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 120 }}>{l}</div>
);

export const CoverS1P1: React.FC = () => (
  <AbsoluteFill style={{ background: INK, color: PAPER, fontFamily: UI }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, rgba(216,255,62,0.16), transparent 60%)` }} />
    {/* grid-safe band: y 240..1680 */}
    <div style={{ position: "absolute", top: 300, left: 70, right: 70 }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 4, color: LIME }}>● SERIES 1 · PART 1/3</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 210, lineHeight: 0.98, textTransform: "uppercase", marginTop: 26 }}>Do dost.</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 210, lineHeight: 0.98, textTransform: "uppercase", color: LIME }}>Same salary.</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 50, marginTop: 70 }}>
        <Badge l="A" tone="lime" />
        <div style={{ fontFamily: DISPLAY, fontSize: 90, opacity: 0.85 }}>VS</div>
        <Badge l="R" tone="paper" />
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 70 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 92, lineHeight: 1, textTransform: "uppercase", background: ALERT, color: INK, padding: "14px 36px", border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${PAPER}`, transform: "rotate(-3deg)" }}>
          Phir sab palat gaya?
        </div>
      </div>
    </div>
    <div style={{ position: "absolute", top: 1560, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 56, color: LIME }}>
      paisa plot.
    </div>
  </AbsoluteFill>
);
