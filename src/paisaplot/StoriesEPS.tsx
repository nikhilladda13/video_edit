// Paisa Plot story set: EPS-95 ₹1,000 minimum pension + ESIC ₹21,000 limit (24 Dec 2026).
// Source: Moneycontrol, "Parliamentary panel seeks hike in Rs 1,000 EPS-95 minimum pension, early revision
// of ESIC wage ceiling", Priyansh Verma, 24 Dec 2026 15:00 IST. Report of the Parliamentary Standing
// Committee on Labour, Textiles and Skill Development (chair: Shashank Mani), presented 24 Dec 2026.
// Example: ₹15,000 wage -> employer 8.33% = ₹1,250, Centre 1.16% = ₹174 (our calculation).
// y 1300-1560 left free for the sticker named in the chat.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS, MONO } from "../fonts";

const LIME = "#D8FF3E", INK = "#111111", PAPER = "#F2EEE4", RED = "#E8202A", GREEN = "#1FA45B", MUTED = "#8C877C";
const UI = FONTS.Inter;
const N = 5;
const SRC = "source: Moneycontrol, 24 Dec 2026 · Sansad ki Labour committee ki report";

const Shell: React.FC<{ dark?: boolean; n: number; tag: string; children: React.ReactNode }> = ({ dark, n, tag, children }) => {
  const fg = dark ? PAPER : INK;
  return (
    <AbsoluteFill style={{ background: dark ? `radial-gradient(ellipse 700px 800px at 50% 40%, #232323, ${INK} 75%)` : PAPER, color: fg, fontFamily: UI, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 240, display: "flex", gap: 10 }}>
        {Array.from({ length: N }, (_, i) => <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < n ? LIME : dark ? "#3A3A3A" : "#D6D0C2" }} />)}
      </div>
      <div style={{ position: "absolute", left: 80, top: 280 }}>
        <span style={{ background: dark ? LIME : INK, color: dark ? INK : LIME, fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "8px 18px", borderRadius: 10, letterSpacing: 2 }}>{tag}</span>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 370 }}>{children}</div>
      <div style={{ position: "absolute", left: 80, right: 80, bottom: 290, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED, textAlign: "center" }}>
        {SRC}
        <div style={{ marginTop: 8, fontSize: 28, color: fg, fontWeight: 800 }}>@the.paisa.plot</div>
      </div>
    </AbsoluteFill>
  );
};
const T: React.FC<{ a: string; b?: string; size?: number; center?: boolean }> = ({ a, b, size = 104, center }) => (
  <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1.1, textTransform: "uppercase", marginBottom: 28, textAlign: center ? "center" : "left" }}>
    {a}
    {b && <><br /><span style={{ display: "inline-block", marginTop: 10, background: LIME, color: INK, padding: "4px 16px 0", lineHeight: 1.02 }}>{b}</span></>}
  </div>
);
const Line: React.FC<{ t: React.ReactNode; size?: number; c?: string; center?: boolean }> = ({ t, size = 44, c, center }) => (
  <div style={{ fontFamily: UI, fontWeight: 800, fontSize: size, lineHeight: 1.3, color: c, marginTop: 18, textAlign: center ? "center" : "left" }}>{t}</div>
);
const Box: React.FC<{ children: React.ReactNode; dark?: boolean; bg?: string }> = ({ children, dark, bg }) => (
  <div style={{ marginTop: 22, padding: "24px 30px", borderRadius: 22, background: bg ?? (dark ? "#1E1E1E" : "#FFFFFF"), border: `5px solid ${dark ? "#3A3A3A" : INK}`, boxShadow: dark ? "none" : `10px 10px 0 ${INK}` }}>{children}</div>
);
const L = (c: string) => (s: string) => <span style={{ color: c }}>{s}</span>;
const lime = L(LIME), red = L(RED), green = L(GREEN);

