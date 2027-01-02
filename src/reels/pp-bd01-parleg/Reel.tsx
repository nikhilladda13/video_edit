// Reel "pp-bd01-parleg" (@the.paisa.plot): Business Decoded EP 1, Ambani vs Parle-G. v7 (2 Jan 2027).
// Style = the user's new reference (editorial card look): off-white paper, a two-line header per beat
// (italic serif lead-in + bold sans key words, revealed word by word), one object in the middle:
// a real photo in a rounded card (shown near its own size, so it stays sharp), a cut-out on a colour disc,
// or a UI card (price tag, counter, follow card). Colour theme from the topic: Parle-G yellow + red.
// Audio: exact-reference take, 5 lines cut, 1.15x (no new credits). Beats follow captions.words.json indexes.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { Roll } from "../../motion/Roll";
import { PPEndGraphic, END_GRAPHIC_FRAMES } from "../../paisaplot/EndGraphic";
import { INDIA_PATH, MAP_W, MAP_H } from "./indiaMap";
import words from "../../../public/reels/pp-bd01-parleg/captions.words.json";

const SANS = loadTight("normal", { weights: ["600", "800", "900"] }).fontFamily;
const SERIF = loadSerif("italic", { weights: ["400"] }).fontFamily;
export const AUDIO = "reels/pp-bd01-parleg/vo.wav";
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const LAST = words[words.length - 1].end;
// Whole reel (end graphic included) stays under 60 s: the logo comes in while "follow karo Paisa Plot" is said.
const END_START = Math.min(F(LAST + 0.5), F(60) - END_GRAPHIC_FRAMES - 2);
export const durationInFrames = END_START + END_GRAPHIC_FRAMES;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const img = (n: string) => staticFile(`reels/pp-bd01-parleg/img/${n}`);
const PAPER = "#EFEEEA";
const INK = "#111111";
const YEL = "#F5B800";
const RED = "#D7262E";
const SHADOW = "0 30px 60px rgba(0,0,0,0.16), 0 6px 16px rgba(0,0,0,0.08)";

type Vis =
  | { k: "vs" }
  | { k: "photo"; src: string; pos?: string; chip?: string; stamp?: string; zoom?: number }
  | { k: "cut"; src: string; ring?: boolean; q?: boolean; color?: boolean; stamp?: string; chip?: string }
  | { k: "copy" }
  | { k: "price" }
  | { k: "five" }
  | { k: "twin" }
  | { k: "map" }
  | { k: "circle"; src: string; pos?: string; chip?: string }
  | { k: "no1" }
  | { k: "follow" };
// a = italic lead-in, b = bold key words; hl = the word in b that takes the accent colour
type Beat = { w: number; a: string; b: string; hl?: string; hlc?: string; v: Vis };
const BEATS: Beat[] = [
  { w: 0, a: "Mukesh bhai Ambani vs", b: "Parle-G.", hl: "Parle-G.", v: { k: "vs" } },
  { w: 12, a: "Par is baar", b: "purana formula?", v: { k: "photo", src: "reliance-sign.jpg", pos: "35% 50%", chip: "Reliance" } },
  { w: 21, a: "Samjhata hoon", b: "kyun.", v: { k: "cut", src: "cut-ambani-wef.png", ring: true } },
  { w: 24, a: "Pehle market mein", b: "research.", v: { k: "photo", src: "aisle.jpg", pos: "0% 100%", zoom: 1.14, chip: "sabse zyada kya bikta hai?" } },
  { w: 47, a: "Aur phir", b: "ekdum copy.", hl: "copy.", v: { k: "copy" } },
  { w: 56, a: "Kitna close hai?", b: "khud dekh lo.", v: { k: "twin" } },
  { w: 69, a: "₹20 ki drink", b: "₹10 mein.", hl: "₹10", v: { k: "price" } },
  { w: 85, a: "Par ₹5 ke biscuit ko", b: "aur kitna sasta?", v: { k: "five" } },
  { w: 96, a: "Toh yahan strategy", b: "fail.", hl: "fail.", hlc: RED, v: { k: "cut", src: "cut-ambani-wef.png", stamp: "FAIL" } },
  { w: 103, a: "Ab game hai", b: "distribution.", hl: "distribution.", v: { k: "photo", src: "ind-shelf.jpg", chip: "Reliance Consumer" } },
  { w: 113, a: "Reliance ke products", b: "30 lakh stores.", hl: "30", v: { k: "map" } },
  { w: 125, a: "Zyada margin se", b: "market capture.", v: { k: "photo", src: "campa-shelf.jpg", pos: "40% 60%", chip: "dukaandaar ka margin ↑" } },
  { w: 141, a: "Lekin ek cheez", b: "inko hara sakti hai.", v: { k: "cut", src: "cut-ambani-red.png", q: true } },
  { w: 152, a: "Aur wo hai", b: "logon ki aadat.", hl: "aadat.", v: { k: "cut", src: "cut-chai.png", color: true, chip: "roz ki chai" } },
  { w: 159, a: "Aaj bhi sabse zyada", b: "Parle-G.", hl: "Parle-G.", v: { k: "no1" } },
  { w: 168, a: "Shelf pe jagah", b: "khareed sakte hain,", v: { k: "photo", src: "ind-products.jpg", chip: "shelf = paisa" } },
  { w: 179, a: "par chai ke cup mein", b: "jagah?", hl: "jagah?", v: { k: "circle", src: "chai2.jpg", pos: "50% 50%", chip: "khud banani padegi" } },
  { w: 192, a: "Episode 2 ke liye", b: "follow karo.", hl: "follow", v: { k: "follow" } },
];

