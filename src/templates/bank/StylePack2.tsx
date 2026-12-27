// 12 more 10-second looks for the bank cyber-attack hook, WITHOUT the presenter: pure motion graphics.
// Same beats: 0-2.5 "11 din. 6 bank."  2.5-5 attack  5-7.5 "₹92 crore"  7.5-10 "1 Jan naya rule".
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { FONTS } from "../../fonts";
import { MusicBed, Sfx, type SfxName } from "../../motion";

const ANTON = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const MONO = loadMono("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily;
const SERIF = loadPlayfair("normal", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const SERIF_I = loadPlayfair("italic", { weights: ["700"], subsets: ["latin"] }).fontFamily;
const GROT = FONTS.Inter;
export const PACK2_FRAMES = 300;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.25) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2.2)) });
const BANKS = ["Kotak", "Bank of Maharashtra", "Punjab & Sind", "Indian Bank", "Bank of India", "CSB Bank"];
const SHORT = ["KOTAK", "BOM", "PSB", "INDIAN", "BOI", "CSB"];
const RED = "#FF2D3D", LIME = "#C6FF3D";
const B = (t: number) => (t < 2.5 ? 0 : t < 5 ? 1 : t < 7.5 ? 2 : 3);
const LT = (t: number) => t - B(t) * 2.5;
const crore = (t: number) => Math.round(interpolate(t, [5.1, 6.4], [0, 92], { ...C, easing: Easing.out(Easing.quad) }));
const Brand: React.FC<{ color?: string }> = ({ color = LIME }) => <div style={{ position: "absolute", left: 60, top: 170, font: `900 28px ${GROT}`, color }}>paisa plot.</div>;
const HEAD = (t: number) => ["11 DIN. 6 BANK.", "CYBER ATTACK", `₹${crore(t)} CRORE`, "1 JAN: NAYA RULE"][B(t)];
const SUB = (t: number) => ["December 2026 mein", "Kotak se CSB tak", "ek hi bank se ud gaye", "₹25,000 tak wapas mil sakta hai"][B(t)];

