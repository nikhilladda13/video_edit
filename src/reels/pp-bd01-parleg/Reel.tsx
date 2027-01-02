// Reel "pp-bd01-parleg" (@the.paisa.plot): Business Decoded EP 1, Ambani vs Parle-G. v3 (2 Jan 2027).
// Reference edit (harsh.solankii EP22): a real photo every 2-3 s, edge to edge, slow push, one small caption line.
// No headlines, pills or stamps (user: "usme aisa ek bhi cheez nahi hai"). Only 4 big words: CLOSE?, ₹5, 30 LAKH, 14 SAAL.
// Real photos from news articles (img/SOURCES.md) + the user's Ambani and Parle-G photos.
// Voice recorded 2 Jan 2027 (eleven_v3), captions synced with Whisper; shots follow word indexes.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadTight } from "@remotion/google-fonts/InterTight";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { Roll } from "../../motion/Roll";
import { PPEndGraphic, END_GRAPHIC_FRAMES } from "../../paisaplot/EndGraphic";
import { CopyScene, MapScene, Grain } from "./TestFx";
import words from "../../../public/reels/pp-bd01-parleg/captions.words.json";

const TIGHT = loadTight("normal", { weights: ["700", "800", "900"] }).fontFamily;
export const AUDIO = "reels/pp-bd01-parleg/vo.wav";
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const LAST = words[words.length - 1].end;
const END_START = F(LAST + 0.6);
export const durationInFrames = END_START + END_GRAPHIC_FRAMES;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const img = (n: string) => staticFile(`reels/pp-bd01-parleg/img/${n}`);
const YEL = "#F7C325";

type Shot = { w: number; src: string; pos?: string; zin?: boolean; big?: { text: string; sub?: string; roll?: boolean }; price?: boolean };
// one shot per beat; each runs until the next one starts
const SHOTS: Shot[] = [
  { w: 0, src: "ambani-wef.jpg", pos: "32% 50%" },
  { w: 5, src: "VS" },
  { w: 11, src: "reliance-sign.jpg", pos: "27% 50%" },
  { w: 19, src: "ambani-red.jpg", pos: "26% 50%", zin: true },
  { w: 22, src: "aisle.jpg", pos: "50% 50%" },
  { w: 27, src: "kirana.jpg", pos: "72% 50%", zin: true },
  { w: 31, src: "FX_COPY" },
  { w: 44, src: "campa-shelf.jpg", pos: "35% 60%" },
  { w: 49, src: "campa-bottles-studio.jpg", pos: "63% 50%", zin: true, price: true },
  { w: 55, src: "parleg-biscuits.jpg", pos: "26% 50%" },
  { w: 57, src: "PACK", zin: true, big: { text: "₹5", sub: "aur kitna sasta?", roll: true } },
  { w: 65, src: "ambani-wef.jpg", pos: "30% 40%", zin: true },
  { w: 69, src: "FX_MAP" },
  { w: 82, src: "campa-shelf.jpg", pos: "70% 55%" },
  { w: 85, src: "chai.jpg", pos: "32% 55%", zin: true },
  { w: 94, src: "chai2.jpg", pos: "50% 50%" },
  { w: 97, src: "parle-range.jpg", pos: "50% 60%", zin: true },
  { w: 102, src: "factory.jpg", pos: "50% 50%", big: { text: "14 SAAL", sub: "India ka no. 1 brand", roll: true } },
  { w: 106, src: "PACK", zin: true },
  { w: 115, src: "ind-shelf.jpg", pos: "60% 50%" },
  { w: 124, src: "chai.jpg", pos: "60% 50%", zin: true },
];

