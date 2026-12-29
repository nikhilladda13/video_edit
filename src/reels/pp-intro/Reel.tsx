// Reel "pp-intro" (@the.paisa.plot): page intro, a beat-for-beat remake of the user's reference (editora.mov intro,
// 11 s): "A new beginning!" -> word wheel with a selection box -> "Introducing..." with gradient "Instagram" and a
// highlight -> the Instagram logo grows into the real profile card -> cursor taps Follow -> Following -> card zooms
// and blurs -> black, lime streaks, name, glow. Profile data = the real account (Windsor, 29 Dec 2026).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/BricolageGrotesque";
import { MusicBed, Sfx, CountUp } from "../../motion";

const FONT = loadFont("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] }).fontFamily;
/** The "Introducing..." slide types in slower (no freeze) so people can read it (user, 29 Dec 2026). */
const HOLD = 60;
/** Two more words in the wheel (user: Saving, Investing, Tax, Business, Stories, Paisa). */
const EXTRA = 14;
export const durationInFrames = 330 + HOLD + EXTRA;
const LIME = "#D8FF3E", INK = "#121212", PAPER = "#F2EEE4";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const inout = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const back = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
const IG_GRAD = "linear-gradient(90deg, #F58529 0%, #DD2A7B 45%, #8134AF 75%, #515BD4 100%)";

/** Letters fade in from blur, one after another (the reference's type-on). */
const Type: React.FC<{ text: string; at: number; per?: number; style?: React.CSSProperties; grad?: boolean }> = ({ text, at, per = 1, style, grad }) => {
  const f = useCurrentFrame();
  return (
    <span style={{ whiteSpace: "pre", ...style }}>
      {text.split("").map((c, i) => {
        const k = io(f, at + i * per, 7);
        return <span key={i} style={{ opacity: k, filter: `blur(${(1 - k) * 10}px)`, display: "inline-block", transform: `translateY(${(1 - k) * 8}px)`, ...(grad ? { backgroundImage: IG_GRAD, backgroundSize: `${text.length * 100}% 100%`, backgroundPosition: `${(i / Math.max(1, text.length - 1)) * 100}% 0`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" } : {}) }}>{c === " " ? "\u00A0" : c}</span>;
      })}
    </span>
  );
};
/** Out: soft blur + fade (the reference never hard-cuts). */
const blurOut = (f: number, a: number, d = 7) => { const k = inout(f, a, d); return { opacity: 1 - k, filter: `blur(${k * 16}px)` }; };

const BG: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(70% 45% at 50% 47%, #FFFDF7 0%, ${PAPER} 55%, #E4DFD3 100%)` }} />
);

// ---------- 1. "A new beginning!" (0-46)
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const spin = f * 9;
  return (
    <AbsoluteFill style={blurOut(f, 40)}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 905, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 88, letterSpacing: -2.5, color: INK }}>
        <Type text="Money, made simple" at={4} per={0.95} />
        <span style={{ display: "inline-block", color: INK, transform: `scale(${back(f, 24, 8)})`, transformOrigin: "50% 80%" }}>!</span>
        <span style={{ display: "inline-block", width: 18, height: 18, borderRadius: 18, background: LIME, border: `3px solid ${INK}`, marginLeft: 6, transform: `scale(${back(f, 26, 8)})`, verticalAlign: "top", marginTop: 8 }} />
      </div>
      {/* dot + dotted loader before the word types in */}
      <div style={{ position: "absolute", left: 300, top: 920, width: 20, height: 20, borderRadius: 20, background: LIME, border: `3px solid ${INK}`, transform: `scale(${back(f, 0, 6) * (1 - io(f, 6, 5))})` }} />
      <svg width={160} height={160} style={{ position: "absolute", left: 460, top: 870, opacity: 1 - io(f, 4, 6), transform: `rotate(${spin}deg)` }}>
        <circle cx={80} cy={80} r={60} fill="none" stroke={INK} strokeOpacity={0.25} strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- 2. word wheel (46-112)
const WORDS = ["Saving", "Investing", "Tax", "Business", "Stories", "Paisa"];
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f - 46;
  const pos = interpolate(t, [0, 14, 24, 34, 44, 54, 64], [-0.35, 0, 1, 2, 3, 4, 5], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const sel = 1 - io(f, 60, 6); // selection box only on the first word, like the reference
  return (
    <AbsoluteFill style={{ ...blurOut(f, 116), }}>
      <div style={{ opacity: io(f, 46, 6) }}>
        {WORDS.map((w, i) => {
          const d = i - pos;
          const ad = Math.min(1.4, Math.abs(d));
          return (
            <div key={w} style={{ position: "absolute", left: 0, width: 1080, top: 905 + d * 112, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 100 - Math.min(1, ad) * 22, letterSpacing: -2.5, lineHeight: "110px", color: INK, opacity: Math.max(0, 1 - ad * 0.72), filter: `blur(${Math.min(1, ad) * 5}px)` }}>
              {w}
            </div>
          );
        })}
        {/* selection box with handles */}
        <div style={{ position: "absolute", left: 540 - 205, top: 898, width: 410, height: 124, border: `2px solid ${INK}`, borderRadius: 4, opacity: sel * io(f, 50, 5), transform: `scale(${0.9 + 0.1 * io(f, 50, 6)})` }}>
          {[[-6, -6], [400, -6], [-6, 114], [400, 114]].map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x, top: y, width: 10, height: 10, background: "#fff", border: `2px solid ${INK}` }} />)}
        </div>
        <div style={{ position: "absolute", left: 250, top: 952, width: 20, height: 20, borderRadius: 20, background: LIME, border: `3px solid ${INK}` }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3. "Introducing ..." (112-168)
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const L: React.CSSProperties = { display: "block", fontFamily: FONT, fontWeight: 700, fontSize: 70, letterSpacing: -2, lineHeight: "84px", color: INK };
  const hi = io(f, 196, 12);
  const keepIg = f >= 160 + HOLD; // the word "Instagram" stays and turns into the logo
  const others = blurOut(f, 160 + HOLD, 6);
  const igK = inout(f, 162 + HOLD, 8);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 790, textAlign: "center", transform: `scale(${interpolate(f, [110, 220], [0.97, 1.04], clamp)})` }}>
        <span style={{ ...L, ...others }}><Type text="Introducing our" at={112} per={1.3} /></span>
        <span style={L}>
          <span style={{ display: "inline-block", opacity: keepIg ? 1 - igK : 1, transform: `scale(${1 - igK * 0.6})`, filter: `blur(${igK * 6}px)` }}><Type text="Instagram" at={134} per={1.4} grad /></span>
          <span style={others}><Type text=" page" at={148} per={1.4} /></span>
        </span>
        <span style={{ ...L, ...others }}><Type text="where every rupee" at={158} per={1.2} /></span>
        <span style={{ ...L, ...others }}>
          <span style={{ position: "relative", display: "inline-block" }}>
            <span style={{ position: "absolute", left: -10, right: -10, top: 8, bottom: 4, background: LIME, borderRadius: 12, transformOrigin: "left", transform: `scaleX(${hi})` }} />
            <span style={{ position: "relative" }}><Type text="becomes a story" at={180} per={1.1} /></span>
          </span>
          <Type text="." at={197} />
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4. logo -> real profile card -> follow (166-262)
const IgLogo: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s, height: s, borderRadius: s * 0.28, background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 30px rgba(0,0,0,0.25)" }}>
    <div style={{ width: s * 0.62, height: s * 0.62, borderRadius: s * 0.19, border: `${s * 0.065}px solid #fff`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: s * 0.27, height: s * 0.27, borderRadius: s, border: `${s * 0.065}px solid #fff` }} />
      <div style={{ position: "absolute", right: s * 0.05, top: s * 0.05, width: s * 0.07, height: s * 0.07, borderRadius: s, background: "#fff" }} />
    </div>
  </div>
);
const Emo: React.FC<{ n: string }> = ({ n }) => <Img src={staticFile(`emoji/${n}.png`)} style={{ width: 30, height: 30, verticalAlign: "-5px", marginLeft: 8 }} />;
const CLICK = 228;
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const logo = back(f, 164, 10);
  const box = inout(f, 172, 12);              // dark box appears around the logo
  const wide = inout(f, 186, 12);             // box widens into the card
  const content = io(f, 192, 10);
  const zoom = inout(f, 240, 14);             // after the follow, the card zooms and blurs (reference)
  const out = inout(f, 252, 8);
  const W = interpolate(wide, [0, 1], [420, 940]) , H = interpolate(wide, [0, 1], [300, 600]);
  const following = f >= CLICK;
  const press = interpolate(f, [CLICK - 3, CLICK, CLICK + 4], [1, 0.93, 1], clamp);
  const cx = interpolate(f, [204, CLICK - 2], [860, 300], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cy = interpolate(f, [204, CLICK - 2], [1500, 1112], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const ring = io(f, CLICK, 14);
  const stat = (n: number, label: string, at: number) => (
    <div style={{ textAlign: "left" }}>
      <div style={{ fontWeight: 700, fontSize: 36 }}><CountUp to={n} at={at} dur={22} /></div>
      <div style={{ fontWeight: 500, fontSize: 26, color: "#E6E6E6" }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: 1 - out, filter: `blur(${out * 14 + zoom * 3}px)` }}>
      <div style={{ position: "absolute", left: 540 - W / 2, top: 960 - H / 2, width: W, height: H, borderRadius: 34, background: "#0C0E12", opacity: box, transform: `scale(${(0.85 + 0.15 * box) * (1 + zoom * 0.18)})`, boxShadow: "0 30px 80px rgba(0,0,0,0.28)", overflow: "hidden", fontFamily: FONT, color: "#fff" }}>
        <div style={{ position: "absolute", inset: 0, padding: "38px 40px", opacity: content }}>
          <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
            <Img src={staticFile("brand/pp/profile.png")} style={{ width: 176, height: 176, borderRadius: 176, flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 800, fontSize: 40, letterSpacing: -0.5 }}>the.paisa.plot <span style={{ fontSize: 28 }}>⌄</span></div>
              <div style={{ fontWeight: 600, fontSize: 28, marginTop: 4 }}>Paisa Plot | Money Stories</div>
              <div style={{ display: "flex", gap: 52, marginTop: 14 }}>
                {stat(19, "posts", 196)}{stat(1793, "followers", 198)}{stat(6, "following", 200)}
              </div>
            </div>
          </div>
          <div style={{ fontWeight: 500, fontSize: 28, lineHeight: "41px", marginTop: 26, color: "#F2F2F2" }}>
            <div>Money, but make it a story<Emo n="book-open" /></div>
            <div>The real math behind every rupee<Emo n="abacus" /></div>
            <div>New episode every day at 7 PM<Emo n="clapper" /></div>
            <div style={{ color: "#8EA2FF", display: "flex", alignItems: "center", gap: 10 }}>
              <svg width={28} height={28} viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="#8EA2FF" strokeWidth={2.2} strokeLinecap="round" /></svg>
              www.youtube.com/@the.paisaplot
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 28 }}>
            <div style={{ flex: 1, height: 74, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 30, background: following ? LIME : "#4A5DF9", color: following ? INK : "#fff", transform: `scale(${press})`, boxShadow: following ? `0 0 0 ${ring * 16}px rgba(216,255,62,${0.55 * (1 - ring)})` : "none" }}>{following ? "Following" : "Follow"}</div>
            <div style={{ flex: 1, height: 74, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 30, background: "#2A2C33" }}>Message</div>
          </div>
        </div>
      </div>
      {/* the logo sits in the box, then fades as the card fills */}
      <div style={{ position: "absolute", left: 540 - 95, top: 960 - 95, transform: `scale(${logo * (1 - wide * 0.5)}) rotate(${(1 - logo) * -25 + (1 - box) * 0}deg)`, opacity: 1 - content }}><IgLogo s={190} /></div>
      {/* burst on the tap */}
      {f >= CLICK && f < CLICK + 14 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2, r = 60 + ring * 70;
        return <div key={i} style={{ position: "absolute", left: 330 + Math.cos(a) * r * 1.6 - 5, top: 1130 + Math.sin(a) * r * 0.6 - 5, width: 10, height: 10, borderRadius: 10, background: LIME, opacity: 1 - ring }} />;
      })}
      {f >= 204 && (
        <svg width={64} height={82} viewBox="0 0 24 30" style={{ position: "absolute", left: cx, top: cy, transform: `scale(${interpolate(f, [CLICK - 3, CLICK, CLICK + 4], [1, 0.85, 1], clamp)})`, opacity: io(f, 204, 5), filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
          <path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 17 L20 17 Z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

// ---------- 5. black end: streaks, name, glow (258-330)
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const k = io(f, 256, 6);
  const t = f - 262;
  const streak = (sign: number) => {
    const a = interpolate(t, [0, 22], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const len = interpolate(t, [0, 10, 22], [24, 120, 0], clamp);
    const ang = -30 + a * 200 * sign;
    const r = 10 + a * 140;
    return <div style={{ position: "absolute", left: 540 + Math.cos((ang * Math.PI) / 180) * r * sign - 7, top: 960 + Math.sin((ang * Math.PI) / 180) * r - len / 2, width: 14, height: len, borderRadius: 14, background: LIME, transform: `rotate(${ang + 20}deg)`, opacity: t < 0 ? 0 : 1 }} />;
  };
  const glow = io(f, 284, 26);
  return (
    <AbsoluteFill style={{ background: "#050505", opacity: k }}>
      <div style={{ position: "absolute", left: 180, top: -560, width: 900, height: 760, borderRadius: "50%", background: LIME, filter: "blur(150px)", opacity: 0.8 * glow }} />
      <div style={{ position: "absolute", right: -460, bottom: -360, width: 820, height: 1100, borderRadius: "50%", background: LIME, filter: "blur(160px)", opacity: 0.75 * glow }} />
      {t >= 0 && t < 24 && <>{streak(1)}{streak(-1)}</>}
      <Img src={staticFile("brand/pp/profile.png")} style={{ position: "absolute", left: 540 - 140, top: 600, width: 280, height: 280, borderRadius: 280, boxShadow: "0 0 60px rgba(216,255,62,0.35)", opacity: io(f, 276, 8), transform: `scale(${back(f, 276, 12)})` }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 935, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 84, letterSpacing: -2.5, color: "#fff" }}>
        <Type text="the paisa plot" at={280} per={0.9} /><Type text="." at={293} style={{ color: LIME }} />
      </div>
    </AbsoluteFill>
  );
};

const Mid: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {f >= 110 && f < 172 + HOLD && <S3 />}
      <Sequence from={HOLD} layout="none">
        <Late />
      </Sequence>
    </>
  );
};

const Late: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {f >= 162 && f < 262 && <S4 />}
      {f >= 254 && <S5 />}
    </>
  );
};

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <BG />
      {f < 48 && <S1 />}
      {f >= 44 && f < 126 && <S2 />}
      <Sequence from={EXTRA} layout="none">
        <Mid />
      </Sequence>
      <MusicBed src="music/pulse.wav" volume={0.35} total={durationInFrames} />
      {([[0, "pop"], [6, "tick"], [24, "pop"], [46, "whoosh"], [60, "tick"], [70, "tick"], [80, "tick"], [90, "tick"], [100, "tick"], [110, "ding"], [112, "whoosh"], [196, "pop"], [162, "whoosh"], [172, "pop"], [186, "whoosh"], [CLICK, "click"], [CLICK + 2, "ding"], [240, "whoosh"], [262, "riser"], [280, "rise"]] as const).map(([t, n], i) => (
        <Sfx key={i} at={t >= 160 ? t + HOLD + EXTRA : t >= 112 ? t + EXTRA : t} name={n} volume={0.35} />
      ))}
    </AbsoluteFill>
  );
};
