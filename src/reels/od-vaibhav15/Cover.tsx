// Cover for od-vaibhav15 (v2, 20 Dec): India T20I photo (Gulf News), giant "15" in outline, the 204/28 numbers,
// and a red rubber stamp "INDIA KE LIYE 0 CENTURY". Key content inside the centre 3:4 crop (y 240-1680).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";

const DISPLAY = loadBarlowC("italic", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const MONT = loadKanit("italic", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const GOLD = "#FFC93C";
const RED = "#FF3B4E";
const DARK = "#06122B";
const H: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", lineHeight: 0.92 };

export const CoverVaibhav15: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${DARK} 0%, #08286B 60%, #0D47A8 100%)`, overflow: "hidden" }}>
    {/* photo, top two thirds */}
    <Img src={staticFile("players/vaibhav/india.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1250, objectFit: "cover", objectPosition: "18% 35%" }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(6,18,43,0.35) 0%, rgba(6,18,43,0) 18%, rgba(6,18,43,0) 44%, rgba(6,18,43,0.9) 58%, ${DARK} 64%)` }} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(6,18,43,0.8) 0%, rgba(6,18,43,0) 50%)" }} />
    {/* giant 15 */}
    <div style={{ position: "absolute", top: 250, left: 50, textAlign: "left" }}>
      <div style={{ ...H, fontSize: 400, color: "transparent", WebkitTextStroke: `10px ${GOLD}`, filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.6))" }}>15</div>
      <div style={{ ...H, fontSize: 92, color: "#fff", marginTop: -10, textShadow: "0 6px 0 #020812" }}>SAAL KA</div>
      <div style={{ ...H, fontSize: 92, color: GOLD, textShadow: "0 6px 0 #020812" }}>LADKA</div>
    </div>
    {/* numbers */}
    <div style={{ position: "absolute", top: 1130, left: 60, right: 60, display: "flex", justifyContent: "center", gap: 26 }}>
      {[["204", "RUN (53 BALL)"], ["28", "CHHAKKE"]].map(([a, b]) => (
        <div key={a} style={{ width: 430, padding: "18px 0", borderRadius: 26, background: "rgba(6,18,43,0.85)", border: `5px solid ${GOLD}`, textAlign: "center" }}>
          <div style={{ ...H, fontSize: 150, color: "#fff" }}>{a}</div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: GOLD, letterSpacing: 2 }}>{b}</div>
        </div>
      ))}
    </div>
    {/* stamp */}
    <div style={{ position: "absolute", top: 1440, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: "rotate(-5deg)", border: `8px solid ${RED}`, borderRadius: 18, padding: "10px 30px", background: "rgba(255,59,78,0.12)",
        ...H, fontSize: 76, color: RED, boxShadow: `0 0 40px ${RED}66`, whiteSpace: "nowrap" }}>INDIA KE LIYE: 0 CENTURY?</div>
    </div>
    <div style={{ position: "absolute", top: 1600, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
      <div style={{ height: 56, width: 78, borderRadius: 12, overflow: "hidden", border: `3px solid ${GOLD}` }}>
        <Img src={staticFile("brand/od-mark.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 32, color: "#fff" }}>22 DEC · IND vs SL · RAJKOT</span>
    </div>
  </AbsoluteFill>
);
