// 15 different 10-second looks for the same hook, all with the 3D presenter (no voice).
// Beats: 0-2.5 "11 din. 6 bank."  2.5-5 "cyber attack" + banks  5-7.5 "₹92 crore ud gaye"  7.5-10 "1 Jan se naya rule".
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { FONTS } from "../../fonts";
import { MusicBed, Sfx, type SfxName } from "../../motion";

const ANTON = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const MONO = loadMono("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily;
const SERIF_I = loadPlayfair("italic", { weights: ["700"], subsets: ["latin"] }).fontFamily;
const GROT = FONTS.Inter;
export const PACK_FRAMES = 300;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.25) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2.2)) });
const BANKS = ["Kotak", "Bank of Maharashtra", "Punjab & Sind", "Indian Bank", "Bank of India", "CSB Bank"];
const RED = "#FF2D3D", LIME = "#C6FF3D";
const B = (t: number) => (t < 2.5 ? 0 : t < 5 ? 1 : t < 7.5 ? 2 : 3);
const LT = (t: number) => t - B(t) * 2.5;
const crore = (t: number) => Math.round(interpolate(t, [5.1, 6.4], [0, 92], { ...C, easing: Easing.out(Easing.quad) }));
const garble = (s: string, k: number, seed: number) => s.split("").map((ch, i) => (/[0-9]/.test(ch) && k < 1 && i / s.length > k ? String(Math.floor(Math.abs(Math.sin((seed + i) * 99 + Math.floor(k * 40))) * 10)) : ch)).join("");

const Host: React.FC<{ t: number; w: number; left: number; top: number; filter?: string; style?: React.CSSProperties }> = ({ t, w, left, top, filter, style }) => (
  <Img src={staticFile("presenter/host-3d.png")} style={{ position: "absolute", left, top, width: w, transformOrigin: "50% 100%", transform: `scale(1, ${1 + Math.sin(t * 2.1) * 0.005}) rotate(${Math.sin(t * 0.8) * 0.4}deg)`, filter, ...style }} />
);
const Brand: React.FC<{ color?: string }> = ({ color = LIME }) => <div style={{ position: "absolute", left: 60, top: 170, font: `900 28px ${GROT}`, color }}>paisa plot.</div>;
const Sound: React.FC<{ hits?: [number, SfxName][] }> = ({ hits = [] }) => (
  <>
    <MusicBed src="music/tension.wav" volume={0.18} total={PACK_FRAMES} />
    {([[0.05, "riser"], [2.5, "whoosh"], [5, "boom"], [7.5, "impact"], ...hits] as [number, SfxName][]).map(([a, n], i) => <Sfx key={i} at={Math.round(a * 30)} name={n} volume={0.3} />)}
  </>
);
const fade = (t: number, a: number, b: number) => Math.min(e(t, a, 0.2), 1 - e(t, b - 0.15, 0.15));

// 1 NEWS DESK
const S01: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t);
  const head = ["11 DIN. 6 BANK.", "CYBER ATTACK", `₹${crore(t)} CRORE`, "1 JAN: NAYA RULE"][b];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#101A36,#05070E)" }}>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, rgba(80,120,255,0.07) 0 2px, transparent 2px 90px)" }} />
      <div style={{ position: "absolute", left: 50, top: 300, width: 980, height: 520, borderRadius: 22, overflow: "hidden", background: "linear-gradient(135deg,#2A0710,#120308)", boxShadow: "0 0 0 6px #1B2442" }}>
        <AbsoluteFill style={{ background: `radial-gradient(60% 60% at 30% 40%, rgba(255,45,61,${0.3 + 0.15 * Math.sin(t * 8)}), transparent 70%)` }} />
        <div style={{ position: "absolute", left: 50, top: 40, font: `400 38px ${ANTON}`, color: RED, letterSpacing: 4 }}>● ALERT</div>
        <div key={b} style={{ position: "absolute", left: 50, top: 120, right: 40, font: `400 150px ${ANTON}`, color: "#fff", lineHeight: 0.95, transform: `translateX(${(1 - e(LT(t), 0, 0.3)) * -80}px)` }}>{head}</div>
        {b === 1 && <div style={{ position: "absolute", left: 50, bottom: 40, display: "flex", flexWrap: "wrap", gap: 10, width: 880 }}>{BANKS.map((x, i) => <span key={x} style={{ background: RED, color: "#fff", font: `800 26px ${GROT}`, padding: "6px 12px", borderRadius: 8, opacity: e(LT(t), 0.2 + i * 0.12) }}>{x}</span>)}</div>}
        {b === 3 && <div style={{ position: "absolute", left: 50, bottom: 50, font: `800 54px ${GROT}`, color: LIME, opacity: e(LT(t), 0.4) }}>₹25,000 tak wapas mil sakta hai</div>}
      </div>
      <Host t={t} w={820} left={130} top={860} />
      <div style={{ position: "absolute", left: -40, right: -40, top: 1500, height: 420, background: "linear-gradient(180deg,#1C2850,#05070E)", borderTop: "4px solid #3D6BFF" }} />
      <div style={{ position: "absolute", left: 40, right: 40, top: 1560 }}>
        <div style={{ display: "inline-block", background: RED, color: "#fff", font: `400 42px ${ANTON}`, padding: "6px 22px" }}>BREAKING</div>
        <div style={{ background: "#fff", color: "#0A0F1E", font: `900 46px ${GROT}`, padding: "12px 22px" }}>6 bankon par cyber attack, 14–24 Dec</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1690, height: 56, background: "#05070E", overflow: "hidden" }}><div style={{ whiteSpace: "nowrap", font: `800 28px ${GROT}`, color: "#fff", lineHeight: "56px", transform: `translateX(${1080 - t * 240}px)` }}>BANK OF MAHARASHTRA: 1,113 TRANSACTIONS • BANK OF INDIA: ONLINE TRANSFER BAND • RBI: 1 JANUARY SE NAYA RULE •</div></div>
      <Brand />
    </AbsoluteFill>
  );
};