/** Edge-to-edge photo with a quick punch-in on the cut, then a slow drift. */
const ShotView: React.FC<{ s: Shot; from: number; to: number }> = ({ s, from, to }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [from, to], [0, 1], clamp);
  const punch = interpolate(f, [from, from + 7], [0.08, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const z = (s.zin ? 1.0 + 0.1 * p : 1.1 - 0.08 * p) + punch;
  const fade = from === 0 ? 1 : interpolate(f, [from - 1, from + 3], [0, 1], clamp);
  if (s.src === "FX_COPY") return <Sequence from={from} layout="none"><CopyScene dur={to - from} cap={false} /></Sequence>;
  if (s.src === "FX_MAP") return <Sequence from={from} layout="none"><MapScene cap={false} /></Sequence>;
  if (s.src === "VS") return <VsSplit from={from} to={to} />;
  return (
    <AbsoluteFill style={{ opacity: fade, overflow: "hidden", background: "#000" }}>
      {s.src === "PACK" ? (
        <>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, #FFD84D 0%, #E9A800 60%, #8A5A00 100%)" }} />
          <Img src={img("parleg.png")} style={{ position: "absolute", left: 90, top: 640, width: 900, transform: `scale(${z}) rotate(${-4 + 5 * p}deg)`, filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.45))" }} />
        </>
      ) : (
        <Img src={img(s.src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: s.pos ?? "50% 50%", transform: `scale(${z})`, filter: "saturate(1.08) contrast(1.04)" }} />
      )}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.5) 100%)" }} />
      {s.big ? <Big b={s.big} at={from + 3} /> : null}
      {s.price ? <Price at={from + 4} /> : null}
    </AbsoluteFill>
  );
};
const Big: React.FC<{ b: NonNullable<Shot["big"]>; at: number }> = ({ b, at }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", top: 330, left: 60, width: 840, textAlign: "center", opacity: Math.min(1, k * 2), transform: `scale(${0.8 + 0.2 * k})` }}>
      <div style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 170, lineHeight: 1.1, letterSpacing: -5, color: "#fff", textShadow: "0 6px 0 rgba(0,0,0,0.35), 0 10px 50px rgba(0,0,0,0.75)" }}>
        {b.roll ? <Roll text={b.text} at={at} dur={16} /> : b.text}
      </div>
      {b.sub ? <div style={{ marginTop: 10, fontFamily: TIGHT, fontWeight: 800, fontSize: 46, color: YEL, textShadow: "0 4px 20px rgba(0,0,0,0.9)" }}>{b.sub}</div> : null}
    </div>
  );
};

