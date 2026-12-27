// Three 5-second hook looks for the bank cyber-attack reel, all with the 3D presenter image (no voice yet).
// A: news desk anchor. B: hacker HUD scan. C: halftone case file.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { FONTS } from "../../fonts";
import { MusicBed, Sfx } from "../../motion";

const ANTON = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const MONO = loadMono("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily;
const GROT = FONTS.Inter;
export const LOOK_FRAMES = 150;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.25) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2.2)) });
const BANKS = ["KOTAK", "BANK OF MAHARASHTRA", "PUNJAB & SIND", "INDIAN BANK", "BANK OF INDIA", "CSB BANK"];
const HOST = "presenter/host-3d.png"; // 700 x 2006
const RED = "#FF2D3D";

const Host: React.FC<{ t: number; w: number; left: number; top: number; filter?: string; flip?: boolean }> = ({ t, w, left, top, filter, flip }) => (
  <Img src={staticFile(HOST)} style={{ position: "absolute", left, top, width: w, transformOrigin: "50% 100%", transform: `scale(${flip ? -1 : 1}, ${1 + Math.sin(t * 2.1) * 0.005}) rotate(${Math.sin(t * 0.8) * 0.4}deg)`, filter }} />
);
const garble = (target: string, k: number, seed: number) =>
  target.split("").map((ch, i) => (/[0-9]/.test(ch) && k < 1 && (i / target.length) > k ? "0123456789"[Math.floor(Math.abs(Math.sin((seed + i) * 99 + Math.floor(k * 40))) * 10)] : ch)).join("");