// 2 HACKER HUD
const S02: React.FC<{ t: number }> = ({ t }) => {
  const G = "#3DFFB0"; const b = B(t); const lt = LT(t);
  const scan = interpolate(t, [0.1, 1.5], [0, 1], C);
  const big = ["11 DIN · 6 BANK", "SYSTEM HACKED", garble("₹92.54 CR", interpolate(t, [5, 6], [0, 1], C), 3), "RBI · 1 JAN 2027"][b];
  return (
    <AbsoluteFill style={{ background: "#020806" }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(61,255,176,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(61,255,176,0.08) 1px, transparent 1px)", backgroundSize: "60px 60px", transform: `translateY(${(t * 20) % 60}px)` }} />
      <div style={{ position: "absolute", left: 300, top: 700, width: 760, height: 1300 }}>
        <Host t={t} w={760} left={0} top={0} filter={`sepia(1) hue-rotate(95deg) saturate(3) brightness(${0.6 + 0.5 * scan})`} />
        <div style={{ position: "absolute", inset: 0, height: `${scan * 100}%`, overflow: "hidden" }}><Host t={t} w={760} left={0} top={0} /></div>
        {scan < 1 && <div style={{ position: "absolute", left: 0, right: 0, top: `${scan * 100}%`, height: 4, background: G, boxShadow: `0 0 30px ${G}` }} />}
      </div>
      <div style={{ position: "absolute", top: 250, left: 60, right: 60 }}>
        <div style={{ font: `800 30px ${MONO}`, color: G }}>{">"} SCAN_0{b + 1} :: {["TIMELINE", "TARGETS", "LOSS", "PROTECTION"][b]}</div>
        <div key={b} style={{ font: `400 124px ${ANTON}`, color: b === 2 ? RED : "#fff", lineHeight: 1, marginTop: 10, textShadow: `3px 0 ${RED}, -3px 0 ${G}`, opacity: e(lt, 0, 0.15) }}>{big}</div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 720, width: 300 }}>
        {(b === 1 ? BANKS : b === 3 ? ["85% wapas", "max ₹25,000", "5 din mein report", "1930 helpline"] : ["1,113 TXN", "57 BANKS", "4 DAYS"]).map((x, i) => (
          <div key={x + b} style={{ marginBottom: 16, padding: "10px 12px", border: `2px solid ${b === 1 ? RED : G}`, color: b === 1 ? RED : G, font: `800 24px ${MONO}`, transform: `translateX(${(1 - e(lt, 0.1 + i * 0.12)) * -200}px)` }}>[{b === 1 ? "!" : "+"}] {x}</div>
        ))}
      </div>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 4px)" }} />
      <Brand />
    </AbsoluteFill>
  );
};