/** 1. Hook */
export const StoryEps1: React.FC = () => (
  <Shell dark n={1} tag="AAJ KI NEWS · 24 DEC">
    <Line t={<>PF wali pension (EPS-95) ki {lime("minimum")} rakam:</>} size={48} center />
    <div style={{ textAlign: "center", marginTop: 26 }}>
      <span style={{ display: "inline-block", background: LIME, color: INK, fontFamily: DISPLAY, fontSize: 230, lineHeight: 1, padding: "20px 40px 6px", borderRadius: 24, boxShadow: `14px 14px 0 ${RED}`, transform: "rotate(-2deg)" }}>₹1,000</span>
      <div style={{ fontFamily: DISPLAY, fontSize: 72, marginTop: 22 }}>MAHINA 😳</div>
    </div>
    <Line t={<>Sansad ki committee boli: {lime("itne mein guzara nahi.")}</>} size={48} center />
    <Line t="Kya ab badhegi? Tap karo 👉" size={40} c={MUTED} center />
  </Shell>
);

/** 2. What is EPS-95, with a ₹15,000 example */
export const StoryEps2: React.FC = () => (
  <Shell n={2} tag="PEHLE SAMJHO: EPS-95">
    <T a="Tumhari salary se" b="pension kaise?" size={96} />
    <Line t="PF katta hai na? Uska ek hissa pension fund (EPS-95) mein jaata hai. Ise EPFO chalata hai." size={40} />
    <Box>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: MUTED }}>EXAMPLE: SALARY ₹15,000</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 54 }}>🏢 Company (8.33%)</span><span style={{ fontFamily: DISPLAY, fontSize: 64, color: GREEN }}>₹1,250</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 54 }}>🏛️ Sarkar (1.16%)</span><span style={{ fontFamily: DISPLAY, fontSize: 64, color: GREEN }}>₹174</span>
      </div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 10 }}>har mahine pension fund mein</div>
    </Box>
  </Shell>
);

/** 3. The problem */
export const StoryEps3: React.FC = () => (
  <Shell dark n={3} tag="PROBLEM KYA HAI?">
    <T a="Minimum pension" b="₹1,000 pe atki" size={96} />
    <Box dark><Line t={<>📈 Mehngai badhi, {red("pension nahi")}</>} size={46} /></Box>
    <Box dark><Line t={<>💊 Dawai, ilaaj mehenga hua</>} size={46} /></Box>
    <Box dark><Line t={<>🗣️ Committee: "basic zaroorat bhi {lime("poori nahi")} hoti"</>} size={46} /></Box>
    <Line t="Sarkar ne review ya extra funding pe seedha jawab nahi diya." size={36} c={MUTED} />
  </Shell>
);

/** 4. ESIC limit */
export const StoryEps4: React.FC = () => (
  <Shell n={4} tag="DUSRI BAAT: ESIC">
    <T a="₹21,000 se zyada" b="salary? ESIC nahi" size={92} />
    <Line t="ESIC (sarkari health aur social security scheme) sirf ₹21,000 mahine tak ki salary walon ke liye hai." size={40} />
    <Box bg={LIME}>
      <Line t="Committee ne kaha: yeh limit jaldi badhao, aur mehngai ke saath badalte raho." size={42} c={INK} />
    </Box>
    <Line t={<>Experts ki report sarkar ke paas hai: {red("abhi 'vichaar' mein.")}</>} size={38} />
  </Shell>
);

/** 5. What it means for you */
export const StoryEps5: React.FC = () => (
  <Shell dark n={5} tag="TUMPE KYA ASAR?">
    <T a="Abhi kuch" b="nahi badla ⚠️" size={110} />
    <Box dark><Line t={<>✅ Yeh sirf {lime("committee ki salah")} hai</>} size={44} /></Box>
    <Box dark><Line t={<>⏳ Faisla {lime("sarkar")} karegi</>} size={44} /></Box>
    <Box dark><Line t={<>👨‍👩‍👧 Ghar mein koi EPS pension leta hai? Use bhejo</>} size={44} /></Box>
    <Line t="Faisla aate hi update yahin 🔔" size={38} c={MUTED} center />
  </Shell>
);

