// Paisa Plot daily market-close story (English, one card). Fill DATA from the Moneycontrol closing report.
// 24 Dec 2026 source: Moneycontrol live blog "Market Close | Sensex plunges 786 pts, Nifty slips below 25,300" (15:30 IST),
// rupee 15:32, Vinod Nair (Geojit) 15:42, Siddhartha Khemka (Motilal Oswal) 15:47; holiday: "NSE, BSE to remain closed on December 25".
import React from "react";
import { AbsoluteFill } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", PAPER = "#F2EEE4", RED = "#FF4D4D", GREEN = "#3DDC84", MUTED = "#8C877C";
const UI = FONTS.Inter;

export type MarketData = {
  date: string; headline: [string, string]; down: boolean;
  intraday: number[]; prevClose: number; sectors: [string, number][];
  idx: { name: string; close: string; chg: string; pct: string }[];
  gainers: string[]; losers: string[]; points: React.ReactNode[];
  saidBy: { name: string; role: string; quote: string };
};

export const MARKET_24DEC: MarketData = {
  date: "24 DEC 2026",
  // Nifty 50 5-min closes 24 Dec (Yahoo ^NSEI); prev close 25,526.0. Sector % = daily close vs 23 Dec close (Yahoo); midcap from Moneycontrol.
  intraday: [25436.9, 25431.3, 25462.6, 25443.4, 25438.7, 25414.2, 25389.4, 25399.6, 25386.5, 25378.3, 25369.2, 25366.2, 25324.9, 25334.9, 25333.8, 25332.6, 25334.0, 25327.9, 25326.1, 25301.2, 25290.4, 25312.5, 25337.8, 25350.7, 25338.9, 25350.3, 25343.1, 25347.1, 25335.5, 25329.6, 25336.6, 25317.9, 25311.3, 25329.7, 25342.2, 25327.1, 25316.4, 25314.2, 25318.4, 25317.2, 25302.6, 25316.0, 25312.7, 25304.2, 25315.3, 25303.4, 25320.4, 25307.8, 25319.6, 25345.1, 25303.2, 25282.8, 25267.9, 25276.2, 25287.5, 25281.2, 25265.8, 25274.6, 25281.6, 25280.1, 25287.4, 25279.6, 25274.8, 25280.5, 25284.3, 25285.3, 25287.3, 25285.6, 25274.7, 25271.2, 25259.3, 25271.9, 25269.2, 25267.7, 25263.7, 25280.4],
  prevClose: 25526.0,
  sectors: [["IT", -2.38], ["FMCG", -2.09], ["Realty", -1.94], ["Auto", -1.63], ["Infra", -1.11], ["Midcap", -0.9], ["Pharma", -0.55], ["Metal", -0.2], ["Bank", -0.02]],
  headline: ["Sensex sinks", "786 points"], down: true,
  idx: [
    { name: "SENSEX", close: "82,179", chg: "-786", pct: "-0.95%" },
    { name: "NIFTY 50", close: "25,280", chg: "-246", pct: "-0.96%" },
  ],
  gainers: ["Adani Enterprises", "Grasim", "Bajaj Auto", "Trent"],
  losers: ["Tech Mahindra", "HUL", "Bharat Electronics", "Bharti Airtel"],
  points: [
    <>Why: US inflation came in hotter than expected, raising fears of <b style={{ color: LIME }}>more US rate hikes</b>.</>,
    <>Rupee closed weaker at <b style={{ color: LIME }}>92.93</b> per dollar.</>,
    <>Markets are <b style={{ color: LIME }}>closed tomorrow</b> (25 Dec) for Christmas.</>,
  ],
  saidBy: { name: "Vinod Nair", role: "Head of Research, Geojit Investments", quote: "The weakness appears driven more by external pressures than domestic fundamentals." },
};