// 3 CASE FILE (halftone)
const S03: React.FC<{ t: number }> = ({ t }) => {
  const INK = "#1B1A1F", CREAM = "#F1E7D2", R2 = "#E2362C"; const b = B(t);
  const head = ["11 DIN\n6 BANK", "CYBER\nATTACK", `₹${crore(t)} CR\nGAYAB`, "1 JAN\nNAYA RULE"][b];
  return (
    <AbsoluteFill style={{ background: CREAM }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(27,26,31,0.12) 1.2px, transparent 1.4px)", backgroundSize: "9px 9px" }} />
      <div style={{ position: "absolute", left: 60, top: 210, font: `800 26px ${MONO}`, color: INK }}>CASE FILE NO. 1113 · DEC 2026</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 250, height: 4, background: INK }} />
      <div key={b} style={{ position: "absolute", left: 60, top: 280, font: `400 170px ${ANTON}`, lineHeight: 0.9, color: INK, textShadow: `8px 6px 0 ${R2}`, whiteSpace: "pre", opacity: e(LT(t), 0, 0.2) }}>{head}</div>
      <div style={{ position: "absolute", left: 470, top: 760, width: 640, height: 1160, overflow: "hidden" }}>
        <Host t={t} w={640} left={0} top={0} filter="grayscale(1) contrast(1.6)" />
        <AbsoluteFill style={{ backgroundImage: `radial-gradient(${CREAM} 1.5px, transparent 2.6px)`, backgroundSize: "7px 7px", mixBlendMode: "screen" }} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 800, width: 450 }}>
        {BANKS.map((x, i) => (
          <div key={x} style={{ position: "relative", height: 90, borderBottom: `3px dashed ${INK}`, display: "flex", alignItems: "center", font: `900 30px ${GROT}`, color: INK }}>
            {x}{t > 2.7 + i * 0.3 && <div style={{ position: "absolute", right: -16, top: 18, padding: "2px 10px", border: `5px solid ${R2}`, color: R2, font: `400 32px ${ANTON}`, transform: `rotate(${-10 + (i % 3) * 6}deg) scale(${2.2 - 1.2 * pop(t, 2.7 + i * 0.3, 0.18)})` }}>HACKED</div>}
          </div>
        ))}
      </div>
      {b === 3 && <div style={{ position: "absolute", left: 70, top: 1440, width: 420, padding: 22, background: "#FFF6DF", border: `3px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, transform: `rotate(-3deg) scale(${pop(LT(t), 0.2)})`, font: `900 36px ${GROT}`, color: INK }}>85% ya ₹25,000 tak wapas.<br /><span style={{ color: R2 }}>5 din mein report!</span></div>}
      <Brand color={INK} />
    </AbsoluteFill>
  );
};

// 4 NEON
const S04: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const flick = (t * 7) % 3 < 0.15 ? 0.4 : 1;
  const P = "#FF3FA4", CY = "#33E6FF";
  const neon = (c: string) => `0 0 6px #fff, 0 0 18px ${c}, 0 0 40px ${c}, 0 0 80px ${c}`;
  const lines = [["11 DIN", "6 BANK"], ["CYBER", "ATTACK"], [`₹${crore(t)}`, "CRORE"], ["1 JAN", "NAYA RULE"]][b];
  return (
    <AbsoluteFill style={{ background: "#0B0710" }}>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, #1A1018 0 60px, #120A10 60px 64px), repeating-linear-gradient(90deg, transparent 0 120px, rgba(0,0,0,0.4) 120px 124px)", opacity: 0.9 }} />
      <AbsoluteFill style={{ background: `radial-gradient(50% 30% at 50% 30%, rgba(255,63,164,0.25), transparent 70%)` }} />
      <div key={b} style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", opacity: e(LT(t), 0, 0.1) * flick }}>
        <div style={{ font: `400 170px ${ANTON}`, color: "#FFE6F4", textShadow: neon(P), lineHeight: 1 }}>{lines[0]}</div>
        <div style={{ font: `700 120px ${SERIF_I}`, color: "#E6FCFF", textShadow: neon(CY), lineHeight: 1.1 }}>{lines[1]}</div>
      </div>
      <Host t={t} w={760} left={160} top={880} filter={`drop-shadow(0 0 14px ${P}) drop-shadow(0 0 30px ${CY})`} />
      {b === 1 && BANKS.map((x, i) => <div key={x} style={{ position: "absolute", left: i % 2 ? 690 : 40, top: 900 + Math.floor(i / 2) * 120, font: `800 30px ${GROT}`, color: "#fff", padding: "8px 14px", border: `3px solid ${i % 2 ? CY : P}`, borderRadius: 40, boxShadow: `0 0 16px ${i % 2 ? CY : P}`, opacity: e(LT(t), 0.1 + i * 0.12) }}>{x}</div>)}
      <Brand />
    </AbsoluteFill>
  );
};

// 5 POP COMIC
const S05: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const Y = "#FFE14A";
  const burst = ["11 DIN! 6 BANK!", "HACK ATTACK!", `₹${crore(t)} CRORE!`, "1 JAN: NAYA RULE!"][b];
  return (
    <AbsoluteFill style={{ background: Y }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(#E8492B 2.2px, transparent 2.6px)", backgroundSize: "18px 18px", opacity: 0.35 }} />
      <div style={{ position: "absolute", left: 40, top: 230, width: 1000, height: 560, background: "#fff", border: "10px solid #111", boxShadow: "14px 14px 0 #111", overflow: "hidden" }}>
        <AbsoluteFill style={{ background: `repeating-conic-gradient(from 0deg at 50% 50%, #FFD000 0 8deg, #FF6A3D 8deg 16deg)`, opacity: 0.5, transform: `rotate(${t * 6}deg) scale(2)` }} />
        <div key={b} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", font: `400 128px ${ANTON}`, color: "#fff", WebkitTextStroke: "6px #111", textShadow: "8px 8px 0 #111", transform: `rotate(-4deg) scale(${0.6 + 0.4 * pop(LT(t), 0, 0.3)})`, padding: 30, lineHeight: 0.95 }}>{burst}</div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 850, width: 1000, height: 1040, background: "#BFE8FF", border: "10px solid #111", boxShadow: "14px 14px 0 #111", overflow: "hidden" }}>
        <Host t={t} w={760} left={120} top={40} filter="drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 0 0 #111) drop-shadow(6px 6px 0 #111)" />
        <div style={{ position: "absolute", right: 30, top: 30, width: 360, padding: "18px 22px", background: "#fff", border: "6px solid #111", borderRadius: 30, font: `900 36px ${GROT}`, color: "#111" }}>{["Suno dhyaan se...", "Kotak se CSB tak!", "Ek hi bank se!", "Paisa wapas mil sakta hai!"][b]}</div>
      </div>
      <Brand color="#111" />
    </AbsoluteFill>
  );
};

// 6 SWISS GRID
const S06: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const lt = LT(t);
  const num = ["11", "6", `${crore(t)}`, "1.1"][b], label = ["din mein", "bank par attack", "crore ud gaye", "naya rule, 2027"][b];
  return (
    <AbsoluteFill style={{ background: "#F4F2EE" }}>
      {[180, 540, 900].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 0, bottom: 0, width: 1, background: "rgba(0,0,0,0.12)" }} />)}
      <div style={{ position: "absolute", left: 60, top: 200, font: `800 26px ${GROT}`, color: "#111", letterSpacing: 2 }}>DIGITAL BANKING · DEC 2026 · 0{b + 1}/04</div>
      <div key={b} style={{ position: "absolute", left: 40, top: 230, font: `900 460px ${GROT}`, letterSpacing: -30, color: b === 2 ? RED : "#111", lineHeight: 1, transform: `translateY(${(1 - e(lt, 0, 0.35)) * 120}px)`, opacity: e(lt, 0, 0.2) }}>{num}</div>
      <div key={"l" + b} style={{ position: "absolute", left: 60, top: 760, font: `900 72px ${GROT}`, color: "#111", letterSpacing: -2, opacity: e(lt, 0.15) }}>{label}</div>
      <div style={{ position: "absolute", left: 540, top: 880, width: 540, height: 1040, background: RED, overflow: "hidden" }}><Host t={t} w={600} left={-20} top={60} /></div>
      <div style={{ position: "absolute", left: 60, top: 900, width: 440 }}>
        {(b === 1 ? BANKS : b === 3 ? ["85% wapas", "max ₹25,000", "5 din ki shart"] : ["14 Dec → 24 Dec", "1,113 transactions", "57 banks"]).map((x, i) => <div key={x + b} style={{ font: `800 34px ${GROT}`, color: "#111", borderTop: "3px solid #111", padding: "14px 0", opacity: e(lt, 0.2 + i * 0.1) }}>{x}</div>)}
      </div>
      <Brand color="#111" />
    </AbsoluteFill>
  );
};

