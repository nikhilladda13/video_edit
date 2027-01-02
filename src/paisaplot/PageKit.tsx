// Paisa Plot page kit (lime style): profile picture, logo, highlight covers, launch post.
// Render: npm run page -- pp out/paisa-plot
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTS } from "../fonts";

export const LIME = "#D8FF3E";
export const INK = "#111111";
const F = FONTS.Bricolage;

const Grain: React.FC<{ w: number; h: number; o?: number }> = ({ w, h, o = 0.12 }) => (
  <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: o, mixBlendMode: "multiply" }}>
    <filter id="n">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#n)" />
  </svg>
);

const Dot: React.FC<{ size: number; color?: string; ml?: number }> = ({ size, color = INK, ml = 0 }) => (
  <span style={{ display: "inline-block", width: size, height: size, borderRadius: "50%", background: color, marginLeft: ml }} />
);

const Page: React.FC<{ w: number; h: number; bg?: string; children: React.ReactNode }> = ({ w, h, bg = LIME, children }) => (
  <AbsoluteFill style={{ background: bg, alignItems: "center", justifyContent: "center", fontFamily: F, color: bg === LIME ? INK : LIME }}>
    {children}
    <Grain w={w} h={h} o={bg === LIME ? 0.12 : 0.06} />
  </AbsoluteFill>
);

/** Profile picture: "pp." */
export const LogoMark: React.FC = () => (
  <Page w={1080} h={1080}>
    <div style={{ fontWeight: 800, fontSize: 560, letterSpacing: -40, lineHeight: 1, marginTop: -90 }}>
      pp<Dot size={120} ml={16} />
    </div>
  </Page>
);

/** Profile picture with name + tagline, laid out to sit inside the circle crop. */
export const TAGLINE = "money, but make it a story.";
export const LogoBadge: React.FC = () => (
  <Page w={1080} h={1080}>
    <div style={{ textAlign: "center", marginTop: -10 }}>
      <div style={{ fontWeight: 700, fontSize: 84, letterSpacing: -2, lineHeight: 1 }}>the</div>
      <div style={{ fontWeight: 800, fontSize: 232, letterSpacing: -13, lineHeight: 0.86, marginTop: 6 }}>
        paisa
        <br />
        plot<Dot size={56} ml={8} />
      </div>
      <div style={{ display: "inline-block", marginTop: 40, background: INK, color: LIME, fontWeight: 700, fontSize: 46, padding: "16px 34px", borderRadius: 999 }}>{TAGLINE}</div>
    </div>
  </Page>
);

/** Full logo: "paisa plot." */
export const Logo: React.FC = () => (
  <Page w={1080} h={1080}>
    <div style={{ fontWeight: 800, fontSize: 210, lineHeight: 0.86, letterSpacing: -12 }}>
      <div>paisa</div>
      <div>
        plot<Dot size={52} ml={10} />
      </div>
      <div style={{ fontWeight: 500, fontSize: 38, letterSpacing: 0, marginTop: 40 }}>money, but make it a story.</div>
    </div>
  </Page>
);

/** Same logo on ink, for reel end cards and dark posts. */
export const LogoDark: React.FC = () => (
  <Page w={1080} h={1080} bg={INK}>
    <div style={{ fontWeight: 800, fontSize: 210, lineHeight: 0.86, letterSpacing: -12 }}>
      <div>paisa</div>
      <div>
        plot<Dot size={52} ml={10} color={LIME} />
      </div>
      <div style={{ fontWeight: 500, fontSize: 38, letterSpacing: 0, marginTop: 40, color: "#F5F5EF" }}>money, but make it a story.</div>
    </div>
  </Page>
);

const HIGHLIGHTS = { episodes: "episodes", facts: "facts", scams: "scams", tools: "tools", about: "about" } as const;
export const HIGHLIGHT_KINDS = Object.keys(HIGHLIGHTS) as (keyof typeof HIGHLIGHTS)[];

/** 1080x1920 story; the highlight circle shows the middle. Alternates lime / ink. */
export const Highlight: React.FC<{ kind: keyof typeof HIGHLIGHTS }> = ({ kind }) => {
  const dark = HIGHLIGHT_KINDS.indexOf(kind) % 2 === 1;
  return (
    <Page w={1080} h={1920} bg={dark ? INK : LIME}>
      <div style={{ fontWeight: 800, fontSize: 190, letterSpacing: -10, lineHeight: 1 }}>
        {HIGHLIGHTS[kind]}
        <Dot size={46} ml={8} color={dark ? LIME : INK} />
      </div>
    </Page>
  );
};

