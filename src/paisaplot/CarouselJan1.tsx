// Paisa Plot carousel: "1 January se 8 naye rule" (1080x1350, one slide per frame).
// Source: Moneycontrol, "Financial changes from January 1, 2027" (28 Dec 2026).
// Render: npx remotion render src/index.ts car-jan1 out/car-jan1/s --sequence --image-format=png
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FONTS } from "../fonts";
import { LIME, INK } from "./PageKit";

const F = FONTS.Bricolage;
const RED = "#FF3B30";
export const CAR_W = 1080, CAR_H = 1350;

const E: React.FC<{ n: string; s: number; style?: React.CSSProperties }> = ({ n, s, style }) => (
  <Img src={staticFile(`emoji/${n}.png`)} style={{ width: s, height: s, display: "inline-block", verticalAlign: "middle", ...style }} />
);

const Grain: React.FC<{ o: number }> = ({ o }) => (
  <svg width={CAR_W} height={CAR_H} style={{ position: "absolute", inset: 0, opacity: o, mixBlendMode: "multiply", pointerEvents: "none" }}>
    <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width="100%" height="100%" filter="url(#g)" />
  </svg>
);

type Rule = { emoji: string; head: string[]; body: string; act: string; next: string; hot?: string };
const RULES: Rule[] = [
  { emoji: "bell", head: ["₹500 tak ka", "SMS alert band?"], body: "1 January se bank chahe toh ₹500 ya usse kam ke online transaction ka SMS bhejna band kar sakte hain. ₹500 se upar SMS milta rahega.", act: "Bank app ki notification aur email alert ON karo", next: "Fraud ka paisa wapas", hot: "SABSE PEHLE YE" },
  { emoji: "money-wings", head: ["Fraud hua?", "₹25,000 tak wapas"], body: "RBI ka naya framework: ₹50,000 tak ke unauthorised digital transaction ke nuksaan pe 85% ya ₹25,000, jo kam ho, compensation mil sakta hai.", act: "Fraud dikhte hi turant bank ko batao aur 1930 pe complaint karo", next: "Recovery agent ka time" },
  { emoji: "telephone-receiver", head: ["Recovery agent:", "subah 8 se shaam 7"], body: "Loan recovery agent ab sirf 8 am se 7 pm ke beech contact kar sakte hain. Pehli visit se kam se kam 1 din pehle notice dena hoga.", act: "Raat ko call aaye? Bank mein likhit complaint karo", next: "WhatsApp ka naya rule" },
  { emoji: "mobile-phone", head: ["WhatsApp ke liye", "SIM phone mein"], body: "DoT ka SIM-binding rule: jis number se WhatsApp ya Telegram bana, wo SIM usi phone mein honi chahiye. Cyber fraud rokne ke liye.", act: "Number band ho gaya? WhatsApp ka number abhi badlo", next: "Network gaya toh paisa" },
  { emoji: "zap", head: ["Network gaya?", "Rebate milega"], body: "TRAI ke naye niyam: 24 ghante se lamba bada network outage hua toh eligible users ko rebate ya validity extension milega.", act: "Lamba outage ho toh operator se rebate maango", next: "Online shopping complaint" },
  { emoji: "shopping-bags", head: ["Online complaint?", "48 ghante mein"], body: "E-commerce company ko complaint 48 ghante mein maanni hogi aur 1 mahine mein solve karni hogi. Seller aur product kis desh ka hai, ye bhi batana hoga.", act: "Complaint ka screenshot aur ticket number sambhal ke rakho", next: "Purani gaadi bechne wale" },
  { emoji: "car", head: ["Purani gaadi bechi?", "10 din soch lo"], body: "Authorised dealer ko gaadi dene ke baad owner ko 10 din ka reconsideration period milega. Kaagaz digital honge, tracking bhi.", act: "Dealer se likhit receipt aur date zaroor lo", next: "Bank wali policy" },
  { emoji: "bank", head: ["Bank policy", "zabardasti nahi"], body: "Insurance ya mutual fund bechne se pehle bank ko tumhari saaf consent leni hogi, aur charges, risk aur shartein batani hongi.", act: "Bina samjhe kisi form pe sign mat karo", next: "Poori list ek jagah" },
];
const N = RULES.length + 2;
export const CAR_SLIDES = N;

