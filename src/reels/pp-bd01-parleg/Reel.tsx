// Reel "pp-bd01-parleg" (@the.paisa.plot): Business Decoded EP 1, Ambani vs Parle-G.
// Remake of harsh.solankii EP22 (same flow, our words). Script: projects/pp-bd01-parleg/s.txt (v5, approved for a silent cut 2 Jan 2027).
// SILENT CUT: word times in captions.words.json are estimates at 165 wpm until the real voice is synced; scenes follow word indexes,
// so a real sync re-times everything without code changes.
// Photos: Ambani = user's photo (cut out); chai = Wikimedia Commons "Masala_Chai.JPG", "Tea_and_biscuits.jpg".
// Parle-G pack: set PARLEG_PHOTO once the real photo is in public/reels/pp-bd01-parleg/img/parleg.png.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx } from "../../motion";
import { Roll } from "../../motion/Roll";
import { Chip, DISPLAY, INK, LIME, MONO, PAPER, ALERT, UI } from "../../paisaplot/Plot";
import { PPEndGraphic, END_GRAPHIC_FRAMES } from "../../paisaplot/EndGraphic";
import words from "../../../public/reels/pp-bd01-parleg/captions.words.json";

export const AUDIO: string | undefined = undefined; // silent cut
const PARLEG_PHOTO = false;
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const LAST = words[words.length - 1].end;
const END_START = F(LAST + 0.6);
export const durationInFrames = END_START + END_GRAPHIC_FRAMES;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at - 3, at + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const ease = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const img = (n: string) => staticFile(`reels/pp-bd01-parleg/img/${n}`);
const GOLD = "#FFC83D", RIL = "#1F5FAE";
const KEYS = /^(ambani|parle-g|formula|copy|close|aadhe|daam|₹5|sasta|fail\.?|30|lakh|margin|aadat\.?|14|saal|brand|shelf|chai|cup|episode|follow|paisa|plot\.?)[.,!?:…]*$/i;

const S = {
  hook: [0, W(22)], research: [W(22), W(31)], copy: [W(31), W(44)], cola: [W(44), W(57)], five: [W(57), W(69)],
  shops: [W(69), W(85)], habit: [W(85), W(97)], brand: [W(97), W(115)], final: [W(115), W(133)], ep: [W(133), END_START],
} as const;

