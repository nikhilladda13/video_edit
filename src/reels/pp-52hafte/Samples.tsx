// Style samples for pp-52hafte: one still per look, in the page's own palette (lime / ink / paper, Anton + mono).
import React from "react";
import { AbsoluteFill } from "remotion";
import { ALERT, INK, LIME, MUTED, PAPER } from "../../paisaplot/Plot";
import { DISPLAY, MONO } from "../../fonts";
import { Person } from "../../paisaplot/People";

const WHITE = "#FFFFFF";
const Kick: React.FC<{ text: string; c?: string; top?: number }> = ({ text, c = INK, top = 300 }) => (
  <div style={{ position: "absolute", top, left: 70, width: 780, fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: c }}>{text}</div>
);
const Cap: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 1420, left: 0, width: 920, textAlign: "center" }}>
    <span style={{ background: WHITE, color: INK, fontFamily: DISPLAY, fontSize: 52, padding: "6px 18px", border: `4px solid ${INK}`, borderRadius: 10 }}>{text}</span>
  </div>
);
const Label: React.FC<{ n: string; name: string }> = ({ n, name }) => (
  <div style={{ position: "absolute", top: 1600, left: 0, width: 1080, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 44, color: "#999" }}>{n} · {name}</div>
);

// A: character story (the ₹1 crore template)
const A: React.FC = () => (
  <AbsoluteFill style={{ background: PAPER }}>
    <Kick text="52 HAFTE CHALLENGE · 2027" c={MUTED} />
    <div style={{ position: "absolute", top: 350, left: 70, fontFamily: DISPLAY, fontSize: 120, color: INK, lineHeight: 1 }}>₹100 / HAFTA</div>
    <div style={{ position: "absolute", top: 490, left: 70, fontFamily: DISPLAY, fontSize: 150, color: INK, lineHeight: 1, background: LIME, padding: "0 20px", borderRadius: 12 }}>₹1,37,800</div>
    <Person x={300} feet={1320} h={560} at={-30} hair="long" shirt="#E8564A" pants="#2C3E66" pose="point" mouth="o" worried bubble={{ text: "December ka bill ₹20,200?!", at: -30, side: "right", tone: "alert" }} />
    <div style={{ position: "absolute", left: 560, top: 1000, width: 280, height: 320, border: `6px solid ${INK}`, borderRadius: 16, background: WHITE, boxShadow: `10px 10px 0 ${INK}` }}>
      <div style={{ background: ALERT, color: WHITE, fontFamily: DISPLAY, fontSize: 64, textAlign: "center", borderRadius: "8px 8px 0 0" }}>DEC</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 70, textAlign: "center", marginTop: 60, color: INK }}>₹20,200</div>
    </div>
    <Cap text="Par December mein jhatka" />
    <Label n="A" name="CHARACTER STORY" />
  </AbsoluteFill>
);

// B: ₹100 note stacks, Jan vs Dec
const Note: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, height: 34, borderRadius: 6, background: "linear-gradient(90deg,#B9A6E8,#D9CCF5 50%,#B9A6E8)", border: "2px solid #5E4C9A", transform: `rotate(${r}deg)`, fontFamily: MONO, fontWeight: 800, fontSize: 22, color: "#4A3A86", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", boxShadow: "0 3px 0 rgba(0,0,0,0.35)" }}><span>₹100</span><span>भारतीय रिज़र्व बैंक</span></div>
);
const B: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <Kick text="EK HI SAAL. DO MAHINE." c={MUTED} />
    <div style={{ position: "absolute", top: 350, left: 70, fontFamily: DISPLAY, fontSize: 96, color: WHITE }}>JAN <span style={{ color: LIME }}>₹1,000</span></div>
    <div style={{ position: "absolute", top: 470, left: 70, fontFamily: DISPLAY, fontSize: 96, color: WHITE }}>DEC <span style={{ color: ALERT }}>₹20,200</span></div>
    {Array.from({ length: 10 }, (_, i) => <Note key={"j" + i} x={80} y={1290 - i * 30} r={(i % 3) - 1} />)}
    {Array.from({ length: 22 }, (_, i) => <Note key={"d" + i} x={500} y={1290 - i * 30} r={((i * 7) % 5) - 2} />)}
    <div style={{ position: "absolute", top: 1340, left: 80, width: 300, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: LIME }}>JANUARY</div>
    <div style={{ position: "absolute", top: 1340, left: 500, width: 300, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: ALERT }}>DECEMBER</div>
    <Cap text="4 hafton ka bill: ₹20,200" />
    <Label n="B" name="NOTON KE STACK" />
  </AbsoluteFill>
);

