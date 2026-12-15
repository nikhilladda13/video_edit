// Paisa Plot style frames: the same key moment of EP 01 in three premium looks.
// Render with `npm run page -- ppsf out/paisa-plot/style`.
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTS, SERIF } from "../fonts";

const SANS = FONTS.Bricolage;
const UI = FONTS.Inter;

type Look = {
  bg: React.ReactNode;
  text: string;
  sub: string;
  accent: string;
  serifColor: string;
  phoneFrame: string;
  screen: string;
  screenText: string;
  cardShadow: string;
  pillBg: string;
  pillText: string;
  highlight?: "marker" | "glow";
};

const Grain: React.FC<{ opacity: number; blend: "multiply" | "screen" | "overlay" }> = ({ opacity, blend }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity, mixBlendMode: blend }}>
    <filter id="g">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed={3} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#g)" />
  </svg>
);

const Phone: React.FC<{ L: Look }> = ({ L }) => (
  <div style={{ perspective: 1800 }}>
    <div
      style={{
        width: 470,
        height: 940,
        borderRadius: 78,
        padding: 14,
        background: L.phoneFrame,
        boxShadow: L.cardShadow,
        transform: "rotateY(-16deg) rotateX(7deg) rotateZ(2deg)",
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: 66, background: L.screen, overflow: "hidden", position: "relative", fontFamily: UI, color: L.screenText }}>
        <div style={{ position: "absolute", top: 18, left: "50%", marginLeft: -62, width: 124, height: 36, borderRadius: 20, background: "#000" }} />
        <div style={{ padding: "90px 36px 0" }}>
          <div style={{ fontSize: 22, opacity: 0.55, fontWeight: 600 }}>Savings account · Rohan</div>
          <div style={{ fontSize: 22, opacity: 0.55, fontWeight: 600, marginTop: 34 }}>Available balance</div>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -4, marginTop: 4 }}>₹800</div>
          <div style={{ height: 1, background: "currentColor", opacity: 0.12, margin: "26px 0" }} />
          {[
            ["Rent", "−₹11,000"],
            ["Sent home", "−₹8,000"],
            ["Phone EMI", "−₹4,500"],
            ["Swiggy", "−₹486"],
          ].map(([a, b]) => (
            <div key={a} style={{ display: "flex", justifyContent: "space-between", fontSize: 25, fontWeight: 600, padding: "12px 0" }}>
              <span style={{ opacity: 0.75 }}>{a}</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 18,
            right: 18,
            bottom: 60,
            borderRadius: 34,
            padding: "22px 24px",
            background: "rgba(20,22,20,0.78)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.18)",
            color: "#fff",
            boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
          }}
        >
          <div style={{ fontSize: 19, opacity: 0.7, fontWeight: 700, letterSpacing: 1 }}>QUICKLOAN · now</div>
          <div style={{ fontSize: 25, fontWeight: 800, marginTop: 6 }}>Congratulations Rohan!</div>
          <div style={{ fontSize: 23, marginTop: 4 }}>
            ₹2,00,000 pre-approved. <span style={{ filter: "blur(6px)" }}>Claim in 1 click now</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Frame: React.FC<{ L: Look; name: string }> = ({ L, name }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    {L.bg}
    {/* top label */}
    <div style={{ position: "absolute", top: 250, left: 70, right: 130, display: "flex", justifyContent: "space-between", fontFamily: UI, fontSize: 24, fontWeight: 600, letterSpacing: 4, color: L.sub }}>
      <span>PAISA PLOT</span>
      <span>EP 01 · ROHAN</span>
    </div>
    <div style={{ position: "absolute", top: 290, left: 70, width: 880, height: 2, background: L.sub, opacity: 0.35 }}>
      <div style={{ width: "38%", height: "100%", background: L.accent }} />
    </div>
    {/* headline */}
    <div style={{ position: "absolute", top: 360, left: 70, width: 880, color: L.text }}>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 64, letterSpacing: -2 }}>5 din mein</div>
      <div style={{ position: "relative", display: "inline-block", marginTop: 4 }}>
        {L.highlight === "marker" ? (
          <div style={{ position: "absolute", left: -14, right: -18, top: 52, bottom: 14, background: L.accent, transform: "skewX(-8deg) rotate(-1.5deg)", borderRadius: 10 }} />
        ) : null}
        <div
          style={{
            position: "relative",
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 200,
            letterSpacing: -10,
            lineHeight: 1,
            color: L.highlight === "glow" ? L.accent : L.text,
            textShadow: L.highlight === "glow" ? `0 0 60px ${L.accent}55` : undefined,
          }}
        >
          ₹32,000
        </div>
      </div>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 150, letterSpacing: -4, lineHeight: 0.95, color: L.serifColor, marginTop: 6 }}>khatam.</div>
    </div>
    {/* phone */}
    <div style={{ position: "absolute", top: 820, right: 120, transform: "scale(0.8)", transformOrigin: "top right" }}>
      <Phone L={L} />
    </div>
    {/* side note */}
    <div style={{ position: "absolute", top: 960, left: 70, width: 400, fontFamily: UI, color: L.text }}>
      <div style={{ fontSize: 22, letterSpacing: 4, fontWeight: 700, color: L.sub }}>11:47 PM</div>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 56, lineHeight: 1.05, marginTop: 14 }}>
        aur tabhi
        <br />
        ek message
        <br />
        aaya...
      </div>
    </div>
    {/* subtitle */}
    <div style={{ position: "absolute", top: 1330, left: 70, width: 400, lineHeight: 1.6 }}>
      <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", background: L.pillBg, color: L.pillText, padding: "10px 24px", borderRadius: 16 }}>
        paanch din. battees hazaar. khatam.
      </span>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: UI, fontSize: 26, color: "#888", letterSpacing: 6 }}>{name}</div>
  </AbsoluteFill>
);

