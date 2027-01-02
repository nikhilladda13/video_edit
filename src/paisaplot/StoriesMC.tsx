// Paisa Plot stories from the day's Moneycontrol news (25 Dec 2026), one per field. Photos from each article.
// 1 Policy: "Too many traffic challans could cost you your driving licence" (25 Dec 2026, citing TOI/HT).
// 2 Fuel: "Nayara Energy cuts petrol price by Rs 5, diesel by Rs 3" (23 Dec 2026, citing PTI).
// 3 Personal finance: "Banks offering up to 8.25% on FDs: Check latest rates in December" (24 Dec 2026).
// 4 Markets: "'Dad addicted to F&O trading'..." (24 Dec 2026, a Reddit post).
// 5 Real estate: "Delhi, Mumbai among world's top 5 cities for luxury home price growth" (25 Dec 2026, Knight Frank).
// 6 Markets: "Technical View: Break below weekly low may put Nifty's 25,000 at risk" (24 Dec 2026).
// 7 Business: "Air India to more than double Mumbai overseas flights" (24 Dec 2026, Reuters).
// 8 Startup: "Shoffr shuts down operations amid cash crunch" (24 Dec 2026).
// 9 Mutual funds: "5 top-performing mid-cap mutual funds" (24 Dec 2026, ACE MF data).
// 10 World: "Bitcoin approaches $50,000 as 'quantum problem' concern eases" (25 Dec 2026, Bloomberg).
// 11 IPO: "Quest Global files IPO papers to raise Rs 10,766 crore" (24 Dec 2026).
// 12 Economy: "Lok Sabha passes 3 GST amendment bills" (24 Dec 2026).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", PAPER = "#F2EEE4", MUTED = "#8C877C";
const UI = FONTS.Inter;
export const PPLogo: React.FC<{ top?: number }> = ({ top = 236 }) => (
  <Img src={staticFile("brand/pp/profile.png")} style={{ position: "absolute", right: 70, top, width: 124, height: 124, borderRadius: 124, border: "4px solid #F4EFE6", zIndex: 5 }} />
);
export const b = (s: string) => <b style={{ color: LIME, fontWeight: 900 }}>{s}</b>;