// 16 VAULT DOOR
const V01: React.FC<{ t: number }> = ({ t }) => {
  const spin = interpolate(t, [0, 2.5], [0, 540], { ...C, easing: Easing.inOut(Easing.cubic) });
  const open = interpolate(t, [5, 6], [0, -105], { ...C, easing: Easing.out(Easing.cubic) });
  const shake = t > 2.5 && t < 5 ? Math.sin(t * 60) * 6 : 0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 55%, #2A2F3A, #07080B 75%)" }}>
      <div style={{ position: "absolute", left: 140, top: 640, width: 800, height: 800, borderRadius: "50%", background: "#000", boxShadow: "inset 0 0 120px rgba(255,45,61,0.5)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ font: `400 120px ${ANTON}`, color: RED, opacity: e(t, 5.3), textAlign: "center", lineHeight: 1 }}>KHAALI</div>
      </div>
      <div style={{ position: "absolute", left: 140, top: 640, width: 800, height: 800, perspective: 2000, transform: `translateX(${shake}px)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #C9CED8, #6B717D 55%, #2C3038)", boxShadow: "0 40px 100px rgba(0,0,0,0.7), inset 0 0 0 26px #555B66, inset 0 0 0 34px #2A2E35", transform: `rotateY(${open}deg)`, transformOrigin: "0 50%" }}>
          <div style={{ position: "absolute", left: 250, top: 250, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #E5E8EE, #8A909B)", boxShadow: "0 10px 30px rgba(0,0,0,0.5)", transform: `rotate(${spin}deg)` }}>
            {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ position: "absolute", left: 140, top: -70, width: 20, height: 440, borderRadius: 10, background: "#4A505A", transform: `rotate(${i * 22.5}deg)`, transformOrigin: "50% 220px" }} />)}
            <div style={{ position: "absolute", inset: 90, borderRadius: "50%", background: "#3A3F48" }} />
          </div>
          {t > 2.5 && t < 5 && <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: `0 0 0 ${6 + 6 * Math.sin(t * 20)}px ${RED}` }} />}
        </div>
      </div>
      <div key={B(t)} style={{ position: "absolute", top: 260, left: 60, right: 60, textAlign: "center", opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `400 150px ${ANTON}`, color: B(t) === 2 ? RED : "#fff", lineHeight: 1 }}>{HEAD(t)}</div>
        <div style={{ font: `800 44px ${GROT}`, color: "rgba(255,255,255,0.75)", marginTop: 14 }}>{SUB(t)}</div>
      </div>
      {B(t) === 1 && <div style={{ position: "absolute", left: 60, right: 60, top: 1500, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>{BANKS.map((b, i) => <span key={b} style={{ background: RED, color: "#fff", font: `800 28px ${GROT}`, padding: "8px 14px", borderRadius: 10, opacity: e(LT(t), i * 0.15) }}>{b}</span>)}</div>}
      <Brand />
    </AbsoluteFill>
  );
};

// 17 GIANT KINETIC TYPE
const V02: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const lt = LT(t);
  const stacks = [["11", "DIN"], ["6 BANK", "HACK"], [`₹${crore(t)}`, "CRORE"], ["1 JAN", "RULE"]][b];
  const bg = ["#0D0D0D", RED, "#0D0D0D", LIME][b], fg = b === 3 ? "#0D0D0D" : "#fff";
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, top: 120 + i * 200, whiteSpace: "nowrap", font: `400 220px ${ANTON}`, color: "transparent", WebkitTextStroke: `2px ${b === 3 ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.12)"}`, transform: `translateX(${(i % 2 ? -1 : 1) * ((t * 220) % 1400) - 700}px)` }}>{(stacks.join(" ") + " ").repeat(5)}</div>
      ))}
      <div key={b} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ font: `400 ${stacks[0].length > 4 ? 300 : 460}px ${ANTON}`, color: fg, lineHeight: 0.85, letterSpacing: -6, transform: `scale(${1.6 - 0.6 * e(lt, 0, 0.3)}) rotate(${(1 - e(lt, 0, 0.3)) * -8}deg)` }}>{stacks[0]}</div>
        <div style={{ font: `700 200px ${SERIF_I}`, color: b === 1 ? "#0D0D0D" : b === 3 ? "#0D0D0D" : RED, lineHeight: 1, transform: `translateY(${(1 - e(lt, 0.15, 0.3)) * 200}px)`, opacity: e(lt, 0.15, 0.2) }}>{stacks[1]}</div>
      </div>
      <Brand color={fg} />
    </AbsoluteFill>
  );
};

// 18 DEBIT CARD HACK
const V03: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const rot = interpolate(t, [0, 2.5], [-30, 8], { ...C, easing: Easing.out(Easing.cubic) }) + Math.sin(t * 1.3) * 4;
  const glitch = b === 1 && Math.sin(t * 37) > 0.6;
  const bal = b < 2 ? "₹4,82,300" : b === 2 ? "₹0" : "₹4,10,000";
  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg,#10131C,#05060A)" }}>
      <AbsoluteFill style={{ background: `radial-gradient(40% 25% at 50% 52%, ${b === 3 ? "rgba(198,255,61,0.25)" : "rgba(255,45,61,0.3)"}, transparent 70%)` }} />
      <div style={{ position: "absolute", left: 120, top: 760, width: 840, height: 530, perspective: 1800 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "linear-gradient(135deg,#2B2F3C,#0D0F15 60%,#3A2030)", boxShadow: "0 50px 120px rgba(0,0,0,0.7), inset 0 0 0 2px rgba(255,255,255,0.15)", transform: `rotateY(${rot}deg) rotateX(12deg) translateX(${glitch ? 18 : 0}px)`, overflow: "hidden" }}>
          <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.18) 45%, transparent 60%)", transform: `translateX(${((t * 400) % 1800) - 900}px)` }} />
          <div style={{ position: "absolute", left: 60, top: 60, font: `900 40px ${GROT}`, color: "#fff" }}>YOUR BANK</div>
          <div style={{ position: "absolute", left: 60, top: 150, width: 110, height: 84, borderRadius: 14, background: "linear-gradient(135deg,#E8C66A,#9C7A2A)" }} />
          <div style={{ position: "absolute", left: 60, top: 290, font: `500 58px ${MONO}`, color: "#fff", letterSpacing: 4 }}>{b === 1 ? "#### ▓▓▓▓ ░░░░ 2027" : "4519  ••••  ••••  2027"}</div>
          <div style={{ position: "absolute", left: 60, bottom: 50, font: `800 30px ${GROT}`, color: "rgba(255,255,255,0.6)" }}>BALANCE</div>
          <div style={{ position: "absolute", right: 60, bottom: 40, font: `900 64px ${GROT}`, color: b === 2 ? RED : b === 3 ? LIME : "#fff" }}>{bal}</div>
          {b >= 1 && b < 3 && <AbsoluteFill style={{ background: "rgba(255,45,61,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ font: `400 120px ${ANTON}`, color: "#fff", border: "8px solid #fff", padding: "0 30px", transform: `rotate(-12deg) scale(${pop(t, 2.6)})` }}>{b === 1 ? "BLOCKED" : "HACKED"}</div></AbsoluteFill>}
        </div>
      </div>
      <div key={b} style={{ position: "absolute", top: 260, left: 60, right: 60, opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `400 140px ${ANTON}`, color: b === 2 ? RED : "#fff", lineHeight: 1 }}>{HEAD(t)}</div>
        <div style={{ font: `800 44px ${GROT}`, color: "rgba(255,255,255,0.7)", marginTop: 10 }}>{SUB(t)}</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1400, font: `800 34px ${MONO}`, color: b === 3 ? LIME : RED, textAlign: "center" }}>{["Login: OK", "⚠ Unauthorised access", "⚠ 1,113 transactions · 4 din", "✓ 5 din mein report = paisa wapas"][b]}</div>
      <Brand />
    </AbsoluteFill>
  );
};

