// Paisa Plot story slides (1080x1920), recent money news, 24 Dec 2026.
// Sources: SBI retail term deposit rates (w.e.f. 15.12.2026), Yahoo Finance daily closes
// (31 Dec 2025 -> 24 Dec 2026), RBI repo 5.50% -> 6% on 4 Dec 2026 (pp EMI reel, 18 Dec).
// Space between y=1250 and y=1560 is left empty for the Instagram sticker named on each slide.
import React from "react";
import { AbsoluteFill } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", PAPER = "#F2EEE4", RED = "#FF4D2E", GREEN = "#1FA45B", MUTED = "#8C877C";
const UI = FONTS.Inter;

const Shell: React.FC<{ dark?: boolean; tag: string; n: number; src: string; children: React.ReactNode }> = ({ dark, tag, n, src, children }) => {
  const fg = dark ? PAPER : INK;
  return (
    <AbsoluteFill style={{ background: dark ? INK : PAPER, color: fg, fontFamily: UI }}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 260, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "8px 18px", borderRadius: 10, letterSpacing: 2 }}>{tag}</span>
        <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: MUTED }}>NEWS {n}/6</span>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 350 }}>{children}</div>
      <div style={{ position: "absolute", left: 80, right: 80, bottom: 300, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED, textAlign: "center" }}>
        {src}
        <div style={{ marginTop: 8, fontSize: 26, color: fg, fontWeight: 800 }}>@the.paisa.plot</div>
      </div>
    </AbsoluteFill>
  );
};
const H: React.FC<{ a: string; b?: string; size?: number }> = ({ a, b, size = 116 }) => (
  <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1.12, textTransform: "uppercase", marginBottom: 34 }}>
    {a}
    {b && <><br /><span style={{ display: "inline-block", marginTop: 12, background: LIME, color: INK, padding: "4px 16px 0", lineHeight: 1.02 }}>{b}</span></>}
  </div>
);
const Row: React.FC<{ l: string; r: string; c?: string; dark?: boolean }> = ({ l, r, c, dark }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 28px", marginTop: 16, borderRadius: 18, background: dark ? "#1F1F1F" : "#FFFFFF", border: `4px solid ${dark ? "#333" : INK}` }}>
    <span style={{ fontFamily: DISPLAY, fontSize: 54 }}>{l}</span>
    <span style={{ fontFamily: DISPLAY, fontSize: 62, color: c }}>{r}</span>
  </div>
);
const Hint: React.FC<{ t: string; dark?: boolean }> = ({ t, dark }) => (
  <div style={{ marginTop: 34, fontFamily: UI, fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: dark ? PAPER : INK }}>{t}</div>
);

export const StoryNews1: React.FC = () => (
  <Shell tag="FD UPDATE · 15 DEC" n={1} src="source: SBI retail term deposit rates, w.e.f. 15.12.2026 (₹3 cr se kam)">
    <H a="SBI ke naye" b="FD rate" />
    <Row l="1 saal" r="6.50%" c={GREEN} />
    <Row l="2-3 saal" r="6.65%" c={GREEN} />
    <Row l="777 din (naya)" r="6.75%" c={GREEN} />
    <Hint t="Senior citizen ko lagbhag 0.50% extra. FD todne se pehle naya rate check karo." />
  </Shell>
);
export const StoryNews2: React.FC = () => (
  <Shell dark tag="RBI · 4 DEC" n={2} src="RBI ne repo 5.50% se 6% kiya (4 Dec 2026)">
    <H a="Repo rate" b="5.50% → 6%" />
    <Hint dark t="Matlab: home loan, car loan mehenga. Kai banks EMI nahi badhaate, loan ka tenure badha dete hain." />
    <Hint dark t="✅ Aaj bank app mein 'remaining tenure' check karo." />
  </Shell>
);
export const StoryNews3: React.FC = () => (
  <Shell tag="2026 SCORECARD" n={3} src="₹1 lakh · 31 Dec 2025 → 24 Dec 2026 · Yahoo Finance, SBI · gold/silver = ETF · advice nahi">
    <H a="₹1 lakh," b="2026 mein" size={104} />
    <Row l="FD" r="₹1,06,500" c={GREEN} />
    <Row l="Nifty 50" r="₹96,700" c={RED} />
    <Row l="Gold" r="₹93,500" c={RED} />
    <Row l="Silver" r="₹65,500" c={RED} />
    <Row l="Bitcoin" r="₹56,700" c={RED} />
  </Shell>
);
export const StoryNews4: React.FC = () => (
  <Shell dark tag="SILVER ALERT" n={4} src="Nippon Silver ETF (SILVERBEES) · Yahoo Finance · jawab next story mein">
    <H a="Silver apne peak se" b="kitna gira?" size={104} />
    <Hint dark t="29 January 2026 ko silver ka sabse ooncha bhaav tha. Aaj 24 December hai." />
    <Hint dark t="👇 Quiz mein guess karo. Jawab agli story mein 😳" />
  </Shell>
);
export const StoryNews5: React.FC = () => (
  <Shell tag="NIFTY 50 · 2026" n={5} src="Nifty 50 (^NSEI): 31 Dec 2025 26,129.60 · 8 Oct 2026 low 22,231.80 · 24 Dec 25,277.45 · Yahoo Finance">
    <H a="Nifty ka" b="2026" />
    <Row l="Saal ki shuruat" r="26,130" />
    <Row l="8 Oct (sabse neeche)" r="22,232" c={RED} />
    <Row l="Aaj, 24 Dec" r="25,277" c={GREEN} />
    <Hint t="October se ~14% recovery. 2027 mein kya hoga?" />
  </Shell>
);
export const StoryNews6: React.FC = () => (
  <Shell dark tag="SILVER · JAWAB" n={6} src="Nippon Silver ETF (SILVERBEES): 29 Jan 2026 high 351.91 → 24 Dec 141.14 · Yahoo Finance">
    <H a="Jawab:" b="−60%" size={130} />
    <Row dark l="29 Jan (peak)" r="₹351.91" c={GREEN} />
    <Row dark l="24 Dec (aaj)" r="₹141.14" c={RED} />
    <Hint dark t="₹1 lakh peak pe lagaye hote toh aaj lagbhag ₹40,000. Isliye ek jagah saara paisa nahi 🙏" />
    <Hint dark t="Poori 2026 report card reel profile pe 👆" />
  </Shell>
);