/** Header: serif lead-in and bold key words, each word eases in from a blur. */
const Header: React.FC<{ bt: Beat; from: number; to: number }> = ({ bt, from, to }) => {
  const f = useCurrentFrame();
  const aw = bt.a.split(" ");
  const bw = bt.b.split(" ");
  const n = aw.length + bw.length;
  const span = Math.max(4, Math.min(to - from - 10, 12));
  const word = (t: string, i: number, big: boolean) => {
    const at = from + Math.round((i / n) * span);
    const k = interpolate(f, [at, at + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const hl = big && bt.hl && t === bt.hl;
    return (
      <span key={i} style={{ display: "inline-block", marginRight: big ? 18 : 14, opacity: k, filter: `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 14}px)`, color: hl ? bt.hlc ?? YEL : undefined }}>{t}</span>
    );
  };
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top: 300, left: 70, width: 830, textAlign: "center" }}>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 74, color: "#2b2b2b", lineHeight: 1.05 }}>{aw.map((t, i) => word(t, i, false))}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: bt.b.length > 16 ? 80 : 96, color: INK, letterSpacing: -3, lineHeight: 1.05, marginTop: 6 }}>{bw.map((t, i) => word(t, aw.length + i, true))}</div>
    </div>
  );
};

const pop = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
const Chip: React.FC<{ text: string; at: number; x: number; y: number }> = ({ text, at, x, y }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${k})`, transformOrigin: "left center", opacity: Math.min(1, k * 2), background: INK, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 36, padding: "16px 26px", borderRadius: 18, boxShadow: SHADOW, whiteSpace: "nowrap" }}>{text}</div>
  );
};
const Card: React.FC<{ k: number; top?: number; h?: number; children?: React.ReactNode }> = ({ k, top = 690, h = 820, children }) => (
  <div style={{ position: "absolute", left: 90, top, width: 900, height: h, borderRadius: 36, background: "#fff", boxShadow: SHADOW, overflow: "hidden", transform: `scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 1.6) }}>{children}</div>
);