// 19 RADAR
const V04: React.FC<{ t: number }> = ({ t }) => {
  const ang = (t * 140) % 360; const G = "#38FF8B";
  const blips: [number, number][] = [[-0.6, -0.3], [0.2, -0.65], [0.65, -0.2], [0.5, 0.45], [-0.2, 0.6], [-0.7, 0.3]];
  const R = 420, cx = 540, cy = 1060;
  return (
    <AbsoluteFill style={{ background: "#020A05" }}>
      <div style={{ position: "absolute", left: cx - R, top: cy - R, width: R * 2, height: R * 2, borderRadius: "50%", border: `3px solid ${G}`, background: `conic-gradient(from ${ang}deg, rgba(56,255,139,0.45), transparent 25%)`, overflow: "hidden" }}>
        {[1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", inset: k * 105, borderRadius: "50%", border: `1px solid rgba(56,255,139,0.35)` }} />)}
        <div style={{ position: "absolute", left: R, top: 0, bottom: 0, width: 1, background: "rgba(56,255,139,0.35)" }} /><div style={{ position: "absolute", top: R, left: 0, right: 0, height: 1, background: "rgba(56,255,139,0.35)" }} />
      </div>
      {blips.map(([x, y], i) => {
        const at = 0.4 + i * 0.6; const on = t > at;
        return on && <div key={i} style={{ position: "absolute", left: cx + x * R - 14, top: cy + y * R - 14 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: t > 2.5 ? RED : G, boxShadow: `0 0 ${20 + 10 * Math.sin(t * 8)}px ${t > 2.5 ? RED : G}` }} />
          <div style={{ position: "absolute", left: 36, top: -4, font: `800 26px ${MONO}`, color: t > 2.5 ? RED : G, whiteSpace: "nowrap" }}>{SHORT[i]}</div>
        </div>;
      })}
      {B(t) === 2 && <div style={{ position: "absolute", left: cx - 200, top: cy - 70, width: 400, textAlign: "center", font: `400 120px ${ANTON}`, color: RED, textShadow: `0 0 30px ${RED}`, transform: `scale(${pop(LT(t), 0)})` }}>₹{crore(t)} CR</div>}
      <div key={B(t)} style={{ position: "absolute", top: 260, left: 60, right: 60, opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `800 30px ${MONO}`, color: G }}>THREAT RADAR · 14–24 DEC</div>
        <div style={{ font: `400 130px ${ANTON}`, color: "#fff", lineHeight: 1 }}>{HEAD(t)}</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1560, textAlign: "center", font: `800 40px ${GROT}`, color: B(t) === 3 ? LIME : "#fff" }}>{SUB(t)}</div>
      <Brand />
    </AbsoluteFill>
  );
};

