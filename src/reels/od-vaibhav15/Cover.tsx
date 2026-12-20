// Cover for od-vaibhav15. Key content inside the centre 3:4 crop (y 240-1680).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";

const DISPLAY = loadBarlowC("italic", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const MONT = loadKanit("italic", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const GOLD = "#FFC93C";
const H: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", lineHeight: 0.95 };

export const CoverVaibhav15: React.FC = () => (
  <AbsoluteFill style={{ background: "#06122B" }}>
    <Img src={staticFile("players/vaibhav/indiaA-raise.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, objectFit: "cover", objectPosition: "52% 30%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,18,43,0.15) 0%, rgba(6,18,43,0.1) 35%, rgba(6,18,43,0.92) 62%, #06122B 100%)" }} />
    <div style={{ position: "absolute", top: 1040, left: 60, right: 60, textAlign: "center" }}>
      <div style={{ ...H, fontSize: 112, color: "#fff", textShadow: "0 6px 0 #020812" }}>15 SAAL KA LADKA</div>
      <div style={{ ...H, fontSize: 128, color: GOLD, whiteSpace: "nowrap", textShadow: "0 6px 0 #020812" }}>53 BALL MEIN 204</div>
      <div style={{ marginTop: 26, display: "inline-block", padding: "14px 34px", borderRadius: 999, background: "#fff", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 44, color: "#06122B" }}>
        PAR INDIA KE LIYE 0 CENTURY?
      </div>
    </div>
    <div style={{ position: "absolute", top: 1580, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <div style={{ height: 70, width: 96, borderRadius: 14, overflow: "hidden", border: `3px solid ${GOLD}` }}>
        <Img src={staticFile("brand/od-mark.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: GOLD }}>VAIBHAV SOORYAVANSHI</span>
    </div>
  </AbsoluteFill>
);
