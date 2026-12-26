// Template trial: a Gen-Z narrator in the centre, words orbiting around him in 3D. 8 s, hook + fact #1, no voice.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DISPLAY, MONO, FONTS } from "../../fonts";
import { Sfx } from "../../motion";

const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 9) => Math.min(1.05, interpolate(f, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2.2)) }));
const LIME = "#D8FF3E", INK = "#121212", PINK = "#FF5FA2", SKIN = "#B97A56", SKIN_D = "#9A5F40", HOOD = "#2B2140";
export const GENZ_FRAMES = 240;

const TALK: [number, number][] = [[4, 70], [84, 112], [124, 200]];
const talking = (f: number) => TALK.some(([a, b]) => f >= a && f < b);

/** The narrator: oversized hoodie, messy fringe, shades on head, headphones round the neck. */
const Kid: React.FC<{ f: number; raise: number; coin: number; shock: number }> = ({ f, raise, coin, shock }) => {
  const bob = Math.sin(f / 7) * 6;
  const open = talking(f) ? (Math.sin(f * 1.3) * 0.5 + 0.5) * (0.6 + 0.4 * Math.sin(f * 0.37)) : 0;
  const blink = f % 75 > 71 ? 0.1 : 1;
  const armR = interpolate(raise, [0, 1], [18, 128]); // right arm (viewer left) goes up holding the coin
  const armL = -14 + Math.sin(f / 9) * (talking(f) ? 14 : 4);
  return (
    <svg width={620} height={1000} viewBox="0 0 620 1000" style={{ overflow: "visible" }}>
      <ellipse cx={310} cy={975} rx={210} ry={26} fill="rgba(0,0,0,0.25)" />
      <g transform={`translate(0 ${bob})`}>
        {/* legs + sneakers */}
        <path d="M205 640 L190 930 L290 930 L300 660 Z" fill="#5E6B3A" />
        <path d="M415 640 L430 930 L330 930 L320 660 Z" fill="#56632F" />
        <rect x={168} y={918} width={140} height={46} rx={23} fill="#fff" stroke={INK} strokeWidth={6} />
        <rect x={312} y={918} width={140} height={46} rx={23} fill="#fff" stroke={INK} strokeWidth={6} />
        <rect x={168} y={946} width={140} height={14} rx={7} fill={PINK} />
        <rect x={312} y={946} width={140} height={14} rx={7} fill={PINK} />
        {/* left arm (viewer right) */}
        <g transform={`translate(440 380) rotate(${armL})`}>
          <rect x={-40} y={0} width={80} height={230} rx={40} fill={HOOD} />
          <circle cx={0} cy={240} r={36} fill={SKIN} />
        </g>
        {/* hoodie body */}
        <path d="M150 380 Q310 330 470 380 L495 680 Q310 720 125 680 Z" fill={HOOD} />
        <path d="M230 560 L390 560 L380 640 L240 640 Z" fill="#3A2D57" />
        <text x={310} y={505} textAnchor="middle" fontFamily={DISPLAY} fontSize={64} fill={LIME}>NO CAP</text>
        <path d="M285 390 L280 470" stroke={LIME} strokeWidth={8} strokeLinecap="round" />
        <path d="M335 390 L340 470" stroke={LIME} strokeWidth={8} strokeLinecap="round" />
        {/* right arm (viewer left), raises the coin */}
        <g transform={`translate(180 385) rotate(${armR})`}>
          <rect x={-40} y={0} width={80} height={230} rx={40} fill={HOOD} />
          <circle cx={0} cy={240} r={36} fill={SKIN} />
          {coin > 0 && (
            <g transform={`translate(0 300) rotate(${-armR}) scale(${coin}) scale(${Math.max(0.08, Math.abs(Math.cos(f / 6)))} 1)`}>
              <circle r={70} fill="#E9B949" stroke="#7A520C" strokeWidth={9} />
              <text y={24} textAnchor="middle" fontFamily={DISPLAY} fontSize={66} fill="#6B4708">₹1</text>
            </g>
          )}
        </g>
        {/* neck, headphones */}
        <rect x={280} y={300} width={60} height={70} fill={SKIN_D} />
        <path d="M215 365 Q310 420 405 365" stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
        <rect x={190} y={340} width={52} height={70} rx={20} fill={INK} />
        <rect x={378} y={340} width={52} height={70} rx={20} fill={INK} />
        <rect x={197} y={350} width={38} height={50} rx={14} fill={LIME} />
        <rect x={385} y={350} width={38} height={50} rx={14} fill={LIME} />
        {/* head */}
        <g transform={`rotate(${Math.sin(f / 13) * 4 + shock * -6} 310 220)`}>
          <ellipse cx={208} cy={215} rx={22} ry={32} fill={SKIN_D} />
          <ellipse cx={412} cy={215} rx={22} ry={32} fill={SKIN_D} />
          <circle cx={410} cy={244} r={6} fill="#EDEDED" />
          <ellipse cx={310} cy={205} rx={105} ry={125} fill={SKIN} />
          {/* messy fringe */}
          <path d="M200 175 Q190 70 300 60 Q420 55 425 170 Q400 120 370 140 Q350 95 320 135 Q295 95 270 140 Q245 105 225 150 Z" fill="#1B1410" />
          {/* shades pushed up */}
          <g transform="translate(0 -6)">
            <rect x={228} y={96} width={70} height={36} rx={14} fill={INK} />
            <rect x={322} y={96} width={70} height={36} rx={14} fill={INK} />
            <rect x={296} y={108} width={28} height={8} fill={INK} />
            <rect x={236} y={102} width={22} height={8} rx={4} fill={PINK} opacity={0.8} />
            <rect x={330} y={102} width={22} height={8} rx={4} fill={PINK} opacity={0.8} />
          </g>
          {/* brows */}
          <rect x={245} y={158 - shock * 14} width={46} height={10} rx={5} fill="#1B1410" transform={`rotate(${-6 - shock * 8} 268 163)`} />
          <rect x={330} y={158 - (raise > 0.5 ? 12 : 0) - shock * 14} width={46} height={10} rx={5} fill="#1B1410" transform={`rotate(${6 + shock * 8} 353 163)`} />
          {/* eyes */}
          <ellipse cx={268} cy={195} rx={13} ry={16 * blink * (1 + shock * 0.3)} fill={INK} />
          <ellipse cx={352} cy={195} rx={13} ry={16 * blink * (1 + shock * 0.3)} fill={INK} />
          <circle cx={272} cy={190} r={4} fill="#fff" opacity={blink} />
          <circle cx={356} cy={190} r={4} fill="#fff" opacity={blink} />
          {/* nose + mouth */}
          <path d="M310 205 Q300 240 318 242" stroke={SKIN_D} strokeWidth={6} fill="none" strokeLinecap="round" />
          {open > 0.05 ? (
            <ellipse cx={310} cy={272} rx={30 - open * 6} ry={6 + open * 20} fill="#4A1F1A" />
          ) : (
            <path d="M282 268 Q312 290 340 266" stroke="#4A1F1A" strokeWidth={8} fill="none" strokeLinecap="round" />
          )}
          {/* little smirk dimple */}
          <circle cx={350} cy={262} r={4} fill={SKIN_D} />
        </g>
      </g>
    </svg>
  );
};