const Intraday: React.FC<{ d: MarketData; col: string }> = ({ d, col }) => {
  const W = 940, H = 250, v = d.intraday, lo = Math.min(...v, d.prevClose) - 15, hi = Math.max(...v, d.prevClose) + 15;
  const X = (i: number) => 6 + (i / (v.length - 1)) * (W - 24), Y = (y: number) => H - ((y - lo) / (hi - lo)) * H;
  const path = v.map((y, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(y).toFixed(1)}`).join(" ");
  return (
    <div style={{ background: "#1B1B1B", border: "3px solid #2E2E2E", borderRadius: 18, padding: "14px 0 10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 20px", fontFamily: MONO, fontWeight: 800, fontSize: 22, color: MUTED, letterSpacing: 2 }}>
        <span>NIFTY 50 TODAY</span><span>LOW {Math.round(Math.min(...d.intraday)).toLocaleString("en-IN")}</span>
      </div>
      <svg width={W} height={H + 10} viewBox={`0 -5 ${W} ${H + 10}`} style={{ display: "block", margin: "8px auto 0" }}>
        <defs><linearGradient id="fillg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={col} stopOpacity="0.35" /><stop offset="1" stopColor={col} stopOpacity="0" /></linearGradient></defs>
        <line x1={0} x2={W} y1={Y(d.prevClose)} y2={Y(d.prevClose)} stroke="#777" strokeWidth={2} strokeDasharray="8 8" />
        <text x={W - 10} textAnchor="end" y={Y(d.prevClose) + 28} fill="#AAA" fontFamily={MONO} fontSize={22} fontWeight={700}>Yesterday {d.prevClose.toLocaleString("en-IN")}</text>
        <path d={`${path} L${W},${H + 5} L0,${H + 5} Z`} fill="url(#fillg)" />
        <path d={path} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={X(v.length - 1)} cy={Y(v[v.length - 1])} r={9} fill={col} />
        
      </svg>
    </div>
  );
};

const Sectors: React.FC<{ d: MarketData }> = ({ d }) => {
  const max = Math.max(...d.sectors.map(([, x]) => Math.abs(x)));
  return (
    <div style={{ background: "#1B1B1B", border: "3px solid #2E2E2E", borderRadius: 18, padding: "14px 20px" }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 22, color: MUTED, letterSpacing: 2, marginBottom: 4 }}>SECTORS TODAY</div>
      {d.sectors.map(([n, x]) => {
        const c = x < 0 ? RED : GREEN;
        return (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 7 }}>
            <div style={{ width: 130, fontWeight: 800, fontSize: 28 }}>{n}</div>
            <div style={{ flex: 1, height: 26 }}><div style={{ width: `${Math.max(1.5, (Math.abs(x) / max) * 100)}%`, height: "100%", background: c, borderRadius: 6 }} /></div>
            <div style={{ width: 110, textAlign: "right", fontFamily: MONO, fontWeight: 800, fontSize: 26, color: c }}>{x > 0 ? "+" : ""}{x.toFixed(2)}%</div>
          </div>
        );
      })}
    </div>
  );
};

const Movers: React.FC<{ title: string; c: string; items: string[] }> = ({ title, c, items }) => (
  <div style={{ marginTop: 10, fontSize: 27, lineHeight: 1.3 }}>
    <span style={{ fontFamily: MONO, fontWeight: 800, color: c }}>{title} </span><span style={{ fontWeight: 700 }}>{items.join(", ")}</span>
  </div>
);

export const StoryMarketWrap: React.FC<{ d?: MarketData }> = ({ d = MARKET_24DEC }) => {
  const col = d.down ? RED : GREEN;
  return (
    <AbsoluteFill style={{ background: INK, color: PAPER, fontFamily: UI }}>
      <div style={{ position: "absolute", left: 70, right: 70, top: 225 }}>
        <div style={{ display: "inline-block", background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 26, padding: "6px 16px", borderRadius: 8, letterSpacing: 2 }}>MARKET CLOSE · {d.date}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 80, lineHeight: 1.02, marginTop: 12, textTransform: "uppercase" }}>{d.headline[0]} <span style={{ color: col }}>{d.headline[1]} {d.down ? "▼" : "▲"}</span></div>
        <div style={{ display: "flex", gap: 18, marginTop: 14 }}>
          {d.idx.map((x) => (
            <div key={x.name} style={{ flex: 1, background: "#1B1B1B", border: `3px solid ${col}`, borderRadius: 16, padding: "10px 18px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div><div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 20, color: MUTED, letterSpacing: 2 }}>{x.name}</div><div style={{ fontFamily: DISPLAY, fontSize: 54, lineHeight: 1.05 }}>{x.close}</div></div>
              <div style={{ fontWeight: 800, fontSize: 26, color: col, textAlign: "right" }}>{x.chg}<br />{x.pct}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16 }}><Intraday d={d} col={col} /></div>
        <div style={{ marginTop: 16 }}><Sectors d={d} /></div>
        <Movers title="▲ GAINERS" c={GREEN} items={d.gainers} />
        <Movers title="▼ LOSERS" c={RED} items={d.losers} />
        {d.points.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: 14, marginTop: 8 }}>
            <div style={{ width: 11, height: 11, borderRadius: 6, background: LIME, marginTop: 14, flexShrink: 0 }} />
            <div style={{ fontWeight: 600, fontSize: 27, lineHeight: 1.28 }}>{p}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 120, borderTop: "2px solid #333", paddingTop: 14 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 20, color: MUTED, letterSpacing: 2 }}>SAID BY</div>
        <div style={{ fontStyle: "italic", fontWeight: 600, fontSize: 26, lineHeight: 1.3, marginTop: 4 }}>"{d.saidBy.quote}"</div>
        <div style={{ fontWeight: 800, fontSize: 26, marginTop: 6 }}>{d.saidBy.name} <span style={{ fontWeight: 600, color: "#CFCAC0" }}>· {d.saidBy.role}</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: MUTED }}>
          <span>source: Moneycontrol, NSE data</span><span style={{ color: PAPER, fontWeight: 800, fontSize: 24 }}>@the.paisa.plot</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