const TopBar: React.FC<{ i: number; dark: boolean }> = ({ i, dark }) => {
  const c = dark ? LIME : INK;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: 70, display: "flex", alignItems: "center", justifyContent: "space-between", color: c }}>
      <div style={{ fontWeight: 800, fontSize: 38, letterSpacing: -1 }}>paisa plot<span style={{ display: "inline-block", width: 9, height: 9, borderRadius: 9, background: c, marginLeft: 3 }} /></div>
      <div style={{ display: "flex", gap: 8 }}>
        {Array.from({ length: N }).map((_, k) => (
          <div key={k} style={{ width: k === i ? 38 : 12, height: 12, borderRadius: 12, background: c, opacity: k <= i ? 1 : 0.25 }} />
        ))}
      </div>
      <div style={{ fontWeight: 700, fontSize: 30 }}>{i + 1}/{N}</div>
    </div>
  );
};

const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: LIME, color: INK, fontFamily: F }}>
    <TopBar i={0} dark={false} />
    <div style={{ position: "absolute", left: 90, right: 90, top: 250 }}>
      <div style={{ fontWeight: 700, fontSize: 44 }}>naye saal se badal rahe hain</div>
      <div style={{ fontWeight: 800, fontSize: 215, lineHeight: 0.86, letterSpacing: -12, marginTop: 30 }}>
        1<br />JANUARY
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 56 }}>
        <div style={{ background: INK, color: LIME, fontWeight: 800, fontSize: 150, lineHeight: 1, padding: "10px 40px 22px", borderRadius: 40 }}>8</div>
        <div style={{ fontWeight: 800, fontSize: 76, lineHeight: 0.95, letterSpacing: -3 }}>naye<br />rule</div>
      </div>
      <div style={{ fontWeight: 600, fontSize: 52, marginTop: 50 }}>Tumhara paisa bhi?</div>
    </div>
    <div style={{ position: "absolute", right: 90, bottom: 80, display: "flex", alignItems: "center", gap: 14, fontWeight: 800, fontSize: 40 }}>
      swipe karo <span style={{ fontSize: 56 }}>→</span>
    </div>
    <Grain o={0.12} />
  </AbsoluteFill>
);

const RuleSlide: React.FC<{ r: Rule; k: number }> = ({ r, k }) => {
  const dark = k % 2 === 1;
  const bg = dark ? INK : LIME, fg = dark ? "#fff" : INK, acc = dark ? LIME : INK;
  return (
    <AbsoluteFill style={{ background: bg, color: fg, fontFamily: F }}>
      <TopBar i={k + 1} dark={dark} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 190, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div style={{ fontWeight: 800, fontSize: 210, lineHeight: 0.8, letterSpacing: -10, color: acc }}>
          {String(k + 1).padStart(2, "0")}
          <span style={{ fontSize: 60, letterSpacing: -2, opacity: 0.4 }}> /08</span>
        </div>
        <E n={r.emoji} s={190} />
      </div>
      {r.hot ? (
        <div style={{ position: "absolute", left: 90, top: 440, background: RED, color: "#fff", fontWeight: 800, fontSize: 28, letterSpacing: 3, padding: "8px 18px", borderRadius: 10 }}>{r.hot}</div>
      ) : null}
      <div style={{ position: "absolute", left: 90, right: 90, top: 500 }}>
        <div style={{ fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: -4 }}>
          {r.head.map((h, j) => <div key={j} style={{ color: j === 1 ? acc : fg }}>{h}</div>)}
        </div>
        <div style={{ fontWeight: 500, fontSize: 40, lineHeight: 1.32, marginTop: 34, opacity: 0.9 }}>{r.body}</div>
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 1040, background: dark ? LIME : INK, color: dark ? INK : LIME, borderRadius: 30, padding: "24px 32px", display: "flex", alignItems: "center", gap: 20 }}>
        <E n="check" s={56} />
        <div>
          <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: 3, opacity: 0.7 }}>TUMHE KYA KARNA HAI</div>
          <div style={{ fontWeight: 800, fontSize: 38, lineHeight: 1.15 }}>{r.act}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, bottom: 56, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, fontWeight: 600, color: fg }}>
        <span style={{ opacity: 0.6 }}>@the.paisa.plot</span>
        <span style={{ fontWeight: 800 }}>Agla: {r.next} →</span>
      </div>
      <Grain o={dark ? 0.06 : 0.12} />
    </AbsoluteFill>
  );
};