/** Words on a tilted 3D ring round the narrator; the back half passes behind him. */
const Orbit: React.FC<{ f: number; words: string[]; from: number; to: number; speed: number; rx: number; ry: number; cy: number; front: boolean; size: number; color?: (i: number) => string }> = ({ f, words, from, to, speed, rx, ry, cy, front, size, color }) => {
  if (f < from || f >= to) return null;
  const k = e(f, from, 10) * (1 - e(f, to - 8, 8));
  return (
    <>
      {words.map((w, i) => {
        const th = (i / words.length) * Math.PI * 2 + (f - from) * speed;
        const z = Math.sin(th);
        if (front !== z > 0) return null;
        const x = 540 + Math.cos(th) * rx * k, y = cy + z * ry * k;
        const s = 0.62 + 0.38 * (z + 1) / 2;
        return (
          <div key={w + i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s * k})`, opacity: 0.35 + 0.65 * (z + 1) / 2,
            fontFamily: DISPLAY, fontSize: size, color: color ? color(i) : "#fff", whiteSpace: "nowrap", textShadow: "0 6px 18px rgba(0,0,0,0.35)", WebkitTextStroke: `3px ${INK}` }}>{w}</div>
        );
      })}
    </>
  );
};

export const OptGenZ: React.FC = () => {
  const f = useCurrentFrame();
  const F1 = 118; // fact #1 starts
  const raise = e(f, F1 + 6, 12);
  const coin = pop(f, F1 + 14);
  const shock = f >= 196 ? 1 - e(f, 220, 14) : 0;
  const hookWords = ["DOSTON", "KE BEECH", "SMART", "DIKHNA", "HAI?", "😎"];
  const facts = ["₹1.11", "UPI 49%", "₹5 LAKH", "RULE 72", "42%"];
  const ringWords = ["₹1 KA SIKKA", "₹1.11 MEIN", "RTI 2018", "SARKAR KO GHAATA"];
  const orbitCol = (i: number) => (i % 2 ? LIME : "#fff");
  return (
    <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 55%, #7B4DFF 0%, #3B1E99 55%, #1A0B4D 100%)`, overflow: "hidden" }}>
      {/* sticker confetti */}
      {Array.from({ length: 18 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 211) % 1080, top: 200 + ((i * 337) % 1400), width: 18, height: 18, borderRadius: i % 3 ? 4 : 9, background: [LIME, PINK, "#fff"][i % 3],
          transform: `rotate(${f * (i % 2 ? 2 : -2) + i * 40}deg) translateY(${Math.sin((f + i * 9) / 20) * 14}px)`, opacity: 0.55 }} />
      ))}
      {/* back half of the rings */}
      <Orbit f={f} words={hookWords} from={0} to={84} speed={0.045} rx={440} ry={110} cy={1180} front={false} size={120} color={orbitCol} />
      <Orbit f={f} words={facts} from={84} to={F1} speed={0.16} rx={450} ry={110} cy={1180} front={false} size={130} color={(i) => [LIME, "#fff", PINK, "#fff", LIME][i]} />
      <Orbit f={f} words={ringWords} from={F1 + 20} to={GENZ_FRAMES} speed={0.05} rx={450} ry={110} cy={1180} front={false} size={84} color={orbitCol} />
      {/* narrator */}
      <div style={{ position: "absolute", left: 230, top: 640, transform: `scale(${1.08 + 0.1 * pop(f, 0, 12)})`, transformOrigin: "50% 100%" }}>
        <Kid f={f} raise={raise} coin={coin} shock={shock} />
      </div>
      {/* front half */}
      <Orbit f={f} words={hookWords} from={0} to={84} speed={0.045} rx={440} ry={110} cy={1180} front size={120} color={orbitCol} />
      <Orbit f={f} words={facts} from={84} to={F1} speed={0.16} rx={450} ry={110} cy={1180} front size={130} color={(i) => [LIME, "#fff", PINK, "#fff", LIME][i]} />
      <Orbit f={f} words={ringWords} from={F1 + 20} to={GENZ_FRAMES} speed={0.05} rx={450} ry={110} cy={1180} front size={84} color={orbitCol} />

      {/* top line */}
      {f < 84 && (
        <div style={{ position: "absolute", top: 260, left: 80, right: 80, textAlign: "center", fontFamily: DISPLAY, fontSize: 96, lineHeight: 1.05, color: "#fff", WebkitTextStroke: `4px ${INK}` }}>
          <span style={{ opacity: e(f, 4) }}>DOSTON KE BEECH </span><br />
          <span style={{ color: LIME, display: "inline-block", transform: `scale(${pop(f, 22)})` }}>SMART</span>{" "}
          <span style={{ opacity: e(f, 34) }}>DIKHNA HAI?</span>
        </div>
      )}
      {f >= 84 && f < F1 && (
        <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", transform: `scale(${pop(f, 86)})` }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 200, color: LIME, WebkitTextStroke: `5px ${INK}` }}>5</span>
          <span style={{ fontFamily: DISPLAY, fontSize: 110, color: "#fff", WebkitTextStroke: `4px ${INK}` }}> BAATEIN</span>
        </div>
      )}
      {f >= F1 && (
        <>
          <div style={{ position: "absolute", top: 240, left: 90, transform: `rotate(-8deg) scale(${pop(f, F1)})` }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 120, color: INK, background: LIME, padding: "0 28px", borderRadius: 20, border: `6px solid ${INK}` }}>#1</span>
          </div>
          <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 200, color: "#fff", WebkitTextStroke: `6px ${INK}`,
            transform: `scale(${f >= 160 ? 1 + 0.15 * (1 - e(f, 160, 8)) : 0})` }}>₹1.11</div>
          <div style={{ position: "absolute", top: 1660, left: 0, right: 0, textAlign: "center", opacity: e(f, 170) }}>
            <span style={{ fontFamily: FONTS.Poppins, fontWeight: 900, fontSize: 46, color: INK, background: "#fff", padding: "10px 26px", borderRadius: 16, border: `5px solid ${INK}` }}>₹1 ka sikka banane mein lagte hain 😳</span>
          </div>
          {shock > 0 && <div style={{ position: "absolute", top: 520, left: 760, fontSize: 120, transform: `scale(${pop(f, 196)}) rotate(12deg)` }}>🤯</div>}
        </>
      )}
      <div style={{ position: "absolute", top: 1780, left: 0, right: 0, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 26, color: "rgba(255,255,255,0.7)" }}>@the.paisa.plot</div>
      <Sfx at={0} name="boom" volume={0.35} /><Sfx at={22} name="pop" volume={0.3} /><Sfx at={84} name="whoosh" volume={0.35} /><Sfx at={F1} name="impact" volume={0.4} />
      <Sfx at={F1 + 14} name="ding" volume={0.3} /><Sfx at={160} name="boom" volume={0.4} /><Sfx at={196} name="pop" volume={0.3} />
    </AbsoluteFill>
  );
};