/** All in one story. */
export const StoryEpsOne: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 760px 900px at 50% 36%, #262626, ${INK} 75%)`, color: PAPER, fontFamily: UI, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 215, background: RED, padding: "14px 0", textAlign: "center", fontFamily: DISPLAY, fontSize: 50, letterSpacing: 3, transform: "rotate(-2deg) scale(1.06)" }}>🚨 AAJ KI NEWS · PF PENSION</div>
    <div style={{ position: "absolute", left: 70, right: 70, top: 345, textAlign: "center" }}>
      <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 40 }}>EPS-95 ki <span style={{ color: LIME }}>minimum</span> pension</div>
      <span style={{ display: "inline-block", marginTop: 16, background: LIME, color: INK, fontFamily: DISPLAY, fontSize: 190, lineHeight: 1, padding: "16px 36px 4px", borderRadius: 22, boxShadow: `12px 12px 0 ${RED}`, transform: "rotate(-2deg)" }}>₹1,000</span>
      <div style={{ fontFamily: DISPLAY, fontSize: 58, marginTop: 14 }}>MAHINA, SAALON SE</div>
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, top: 780 }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: LIME, letterSpacing: 2, marginBottom: 6 }}>SANSAD KI COMMITTEE NE KAHA:</div>
      {[
        ["💸", <>Pension <span style={{ color: LIME }}>badhao</span>, mehngai mein guzara nahi</>],
        ["🏥", <>ESIC ki <span style={{ color: LIME }}>₹21,000</span> salary limit jaldi badhao</>],
      ].map(([e, t], i) => (
        <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", marginTop: 14, padding: "18px 24px", borderRadius: 18, background: "#1E1E1E", border: "4px solid #3A3A3A" }}>
          <span style={{ fontSize: 48 }}>{e}</span><span style={{ fontWeight: 800, fontSize: 38, lineHeight: 1.25 }}>{t}</span>
        </div>
      ))}
      <div style={{ marginTop: 22, padding: "18px 24px", borderRadius: 18, background: LIME, color: INK, display: "flex", gap: 16, alignItems: "center" }}>
        <span style={{ fontSize: 46 }}>⚠️</span>
        <span style={{ fontWeight: 900, fontSize: 38, lineHeight: 1.25 }}>Abhi kuch nahi badla. Sirf salah hai, faisla sarkar karegi.</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, bottom: 290, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED }}>
      source: Moneycontrol, 24 Dec 2026 · Sansad ki Labour committee report
      <div style={{ marginTop: 8, fontSize: 28, color: PAPER, fontWeight: 800 }}>@the.paisa.plot</div>
    </div>
  </AbsoluteFill>
);

