// Business Decoded EP 1: 3 design frames (hook, number scene, end) for approval before the full reel (user, 2 Jan 2027).
// Look: premium editorial. Deep ink background with grain, ONE headline per frame, Inter Tight + Instrument Serif italic,
// one accent colour per side (Reliance red vs Parle yellow). No stamps, no pills, no stacked text.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";

const TIGHT = loadTight("normal", { weights: ["500", "700", "800", "900"] }).fontFamily;
const SERIF = loadSerif("italic").fontFamily;
const INK = "#0A0D18", CREAM = "#F4EFE6", YEL = "#F7C325", RED = "#D7262F", MUTE = "rgba(244,239,230,0.55)";
const img = (n: string) => staticFile(`reels/pp-bd01-parleg/img/${n}`);

/** Film grain + vignette so flat colour reads as premium, not template. */
const Grain: React.FC<{ o?: number }> = ({ o = 0.09 }) => (
  <>
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: o, mixBlendMode: "overlay" }}>
      <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" /></filter>
      <rect width="100%" height="100%" filter="url(#n)" />
    </svg>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)" }} />
  </>
);
/** Series mark: thin rule + tracked caps. Same on every frame. */
const Series: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div style={{ position: "absolute", top: 250, left: 90, right: 150, display: "flex", alignItems: "center", gap: 18, fontFamily: TIGHT, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: dark ? INK : CREAM }}>
    <span>BUSINESS DECODED</span>
    <span style={{ flex: 1, height: 2, background: dark ? INK : CREAM, opacity: 0.35 }} />
    <span style={{ color: dark ? INK : YEL }}>EP 01</span>
  </div>
);
/** Subtitle: one line, lower third, the reference's size. */
const Sub: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 1440, left: 90, right: 150, display: "flex", justifyContent: "center" }}>
    <span style={{ fontFamily: TIGHT, fontWeight: 800, fontSize: 40, color: INK, background: CREAM, padding: "10px 22px", borderRadius: 4 }}>{text}</span>
  </div>
);

/* ---------- Frame 1: hook ---------- */
export const BD01Hook: React.FC = () => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    {/* two worlds split on a diagonal */}
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, #3A0A10 0%, ${RED} 100%)`, clipPath: "polygon(0 0, 100% 0, 100% 38%, 0 62%)" }} />
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(200deg, ${YEL} 0%, #B88400 100%)`, clipPath: "polygon(0 62%, 100% 38%, 100% 100%, 0 100%)" }} />
    <Img src={img("ambani.png")} style={{ position: "absolute", left: 20, top: 330, width: 600, WebkitMaskImage: "linear-gradient(180deg, #000 70%, transparent 98%)", maskImage: "linear-gradient(180deg, #000 70%, transparent 98%)", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.55))" }} />
    <Img src={img("parleg.png")} style={{ position: "absolute", right: 140, top: 930, width: 440, transform: "rotate(7deg)", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.45))" }} />
    <div style={{ position: "absolute", top: 560, left: 600, width: 330, textAlign: "center", fontFamily: SERIF, fontSize: 230, color: CREAM, lineHeight: 1, textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>vs</div>
    <Grain />
    <Series />
    {/* one headline, bottom, on the yellow */}
    <div style={{ position: "absolute", top: 1370, left: 90, right: 150 }}>
      <div style={{ fontFamily: SERIF, fontSize: 84, color: INK, lineHeight: 1 }}>Ambani ab</div>
      <div style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 112, color: INK, lineHeight: 0.95, letterSpacing: -3 }}>Parle-G ke peeche.</div>
    </div>
  </AbsoluteFill>
);