/** 1080x1350 launch post. */
export const IntroPost: React.FC = () => (
  <Page w={1080} h={1350}>
    <div style={{ width: 900, display: "flex", flexDirection: "column", height: 1350, padding: "110px 0 90px", boxSizing: "border-box" }}>
      <div style={{ fontWeight: 700, fontSize: 34, letterSpacing: 2 }}>hello, internet<Dot size={12} ml={4} /></div>
      <div style={{ fontWeight: 800, fontSize: 150, lineHeight: 0.9, letterSpacing: -8, marginTop: 70 }}>
        aapka paisa
        <br />
        kahan jaata hai?
      </div>
      <div style={{ fontWeight: 500, fontSize: 46, lineHeight: 1.3, marginTop: 60 }}>
        salary, kharcha, EMI, scams.
        <br />
        har reel ek money story, hinglish mein.
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
          paisa
          <br />
          plot<Dot size={20} ml={4} />
        </div>
        <div style={{ background: INK, color: LIME, fontWeight: 700, fontSize: 34, padding: "16px 30px", borderRadius: 999 }}>naya episode roz 8 PM</div>
      </div>
    </div>
  </Page>
);

/** Reel cover, lime style (1080x1920). Content kept inside the 3:4 grid crop (y 240..1680). */
export type CoverProps = { kicker: string; count?: string; title: string[]; hook: string[]; chips?: [string, string]; pill: string };
export const SeriesCover: React.FC<CoverProps> = ({ kicker, count, title, hook, chips, pill }) => (
  <Page w={1080} h={1920}>
    <div style={{ width: 900, display: "flex", flexDirection: "column", height: 1920, padding: "330px 0 310px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontWeight: 700, fontSize: 36, letterSpacing: 2 }}>{kicker}<Dot size={12} ml={4} /></div>
        {count ? <div style={{ background: INK, color: LIME, fontWeight: 700, fontSize: 30, padding: "12px 26px", borderRadius: 999 }}>{count}</div> : null}
      </div>
      <div style={{ fontWeight: 800, fontSize: 170, lineHeight: 0.9, letterSpacing: -8, marginTop: 70 }}>
        {title.map((l, i) => <div key={i}>{l}</div>)}
      </div>
      <div style={{ fontWeight: 500, fontSize: 50, lineHeight: 1.3, marginTop: 60 }}>
        {hook.map((l, i) => <div key={i}>{l}</div>)}
      </div>
      {chips ? <div style={{ display: "flex", gap: 20, marginTop: 60 }}>
        <div style={{ background: INK, color: LIME, fontWeight: 800, fontSize: 44, padding: "16px 34px", borderRadius: 999 }}>{chips[0]}</div>
        <div style={{ fontWeight: 800, fontSize: 44, padding: "16px 4px" }}>vs</div>
        <div style={{ border: `5px solid ${INK}`, fontWeight: 800, fontSize: 44, padding: "11px 30px", borderRadius: 999 }}>{chips[1]}</div>
      </div> : null}
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
          paisa
          <br />
          plot<Dot size={20} ml={4} />
        </div>
        <div style={{ background: INK, color: LIME, fontWeight: 700, fontSize: 34, padding: "16px 30px", borderRadius: 999 }}>{pill}</div>
      </div>
    </div>
  </Page>
);

export const CoverS1P1Lime: React.FC = () => (
  <SeriesCover kicker="series 1 · part 1" count="1/3" title={["do dost.", "same salary."]} hook={["2 saal tak ek jeet raha tha.", "phir sab palat gaya."]} chips={["aman", "rahul"]} pill="rahul ka secret?" />
);
export const CoverS1P2Lime: React.FC = () => (
  <SeriesCover kicker="do dost · same salary" count="2/3" title={["₹32K →", "₹55K?"]} hook={["same salary.", "phir rahul aage kaise nikla?"]} chips={["skill", "SIP"]} pill="rahul ka secret" />
);
export const CoverS1P3Lime: React.FC = () => (
  <SeriesCover kicker="do dost · same salary" count="3/3" title={["₹55,000", "→ ₹0?"]} hook={["salary badhi, kharcha bhi badha.", "final score: kaun jeeta?"]} chips={["kamaai", "bachat"]} pill="series finale" />
);
export const CoverEmiLime: React.FC = () => (
  <SeriesCover kicker="rbi ne rate badhaya" count="EMI" title={["EMI same.", "₹10 lakh", "zyada?"]} hook={["bank ne EMI nahi badhayi…", "loan lamba kar diya."]} chips={["8%", "8.5%"]} pill="asli kahani" />
);
export const CoverLockLime: React.FC = () => (
  <SeriesCover kicker="1 jan 2027 se · rbi" count="EMI" title={["EMI late?", "Phone", "lock? 🔒"]} hook={["bank kya kar sakta hai…", "aur kya bilkul nahi."]} chips={["30 din", "60 din"]} pill="naya rule" />
);
export const CoverGoldSilverLime: React.FC = () => (
  <SeriesCover kicker="market crash" count="KYUN?" title={["chaandi", "−60%.", "sona −30%."]} hook={["record se itna kyun gira?", "ab khareedein ya rukein?"]} chips={["khareedo", "ruko"]} pill="3 kaaran" />
);
export const CoverSmartLime: React.FC = () => (
  <SeriesCover kicker="doston ke beech" count="5/5?" title={["sabse", "smart", "kaun?"]} hook={["5 paise ki baatein…", "number 5 sun ke sab chup."]} chips={["₹1.11", "42%"]} pill="score batao" />
);
export const CoverCroreLime: React.FC = () => (
  <SeriesCover kicker="business ka math" count="₹1 CR" title={["₹1 crore.", "sirf 6", "log roz?"]} hook={["₹1,000 ka product…", "roz bas 6 customer chahiye."]} chips={["bikri", "kamai"]} pill="asli math" />
);

export const CoverViewsLime: React.FC = () => (
  <SeriesCover kicker="creator ka math" count="10 LAKH" title={["10 lakh", "views =", "₹ kitne?"]} hook={["YouTube ₹1.5 lakh…", "Instagram lagbhag zero?"]} chips={["YouTube", "Instagram"]} pill="asli math" />
);

export const Cover2027Lime: React.FC = () => (
  <SeriesCover kicker="365 din challenge" count="₹1" title={["Roz ₹1.", "2027 mein", "₹66,795"]} hook={["par december mein ₹10,850…", "jugaad end mein hai"]} chips={["seedha", "chart"]} pill="save karo" />
);

export const Cover52HafteLime: React.FC = () => (
  <SeriesCover kicker="52 hafte challenge" count="₹100" title={["Hafte ka ₹100.", "2027 mein", "₹1,37,800"]} hook={["par december ka bill ₹20,200…", "chart end mein hai"]} chips={["seedha ya ulta", "chart"]} pill="save karo" />
);

export const Cover12MahineLime: React.FC = () => (
  <SeriesCover kicker="12 mahine challenge" count="₹1,000" title={["Mahine ka ₹1,000.", "2027 mein", "₹78,000"]} hook={["par december ki kist ₹12,000…", "chart end mein hai"]} chips={["seedha ya ulta", "chart"]} pill="save karo" />
);
export const CoverTareekhLime: React.FC = () => (
  <SeriesCover kicker="tareekh challenge" count="₹10 × date" title={["₹57,380", "2027 mein,", "bas tareekh se"]} hook={["par 31 tareekh ki kist ₹310…", "chart end mein hai"]} chips={["seedha ya ulta", "chart"]} pill="save karo" />
);

export const CoverPmegpLime: React.FC = () => (
  <SeriesCover kicker="sarkari scheme" count="₹10 L" title={["₹10 lakh ka loan", "sarkar de", "rahi hai"]} hook={["sirf ₹6.5 lakh wapas…", "bina guarantee, step by step"]} chips={["PMEGP", "apply"]} pill="comment PDF" />
);

export const CoverHustleLime: React.FC = () => (
  <SeriesCover kicker="₹1,000 ka plot" count="₹24,000" title={["₹1,000 se", "₹24,000", "kaise?"]} hook={["bank mein nahi, kaam mein lagao.", "12 mahine ka chart andar."]} chips={["bank", "mehndi"]} pill="screenshot lo" />
);

export const CoverChaiLime: React.FC = () => (
  <SeriesCover kicker="tapri ka math" count="₹15" title={["₹15 ki chai.", "₹90,000", "mahina?"]} hook={["tumhari salary se zyada?", "par poora sach kuch aur hai…"]} chips={["tapri", "job"]} pill="asli math" />
);

export const CoverFinIpoLime: React.FC = () => (
  <SeriesCover kicker="2026 · finance IPO" count="15 IPO" title={["15 IPO.", "sirf 5", "jeete."]} hook={["SBI wala bhi 13% neeche.", "agle IPO se pehle checklist."]} chips={["apply", "ruko"]} pill="checklist inside" />
);

export const Cover2026ReportLime: React.FC = () => (
  <SeriesCover kicker="2026 report card" count="₹1 L" title={["₹1 lakh.", "5 jagah.", "FD jeeta?"]} hook={["bitcoin −43%, silver −35%…", "january ka hero kaun?"]} chips={["FD", "crypto"]} pill="screenshot lo" />
);

export const CoverFdLoanLime: React.FC = () => (
  <SeriesCover kicker="FD pe loan ki kahani" count="₹90K" title={["₹50 lakh FD.", "Agle din", "uspe loan?"]} hook={["bank manager hans pade…", "15 saal baad unka muh khula reh gaya"]} chips={["FD todo", "loan lo"]} pill="end tak dekho" />
);

export const CoverNetworkLime: React.FC = () => (
  <SeriesCover kicker="₹1 crore ka business" count="₹1 CR" title={["Sirf 6", "phone", "number?"]} hook={["kaunse 6?", "tumhare phone mein kitne hain?"]} chips={["network", "guide"]} pill="comment NETWORK" />
);

export const CoverCopperLime: React.FC = () => (
  <SeriesCover kicker="kabaad se business" count="₹1,100/KG" title={["Kabaad mein", "andha", "paisa?"]} hook={["purane wire ke andar", "chamakta copper"]} chips={["scrap", "copper"]} pill="comment COPPER" />
);

export const CoverBankLime: React.FC = () => (
  <SeriesCover kicker="bank cyber attack" count="₹92 CR" title={["11 din.", "6 bank.", "hack!"]} hook={["ek bank se ₹92 crore gaye…", "1 Jan se paisa wapas?"]} chips={["hack", "paisa wapas"]} pill="end tak dekho" />
);

export const CoverPhone15kLime: React.FC = () => (
  <SeriesCover kicker="side hustle" title={["₹15,000", "har mahine", "phone se?"]} hook={["Fiverr · Upwork · Contra"]} pill="comment JUGAAD" />
);
export const CoverJan1RulesLime: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 900, display: "flex", flexDirection: "column", height: 1920, padding: "330px 0 310px", boxSizing: "border-box" }}>
      <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: 2 }}>1 january se pehle<Dot size={12} ml={4} /></div>
      <div style={{ fontWeight: 800, fontSize: 170, lineHeight: 0.9, letterSpacing: -8, marginTop: 70 }}>
        <div>8 cheezein</div>
        <div>check karo</div>
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 90 }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 101, height: 101, borderRadius: 22, border: `6px solid ${INK}`, background: i === 7 ? INK : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 52, boxSizing: "border-box" }}>
            {i === 7 ? <Img src={staticFile("emoji/locked.png")} style={{ width: 60, height: 60 }} /> : i + 1}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 90, background: INK, color: LIME, borderRadius: 34, padding: "34px 40px" }}>
        <div style={{ fontWeight: 800, fontSize: 120, lineHeight: 1, letterSpacing: -5 }}>₹25,000</div>
        <div style={{ fontWeight: 600, fontSize: 52, marginTop: 10 }}>tumhare bach sakte hain</div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
          paisa
          <br />
          plot<Dot size={20} ml={4} />
        </div>
        <div style={{ background: INK, color: LIME, fontWeight: 700, fontSize: 34, padding: "16px 30px", borderRadius: 999 }}>aathvi sabse zaroori</div>
      </div>
    </div>
  </Page>
);
export const CoverSalaryDayLime: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 900, display: "flex", flexDirection: "column", height: 1920, padding: "330px 0 310px", boxSizing: "border-box" }}>
      <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: 2 }}>salary day rule<Dot size={12} ml={4} /></div>
      <div style={{ fontWeight: 800, fontSize: 176, lineHeight: 0.9, letterSpacing: -8, marginTop: 70 }}>
        <div>salary</div>
        <div>gayab</div>
        <div>kyun?</div>
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 80 }}>
        {[1, 2, 3].map((n) => (
          <div key={n} style={{ width: 150, height: 150, borderRadius: 30, border: `7px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 90, boxSizing: "border-box" }}>?</div>
        ))}
      </div>
      <div style={{ marginTop: 70, background: INK, color: LIME, borderRadius: 34, padding: "30px 40px" }}>
        <div style={{ fontWeight: 800, fontSize: 104, lineHeight: 1, letterSpacing: -4 }}>sirf 3 transfer</div>
        <div style={{ fontWeight: 600, fontSize: 48, marginTop: 10 }}>salary wale din</div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
          paisa
          <br />
          plot<Dot size={20} ml={4} />
        </div>
        <div style={{ background: INK, color: LIME, fontWeight: 700, fontSize: 34, padding: "16px 30px", borderRadius: 999 }}>10 din mein khatam?</div>
      </div>
    </div>
  </Page>
);
export const CoverIpoTrapLime: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "300px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>IPO trap 2026<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "34px 44px 44px" }}>
        <div style={{ fontWeight: 600, fontSize: 70 }}>₹10,000 ke</div>
        <div style={{ fontWeight: 800, fontSize: 250, lineHeight: 0.95, letterSpacing: -12 }}>₹4,059?</div>
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 66 }}>15 finance IPO mein se</div>
        <div style={{ fontWeight: 800, fontSize: 176, lineHeight: 0.9, letterSpacing: -9, whiteSpace: "nowrap" }}>10 neeche.</div>
      </div>
      <div style={{ border: `8px solid ${INK}`, borderRadius: 36, padding: "26px 40px", fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: -4 }}>
        trap kaise
        <br />
        pakdo?
      </div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        paisa plot<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

export const CoverIpoTrapV3: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "300px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>IPO trap 2026<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "34px 44px 44px" }}>
        <div style={{ fontWeight: 600, fontSize: 70 }}>₹10,000 ke</div>
        <div style={{ fontWeight: 800, fontSize: 250, lineHeight: 0.95, letterSpacing: -12 }}>₹15,180</div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 120, lineHeight: 0.95, letterSpacing: -5 }}>ya sirf ₹4,059?</div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 66 }}>15 finance IPO mein se</div>
        <div style={{ fontWeight: 800, fontSize: 168, lineHeight: 0.9, letterSpacing: -8, whiteSpace: "nowrap" }}>sirf 5 upar.</div>
      </div>
      <div style={{ border: `8px solid ${INK}`, borderRadius: 36, padding: "22px 40px", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: -4 }}>trap kaise pakdo?</div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        paisa plot<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

// IG story: send followers to the Telegram channel. The dashed box is where the user drops the IG link sticker.
export const StoryTelegramFollow: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "260px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>the paisa plot<Dot size={14} ml={4} /> ab telegram pe</div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "40px 44px 46px", display: "flex", alignItems: "center", gap: 36 }}>
        <svg width={190} height={190} viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
          <circle cx={50} cy={50} r={50} fill="#29A9EB" />
          <path d="M22 49 L74 28 C77 27 79 29 78 32 L70 72 C69 75 66 76 63 74 L50 64 L43 71 C41 73 39 72 39 70 L40 59 L66 36 L35 55 L23 51 C20 50 20 50 22 49 Z" fill="#FFFFFF" />
        </svg>
        <div>
          <div style={{ fontWeight: 600, fontSize: 64 }}>join karo</div>
          <div style={{ fontWeight: 800, fontSize: 132, lineHeight: 0.95, letterSpacing: -6 }}>Telegram</div>
        </div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 70, lineHeight: 1.12, letterSpacing: -2 }}>
        <div>✓ saari PDF aur charts</div>
        <div>✓ reel ki poori LIST</div>
        <div>✓ ek hi jagah, free</div>
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 64, marginBottom: 22 }}>👇 yahan tap karo</div>
        <div style={{ border: `8px dashed ${INK}`, borderRadius: 36, height: 190, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 60, letterSpacing: -1 }}>
          t.me/+TSdzrvDew5o1M2I1
        </div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        follow karo<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

// YouTube community post (square): same Telegram ask
export const YtPostTelegram: React.FC = () => (
  <Page w={1080} h={1080}>
    <div style={{ width: 940, display: "flex", flexDirection: "column", height: 1080, padding: "70px 0 70px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: 2 }}>the paisa plot<Dot size={12} ml={4} /> ab telegram pe</div>
      <div style={{ background: INK, color: LIME, borderRadius: 36, padding: "30px 40px", display: "flex", alignItems: "center", gap: 32 }}>
        <svg width={150} height={150} viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
          <circle cx={50} cy={50} r={50} fill="#29A9EB" />
          <path d="M22 49 L74 28 C77 27 79 29 78 32 L70 72 C69 75 66 76 63 74 L50 64 L43 71 C41 73 39 72 39 70 L40 59 L66 36 L35 55 L23 51 C20 50 20 50 22 49 Z" fill="#FFFFFF" />
        </svg>
        <div>
          <div style={{ fontWeight: 600, fontSize: 54 }}>join karo</div>
          <div style={{ fontWeight: 800, fontSize: 116, lineHeight: 0.95, letterSpacing: -5 }}>Telegram</div>
        </div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 58, lineHeight: 1.15, letterSpacing: -2 }}>
        <div>✓ saari PDF aur charts</div>
        <div>✓ reel ki poori LIST</div>
        <div>✓ ek hi jagah, free</div>
      </div>
      <div style={{ border: `7px dashed ${INK}`, borderRadius: 30, padding: "22px 0", textAlign: "center", fontWeight: 800, fontSize: 56, letterSpacing: -1 }}>
        👆 link upar post mein
      </div>
    </div>
  </Page>
);

// IG story: Telegram + YouTube, one dashed box per link sticker
const TG_ICON = (sz: number) => (
  <svg width={sz} height={sz} viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
    <circle cx={50} cy={50} r={50} fill="#29A9EB" />
    <path d="M22 49 L74 28 C77 27 79 29 78 32 L70 72 C69 75 66 76 63 74 L50 64 L43 71 C41 73 39 72 39 70 L40 59 L66 36 L35 55 L23 51 C20 50 20 50 22 49 Z" fill="#FFFFFF" />
  </svg>
);
const YT_ICON = (sz: number) => (
  <svg width={sz} height={sz * 0.72} viewBox="0 0 100 72" style={{ flexShrink: 0 }}>
    <rect x={0} y={0} width={100} height={72} rx={18} fill="#FF0000" />
    <path d="M40 20 L68 36 L40 52 Z" fill="#FFFFFF" />
  </svg>
);
const LinkRow: React.FC<{ icon: React.ReactNode; top: string; name: string; url: string; why: string }> = ({ icon, top, name, url, why }) => (
  <div>
    <div style={{ background: INK, color: LIME, borderRadius: 36, padding: "26px 36px", display: "flex", alignItems: "center", gap: 30 }}>
      {icon}
      <div>
        <div style={{ fontWeight: 600, fontSize: 46 }}>{top}</div>
        <div style={{ fontWeight: 800, fontSize: 100, lineHeight: 0.95, letterSpacing: -4 }}>{name}</div>
      </div>
    </div>
    <div style={{ fontWeight: 700, fontSize: 44, margin: "18px 4px 14px" }}>{why}</div>
    <div style={{ border: `7px dashed ${INK}`, borderRadius: 30, height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 52, letterSpacing: -1 }}>👆 {url}</div>
  </div>
);
export const StoryTgYtFollow: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "250px 0 280px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 800, fontSize: 92, lineHeight: 0.92, letterSpacing: -4 }}>paisa plot<Dot size={22} ml={4} /><br /><span style={{ fontWeight: 600, fontSize: 56, letterSpacing: 0 }}>ab yahan bhi milo</span></div>
      <LinkRow icon={TG_ICON(150)} top="join karo" name="Telegram" url="t.me/+TSdzrvDew5o1M2I1" why="saari PDF, charts aur LIST" />
      <LinkRow icon={YT_ICON(150)} top="subscribe karo" name="YouTube" url="youtube.com/@the.paisaplot" why="saari reels ek jagah" />
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>follow karo<Dot size={20} ml={4} /></div>
    </div>
  </Page>
);

// IG story: YouTube only (pair of StoryTelegramFollow)
export const StoryYoutubeFollow: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "260px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>the paisa plot<Dot size={14} ml={4} /> ab youtube pe</div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "40px 44px 46px", display: "flex", alignItems: "center", gap: 36 }}>
        {YT_ICON(190)}
        <div>
          <div style={{ fontWeight: 600, fontSize: 64 }}>subscribe karo</div>
          <div style={{ fontWeight: 800, fontSize: 132, lineHeight: 0.95, letterSpacing: -6 }}>YouTube</div>
        </div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 70, lineHeight: 1.12, letterSpacing: -2 }}>
        <div>✓ saari reels ek jagah</div>
        <div>✓ purani reel bhi milegi</div>
        <div>✓ free, bas subscribe</div>
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 64, marginBottom: 22 }}>👇 yahan tap karo</div>
        <div style={{ border: `8px dashed ${INK}`, borderRadius: 36, height: 190, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 60, letterSpacing: -1 }}>
          youtube.com/@the.paisaplot
        </div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        subscribe karo<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

export const Cover3Aadat: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "300px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>paisa kamaane walon ki<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "30px 44px 40px", display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontWeight: 800, fontSize: 340, lineHeight: 0.9, letterSpacing: -14 }}>3</div>
        <div style={{ fontWeight: 800, fontSize: 150, lineHeight: 0.9, letterSpacing: -6 }}>aadatein</div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 132, lineHeight: 0.92, letterSpacing: -6 }}>#3 sabse<br />zaroori.</div>
      <div style={{ border: `8px solid ${INK}`, borderRadius: 36, padding: "22px 40px", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: -4 }}>tum mein kitni hain?</div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        paisa plot<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

// cover for the silent cut (reference audio never says "#3 sabse zaroori", so the cover doesn't either)
export const Cover3AadatRef: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "300px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>bachpan se paise kamaane walon ki<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "30px 44px 40px", display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontWeight: 800, fontSize: 340, lineHeight: 0.9, letterSpacing: -14 }}>3</div>
        <div style={{ fontWeight: 800, fontSize: 150, lineHeight: 0.9, letterSpacing: -6 }}>aadatein</div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 132, lineHeight: 0.92, letterSpacing: -6 }}>apne dum<br />pe jeena.</div>
      <div style={{ border: `8px solid ${INK}`, borderRadius: 36, padding: "22px 40px", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: -4 }}>tum mein kitni hain?</div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        paisa plot<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

export const Cover20kCrore: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "300px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>₹20,000 salary se<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "34px 44px 44px" }}>
        <div style={{ fontWeight: 800, fontSize: 290, lineHeight: 0.95, letterSpacing: -14, whiteSpace: "nowrap" }}>₹25</div>
        <div style={{ fontWeight: 800, fontSize: 200, lineHeight: 0.95, letterSpacing: -10 }}>crore?</div>
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 66 }}>shuruaat sirf</div>
        <div style={{ fontWeight: 800, fontSize: 168, lineHeight: 0.9, letterSpacing: -8, whiteSpace: "nowrap" }}>₹3,000 se.</div>
      </div>
      <div style={{ border: `8px solid ${INK}`, borderRadius: 36, padding: "22px 40px", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: -4 }}>par ek sach bhi hai.</div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        paisa plot<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

export const CoverAmeer10: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "300px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>ameer log ki list<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "34px 44px 44px" }}>
        <div style={{ fontWeight: 600, fontSize: 70 }}>₹20 saal ka,</div>
        <div style={{ fontWeight: 800, fontSize: 230, lineHeight: 0.95, letterSpacing: -12, whiteSpace: "nowrap" }}>₹2 lakh</div>
        <div style={{ fontWeight: 600, fontSize: 70 }}>ka cover</div>
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 66 }}>aur baaki</div>
        <div style={{ fontWeight: 800, fontSize: 168, lineHeight: 0.9, letterSpacing: -8, whiteSpace: "nowrap" }}>9 cheezein.</div>
      </div>
      <div style={{ border: `8px solid ${INK}`, borderRadius: 36, padding: "22px 40px", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: -4 }}>tum kitni karte ho?</div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        paisa plot<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

export const CoverPomisLime: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "300px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>sarkari scheme<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "34px 44px 44px" }}>
        <div style={{ fontWeight: 600, fontSize: 70 }}>har mahine</div>
        <div style={{ fontWeight: 800, fontSize: 268, lineHeight: 0.95, letterSpacing: -12 }}>₹9,250</div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 200, lineHeight: 0.88, letterSpacing: -9 }}>5 saal tak.</div>
      <div style={{ border: `8px solid ${INK}`, borderRadius: 36, padding: "26px 40px", fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: -4 }}>
        kaunsi scheme
        <br />
        deti hai?
      </div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        paisa plot<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

export const CoverHafte52Rahul: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "300px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>52 hafte challenge<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "34px 44px 44px" }}>
        <div style={{ fontWeight: 600, fontSize: 70 }}>2027 mein</div>
        <div style={{ fontWeight: 800, fontSize: 196, lineHeight: 0.95, letterSpacing: -10 }}>₹1,37,800</div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 176, lineHeight: 0.9, letterSpacing: -8 }}>₹100 se shuru.</div>
      <div style={{ border: `8px solid ${INK}`, borderRadius: 36, padding: "26px 40px", fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: -4 }}>
        december mein
        <br />
        kaise bachoge?
      </div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        paisa plot<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

// Thank-you story, 31 Dec 2026: Facebook creator dashboard, last 30 days (1M views, 3,642 follows, 24,974 engagement).
export const StoryThanks1M: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, height: 1920, padding: "290px 0 300px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 44, letterSpacing: 1 }}>facebook pe, sirf 30 din mein<Dot size={14} ml={4} /></div>
      <div style={{ background: INK, color: LIME, borderRadius: 44, padding: "34px 44px 30px" }}>
        <div style={{ fontWeight: 800, fontSize: 250, lineHeight: 0.9, letterSpacing: -12, whiteSpace: "nowrap" }}>10 lakh</div>
        <div style={{ fontWeight: 800, fontSize: 96, lineHeight: 1, letterSpacing: -3, marginTop: 10 }}>views 🙏</div>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {[["3,642", "naye log jude"], ["24,974", "likes, comments, shares"]].map(([n, l]) => (
          <div key={n} style={{ flex: 1, border: `8px solid ${INK}`, borderRadius: 36, padding: "22px 26px" }}>
            <div style={{ fontWeight: 800, fontSize: 104, lineHeight: 0.95, letterSpacing: -5 }}>{n}</div>
            <div style={{ fontWeight: 700, fontSize: 36, lineHeight: 1.1, marginTop: 8 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ fontWeight: 800, fontSize: 112, lineHeight: 0.95, letterSpacing: -5 }}>thank you ❤️<br /><span style={{ whiteSpace: "nowrap" }}>paisa plot family</span></div>
      <div style={{ fontWeight: 700, fontSize: 46, lineHeight: 1.2 }}>2027 mein paise ki aur seedhi baatein. saath bane rehna.</div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>paisa plot<Dot size={20} ml={4} /></div>
    </div>
  </Page>
);

// Thank-you story with the user's own Facebook dashboard screenshot (31 Dec 2026).
export const StoryThanksShot: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, height: 1920, padding: "250px 0 250px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontWeight: 700, fontSize: 44 }}>sirf 13 din mein<Dot size={14} ml={4} /></div>
        <div style={{ fontWeight: 800, fontSize: 176, lineHeight: 0.9, letterSpacing: -8, marginTop: 14, whiteSpace: "nowrap", display: "flex", alignItems: "center" }}>1M views<Img src={staticFile("emoji/folded-hands-160.png")} style={{ width: 130, height: 130, verticalAlign: "-0.08em", marginLeft: 14 }} /></div>
      </div>
      <div style={{ width: 840, alignSelf: "center", background: "#fff", borderRadius: 40, border: `8px solid ${INK}`, overflow: "hidden", boxShadow: "16px 16px 0 #111", transform: "rotate(-1.5deg)" }}>
        <Img src={staticFile("stories/fb-dashboard-30d-blur.jpg")} style={{ width: "100%", display: "block" }} />
      </div>
      <div style={{ fontWeight: 800, fontSize: 104, lineHeight: 0.95, letterSpacing: -5 }}>thank you<Img src={staticFile("emoji/heart-160.png")} style={{ width: 100, height: 100, verticalAlign: "-0.08em", marginLeft: 14 }} /><br /><span style={{ whiteSpace: "nowrap" }}>paisa plot family</span></div>
      <div style={{ fontWeight: 700, fontSize: 46, lineHeight: 1.2 }}>2027 mein paise ki aur seedhi baatein. saath bane rehna.</div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>paisa plot<Dot size={20} ml={4} /></div>
    </div>
  </Page>
);

// ---- Links highlight (1 Jan 2027): cover + Facebook follow story. Apple emoji as images only.
const FB_ICON = (sz: number) => (
  <div style={{ width: sz, height: sz, borderRadius: sz * 0.22, background: LIME, color: INK, display: "flex", alignItems: "flex-end", justifyContent: "center", fontWeight: 800, fontSize: sz * 0.95, lineHeight: 0.8, overflow: "hidden", flexShrink: 0 }}>f</div>
);
export const HighlightCover: React.FC<{ emoji: string }> = ({ emoji }) => (
  <AbsoluteFill style={{ background: INK, alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 620, height: 620, borderRadius: 620, background: LIME, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 340, height: 340 }} />
    </div>
  </AbsoluteFill>
);
export const HighlightLinksCover: React.FC = () => <HighlightCover emoji="link" />;
export const StoryFacebookFollow: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "260px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>the paisa plot<Dot size={14} ml={4} /> ab facebook pe</div>
      <div style={{ background: INK, color: LIME, borderRadius: 40, padding: "40px 44px 46px", display: "flex", alignItems: "center", gap: 36 }}>
        {FB_ICON(190)}
        <div>
          <div style={{ fontWeight: 600, fontSize: 64 }}>follow karo</div>
          <div style={{ fontWeight: 800, fontSize: 122, lineHeight: 0.95, letterSpacing: -6 }}>Facebook</div>
        </div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 70, lineHeight: 1.12, letterSpacing: -2 }}>
        <div>✓ roz nayi reels</div>
        <div>✓ paison ki kaam ki baatein</div>
        <div>✓ free, bas follow</div>
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 64, marginBottom: 22, display: "flex", alignItems: "center", gap: 16 }}>
          <Img src={staticFile("emoji/point-down.png")} style={{ width: 72, height: 72 }} />yahan tap karo
        </div>
        <div style={{ border: `8px dashed ${INK}`, borderRadius: 36, height: 190, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 60, letterSpacing: -1 }}>
          Paisa Plot on Facebook
        </div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
        follow karo<Dot size={20} ml={4} />
      </div>
    </div>
  </Page>
);

// ---- Links highlight: what you get on Telegram (free PDFs), with room for the link sticker.
const PDFS = ["52-week-savings-chart-2027", "paisa-plot-step-up-sip-chart", "paisa-plot-15k-side-hustle-guide", "paisa-plot-rich-list-10", "paisa-plot-pmegp-guide", "paisa-plot-network-guide"];
export const StoryTelegramPdfs: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "240px 0 300px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ fontWeight: 800, fontSize: 100, lineHeight: 0.92, letterSpacing: -5 }}>9+ free PDF<br />Telegram pe<Dot size={22} ml={4} /></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
        {PDFS.map((f, i) => (
          <div key={f} style={{ height: 285, borderRadius: 18, overflow: "hidden", border: `5px solid ${INK}`, background: "#fff", transform: `rotate(${[-2, 1.5, -1, 1, -1.5, 2][i]}deg)` }}>
            <Img src={staticFile(`stories/pdfs/${f}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%" }} />
          </div>
        ))}
      </div>
      <div style={{ fontWeight: 800, fontSize: 54, lineHeight: 1.15, letterSpacing: -1 }}>
        <div>✓ saving charts 2027</div>
        <div>✓ SIP chart, side hustle guide</div>
        <div>✓ har reel ki PDF, free</div>
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 60, marginBottom: 20, display: "flex", alignItems: "center", gap: 16 }}>
          <Img src={staticFile("emoji/point-down.png")} style={{ width: 68, height: 68 }} />tap karke join karo
        </div>
        <div style={{ border: `8px dashed ${INK}`, borderRadius: 36, height: 180, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 60, letterSpacing: -1 }}>
          Join Telegram
        </div>
      </div>
    </div>
  </Page>
);

