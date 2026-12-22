// Cover for od-abhishek32: guru (Yuvraj) vs chela (Abhishek), 36 vs 32. Key content inside the 3:4 grid crop (y 240-1680).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";

const HEAD = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const BODY = loadArchivo("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const GOLD = "#F2C14E", NAVY = "#0B1326", BLUE4 = "#3D8BFF", WHITE = "#F4F1E8";

const Half: React.FC<{ src: string; left: number; pos: string; tag: string; tagBg: string; tagFg: string; num: string; numCol: string; sub: string }> = ({ src, left, pos, tag, tagBg, tagFg, num, numCol, sub }) => (
  <>
    <div style={{ position: "absolute", left, top: 420, width: 540, height: 1140, overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />
    </div>
    <div style={{ position: "absolute", left, width: 540, top: 1010, textAlign: "center", zIndex: 5 }}>
      <span style={{ padding: "8px 28px", borderRadius: 30, background: tagBg, color: tagFg, fontFamily: BODY, fontSize: 34, letterSpacing: 4 }}>{tag}</span>
      <div style={{ fontFamily: HEAD, fontSize: 280, lineHeight: 1.05, color: numCol, marginTop: 18, textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>{num}</div>
      <div style={{ fontFamily: BODY, fontSize: 30, letterSpacing: 4, color: WHITE }}>{sub}</div>
    </div>
  </>
);

export const CoverOdAbhishek32: React.FC = () => (
  <AbsoluteFill style={{ background: NAVY }}>
    <Half src="players/ab32/yuvi_face.jpg" left={0} pos="45% 10%" tag="GURU" tagBg={GOLD} tagFg={NAVY} num="36" numCol={GOLD} sub="YUVRAJ · 2007" />
    <Half src="players/ab32/abhi_portrait.jpg" left={540} pos="50% 8%" tag="CHELA" tagBg={BLUE4} tagFg={WHITE} num="32" numCol={WHITE} sub="ABHISHEK · 2026" />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #0B1326 22%, rgba(11,19,38,0) 30%, rgba(11,19,38,0) 46%, rgba(11,19,38,0.92) 60%, ${NAVY} 82%)` }} />
    <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1500, background: GOLD, boxShadow: `0 0 30px ${GOLD}` }} />
    <div style={{ position: "absolute", left: 0, width: 1080, top: 270, textAlign: "center" }}>
      <div style={{ fontFamily: BODY, fontSize: 36, letterSpacing: 8, color: WHITE }}>1 OVER · 6 GEND</div>
      <div style={{ fontFamily: HEAD, fontSize: 130, color: GOLD, lineHeight: 1.05, textShadow: "0 6px 24px rgba(0,0,0,0.7)" }}>GURU vs CHELA</div>
    </div>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1540, textAlign: "center", fontFamily: HEAD, fontSize: 64, color: WHITE }}>
      SIRF <span style={{ color: GOLD }}>4 RUN</span> KAM 🔥
    </div>
  </AbsoluteFill>
);