const midnight: Look = {
  bg: (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(170deg, #0D110C 0%, #07090A 55%, #030404 100%)" }} />
      <div style={{ position: "absolute", width: 900, height: 900, left: -300, top: 120, borderRadius: "50%", background: "#D8FF3E", opacity: 0.16, filter: "blur(160px)" }} />
      <div style={{ position: "absolute", width: 700, height: 700, right: -250, top: 1000, borderRadius: "50%", background: "#3EFFB0", opacity: 0.1, filter: "blur(150px)" }} />
      <Grain opacity={0.09} blend="screen" />
    </>
  ),
  text: "#F5F5F0",
  sub: "#8D9286",
  accent: "#D8FF3E",
  serifColor: "#F5F5F0",
  phoneFrame: "linear-gradient(145deg, #3A3D38, #121412 40%, #2A2D28)",
  screen: "linear-gradient(180deg, #121510 0%, #0A0C09 100%)",
  screenText: "#F2F5EA",
  cardShadow: "0 80px 160px rgba(0,0,0,0.8), 0 0 120px rgba(216,255,62,0.12)",
  pillBg: "rgba(255,255,255,0.08)",
  pillText: "#F5F5F0",
  highlight: "glow",
};

const paper: Look = {
  bg: (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(175deg, #F6F2E9 0%, #EEE8DA 100%)" }} />
      <div style={{ position: "absolute", width: 800, height: 800, right: -260, top: -200, borderRadius: "50%", background: "#D8FF3E", opacity: 0.35, filter: "blur(170px)" }} />
      <Grain opacity={0.16} blend="multiply" />
    </>
  ),
  text: "#111111",
  sub: "#7A7468",
  accent: "#D8FF3E",
  serifColor: "#111111",
  phoneFrame: "linear-gradient(145deg, #2B2B2B, #0E0E0E 45%, #262626)",
  screen: "linear-gradient(180deg, #16181A 0%, #0B0C0D 100%)",
  screenText: "#F4F4F0",
  cardShadow: "0 70px 120px rgba(60,50,30,0.35), 0 20px 40px rgba(60,50,30,0.2)",
  pillBg: "#111111",
  pillText: "#F6F2E9",
  highlight: "marker",
};

const forest: Look = {
  bg: (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(165deg, #12392A 0%, #0A2219 50%, #05120D 100%)" }} />
      <div style={{ position: "absolute", width: 900, height: 900, left: 300, top: -250, borderRadius: "50%", background: "#D8FF3E", opacity: 0.13, filter: "blur(170px)" }} />
      <Grain opacity={0.1} blend="screen" />
    </>
  ),
  text: "#F3EDE0",
  sub: "#93A89B",
  accent: "#D8FF3E",
  serifColor: "#D8FF3E",
  phoneFrame: "linear-gradient(145deg, #E9E4D8, #BDB6A6 45%, #F2EEE4)",
  screen: "linear-gradient(180deg, #F7F4EC 0%, #ECE7DB 100%)",
  screenText: "#10231A",
  cardShadow: "0 80px 160px rgba(0,0,0,0.6)",
  pillBg: "rgba(243,237,224,0.12)",
  pillText: "#F3EDE0",
};

export const SFMidnight: React.FC = () => <Frame L={midnight} name="A · MIDNIGHT LIME" />;
export const SFPaper: React.FC = () => <Frame L={paper} name="B · PAPER & LIME" />;
export const SFForest: React.FC = () => <Frame L={forest} name="C · FOREST & LIME" />;