/** The object in the middle of the card, between y 690 and 1520. */
const Visual: React.FC<{ v: Vis; from: number; to: number }> = ({ v, from, to }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [from, to], [0, 1], clamp);
  const k = pop(f, from + 3, 14);
  const drift = 1 + 0.04 * p;
  if (v.k === "photo") {
    const st = pop(f, from + 14, 10);
    return (
      <>
        <Card k={k} top={700} h={700}>
          <Img src={img(v.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: v.pos ?? "50% 50%", transformOrigin: v.zoom ? "0% 100%" : undefined, transform: `scale(${drift * (v.zoom ?? 1)})`, filter: "grayscale(1) contrast(1.1)" }} />
        </Card>
        {v.chip ? <Chip text={v.chip} at={from + 12} x={70} y={1350} /> : null}
        {v.stamp ? (
          <div data-el="stamp" style={{ position: "absolute", left: 90, width: 810, top: 940, textAlign: "center", transform: `scale(${2.2 - 1.2 * st}) rotate(-10deg)`, opacity: st }}>
            <span style={{ fontFamily: SANS, fontWeight: 900, fontSize: 170, color: RED, border: `12px solid ${RED}`, borderRadius: 24, padding: "0 40px", background: "rgba(255,255,255,0.88)" }}>{v.stamp}</span>
          </div>
        ) : null}
      </>
    );
  }
  if (v.k === "circle") {
    return (
      <>
        <div style={{ position: "absolute", left: 160, top: 690, width: 760, height: 760, borderRadius: "50%", background: YEL, transform: `scale(${k})` }} />
        <div style={{ position: "absolute", left: 200, top: 730, width: 680, height: 680, borderRadius: "50%", overflow: "hidden", boxShadow: SHADOW, transform: `scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 1.6) }}>
          <Img src={img(v.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: v.pos ?? "50% 50%", transform: `scale(${drift})` }} />
        </div>
        {v.chip ? <Chip text={v.chip} at={from + 12} x={120} y={1380} /> : null}
      </>
    );
  }
  if (v.k === "cut") {
    const q = pop(f, from + 10, 14);
    return (
      <>
        <div style={{ position: "absolute", left: 190, top: 760, width: 700, height: 700, borderRadius: "50%", background: v.ring || !v.color ? "transparent" : "#DCDAD4", border: v.ring ? `44px solid ${YEL}` : undefined, boxSizing: "border-box", transform: `scale(${k}) rotate(${-40 + 40 * p}deg)`, clipPath: v.ring ? "polygon(50% 0, 100% 0, 100% 100%, 0 100%, 0 50%, 50% 50%)" : undefined }} />
        {v.color ? (
          <Img src={img(v.src)} style={{ position: "absolute", left: 90, top: 740, width: 900, height: 860, objectFit: "contain", objectPosition: "50% 100%", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.25))", transform: `translateY(${(1 - k) * 60}px) scale(${drift})`, transformOrigin: "50% 100%", opacity: Math.min(1, k * 1.6) }} />
        ) : (
          <div style={{ position: "absolute", left: 250, top: 820, width: 580, height: 580, borderRadius: "50%", overflow: "hidden", background: "#DCDAD4", boxShadow: SHADOW, transform: `scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 1.6) }}>
            <Img src={img(v.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "42% 15%", filter: "grayscale(1) contrast(1.12)", transform: `scale(${1.05 * drift})` }} />
          </div>
        )}
        {v.q ? <div style={{ position: "absolute", left: 780, top: 690, fontFamily: SANS, fontWeight: 900, fontSize: 300, color: YEL, transform: `scale(${q}) rotate(${12 - 12 * q}deg)`, textShadow: "0 14px 30px rgba(0,0,0,0.18)" }}>?</div> : null}
        {v.stamp ? <div data-el="stamp" style={{ position: "absolute", left: 90, width: 810, top: 1000, textAlign: "center", transform: `scale(${2.2 - 1.2 * pop(f, from + 12, 10)}) rotate(-10deg)`, opacity: pop(f, from + 12, 10) }}><span style={{ fontFamily: SANS, fontWeight: 900, fontSize: 170, color: RED, border: `12px solid ${RED}`, borderRadius: 24, padding: "0 40px", background: "rgba(255,255,255,0.9)" }}>{v.stamp}</span></div> : null}
        {v.chip ? <Chip text={v.chip} at={from + 12} x={90} y={1420} /> : null}
      </>
    );
  }
  if (v.k === "vs") {
    const l = interpolate(f, [from, from + 10], [-420, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
    const r = interpolate(f, [from + 3, from + 13], [420, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
    const vs = pop(f, from + 12, 10);
    return (
      <>
        <div style={{ position: "absolute", left: 40, top: 720, width: 520, height: 520, borderRadius: "50%", background: "#DCDAD4", overflow: "hidden", transform: `translateX(${l}px) scale(${k})`, boxShadow: SHADOW }}>
          <Img src={img("cut-ambani-wef.png")} style={{ position: "absolute", left: -84, top: 24, width: 820, transform: `scale(${drift})`, transformOrigin: "40% 30%", filter: "grayscale(1) contrast(1.12)" }} />
        </div>
        <div style={{ position: "absolute", left: 560, top: 720, width: 480, height: 480, borderRadius: "50%", background: `radial-gradient(circle at 50% 45%, #FFE27A 0%, ${YEL} 75%)`, transform: `scale(${k})` }} />
        <Img src={img("parleg.png")} style={{ position: "absolute", left: 590, top: 800, width: 430, transform: `translateX(${r}px) rotate(${8 - 4 * p}deg) scale(${drift})`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,0.3))" }} />
        <div style={{ position: "absolute", left: 445, top: 1150, width: 190, height: 190, borderRadius: "50%", background: INK, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: 80, transform: `scale(${vs})`, boxShadow: SHADOW, border: `8px solid ${PAPER}` }}>VS</div>
      </>
    );
  }
  if (v.k === "copy") {
    const rows = ["PEELA PACK", "GLUCOSE BISCUIT", "SASTA DAAM"];
    return (
      <>
        <Card k={k} />
        <Img src={img("parleg.png")} style={{ position: "absolute", left: 120, top: 760, width: 410, transform: `translateX(${(1 - k) * -80}px) translateY(${Math.sin(f / 9) * 8}px) rotate(${-4 + 3 * p}deg) scale(${drift})`, filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.25))" }} />
        <Img src={img("ind-glucose.png")} style={{ position: "absolute", left: 555, top: 770, width: 410, transform: `translateX(${(1 - k) * 80}px) translateY(${Math.sin(f / 9 + 1.5) * 8}px) rotate(${4 - 3 * p}deg) scale(${drift})`, borderRadius: 12, filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.25))" }} />
        <div style={{ position: "absolute", left: 120, top: 1060, width: 410, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 30, color: "#666" }}>Parle-G</div>
        <div style={{ position: "absolute", left: 555, top: 1060, width: 410, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 30, color: "#666" }}>Independence (Reliance)</div>
        {(() => {
          const sc = ((f - from - 30) % 50) / 50;
          return f > from + 30 ? <div style={{ position: "absolute", left: 110 + 860 * sc, top: 740, width: 8, height: 330, background: YEL, boxShadow: `0 0 30px 8px ${YEL}`, opacity: 0.8 * Math.sin(Math.PI * sc) }} /> : null;
        })()}
        {rows.map((t, i) => {
          const r = pop(f, from + 18 + i * 10, 10);
          return (
            <div key={t} style={{ position: "absolute", left: 160, top: 1130 + i * 110, width: 760, height: 86, borderRadius: 18, background: PAPER, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", boxSizing: "border-box", opacity: r, transform: `translateY(${(1 - r) * 20}px)` }}>
              <Img src={staticFile("emoji/check.png")} style={{ width: 50, height: 50 }} />
              <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 38, color: INK }}>{t}</span>
              <Img src={staticFile("emoji/check.png")} style={{ width: 50, height: 50 }} />
            </div>
          );
        })}
      </>
    );
  }
  if (v.k === "price") {
    const slash = interpolate(f, [from + 16, from + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const ten = pop(f, from + 24, 10);
    return (
      <>
        <Img src={img("cut-campa.png")} style={{ position: "absolute", left: 90, top: 720, width: 900, transform: `scale(${(0.9 + 0.1 * k) * drift})`, opacity: Math.min(1, k * 1.6), filter: "drop-shadow(0 30px 30px rgba(0,0,0,0.22))" }} />
        <div data-el="number" style={{ position: "absolute", left: 190, top: 1120, width: 700, height: 380, borderRadius: 28, background: "#fff", boxShadow: SHADOW, padding: "30px 44px", boxSizing: "border-box", transform: `translateY(${(1 - k) * 80}px)`, opacity: Math.min(1, k * 1.6) }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, color: "#777" }}>Campa Cola · cold drink</div>
          <div style={{ display: "flex", alignItems: "center", gap: 40, marginTop: 24 }}>
            <div style={{ position: "relative", fontFamily: SANS, fontWeight: 800, fontSize: 110, color: "#999" }}>
              ₹20
              <div style={{ position: "absolute", left: -8, right: -8, top: "50%", height: 12, background: RED, borderRadius: 6, transformOrigin: "left", transform: `scaleX(${slash}) rotate(-8deg)` }} />
            </div>
            <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 140, color: INK, background: YEL, padding: "0 24px", borderRadius: 18, transform: `scale(${ten}) rotate(-3deg)` }}>₹10</div>
          </div>
          <div style={{ marginTop: 26, height: 44, background: "repeating-linear-gradient(90deg, #111 0 4px, transparent 4px 8px, #111 8px 10px, transparent 10px 16px)", opacity: 0.8, width: 360 }} />
        </div>
      </>
    );
  }
  if (v.k === "twin") {
    const l = interpolate(f, [from, from + 12], [-300, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
    const r = interpolate(f, [from, from + 12], [300, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
    return (
      <>
        <div style={{ position: "absolute", left: 190, top: 720, width: 700, height: 700, borderRadius: "50%", background: `radial-gradient(circle at 50% 45%, #FFE27A 0%, ${YEL} 75%)`, transform: `scale(${k})` }} />
        <Img src={img("parleg.png")} style={{ position: "absolute", left: 90, top: 820, width: 520, transform: `translateX(${l}px) rotate(${-10 + 4 * p}deg) scale(${drift})`, filter: "drop-shadow(0 26px 34px rgba(0,0,0,0.3))" }} />
        <Img src={img("ind-glucose.png")} style={{ position: "absolute", left: 470, top: 960, width: 520, borderRadius: 14, transform: `translateX(${r}px) rotate(${10 - 4 * p}deg) scale(${drift})`, filter: "drop-shadow(0 26px 34px rgba(0,0,0,0.3))" }} />
        <Chip text="Parle-G" at={from + 10} x={110} y={1180} />
        <Chip text="Independence" at={from + 14} x={600} y={1320} />
      </>
    );
  }
  if (v.k === "five") {
    return (
      <>
        <div style={{ position: "absolute", left: 190, top: 700, width: 700, height: 700, borderRadius: "50%", background: `radial-gradient(circle at 50% 45%, #FFE27A 0%, ${YEL} 75%)`, transform: `scale(${k})` }} />
        <Img src={img("parleg.png")} style={{ position: "absolute", left: 180, top: 820, width: 720, transform: `rotate(${-6 + 6 * p}deg) scale(${(0.8 + 0.2 * k) * drift})`, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.3))" }} />
        <div data-el="number" style={{ position: "absolute", left: 640, top: 1240, background: "#fff", borderRadius: 24, boxShadow: SHADOW, padding: "14px 34px", fontFamily: SANS, fontWeight: 900, fontSize: 120, color: INK, transform: `scale(${pop(f, from + 10)}) rotate(4deg)` }}>
          <Roll text="₹5" at={from + 10} dur={14} />
        </div>
      </>
    );
  }
  if (v.k === "map") {
    const draw = interpolate(f, [from + 4, from + 40], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const sc = 600 / MAP_H;
    return (
      <>
        <Card k={k} />
        <svg style={{ position: "absolute", left: 540 - (MAP_W * sc) / 2, top: 720 }} width={MAP_W * sc} height={MAP_H * sc} viewBox={`0 0 ${MAP_W} ${MAP_H}`}>
          <path d={INDIA_PATH} fill={YEL} fillOpacity={0.3 * (1 - draw)} stroke={INK} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
        </svg>
        <div data-el="number" style={{ position: "absolute", left: 100, top: 1340, width: 860, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 110, color: INK, letterSpacing: -3 }}>
          <Roll text="30,00,000" at={from + 8} dur={28} />
          <span style={{ fontSize: 44, fontWeight: 800, color: "#777", letterSpacing: 0, marginLeft: 16 }}>stores</span>
        </div>
      </>
    );
  }
  if (v.k === "no1") {
    return (
      <>
        <Card k={k} />
        <Img src={img("parleg.png")} style={{ position: "absolute", left: 240, top: 740, width: 600, transform: `scale(${drift})`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,0.25))" }} />
        <div data-el="number" style={{ position: "absolute", left: 100, top: 1230, width: 860, textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 130, color: INK }}>
          NO. <Roll text="1" at={from + 10} dur={12} />
        </div>
        <div style={{ position: "absolute", left: 90, top: 1400, width: 900, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 38, color: "#777" }}>sabse zyada khareeda jaane wala</div>
      </>
    );
  }
  // follow card
  const b = pop(f, from + 14, 10);
  return (
    <>
      <div style={{ position: "absolute", left: 200, top: 680, width: 680, height: 840, borderRadius: 60, background: "#fff", boxShadow: SHADOW, border: "10px solid #E3E1DB", transform: `scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 1.6) }} />
      <div style={{ position: "absolute", left: 250, top: 750, width: 580, height: 330, borderRadius: 28, overflow: "hidden", opacity: Math.min(1, k * 1.6) }}>
        <Img src={img("parleg-pack.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", left: 250, top: 1110, width: 580, fontFamily: SANS, opacity: Math.min(1, k * 1.6) }}>
        <div style={{ fontWeight: 800, fontSize: 40, color: INK }}>Business Decoded</div>
        <div style={{ fontWeight: 600, fontSize: 30, color: "#777", marginTop: 6 }}>EP 1: Ambani vs Parle-G</div>
        <div style={{ fontWeight: 600, fontSize: 30, color: "#777", marginTop: 4 }}>EP 2: jald aa raha hai</div>
      </div>
      <div style={{ position: "absolute", left: 250, top: 1330, width: 580, height: 110, borderRadius: 999, background: INK, display: "flex", alignItems: "center", gap: 24, padding: "0 12px", boxSizing: "border-box", transform: `scale(${0.9 + 0.1 * b})`, opacity: b }}>
        <div style={{ width: 86, height: 86, borderRadius: "50%", background: YEL, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile("emoji/bell.png")} style={{ width: 52, height: 52 }} />
        </div>
        <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, color: "#fff" }}>Follow Paisa Plot</span>
      </div>
    </>
  );
};

/** One beat: header + object on the paper. Fades in over the previous beat (no empty frame between). */
const BeatView: React.FC<{ bt: Beat; from: number; to: number; first: boolean }> = ({ bt, from, to, first }) => {
  const f = useCurrentFrame();
  const inn = first ? 1 : interpolate(f, [from, from + 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: PAPER, opacity: inn }}>
      <Visual v={bt.v} from={from} to={to} />
      <div style={{ opacity: interpolate(f, [to - 2, to + 2], [1, 0], clamp) }}><Header bt={bt} from={from} to={to} /></div>
    </AbsoluteFill>
  );
};
/** Small series mark, top centre above the header. */
const Tag: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= END_START) return null;
  return (
    <div data-el="badge" data-kind="content" style={{ position: "absolute", top: 232, left: 0, right: 0, margin: "0 auto", width: "fit-content", fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: "#fff", background: INK, padding: "8px 16px", borderRadius: 8, borderLeft: `8px solid ${YEL}` }}>
      BUSINESS DECODED · EP 1
    </div>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: PAPER }} />
    {BEATS.map((bt, i) => {
      const from = i === 0 ? -14 : W(bt.w);
      const to = i + 1 < BEATS.length ? W(BEATS[i + 1].w) : END_START;
      return <SceneBlock key={i} name={`beat${i}`} from={Math.max(0, from)} to={to + 7}><BeatView bt={bt} from={from} to={to} first={i === 0} /></SceneBlock>;
    })}
    <Sequence from={END_START}><PPEndGraphic /></Sequence>
    <Tag />
    {BEATS.map((bt, i) => <Sfx key={i} at={Math.max(0, W(bt.w) - 2)} name={i === 0 ? "impact" : "whoosh"} />)}
    <Sfx at={12} name="impact" />
    {[0, 1, 2].map((i) => <Sfx key={"c" + i} at={W(47) + 18 + i * 10} name="ding" />)}<Sfx at={W(56) + 10} name="impact" />
    <Sfx at={W(69) + 16} name="glitch" /><Sfx at={W(69) + 24} name="pop" />
    <Sfx at={W(85) + 10} name="tick" />
    <Sfx at={W(96) + 14} name="impact" />
    {[10, 16, 22, 28, 34].map((t, i) => <Sfx key={"m" + i} at={W(113) + t} name="tick" />)}
    <Sfx at={W(159) + 10} name="ding" />
    <Sfx at={W(192) + 14} name="pop" />
    <MusicBed src="music/tension.wav" volume={0.07} total={END_START} />
  </ReelFrame>
);