// 7 SPREADSHEET
const S07: React.FC<{ t: number }> = ({ t }) => {
  const rows: [string, string, string][] = [["14 Dec", "Kotak", "Services band"], ["14-17 Dec", "Bank of Maharashtra", "₹92.54 Cr"], ["22 Dec", "Punjab & Sind", "Attempt"], ["23 Dec", "Indian Bank", "Disruption"], ["24 Dec", "Bank of India", "Transfer band"], ["24 Dec", "CSB Bank", "Unauthorised txn"]];
  const shown = Math.floor(interpolate(t, [0.4, 4.6], [0, 6], C));
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150, background: "#1E7145" }} />
      <div style={{ position: "absolute", left: 40, top: 200, right: 40, font: `500 30px ${MONO}`, color: "#333", border: "2px solid #CFCFCF", padding: "10px 16px" }}>fx  ={t < 5 ? `COUNT(B2:B7) → ${shown}` : t < 7.5 ? "SUM(loss) → ₹92.54 Cr" : "MIN(85%*loss, 25000)"}</div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 280 }}>
        <div style={{ display: "grid", gridTemplateColumns: "60px 200px 1fr 260px", font: `800 26px ${GROT}`, background: "#F2F2F2", color: "#555" }}>{["", "A: DATE", "B: BANK", "C: KYA HUA"].map((h) => <div key={h} style={{ border: "1px solid #DDD", padding: 10 }}>{h}</div>)}</div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "60px 200px 1fr 260px", font: `700 28px ${GROT}`, color: "#111", background: i < shown ? (i === 1 && t > 5 ? "#FFD7D7" : "#fff") : "#fff", opacity: i < shown ? 1 : 0.15 }}>
            <div style={{ border: "1px solid #DDD", padding: 12, color: "#888" }}>{i + 2}</div>
            {r.map((c, j) => <div key={j} style={{ border: "1px solid #DDD", padding: 12, color: j === 2 && i === 1 ? RED : "#111", fontWeight: j === 2 && i === 1 ? 900 : 700 }}>{c}</div>)}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 40, top: 860, font: `900 ${t > 5 ? 120 : 90}px ${GROT}`, color: t > 7.5 ? "#1E7145" : t > 5 ? RED : "#111", letterSpacing: -3 }}>{t < 2.5 ? "11 din. 6 bank." : t < 5 ? "Sab par attack." : t < 7.5 ? `₹${crore(t)} crore` : "₹25,000 tak wapas"}</div>
      <Host t={t} w={620} left={460} top={1000} />
      <Brand color="#fff" />
    </AbsoluteFill>
  );
};