// ---------------- A: NEWS DESK ----------------
export const LookNews: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const push = interpolate(t, [0, 5], [1, 1.06]);
  const crore = Math.round(interpolate(t, [2.4, 3.6], [0, 92], { ...C, easing: Easing.out(Easing.quad) }));
  return (
    <AbsoluteFill style={{ background: "#0A0F1E", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {/* studio wall */}
        <AbsoluteFill style={{ background: "linear-gradient(180deg,#101A36 0%,#0A0F1E 60%,#05070E 100%)" }} />
        <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, rgba(80,120,255,0.07) 0 2px, transparent 2px 90px)" }} />
        {/* big screen */}
        <div style={{ position: "absolute", left: 50, top: 300, width: 980, height: 560, borderRadius: 22, overflow: "hidden", background: "linear-gradient(135deg,#2A0710,#120308)", boxShadow: "0 0 0 6px #1B2442, 0 30px 80px rgba(0,0,0,0.6)", transform: `scale(${0.9 + 0.1 * e(t, 0.1, 0.4)})`, opacity: e(t, 0.1, 0.3) }}>
          <AbsoluteFill style={{ background: `radial-gradient(60% 60% at 30% 40%, rgba(255,45,61,${0.35 + 0.15 * Math.sin(t * 8)}), transparent 70%)` }} />
          <div style={{ position: "absolute", left: 50, top: 46, font: `400 40px ${ANTON}`, color: RED, letterSpacing: 4, opacity: 0.6 + 0.4 * Math.sin(t * 10) }}>● ALERT</div>
          <div style={{ position: "absolute", left: 50, top: 100, font: `400 150px ${ANTON}`, color: "#fff", lineHeight: 0.95, transform: `translateX(${(1 - e(t, 0.4)) * -80}px)` }}>CYBER<br /><span style={{ color: RED }}>ATTACK</span></div>
          <div style={{ position: "absolute", right: 46, top: 60, width: 380 }}>
            {BANKS.map((b, i) => (
              <div key={b} style={{ margin: "0 0 12px", padding: "10px 16px", borderRadius: 10, background: t > 0.9 + i * 0.18 ? RED : "rgba(255,255,255,0.08)", color: "#fff", font: `800 26px ${GROT}`, transform: `translateX(${(1 - e(t, 0.6 + i * 0.12)) * 120}px)`, opacity: e(t, 0.6 + i * 0.12) }}>{b}</div>
            ))}
          </div>
          {t > 2.3 && <div style={{ position: "absolute", left: 50, bottom: 40, font: `400 120px ${ANTON}`, color: "#fff", transform: `scale(${0.8 + 0.2 * pop(t, 2.3)})`, transformOrigin: "0 100%" }}>₹{crore} <span style={{ color: RED }}>CRORE</span></div>}
        </div>
        {/* anchor */}
        <Host t={t} w={820} left={140} top={880} />
        {/* desk */}
        <div style={{ position: "absolute", left: -40, right: -40, top: 1500, height: 420, background: "linear-gradient(180deg,#1C2850 0%,#0B1124 30%,#05070E 100%)", borderTop: "4px solid #3D6BFF" }} />
      </AbsoluteFill>
      {/* channel bug */}
      <div style={{ position: "absolute", left: 60, top: 170, display: "flex", gap: 10, alignItems: "center" }}>
        <div style={{ background: "#C6FF3D", color: "#111", font: `900 26px ${GROT}`, padding: "6px 12px", borderRadius: 8 }}>paisa plot.</div>
        <div style={{ background: RED, color: "#fff", font: `900 22px ${GROT}`, padding: "6px 10px", borderRadius: 8, opacity: 0.6 + 0.4 * Math.sin(t * 7) }}>● LIVE</div>
      </div>
      {/* lower third */}
      <div style={{ position: "absolute", left: 40, right: 40, top: 1560, transform: `translateX(${(1 - e(t, 0.5, 0.35)) * -1100}px)` }}>
        <div style={{ display: "inline-block", background: RED, color: "#fff", font: `400 44px ${ANTON}`, padding: "6px 22px", letterSpacing: 2 }}>BREAKING</div>
        <div style={{ background: "#fff", color: "#0A0F1E", font: `900 50px ${GROT}`, padding: "14px 22px", letterSpacing: -1 }}>11 din. 6 bank. Ek se ₹92 crore gayab.</div>
      </div>
      {/* ticker */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1700, height: 60, background: "#05070E", overflow: "hidden", borderTop: "2px solid #3D6BFF" }}>
        <div style={{ whiteSpace: "nowrap", font: `800 30px ${GROT}`, color: "#fff", lineHeight: "60px", transform: `translateX(${1080 - t * 260}px)` }}>
          BANK OF MAHARASHTRA: 1,113 TRANSACTIONS, 4 DIN &nbsp;•&nbsp; BANK OF INDIA: ONLINE TRANSFER BAND &nbsp;•&nbsp; RBI: 1 JANUARY SE NAYA RULE &nbsp;•&nbsp;
        </div>
      </div>
      <MusicBed src="music/tension.wav" volume={0.2} total={LOOK_FRAMES} />
      <Sfx at={3} name="whoosh" volume={0.3} />
      <Sfx at={27} name="glitch" volume={0.3} />
      <Sfx at={70} name="boom" volume={0.4} />
    </AbsoluteFill>
  );
};

