// Reel "pp-copper" v3 (@the.paisa.plot): copper wire recycling, story told through Ramesh (an example character).
// Style "Copper Noir": full-bleed real photos (Wikimedia Commons) with slow push-ins, film grain, copper headlines,
// chapter stamps, and an open-loop "1 GALTI" lock badge that stays on screen until it unlocks at line 9.
// Numbers: ₹1,100/kg = LME $12,000/t x ₹92.79 (Moneycontrol, 22 Dec 2026), international price of new copper;
// ₹3.5 lakh = small granulator dealer listing (IndiaMART). Script: projects/pp-copper/script-v3-draft.txt.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { Chip, DISPLAY, MONO, UI } from "../../paisaplot/Plot";
import words from "../../../public/reels/pp-copper/captions.words.json";

export const AUDIO = "reels/pp-copper/vo.wav";
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const LAST = words[words.length - 1].end;
export const durationInFrames = F(LAST + 1.0);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.out(Easing.back(1.8));
const pop = (f: number, at: number) => interpolate(f, [at - 3, at + 7], [0, 1], { ...clamp, easing: back });
const ease = (f: number, at: number, d = 14) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

const INK = "#0C0B0A", PAPER = "#F5EFE6", CU = "#E0823A", CU2 = "#FFC27A", CU3 = "#B4561E", RED = "#FF3B30", LIME = "#D8FF3E";
const img = (n: string) => staticFile(`reels/pp-copper/img/${n}.jpg`);

const S = {
  hook: [0, W(22)], ramesh: [W(22), W(38)], cut: [W(38), W(50)], realize: [W(50), W(62)], secret: [W(62), W(80)],
  machine: [W(80), W(95)], problem: [W(95), W(110)], fix: [W(110), W(123)], galti: [W(123), W(137)], cta: [W(137), W(152)], outro: [W(152), durationInFrames],
} as const;
const KEYS = /^(andha|paisa|galti\??|ramesh|kabaadi|copper!?|₹1,100|kilo!?|kaun\?|quality|brass|bartan|granulator,?|₹3\.5|plastic|udhaar|working|capital|pollution|permission|shehar|comment|plan|dm|follow|kabaad)[.,!?:…]*$/i;