/** Business Decoded EP 1 cover (Ambani vs Parle-G). Lime grid look, real photos. */
export const CoverBd01Lime: React.FC = () => (
  <Page w={1080} h={1920}>
    <div style={{ width: 920, display: "flex", flexDirection: "column", height: 1920, padding: "290px 0 290px", boxSizing: "border-box", justifyContent: "space-between" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontWeight: 700, fontSize: 42, letterSpacing: 2 }}>business decoded<Dot size={13} ml={4} /></div>
        <div style={{ background: INK, color: LIME, fontWeight: 800, fontSize: 38, padding: "12px 28px", borderRadius: 999 }}>EP 1</div>
      </div>
      <div style={{ position: "relative", height: 640 }}>
        <div style={{ position: "absolute", left: 0, top: 30, width: 520, height: 520, borderRadius: "50%", background: "#EDEDE6", overflow: "hidden", border: `10px solid ${INK}`, boxSizing: "border-box" }}>
          <Img src={staticFile("reels/pp-bd01-parleg/img/ambani-ril.png")} style={{ position: "absolute", left: -40, top: 30, width: 640, filter: "grayscale(1) contrast(1.12)" }} />
        </div>
        <Img src={staticFile("reels/pp-bd01-parleg/img/parleg.png")} style={{ position: "absolute", right: -20, top: 120, width: 470, transform: "rotate(8deg)", filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.35))" }} />
        <div style={{ position: "absolute", left: 400, top: 440, width: 170, height: 170, borderRadius: "50%", background: INK, color: LIME, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 76, border: `8px solid ${LIME}` }}>vs</div>
      </div>
      <div style={{ fontWeight: 800, fontSize: 150, lineHeight: 0.9, letterSpacing: -7 }}>
        <div>Ambani</div>
        <div>vs Parle-G.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 0.86, letterSpacing: -5 }}>
          paisa
          <br />
          plot<Dot size={20} ml={4} />
        </div>
        <div style={{ background: INK, color: LIME, fontWeight: 800, fontSize: 46, padding: "18px 34px", borderRadius: 999 }}>₹5 ki jung, kaun jeetega?</div>
      </div>
    </div>
  </Page>
);
