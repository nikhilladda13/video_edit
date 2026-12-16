// The reference squad graphic (shared with permission) with our branding in place of the original logo.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTS } from "../../fonts";

export const RefBranded: React.FC<{ team: string }> = ({ team }) => (
  <AbsoluteFill>
    <Img src={staticFile(`squads27ref/${team}.jpg`)} style={{ width: 1080, height: 1350 }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1272, height: 72, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
      <Img src={staticFile("brand/odds-decoded-logo.png")} style={{ width: 78, height: 78, mixBlendMode: "screen",
        WebkitMaskImage: "radial-gradient(circle, #000 55%, transparent 72%)", maskImage: "radial-gradient(circle, #000 55%, transparent 72%)" }} />
      <span style={{ fontFamily: FONTS.Montserrat, fontWeight: 900, fontSize: 38, color: "#fff", letterSpacing: 0.5,
        textShadow: "0 2px 10px rgba(0,0,0,0.55)" }}>@odds._.decoded</span>
    </div>
  </AbsoluteFill>
);
