// Cover for "od-death-best": same look as the reel (navy, pink, lime). Content inside the 3:4 grid crop (y 240-1680).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadSora } from "@remotion/google-fonts/Sora";
import { MONO } from "../../fonts";

const SANS = loadSora("normal", { weights: ["600", "700", "800"], subsets: ["latin"] }).fontFamily;
const BG = "#0A0C14", ROW = "#151926", INK = "#F4F5F8", DIM = "#5E6478", PINK = "#FF4D8D", LIME = "#C8F53C";

const Struck: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ position: "relative", color: PINK }}>
    {children}
    <span style={{ position: "absolute", left: 0, right: 0, top: "54%", height: 10, background: PINK, borderRadius: 5 }} />
  </span>
);

export const CoverOdDeathBest: React.FC = () => (
  <AbsoluteFill style={{ background: BG, fontFamily: SANS, color: INK }}>
    <div style={{ position: "absolute", left: 80, right: 80, top: 280, bottom: 280, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: LIME }}>ipl // overs 16–20</div>
        <Img src={staticFile("brand/od-round.png")} style={{ width: 150, height: 150, borderRadius: "50%" }} />
      </div>
      <div style={{ fontWeight: 700, fontSize: 118, lineHeight: 1.04, letterSpacing: -3 }}>
        <div>it's not <Struck>bumrah.</Struck></div>
        <div>it's not <Struck>malinga.</Struck></div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 96, lineHeight: 1.05, letterSpacing: -2 }}>
        the best death<br />bowler in ipl <span style={{ color: LIME }}>is...</span>
      </div>
      <div style={{ height: 150, borderRadius: 28, background: "#1C2410", border: `4px solid ${LIME}66`, display: "flex", alignItems: "center", padding: "0 44px" }}>
        <div style={{ width: 120, fontWeight: 800, fontSize: 60, color: LIME }}>#1</div>
        <div style={{ flex: 1, fontWeight: 800, fontSize: 80, color: DIM }}>?</div>
        <div style={{ fontWeight: 800, fontSize: 72, color: LIME }}>7.25</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: ROW, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "12px 26px", borderRadius: 999 }}>min 300 balls · 2008–2026</div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK }}>@odds._.decoded</div>
      </div>
    </div>
  </AbsoluteFill>
);
