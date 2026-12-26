// Template trials for the "doston ke beech smart" reel: 3 new looks, 7 s each, hook + fact #1, no voice.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DISPLAY, MONO, FONTS } from "../../fonts";
import { Sfx } from "../../motion";

const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 9) => Math.min(1.04, interpolate(f, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2)) }));
const LIME = "#D8FF3E", INK = "#121212";
export const OPT_FRAMES = 210;

const Coin: React.FC<{ f: number; size: number; spin?: boolean }> = ({ f, size, spin = true }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF1A8 0%, #E9B949 45%, #9C6B12 100%)", border: `${size * 0.05}px solid #7A520C`,
    boxShadow: "0 20px 50px rgba(0,0,0,0.45), inset 0 0 0 8px rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center",
    transform: spin ? `rotateY(${(f * 9) % 360}deg)` : "none", fontFamily: DISPLAY, fontSize: size * 0.5, color: "#6B4708" }}>₹1</div>
);

// ---------------- A: neon quiz show ----------------
export const OptQuiz: React.FC = () => {
  const f = useCurrentFrame();
  const Q = 66; // question starts
  const lock = 150, reveal = 168;
  const opts = ["₹0.50", "₹1.00", "₹1.11", "₹2.00"];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 40%, #3B1A7A 0%, #160A33 60%, #07031A 100%)", overflow: "hidden", fontFamily: FONTS.Montserrat }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: 540 - 120, top: -300, width: 240, height: 2200, transformOrigin: "50% 0%", transform: `rotate(${Math.sin((f + i * 40) / 30) * 35 + (i - 1.5) * 18}deg)`,
          background: "linear-gradient(rgba(255,255,255,0.18), rgba(255,255,255,0))", filter: "blur(18px)" }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1240, height: 420, background: "repeating-linear-gradient(90deg, rgba(216,255,62,0.12) 0 4px, transparent 4px 60px)", transform: "perspective(600px) rotateX(60deg)" }} />
      {/* hook */}
      {f < Q && (
        <div style={{ position: "absolute", top: 380, left: 90, right: 90, textAlign: "center" }}>
          <div style={{ display: "inline-block", fontWeight: 900, fontSize: 34, letterSpacing: 6, color: INK, background: LIME, padding: "10px 24px", borderRadius: 12, transform: `scale(${pop(f, 2)})` }}>SMART-O-METER</div>
          {["DOSTON KE BEECH", "SABSE SMART", "DIKHNA HAI?"].map((t, i) => (
            <div key={i} style={{ fontFamily: DISPLAY, fontSize: i === 1 ? 150 : 110, lineHeight: 1.05, color: i === 1 ? LIME : "#fff", marginTop: i === 0 ? 40 : 0, textShadow: "0 0 30px rgba(216,255,62,0.5)",
              opacity: e(f, 8 + i * 10), transform: `translateY(${(1 - e(f, 8 + i * 10)) * 60}px)` }}>{t}</div>
          ))}
          <div style={{ marginTop: 40, fontWeight: 800, fontSize: 40, color: "#fff", opacity: e(f, 44) }}>5 sawaal. Kitne sahi?</div>
        </div>
      )}
      {f >= Q && (
        <>
          <div style={{ position: "absolute", top: 300, left: 90, right: 90, textAlign: "center", opacity: e(f, Q) }}>
            <span style={{ fontWeight: 900, fontSize: 36, letterSpacing: 6, color: LIME }}>SAWAAL 1 / 5</span>
          </div>
          <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(f, Q + 2)})` }}><Coin f={f} size={230} /></div>
          <div style={{ position: "absolute", top: 660, left: 80, right: 80, padding: "26px 30px", borderRadius: 26, border: `4px solid ${LIME}`, background: "rgba(10,4,30,0.85)", textAlign: "center",
            fontWeight: 900, fontSize: 50, color: "#fff", lineHeight: 1.2, boxShadow: "0 0 40px rgba(216,255,62,0.35)", transform: `scaleX(${e(f, Q + 6, 10)})` }}>₹1 ka sikka banane mein kitna lagta hai?</div>
          <div style={{ position: "absolute", top: 900, left: 80, right: 80, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {opts.map((o, i) => {
              const right = i === 2;
              const bg = f >= reveal && right ? "#16C55A" : f >= lock && right ? "#F5A524" : "rgba(10,4,30,0.85)";
              return (
                <div key={o} style={{ height: 120, borderRadius: 60, border: "4px solid #fff", background: bg, display: "flex", alignItems: "center", gap: 20, padding: "0 34px",
                  fontWeight: 900, fontSize: 52, color: "#fff", opacity: e(f, Q + 16 + i * 5), transform: `translateX(${(1 - e(f, Q + 16 + i * 5)) * (i % 2 ? 80 : -80)}px) scale(${f >= reveal && right ? 1 + 0.06 * Math.sin((f - reveal) / 3) : 1})` }}>
                  <span style={{ color: LIME }}>{"ABCD"[i]}</span>{o}
                </div>
              );
            })}
          </div>
          {f >= reveal && (
            <div style={{ position: "absolute", top: 1200, left: 0, right: 0, textAlign: "center", transform: `scale(${pop(f, reveal)})` }}>
              <span style={{ fontWeight: 900, fontSize: 46, color: INK, background: LIME, padding: "12px 30px", borderRadius: 16 }}>SAHI! +1 SMART POINT 🧠</span>
            </div>
          )}
        </>
      )}
      <Sfx at={0} name="boom" volume={0.4} /><Sfx at={Q} name="whoosh" volume={0.3} /><Sfx at={Q + 16} name="tick" volume={0.25} /><Sfx at={lock} name="click" volume={0.35} /><Sfx at={reveal} name="ding" volume={0.4} />
    </AbsoluteFill>
  );
};

// ---------------- B: classified money file ----------------
export const OptFile: React.FC = () => {
  const f = useCurrentFrame();
  const P = 70;
  const type = (s: string, at: number, cps = 1.6) => s.slice(0, Math.max(0, Math.floor((f - at) * cps)));
  const bar = (at: number) => 1 - e(f, at, 10);
  return (
    <AbsoluteFill style={{ background: "#1B1A17", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 70, top: 260, width: 940, height: 1250, background: "#E8D9B5", borderRadius: 10, transform: `rotate(-1.5deg) translateY(${(1 - e(f, 0, 12)) * 300}px)`,
        boxShadow: "0 30px 80px rgba(0,0,0,0.6)", backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.035) 0 2px, transparent 2px 48px)" }}>
        <div style={{ position: "absolute", left: -2, top: -60, width: 320, height: 70, background: "#D9C79C", borderRadius: "14px 14px 0 0" }} />
        <div style={{ position: "absolute", left: 60, top: 50, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: "#5A4A2A", letterSpacing: 4 }}>PAISA PLOT · MONEY FILE</div>
        <div style={{ position: "absolute", right: 60, top: 46, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: "#B3261E", border: "4px solid #B3261E", padding: "2px 12px", transform: "rotate(3deg)" }}>{f < P ? "NO. 00" : "NO. 01"}</div>
        {f < P ? (
          <div style={{ position: "absolute", left: 60, right: 60, top: 190 }}>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 60, color: INK, lineHeight: 1.4, minHeight: 260 }}>{type("Doston ke beech sabse smart dikhna hai?", 8)}</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 132, lineHeight: 1.02, color: INK, marginTop: 40, opacity: e(f, 36) }}>5 BAATEIN JO<br />SIRF SMART LOG<br />JAANTE HAIN</div>
            <div style={{ position: "absolute", right: 0, top: 640, fontFamily: DISPLAY, fontSize: 96, color: "#B3261E", border: "8px solid #B3261E", padding: "6px 26px", transform: `rotate(-12deg) scale(${f >= 52 ? 1 + 1.5 * (1 - e(f, 52, 6)) : 0})`, opacity: 0.88 }}>TOP SECRET</div>
          </div>
        ) : (
          <div style={{ position: "absolute", left: 60, right: 60, top: 170 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
              <div style={{ transform: `scale(${pop(f, P + 4)})` }}><Coin f={f} size={260} spin={false} /></div>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, color: "#5A4A2A", lineHeight: 1.5 }}>SUBJECT:<br /><span style={{ color: INK, fontSize: 56 }}>₹1 ka sikka</span></div>
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 50, color: INK, marginTop: 90, lineHeight: 1.6 }}>
              Banane ka kharcha:{" "}
              <span style={{ position: "relative", display: "inline-block" }}>
                <span style={{ fontFamily: DISPLAY, fontSize: 200, color: "#B3261E", verticalAlign: "middle" }}>₹1.11</span>
                <span style={{ position: "absolute", inset: "-6px -10px", background: INK, transformOrigin: "100% 50%", transform: `scaleX(${bar(P + 34)})` }} />
              </span>
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 50, color: INK, marginTop: 50, lineHeight: 1.5 }}>
              Matlab har sikke par{" "}
              <span style={{ position: "relative", display: "inline-block" }}>sarkar ko ghaata<span style={{ position: "absolute", inset: "-4px -8px", background: INK, transformOrigin: "100% 50%", transform: `scaleX(${bar(P + 70)})` }} /></span>.
            </div>
            <div style={{ position: "absolute", right: 10, top: 760, fontFamily: DISPLAY, fontSize: 84, color: "#1E7B3A", border: "8px solid #1E7B3A", padding: "4px 22px", transform: `rotate(-10deg) scale(${f >= P + 100 ? 1 + 1.5 * (1 - e(f, P + 100, 6)) : 0})`, opacity: 0.9 }}>CONFIRMED</div>
            <div style={{ position: "absolute", left: 0, top: 960, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#5A4A2A", opacity: e(f, P + 104) }}>source: RTI reply, 2018</div>
          </div>
        )}
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(70% 55% at 50% 45%, transparent 55%, rgba(0,0,0,0.65) 100%)", pointerEvents: "none" }} />
      <Sfx at={0} name="whoosh" volume={0.3} /><Sfx at={8} name="tick" volume={0.2} /><Sfx at={52} name="impact" volume={0.4} /><Sfx at={P} name="rewind" volume={0.25} />
      <Sfx at={P + 34} name="glitch" volume={0.3} /><Sfx at={P + 70} name="glitch" volume={0.25} /><Sfx at={P + 100} name="impact" volume={0.4} />
    </AbsoluteFill>
  );
};

// ---------------- C: kinetic flash cuts ----------------
type Cut = { at: number; bg: string; fg: string; words: string; size: number };
const CUTS: Cut[] = [
  { at: 0, bg: INK, fg: "#fff", words: "DOSTON", size: 230 },
  { at: 9, bg: LIME, fg: INK, words: "KE BEECH", size: 200 },
  { at: 18, bg: "#fff", fg: INK, words: "SABSE", size: 230 },
  { at: 26, bg: INK, fg: LIME, words: "SMART?", size: 250 },
  { at: 40, bg: LIME, fg: INK, words: "5", size: 700 },
  { at: 52, bg: INK, fg: "#fff", words: "PAISE KI\nBAATEIN", size: 180 },
  { at: 68, bg: "#fff", fg: INK, words: "#1", size: 500 },
];
export const OptFlash: React.FC = () => {
  const f = useCurrentFrame();
  const P = 80;
  const cut = [...CUTS].reverse().find((c) => f >= c.at)!;
  const k = f - cut.at;
  const val = interpolate(f, [P + 40, P + 85], [1, 1.11], { ...C, easing: Easing.out(Easing.cubic) });
  if (f < P) {
    return (
      <AbsoluteFill style={{ background: cut.bg, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ fontFamily: DISPLAY, fontSize: cut.size, lineHeight: 0.95, color: cut.fg, textAlign: "center", whiteSpace: "pre-line", transform: `scale(${1.25 - 0.25 * Math.min(1, k / 4)}) rotate(${(cut.at % 2 ? -1 : 1) * 2}deg)` }}>{cut.words}</div>
        {CUTS.map((c, i) => <Sfx key={i} at={c.at} name={i === 4 ? "boom" : "click"} volume={i === 4 ? 0.45 : 0.3} />)}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${LIME}22 2px, transparent 2px)`, backgroundSize: "40px 40px", transform: `translateY(${-(f % 40)}px)` }} />
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 120, color: "#fff", transform: `translateX(${(1 - e(f, P, 8)) * -900}px)` }}>₹1 KA SIKKA</div>
      <div style={{ position: "absolute", top: 460, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 90, color: LIME, transform: `translateX(${(1 - e(f, P + 10, 8)) * 900}px)` }}>BANANE MEIN LAGTE HAIN</div>
      <div style={{ position: "absolute", top: 620, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(f, P + 18)})` }}><Coin f={f} size={260} /></div>
      <div style={{ position: "absolute", top: 940, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 330, lineHeight: 1, color: f >= P + 85 ? LIME : "#fff", opacity: e(f, P + 36, 4),
        transform: `scale(${f >= P + 85 ? 1 + 0.12 * (1 - e(f, P + 85, 8)) : 1})` }}>₹{val.toFixed(2)}</div>
      <div style={{ position: "absolute", top: 1300, left: 0, right: 0, textAlign: "center", opacity: e(f, P + 92) }}>
        <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 44, color: INK, background: LIME, padding: "10px 26px", borderRadius: 12 }}>har sikke par ghaata 😳</span>
      </div>
      <Sfx at={P} name="whoosh" volume={0.35} /><Sfx at={P + 10} name="whoosh" volume={0.3} /><Sfx at={P + 18} name="pop" volume={0.35} /><Sfx at={P + 40} name="rise" volume={0.3} /><Sfx at={P + 85} name="impact" volume={0.45} />
    </AbsoluteFill>
  );
};
