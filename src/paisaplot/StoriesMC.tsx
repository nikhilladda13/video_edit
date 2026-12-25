// Paisa Plot stories from the day's Moneycontrol news (25 Dec 2026), one per field. Photos from each article.
// 1 Policy: "Too many traffic challans could cost you your driving licence" (25 Dec 2026, citing TOI/HT).
// 2 Fuel: "Nayara Energy cuts petrol price by Rs 5, diesel by Rs 3" (23 Dec 2026, citing PTI).
// 3 Personal finance: "Banks offering up to 8.25% on FDs: Check latest rates in December" (24 Dec 2026).
// 4 Markets: "'Dad addicted to F&O trading'..." (24 Dec 2026, a Reddit post).
// 5 Real estate: "Delhi, Mumbai among world's top 5 cities for luxury home price growth" (25 Dec 2026, Knight Frank).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", PAPER = "#F2EEE4", MUTED = "#8C877C";
const UI = FONTS.Inter;
const b = (s: string) => <b style={{ color: LIME, fontWeight: 900 }}>{s}</b>;

type S = { img: string; pos?: string; tag: string; h1: string; h2: string; pts: React.ReactNode[]; by: string; by2: string; src: string };
const DATA: S[] = [
  { img: "news/mc25/1.jpg", tag: "TRAFFIC · 25 DEC 2026", h1: "Too many challans?", h2: "Lose your licence",
    pts: [<>Cabinet cleared changes to the {b("Motor Vehicles Act")} on 24 Dec.</>,
      <>Every violation adds {b("penalty points")}. Around {b("24 points")} can suspend your licence.</>,
      <>Licence revoked? {b("No new one for 3 years.")}</>,
      <>Drivers {b("75+")} may need a fresh test at renewal. The bill is likely in Parliament next week.</>],
    by: "Union Cabinet (proposal)", by2: "Reported by The Times of India, Hindustan Times", src: "source: Moneycontrol, 25 Dec 2026" },
  { img: "news/mc25/2.jpg", pos: "50% 30%", tag: "FUEL · 23 DEC 2026", h1: "Petrol ₹5 cheaper", h2: "at Nayara pumps",
    pts: [<>Nayara Energy cut petrol by {b("₹5/litre")} and diesel by {b("₹3/litre")}.</>,
      <>Applies at its nearly {b("7,200 pumps")}. It rolls back the October hike.</>,
      <>{b("IOC, BPCL, HPCL")} (about 90% of the market) have not cut yet.</>,
      <>Reason: global crude prices have eased.</>],
    by: "Nayara Energy", by2: "India's largest private fuel retailer (via PTI)", src: "source: Moneycontrol, 23 Dec 2026" },
  { img: "news/mc25/3.jpg", tag: "FD RATES · DEC 2026", h1: "FD at 8.25%", h2: "Who pays the most",
    pts: [<>{b("Suryoday & Equitas SFB:")} up to 8.25%. Ujjivan SFB: 8.2%.</>,
      <>Private bank top: {b("SBM Bank India, 7.75%")}.</>,
      <>Govt bank top: {b("Punjab & Sind Bank, 7.1%")}.</>,
      <>Tip: keep up to {b("₹5 lakh")} per bank, that is the insurance cover.</>],
    by: "Bank FD rates as of 23 Dec 2026", by2: "Compiled by Moneycontrol", src: "source: Moneycontrol, 24 Dec 2026" },
  { img: "news/mc25/4.jpg", tag: "F&O · 24 DEC 2026", h1: "Dad lost ₹3 lakh", h2: "in F&O. Still trading.",
    pts: [<>Lost {b("₹2 lakh")} in the first 3 months of F&O trading.</>,
      <>Promised {b("one last try")} with ₹40,000. Lost ₹60,000 more.</>,
      <>Earlier he lost {b("₹70,000")} on Dream11.</>,
      <>Son: {b("“He doesn't even need the money. It's just addiction.”")}</>],
    by: "A son's post on Reddit", by2: "Asking for help to stop his father", src: "source: Moneycontrol, 24 Dec 2026" },
  { img: "news/mc25/5.jpg", pos: "50% 40%", tag: "REAL ESTATE · 25 DEC 2026", h1: "Delhi 4th, Mumbai 5th", h2: "in the world",
    pts: [<>Luxury home prices: {b("Delhi +8.2%")}, {b("Mumbai +7.7%")} in a year.</>,
      <>Out of {b("47 cities")}. Bengaluru is 14th (+3.5%).</>,
      <>No. 1 is {b("Manila, +16.4%")}. Tokyo fell to 43rd (-4.6%).</>,
      <>Worldwide, luxury prices rose only {b("1.7%")}.</>],
    by: "Knight Frank", by2: "Prime Global Cities Index, Jul–Sep 2026", src: "source: Moneycontrol, 25 Dec 2026" },
];

const Story: React.FC<{ s: S }> = ({ s }) => (
  <AbsoluteFill style={{ background: INK, color: PAPER, fontFamily: UI }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 700, overflow: "hidden" }}>
      <Img src={staticFile(s.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: s.pos ?? "50% 50%" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(17,17,17,0.1) 0%, rgba(17,17,17,0) 45%, ${INK} 100%)` }} />
      <div style={{ position: "absolute", right: 24, top: 236, fontFamily: MONO, fontSize: 20, color: "rgba(255,255,255,0.8)", background: "rgba(0,0,0,0.5)", padding: "4px 10px", borderRadius: 6 }}>photo: Moneycontrol</div>
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, top: 610 }}>
      <div style={{ display: "inline-block", background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "6px 16px", borderRadius: 8, letterSpacing: 2 }}>{s.tag}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 92, lineHeight: 1.04, marginTop: 14, textTransform: "uppercase" }}>{s.h1}<br /><span style={{ color: LIME }}>{s.h2}</span></div>
      {s.pts.map((p, i) => (
        <div key={i} style={{ display: "flex", gap: 18, marginTop: 16 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: LIME, marginTop: 18, flexShrink: 0 }} />
          <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 37, lineHeight: 1.3 }}>{p}</div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, bottom: 215, borderTop: "2px solid #333", paddingTop: 22 }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: MUTED, letterSpacing: 2 }}>SAID BY</div>
      <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 34, marginTop: 6 }}>{s.by}</div>
      <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, color: "#CFCAC0", marginTop: 4 }}>{s.by2}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED }}>
        <span>{s.src}</span><span style={{ color: PAPER, fontWeight: 800, fontSize: 26 }}>@the.paisa.plot</span>
      </div>
    </div>
  </AbsoluteFill>
);
export const StoryMC: React.FC<{ i: number }> = ({ i }) => <Story s={DATA[i]} />;
export const MC_COUNT = DATA.length;