/* ---------- Frame 2: the number scene (cola trick vs biscuit) ---------- */
const Row: React.FC<{ top: number; logo: React.ReactNode; name: string; from: string; to: string; ok: boolean; note: string }> = ({ top, logo, name, from, to, ok, note }) => (
  <div style={{ position: "absolute", top, left: 90, right: 150 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <div style={{ width: 170, height: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{logo}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: TIGHT, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: MUTE }}>{name}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 6 }}>
          <span style={{ fontFamily: TIGHT, fontWeight: 800, fontSize: 84, color: MUTE, textDecoration: "line-through", textDecorationThickness: 6 }}>{from}</span>
          <span style={{ fontFamily: SERIF, fontSize: 70, color: MUTE }}>→</span>
          <span style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 130, color: ok ? CREAM : RED, letterSpacing: -4, lineHeight: 1 }}>{to}</span>
        </div>
      </div>
    </div>
    {/* bar: full price vs half */}
    <div style={{ marginTop: 22, height: 26, background: "rgba(244,239,230,0.12)", borderRadius: 13, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "50%", background: ok ? YEL : "transparent", border: ok ? "none" : `3px dashed ${RED}`, borderRadius: 13 }} />
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18, fontFamily: TIGHT, fontWeight: 700, fontSize: 36, color: ok ? YEL : RED }}>
      <Img src={staticFile(`emoji/${ok ? "check" : "cross"}.png`)} style={{ width: 44, height: 44 }} />{note}
    </div>
  </div>
);
export const BD01Number: React.FC = () => (
  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 80% 20%, rgba(215,38,47,0.22), rgba(0,0,0,0) 55%), radial-gradient(ellipse at 10% 85%, rgba(247,195,37,0.16), rgba(0,0,0,0) 55%)" }} />
    <Grain />
    <Series />
    <div style={{ position: "absolute", top: 330, left: 90, right: 150 }}>
      <div style={{ fontFamily: SERIF, fontSize: 80, color: CREAM, lineHeight: 1 }}>Purana formula:</div>
      <div style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 104, color: CREAM, lineHeight: 0.95, letterSpacing: -3 }}>aadhe daam.</div>
    </div>
    <Row top={620} name="CAMPA COLA" from="₹20" to="₹10" ok note="Cola mein chal gaya"
      logo={<Img src={img("campa-bottles.png")} style={{ height: 200 }} />} />
    <div style={{ position: "absolute", top: 1010, left: 90, right: 150, height: 2, background: "rgba(244,239,230,0.15)" }} />
    <Row top={1050} name="PARLE-G" from="₹5" to="₹2.5?" ok={false} note="Biscuit mein jagah hi nahi"
      logo={<Img src={img("parleg.png")} style={{ width: 170, transform: "rotate(-6deg)" }} />} />
    <Sub text="₹5 ke biscuit ko aur kitna sasta karoge?" />
  </AbsoluteFill>
);

/* ---------- Frame 3: end ---------- */
export const BD01End: React.FC = () => (
  <AbsoluteFill style={{ background: YEL, overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1000, background: INK, clipPath: "polygon(0 0, 100% 0, 100% 82%, 0 100%)" }} />
    <Grain o={0.08} />
    <Series />
    <div style={{ position: "absolute", top: 380, left: 90, right: 150 }}>
      <div style={{ fontFamily: SERIF, fontSize: 82, color: CREAM, lineHeight: 1 }}>Shelf khareedi ja sakti hai.</div>
      <div style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 118, color: YEL, lineHeight: 0.95, letterSpacing: -3, marginTop: 14 }}>Chai ka cup nahi.</div>
    </div>
    <Img src={img("parleg.png")} style={{ position: "absolute", left: 540, top: 760, width: 340, transform: "rotate(9deg)", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.5))" }} />
    {/* next episode card */}
    <div style={{ position: "absolute", top: 1140, left: 90, right: 150, background: INK, borderRadius: 28, padding: "38px 44px", boxShadow: "0 30px 60px rgba(0,0,0,0.25)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TIGHT, fontWeight: 700, fontSize: 26, letterSpacing: 5, color: MUTE }}>
        <span>EP 01 · DONE</span><span style={{ color: YEL }}>EP 02 · NEXT</span>
      </div>
      <div style={{ height: 8, background: "rgba(244,239,230,0.12)", borderRadius: 4, marginTop: 18 }}>
        <div style={{ width: "50%", height: "100%", background: YEL, borderRadius: 4 }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 30 }}>
        <span style={{ fontFamily: TIGHT, fontWeight: 900, fontSize: 64, color: CREAM, letterSpacing: -2 }}>Follow karo</span>
        <Img src={staticFile("emoji/bell.png")} style={{ width: 66, height: 66 }} />
      </div>
      <div style={{ fontFamily: TIGHT, fontWeight: 600, fontSize: 36, color: MUTE, marginTop: 6 }}>@the.paisa.plot</div>
    </div>
  </AbsoluteFill>
);
