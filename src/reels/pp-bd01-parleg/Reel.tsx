// Reel "pp-bd01-parleg" (@the.paisa.plot): Business Decoded EP 1, Ambani vs Parle-G. v2 look (2 Jan 2027, user: "cheap template").
// Remake of harsh.solankii EP22: full-screen real photos that change every 2-3 s with slow push-ins, a small navy caption bar,
// big rolling numbers, the Parle-G pack and Ambani cut-outs on top. Script: projects/pp-bd01-parleg/s.txt (v5).
// SILENT CUT: word times in captions.words.json are estimates (165 wpm) until the real voice is synced; scenes follow word
// indexes, so a real sync re-times everything without code changes. Photo sources: public/reels/pp-bd01-parleg/img/SOURCES.md.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx } from "../../motion";
import { Roll } from "../../motion/Roll";
import { DISPLAY, INK, LIME, MONO, PAPER, ALERT, UI } from "../../paisaplot/Plot";
import { PPEndGraphic, END_GRAPHIC_FRAMES } from "../../paisaplot/EndGraphic";
import words from "../../../public/reels/pp-bd01-parleg/captions.words.json";

export const AUDIO: string | undefined = undefined; // silent cut
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const LAST = words[words.length - 1].end;
const END_START = F(LAST + 0.6);
export const durationInFrames = END_START + END_GRAPHIC_FRAMES;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at - 3, at + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const ease = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const img = (n: string) => staticFile(`reels/pp-bd01-parleg/img/${n}`);
const NAVY = "#14246B", GOLD = "#FFC83D";

const S = {
  hook: [0, W(11)], formula: [W(11), W(22)], research: [W(22), W(31)], copy: [W(31), W(44)], cola: [W(44), W(57)], five: [W(57), W(69)],
  shops: [W(69), W(85)], habit: [W(85), W(97)], brand: [W(97), W(115)], final: [W(115), W(133)], ep: [W(133), END_START],
} as const;