export type S = { field: string; img: string; pos?: string; tag: string; h1: string; h2: string; pts: React.ReactNode[]; by: string; by2: string; src: string };
const DATA: S[] = [
  { field: "INDIA", img: "news/mc25/1.jpg", tag: "TRAFFIC · 25 DEC 2026", h1: "Too many challans?", h2: "Lose your licence",
    pts: [<>Cabinet cleared changes to the {b("Motor Vehicles Act")} on 24 Dec.</>,
      <>Every violation adds {b("penalty points")}. Around {b("24 points")} can suspend your licence.</>,
      <>Licence revoked? {b("No new one for 3 years.")}</>,
      <>Drivers {b("75+")} may need a fresh test at renewal. The bill is likely in Parliament next week.</>],
    by: "Union Cabinet (proposal)", by2: "Reported by The Times of India, Hindustan Times", src: "source: Moneycontrol, 25 Dec 2026" },
  { field: "COMMODITIES", img: "news/mc25/2.jpg", pos: "50% 30%", tag: "FUEL · 23 DEC 2026", h1: "Petrol ₹5 cheaper", h2: "at Nayara pumps",
    pts: [<>Nayara Energy cut petrol by {b("₹5/litre")} and diesel by {b("₹3/litre")}.</>,
      <>Applies at its nearly {b("7,200 pumps")}. It rolls back the October hike.</>,
      <>{b("IOC, BPCL, HPCL")} (about 90% of the market) have not cut yet.</>,
      <>Reason: global crude prices have eased.</>],
    by: "Nayara Energy", by2: "India's largest private fuel retailer (via PTI)", src: "source: Moneycontrol, 23 Dec 2026" },
  { field: "PERSONAL FINANCE", img: "news/mc25/3.jpg", tag: "FD RATES · DEC 2026", h1: "FD at 8.25%", h2: "Who pays the most",
    pts: [<>{b("Suryoday & Equitas SFB:")} up to 8.25%. Ujjivan SFB: 8.2%.</>,
      <>Private bank top: {b("SBM Bank India, 7.75%")}.</>,
      <>Govt bank top: {b("Punjab & Sind Bank, 7.1%")}.</>,
      <>Tip: keep up to {b("₹5 lakh")} per bank, that is the insurance cover.</>],
    by: "Bank FD rates as of 23 Dec 2026", by2: "Compiled by Moneycontrol", src: "source: Moneycontrol, 24 Dec 2026" },
  { field: "TRENDING", img: "news/mc25/4.jpg", tag: "F&O · 24 DEC 2026", h1: "Dad lost ₹3 lakh", h2: "in F&O. Still trading.",
    pts: [<>Lost {b("₹2 lakh")} in the first 3 months of F&O trading.</>,
      <>Promised {b("one last try")} with ₹40,000. Lost ₹60,000 more.</>,
      <>Earlier he lost {b("₹70,000")} on Dream11.</>,
      <>Son: {b("“He doesn't even need the money. It's just addiction.”")}</>],
    by: "A son's post on Reddit", by2: "Asking for help to stop his father", src: "source: Moneycontrol, 24 Dec 2026" },
  { field: "REAL ESTATE", img: "news/mc25/5.jpg", pos: "50% 40%", tag: "REAL ESTATE · 25 DEC 2026", h1: "Delhi 4th, Mumbai 5th", h2: "in the world",
    pts: [<>Luxury home prices: {b("Delhi +8.2%")}, {b("Mumbai +7.7%")} in a year.</>,
      <>Out of {b("47 cities")}. Bengaluru is 14th (+3.5%).</>,
      <>No. 1 is {b("Manila, +16.4%")}. Tokyo fell to 43rd (-4.6%).</>,
      <>Worldwide, luxury prices rose only {b("1.7%")}.</>],
    by: "Knight Frank", by2: "Prime Global Cities Index, Jul–Sep 2026", src: "source: Moneycontrol, 25 Dec 2026" },
  { field: "MARKETS", img: "news/mc25/nifty.jpg", tag: "NIFTY · 24 DEC 2026", h1: "Nifty down 246 pts", h2: "25,000 next?",
    pts: [<>Nifty closed at {b("25,280")}, down {b("246 points (0.96%)")}.</>,
      <>Down {b("1.74%")} for the week, below its 4-week range.</>,
      <>Experts: a break below 25,200 can open the way to {b("25,000")}.</>,
      <>Resistance up top: {b("25,500–25,600")}.</>],
    by: "Nagaraj Shetti, HDFC Securities", by2: "Senior Technical Research Analyst", src: "source: Moneycontrol, 24 Dec 2026" },
  { field: "BUSINESS", img: "news/mc25/airindia.jpg", tag: "AVIATION · 24 DEC 2026", h1: "Air India doubles", h2: "Mumbai foreign flights",
    pts: [<>Long-haul flights from Mumbai: {b("7 → 16")}.</>,
      <>Short-haul foreign flights: {b("14 → 27")}.</>,
      <>Why Mumbai? Flights to Europe and US can {b("skip Pakistan airspace")} more easily.</>,
      <>{b("12 new widebody planes")} coming in 2027.</>],
    by: "N. Chandrasekaran, Tata Sons Chairman", by2: "With Maharashtra CM Devendra Fadnavis", src: "source: Moneycontrol, 24 Dec 2026" },
  { field: "STARTUP & TECH", img: "news/mc25/shoffr.jpg", pos: "50% 35%", tag: "STARTUP · 24 DEC 2026", h1: "Cab startup Shoffr", h2: "shuts down",
    pts: [<>Premium electric cab app closed {b("Delhi on 1 Dec")}, {b("Bengaluru on 6 Dec")}.</>,
      <>Leased {b("70 cars")} with Telangana number plates. Karnataka then put road tax on EVs.</>,
      <>Tried Hyderabad with deep discounts. {b("Little demand.")}</>,
      <>Last valued at about {b("₹100 crore")} (March 2024).</>],
    by: "Vikas Bardia, Shoffr co-founder", by2: "In a post on X", src: "source: Moneycontrol, 24 Dec 2026" },
  { field: "MUTUAL FUNDS", img: "news/mc25/midcap.jpg", tag: "MID-CAP FUNDS · 24 DEC 2026", h1: "Only 4 of 19", h2: "mid-cap funds won",
    pts: [<>Only {b("4 of 19")} mid-cap funds beat their benchmark over 5 years.</>,
      <>Top return: {b("Quant Mid Cap, 23.96%")} a year vs benchmark 21.09%.</>,
      <>Next: Motilal Oswal Midcap 23.02%, Nippon India Growth Mid Cap 21.93%.</>,
      <>Most consistent: {b("Nippon India")}, ahead in 54 of 60 periods.</>],
    by: "Moneycontrol analysis", by2: "10 years of ACE MF rolling-return data", src: "source: Moneycontrol, 24 Dec 2026" },
  { field: "WORLD", img: "news/mc25/bitcoin.jpg", tag: "CRYPTO · 25 DEC 2026", h1: "Bitcoin jumps", h2: "near $50,000",
    pts: [<>Bitcoin rose up to {b("6.3%")}, trading above {b("$49,400")}.</>,
      <>Still {b("down 40%+")} this year.</>,
      <>Over {b("$300 million")} of leveraged bets wiped out in 24 hours.</>,
      <>In early December it fell below {b("$41,000")} on quantum-computing fears.</>],
    by: "Bloomberg", by2: "Global markets report", src: "source: Moneycontrol, 25 Dec 2026" },
  { field: "IPO", img: "news/mc25/ipo.jpg", tag: "IPO · 24 DEC 2026", h1: "₹10,766 crore IPO", h2: "Quest Global files",
    pts: [<>Bengaluru engineering firm {b("Quest Global")} filed IPO papers.</>,
      <>Fresh issue {b("₹4,800 Cr")} + offer for sale {b("₹5,966 Cr")}.</>,
      <>About {b("₹2,941 Cr")} will repay debt.</>,
      <>Rivals: L&T Technology, Tata Elxsi, KPIT, Tata Technologies.</>],
    by: "Quest Global (draft IPO papers)", by2: "Backed by True North and Carlyle", src: "source: Moneycontrol, 24 Dec 2026" },
  { field: "ECONOMY", img: "news/mc25/gst.jpg", tag: "GST · 24 DEC 2026", h1: "GST relief", h2: "No arrest by officers",
    pts: [<>Lok Sabha passed {b("3 GST bills")}.</>,
      <>GST officers {b("lose the power to arrest")}.</>,
      <>Criminal case only above {b("₹5 crore")} (was ₹1 crore). Penalty {b("₹25,000 → ₹10,000")}.</>,
      <>Up to {b("90% of refunds")} can be released before full checks.</>],
    by: "Lok Sabha", by2: "CGST, IGST and UTGST amendment bills", src: "source: Moneycontrol, 24 Dec 2026" },
];

