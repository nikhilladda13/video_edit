// Cover for od-wobble-seam: big 3D ball with a wobbling seam, question title, OD logo.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { DISPLAY, MONO, UI } from "../../paisaplot/Plot";
import { WobbleSet } from "./Scene3D";

export const CoverOdWobble: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B1B3A" }}>
    <div style={{ position: "absolute", left: 0, top: 380, width: 1080, height: 1080 }}>
      <ThreeCanvas width={1080} height={1080} linear={false} style={{ position: "absolute", inset: 0 }}>
        <WobbleSet shot={{ kind: "ball", t: 0.9, wobble: 1, tilt: 0.25, spin: 0 }} />
      </ThreeCanvas>
    </div>
    <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 999, background: "rgba(0,0,0,0.5)", border: "3px solid #FF8A1F" }}>
        <Img src={staticFile("brand/od-round.png")} style={{ width: 56, height: 56, borderRadius: 28 }} />
        <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: "#fff", letterSpacing: 2 }}>CRICKET SECRETS</span>
      </div>
    </div>
    <div style={{ position: "absolute", top: 400, left: 60, right: 60, textAlign: "center", fontFamily: DISPLAY, fontSize: 120, lineHeight: 0.95, color: "#fff", textShadow: "0 8px 24px rgba(0,0,0,0.7)" }}>
      YE BALL<br /><span style={{ color: "#FF8A1F" }}>KOI NAHI</span><br />PADH SAKTA
    </div>
    <div style={{ position: "absolute", top: 1380, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#FF8A1F", color: "#0B1B3A", fontFamily: DISPLAY, fontSize: 96, padding: "8px 44px", borderRadius: 999 }}>WOBBLE SEAM</div>
    </div>
    <div style={{ position: "absolute", top: 1570, left: 0, right: 0, textAlign: "center", fontFamily: UI, fontWeight: 800, fontSize: 46, color: "#fff" }}>Anderson ya Siraj: king kaun? 👑</div>
  </AbsoluteFill>
);