/* ------------------------------------------------------------ look */
/** Full-screen photo: blurred fill behind, the photo filling the frame with a slow push-in, dark top for the headline. */
const Photo: React.FC<{ src: string; from: number; to: number; pos?: string; z0?: number; z1?: number; dx?: number; fit?: "cover" | "tall" }> = ({ src, from, to, pos = "50% 50%", z0 = 1.05, z1 = 1.18, dx = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [from, to], [0, 1], clamp);
  const fade = interpolate(f, [from - 1, from + 4], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade, overflow: "hidden", background: INK }}>
      <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z0 + (z1 - z0) * p}) translateX(${dx * p}px)`, filter: "saturate(1.12) contrast(1.05)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 80%, rgba(0,0,0,0.6) 100%)" }} />
    </AbsoluteFill>
  );
};
/** Headline: bold white caps with an optional gold word, top of the safe zone. */
const Head: React.FC<{ at: number; a?: string; b: string; top?: number; size?: number; color?: string }> = ({ at, a, b, top = 300, size = 112, color = GOLD }) => {
  const f = useCurrentFrame();
  const k = pop(f, at), k2 = pop(f, at + 3);
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, width: 840, textAlign: "center", textTransform: "uppercase" }}>
      {a ? <div style={{ fontFamily: DISPLAY, fontSize: size * 0.48, color: "#fff", lineHeight: 1.05, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - Math.min(1, k)) * 20}px)`, textShadow: "0 4px 16px rgba(0,0,0,0.9)" }}>{a}</div> : null}
      <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 0.98, marginTop: 4, color, opacity: Math.min(1, k2 * 1.5), transform: `scale(${0.82 + 0.18 * Math.min(1, k2)})`, textShadow: "0 6px 0 rgba(0,0,0,0.6), 0 12px 30px rgba(0,0,0,0.7)" }}>{b}</div>
    </div>
  );
};
/** Stamp / sticker. */
const Stamp: React.FC<{ at: number; text: string; top: number; c?: string; bg?: string; rot?: number; size?: number; left?: number; width?: number }> = ({ at, text, top, c = ALERT, bg = "rgba(0,0,0,0.55)", rot = -6, size = 86, left = 60, width = 840 }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  return (
    <div style={{ position: "absolute", top, left, width, textAlign: "center", transform: `rotate(${rot}deg) scale(${pop(f, at)})` }}>
      <span data-el="stamp" data-kind="content" style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: size, color: c, border: `7px solid ${c}`, borderRadius: 16, padding: "2px 26px", background: bg, whiteSpace: "nowrap" }}>{text}</span>
    </div>
  );
};
const Pill: React.FC<{ at: number; text: string; top: number; bg?: string; ink?: string; size?: number; emo?: string; until?: number }> = ({ at, text, top, bg = GOLD, ink = INK, size = 46, emo, until }) => {
  const f = useCurrentFrame();
  if (f < at - 3 || (until && f > until)) return null;
  const out = until ? interpolate(f, [until - 5, until], [1, 0], clamp) : 1;
  return (
    <div style={{ position: "absolute", top, left: 60, width: 840, display: "flex", justifyContent: "center", opacity: out }}>
      <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 12, background: bg, color: ink, fontFamily: UI, fontWeight: 900, fontSize: size, padding: "12px 28px", borderRadius: 14, transform: `scale(${pop(f, at)})`, boxShadow: "0 12px 30px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>
        {text}{emo ? <Img src={staticFile(`emoji/${emo}.png`)} style={{ width: size * 1.2, height: size * 1.2 }} /> : null}
      </div>
    </div>
  );
};
const Emo: React.FC<{ n: string; at: number; x: number; y: number; s?: number }> = ({ n, at, x, y, s = 120 }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  return <Img src={staticFile(`emoji/${n}.png`)} style={{ position: "absolute", left: x, top: y, width: s, height: s, transform: `scale(${pop(f, at)}) rotate(${Math.sin(f / 9) * 6}deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.5))" }} />;
};
/** The real Parle-G pack (user's photo, cut out). */
const Pack: React.FC<{ at: number; x: number; y: number; w: number; tilt?: number }> = ({ at, x, y, w, tilt = 6 }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  return <Img src={img("parleg.png")} style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${pop(f, at)}) rotate(${tilt + Math.sin(f / 14) * 2}deg)`, filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.65))" }} />;
};
/** Big rolling number with a label. */
const Big: React.FC<{ at: number; text: string; sub?: string; top: number; size?: number; color?: string }> = ({ at, text, sub, top, size = 210, color = GOLD }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  return (
    <div style={{ position: "absolute", top, left: 60, width: 840, textAlign: "center", opacity: ease(f, at - 2, 6), transform: `scale(${0.85 + 0.15 * ease(f, at - 2, 8)})` }}>
      <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1.05, color, textShadow: "0 8px 0 rgba(0,0,0,0.6), 0 16px 40px rgba(0,0,0,0.6)" }}><Roll text={text} at={at} dur={16} /></div>
      {sub ? <div data-el="number" data-kind="content" style={{ display: "inline-block", fontFamily: UI, fontWeight: 900, fontSize: 44, color: "#fff", background: NAVY, padding: "8px 22px", borderRadius: 10, textTransform: "uppercase" }}>{sub}</div> : null}
    </div>
  );
};
/** Series badge, top centre, whole reel. */
const Badge: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= END_START) return null;
  return (
    <div style={{ position: "absolute", top: 228, left: 60, width: 840, display: "flex", justifyContent: "center" }}>
      <div data-el="badge" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 12, background: "rgba(10,10,10,0.78)", border: `2px solid ${GOLD}`, borderRadius: 999, padding: "6px 8px 6px 22px", fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "#fff" }}>
        BUSINESS DECODED <span style={{ background: GOLD, color: INK, borderRadius: 999, padding: "2px 14px" }}>EP 1</span>
      </div>
    </div>
  );
};
/** Reference-style caption: 2-4 words, white caps on a navy bar, lower middle. */
const Cap: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  if (f >= END_START) return null;
  const groups: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => { cur.push(i); if (cur.length >= 3 || /[.?!…,]$/.test(w.word)) { groups.push(cur); cur = []; } });
  if (cur.length) groups.push(cur);
  const g = groups.find((gr) => t >= words[gr[0]].start - 0.05 && t < (words[gr[gr.length - 1]].end + 0.25));
  if (!g) return null;
  const txt = g.map((i) => words[i].word.replace(/[.,!?…]+$/, "")).join(" ").toUpperCase();
  const k = ease(f, F(words[g[0]].start) - 1, 4);
  return (
    <div style={{ position: "absolute", top: 1400, left: 60, width: 840, display: "flex", justifyContent: "center" }}>
      <div data-el="caption" data-kind="caption" style={{ background: NAVY, color: "#fff", fontFamily: UI, fontWeight: 900, fontSize: 44, padding: "10px 22px", borderRadius: 6, transform: `scale(${0.9 + 0.1 * k})`, opacity: k, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(0,0,0,0.4)" }}>{txt}</div>
    </div>
  );
};

const Late: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (useCurrentFrame() >= at ? <>{children}</> : null);

/* ------------------------------------------------------------ scenes */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f < 10 ? Math.sin(f * 2.5) * (10 - f) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
      <Photo src={img("ambani-red.jpg")} from={0} to={S.hook[1]} pos="30% 50%" z0={1.25} z1={1.1} />
      <Head at={-6} a="Mukesh Ambani ab" b="PARLE-G KE PEECHE" top={300} size={108} />
      <Pack at={W(5)} x={470} y={1000} w={470} tilt={8} />
      <div style={{ position: "absolute", top: 1040, left: 380, fontFamily: DISPLAY, fontSize: 120, color: "#fff", transform: `scale(${pop(f, W(5))}) rotate(-8deg)`, textShadow: `0 0 30px ${ALERT}, 0 8px 0 rgba(0,0,0,0.6)`, opacity: f < W(5) - 3 ? 0 : 1 }}>VS</div>
    </div>
  );
};
const Formula: React.FC = () => (
  <>
    <Photo src={img("reliance-logo.jpg")} from={S.formula[0]} to={S.formula[1]} pos="55% 50%" z0={1.1} z1={1.25} />
    <Img src={img("ambani.png")} style={{ position: "absolute", left: -40, top: 820, width: 560, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.7))" }} />
    <Head at={S.formula[0]} a="par is baar" b="PURANA FORMULA FAIL" top={300} size={104} color="#fff" />
    <Pill at={W(19)} text="SAMJHATA HOON KYUN" top={620} emo="point-down" />
  </>
);
const Research: React.FC = () => (
  <>
    <Photo src={img("kirana.jpg")} from={S.research[0]} to={S.research[1]} pos="40% 40%" z0={1.1} z1={1.3} dx={-40} />
    <Head at={S.research[0]} a="pehle dekha" b="SABSE ZYADA KYA BIKTA HAI?" top={300} size={96} />
    <Emo n="eyes" at={W(24)} x={760} y={560} />
  </>
);
const Copy: React.FC = () => {
  const f = useCurrentFrame();
  const second = W(38);
  return (
    <>
      <Photo src={img("ind-range.jpg")} from={S.copy[0]} to={second} pos="50% 70%" z0={1.35} z1={1.5} />
      {f >= second - 2 ? <Photo src={img("ind-shelf.jpg")} from={second} to={S.copy[1]} pos="40% 55%" z0={1.2} z1={1.35} /> : null}
      <Head at={S.copy[0]} a="aur utaar diye" b="EKDUM MILTE-JULTE" top={300} size={100} />
      {f < second ? <Pill at={W(34)} text="RELIANCE INDEPENDENCE" top={600} bg="#fff" /> : null}
      <Stamp at={second + 2} text="KITNE CLOSE!" top={620} c={GOLD} />
    </>
  );
};
const Cola: React.FC = () => (
  <>
    <Photo src={img("campa-shelf.jpg")} from={S.cola[0]} to={W(51)} pos="25% 50%" z0={1.15} z1={1.3} dx={50} />
    <Late at={W(51) - 2}><Photo src={img("campa-ad.jpg")} from={W(51)} to={S.cola[1]} pos="30% 50%" z0={1.1} z1={1.22} /></Late>
    <Head at={S.cola[0]} a="cold drink mein kiya tha" b="AADHE DAAM" top={300} size={150} color="#fff" />
    <Stamp at={W(47)} text="50% SASTA" top={640} c={LIME} rot={-5} />
    <Pill at={W(51)} text="MARKET HIL GAYA" top={860} emo="chart-increasing" until={W(55)} />
    <Pill at={W(55)} text="PAR BISCUIT?" top={860} bg="#fff" emo="thinking" />
  </>
);
const Five: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={img("parleg-src.png")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.55) saturate(1.3)", transform: "scale(1.3)" }} />
      </AbsoluteFill>
      <Big at={W(57)} text="₹5" sub="pehle se itna sasta" top={300} size={250} />
      <Pack at={S.five[0]} x={170} y={760} w={600} tilt={-3} />
      {f >= W(61) - 3 ? (
        <div data-el="half" data-kind="content" style={{ position: "absolute", top: 1180, left: 60, width: 840, textAlign: "center", fontFamily: DISPLAY, fontSize: 96, color: "#fff", opacity: ease(f, W(61)), textShadow: "0 6px 0 rgba(0,0,0,0.6)" }}>
          AUR SASTA? ₹2.50<Img src={staticFile("emoji/cross.png")} style={{ width: 96, height: 96, marginLeft: 14, verticalAlign: "middle", transform: `scale(${pop(f, W(63))})` }} />
        </div>
      ) : null}
      <Stamp at={W(66)} text="FORMULA FAIL" top={900} size={100} />
    </>
  );
};
const Shops: React.FC = () => (
  <>
    <Photo src={img("kirana-net.jpg")} from={S.shops[0]} to={S.shops[1]} pos="45% 60%" z0={1.2} z1={1.35} />
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />
    <Head at={S.shops[0]} a="asli hathiyaar" b="DUKAAN" top={300} size={150} color="#fff" />
    <Big at={W(72)} text="30 LAKH" sub="dukaanon tak maal" top={620} size={190} />
    <Pill at={W(78)} text="+ ZYADA MARGIN" top={1010} bg={LIME} emo="money-bag" />
  </>
);
const Habit: React.FC = () => (
  <>
    <Photo src={img("chai.jpg")} from={S.habit[0]} to={S.habit[1]} pos="30% 60%" z0={1.2} z1={1.4} />
    <Head at={S.habit[0]} a="lekin ek cheez hara sakti hai" b="LOGON KI AADAT" top={300} size={124} />
  </>
);
const Brand: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={img("parleg-src.png")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.5) saturate(1.3)", transform: "scale(1.3)" }} />
      </AbsoluteFill>
      <Head at={S.brand[0]} a="glucose biscuit bahut hain, par" b="PARLE" top={300} size={150} />
      <Big at={W(103)} text="14 SAAL" sub="se lagataar #1" top={660} size={170} />
      <Pack at={W(106)} x={270} y={1000} w={400} tilt={5} />
      <Emo n="crown" at={W(108)} x={560} y={950} s={130} />
      <div style={{ position: "absolute", top: 1300, left: 60, width: 840, textAlign: "center", opacity: ease(f, W(108)) }}>
        <span data-el="src" data-kind="content" style={{ fontFamily: MONO, fontSize: 24, color: "#fff", background: "rgba(0,0,0,0.6)", padding: "6px 14px", borderRadius: 8 }}>India ka sabse zyada khareeda FMCG brand · Kantar</span>
      </div>
    </>
  );
};
const Final: React.FC = () => {
  const f = useCurrentFrame();
  const split = W(124);
  return (
    <>
      <AbsoluteFill style={{ background: INK }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 960, overflow: "hidden" }}>
        <Img src={img("ind-shelf.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "40% 50%", transform: `scale(${1.1 + 0.08 * ease(f, S.final[0], 60)})` }} />
        <div style={{ position: "absolute", top: 720, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
          <span data-el="pill" data-kind="content" style={{ background: LIME, color: INK, fontFamily: UI, fontWeight: 900, fontSize: 46, padding: "10px 26px", borderRadius: 12 }}>SHELF: PAISE SE MIL JAATA HAI</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 960, left: 0, width: 1080, height: 960, overflow: "hidden", opacity: ease(f, split, 8) }}>
        <Img src={img("chai2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "55% 45%", transform: `scale(${1.15 - 0.05 * ease(f, split, 60)})` }} />
        <div style={{ position: "absolute", top: 60, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
          <span data-el="pill2" data-kind="content" style={{ background: ALERT, color: "#fff", fontFamily: UI, fontWeight: 900, fontSize: 36, padding: "10px 20px", borderRadius: 12 }}>CHAI KA CUP: KHUD KAMANA PADTA HAI</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 950, left: 0, width: 1080, height: 20, background: GOLD, transform: `scaleX(${ease(f, split - 4, 10)})` }} />
    </>
  );
};
const Ep: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Photo src={img("ambani-red.jpg")} from={S.ep[0]} to={S.ep[1]} pos="30% 50%" z0={1.3} z1={1.4} />
      <AbsoluteFill style={{ background: "rgba(10,12,30,0.72)" }} />
      <div data-el="title" data-kind="content" style={{ position: "absolute", top: 420, left: 60, width: 840, textAlign: "center", transform: `scale(${pop(f, S.ep[0])})` }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 90, color: "#fff", lineHeight: 1, textShadow: "0 6px 0 rgba(0,0,0,0.6)" }}>BUSINESS DECODED</div>
        <div style={{ display: "inline-block", marginTop: 20, fontFamily: DISPLAY, fontSize: 150, color: INK, background: GOLD, padding: "0 40px", borderRadius: 20, transform: "rotate(-3deg)", boxShadow: "0 14px 0 rgba(0,0,0,0.5)" }}>EP 1</div>
      </div>
      <div style={{ position: "absolute", top: 860, left: 60, width: 840, textAlign: "center", transform: `scale(${pop(f, W(139))})` }}>
        <span data-el="follow" data-kind="content" style={{ display: "inline-flex", alignItems: "center", gap: 14, background: "#fff", color: INK, fontFamily: UI, fontWeight: 900, fontSize: 52, padding: "16px 34px", borderRadius: 999 }}>
          EP 2 KE LIYE FOLLOW <Img src={staticFile("emoji/bell.png")} style={{ width: 62, height: 62, transform: `rotate(${Math.sin(f / 3) * 14}deg)` }} />
        </span>
      </div>
      <div style={{ position: "absolute", top: 1010, left: 60, width: 840, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 38, color: GOLD, opacity: ease(f, W(145)) }}>@the.paisa.plot</div>
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <Sfx at={0} name="impact" />
    <Sfx at={W(5)} name="whoosh" /><Sfx at={W(5) + 3} name="boom" />
    <Sfx at={W(11)} name="glitch" />
    <Sfx at={W(19)} name="pop" />
    <Sfx at={W(22)} name="whoosh" /><Sfx at={W(24)} name="pop" />
    <Sfx at={W(31)} name="whoosh" /><Sfx at={W(34)} name="click" /><Sfx at={W(38)} name="whoosh" /><Sfx at={W(38) + 2} name="ding" />
    <Sfx at={W(44)} name="whoosh" /><Sfx at={W(47)} name="impact" /><Sfx at={W(51)} name="ding" /><Sfx at={W(55)} name="pop" />
    <Sfx at={W(57)} name="tick" /><Sfx at={W(63)} name="glitch" /><Sfx at={W(66)} name="boom" />
    <Sfx at={W(69)} name="whoosh" /><Sfx at={W(72)} name="tick" /><Sfx at={W(78)} name="ding" />
    <Sfx at={W(85)} name="whoosh" /><Sfx at={W(94)} name="heartbeat" />
    <Sfx at={W(97)} name="whoosh" /><Sfx at={W(103)} name="tick" /><Sfx at={W(108)} name="ding" />
    <Sfx at={W(115)} name="whoosh" /><Sfx at={W(124)} name="whoosh" />
    <Sfx at={W(133)} name="impact" /><Sfx at={W(139)} name="ding" />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: INK }} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    <SceneBlock name="formula" from={S.formula[0]} to={S.formula[1]}><Formula /></SceneBlock>
    <SceneBlock name="research" from={S.research[0]} to={S.research[1]}><Research /></SceneBlock>
    <SceneBlock name="copy" from={S.copy[0]} to={S.copy[1]}><Copy /></SceneBlock>
    <SceneBlock name="cola" from={S.cola[0]} to={S.cola[1]}><Cola /></SceneBlock>
    <SceneBlock name="five" from={S.five[0]} to={S.five[1]}><Five /></SceneBlock>
    <SceneBlock name="shops" from={S.shops[0]} to={S.shops[1]}><Shops /></SceneBlock>
    <SceneBlock name="habit" from={S.habit[0]} to={S.habit[1]}><Habit /></SceneBlock>
    <SceneBlock name="brand" from={S.brand[0]} to={S.brand[1]}><Brand /></SceneBlock>
    <SceneBlock name="final" from={S.final[0]} to={S.final[1]}><Final /></SceneBlock>
    <SceneBlock name="ep" from={S.ep[0]} to={S.ep[1]}><Ep /></SceneBlock>
    <Sequence from={END_START}><PPEndGraphic /></Sequence>
    <Badge />
    <Cap />
    <Sounds />
  </ReelFrame>
);
