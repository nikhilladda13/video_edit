// Paisa Plot end graphic: the lime cover colour, logo, name and tagline. Drop it at the end of every reel:
//   <Sequence from={END_START}><PPEndGraphic /></Sequence>   (needs ~END_GRAPHIC_FRAMES frames, 30 fps)
// From the page intro (pp-intro, 29 Dec 2026): user asked for the cover colour so every reel ends the same way.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/BricolageGrotesque";

const FONT = loadFont("normal", { weights: ["600", "700", "800"], subsets: ["latin"] }).fontFamily;
const LIME = "#D8FF3E", INK = "#121212";
export const END_GRAPHIC_FRAMES = 80;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const back = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });

const Type: React.FC<{ text: string; at: number; per?: number }> = ({ text, at, per = 0.9 }) => {
  const f = useCurrentFrame();
  return (
    <span style={{ whiteSpace: "pre" }}>
      {text.split("").map((c, i) => {
        const k = io(f, at + i * per, 7);
        return <span key={i} style={{ display: "inline-block", opacity: k, filter: `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 8}px)` }}>{c === " " ? "\u00A0" : c}</span>;
      })}
    </span>
  );
};

export const PPEndGraphic: React.FC<{ tagline?: string; when?: string }> = ({ tagline = "money, but make it a story.", when = "every day, 7 PM" }) => {
  const f = useCurrentFrame();
  const t = f - 6;
  const streak = (sign: number) => {
    const a = interpolate(t, [0, 22], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const len = interpolate(t, [0, 10, 22], [24, 120, 0], clamp);
    const ang = -30 + a * 200 * sign;
    const r = 10 + a * 140;
    return <div style={{ position: "absolute", left: 540 + Math.cos((ang * Math.PI) / 180) * r * sign - 7, top: 960 + Math.sin((ang * Math.PI) / 180) * r - len / 2, width: 14, height: len, borderRadius: 14, background: INK, transform: `rotate(${ang + 20}deg)` }} />;
  };
  const glow = io(f, 28, 26);
  return (
    <AbsoluteFill style={{ background: LIME, opacity: io(f, 0, 6), overflow: "hidden" }}>
      {/* soft light blooms from the corners, like the reference's glow, in the cover colour */}
      <div style={{ position: "absolute", left: 180, top: -560, width: 900, height: 760, borderRadius: "50%", background: "#FFFFF0", filter: "blur(150px)", opacity: 0.75 * glow }} />
      <div style={{ position: "absolute", right: -460, bottom: -360, width: 820, height: 1100, borderRadius: "50%", background: "#A8D400", filter: "blur(160px)", opacity: 0.6 * glow }} />
      {t >= 0 && t < 24 && <>{streak(1)}{streak(-1)}</>}
      {/* the logo itself (out/paisa-plot/profile.png), built in type so each part animates */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 560, textAlign: "center", fontFamily: FONT, fontWeight: 800, color: INK, lineHeight: 1 }}>
        <div style={{ fontSize: 120, letterSpacing: -3 }}><Type text="the" at={20} per={1.5} /></div>
        <div style={{ fontSize: 300, letterSpacing: -10, marginTop: -6, lineHeight: "300px" }}><Type text="paisa" at={25} per={1.6} /></div>
        <div style={{ fontSize: 300, letterSpacing: -10, lineHeight: "300px", marginTop: -14 }}>
          <Type text="plot" at={33} per={1.6} />
          <span style={{ display: "inline-block", transform: `scale(${back(f, 41, 10)})`, transformOrigin: "50% 85%" }}>.</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1320, textAlign: "center" }}>
        <span style={{ display: "inline-block", fontFamily: FONT, fontWeight: 700, fontSize: 52, letterSpacing: -0.5, color: LIME, background: INK, borderRadius: 80, padding: "16px 48px", opacity: io(f, 46, 8), transform: `scaleX(${0.6 + 0.4 * back(f, 46, 12)})` }}>{tagline}</span>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1450, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 46, letterSpacing: -0.5, color: INK, opacity: io(f, 54, 8), transform: `translateY(${(1 - io(f, 54, 8)) * 20}px)` }}>
        <span style={{ display: "inline-block", width: 16, height: 16, borderRadius: 16, background: INK, marginRight: 16, verticalAlign: "middle" }} />{when}
      </div>
    </AbsoluteFill>
  );
};