// 20 CODE RAIN + PADLOCK
const V05: React.FC<{ t: number }> = ({ t }) => {
  const G = "#30FF6A"; const b = B(t);
  const broken = t > 2.6 && t < 7.5; const fixed = t >= 7.5;
  const col = (i: number) => Array.from({ length: 30 }, (_, k) => "01₹$#ABCDEF7"[Math.floor(Math.abs(Math.sin(i * 13 + k * 7 + Math.floor(t * 12))) * 12)]).join("\n");
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {Array.from({ length: 27 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 40, top: ((t * (200 + (i % 5) * 60) + i * 137) % 2600) - 1300, font: `500 34px ${MONO}`, color: i % 7 === 0 ? "#CFFFDB" : G, opacity: 0.18 + (i % 4) * 0.08, whiteSpace: "pre", lineHeight: 1.1 }}>{col(i)}</div>)}
      <div style={{ position: "absolute", left: 340, top: 760, width: 400, height: 520 }}>
        <div style={{ position: "absolute", left: 70, top: broken ? -60 : 0, width: 260, height: 260, borderRadius: "130px 130px 0 0", border: `40px solid ${fixed ? LIME : broken ? RED : "#C9CED8"}`, borderBottom: "none", transform: broken ? "rotate(-25deg)" : "none", transformOrigin: "100% 100%", transition: "none" }} />
        <div style={{ position: "absolute", left: 0, top: 220, width: 400, height: 300, borderRadius: 40, background: fixed ? LIME : broken ? RED : "#C9CED8", boxShadow: `0 0 60px ${fixed ? LIME : broken ? RED : "rgba(255,255,255,0.3)"}`, display: "flex", alignItems: "center", justifyContent: "center", font: `400 110px ${ANTON}`, color: "#000" }}>{fixed ? "✓" : broken ? "!" : "●"}</div>
      </div>
      <div key={b} style={{ position: "absolute", top: 260, left: 60, right: 60, textAlign: "center", opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `400 140px ${ANTON}`, color: b === 2 ? RED : "#fff", lineHeight: 1, textShadow: "0 0 30px #000" }}>{HEAD(t)}</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1400, textAlign: "center", font: `800 46px ${GROT}`, color: b === 3 ? LIME : "#fff", background: "rgba(0,0,0,0.7)", padding: 16, borderRadius: 16 }}>{SUB(t)}</div>
      <Brand />
    </AbsoluteFill>
  );
};

// 21 BAR CHART TOWER
const V06: React.FC<{ t: number }> = ({ t }) => {
  const vals = [8, 92, 4, 10, 14, 9]; const b = B(t);
  return (
    <AbsoluteFill style={{ background: "#0C0E14" }}>
      <div key={b} style={{ position: "absolute", top: 260, left: 60, right: 60, opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `400 140px ${ANTON}`, color: b === 2 ? RED : "#fff", lineHeight: 1 }}>{HEAD(t)}</div>
        <div style={{ font: `800 40px ${GROT}`, color: "rgba(255,255,255,0.6)", marginTop: 10 }}>{SUB(t)}</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1640, height: 3, background: "rgba(255,255,255,0.3)" }} />
      {vals.map((v, i) => {
        const grow = i === 1 ? interpolate(t, [5, 6.4], [0.08, 1], { ...C, easing: Easing.out(Easing.cubic) }) : e(t, 2.5 + i * 0.12, 0.5) * 0.12 * (v / 14);
        const h = (b < 1 ? e(t, 0.5 + i * 0.12, 0.4) * 0.04 : grow) * 900;
        const hl = i === 1 && t > 5;
        return <div key={i} style={{ position: "absolute", left: 80 + i * 158, top: 1640 - h, width: 120, height: h, borderRadius: "14px 14px 0 0", background: hl ? `linear-gradient(${RED}, #7A0010)` : t > 7.5 ? LIME : "#3D6BFF", boxShadow: hl ? `0 0 50px ${RED}` : "none" }}>
          {hl && <div style={{ position: "absolute", top: -90, left: -60, width: 240, textAlign: "center", font: `400 70px ${ANTON}`, color: RED }}>₹{crore(t)} CR</div>}
          <div style={{ position: "absolute", top: h + 16, left: -20, width: 160, textAlign: "center", font: `800 24px ${GROT}`, color: "#fff" }}>{SHORT[i]}</div>
        </div>;
      })}
      {b === 3 && <div style={{ position: "absolute", left: 60, right: 60, top: 760, padding: 30, borderRadius: 24, background: LIME, font: `900 52px ${GROT}`, color: "#111", transform: `scale(${pop(LT(t), 0.1)})` }}>RBI: fraud mein 85% ya ₹25,000 tak wapas</div>}
      <Brand />
    </AbsoluteFill>
  );
};