/* ---------------------------------------------------------------- look */
/** Full-bleed photo with a slow push-in, copper grade, vignette. */
const Photo: React.FC<{ src: string; from: number; to: number; pos?: string; z0?: number; z1?: number; dx?: number; tint?: string; dim?: number; blur?: number }> = ({ src, from, to, pos = "50% 50%", z0 = 1.08, z1 = 1.22, dx = 0, tint = CU, dim = 0.45, blur = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [from, to], [0, 1], clamp);
  const fade = interpolate(f, [from - 2, from + 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade, overflow: "hidden" }}>
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z0 + (z1 - z0) * p}) translateX(${dx * p}px)`, filter: `saturate(1.15) contrast(1.08) blur(${blur}px)` }} />
      <AbsoluteFill style={{ background: tint, mixBlendMode: "soft-light", opacity: 0.35 }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(12,11,10,${dim + 0.25}) 0%, rgba(12,11,10,${dim * 0.5}) 35%, rgba(12,11,10,${dim * 0.6}) 60%, rgba(12,11,10,${dim + 0.35}) 100%)` }} />
    </AbsoluteFill>
  );
};
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: 0.13, mixBlendMode: "overlay" }}>
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 12} /></filter>
        <rect width="1080" height="1920" filter="url(#g)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 60% at 50% 50%, transparent 55%, rgba(0,0,0,0.65) 100%)" }} />
    </AbsoluteFill>
  );
};
const cuText: React.CSSProperties = { background: `linear-gradient(180deg, #FFE2B8 0%, ${CU2} 35%, ${CU} 70%, ${CU3} 100%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: "drop-shadow(0 6px 0 rgba(0,0,0,0.6)) drop-shadow(0 14px 30px rgba(0,0,0,0.6))" };

/** Big headline: one white line, one copper line. */
const Head: React.FC<{ at: number; a?: string; b: string; top?: number; size?: number; bAt?: number }> = ({ at, a, b, top = 300, size: size0 = 120, bAt }) => {
  const f = useCurrentFrame();
  const size = size0 * 0.95;
  const k = pop(f, at), k2 = pop(f, bAt ?? at + 4);
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, textAlign: "center", textTransform: "uppercase" }}>
      {a ? <div style={{ fontFamily: DISPLAY, fontSize: size * 0.55, color: PAPER, lineHeight: 1, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 24}px)`, textShadow: "0 4px 20px rgba(0,0,0,0.8)" }}>{a}</div> : null}
      <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 0.98, marginTop: 8, ...cuText, opacity: Math.min(1, k2 * 1.5), transform: `scale(${Math.min(1, 0.8 + 0.2 * k2)})` }}>{b}</div>
    </div>
  );
};
/** Chapter stamp, top-left. */
const Stamp: React.FC<{ at: number; n: string; t: string }> = ({ at, n, t }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, 10);
  return (
    <div style={{ position: "absolute", top: 236, left: 60, display: "flex", alignItems: "center", gap: 12, opacity: k, transform: `translateX(${(1 - k) * -40}px)` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK, background: CU2, padding: "6px 12px", borderRadius: 8 }}>CH {n}</div>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: PAPER, letterSpacing: 3 }}>{t}</div>
    </div>
  );
};
const Pill: React.FC<{ at: number; text: string; top: number; bg?: string; ink?: string; size?: number; left?: number; width?: number }> = ({ at, text, top, bg = CU2, ink = INK, size = 46, left = 60, width = 900 }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  if (f < at - 3) return null;
  return (
    <div style={{ position: "absolute", top, left, width, display: "flex", justifyContent: "center" }}>
      <div data-el="pill" data-kind="content" style={{ background: bg, color: ink, fontFamily: UI, fontWeight: 900, fontSize: size, padding: "14px 30px", borderRadius: 999, transform: `scale(${k})`, boxShadow: "0 12px 30px rgba(0,0,0,0.45)", whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};
const Emo: React.FC<{ n: string; at: number; x: number; y: number; s?: number }> = ({ n, at, x, y, s = 130 }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  if (f < at - 3) return null;
  return <Img src={staticFile(`emoji/${n}.png`)} style={{ position: "absolute", left: x, top: y, width: s, height: s, transform: `scale(${k}) rotate(${Math.sin(f / 9) * 6}deg)` }} />;
};

/** The open loop: a lock badge teased in the hook, parked top-right, unlocked at line 9. */
const LockBadge: React.FC = () => {
  const f = useCurrentFrame();
  const born = W(15), park = W(22), open = W(125), done = W(137);
  if (f < born - 2 || f >= done) return null;
  const big = interpolate(f, [park - 6, park + 8], [1, 0], clamp);          // 1 = centre, 0 = parked
  const back2 = interpolate(f, [open - 14, open], [0, 1], clamp);             // returns to centre for the reveal
  const c = Math.max(big, back2);
  const x = 540 + (850 - 540) * (1 - c), y = 1230 + (300 - 1230) * (1 - c), s = 0.55 + 0.45 * c;
  const unlocked = f >= open + 6;
  const pulse = 1 + 0.06 * Math.sin(f / 5) * (1 - c);
  return (
    <div style={{ position: "absolute", left: x - 170, top: y - 70, width: 340, display: "flex", justifyContent: "center", transform: `scale(${s * pulse * pop(f, born)})` }}>
      <div data-el="badge" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, background: unlocked ? LIME : RED, color: unlocked ? INK : "#fff", padding: "16px 26px", borderRadius: 22, fontFamily: DISPLAY, fontSize: 52, boxShadow: `0 0 ${30 + 20 * Math.sin(f / 4)}px ${unlocked ? LIME : RED}AA`, whiteSpace: "nowrap" }}>
        <Img src={staticFile(`emoji/${unlocked ? "check" : "locked"}.png`)} style={{ width: 58, height: 58 }} />{unlocked ? "GALTI KHULI" : "1 GALTI"}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- scenes */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f < 10 ? Math.sin(f * 2.5) * (10 - f) : 0;
  return (
    <>
      <Photo src={img("scrap")} from={0} to={S.hook[1]} z0={1.3} z1={1.08} dim={0.5} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
        <Head at={0} a="Ek aisa business" b="ANDHA PAISA" bAt={0} size={145} top={330} />
        <Emo n="money-wings" at={W(6)} x={820} y={300} s={120} />
        {f < W(15) - 2 ? <Pill at={W(8)} text="END TAK RUKNA ⏳" top={700} bg={PAPER} /> : null}
      </div>
    </>
  );
};
const Ramesh: React.FC = () => {
  const [a, b] = S.ramesh;
  return (
    <>
      <Photo src={img("reel")} from={a} to={W(32)} z0={1.1} z1={1.25} dx={-30} dim={0.5} />
      <Photo src={img("yard")} from={W(32)} to={b} z0={1.15} z1={1.3} dim={0.5} />
      <Stamp at={a} n="1" t="KABAAD" />
      <Head at={a} a="Ramesh · kabaadi" b="PURANE WIRE" top={330} size={130} />
      <Pill at={W(26)} text="wire · cable · motor winding" top={640} bg="rgba(12,11,10,0.75)" ink={PAPER} size={40} />
      <Pill at={W(33)} text="KAUDIYON KE BHAAV 📉" top={760} bg={RED} ink="#fff" />
      <div style={{ position: "absolute", top: 1360, left: 60, width: 900, textAlign: "center", fontFamily: MONO, fontSize: 22, color: "rgba(245,239,230,0.6)" }}>Ramesh = example kirdaar</div>
    </>
  );
};
const Cut: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = S.cut;
  const flash = interpolate(f, [W(43) - 1, W(43) + 2, W(43) + 9], [0, 0.85, 0], clamp);
  const price = Math.round(interpolate(f, [W(48) - 4, W(48) + 14], [0, 1100], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <>
      <Photo src={img("strands")} from={a} to={W(45)} z0={1.0} z1={1.5} pos="60% 55%" dim={0.55} />
      <Photo src={img("nugget")} from={W(45)} to={b} z0={1.05} z1={1.2} dim={0.55} tint={CU3} />
      <AbsoluteFill style={{ background: CU2, opacity: flash, mixBlendMode: "screen" }} />
      <Head at={a} a="ek din wire kaata… andar" b="COPPER!" bAt={W(44)} top={330} size={158} />
      {f >= W(45) - 3 ? (
        <div data-el="price" data-kind="content" style={{ position: "absolute", top: 760, left: 60, width: 900, textAlign: "center", transform: `scale(${pop(f, W(47))})` }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 190, lineHeight: 1, ...cuText }}>₹{price.toLocaleString("en-IN")}</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 64, color: PAPER, marginTop: 4 }}>PER KILO</div>
          <div style={{ fontFamily: MONO, fontSize: 24, color: "rgba(245,239,230,0.75)", marginTop: 14 }}>international bhaav · LME $12,000/t × ₹92.79</div>
        </div>
      ) : null}
    </>
  );
};
const Realize: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = S.realize;
  const strike = ease(f, W(52), 10);
  return (
    <>
      <Photo src={img("nugget")} from={a} to={b} z0={1.2} z1={1.35} dim={0.6} tint={CU3} />
      <div data-el="swap" data-kind="content" style={{ position: "absolute", top: 380, left: 60, width: 900, textAlign: "center", textTransform: "uppercase" }}>
        <div style={{ position: "relative", display: "inline-block", fontFamily: DISPLAY, fontSize: 122, color: "rgba(245,239,230,0.85)", opacity: Math.min(1, pop(f, a)) }}>
          KABAAD
          <div style={{ position: "absolute", left: 0, right: 0, top: "52%", height: 14, background: RED, transform: `scaleX(${strike})`, transformOrigin: "left", borderRadius: 7 }} />
        </div>
        <div style={{ fontFamily: DISPLAY, fontSize: 148, lineHeight: 1, ...cuText, opacity: Math.min(1, pop(f, W(53)) * 1.5), transform: `scale(${Math.min(1, 0.7 + 0.3 * pop(f, W(53)))})` }}>COPPER</div>
      </div>
      <Pill at={W(57)} text="PAR LEGA KAUN? 🤔" top={860} bg={PAPER} size={56} />
    </>
  );
};
const Secret: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = S.secret;
  const spin = (f - a) * 3;
  return (
    <>
      <Photo src={img("fittings")} from={a} to={W(71)} z0={1.1} z1={1.25} dim={0.55} />
      <Photo src={img("pot")} from={W(71)} to={b} z0={1.05} z1={1.2} dim={0.5} />
      <Stamp at={a} n="2" t="RAAZ" />
      <Head at={a} a="yahi hai raaz" b="QUALITY NAHI GIRTI" top={320} size={96} bAt={W(68)} />
      {f < W(71) ? (
        <div style={{ position: "absolute", top: 640, left: 390, width: 300, height: 300, opacity: pop(f, W(63)) }}>
          <svg viewBox="0 0 300 300" style={{ transform: `rotate(${spin}deg)` }}>
            <circle cx="150" cy="150" r="120" fill="none" stroke={CU2} strokeWidth="14" strokeDasharray="60 22" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 60, color: PAPER, textAlign: "center", lineHeight: 1 }}>PIGHLAO<br />♻︎ ∞</div>
        </div>
      ) : null}
      <Pill at={W(72)} text="BRASS WALE ✅" top={700} />
      <Pill at={W(74)} text="BARTAN WALE ✅" top={820} />
      <Pill at={W(76)} text="SAB YAHI LETE HAIN" top={940} bg={PAPER} />
    </>
  );
};
const Machine: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = S.machine;
  const run = f >= W(89) - 4;
  const bits = Array.from({ length: 22 }, (_, i) => i);
  return (
    <>
      <Photo src={img("reel")} from={a} to={b} z0={1.15} z1={1.3} dim={0.7} blur={3} />
      <Stamp at={a} n="3" t="MACHINE" />
      <Head at={a} a="Ramesh laaya" b="GRANULATOR" top={320} size={120} bAt={W(84)} />
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 140, top: 650, width: 800, height: 560, opacity: ease(f, a + 4, 10) }}>
        <svg viewBox="0 0 800 560" width="800" height="560">
          <polygon points="300,40 500,40 450,150 350,150" fill="#3A3A3A" stroke={CU2} strokeWidth="5" />
          <rect x="250" y="150" width="300" height="200" rx="22" fill="#2B2B2B" stroke={CU2} strokeWidth="5" />
          <circle cx="400" cy="250" r="56" fill="none" stroke={PAPER} strokeWidth="8" strokeDasharray="20 14" transform={`rotate(${run ? (f - a) * 18 : 0} 400 250)`} />
          <rect x="230" y="350" width="120" height="40" fill="#333" /><rect x="450" y="350" width="120" height="40" fill="#333" />
          {run ? bits.map((i) => {
            const t = ((f - W(89) + i * 3) % 30) / 30;
            return <React.Fragment key={i}>
              <circle cx={290 + ((i * 37) % 40) - 20} cy={390 + t * 150} r="7" fill="#8C8C8C" opacity={f >= W(91) - 2 ? 1 : 0} />
              <circle cx={510 + ((i * 53) % 40) - 20} cy={390 + t * 150} r="7" fill={CU} opacity={f >= W(92) - 2 ? 1 : 0} />
            </React.Fragment>;
          }) : null}
        </svg>
      </div>
      <Pill at={W(91)} text="PLASTIC" top={1225} left={140} width={300} bg="#8C8C8C" ink="#fff" size={40} />
      <Pill at={W(93)} text="COPPER" top={1225} left={580} width={300} size={40} />
      <Pill at={W(85)} text="₹3.5 LAKH SE (listed)" top={560} bg={PAPER} size={44} />
    </>
  );
};
const Problem: React.FC = () => {
  const [a, b] = S.problem;
  return (
    <>
      <Photo src={img("yard")} from={a} to={b} z0={1.25} z1={1.1} dim={0.55} tint="#7A1A10" />
      <Stamp at={a} n="4" t="MUSHKIL" />
      <Head at={a} a="par asli" b="MUSHKIL" top={330} size={160} bAt={W(97)} />
      <Pill at={W(102)} text="ROZ MAAL CHAHIYE 🚛" top={700} bg={PAPER} />
      <Pill at={W(107)} text="UDHAAR ❌  CASH TURANT" top={830} bg={RED} ink="#fff" />
    </>
  );
};
const Fix: React.FC = () => {
  const [a, b] = S.fix;
  return (
    <>
      <Photo src={img("extreel")} from={a} to={b} z0={1.1} z1={1.25} dim={0.6} blur={2} />
      <Head at={a} a="Ramesh ka jugaad" b="RISHTE" top={320} size={140} bAt={W(115)} />
      <Pill at={W(111)} text="🧹 KABAADI" top={640} />
      <Pill at={W(112)} text="🔌 ELECTRICIAN" top={760} />
      <Pill at={W(113)} text="🏗️ CONTRACTOR" top={880} />
      <Emo n="money-bag" at={W(118)} x={140} y={1010} s={140} />
      <Pill at={W(118)} text="WORKING CAPITAL" top={1040} left={300} width={640} bg={LIME} size={48} />
    </>
  );
};
const Galti: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = S.galti;
  const stamp = interpolate(f, [W(126) - 2, W(126) + 5], [2.2, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 60% at 50% 45%, #3A0B07, ${INK} 75%)` }} />
      <Stamp at={a} n="5" t="WO GALTI" />
      <Head at={a} a="aur wo" b="GALTI?" top={320} size={158} />
      {f >= W(126) - 2 ? (
        <div data-el="stamp" data-kind="content" style={{ position: "absolute", top: 640, left: 140, width: 800, padding: "26px 20px", border: `10px solid ${RED}`, borderRadius: 26, textAlign: "center", transform: `scale(${stamp}) rotate(-4deg)`, color: RED }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 66, lineHeight: 1.05 }}>POLLUTION BOARD<br />PERMISSION KE BINA</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 92, color: PAPER, marginTop: 8 }}>SHURU KARNA</div>
        </div>
      ) : null}
      <Pill at={W(134)} text="🚫 YE MAT KARNA!" top={1010} bg={RED} ink="#fff" size={58} />
    </>
  );
};
const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = S.cta;
  const typed = "COPPER".slice(0, Math.max(0, Math.floor((f - W(146)) / 3)));
  return (
    <>
      <Photo src={img("scrap")} from={a} to={b} z0={1.3} z1={1.15} dim={0.72} blur={4} />
      <Head at={a} a="poora plan chahiye?" b="FREE GUIDE" top={320} size={130} bAt={W(138)} />
      <Pill at={W(140)} text="⚙️ MACHINE" top={600} left={60} width={300} size={38} />
      <Pill at={W(141)} text="📄 LICENCE" top={600} left={360} width={300} size={38} />
      <Pill at={W(142)} text="🚛 MAAL" top={600} left={660} width={300} size={38} />
      <div data-el="comment" data-kind="content" style={{ position: "absolute", top: 740, left: 140, width: 800, background: "#fff", borderRadius: 30, padding: "26px 30px", transform: `scale(${Math.min(1, pop(f, W(145)))})`, opacity: f >= W(145) - 3 ? 1 : 0, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30, color: "#888" }}>💬 Comment karo</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 96, color: INK, marginTop: 6, letterSpacing: 2 }}>{typed}<span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0.2, color: CU }}>|</span></div>
      </div>
      <Pill at={W(148)} text="📩 GUIDE DM MEIN" top={1010} bg={LIME} size={52} />
    </>
  );
};
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const [a, b] = S.outro;
  return (
    <>
      <Photo src={img("nugget")} from={a} to={b} z0={1.05} z1={1.25} dim={0.6} tint={CU3} />
      <Pill at={a + 2} text="🔔 FOLLOW PAISA PLOT" top={330} bg={LIME} size={52} />
      <Head at={W(161)} a="kyunki" b="ANDHA PAISA" top={520} size={140} bAt={W(161)} />
      <Head at={W(163)} b="KABAAD MEIN HAI" top={760} size={110} />
      <div style={{ position: "absolute", top: 1360, left: 60, width: 900, textAlign: "center", fontFamily: MONO, fontSize: 20, color: "rgba(245,239,230,0.55)" }}>photos: Wikimedia Commons</div>
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/tension.wav" volume={0.1} total={durationInFrames} />
    <Sfx at={0} name="impact" />
    <Sfx at={W(5)} name="boom" />
    <Sfx at={W(15)} name="heartbeat" />
    {[S.ramesh, S.cut, S.realize, S.secret, S.machine, S.problem, S.fix, S.cta, S.outro].map((s, i) => <Sfx key={i} at={s[0]} name="whoosh" />)}
    <Sfx at={W(33)} name="pop" />
    <Sfx at={W(43)} name="ding" />
    <Sfx at={W(48)} name="riser" />
    <Sfx at={W(52)} name="glitch" />
    <Sfx at={W(61)} name="pop" />
    <Sfx at={W(68)} name="impact" />
    <Sfx at={W(72)} name="pop" />
    <Sfx at={W(74)} name="pop" />
    <Sfx at={W(85)} name="ding" />
    <Sfx at={W(89)} name="tick" />
    <Sfx at={W(97)} name="boom" />
    <Sfx at={W(108)} name="glitch" />
    <Sfx at={W(118)} name="ding" />
    <Sfx at={W(123)} name="heartbeat" />
    <Sfx at={W(126)} name="impact" />
    <Sfx at={W(134)} name="boom" />
    <Sfx at={W(147)} name="click" />
    <Sfx at={W(148)} name="ding" />
    <Sfx at={W(156)} name="ding" />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: INK }} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    <SceneBlock name="ramesh" from={S.ramesh[0]} to={S.ramesh[1]}><Ramesh /></SceneBlock>
    <SceneBlock name="cut" from={S.cut[0]} to={S.cut[1]}><Cut /></SceneBlock>
    <SceneBlock name="realize" from={S.realize[0]} to={S.realize[1]}><Realize /></SceneBlock>
    <SceneBlock name="secret" from={S.secret[0]} to={S.secret[1]}><Secret /></SceneBlock>
    <SceneBlock name="machine" from={S.machine[0]} to={S.machine[1]}><Machine /></SceneBlock>
    <SceneBlock name="problem" from={S.problem[0]} to={S.problem[1]}><Problem /></SceneBlock>
    <SceneBlock name="fix" from={S.fix[0]} to={S.fix[1]}><Fix /></SceneBlock>
    <SceneBlock name="galti" from={S.galti[0]} to={S.galti[1]}><Galti /></SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}><Cta /></SceneBlock>
    <SceneBlock name="outro" from={S.outro[0]} to={S.outro[1]}><Outro /></SceneBlock>
    <LockBadge />
    <Grain />
    <Chip words={words} keys={KEYS} top={1440} />
    <Sounds />
  </ReelFrame>
);