export const Story: React.FC<{ s: S; n?: number }> = ({ s, n }) => (
  <AbsoluteFill style={{ background: INK, color: PAPER, fontFamily: UI }}>
    <PPLogo />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 700, overflow: "hidden" }}>
      <Img src={staticFile(s.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: s.pos ?? "50% 50%" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(17,17,17,0.8) 0%, rgba(17,17,17,0.55) 22%, rgba(17,17,17,0) 50%, ${INK} 100%)` }} />
      <div style={{ position: "absolute", left: 60, top: 236, display: "flex", gap: 10, alignItems: "center" }}>
        <div style={{ background: INK, color: LIME, fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "8px 18px", borderRadius: 12, border: `3px solid ${LIME}` }}>{s.field}</div>
        {n ? <div style={{ background: "rgba(0,0,0,0.6)", color: PAPER, fontFamily: MONO, fontWeight: 800, fontSize: 26, padding: "8px 14px", borderRadius: 12 }}>{n}/12</div> : null}
      </div>
      <div style={{ position: "absolute", right: 24, top: 650, fontFamily: MONO, fontSize: 20, color: "rgba(255,255,255,0.8)", background: "rgba(0,0,0,0.5)", padding: "4px 10px", borderRadius: 6 }}>photo: Moneycontrol</div>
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
const ORDER = ["MARKETS", "BUSINESS", "PERSONAL FINANCE", "STARTUP & TECH", "MUTUAL FUNDS", "COMMODITIES", "INDIA", "WORLD", "IPO", "ECONOMY", "REAL ESTATE", "TRENDING"];
const SET = ORDER.map((f) => DATA.find((d) => d.field === f)!);
export const MC_COUNT = SET.length;
export const StoryMC: React.FC<{ i: number }> = ({ i }) => <Story s={SET[i]} n={i + 1} />;

/** Cover: today's fields, like the app's tabs. */
export const StoryMCCover: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 800px 900px at 50% 35%, #262626, ${INK} 70%)`, color: PAPER, fontFamily: UI }}>
    <div style={{ position: "absolute", left: 70, right: 70, top: 300 }}>
      <div style={{ display: "inline-block", background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "8px 18px", borderRadius: 10, letterSpacing: 2 }}>25 DEC 2026</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 140, lineHeight: 0.98, marginTop: 24, textTransform: "uppercase" }}>Aaj ki<br /><span style={{ color: LIME }}>paisa news</span></div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 42, marginTop: 26, color: "#CFCAC0" }}>12 fields. 1 khabar each. Tap karte jao →</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 50 }}>
        {ORDER.map((f, k) => (
          <div key={f} style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "12px 20px", borderRadius: 14, border: `3px solid ${k % 3 === 0 ? LIME : "#444"}`, color: k % 3 === 0 ? LIME : PAPER }}>{f}</div>
        ))}
      </div>
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, bottom: 260, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: MUTED }}>
      <span>source: Moneycontrol</span><span style={{ color: PAPER, fontWeight: 800, fontSize: 28 }}>@the.paisa.plot</span>
    </div>
  </AbsoluteFill>
);

