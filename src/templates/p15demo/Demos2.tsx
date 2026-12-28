// Round 2 look demos for pp-phone15k (hook only, real voice): D Glass Launch Film, E Investigation Board.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONTS, MONO } from "../../fonts";
import words from "../../../public/reels/pp-phone15k/captions.words.json";

export const DEMO2_FRAMES = 345;
const W = (i: number) => Math.round(words[i].start * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 14) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const back = (f: number, a: number, d = 12) => interpolate(f, [a - 2, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const LIME = "#D8FF3E";
const PHONE_AT = W(3), OTHERS_AT = W(16), YOU_AT = W(21);
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

const Voice: React.FC = () => (
  <>
    <Audio src={staticFile("reels/pp-phone15k/vo.wav")} volume={(f) => Math.min(1, Math.max(0, (DEMO2_FRAMES - f) / 10))} />
    <Audio src={staticFile("music/tension.wav")} volume={0.07} />
  </>
);

const Caps: React.FC<{ color: string; dim: string; font: string; weight?: number; top?: number; bg?: string }> = ({ color, dim, font, weight = 800, top = 1470, bg }) => {
  const f = useCurrentFrame();
  const s = f / 30;
  let i = words.findIndex((x) => x.start <= s && s < x.end + 0.15);
  if (i < 0) i = words.findIndex((x) => x.start > s) - 1;
  if (i < 0 || words[i].end + 0.5 < s) return null;
  const g = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 140, top, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 14, padding: bg ? "8px 18px" : 0, background: bg, borderRadius: 6 }}>
        {words.slice(g, g + 4).map((x, j) => (
          <span key={j} style={{ fontFamily: font, fontWeight: weight, fontSize: 50, color: g + j === i ? color : dim, textTransform: "uppercase", letterSpacing: 1 }}>{x.word.replace(/[.,!?…]+$/g, "")}</span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------ D: GLASS LAUNCH FILM ------------------------------ */
export const DemoGlass: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [2, 44], [0, 15000], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sweep = ((f * 14) % 2400) - 600;
  const ph = ease(f, PHONE_AT, 26);
  const you = f >= YOU_AT;
  const dim = interpolate(f, [OTHERS_AT, OTHERS_AT + 12], [0, 1], clamp) * (you ? 1 - ease(f, YOU_AT, 10) : 1);
  const level = you ? interpolate(f, [YOU_AT, YOU_AT + 50], [0, 0.78], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 0;
  const orbit = Math.sin(f / 40) * 12;
  const numTop = interpolate(ph, [0, 1], [640, 250]);
  const numScale = 1 - 0.45 * ph;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden", color: "#fff" }}>
      {/* studio floor glow + moving strip light */}
      <div style={{ position: "absolute", left: -200, right: -200, bottom: -300, height: 900, background: `radial-gradient(50% 50% at 50% 50%, ${you ? "rgba(216,255,62,0.16)" : "rgba(120,140,255,0.12)"}, transparent 70%)` }} />
      <div style={{ position: "absolute", top: -400, left: sweep, width: 160, height: 3000, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)", transform: "rotate(22deg)" }} />
      {/* number */}
      <div data-el="gl-num" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: numTop, textAlign: "center", transform: `scale(${numScale})`, transformOrigin: "50% 0%" }}>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 400, fontSize: 28, letterSpacing: 18, color: "rgba(255,255,255,0.55)" }}>EXTRA · KAMAAI</div>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 400, fontSize: 210, letterSpacing: -6, lineHeight: 1.05, backgroundImage: `linear-gradient(100deg, #8D8D96 0%, #FFFFFF ${30 + ((f * 2) % 60)}%, #8D8D96 100%)`, WebkitBackgroundClip: "text", color: "transparent" }}>{inr(n)}</div>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 600, fontSize: 30, letterSpacing: 22, color: LIME, opacity: ease(f, W(1), 12) }}>HAR MAHINE</div>
      </div>
      {/* glass phone */}
      {f >= PHONE_AT - 2 ? (
        <div style={{ position: "absolute", left: 0, right: 80, top: 640, display: "flex", justifyContent: "center", perspective: 2200 }}>
          <div data-el="gl-phone" data-kind="content" style={{ position: "relative", width: 420, height: 800, borderRadius: 64, transform: `translateY(${(1 - ph) * 600}px) rotateY(${orbit - 14 * (1 - ph)}deg) rotateX(8deg)`, opacity: ph }}>
            {/* dispersion rim */}
            <div style={{ position: "absolute", inset: -3, borderRadius: 67, background: "conic-gradient(from 0deg, #ff6b6b, #ffd93d, #6bff95, #6bc5ff, #b06bff, #ff6b6b)", opacity: 0.55, filter: "blur(2px)" }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: 64, background: "linear-gradient(150deg, rgba(255,255,255,0.22), rgba(255,255,255,0.04) 45%, rgba(255,255,255,0.12))", backdropFilter: "blur(18px)", border: "1px solid rgba(255,255,255,0.35)", overflow: "hidden" }}>
              {/* light inside: reels as glowing blobs */}
              {[0, 1, 2, 3].map((i) => {
                const y = 800 - ((f * 6 + i * 220) % 1000);
                const c = ["#FF5E7E", "#6C8CFF", "#00D1A0", "#FFC14D"][i];
                return <div key={i} style={{ position: "absolute", left: 60 + (i % 2) * 120, top: y, width: 240, height: 240, borderRadius: 240, background: c, filter: "blur(50px)", opacity: 0.75 * (1 - dim * 0.85) * (you ? 1 - ease(f, YOU_AT, 14) : 1) }} />;
              })}
              {/* lime liquid level when you earn */}
              {you ? (
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${level * 100}%`, background: `linear-gradient(180deg, rgba(216,255,62,0.85), rgba(160,210,30,0.55))`, boxShadow: `0 -10px 60px ${LIME}`, borderTop: "2px solid rgba(255,255,255,0.8)" }}>
                  <div style={{ position: "absolute", top: 18, left: 0, right: 0, textAlign: "center", fontFamily: FONTS.Inter, fontWeight: 600, fontSize: 64, color: "#0B0B0B", opacity: ease(f, YOU_AT + 30, 10) }}>+ ₹1,000</div>
                </div>
              ) : null}
              {/* specular streak */}
              <div style={{ position: "absolute", top: -200, left: -120 + ((f * 5) % 900), width: 70, height: 1400, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)", transform: "rotate(20deg)" }} />
            </div>
          </div>
        </div>
      ) : null}
      {/* thin labels */}
      {f >= OTHERS_AT ? (
        <div style={{ position: "absolute", left: 80, top: 520, fontFamily: FONTS.Inter, opacity: ease(f, OTHERS_AT) * (you ? 0.3 : 1) }}>
          <div style={{ fontSize: 22, letterSpacing: 12, color: "rgba(255,255,255,0.5)" }}>BAAKI LOG</div>
          <div style={{ fontSize: 46, fontWeight: 400, letterSpacing: 6 }}>DEKHTE HAIN</div>
        </div>
      ) : null}
      {you ? (
        <div style={{ position: "absolute", right: 150, top: 520, textAlign: "right", fontFamily: FONTS.Inter, opacity: ease(f, YOU_AT + 4) }}>
          <div style={{ fontSize: 22, letterSpacing: 12, color: LIME }}>TUM</div>
          <div style={{ fontSize: 46, fontWeight: 600, letterSpacing: 6, color: LIME }}>KAMAOGE</div>
        </div>
      ) : null}
      <Caps color="#FFFFFF" dim="rgba(255,255,255,0.35)" font={FONTS.Inter} weight={600} />
      <Voice />
    </AbsoluteFill>
  );
};

/* ---------------------------- E: INVESTIGATION BOARD ---------------------------- */
const Pin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x - 11, top: y - 11, width: 22, height: 22, borderRadius: 22, background: "radial-gradient(circle at 35% 35%, #FF7A7A, #B3141A)", boxShadow: "0 4px 6px rgba(0,0,0,0.5)", zIndex: 5 }} />
);
const Stamp: React.FC<{ text: string; f: number; at: number; color?: string; rot?: number; size?: number }> = ({ text, f, at, color = "#D7262E", rot = -8, size = 64 }) => {
  if (f < at - 1) return null;
  const k = interpolate(f, [at - 1, at + 5], [2.4, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <div style={{ display: "inline-block", fontFamily: MONO, fontWeight: 800, fontSize: size, color, border: `6px solid ${color}`, padding: "2px 18px", borderRadius: 8, transform: `rotate(${rot}deg) scale(${k})`, opacity: interpolate(f, [at - 1, at + 3], [0, 0.9], clamp), mixBlendMode: "multiply" }}>{text}</div>;
};

export const DemoCase: React.FC = () => {
  const f = useCurrentFrame();
  const you = f >= YOU_AT;
  const n = interpolate(f, [8, 40], [0, 15000], { ...clamp, easing: Easing.out(Easing.cubic) });
  const secs = 3 * 3600 + Math.floor(f / 30) * 37 + 12 * 60;
  const camX = interpolate(f, [0, PHONE_AT, OTHERS_AT, YOU_AT, DEMO2_FRAMES], [0, -20, 30, -10, 0], clamp);
  const camS = interpolate(f, [0, PHONE_AT, YOU_AT, DEMO2_FRAMES], [1.04, 1, 1, 1.05], clamp);
  const str = (a: number) => interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#2A2420", overflow: "hidden" }}>
      {/* cork texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(0,0,0,0.25) 1px, transparent 1.5px), radial-gradient(rgba(255,220,170,0.06) 1px, transparent 1.5px)", backgroundSize: "9px 9px, 13px 13px", backgroundPosition: "0 0, 4px 6px" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(70% 55% at 50% 45%, rgba(255,210,150,0.10), rgba(0,0,0,0.55))" }} />
      {/* header */}
      <div style={{ position: "absolute", left: 60, right: 140, top: 236, display: "flex", justifyContent: "space-between", fontFamily: MONO, color: "#E9DFC9", fontSize: 24, letterSpacing: 3 }}>
        <span>CASE FILE #15000</span>
        <span style={{ color: "#FF6A6A" }}>⏱ {String(Math.floor(secs / 3600)).padStart(2, "0")}:{String(Math.floor((secs % 3600) / 60)).padStart(2, "0")}:{String(secs % 60).padStart(2, "0")}</span>
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${camX}px) scale(${camS})` }}>
        {/* manila folder with the number */}
        <div data-el="cs-folder" data-kind="content" style={{ position: "absolute", left: 90, top: 300, width: 760, height: 300, background: "linear-gradient(180deg,#E8C98E,#D8B577)", borderRadius: 10, boxShadow: "0 18px 30px rgba(0,0,0,0.45)", transform: `rotate(-1.5deg) translateY(${(1 - ease(f, 0, 12)) * -400}px)`, padding: "26px 34px", boxSizing: "border-box" }}>
          <div style={{ position: "absolute", left: 30, top: -34, width: 220, height: 40, background: "#E8C98E", borderRadius: "10px 10px 0 0" }} />
          <div style={{ fontFamily: MONO, fontSize: 24, color: "#6A5432", letterSpacing: 4 }}>SAWAL: KAHAN SE?</div>
          <div style={{ fontFamily: FONTS.Montserrat, fontWeight: 900, fontSize: 150, color: "#2A2016", lineHeight: 1.05, letterSpacing: -4 }}>{inr(n)}</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#2A2016" }}>HAR MAHINE</div>
          <div style={{ position: "absolute", right: 24, top: 200 }}><Stamp text="CASE OPEN" f={f} at={W(1)} size={44} rot={10} /></div>
        </div>
        {/* polaroid: phone evidence */}
        {f >= PHONE_AT - 1 ? (
          <div data-el="cs-polaroid" data-kind="content" style={{ position: "absolute", left: 110, top: 700, width: 330, height: 430, background: "#F4F1EA", padding: "18px 18px 70px", boxSizing: "border-box", boxShadow: "0 16px 26px rgba(0,0,0,0.5)", transform: `rotate(-6deg) scale(${back(f, PHONE_AT)})` }}>
            <div style={{ width: "100%", height: "100%", background: "linear-gradient(160deg,#FF5E7E,#6C5CE7)", position: "relative", overflow: "hidden", filter: f >= OTHERS_AT && !you ? "grayscale(0.85)" : "none" }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 20, right: 20, top: 20 + ((i * 110 + f * 4) % 330), height: 90, borderRadius: 10, background: "rgba(255,255,255,0.25)" }} />)}
              <div style={{ position: "absolute", right: 10, bottom: 10, fontSize: 32 }}>▶</div>
            </div>
            <div style={{ position: "absolute", left: 18, bottom: 14, fontFamily: "'Comic Sans MS', cursive", fontSize: 28, color: "#222" }}>Evidence A: reels, 3 ghante/din</div>
            <Pin x={165} y={6} />
          </div>
        ) : null}
        {/* note: baaki log */}
        {f >= OTHERS_AT - 1 ? (
          <div data-el="cs-note" data-kind="content" style={{ position: "absolute", left: 500, top: 720, width: 330, height: 260, background: "#FFF3A6", padding: 24, boxSizing: "border-box", boxShadow: "0 14px 22px rgba(0,0,0,0.45)", transform: `rotate(4deg) scale(${back(f, OTHERS_AT)})`, fontFamily: MONO, color: "#333" }}>
            <div style={{ fontSize: 26, letterSpacing: 3 }}>BAAKI LOG</div>
            <div style={{ fontSize: 46, fontWeight: 800, marginTop: 10 }}>👀 DEKHTE</div>
            <div style={{ fontSize: 40, fontWeight: 800, marginTop: 10, color: "#B3141A", textDecoration: "line-through" }}>kamaai ₹0</div>
            <Pin x={165} y={4} />
          </div>
        ) : null}
        {/* receipt: tum */}
        {you ? (
          <div data-el="cs-receipt" data-kind="content" style={{ position: "absolute", left: 480, top: 1010, width: 360, background: "#FFFFFF", boxShadow: "0 14px 22px rgba(0,0,0,0.45)", transform: "rotate(-3deg)", overflow: "hidden", height: interpolate(f, [YOU_AT, YOU_AT + 24], [0, 380], clamp), fontFamily: MONO, color: "#111" }}>
            <div style={{ padding: "22px 24px" }}>
              <div style={{ fontSize: 22, letterSpacing: 3, color: "#666" }}>PAYMENT RECEIVED</div>
              <div style={{ fontSize: 26, marginTop: 6 }}>Reel edit · Order #001</div>
              <div style={{ borderTop: "2px dashed #bbb", margin: "16px 0" }} />
              <div style={{ fontSize: 70, fontWeight: 800 }}>+₹1,000</div>
              <div style={{ fontSize: 24, color: "#666", marginTop: 6 }}>TUM · KAMAOGE</div>
            </div>
            <Pin x={180} y={10} />
          </div>
        ) : null}
        {/* red strings */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {f >= OTHERS_AT ? <line x1={275} y1={710} x2={275 + (665 - 275) * str(OTHERS_AT)} y2={710 + (730 - 710) * str(OTHERS_AT)} stroke="#D7262E" strokeWidth={4} /> : null}
          {you ? <line x1={665} y1={730} x2={665 - 5 * str(YOU_AT + 6)} y2={730 + (1020 - 730) * str(YOU_AT + 6)} stroke="#D7262E" strokeWidth={4} /> : null}
        </svg>
        {/* sealed jugaad file */}
        {f >= W(21) + 30 ? (
          <div style={{ position: "absolute", left: 100, top: 1200, transform: `rotate(-2deg) scale(${back(f, W(21) + 30)})`, background: "#3B3631", border: "2px solid #6E655B", padding: "16px 22px", fontFamily: MONO, color: "#E9DFC9", fontSize: 26, letterSpacing: 1 }}>🔒 JUGAAD · SEALED</div>
        ) : null}
      </div>
      <Caps color="#FFFFFF" dim="rgba(233,223,201,0.55)" font={MONO} weight={800} top={1470} bg="rgba(0,0,0,0.55)" />
      <Voice />
    </AbsoluteFill>
  );
};
