// Paisa Plot daily market-close story (English, one card). Fill DATA from the Moneycontrol closing report.
// 24 Dec 2026 source: Moneycontrol live blog "Market Close | Sensex plunges 786 pts, Nifty slips below 25,300" (15:30 IST),
// rupee 15:32, Vinod Nair (Geojit) 15:42, Siddhartha Khemka (Motilal Oswal) 15:47; holiday: "NSE, BSE to remain closed on December 25".
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", PAPER = "#F2EEE4", RED = "#FF4D4D", GREEN = "#3DDC84", MUTED = "#8C877C";
const UI = FONTS.Inter;

export type MarketData = {
  date: string; photo: string; photoCredit: string; headline: [string, string]; down: boolean;
  idx: { name: string; close: string; chg: string; pct: string }[];
  gainers: string[]; losers: string[]; points: React.ReactNode[];
  saidBy: { name: string; role: string; quote: string };
};

export const MARKET_24DEC: MarketData = {
  date: "24 DEC 2026", photo: "news/market-trader.jpg", photoCredit: "photo: Moneycontrol",
  headline: ["Sensex sinks", "786 points"], down: true,
  idx: [
    { name: "SENSEX", close: "82,179", chg: "-786", pct: "-0.95%" },
    { name: "NIFTY 50", close: "25,280", chg: "-246", pct: "-0.96%" },
  ],
  gainers: ["Adani Enterprises", "Grasim", "Bajaj Auto", "Trent"],
  losers: ["Tech Mahindra", "HUL", "Bharat Electronics", "Bharti Airtel"],
  points: [
    <>Every sector fell. <b style={{ color: LIME }}>IT, FMCG and Realty</b> lost about 2% each.</>,
    <>Why: US inflation came in hotter than expected, raising fears of <b style={{ color: LIME }}>more US rate hikes</b>.</>,
    <>Rupee closed weaker at <b style={{ color: LIME }}>92.93</b> per dollar.</>,
    <>Markets are <b style={{ color: LIME }}>closed tomorrow</b> (25 Dec) for Christmas.</>,
  ],
  saidBy: { name: "Vinod Nair", role: "Head of Research, Geojit Investments", quote: "The weakness appears driven more by external pressures than domestic fundamentals." },
};

const List: React.FC<{ title: string; c: string; items: string[] }> = ({ title, c, items }) => (
  <div style={{ flex: 1, background: "#1B1B1B", border: "3px solid #2E2E2E", borderRadius: 18, padding: "16px 20px" }}>
    <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: c, letterSpacing: 2 }}>{title}</div>
    {items.map((s) => <div key={s} style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, marginTop: 8 }}>{s}</div>)}
  </div>
);

export const StoryMarketWrap: React.FC<{ d?: MarketData }> = ({ d = MARKET_24DEC }) => {
  const col = d.down ? RED : GREEN;
  return (
    <AbsoluteFill style={{ background: INK, color: PAPER, fontFamily: UI }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 540, overflow: "hidden" }}>
        <Img src={staticFile(d.photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 30%" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(17,17,17,0.1) 0%, rgba(17,17,17,0) 45%, ${INK} 100%)` }} />
        <div style={{ position: "absolute", right: 24, top: 236, fontFamily: MONO, fontSize: 20, color: "rgba(255,255,255,0.8)", background: "rgba(0,0,0,0.45)", padding: "4px 10px", borderRadius: 6 }}>{d.photoCredit}</div>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 440 }}>
        <div style={{ display: "inline-block", background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "6px 16px", borderRadius: 8, letterSpacing: 2 }}>MARKET CLOSE · {d.date}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 86, lineHeight: 1.02, marginTop: 12, textTransform: "uppercase" }}>{d.headline[0]}<br /><span style={{ color: col }}>{d.headline[1]} {d.down ? "▼" : "▲"}</span></div>
        <div style={{ display: "flex", gap: 20, marginTop: 18 }}>
          {d.idx.map((x) => (
            <div key={x.name} style={{ flex: 1, background: "#1B1B1B", border: `3px solid ${col}`, borderRadius: 18, padding: "14px 20px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: MUTED, letterSpacing: 2 }}>{x.name}</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 66, lineHeight: 1.05, marginTop: 4 }}>{x.close}</div>
              <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: col }}>{x.chg} ({x.pct})</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
          <List title="▲ TOP GAINERS" c={GREEN} items={d.gainers} />
          <List title="▼ TOP LOSERS" c={RED} items={d.losers} />
        </div>
        {d.points.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: 16, marginTop: 10 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: LIME, marginTop: 16, flexShrink: 0 }} />
            <div style={{ fontWeight: 600, fontSize: 31, lineHeight: 1.28 }}>{p}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 150, borderTop: "2px solid #333", paddingTop: 18 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 22, color: MUTED, letterSpacing: 2 }}>SAID BY</div>
        <div style={{ fontStyle: "italic", fontWeight: 600, fontSize: 29, lineHeight: 1.3, marginTop: 6 }}>"{d.saidBy.quote}"</div>
        <div style={{ fontWeight: 800, fontSize: 29, marginTop: 8 }}>{d.saidBy.name} <span style={{ fontWeight: 600, color: "#CFCAC0" }}>· {d.saidBy.role}</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED }}>
          <span>source: Moneycontrol</span><span style={{ color: PAPER, fontWeight: 800, fontSize: 26 }}>@the.paisa.plot</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