/** Hook split: real Ambani photo slams in from the left, Parle-G from the right, flash + shake, VS. */
const VsSplit: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const l = interpolate(f, [from, from + 7], [-560, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const r = interpolate(f, [from + 2, from + 9], [560, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const hit = from + 9;
  const shake = f >= hit && f < hit + 9 ? Math.sin(f * 7) * 22 * (1 - (f - hit) / 9) : 0;
  const flash = f < hit ? 0 : interpolate(f, [hit, hit + 7], [0.85, 0], clamp);
  const p = interpolate(f, [from, to], [0, 1], clamp);
  const vs = interpolate(f, [hit, hit + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
  return (
    <AbsoluteFill style={{ background: "#000", transform: `translate(${shake}px, ${shake * 0.5}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 560, height: 1920, overflow: "hidden", transform: `translateX(${l}px)`, clipPath: "polygon(0 0, 100% 0, 88% 100%, 0 100%)" }}>
        <Img src={img("ambani-wef.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% 50%", transform: `scale(${1.05 + 0.08 * p})` }} />
      </div>
      <div style={{ position: "absolute", right: 0, top: 0, width: 580, height: 1920, overflow: "hidden", transform: `translateX(${r}px)`, clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0 100%)", background: "radial-gradient(ellipse at 55% 50%, #FFD84D 0%, #E9A800 60%, #8A5A00 100%)" }}>
        <Img src={img("parleg.png")} style={{ position: "absolute", left: 50, top: 760, width: 500, transform: `rotate(${6 - 4 * p}deg) scale(${1 + 0.06 * p})`, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.5))" }} />
      </div>
      <div style={{ position: "absolute", top: 820, left: 0, width: 1080, textAlign: "center", fontFamily: TIGHT, fontWeight: 900, fontSize: 190, color: "#fff", letterSpacing: -6, transform: `scale(${vs}) rotate(-6deg)`, textShadow: "0 0 40px rgba(247,195,37,0.9), 0 10px 0 #000" }}>VS</div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};
/** Price tag: ₹20 gets slashed, ₹10 drops in. */
const Price: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const slash = interpolate(f, [at + 12, at + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const b = interpolate(f, [at + 20, at + 28], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", top: 330, left: 60, width: 840, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
      <div style={{ position: "relative", transform: `scale(${a})`, fontFamily: TIGHT, fontWeight: 900, fontSize: 130, color: "#fff", textShadow: "0 8px 30px rgba(0,0,0,0.7)" }}>
        ₹20
        <div style={{ position: "absolute", left: -10, right: -10, top: "52%", height: 14, background: "#E3262F", transformOrigin: "left", transform: `scaleX(${slash}) rotate(-8deg)`, borderRadius: 7 }} />
      </div>
      <div style={{ transform: `scale(${b}) rotate(-4deg)`, fontFamily: TIGHT, fontWeight: 900, fontSize: 170, color: "#000", background: YEL, padding: "0 28px", borderRadius: 20, boxShadow: "0 14px 0 rgba(0,0,0,0.4)" }}>₹10</div>
    </div>
  );
};

/** Reference caption: 2-3 words, white caps, black outline, lower middle. */
const Cap: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  if (f >= END_START) return null;
  const groups: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => { cur.push(i); if (cur.length >= 3 || /[.?!…,]$/.test(w.word)) { groups.push(cur); cur = []; } });
  if (cur.length) groups.push(cur);
  const g = groups.find((gr) => t >= words[gr[0]].start - 0.05 && t < words[gr[gr.length - 1]].end + 0.25);
  if (!g) return null;
  const txt = g.map((i) => words[i].word.replace(/[.,!?…]+$/, "")).join(" ").toUpperCase();
  return (
    <div style={{ position: "absolute", top: 1340, left: 60, width: 840, textAlign: "center" }}>
      <span data-el="caption" data-kind="caption" style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 50, color: "#fff", letterSpacing: 0.5, WebkitTextStroke: "2px #000", paintOrder: "stroke fill", textShadow: "0 3px 0 #000, 0 6px 18px rgba(0,0,0,0.8)", whiteSpace: "nowrap" }}>{txt}</span>
    </div>
  );
};
/** Small series tag, top left, like the reference's episode mark. */
const Tag: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= END_START) return null;
  return (
    <div data-el="badge" data-kind="content" style={{ position: "absolute", top: 240, left: 60, fontFamily: TIGHT, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: "#fff", background: "rgba(0,0,0,0.55)", padding: "8px 16px", borderRadius: 8, borderLeft: `6px solid ${YEL}` }}>
      BUSINESS DECODED · EP 1
    </div>
  );
};
const Ep: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [from, from + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Img src={img("parleg-pack.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(18px) brightness(0.35)", transform: "scale(1.15)" }} />
      <div data-el="title" data-kind="content" style={{ position: "absolute", top: 640, left: 60, width: 840, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
        <div style={{ fontFamily: TIGHT, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: YEL }}>BUSINESS DECODED</div>
        <div style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 150, color: "#fff", letterSpacing: -5, lineHeight: 1.05 }}>EP 1</div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, marginTop: 30, fontFamily: TIGHT, fontWeight: 800, fontSize: 46, color: "#000", background: "#fff", padding: "14px 30px", borderRadius: 999 }}>
          EP 2 ke liye follow <Img src={staticFile("emoji/bell.png")} style={{ width: 54, height: 54 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: "#000" }} />
    {SHOTS.map((s, i) => {
      const from = i === 0 ? 0 : W(s.w);
      const to = i + 1 < SHOTS.length ? W(SHOTS[i + 1].w) : W(133);
      return <SceneBlock key={i} name={`shot${i}`} from={from} to={to + 2}><ShotView s={s} from={from} to={to} /></SceneBlock>;
    })}
    <SceneBlock name="ep" from={W(133)} to={END_START}><Ep from={W(133)} /></SceneBlock>
    <Sequence from={END_START}><PPEndGraphic /></Sequence>
    <Tag />
    <Cap />
    {SHOTS.map((s, i) => <Sfx key={i} at={Math.max(0, W(s.w) - 2)} name={i === 0 ? "impact" : "whoosh"} />)}
    <Sfx at={W(5) + 9} name="impact" /><Sfx at={W(31) + 21} name="impact" /><Sfx at={W(31) + 40} name="glitch" /><Sfx at={W(31) + 78} name="ding" /><Sfx at={W(31) + 92} name="ding" /><Sfx at={W(31) + 106} name="ding" />
    <Sfx at={W(49) + 16} name="glitch" /><Sfx at={W(49) + 24} name="pop" />
    {[20, 38, 52, 64, 74, 82, 88, 93, 97].map((t, i) => <Sfx key={"m" + i} at={W(69) + t} name="tick" />)}<Sfx at={W(69) + 100} name="boom" />
    <Grain />
    <MusicBed src="music/tension.wav" volume={0.08} total={END_START} />
    <Sfx at={W(57) + 3} name="tick" /><Sfx at={W(102) + 3} name="tick" />
    <Sfx at={W(133)} name="impact" />
  </ReelFrame>
);