// 22 BANK STATEMENT PRINT
const V07: React.FC<{ t: number }> = ({ t }) => {
  const rows = Array.from({ length: 40 }, (_, i) => [`${14 + Math.floor(i / 10)} DEC`, `UNKNOWN TXN #${(48211 + i * 37) % 99999}`, `-₹${((i * 7919) % 900 + 100) * 1000}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")]);
  const feed = interpolate(t, [2.5, 7.5], [0, 1500], C);
  const b = B(t);
  return (
    <AbsoluteFill style={{ background: "#1B1D22" }}>
      <div style={{ position: "absolute", left: 160, top: 640, width: 760, height: 60, borderRadius: 20, background: "#2E3138", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }} />
      <div style={{ position: "absolute", left: 200, top: 680, width: 680, height: 1240, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: -1500 + feed + 200, width: 680, background: "#FBFAF5", padding: "30px 34px", font: `500 26px ${MONO}`, color: "#222", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
          {rows.map((r, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px dashed #CCC", padding: "8px 0" }}><span>{r[0]}</span><span>{r[1]}</span><span style={{ color: RED, fontWeight: 800 }}>{r[2]}</span></div>)}
          <div style={{ marginTop: 20, font: `800 40px ${MONO}`, color: RED, textAlign: "right" }}>TOTAL: -₹92.54 CR</div>
        </div>
      </div>
      <div key={b} style={{ position: "absolute", top: 230, left: 60, right: 60, opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `400 140px ${ANTON}`, color: b === 2 ? RED : "#fff", lineHeight: 1 }}>{HEAD(t)}</div>
        <div style={{ font: `800 40px ${GROT}`, color: b === 3 ? LIME : "rgba(255,255,255,0.7)", marginTop: 10 }}>{b === 1 ? "1,113 transactions, sirf 4 din" : SUB(t)}</div>
      </div>
      <Brand />
    </AbsoluteFill>
  );
};

// 23 ATM SCREEN
const V08: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const scr = ["#0C3B8C", "#8C0C1C", "#8C0C1C", "#0F6B3A"][b];
  const msg = [["WELCOME", "11 din. 6 bank."], ["SYSTEM ERROR", "Cyber attack detected"], ["BALANCE", `-₹${crore(t)},00,00,000`], ["NEW RULE · 1 JAN", "₹25,000 tak wapas"]][b];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#3A3E47,#15171C)" }}>
      <div style={{ position: "absolute", left: 80, top: 300, width: 920, height: 1560, borderRadius: 50, background: "linear-gradient(180deg,#C9CDD5,#8D929C)", boxShadow: "0 40px 100px rgba(0,0,0,0.6)" }}>
        <div style={{ position: "absolute", left: 60, top: 50, right: 60, height: 90, borderRadius: 20, background: "#22262E", color: LIME, font: `900 44px ${GROT}`, display: "flex", alignItems: "center", justifyContent: "center" }}>paisa plot ATM</div>
        <div style={{ position: "absolute", left: 90, top: 190, right: 90, height: 640, borderRadius: 24, background: scr, boxShadow: "inset 0 0 0 16px #1A1D23, inset 0 0 80px rgba(0,0,0,0.5)", overflow: "hidden" }}>
          <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0 3px, transparent 3px 6px)" }} />
          <div key={b} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#fff", opacity: e(LT(t), 0, 0.15) }}>
            <div style={{ font: `800 40px ${MONO}`, opacity: 0.8 }}>{msg[0]}</div>
            <div style={{ font: `400 ${b === 2 ? 86 : 110}px ${ANTON}`, marginTop: 16, padding: "0 30px", lineHeight: 1 }}>{msg[1]}</div>
            {b === 1 && <div style={{ marginTop: 20, font: `800 28px ${MONO}`, opacity: Math.sin(t * 10) > 0 ? 1 : 0.2 }}>{SHORT.join(" · ")}</div>}
          </div>
        </div>
        <div style={{ position: "absolute", left: 250, top: 900, width: 420, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "✕", "0", "✓"].map((k, i) => {
            const pressed = Math.floor(t * 4) % 12 === i && t < 2.5;
            return <div key={k} style={{ height: 92, borderRadius: 16, background: k === "✕" ? "#C8302B" : k === "✓" ? "#2E9B53" : "#2A2E36", color: "#fff", font: `800 42px ${GROT}`, display: "flex", alignItems: "center", justifyContent: "center", transform: pressed ? "translateY(4px)" : "none", boxShadow: pressed ? "none" : "0 6px 0 #0E1014" }}>{k}</div>;
          })}
        </div>
        <div style={{ position: "absolute", left: 230, top: 1450, width: 460, height: 30, borderRadius: 15, background: "#1A1D23" }} />
      </div>
      <Brand color="#fff" />
    </AbsoluteFill>
  );
};

// 24 DOMINO FALL
const V09: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#FFF4E6,#F2DCC2)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, height: 560, background: "linear-gradient(#E3C9A8,#C9A984)" }} />
      {SHORT.map((s, i) => {
        const at = 2.6 + i * 0.32; const fall = interpolate(t, [at, at + 0.35], [0, 72], { ...C, easing: Easing.in(Easing.quad) });
        return <div key={s} style={{ position: "absolute", left: 90 + i * 150, top: 900, width: 100, height: 460, borderRadius: 16, background: fall > 1 ? RED : "#1B1A1F", transform: `rotate(${fall}deg)`, transformOrigin: "100% 100%", boxShadow: "8px 10px 0 rgba(0,0,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ transform: "rotate(-90deg)", font: `400 52px ${ANTON}`, color: "#fff", whiteSpace: "nowrap" }}>{s}</div>
        </div>;
      })}
      <div key={b} style={{ position: "absolute", top: 260, left: 60, right: 60, opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `400 150px ${ANTON}`, color: b === 2 ? RED : "#1B1A1F", lineHeight: 1 }}>{HEAD(t)}</div>
        <div style={{ font: `700 54px ${SERIF_I}`, color: b === 3 ? "#1E7145" : "#5A4A3A", marginTop: 10 }}>{b === 1 ? "ek ke baad ek..." : SUB(t)}</div>
      </div>
      {b === 3 && <div style={{ position: "absolute", left: 140, right: 140, top: 1500, padding: 24, borderRadius: 20, background: "#1E7145", color: "#fff", textAlign: "center", font: `900 48px ${GROT}`, transform: `scale(${pop(LT(t), 0.1)})` }}>RBI ka naya rule ✓</div>}
      <Brand color="#1B1A1F" />
    </AbsoluteFill>
  );
};

// 25 COIN DRAIN
const V10: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const level = t < 5 ? 1 - e(t, 2.6, 2.2) * 0.25 : t < 7.5 ? 0.75 - e(t, 5, 1.6) * 0.7 : 0.05 + e(t, 7.6, 1.2) * 0.3;
  const coins = Array.from({ length: 26 }, (_, i) => i);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 55%, #1E2A24, #070A08 75%)" }}>
      <div style={{ position: "absolute", left: 240, top: 700, width: 600, height: 820, borderRadius: "60px 60px 90px 90px", border: "10px solid rgba(255,255,255,0.35)", borderTop: "none", overflow: "hidden", background: "rgba(255,255,255,0.04)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${level * 100}%`, background: "repeating-radial-gradient(circle at 20% 30%, #F7D35C 0 18px, #C89A20 18px 22px, #E8BE3F 22px 40px)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: `${level * 100}%`, height: 30, background: "linear-gradient(#FFF1B0,#E8BE3F)", borderRadius: "50%" }} />
      </div>
      {t > 2.6 && t < 7.5 && coins.map((i) => {
        const p = ((t * 1.3 + i * 0.077) % 1);
        return <div key={i} style={{ position: "absolute", left: 520 + Math.sin(i * 3) * 30 + p * (i % 2 ? 160 : -160), top: 1520 + p * 420, width: 50, height: 50, borderRadius: 25, background: "radial-gradient(circle at 35% 30%, #FFF1B0, #C89A20)", border: "4px solid #9C7614", opacity: 1 - p, transform: `rotate(${p * 720}deg) scaleX(${Math.abs(Math.cos(p * 9))})` }} />;
      })}
      <div style={{ position: "absolute", left: 500, top: 1500, width: 80, height: 40, background: "#0A0D0B", borderRadius: "0 0 20px 20px", opacity: t > 2.6 && t < 7.5 ? 1 : 0 }} />
      <div key={b} style={{ position: "absolute", top: 260, left: 60, right: 60, textAlign: "center", opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `400 150px ${ANTON}`, color: b === 2 ? RED : b === 3 ? LIME : "#FFE58A", lineHeight: 1 }}>{HEAD(t)}</div>
        <div style={{ font: `800 44px ${GROT}`, color: "rgba(255,255,255,0.75)", marginTop: 10 }}>{SUB(t)}</div>
      </div>
      <Brand />
    </AbsoluteFill>
  );
};

// 26 3D CARD CAROUSEL
const V11: React.FC<{ t: number }> = ({ t }) => {
  const rot = t * 36; const b = B(t);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#14092B,#060312)" }}>
      <AbsoluteFill style={{ background: "radial-gradient(40% 20% at 50% 60%, rgba(140,90,255,0.35), transparent 70%)" }} />
      <div style={{ position: "absolute", left: 540, top: 1060, perspective: 2200 }}>
        <div style={{ transformStyle: "preserve-3d", transform: `rotateX(-8deg) rotateY(${rot}deg)` }}>
          {BANKS.map((x, i) => {
            const hit = t > 2.6 + i * 0.3;
            return <div key={x} style={{ position: "absolute", left: -170, top: -230, width: 340, height: 460, borderRadius: 30, transform: `rotateY(${i * 60}deg) translateZ(420px)`, background: hit ? "linear-gradient(160deg,rgba(255,45,61,0.85),rgba(120,0,20,0.85))" : "linear-gradient(160deg,rgba(255,255,255,0.22),rgba(255,255,255,0.06))", border: "2px solid rgba(255,255,255,0.35)", backfaceVisibility: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, padding: 20, textAlign: "center" }}>
              <div style={{ font: `400 70px ${ANTON}`, color: "#fff" }}>🏦</div>
              <div style={{ font: `900 38px ${GROT}`, color: "#fff" }}>{x}</div>
              <div style={{ font: `800 26px ${MONO}`, color: hit ? "#fff" : "rgba(255,255,255,0.5)" }}>{hit ? "ATTACKED" : "SECURE"}</div>
            </div>;
          })}
        </div>
      </div>
      <div key={b} style={{ position: "absolute", top: 260, left: 60, right: 60, textAlign: "center", opacity: e(LT(t), 0, 0.2) }}>
        <div style={{ font: `400 150px ${ANTON}`, color: b === 2 ? RED : b === 3 ? LIME : "#fff", lineHeight: 1 }}>{HEAD(t)}</div>
        <div style={{ font: `800 44px ${GROT}`, color: "rgba(255,255,255,0.75)", marginTop: 10 }}>{SUB(t)}</div>
      </div>
      <Brand />
    </AbsoluteFill>
  );
};

// 27 NEWSPAPER SPIN
const V12: React.FC<{ t: number }> = ({ t }) => {
  const b = B(t); const lt = LT(t);
  const spin = interpolate(lt, [0, 0.6], [720, 0], { ...C, easing: Easing.out(Easing.cubic) });
  const sc = interpolate(lt, [0, 0.6], [0.1, 1], { ...C, easing: Easing.out(Easing.cubic) });
  const heads = ["11 DIN MEIN 6 BANK", "BANKON PAR CYBER HAMLA", `₹${crore(t)} CRORE UDE`, "1 JAN SE NAYA RULE"];
  const subs = ["December ki sabse badi banking khabar", "Kotak, BOM, PSB, Indian Bank, BOI, CSB", "Bank of Maharashtra: 1,113 transactions, 4 din", "Fraud mein 85% ya ₹25,000 tak wapas"];
  return (
    <AbsoluteFill style={{ background: "#151515" }}>
      <AbsoluteFill style={{ background: "radial-gradient(50% 40% at 50% 50%, rgba(255,240,200,0.18), transparent 70%)" }} />
      <div key={b} style={{ position: "absolute", left: 90, top: 420, width: 900, height: 1180, background: "#F3EEDF", boxShadow: "0 40px 100px rgba(0,0,0,0.8)", transform: `rotate(${spin + (b % 2 ? 2 : -2)}deg) scale(${sc})`, padding: 46, overflow: "hidden" }}>
        <div style={{ font: `900 84px ${SERIF}`, color: "#111", textAlign: "center", borderBottom: "6px double #111", paddingBottom: 10 }}>The Paisa Times</div>
        <div style={{ display: "flex", justifyContent: "space-between", font: `700 22px ${GROT}`, color: "#333", padding: "8px 0", borderBottom: "2px solid #111" }}><span>DEC 2026</span><span>BANKING SPECIAL</span><span>₹5</span></div>
        <div style={{ font: `900 ${b === 2 ? 128 : 112}px ${SERIF}`, color: b === 2 ? "#B3121F" : "#111", lineHeight: 0.95, marginTop: 30, textAlign: "center" }}>{heads[b]}</div>
        <div style={{ font: `700 40px ${SERIF_I}`, color: "#333", textAlign: "center", marginTop: 24 }}>{subs[b]}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginTop: 40 }}>
          {[0, 1, 2].map((c) => <div key={c} style={{ font: `500 20px ${SERIF}`, color: "#555", lineHeight: 1.5, textAlign: "justify" }}>{"Banks reported cyber security incidents in December. Customers are advised to check recent transactions and report any fraud quickly. ".repeat(4)}</div>)}
        </div>
      </div>
      <Brand />
    </AbsoluteFill>
  );
};

