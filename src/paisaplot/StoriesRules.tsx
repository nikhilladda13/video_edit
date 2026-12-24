// Paisa Plot story set: money rules that change from 1 Jan 2027 (1080x1920).
// Sources opened 24 Dec 2026: IBTimes India "New banking rules from January 1, 2027" (24 Dec 2026),
// Outlook Money "January 2027 money changes", Axis Direct "New RBI rules from 1 Jan 2027".
// y 1250-1560 left free for the Instagram sticker named on each slide.
import React from "react";
import { AbsoluteFill } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", PAPER = "#F2EEE4", RED = "#FF4D2E", GREEN = "#1FA45B", MUTED = "#8C877C";
const UI = FONTS.Inter;
const N = 8;

const Shell: React.FC<{ dark?: boolean; n: number; tag: string; src?: string; children: React.ReactNode }> = ({ dark, n, tag, src, children }) => {
  const fg = dark ? PAPER : INK;
  return (
    <AbsoluteFill style={{ background: dark ? INK : PAPER, color: fg, fontFamily: UI }}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 250, display: "flex", gap: 8 }}>
        {Array.from({ length: N }, (_, i) => <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < n ? LIME : dark ? "#333" : "#D6D0C2" }} />)}
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 290, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "8px 18px", borderRadius: 10, letterSpacing: 2 }}>{tag}</span>
        <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: MUTED }}>1 JAN 2027 SE</span>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 390 }}>{children}</div>
      <div style={{ position: "absolute", left: 80, right: 80, bottom: 300, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED, textAlign: "center" }}>
        {src}
        <div style={{ marginTop: 8, fontSize: 26, color: fg, fontWeight: 800 }}>@the.paisa.plot</div>
      </div>
    </AbsoluteFill>
  );
};
const H: React.FC<{ a: string; b?: string; size?: number }> = ({ a, b, size = 110 }) => (
  <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1.12, textTransform: "uppercase", marginBottom: 30 }}>
    {a}
    {b && <><br /><span style={{ display: "inline-block", marginTop: 12, background: LIME, color: INK, padding: "4px 16px 0", lineHeight: 1.02 }}>{b}</span></>}
  </div>
);
const Pt: React.FC<{ e: string; t: string; dark?: boolean; c?: string }> = ({ e, t, dark, c }) => (
  <div style={{ display: "flex", gap: 20, alignItems: "flex-start", padding: "20px 26px", marginTop: 16, borderRadius: 18, background: dark ? "#1F1F1F" : "#FFFFFF", border: `4px solid ${dark ? "#333" : INK}` }}>
    <span style={{ fontSize: 46, lineHeight: 1.1 }}>{e}</span>
    <span style={{ fontFamily: UI, fontWeight: 700, fontSize: 40, lineHeight: 1.28, color: c }}>{t}</span>
  </div>
);
const Big: React.FC<{ t: string; c?: string; sub: string }> = ({ t, c = GREEN, sub }) => (
  <div style={{ margin: "6px 0 10px" }}>
    <div style={{ fontFamily: DISPLAY, fontSize: 150, lineHeight: 1, color: c }}>{t}</div>
    <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: MUTED, marginTop: 6 }}>{sub}</div>
  </div>
);