/** One story, plain words: what happened, who it affects, what next. */
export const StoryEpsPlain: React.FC = () => {
  const Sec: React.FC<{ q: string; children: React.ReactNode }> = ({ q, children }) => (
    <div style={{ marginTop: 26 }}>
      <div style={{ display: "inline-block", background: LIME, color: INK, fontFamily: DISPLAY, fontSize: 44, padding: "4px 16px 0", borderRadius: 8 }}>{q}</div>
      <div style={{ marginTop: 12, fontFamily: UI, fontWeight: 700, fontSize: 38, lineHeight: 1.34, color: PAPER }}>{children}</div>
    </div>
  );
  const b = (s: string) => <b style={{ color: LIME, fontWeight: 900 }}>{s}</b>;
  return (
    <AbsoluteFill style={{ background: INK, color: PAPER, fontFamily: UI }}>
      <div style={{ position: "absolute", left: 70, right: 70, top: 230 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: MUTED, letterSpacing: 2 }}>AAJ KI NEWS · 24 DEC 2026</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 92, lineHeight: 1.05, marginTop: 10, textTransform: "uppercase" }}>PF wali pension<br /><span style={{ color: LIME }}>badh sakti hai</span></div>
        <Sec q="KYA HUA?">
          Retire hone ke baad PF se jo pension milti hai, wo kam se kam sirf {b("₹1,000 mahina")} hai. Aaj Sansad ki ek committee ne sarkar se kaha: itne mein guzara nahi hota, ise {b("badhao")}.
        </Sec>
        <Sec q="KISKO FARK PADEGA?">
          Private naukri wale jinki salary se {b("PF katta hai")}, aur wo retired log jo abhi yeh pension le rahe hain.
        </Sec>
        <Sec q="AUR KYA KAHA?">
          Sarkari ilaaj wali scheme {b("ESIC")} abhi sirf {b("₹21,000")} tak salary walon ko milti hai. Committee chahti hai yeh limit badhe, taaki zyada log cover hon.
        </Sec>
        <Sec q="AAGE KYA?">
          Abhi sirf {b("salah")} hai. Pension tabhi badhegi jab {b("sarkar faisla")} karegi.
        </Sec>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 250, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED }}>
        source: Moneycontrol, 24 Dec 2026 · Sansad ki Labour committee report (EPS-95 scheme)
        <div style={{ marginTop: 8, fontSize: 28, color: PAPER, fontWeight: 800 }}>@the.paisa.plot</div>
      </div>
    </AbsoluteFill>
  );
};

/** English, one story, photo on top, who said it at the bottom. */
export const StoryEpsEn: React.FC = () => {
  const P: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div style={{ display: "flex", gap: 18, marginTop: 16 }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, background: LIME, marginTop: 18, flexShrink: 0 }} />
      <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 37, lineHeight: 1.32 }}>{children}</div>
    </div>
  );
  const b = (s: string) => <b style={{ color: LIME, fontWeight: 900 }}>{s}</b>;
  return (
    <AbsoluteFill style={{ background: INK, color: PAPER, fontFamily: UI }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 680, overflow: "hidden" }}>
        <Img src={staticFile("news/lok-sabha-eps.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(17,17,17,0.15) 0%, rgba(17,17,17,0) 45%, ${INK} 100%)` }} />
        <div style={{ position: "absolute", right: 24, top: 236, fontFamily: MONO, fontSize: 20, color: "rgba(255,255,255,0.75)", background: "rgba(0,0,0,0.45)", padding: "4px 10px", borderRadius: 6 }}>Lok Sabha · photo: Moneycontrol</div>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 590 }}>
        <div style={{ display: "inline-block", background: LIME, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "6px 16px", borderRadius: 8, letterSpacing: 2 }}>NEWS · 24 DEC 2026</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 90, lineHeight: 1.04, marginTop: 14, textTransform: "uppercase" }}>Panel wants a<br /><span style={{ color: LIME }}>higher PF pension</span></div>
        <P>Minimum pension under {b("EPS-95")} (the pension part of your PF) is still {b("₹1,000 a month")}.</P>
        <P>A parliamentary panel says that does not cover basic needs as prices and medical costs rise.</P>
        <P>It also wants the {b("₹21,000")} salary limit for {b("ESIC")} health cover raised soon.</P>
        <P>{b("No change yet.")} The government has to decide.</P>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 215, borderTop: "2px solid #333", paddingTop: 22 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: MUTED, letterSpacing: 2 }}>SAID BY</div>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 34, marginTop: 6 }}>Parliamentary Standing Committee on Labour</div>
        <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, color: "#CFCAC0", marginTop: 4 }}>Chair: Shashank Mani, MP (Deoria)</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUTED }}>
          <span>source: Moneycontrol</span><span style={{ color: PAPER, fontWeight: 800, fontSize: 26 }}>@the.paisa.plot</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