const LIST2: [string, React.FC<{ t: number }>, [number, SfxName][]][] = [
  ["16 VAULT", V01, [[0.3, "tick"], [0.9, "tick"], [1.5, "tick"], [5, "boom"]]], ["17 GIANT TYPE", V02, []], ["18 DEBIT CARD", V03, [[2.6, "glitch"]]],
  ["19 RADAR", V04, [[0.4, "ding"], [1, "ding"], [1.6, "ding"], [2.2, "ding"], [2.8, "ding"], [3.4, "ding"]]], ["20 CODE RAIN", V05, [[2.6, "glitch"], [7.5, "ding"]]],
  ["21 BAR TOWER", V06, [[5, "riser"]]], ["22 STATEMENT", V07, [[2.6, "tick"], [3.6, "tick"], [4.6, "tick"], [5.6, "tick"], [6.6, "tick"]]], ["23 ATM", V08, [[0.25, "click"], [0.5, "click"], [0.75, "click"], [1, "click"], [2.5, "glitch"]]],
  ["24 DOMINO", V09, [[2.6, "pop"], [2.92, "pop"], [3.24, "pop"], [3.56, "pop"], [3.88, "pop"], [4.2, "pop"]]], ["25 COIN DRAIN", V10, []], ["26 CAROUSEL", V11, []], ["27 NEWSPAPER", V12, [[0, "whoosh"], [2.5, "whoosh"], [5, "whoosh"], [7.5, "whoosh"]]],
];
export const STYLE2_COUNT = LIST2.length;
export const PackStyle2: React.FC<{ n: number }> = ({ n }) => {
  const t = useCurrentFrame() / 30;
  const [name, Comp, hits] = LIST2[n];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Comp t={t} />
      <div style={{ position: "absolute", right: 40, top: 168, background: "rgba(0,0,0,0.7)", color: "#fff", font: `800 24px ${MONO}`, padding: "6px 12px", borderRadius: 8 }}>{name}</div>
      <MusicBed src="music/tension.wav" volume={0.18} total={PACK2_FRAMES} />
      {([[0.05, "riser"], [2.5, "whoosh"], [5, "boom"], [7.5, "impact"], ...hits] as [number, SfxName][]).map(([a, nm], i) => <Sfx key={i} at={Math.round(a * 30)} name={nm} volume={0.3} />)}
    </AbsoluteFill>
  );
};