const S1 = "IBTimes India (24 Dec 2026), Outlook Money";
export const StoryRules1: React.FC = () => (
  <Shell dark n={1} tag="NAYA SAAL, NAYE RULE" src="RBI, banks aur sarkar ke announcements · tap karke aage dekho">
    <H a="1 January se" b="7 paise ke rule" size={120} />
    <Pt dark e="📱" t="UPI ka SMS alert" />
    <Pt dark e="🛡️" t="Fraud pe paisa wapas" />
    <Pt dark e="📞" t="Recovery agent ki call" />
    <Pt dark e="📄" t="Revised ITR ki deadline" />
    <Pt dark e="➕" t="Loan insurance, credit card, debit card..." c={LIME} />
  </Shell>
);
export const StoryRules2: React.FC = () => (
  <Shell n={2} tag="RULE 1 · SMS ALERT" src={S1}>
    <H a="₹500 tak ki UPI pe" b="SMS band?" />
    <Pt e="🔕" t="₹500 ya kam ke payment pe SMS dena ab bank ki marzi." />
    <Pt e="✅" t="₹500 se upar ka SMS zaroori rahega." />
    <Pt e="👉" t="Bank app ke alerts abhi ON karo. HDFC aur ICICI ne announce kar diya hai." c={GREEN} />
  </Shell>
);
export const StoryRules3: React.FC = () => (
  <Shell dark n={3} tag="RULE 2 · FRAUD" src="RBI revised customer liability framework · Outlook Money">
    <H a="Fraud hua?" b="paisa wapas" />
    <Big t="₹25,000" sub="tak, ya nuksaan ka 85% (jo kam ho)" />
    <Pt dark e="⏱️" t="Shart: 5 din ke andar bank AUR 1930 / cybercrime portal pe report." />
    <Pt dark e="💰" t="₹50,000 tak ke nuksaan pe." />
  </Shell>
);
export const StoryRules4: React.FC = () => (
  <Shell n={4} tag="RULE 3 · RECOVERY" src="RBI recovery directions · IBTimes India, Outlook Money">
    <H a="Recovery agent" b="ki ab limit" />
    <Pt e="🕗" t="Call sirf subah 8 se shaam 7 baje tak." />
    <Pt e="📩" t="Ghar aane se kam se kam 1 din pehle notice." />
    <Pt e="🧾" t="Bank ko apni recovery agencies ki list public karni hogi." />
  </Shell>
);
export const StoryRules5: React.FC = () => (
  <Shell dark n={5} tag="RULE 4 · LOAN INSURANCE" src="RBI mis-selling rules · Axis Direct, IBTimes India">
    <H a="Loan ke saath" b="insurance zabardasti?" size={100} />
    <Pt dark e="🚫" t="Loan ke liye bank ka insurance lena zaroori nahi. Koi bhi insurer chuno." />
    <Pt dark e="☑️" t="Pre-ticked box band. Default 'No' hoga." />
    <Pt dark e="💸" t="Galat bechha gaya? 100% refund." c={LIME} />
  </Shell>
);
export const StoryRules6: React.FC = () => (
  <Shell n={6} tag="RULE 5 · ITR" src="Outlook Money · AY 2026-27 revised return">
    <H a="Revised ITR" b="31 Dec tak" />
    <Big t="7 DIN" c={RED} sub="bache hain (aaj 24 Dec)" />
    <Pt e="₹" t="Uske baad fee: ₹1,000 (income ₹5 lakh tak), ₹5,000 (₹5 lakh se upar)." />
  </Shell>
);
export const StoryRules7: React.FC = () => (
  <Shell dark n={7} tag="RULE 6-7 · CARDS" src="Outlook Money · bank announcements">
    <H a="Card wale" b="dhyaan do" />
    <Pt dark e="🏦" t="Canara credit card: cash nikaalne ki limit ₹50,000 se ₹20,000 (ya limit ka 20%)." />
    <Pt dark e="💳" t="SBI kuch RuPay debit cards (salary se normal account): ₹800 / ₹1,200 + GST saal ka (2 Jan se)." />
    <Pt dark e="✈️" t="Axis Magnus / Atlas: reward points badle." />
  </Shell>
);
export const StoryRules8: React.FC = () => (
  <Shell n={8} tag="TUMHARI BAARI" src="Save karo · family group mein bhejo">
    <H a="Kaunsa rule" b="tumhe lagega?" />
    <Pt e="👇" t="Neeche question box mein likho. Best sawaal ka jawaab kal ki reel mein." />
    <Pt e="📤" t="Mummy-papa ko bhejo: fraud ke 5 din wala rule sabse kaam ka hai." c={GREEN} />
  </Shell>
);