// 8 GAME SHOW
const S08: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const G2 = "#FFC83D";
  const board = ["11 DIN", "6 BANK", `₹${crore(t)},00,00,000`, "₹25,000"][b];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 30%, #3A1460, #0B0418)" }}>
      {[-1, 1].map((s) => <div key={s} style={{ position: "absolute", left: 540 + s * 200 - 300, top: -200, width: 600, height: 2400, background: `linear-gradient(${s * 12}deg, rgba(255,240,200,0.18), transparent 70%)`, transform: `rotate(${s * (14 + Math.sin(t * 1.5) * 6)}deg)`, transformOrigin: "50% 0" }} />)}
      <div style={{ position: "absolute", left: 60, right: 60, top: 260, padding: "26px 0", borderRadius: 30, background: "#120626", border: `8px solid ${G2}`, boxShadow: `0 0 40px ${G2}`, textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginBottom: 10 }}>{Array.from({ length: 14 }, (_, i) => <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: (Math.floor(t * 8) + i) % 2 ? G2 : "#5A3A00" }} />)}</div>
        <div key={b} style={{ font: `800 ${b === 2 ? 96 : 150}px ${MONO}`, color: b === 2 ? RED : G2, textShadow: `0 0 24px ${b === 2 ? RED : G2}`, transform: `scale(${0.7 + 0.3 * pop(LT(t), 0)})` }}>{board}</div>
        <div style={{ font: `900 40px ${GROT}`, color: "#fff" }}>{["kitne din mein?", "kitne bank hack?", "ek bank se kitna gaya?", "1 Jan se wapas kitna?"][b]}</div>
      </div>
      <Host t={t} w={740} left={170} top={900} filter="drop-shadow(0 0 30px rgba(255,200,61,0.45))" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1640, height: 300, background: "linear-gradient(transparent, #0B0418 40%)" }} />
      <Brand />
    </AbsoluteFill>
  );
};

// 9 CALENDAR FLIP
const S09: React.FC<{ t: number }> = ({ t }) => {
  const days = [14, 14, 17, 22, 23, 24, 24];
  const idx = Math.min(6, Math.floor(interpolate(t, [0.3, 5], [0, 6.99], C)));
  const day = t < 7.5 ? days[idx] : 1, month = t < 7.5 ? "DECEMBER" : "JANUARY";
  const flip = t < 5 ? ((t - 0.3) / (4.7 / 7)) % 1 : 1;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#1A1D2B,#0A0B12)" }}>
      <div style={{ position: "absolute", left: 140, top: 260, width: 800, height: 760, perspective: 1600 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 50, overflow: "hidden", background: "#fff", boxShadow: "0 40px 100px rgba(0,0,0,0.6)", transform: `rotateX(${flip < 0.2 ? (0.2 - flip) * 300 : 0}deg)`, transformOrigin: "50% 0" }}>
          <div style={{ height: 190, background: t < 7.5 ? "linear-gradient(#FF4B4B,#C8172A)" : "linear-gradient(#2FBF71,#1E7145)", color: "#fff", font: `900 100px ${GROT}`, display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: 6 }}>{month}</div>
          <div style={{ font: `900 480px ${GROT}`, color: "#141414", textAlign: "center", lineHeight: "560px", letterSpacing: -20 }}>{day}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1060, textAlign: "center", font: `900 64px ${GROT}`, color: "#fff" }}>
        {t < 5 ? <><span style={{ color: RED }}>{["Kotak", "Kotak", "Bank of Maharashtra", "Punjab & Sind", "Indian Bank", "Bank of India", "CSB Bank"][idx]}</span> · attack</> : t < 7.5 ? <>4 din mein <span style={{ color: RED }}>₹{crore(t)} crore</span></> : <>Naya rule: <span style={{ color: LIME }}>₹25,000 tak wapas</span></>}
      </div>
      <Host t={t} w={560} left={260} top={1180} />
      <Brand />
    </AbsoluteFill>
  );
};

