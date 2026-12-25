// DM handout for the ₹1 roz reel (pp-2027): Priya's 1-365 chart, 1080x1920, lime Paisa Plot look.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ALERT, DISPLAY, INK, LIME, MONO, PAPER } from "./Plot";

const COLS = 15;

export const Chart2027DM: React.FC = () => (
  <AbsoluteFill style={{ background: LIME, alignItems: "center" }}>
    <div style={{ width: 980, marginTop: 56, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK, letterSpacing: 2 }}>365 DIN · ₹1 ROZ BADHAO</div>
        <div style={{ background: INK, color: LIME, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "10px 24px", borderRadius: 999 }}>2027</div>
      </div>
      <div style={{ fontFamily: DISPLAY, fontSize: 100, lineHeight: 0.95, color: INK, marginTop: 22 }}>PRIYA KA CHART</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK, marginTop: 14, lineHeight: 1.35 }}>
        Roz koi bhi ek number kaato. Utne ₹ gullak mein daalo.<br />Tight din? ₹1 wala. Salary aayi? ₹365 wala.
      </div>
      <div style={{ marginTop: 28, background: "#FFFDF8", border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, borderRadius: 18, padding: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: 4 }}>
          {Array.from({ length: 365 }, (_, i) => {
            const n = i + 1;
            const big = n === 365;
            return (
              <div key={n} style={{ height: 39, border: `2px solid ${big ? ALERT : "rgba(18,18,18,0.22)"}`, borderRadius: 6, background: big ? "#FFE3DF" : "#fff",
                fontFamily: MONO, fontWeight: 800, fontSize: 21, lineHeight: "35px", textAlign: "center", color: INK }}>{n}</div>
            );
          })}
          {Array.from({ length: 25 * COLS - 365 }, (_, i) => <div key={"e" + i} />)}
        </div>
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 30, alignItems: "stretch" }}>
        <div style={{ flex: 1, background: INK, borderRadius: 18, padding: "18px 24px" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: LIME }}>SAARE 365 KATE =</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 92, color: PAPER, lineHeight: 1 }}>₹66,795</div>
        </div>
        <div style={{ flex: 1, background: "#FFFDF8", border: `5px solid ${INK}`, borderRadius: 18, padding: "18px 24px" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK }}>MERA TOTAL ABHI TAK</div>
          <div style={{ marginTop: 34, borderBottom: `4px dashed ${INK}`, fontFamily: DISPLAY, fontSize: 50, color: INK }}>₹</div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 26 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 64, lineHeight: 0.86, color: INK }}>paisa<br />plot.</div>
        <div style={{ textAlign: "right", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, lineHeight: 1.4 }}>Screenshot lo · print karo<br />Follow @the.paisa.plot</div>
      </div>
    </div>
  </AbsoluteFill>
);
