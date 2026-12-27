// 5-second lip-sync test with ONE image: the jaw (chin + beard below the lower lip) drops with the voice,
// a dark mouth opening shows behind it. Mouth-open values per frame come from the audio level (jawtest-open.json).
import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import OPEN from "./jawtest-open.json";
import { FONTS } from "../../fonts";

export const JAW_FRAMES = 159;
const IW = 700, IH = 2006; // host-3d.png size
const LIP = 283;           // lower-lip line (image px)
const MX = 352;            // mouth centre x
const NECK = 411;          // head layer pivot / fade line

export const JawFace: React.FC<{ t: number; open: number; src: string }> = ({ t, open, src }) => {
  const drop = open * 11; // image px
  const nod = Math.sin(t * 3.1) * 1.2 + open * 0.8;
  const jawMask = `radial-gradient(ellipse 98px 74px at ${MX}px ${LIP + 46}px, #000 62%, transparent 100%)`;
  const lipCut = `linear-gradient(to bottom, transparent ${LIP - 1}px, #000 ${LIP + 1}px)`;
  return (
    <div style={{ position: "absolute", inset: 0, width: IW, height: IH }}>
      <Img src={src} style={{ position: "absolute", left: 0, top: 0, width: IW, height: IH }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: IW, height: IH, transformOrigin: `50% ${NECK}px`, transform: `rotate(${nod}deg)`, WebkitMaskImage: `linear-gradient(#000 ${NECK - 12}px, transparent ${NECK + 4}px)`, maskImage: `linear-gradient(#000 ${NECK - 12}px, transparent ${NECK + 4}px)` }}>
        <Img src={src} style={{ position: "absolute", left: 0, top: 0, width: IW, height: IH }} />
        {/* mouth opening behind the jaw */}
        {open > 0.04 && <div style={{ position: "absolute", left: MX - 33 + open * 2, top: LIP - 5, width: 66 - open * 4, height: 5 + drop * 1.1, borderRadius: "45% 45% 50% 50% / 30% 30% 70% 70%", background: "radial-gradient(ellipse at 50% 15%, #6A2520 0%, #33100C 55%, #160606 100%)", filter: "blur(0.6px)" }} />}
        {open > 0.35 && <div style={{ position: "absolute", left: MX - 20, top: LIP - 3 + drop * 0.9, width: 40, height: drop * 0.18, borderRadius: "40% 40% 10% 10%", background: "#DCD3C6", opacity: 0.55, filter: "blur(0.8px)" }} />}
        {/* jaw layer moves down */}
        <div style={{ position: "absolute", left: 0, top: drop, width: IW, height: IH, WebkitMaskImage: `${lipCut}, ${jawMask}`, maskImage: `${lipCut}, ${jawMask}`, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}>
          <Img src={src} style={{ position: "absolute", left: 0, top: 0, width: IW, height: IH }} />
        </div>
      </div>
    </div>
  );
};

export const JawTest: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const raw = (OPEN as number[])[Math.min(f, OPEN.length - 1)] ?? 0;
  const open = Math.pow(raw, 1.6) * (0.7 + 0.3 * Math.abs(Math.sin(t * 17)));
  const S = 2.1; // zoom: chest-up
  return (
    <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 40%, #3A0E14 0%, #08060C 75%)" }}>
      <div style={{ position: "absolute", left: 540 - (IW * S) / 2, top: 360, width: IW, height: IH, transformOrigin: "0 0", transform: `scale(${S}) scale(1, ${1 + Math.sin(t * 2.1) * 0.004})` }}>
        <JawFace t={t} open={open} src={staticFile("presenter/host-3d.png")} />
      </div>
      <div style={{ position: "absolute", top: 220, left: 0, right: 0, textAlign: "center", font: `900 52px ${FONTS.Inter}`, color: "#fff" }}>LIP SYNC <span style={{ color: "#C6FF3D" }}>TEST</span></div>
      <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, textAlign: "center", font: `700 26px ${FONTS.Inter}`, color: "rgba(255,255,255,0.6)", letterSpacing: 2 }}>1 IMAGE · JAW MOVES WITH VOICE</div>
      <Audio src={staticFile("presenter/jawtest.wav")} />
    </AbsoluteFill>
  );
};