// C: savings app on a phone
const C: React.FC = () => (
  <AbsoluteFill style={{ background: LIME }}>
    <div style={{ position: "absolute", top: 280, left: 70, width: 780, fontFamily: DISPLAY, fontSize: 104, color: INK, lineHeight: 1 }}>₹100 SE<br />₹1,37,800?</div>
    <div style={{ position: "absolute", left: 190, top: 560, width: 520, height: 820, borderRadius: 64, background: INK, padding: 22, boxShadow: "18px 18px 0 rgba(0,0,0,0.25)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 46, background: "#F7F5EF", position: "relative", overflow: "hidden" }}>
        <div style={{ padding: "50px 34px 0", fontFamily: MONO, fontWeight: 800, fontSize: 24, color: MUTED }}>MERI BACHAT · 2027</div>
        <div style={{ padding: "6px 34px", fontFamily: DISPLAY, fontSize: 92, color: INK }}>₹1,17,600</div>
        <div style={{ margin: "10px 34px", height: 22, borderRadius: 11, background: "#E2DED3" }}><div style={{ width: "85%", height: "100%", borderRadius: 11, background: INK }} /></div>
        <div style={{ padding: "0 34px", fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK }}>HAFTA 48 / 52</div>
        <div style={{ margin: "40px 26px 0", borderRadius: 24, background: ALERT, color: WHITE, padding: "26px 28px" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24 }}>⚠ DECEMBER ALERT</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 70, lineHeight: 1.05 }}>₹20,200 due</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22 }}>shaadi · gifts · party</div>
        </div>
      </div>
    </div>
    <Cap text="Par December mein jhatka" />
    <Label n="C" name="PHONE APP" />
  </AbsoluteFill>
);

// D: the December bill as a receipt
const Row: React.FC<{ l: string; r: string; c?: string }> = ({ l, r, c = INK }) => (
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 34, color: c, padding: "8px 0", borderBottom: "2px dashed #CFCBC2" }}><span>{l}</span><span>{r}</span></div>
);
const D: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <div style={{ position: "absolute", top: 280, left: 70, width: 780, fontFamily: DISPLAY, fontSize: 110, color: LIME, lineHeight: 1 }}>DECEMBER KA BILL</div>
    <div style={{ position: "absolute", left: 150, top: 430, width: 600, background: "#FBFAF6", padding: "40px 46px 60px", transform: "rotate(-2deg)", boxShadow: "0 20px 0 rgba(0,0,0,0.35)", clipPath: undefined as never, WebkitMaskImage: "none", maskImage: "none", outline: "none", ["--x" as never]: "polygon(0 0,100% 0,100% 96%,95% 100%,90% 96%,85% 100%,80% 96%,75% 100%,70% 96%,65% 100%,60% 96%,55% 100%,50% 96%,45% 100%,40% 96%,35% 100%,30% 96%,25% 100%,20% 96%,15% 100%,10% 96%,5% 100%,0 96%)" }}>
      <div style={{ textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK }}>52 HAFTE CHALLENGE</div>
      <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 22, color: MUTED, marginBottom: 20 }}>PRIYA · DEC 2027</div>
      <Row l="HAFTA 49" r="₹4,900" />
      <Row l="HAFTA 50" r="₹5,000" />
      <Row l="HAFTA 51" r="₹5,100" />
      <Row l="HAFTA 52" r="₹5,200" />
      <Row l="+ shaadi, party" r="???" c={MUTED} />
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: DISPLAY, fontSize: 70, color: INK, marginTop: 20 }}><span>TOTAL</span><span>₹20,200</span></div>
      <div style={{ position: "absolute", right: -50, top: -60, transform: "rotate(12deg)", border: `8px solid ${ALERT}`, color: ALERT, fontFamily: DISPLAY, fontSize: 90, padding: "0 20px", borderRadius: 14, opacity: 0.9 }}>QUIT?</div>
    </div>
    <Cap text="4 hafton ka bill: ₹20,200" />
    <Label n="D" name="BILL / RECEIPT" />
  </AbsoluteFill>
);

export const Samples52: React.FC<{ v: "A" | "B" | "C" | "D" }> = ({ v }) => (v === "A" ? <A /> : v === "B" ? <B /> : v === "C" ? <C /> : <D />);
