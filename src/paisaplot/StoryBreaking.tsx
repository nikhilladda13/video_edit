// One-card "breaking" story (1080x1920). News: RBI fraud compensation from 1 Jan 2027.
// Source: Outlook Money, IBTimes India (24 Dec 2026). Sticker space: y 1330-1560.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", RED = "#E8202A", PAPER = "#F2EEE4";

export const StoryBreakingFraud: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 700px 800px at 50% 38%, #3A0A0E, ${INK} 75%)`, color: PAPER, fontFamily: FONTS.Inter, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, background: RED, padding: "18px 0", textAlign: "center", fontFamily: DISPLAY, fontSize: 58, letterSpacing: 4, transform: "rotate(-3deg) scale(1.08)" }}>🚨 BREAKING · 1 JAN 2027 SE</div>
    <Img src={staticFile("emoji/mobile-phone.png")} style={{ position: "absolute", left: 300, top: 400, width: 480, transform: "rotate(-10deg)", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
    <Img src={staticFile("emoji/money-wings.png")} style={{ position: "absolute", left: 640, top: 420, width: 230, transform: "rotate(14deg)" }} />
    <div style={{ position: "absolute", left: 170, top: 520, background: RED, color: PAPER, fontFamily: DISPLAY, fontSize: 64, padding: "6px 22px", border: `5px solid ${PAPER}`, borderRadius: 14, transform: "rotate(-10deg)" }}>FRAUD!</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 920, textAlign: "center" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 70, textTransform: "uppercase" }}>Online fraud hua?</div>
      <div style={{ display: "inline-block", marginTop: 14, background: LIME, color: INK, fontFamily: DISPLAY, fontSize: 190, lineHeight: 1, padding: "14px 34px 4px", borderRadius: 20, boxShadow: `12px 12px 0 ${RED}` }}>₹25,000</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 92, color: LIME, marginTop: 10 }}>TAK WAPAS</div>
      <div style={{ marginTop: 16, fontFamily: FONTS.Inter, fontWeight: 800, fontSize: 40 }}>Shart: <span style={{ color: LIME }}>5 din</span> mein bank + <span style={{ color: LIME }}>1930</span> pe report</div>
    </div>
    <div style={{ position: "absolute", left: 60, right: 60, bottom: 290, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: "#8C877C" }}>
      RBI ka naya rule · ₹50,000 tak ke nuksaan pe 85% ya ₹25,000 (jo kam) · source: Outlook Money, IBTimes
      <div style={{ marginTop: 8, fontSize: 28, color: PAPER, fontWeight: 800 }}>@the.paisa.plot</div>
    </div>
  </AbsoluteFill>
);