// 10 THERMAL
const S10: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const temp = [36.6, 41.2, 48.9, 37.1][b];
  return (
    <AbsoluteFill style={{ background: "#05010F" }}>
      <AbsoluteFill style={{ background: "radial-gradient(60% 50% at 50% 60%, #2A0B5E, #05010F 70%)" }} />
      <Host t={t} w={820} left={130} top={700} filter={`invert(1) sepia(1) saturate(6) hue-rotate(${200 + b * 30}deg) contrast(1.4) brightness(1.1)`} />
      <div style={{ position: "absolute", left: 340, top: 760, width: 400, height: 420, border: "3px solid #fff", opacity: 0.85 }}>
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y], i) => <div key={i} style={{ position: "absolute", [x ? "right" : "left"]: -3, [y ? "bottom" : "top"]: -3, width: 40, height: 40, borderTop: y ? undefined : "8px solid #fff", borderBottom: y ? "8px solid #fff" : undefined, borderLeft: x ? undefined : "8px solid #fff", borderRight: x ? "8px solid #fff" : undefined } as React.CSSProperties} />)}
        <div style={{ position: "absolute", top: -50, left: 0, font: `800 34px ${MONO}`, color: "#fff" }}>{temp.toFixed(1)}°C</div>
      </div>
      <div style={{ position: "absolute", top: 230, left: 60, right: 60 }}>
        <div style={{ font: `800 28px ${MONO}`, color: "#FFB13D" }}>HEAT MAP · BANKING · DEC 2026</div>
        <div key={b} style={{ font: `400 140px ${ANTON}`, color: "#fff", lineHeight: 1, opacity: e(LT(t), 0, 0.2) }}>{["11 DIN. 6 BANK.", "ALERT: ATTACK", `₹${crore(t)} CR HOT!`, "1 JAN: COOL DOWN"][b]}</div>
      </div>
      <div style={{ position: "absolute", right: 40, top: 700, width: 40, height: 900, borderRadius: 20, background: "linear-gradient(#FFF6A0,#FF7A00,#D1005B,#3A0CA3,#05010F)" }} />
      <div style={{ position: "absolute", right: 90, top: 700 + (1 - (temp - 30) / 20) * 900, font: `800 30px ${MONO}`, color: "#fff" }}>◀ {temp}</div>
      <Brand />
    </AbsoluteFill>
  );
};

// 11 BLUEPRINT
const S11: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const W = "#E8F1FF"; const draw = interpolate(t, [0.2, 2.2], [0, 1], C);
  return (
    <AbsoluteFill style={{ background: "#0F3D91" }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g stroke={W} strokeWidth={4} fill="none" strokeDasharray={3000} strokeDashoffset={3000 * (1 - draw)}>
          <path d="M140 640 L540 420 L940 640 Z" /><rect x={160} y={640} width={760} height={40} /><rect x={160} y={1000} width={760} height={40} />
          {[220, 380, 540, 700, 860].map((x) => <rect key={x} x={x - 24} y={680} width={48} height={320} />)}
        </g>
        <g stroke={W} strokeWidth={2} opacity={e(t, 1.8)}><line x1={140} y1={1090} x2={940} y2={1090} /><line x1={140} y1={1075} x2={140} y2={1105} /><line x1={940} y1={1075} x2={940} y2={1105} /></g>
        <text x={540} y={1135} fill={W} fontFamily={MONO} fontSize={30} textAnchor="middle" opacity={e(t, 1.8)}>6 BANKS · 14–24 DEC 2026</text>
        {b >= 1 && BANKS.map((x, i) => <g key={x} opacity={e(t, 2.6 + i * 0.15)}><line x1={220 + (i % 5) * 160} y1={840} x2={i < 3 ? 60 : 1020} y2={1200 + i * 50} stroke={RED} strokeWidth={3} /><text x={i < 3 ? 60 : 1020} y={1190 + i * 50} fill="#FFB3B9" fontFamily={MONO} fontSize={26} textAnchor={i < 3 ? "start" : "end"}>{x.toUpperCase()}</text></g>)}
      </svg>
      <div key={b} style={{ position: "absolute", top: 230, left: 60, right: 60, font: `400 120px ${ANTON}`, color: W, lineHeight: 1, opacity: e(LT(t), 0, 0.2) }}>{["11 DIN. 6 BANK.", "STRUCTURE BREACH", `₹${crore(t)} CR LEAK`, "1 JAN: REPAIR PLAN"][b]}</div>
      <Host t={t} w={560} left={500} top={1380} filter="grayscale(1) brightness(1.6) contrast(1.3) sepia(1) hue-rotate(180deg) saturate(2) opacity(0.95)" />
      <Brand color={W} />
    </AbsoluteFill>
  );
};

// 12 TEXT FLASH CUTS
const S12: React.FC<{ t: number }> = ({ t }) => {
  const words = ["11", "DIN", "6", "BANK", "CYBER", "ATTACK", "KOTAK", "BOM", "PSB", "INDIAN", "BOI", "CSB", "₹92", "CRORE", "UD", "GAYE", "1 JAN", "NAYA", "RULE", "₹25K", "WAPAS"];
  const i = Math.min(words.length - 1, Math.floor(t / (10 / words.length)));
  const bgc = ["#000", "#fff", RED, LIME][i % 4], fg = bgc === "#000" || bgc === RED ? "#fff" : "#000";
  const showHost = i % 5 === 3;
  return (
    <AbsoluteFill style={{ background: bgc }}>
      {showHost ? <Host t={t} w={900} left={90} top={500} /> : null}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", font: `400 ${words[i].length > 5 ? 230 : 320}px ${ANTON}`, color: fg, letterSpacing: -4, transform: `scale(${1.15 - 0.15 * e(t % (10 / words.length), 0, 0.12)})`, mixBlendMode: showHost ? "difference" : "normal" }}>{words[i]}</div>
      <Brand color={fg} />
    </AbsoluteFill>
  );
};