// ---------------- B: HACKER HUD ----------------
export const LookHud: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const scanY = interpolate(t, [0.2, 1.6], [0, 1], C);
  const G = "#3DFFB0";
  const nums: [string, string, number][] = [["₹92.54 CR", "UDA LIYE", 1.6], ["1,113", "TRANSACTIONS", 2.2], ["57", "BANKON MEIN GAYA", 2.8]];
  return (
    <AbsoluteFill style={{ background: "#020806", overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(rgba(61,255,176,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(61,255,176,0.07) 1px, transparent 1px)`, backgroundSize: "60px 60px", transform: `translateY(${(t * 20) % 60}px)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(55% 40% at 35% 55%, rgba(61,255,176,0.18), transparent 70%)` }} />
      {/* character: scanned from hologram to solid */}
      <div style={{ position: "absolute", left: -60, top: 640, width: 760, height: 1280 }}>
        <Host t={t} w={760} left={0} top={0} filter={`sepia(1) hue-rotate(95deg) saturate(3) brightness(${0.7 + 0.5 * scanY}) contrast(1.2) drop-shadow(0 0 20px rgba(61,255,176,0.5))`} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: `${scanY * 100}%`, overflow: "hidden" }}>
          <Host t={t} w={760} left={0} top={0} filter="drop-shadow(0 0 18px rgba(61,255,176,0.35))" />
        </div>
        {scanY < 1 && <div style={{ position: "absolute", left: 0, right: 0, top: `${scanY * 100}%`, height: 4, background: G, boxShadow: `0 0 30px ${G}` }} />}
        {/* face lock box */}
        <div style={{ position: "absolute", left: 230, top: 120, width: 250, height: 280, border: `3px solid ${G}`, opacity: e(t, 1.0) * (0.7 + 0.3 * Math.sin(t * 12)), transform: `scale(${1.4 - 0.4 * e(t, 1.0)})` }}>
          <div style={{ position: "absolute", top: -34, left: 0, font: `800 22px ${MONO}`, color: G }}>HOST · VERIFIED</div>
        </div>
      </div>
      {/* headline */}
      <div style={{ position: "absolute", top: 250, left: 60, right: 60 }}>
        <div style={{ font: `800 30px ${MONO}`, color: G, letterSpacing: 3, opacity: e(t, 0) }}>{">"} SCAN: 6 BANKS · 14–24 DEC</div>
        <div style={{ font: `400 132px ${ANTON}`, color: "#fff", lineHeight: 1, marginTop: 10, textShadow: `3px 0 ${RED}, -3px 0 ${G}`, transform: `translateX(${t < 0.9 && t > 0.75 ? 14 : 0}px)` }}>SYSTEM <span style={{ color: RED }}>HACKED</span></div>
      </div>
      {/* number panels */}
      <div style={{ position: "absolute", right: 60, top: 720, width: 440 }}>
        {nums.map(([v, label, at], i) => (
          <div key={i} style={{ marginBottom: 34, padding: "18px 22px", border: `2px solid ${G}`, background: "rgba(2,20,14,0.85)", transform: `translateX(${(1 - e(t, at, 0.25)) * 300}px)`, opacity: e(t, at, 0.2) }}>
            <div style={{ font: `800 74px ${MONO}`, color: i === 0 ? RED : "#fff", letterSpacing: -2 }}>{garble(v, interpolate(t, [at, at + 0.7], [0, 1], C), i * 7)}</div>
            <div style={{ font: `800 24px ${MONO}`, color: G, letterSpacing: 2 }}>{label}</div>
          </div>
        ))}
      </div>
      {/* bank targets */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1560, display: "flex", flexWrap: "wrap", gap: 12 }}>
        {BANKS.map((b, i) => (
          <div key={b} style={{ font: `800 22px ${MONO}`, padding: "8px 12px", border: `2px solid ${t > 3.4 + i * 0.1 ? RED : G}`, color: t > 3.4 + i * 0.1 ? RED : G, opacity: e(t, 3.2 + i * 0.08) }}>[{t > 3.4 + i * 0.1 ? "!" : "·"}] {b}</div>
        ))}
      </div>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 4px)", pointerEvents: "none" }} />
      {t > 0.75 && t < 0.95 && <AbsoluteFill style={{ background: "rgba(255,45,61,0.25)" }} />}
      <div style={{ position: "absolute", left: 60, top: 170, font: `800 26px ${GROT}`, color: "#C6FF3D" }}>paisa plot.</div>
      <MusicBed src="music/tension.wav" volume={0.2} total={LOOK_FRAMES} />
      <Sfx at={6} name="riser" volume={0.25} />
      <Sfx at={24} name="glitch" volume={0.35} />
      {[48, 66, 84].map((a) => <Sfx key={a} at={a} name="click" volume={0.35} />)}
      <Sfx at={104} name="impact" volume={0.35} />
    </AbsoluteFill>
  );
};

// ---------------- C: HALFTONE CASE FILE ----------------
export const LookFile: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const INK = "#1B1A1F", CREAM = "#F1E7D2", RED2 = "#E2362C";
  const stampAt = (i: number) => 1.6 + i * 0.28;
  return (
    <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 40%, transparent 55%, rgba(80,50,20,0.25) 100%)" }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(27,26,31,0.12) 1.2px, transparent 1.4px)", backgroundSize: "9px 9px" }} />
      {/* folder tab */}
      <div style={{ position: "absolute", left: 60, top: 200, font: `800 28px ${MONO}`, color: INK, letterSpacing: 3 }}>CASE FILE NO. 1113 · DEC 2026</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 248, height: 4, background: INK }} />
      {/* headline with misregistered shadow */}
      <div style={{ position: "absolute", left: 60, top: 280, font: `400 190px ${ANTON}`, lineHeight: 0.9, color: INK, textShadow: `8px 6px 0 ${RED2}`, transform: `translateY(${(1 - e(t, 0.1, 0.35)) * 40}px)`, opacity: e(t, 0.1, 0.2) }}>₹92 CRORE<br />GAYAB</div>
      {/* halftone host */}
      <div style={{ position: "absolute", left: 470, top: 760, width: 640, height: 1160, overflow: "hidden" }}>
        <Host t={t} w={640} left={0} top={0} filter="grayscale(1) contrast(1.6) brightness(1.05)" />
        <AbsoluteFill style={{ backgroundImage: `radial-gradient(${CREAM} 1.5px, transparent 2.6px)`, backgroundSize: "7px 7px", mixBlendMode: "screen", opacity: 0.9 }} />
        <AbsoluteFill style={{ background: RED2, mixBlendMode: "multiply", opacity: 0.18 }} />
      </div>
      {/* bank list with stamps */}
      <div style={{ position: "absolute", left: 60, top: 790, width: 470 }}>
        {BANKS.map((b, i) => (
          <div key={b} style={{ position: "relative", height: 96, borderBottom: `3px dashed ${INK}`, display: "flex", alignItems: "center", font: `900 34px ${GROT}`, color: INK, opacity: e(t, 0.6 + i * 0.1) }}>
            {b}
            {t > stampAt(i) && <div style={{ position: "absolute", right: -10, top: 18, padding: "4px 12px", border: `5px solid ${RED2}`, color: RED2, font: `400 36px ${ANTON}`, letterSpacing: 3, transform: `rotate(${-10 + (i % 3) * 6}deg) scale(${2.2 - 1.2 * pop(t, stampAt(i), 0.18)})`, opacity: 0.9 }}>HACKED</div>}
          </div>
        ))}
      </div>
      {/* clue note */}
      <div style={{ position: "absolute", left: 70, top: 1440, width: 420, padding: "20px 24px", background: "#FFF6DF", border: `3px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, transform: `rotate(-3deg) translateY(${(1 - e(t, 3.6, 0.3)) * 80}px)`, opacity: e(t, 3.6, 0.2) }}>
        <div style={{ font: `800 24px ${MONO}`, color: RED2 }}>CLUE:</div>
        <div style={{ font: `900 38px ${GROT}`, color: INK, lineHeight: 1.1 }}>11 din. 6 bank.<br />1 Jan se naya rule.</div>
      </div>
      <div style={{ position: "absolute", right: 60, top: 200, font: `900 26px ${GROT}`, color: INK }}>paisa plot.</div>
      <MusicBed src="music/tension.wav" volume={0.18} total={LOOK_FRAMES} />
      <Sfx at={3} name="impact" volume={0.35} />
      {BANKS.map((_, i) => <Sfx key={i} at={Math.round(stampAt(i) * 30)} name="pop" volume={0.4} />)}
      <Sfx at={108} name="whoosh" volume={0.3} />
    </AbsoluteFill>
  );
};