const SHORT = ["₹500 tak SMS alert band ho sakta hai", "Fraud: 85% ya ₹25,000 tak wapas", "Recovery agent: sirf 8 am – 7 pm", "WhatsApp: SIM usi phone mein", "24 ghante network gaya: rebate", "Online complaint: 48 ghante, 1 mahina", "Purani gaadi: 10 din ka time", "Bank: bina consent policy nahi"];
const Recap: React.FC = () => (
  <AbsoluteFill style={{ background: LIME, color: INK, fontFamily: F }}>
    <TopBar i={N - 1} dark={false} />
    <div style={{ position: "absolute", left: 90, right: 90, top: 170 }}>
      <div style={{ fontWeight: 800, fontSize: 84, lineHeight: 0.95, letterSpacing: -4 }}>1 January se:<br />poori list</div>
      <div style={{ marginTop: 34, background: INK, color: "#fff", borderRadius: 30, padding: "18px 30px" }}>
        {SHORT.map((s, j) => (
          <div key={j} style={{ display: "flex", alignItems: "center", gap: 20, padding: "11px 0", borderTop: j ? "1px solid rgba(255,255,255,0.15)" : "none" }}>
            <span style={{ fontWeight: 800, fontSize: 36, color: LIME, width: 52 }}>{String(j + 1).padStart(2, "0")}</span>
            <span style={{ fontWeight: 700, fontSize: 36 }}>{s}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 16, border: `4px solid ${INK}`, borderRadius: 24, padding: "14px 24px" }}>
        <E n="spiral-calendar" s={52} />
        <div style={{ fontWeight: 700, fontSize: 31, lineHeight: 1.2 }}><b>Bonus:</b> revised ITR 31 Dec ke baad = ₹1,000 fee (₹5 lakh tak income), ₹5,000 (usse zyada)</div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 1150, display: "flex", gap: 18 }}>
      <div style={{ flex: 1, background: INK, color: LIME, borderRadius: 26, padding: "18px 0", textAlign: "center", fontWeight: 800, fontSize: 36 }}><E n="send" s={44} style={{ marginRight: 10, marginTop: -6 }} />Family group mein bhejo</div>
      <div style={{ background: "#fff", color: INK, borderRadius: 26, padding: "18px 28px", textAlign: "center", fontWeight: 800, fontSize: 36 }}><E n="bookmark" s={44} style={{ marginRight: 8, marginTop: -6 }} />Save</div>
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, bottom: 52, display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 600, opacity: 0.65 }}>
      <span>@the.paisa.plot</span><span>Source: Moneycontrol, 28 Dec 2026</span>
    </div>
    <Grain o={0.12} />
  </AbsoluteFill>
);

export const CarouselJan1: React.FC = () => {
  const f = useCurrentFrame();
  if (f === 0) return <Cover />;
  if (f <= RULES.length) return <RuleSlide r={RULES[f - 1]} k={f - 1} />;
  return <Recap />;
};
