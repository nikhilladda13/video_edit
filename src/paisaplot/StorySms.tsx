// Paisa Plot story (25 Dec 2026): banks can stop SMS alerts for e-payments of ₹500 or less from 1 Jan 2027.
// Sources: The Daily Pioneer (Mint), "New rules from January 1, 2027: Bank SMS Alerts...", 17 Dec 2026;
// The Live Nagpur, "New Banking Rules From January 1, 2027", 24 Dec 2026. Photo: The Daily Pioneer (600px, shown near 1x to stay sharp).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", PAPER = "#F2EEE4", MUTED = "#8C877C";
const UI = FONTS.Inter;

export const StoryUpiSms: React.FC = () => {
  const P: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div style={{ display: "flex", gap: 18, marginTop: 16 }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, background: LIME, marginTop: 18, flexShrink: 0 }} />
      <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 36, lineHeight: 1.3 }}>{children}</div>
    </div>
  );
  const b = (s: string) => <b style={{ color: LIME, fontWeight: 900 }}>{s}</b>;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 800px 700px at 50% 20%, #262626, ${INK} 70%)`, color: PAPER, fontFamily: UI }}>
      <div style={{ position: "absolute", left: 160, top: 250, width: 760, height: 427, borderRadius: 22, overflow: "hidden", border: `5px solid ${LIME}`, boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}>
        <Img src={staticFile("news/banks-sms.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", right: 12, bottom: 12, fontFamily: MONO, fontSize: 18, color: "rgba(255,255,255,0.85)", background: "rgba(0,0,0,0.55)", padding: "3px 10px", borderRadius: 6 }}>photo: The Daily Pioneer</div>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 720 }}>
        <div style={{ display: "inline-block", background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "6px 16px", borderRadius: 8, letterSpacing: 2 }}>NEWS · FROM 1 JAN 2027</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 88, lineHeight: 1.04, marginTop: 14, textTransform: "uppercase" }}>Banks can stop SMS<br /><span style={{ color: LIME }}>for UPI up to ₹500</span></div>
        <P>Banks must send an instant SMS only for electronic payments {b("above ₹500")}.</P>
        <P>For {b("₹500 or less")}, each bank decides, but it {b("cannot charge you")} for alerts.</P>
        <P>{b("HDFC Bank")} stops these SMS from 1 Jan, {b("ICICI Bank")} from 7 Jan. Email alerts continue.</P>
        <P>{b("Canara Bank:")} SMS only for debits above ₹200 and credits above ₹500.</P>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 215, borderTop: "2px solid #333", paddingTop: 22 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: MUTED, letterSpacing: 2 }}>SAID BY</div>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 34, marginTop: 6 }}>Reserve Bank of India (RBI)</div>
        <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, color: "#CFCAC0", marginTop: 4 }}>Bank dates: HDFC Bank, ICICI Bank, Canara Bank</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED }}>
          <span>source: Mint via The Daily Pioneer</span><span style={{ color: PAPER, fontWeight: 800, fontSize: 26 }}>@the.paisa.plot</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