/* ------------------------------------------------------------ pieces */
const BG: React.FC<{ c1?: string; c2?: string }> = ({ c1 = "#17231A", c2 = "#0B0F0C" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 70% at 50% 40%, ${c1} 0%, ${c2} 100%)` }} />
);
const Photo: React.FC<{ src: string; from: number; to: number; pos?: string; dim?: number }> = ({ src, from, to, pos = "50% 50%", dim = 0.45 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [from, to], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.6)", transform: "scale(1.2)" }} />
      <Img src={src} style={{ position: "absolute", top: 640, left: 60, width: 880, height: 660, objectFit: "cover", objectPosition: pos, borderRadius: 30, transform: `scale(${1 + 0.06 * p})`, boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dim + 0.3}) 0%, rgba(0,0,0,${dim * 0.4}) 40%, rgba(0,0,0,${dim * 0.5}) 65%, rgba(0,0,0,${dim + 0.3}) 100%)` }} />
    </AbsoluteFill>
  );
};
const Head: React.FC<{ at: number; a?: string; b: string; top?: number; size?: number; color?: string }> = ({ at, a, b, top = 330, size = 130, color = LIME }) => {
  const f = useCurrentFrame();
  const k = pop(f, at), k2 = pop(f, at + 4);
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, textAlign: "center", textTransform: "uppercase" }}>
      {a ? <div style={{ fontFamily: DISPLAY, fontSize: size * 0.5, color: PAPER, lineHeight: 1.05, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 20}px)`, textShadow: "0 4px 18px rgba(0,0,0,0.8)" }}>{a}</div> : null}
      <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 0.98, marginTop: 6, color, opacity: Math.min(1, k2 * 1.5), transform: `scale(${0.8 + 0.2 * Math.min(1, k2)})`, textShadow: "0 8px 0 rgba(0,0,0,0.55), 0 16px 34px rgba(0,0,0,0.6)" }}>{b}</div>
    </div>
  );
};
const Pill: React.FC<{ at: number; text: string; top: number; bg?: string; ink?: string; size?: number; emo?: string; until?: number }> = ({ at, text, top, bg = LIME, ink = INK, size = 48, emo, until }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  const out = until ? interpolate(f, [until - 6, until], [1, 0], clamp) : 1;
  return (
    <div style={{ position: "absolute", top, left: 60, width: 900, display: "flex", justifyContent: "center", opacity: out }}>
      <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, background: bg, color: ink, fontFamily: UI, fontWeight: 900, fontSize: size, padding: "14px 30px", borderRadius: 999, transform: `scale(${pop(f, at)})`, boxShadow: "0 12px 30px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>
        {text}{emo ? <Img src={staticFile(`emoji/${emo}.png`)} style={{ width: size * 1.2, height: size * 1.2 }} /> : null}
      </div>
    </div>
  );
};
const Emo: React.FC<{ n: string; at: number; x: number; y: number; s?: number }> = ({ n, at, x, y, s = 130 }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  return <Img src={staticFile(`emoji/${n}.png`)} style={{ position: "absolute", left: x, top: y, width: s, height: s, transform: `scale(${pop(f, at)}) rotate(${Math.sin(f / 9) * 6}deg)` }} />;
};
/** Parle-G pack: the real photo when present, else a plain labelled slot (never a drawn copy of the pack). */
const ParleG: React.FC<{ x: number; y: number; w: number; at: number; tilt?: number }> = ({ x, y, w, at, tilt = 6 }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  const style: React.CSSProperties = { position: "absolute", left: x, top: y, width: w, transform: `scale(${k}) rotate(${tilt + Math.sin(f / 14) * 2}deg)`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,0.6))" };
  if (PARLEG_PHOTO) return <Img src={img("parleg.png")} style={style} />;
  return (
    <div style={{ ...style, height: w * 0.62, borderRadius: 24, border: `6px dashed ${GOLD}`, background: "rgba(255,200,61,0.12)", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: w * 0.16, color: GOLD, lineHeight: 1 }}>PARLE-G<br /><span style={{ fontFamily: MONO, fontSize: w * 0.06, color: PAPER }}>real photo yahan</span></div>
    </div>
  );
};
const Badge: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= END_START) return null;
  return (
    <div style={{ position: "absolute", top: 232, left: 0, width: 1080, display: "flex", justifyContent: "center", opacity: ease(f, 0, 8) }}>
      <div data-el="badge" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, background: INK, border: `3px solid ${LIME}`, borderRadius: 999, padding: "10px 26px", fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: PAPER }}>
        BUSINESS DECODED <span style={{ background: LIME, color: INK, borderRadius: 999, padding: "2px 14px" }}>EP 1</span>
      </div>
    </div>
  );
};
const BigRoll: React.FC<{ at: number; text: string; sub: string; top?: number; color?: string; size?: number }> = ({ at, text, sub, top = 640, color = LIME, size = 230 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top, left: 60, width: 900, textAlign: "center", opacity: ease(f, at - 2, 8), transform: `scale(${0.85 + 0.15 * ease(f, at - 2, 8)})` }}>
      <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1.05, color, textShadow: "0 10px 0 rgba(0,0,0,0.5)" }}><Roll text={text} at={at} dur={16} /></div>
      <div data-el="number" data-kind="content" style={{ fontFamily: DISPLAY, fontSize: 64, color: PAPER, marginTop: 6, textTransform: "uppercase" }}>{sub}</div>
    </div>
  );
};

/* ------------------------------------------------------------ scenes */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f < 10 ? Math.sin(f * 2.5) * (10 - f) : 0;
  const slide = 1;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
      <BG c1="#1E2A20" />
      <Img src={img("ambani.png")} style={{ position: "absolute", left: -60 - (1 - slide) * 300, top: 760, width: 620, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
      <ParleG x={530} y={900} w={400} at={0} />
      <div style={{ position: "absolute", top: 990, left: 470, fontFamily: DISPLAY, fontSize: 130, color: ALERT, transform: `scale(${pop(f, 0)}) rotate(-8deg)`, textShadow: "0 8px 0 rgba(0,0,0,0.6)" }}>VS</div>
      <Head at={-8} a="Mukesh Ambani ab" b="PARLE-G KE PEECHE" top={330} size={112} />
      <Pill at={W(11)} text="PURANA FORMULA FAIL?" top={640} bg={PAPER} emo="cross" until={W(19)} />
      <Pill at={W(19)} text="SAMJHATA HOON KYUN" top={640} emo="point-down" />
    </div>
  );
};
const Research: React.FC = () => {
  const f = useCurrentFrame();
  const items = ["GLUCOSE", "MARIE", "BOURBON"];
  return (
    <>
      <BG c1="#1B2433" c2="#0A0E14" />
      <Head at={S.research[0]} a="Reliance ne pehle dekha" b="SABSE ZYADA BIKTE" top={330} size={120} color={GOLD} />
      {items.map((t, i) => {
        const at = W(25) + i * 6;
        return (
          <div key={t} data-el="card" data-kind="content" style={{ position: "absolute", top: 700 + i * 170, left: 160, width: 760, height: 140, borderRadius: 26, background: PAPER, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", boxSizing: "border-box", transform: `translateX(${(1 - ease(f, at, 10)) * 900}px)`, boxShadow: "0 14px 30px rgba(0,0,0,0.4)" }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 80, color: INK }}>{t}</span>
            <Img src={staticFile("emoji/chart-increasing.png")} style={{ width: 90, height: 90 }} />
          </div>
        );
      })}
      <Emo n="eyes" at={W(24)} x={820} y={560} s={120} />
    </>
  );
};
const Copy: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, string][] = [["GLUCOSE", "Glucose Boost"], ["MARIE", "Marie Prime"], ["BOURBON", "Coco Bourbon"]];
  return (
    <>
      <BG c1="#2A1C12" c2="#100A06" />
      <Head at={S.copy[0]} a="aur utaar diye" b="EKDUM COPY" top={330} size={150} />
      <div style={{ position: "absolute", top: 610, left: 0, width: 1080, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: PAPER, letterSpacing: 2, opacity: ease(f, W(33)) }}>RELIANCE "INDEPENDENCE" · ₹5 SE SHURU</div>
      {rows.map(([a, b], i) => {
        const at = W(34) + i * 7;
        return (
          <div key={a} data-el="row" data-kind="content" style={{ position: "absolute", top: 700 + i * 170, left: 70, width: 880, height: 140, display: "flex", alignItems: "center", gap: 16, overflow: "hidden", opacity: ease(f, at, 8) }}>
            <div style={{ flex: 1, height: 130, borderRadius: 22, background: PAPER, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 52, color: INK }}>{a}</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 80, color: LIME, transform: `scale(${pop(f, at + 4)})` }}>=</div>
            <div style={{ flex: 1, height: 130, borderRadius: 22, background: RIL, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 46, color: "#fff", opacity: ease(f, at + 3, 8), transform: `scale(${0.85 + 0.15 * ease(f, at + 3, 8)})` }}>{b}</div>
          </div>
        );
      })}
      <Pill at={W(38)} text="KITNE CLOSE HAIN!" top={1230} bg={ALERT} ink="#fff" emo="flushed" />
    </>
  );
};
const Cola: React.FC = () => {
  const f = useCurrentFrame();
  const strike = ease(f, W(46), 10);
  return (
    <>
      <BG c1="#3A0F12" c2="#120405" />
      <Head at={S.cola[0]} a="cold drink mein kiya tha" b="AADHE DAAM" top={330} size={170} color={ALERT} />
      <div data-el="price" data-kind="content" style={{ position: "absolute", top: 700, left: 60, width: 900, display: "flex", justifyContent: "center", alignItems: "center", gap: 50, opacity: ease(f, W(45)) }}>
        <div style={{ position: "relative", fontFamily: DISPLAY, fontSize: 108, color: PAPER }}>
          100%<div style={{ position: "absolute", left: 0, right: 0, top: "48%", height: 14, background: ALERT, transform: `scaleX(${strike})`, transformOrigin: "left", borderRadius: 7 }} />
        </div>
        <div style={{ fontFamily: DISPLAY, fontSize: 136, color: LIME, transform: `scale(${pop(f, W(47))})` }}>50%</div>
      </div>
      <Pill at={W(51)} text="MARKET HIL GAYA" top={960} bg={LIME} emo="chart-increasing" until={W(55)} />
      <Pill at={W(55)} text="PAR BISCUIT?" top={960} bg={PAPER} emo="thinking" />
    </>
  );
};
const Five: React.FC = () => {
  const f = useCurrentFrame();
  const x = pop(f, W(63));
  return (
    <>
      <BG c1="#2B2410" c2="#0E0B04" />
      <ParleG x={310} y={1090} w={420} at={S.five[0]} tilt={-4} />
      <BigRoll at={W(57)} text="₹5" sub="pehle se itna sasta" top={330} size={240} color={GOLD} />
      <div data-el="half" data-kind="content" style={{ position: "absolute", top: 720, left: 60, width: 900, textAlign: "center", fontFamily: DISPLAY, fontSize: 100, color: PAPER, opacity: ease(f, W(61)) }}>
        ₹2.50 ?<Img src={staticFile("emoji/cross.png")} style={{ width: 110, height: 110, marginLeft: 20, verticalAlign: "middle", transform: `scale(${x})` }} />
      </div>
      {f >= W(65) - 3 ? <div style={{ position: "absolute", top: 905, left: 100, width: 800, textAlign: "center", transform: `rotate(-6deg) scale(${pop(f, W(66))})` }}>
        <span data-el="stamp" data-kind="content" style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: 96, color: ALERT, border: `8px solid ${ALERT}`, borderRadius: 18, padding: "4px 30px", background: "rgba(0,0,0,0.5)" }}>FORMULA FAIL</span>
      </div> : null}
    </>
  );
};
const Shops: React.FC = () => {
  const f = useCurrentFrame();
  const dots = Array.from({ length: 60 }, (_, i) => i);
  return (
    <>
      <BG c1="#10243A" c2="#050C14" />
      <Head at={S.shops[0]} a="haan, asli hathiyaar" b="DUKAAN" top={330} size={170} color={GOLD} />
      <BigRoll at={W(72)} text="30 LAKH" sub="dukaanon tak maal" top={640} size={200} />
      <div style={{ position: "absolute", top: 1010, left: 140, width: 800, height: 200, display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
        {dots.map((i) => <Img key={i} src={staticFile("emoji/shopping-bags.png")} style={{ width: 52, height: 52, opacity: ease(f, W(74) + i * 0.6, 4) }} />)}
      </div>
      <Pill at={W(78)} text="+ ZYADA MARGIN" top={1260} bg={LIME} emo="money-bag" />
    </>
  );
};
const Habit: React.FC = () => (
  <>
    <Photo src={img("chai.jpg")} from={S.habit[0]} to={S.habit[1]} pos="50% 60%" dim={0.5} />
    <Head at={S.habit[0]} a="lekin ek cheez hara sakti hai" b="LOGON KI AADAT" top={330} size={140} />
    <Emo n="repeat" at={W(95)} x={790} y={560} s={140} />
  </>
);
const Brand: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <BG c1="#2B2410" c2="#0E0B04" />
      <Head at={S.brand[0]} a="glucose biscuit bahut hain" b="PAR PARLE" top={330} size={150} color={GOLD} />
      <BigRoll at={W(103)} text="14 SAAL" sub="se lagataar" top={620} size={210} />
      <div data-el="card" data-kind="content" style={{ position: "absolute", top: 960, left: 90, width: 820, background: PAPER, borderRadius: 26, padding: "26px 30px", boxSizing: "border-box", textAlign: "center", transform: `scale(${pop(f, W(107))})`, boxShadow: "0 14px 30px rgba(0,0,0,0.4)" }}>
        <Img src={staticFile("emoji/crown.png")} style={{ width: 90, height: 90 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 54, color: INK, lineHeight: 1.05 }}>INDIA KA #1 SABSE ZYADA KHAREEDA JAANE WALA BRAND</div>
        <div style={{ fontFamily: MONO, fontSize: 24, color: "#555", marginTop: 10 }}>Kantar Brand Footprint · afaqs</div>
      </div>
    </>
  );
};
const Final: React.FC = () => {
  const f = useCurrentFrame();
  const split = W(124);
  return (
    <>
      <BG c1="#1B2433" c2="#0A0E14" />
      <div style={{ position: "absolute", top: 330, left: 60, width: 880, height: 500, borderRadius: 30, overflow: "hidden", opacity: ease(f, S.final[0]) }}>
        <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(180deg, #3B2A1A 0 18px, #6B4B2E 18px 150px)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexWrap: "wrap", gap: 18, padding: 30, alignContent: "space-around", justifyContent: "center" }}>
          {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ width: 130, height: 90, borderRadius: 10, background: i % 3 === 0 ? RIL : GOLD, opacity: ease(f, S.final[0] + i * 2, 6) }} />)}
        </div>
        <div style={{ position: "absolute", bottom: 20, left: 0, width: "100%", textAlign: "center" }}>
          <span data-el="pill" data-kind="content" style={{ background: LIME, color: INK, fontFamily: UI, fontWeight: 900, fontSize: 46, padding: "10px 26px", borderRadius: 999 }}>SHELF = PAISE SE ✓</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 870, left: 60, width: 880, height: 520, borderRadius: 30, overflow: "hidden", opacity: ease(f, split), transform: `translateY(${(1 - ease(f, split, 12)) * 80}px)` }}>
        <Img src={img("chai2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 45%" }} />
        <div style={{ position: "absolute", top: 440, left: 0, width: "100%", textAlign: "center" }}>
          <span data-el="pill" data-kind="content" style={{ background: ALERT, color: "#fff", fontFamily: UI, fontWeight: 900, fontSize: 36, padding: "10px 22px", borderRadius: 999 }}>CHAI KA CUP = KHUD BANANA PADEGA</span>
        </div>
      </div>
    </>
  );
};
const Ep: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <BG c1="#1E2A20" />
      <Head at={S.ep[0]} a="Business Decoded" b="EPISODE 1" top={420} size={170} />
      <div style={{ position: "absolute", top: 800, left: 60, width: 900, textAlign: "center", transform: `scale(${pop(f, W(139))})` }}>
        <span data-el="follow" data-kind="content" style={{ display: "inline-flex", alignItems: "center", gap: 16, background: GOLD, color: INK, fontFamily: UI, fontWeight: 900, fontSize: 56, padding: "18px 38px", borderRadius: 999 }}>
          EP 2 KE LIYE FOLLOW <Img src={staticFile("emoji/bell.png")} style={{ width: 66, height: 66, transform: `rotate(${Math.sin(f / 3) * 14}deg)` }} />
        </span>
      </div>
      <div style={{ position: "absolute", top: 960, left: 0, width: 1080, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 40, color: PAPER, opacity: ease(f, W(145)) }}>@the.paisa.plot</div>
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <Sfx at={0} name="impact" />
    <Sfx at={W(5)} name="whoosh" />
    <Sfx at={W(11)} name="glitch" />
    <Sfx at={W(25)} name="pop" /><Sfx at={W(25) + 6} name="pop" /><Sfx at={W(25) + 12} name="pop" />
    <Sfx at={W(34)} name="click" /><Sfx at={W(41)} name="click" />
    <Sfx at={W(38)} name="ding" />
    <Sfx at={W(46)} name="whoosh" /><Sfx at={W(47)} name="impact" />
    <Sfx at={W(57)} name="tick" /><Sfx at={W(63)} name="glitch" /><Sfx at={W(66)} name="boom" />
    <Sfx at={W(72)} name="tick" /><Sfx at={W(78)} name="ding" />
    <Sfx at={W(94)} name="heartbeat" />
    <Sfx at={W(103)} name="tick" /><Sfx at={W(107)} name="ding" />
    <Sfx at={W(124)} name="whoosh" />
    <Sfx at={W(139)} name="ding" />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: INK }} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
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
    <Chip words={words} keys={KEYS} top={1440} />
    <Sounds />
  </ReelFrame>
);