// 13 PAPER COLLAGE
const S13: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t);
  const clip = (i: number, txt: string, x: number, y: number, r: number) => (
    <div key={i + txt} style={{ position: "absolute", left: x, top: y, padding: "12px 18px", background: i % 2 ? "#FDF6E3" : "#fff", font: `900 ${i % 3 ? 44 : 60}px ${i % 2 ? SERIF_I : GROT}`, color: i % 3 === 2 ? RED : "#111", boxShadow: "4px 6px 0 rgba(0,0,0,0.25)", transform: `rotate(${r}deg) scale(${pop(LT(t), 0.05 + i * 0.12, 0.25)})`, clipPath: "polygon(0 4%, 6% 0, 100% 3%, 97% 100%, 3% 96%)" }}>{txt}</div>
  );
  const sets = [["11 din", "6 bank", "Dec 2026"], ["CYBER", "attack", "Kotak se CSB"], [`₹${crore(t)} crore`, "4 din", "1,113 transfers"], ["1 January", "naya rule", "₹25,000 tak"]][b];
  return (
    <AbsoluteFill style={{ background: "#D9CBB0" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(0,0,0,0.03) 0 2px, transparent 2px 6px)" }} />
      <div style={{ position: "absolute", left: 60, top: 230, width: 960, height: 600, background: "#F3EBDD", transform: "rotate(-1.5deg)", boxShadow: "6px 8px 0 rgba(0,0,0,0.2)", padding: 30, font: `500 22px ${SERIF_I}`, color: "rgba(0,0,0,0.25)", overflow: "hidden", lineHeight: 1.5 }}>{"BANKING NEWS · cyber security incident reported by lenders in December, customers advised to stay alert ".repeat(14)}</div>
      {sets.map((s, i) => clip(i, s, [90, 470, 160][i], [300, 450, 640][i], [-6, 4, -2][i]))}
      <Host t={t} w={760} left={160} top={880} filter="drop-shadow(8px 0 0 #fff) drop-shadow(-8px 0 0 #fff) drop-shadow(0 8px 0 #fff) drop-shadow(0 -8px 0 #fff) drop-shadow(10px 14px 0 rgba(0,0,0,0.3))" />
      <div style={{ position: "absolute", left: 380, top: 880, width: 300, height: 60, background: "rgba(255,240,170,0.7)", transform: "rotate(-4deg)" }} />
      <Brand color="#111" />
    </AbsoluteFill>
  );
};

// 14 PHONE NOTIFICATIONS
const S14: React.FC<{ t: number }> = ({ t }) => {
  const notes: [number, string, string, string][] = [
    [0.3, "Kotak", "Suspicious activity detected", "14 Dec"], [0.9, "Bank of Maharashtra", "₹92.54 Cr · 1,113 transfers", "14-17 Dec"], [1.5, "Punjab & Sind", "Attempted cyber incident", "22 Dec"],
    [2.1, "Indian Bank", "Internet banking disrupted", "23 Dec"], [2.7, "Bank of India", "Fund transfer suspended", "24 Dec"], [3.3, "CSB Bank", "Unauthorised transactions", "24 Dec"],
    [7.6, "RBI", "1 Jan: 85% ya ₹25,000 tak wapas", "2027"],
  ];
  const vis = notes.filter((n) => t > n[0]).slice(-5).reverse();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg,#2B1B4A,#0B1230 60%,#050713)" }}>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center", color: "#fff" }}>
        <div style={{ font: `300 150px ${GROT}`, letterSpacing: -4 }}>{t < 5 ? "11 din" : t < 7.5 ? `₹${crore(t)} Cr` : "1 Jan"}</div>
        <div style={{ font: `700 40px ${GROT}`, opacity: 0.8 }}>{t < 5 ? "6 bank · cyber alerts" : t < 7.5 ? "ek bank se ud gaye" : "naya RBI rule"}</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 520 }}>
        {vis.map((n) => (
          <div key={n[1]} style={{ marginBottom: 18, padding: "20px 24px", borderRadius: 30, background: n[1] === "RBI" ? "rgba(198,255,61,0.92)" : "rgba(255,255,255,0.16)", backdropFilter: "blur(20px)", color: n[1] === "RBI" ? "#111" : "#fff", border: "1px solid rgba(255,255,255,0.2)", transform: `translateY(${(1 - e(t, n[0], 0.3)) * -40}px)`, opacity: e(t, n[0], 0.2) }}>
            <div style={{ display: "flex", justifyContent: "space-between", font: `800 26px ${GROT}`, opacity: 0.85 }}><span>🏦 {n[1]}</span><span>{n[3]}</span></div>
            <div style={{ font: `700 34px ${GROT}`, marginTop: 6 }}>{n[2]}</div>
          </div>
        ))}
      </div>
      <Host t={t} w={600} left={480} top={1280} />
      <Brand />
    </AbsoluteFill>
  );
};