/** Last slide: ask what they want; space left for an Instagram poll or question sticker. */
export const StoryMCAsk: React.FC = () => (
  <AbsoluteFill style={{ background: LIME, color: INK, fontFamily: UI }}>
    <div style={{ position: "absolute", left: 70, right: 70, top: 300 }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 118, lineHeight: 1.0, textTransform: "uppercase" }}>Kaunsi news<br />roz chahiye?</div>
      <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 46, marginTop: 26, lineHeight: 1.3 }}>DM karo field ka naam. Jo sabse zyada aayega, wahi roz milega.</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 40 }}>
        {["MARKETS", "MUTUAL FUNDS", "IPO", "PERSONAL FINANCE", "STARTUP & TECH", "REAL ESTATE"].map((f) => (
          <div key={f} style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "12px 20px", borderRadius: 14, background: INK, color: LIME }}>{f}</div>
        ))}
      </div>
    </div>
    <div style={{ position: "absolute", left: 140, right: 140, top: 1080, height: 300, borderRadius: 30, border: `5px dashed ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, opacity: 0.35 }}>poll / question sticker</div>
    <div style={{ position: "absolute", left: 70, right: 70, bottom: 260, textAlign: "center", fontFamily: DISPLAY, fontSize: 56, textTransform: "uppercase" }}>Follow @the.paisa.plot for daily news</div>
  </AbsoluteFill>
);


// ---- Daily set (user, 25 Dec 2026): 2-4 stories max. 1 markets, 1 big decision, 1 trending, 1 headlines roundup.
const MARKETS: S = { field: "STOCK MARKET", img: "news/mc25/nifty.jpg", tag: "MARKETS · 24 DEC 2026", h1: "Nifty down 246 pts", h2: "25,000 next?",
  pts: [<>Nifty closed at {b("25,280")}, down {b("0.96%")}. Down {b("1.74%")} this week.</>,
    <>Experts: below 25,200, the next stop can be {b("25,000")}.</>,
    <>IPO: {b("Quest Global")} filed for a {b("₹10,766 Cr")} IPO.</>,
    <>Mutual funds: only {b("4 of 19")} mid-cap funds beat their benchmark in 5 years.</>,
    <>Crypto: {b("Bitcoin")} jumped 6.3%, near {b("$50,000")}.</>],
  by: "Nagaraj Shetti, HDFC Securities (Nifty view)", by2: "IPO, MF and Bitcoin: Moneycontrol reports", src: "source: Moneycontrol, 24–25 Dec 2026" };
const pick = (f: string) => ({ ...DATA.find((d) => d.field === f)! });
const BIG: S = { ...pick("INDIA"), field: "BIG DECISION" };
const TREND: S = { ...pick("TRENDING"), field: "TRENDING" };
export const StoryDayMarkets: React.FC = () => <Story s={MARKETS} />;
export const StoryDayBig: React.FC = () => <Story s={BIG} />;
export const StoryDayTrend: React.FC = () => <Story s={TREND} />;

const HEAD: [string, React.ReactNode][] = [
  ["MARKET", <>{b("Closed today")} for Christmas. Nifty ended at {b("25,280")} on 24 Dec</>],
  ["IPO", <>Quest Global files for a {b("₹10,766 Cr")} IPO</>],
  ["PETROL", <>Nayara cuts petrol by {b("₹5")}, diesel by {b("₹3")} a litre</>],
  ["GST", <>Lok Sabha passes 3 GST bills: {b("no arrests")} by GST officers</>],
  ["STARTUP", <>Electric cab app {b("Shoffr shuts down")} in Delhi, Bengaluru</>],
  ["PROPERTY", <>Luxury home prices: {b("Delhi 4th, Mumbai 5th")} in the world</>],
];
export const StoryDayHeadlines: React.FC = () => <Headlines date="25 DEC 2026" items={HEAD} src="source: Moneycontrol, 23–25 Dec 2026" />;
export const Headlines: React.FC<{ date: string; items: [string, React.ReactNode][]; src: string }> = ({ date, items, src }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 800px 900px at 50% 30%, #262626, ${INK} 70%)`, color: PAPER, fontFamily: UI }}>
    <PPLogo top={250} />
    <div style={{ position: "absolute", left: 70, right: 70, top: 270 }}>
      <div style={{ display: "inline-block", background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "6px 16px", borderRadius: 8, letterSpacing: 2 }}>{date}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 104, lineHeight: 1.0, marginTop: 16, textTransform: "uppercase" }}>Aaj ki baaki<br /><span style={{ color: LIME }}>khabrein</span></div>
      {items.map(([k, t]) => (
        <div key={k} style={{ marginTop: 26, paddingBottom: 22, borderBottom: "2px solid #2E2E2E" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: LIME, letterSpacing: 2 }}>{k}</div>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 40, lineHeight: 1.25, marginTop: 6 }}>{t}</div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, bottom: 230, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED }}>
      <span>{src}</span><span style={{ color: PAPER, fontWeight: 800, fontSize: 26 }}>@the.paisa.plot</span>
    </div>
  </AbsoluteFill>
);