// 15 MONEY NETWORK (57 banks)
const S15: React.FC<{ t: number }> = ({ t }) => {
  const cx = 540, cy = 760; const grow = interpolate(t, [5, 7], [0, 1], C);
  const nodes = Array.from({ length: 57 }, (_, i) => { const a = (i / 57) * Math.PI * 2 + i * 0.37, r = 250 + (i % 5) * 55; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9] as [number, number]; });
  const b = B(t);
  return (
    <AbsoluteFill style={{ background: "#06080F" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {nodes.map(([x, y], i) => i / 57 < grow && <g key={i}><line x1={cx} y1={cy} x2={x} y2={y} stroke={RED} strokeOpacity={0.55} strokeWidth={2} /><circle cx={cx + (x - cx) * ((t * 0.8 + i * 0.07) % 1)} cy={cy + (y - cy) * ((t * 0.8 + i * 0.07) % 1)} r={5} fill="#FFD27A" /><circle cx={x} cy={y} r={9} fill="#fff" /></g>)}
        {b < 2 && BANKS.map((x, i) => { const a = (i / 6) * Math.PI * 2 - 1.2; const px = cx + Math.cos(a) * 320, py = cy + Math.sin(a) * 300; return <g key={x} opacity={e(t, 0.3 + i * 0.15)}><circle cx={px} cy={py} r={18} fill={t > 2.6 + i * 0.2 ? RED : "#3D6BFF"} /><text x={px} y={py - 30} fill="#fff" fontSize={26} fontFamily={GROT} fontWeight={800} textAnchor="middle">{x}</text></g>; })}
        <circle cx={cx} cy={cy} r={b === 2 ? 46 : 30} fill={b === 3 ? LIME : RED} />
      </svg>
      <div key={b} style={{ position: "absolute", top: 230, left: 60, right: 60, font: `400 120px ${ANTON}`, color: "#fff", lineHeight: 1, opacity: e(LT(t), 0, 0.2) }}>{["11 DIN. 6 BANK.", "SAB PAR ATTACK", `₹${crore(t)} CR → 57 BANKS`, "1 JAN: WAPAS KA RASTA"][b]}</div>
      <Host t={t} w={600} left={240} top={1240} />
      <Brand />
    </AbsoluteFill>
  );
};

const LIST: [string, React.FC<{ t: number }>, [number, SfxName][]][] = [
  ["01 NEWS DESK", S01, []], ["02 HACKER HUD", S02, [[0.9, "glitch"]]], ["03 CASE FILE", S03, [[2.7, "pop"], [3.0, "pop"], [3.3, "pop"], [3.6, "pop"], [3.9, "pop"], [4.2, "pop"]]],
  ["04 NEON", S04, [[0.4, "click"]]], ["05 POP COMIC", S05, [[0.1, "pop"]]], ["06 SWISS GRID", S06, []], ["07 SPREADSHEET", S07, [[1, "tick"], [2, "tick"], [3, "tick"], [4, "tick"]]],
  ["08 GAME SHOW", S08, [[5.2, "ding"]]], ["09 CALENDAR", S09, [[1, "tick"], [1.7, "tick"], [2.4, "tick"], [3.1, "tick"], [3.8, "tick"]]], ["10 THERMAL", S10, []],
  ["11 BLUEPRINT", S11, []], ["12 FLASH CUTS", S12, Array.from({ length: 20 }, (_, i) => [(i + 1) * (10 / 21), "click"] as [number, SfxName])], ["13 COLLAGE", S13, []],
  ["14 PHONE ALERTS", S14, [[0.3, "ding"], [0.9, "ding"], [1.5, "ding"], [2.1, "ding"], [2.7, "ding"], [3.3, "ding"], [7.6, "ding"]]], ["15 MONEY NETWORK", S15, []],
];
export const STYLE_COUNT = LIST.length;
export const PackStyle: React.FC<{ n: number }> = ({ n }) => {
  const t = useCurrentFrame() / 30;
  const [name, Comp, hits] = LIST[n];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Comp t={t} />
      <div style={{ position: "absolute", right: 40, top: 168, background: "rgba(0,0,0,0.7)", color: "#fff", font: `800 24px ${MONO}`, padding: "6px 12px", borderRadius: 8, opacity: fade(t, 0, 10.2) }}>{name}</div>
      <Sound hits={hits} />
    </AbsoluteFill>
  );
};