// ---- Daily set 1 Jan 2027 (Moneycontrol, 31 Dec–1 Jan). Market story = StoryMarketWrap with MARKET_01JAN.
const BIG_0101: S = { field: "BIG DECISION", img: "news/mc0101/traffic.jpg", tag: "MOTOR INSURANCE · 1 JAN 2027", h1: "Traffic challans", h2: "can raise your premium",
  pts: [<>Draft rules link your {b("traffic violations")} to your motor insurance premium.</>,
    <>No violation for a year: {b("1% discount")}. Two clean years: {b("2% off")}.</>,
    <>1 to 5 violations in a year: {b("1% extra")}. More than 5: {b("2% extra")}.</>,
    <>It is a {b("proposal")} for now, not final.</>],
  by: "Ministry of Road Transport & Highways", by2: "Draft rules", src: "source: Moneycontrol, 1 Jan 2027" };
const TREND_0101: S = { field: "TRENDING", img: "news/mc0101/zomato.jpg", tag: "NEW YEAR'S EVE · 1 JAN 2027", h1: "₹635 crore", h2: "in one night",
  pts: [<>Zomato + Blinkit handled {b("11 million+ orders")} on 31 Dec.</>,
    <>Order value: {b("₹635 crore+")}. Their biggest day ever by orders.</>,
    <>Average delivery: {b("11 min")} on Blinkit, {b("30 min")} on Zomato.</>,
    <>{b("6 lakh+")} delivery partners worked that night.</>],
  by: "Akshant Goyal, CFO, Eternal", by2: "In a post on X", src: "source: Moneycontrol, 1 Jan 2027" };
export const StoryBig0101: React.FC = () => <Story s={BIG_0101} />;
export const StoryTrend0101: React.FC = () => <Story s={TREND_0101} />;
const HEAD_0101: [string, React.ReactNode][] = [
  ["SAVINGS", <>PPF stays {b("7.1%")}, SCSS and Sukanya {b("8.2%")} for Jan–Mar</>],
  ["GST", <>December GST collection up {b("24%")} to {b("₹2.16 lakh crore")}</>],
  ["LAW", <>GST officers {b("lose arrest powers")}: President signs the law</>],
  ["FOOD", <>{b("Dunkin' shuts all stores")} in India after 15 years</>],
  ["CARS", <>Maruti: {b("2 lakh+")} bookings pending after a supplier fire</>],
  ["IPO", <>Zepto raises {b("₹444 crore")} before its IPO</>],
];
export const StoryHeadlines0101: React.FC = () => <Headlines date="1 JAN 2027" items={HEAD_0101} src="source: Moneycontrol, 31 Dec 2026 – 1 Jan 2027" />;

// ---- Daily set 2 Jan 2027 (Saturday: market closed, no market story). Moneycontrol, 1–2 Jan.
const BIG_0201: S = { field: "BIG DECISION", img: "news/mc0201/ccs.jpg", tag: "IRAN WAR · 2 JAN 2027", h1: "War in West Asia:", h2: "PM moves on oil",
  pts: [<>US-Israel strikes on Iran. PM Modi chaired a {b("CCS meeting")} on Saturday.</>,
    <>Focus: {b("India's energy supply")}, sea routes and trade.</>,
    <>India imports {b("88.2%")} of its crude oil (FY25).</>,
    <>US crude jumped {b("nearly 8%")} in weekend trading.</>],
  by: "PM Narendra Modi", by2: "Cabinet Committee on Security meeting", src: "source: Moneycontrol, 2 Jan 2027" };
const TREND_0201: S = { field: "TRENDING", img: "news/mc0201/maldives.jpg", tag: "TRAVEL MONEY · 2 JAN 2027", h1: "4 nights Maldives:", h2: "₹4.81 lakh",
  pts: [<>Flights for two: {b("₹74,000")}. Visa: {b("free")} for Indians.</>,
    <>Resort, all-inclusive, 4 nights: {b("about ₹3.5 lakh")}.</>,
    <>Scuba diving for two: {b("about ₹52,000")}.</>,
    <>Tip: buy souvenirs at the {b("airport")}, not the resort.</>],
  by: "Vaani, travel creator (@pestolicious)", by2: "In an Instagram video", src: "source: Moneycontrol, 2 Jan 2027" };
export const StoryBig0201: React.FC = () => <Story s={BIG_0201} />;
export const StoryTrend0201: React.FC = () => <Story s={TREND_0201} />;
const HEAD_0201: [string, React.ReactNode][] = [
  ["MARKETS", <>Closed today (Saturday). Monday: watch {b("oil prices")}</>],
  ["AIRLINES", <>Air India {b("cancels 20+ flights")} to US, Europe over Iran war</>],
  ["UPI", <>Record {b("25.9 billion")} transactions in December, worth {b("₹32.4 lakh crore")}</>],
  ["IPO", <>Conceptia lists on {b("4 Jan")} after {b("1,037x")} subscription</>],
  ["GOLD", <>Set for its {b("worst year since 2013")}</>],
  ["STARTUP", <>Unacademy revenue {b("down 23%")}, loss {b("₹420 crore")} in FY26</>],
];
export const StoryHeadlines0201: React.FC = () => <Headlines date="2 JAN 2027" items={HEAD_0201} src="source: Moneycontrol, 31 Dec 2026 – 2 Jan 2027" />;
