// Paisa Plot: "Doston ke beech smart" — 5 money facts. Editorial kinetic type + one 3D object per point.
// Times come from public/reels/pp-smartfacts/voice.words.json (take sped up x1.09).
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { FONTS, MONO } from "../../fonts";
import { MusicBed, Sfx, type SfxName } from "../../motion";
import { ALERT, INK, LIME, PAPER } from "../../paisaplot/Plot";

const SERIF = loadPlayfair("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const SERIF_I = loadPlayfair("italic", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const GROT = FONTS.Inter;
const FPS = 30;
// Line 1 was re-recorded (27 Dec): new line is 1.04 s longer; everything after it is shifted by D.
const D = 1.04;
export const FRAMES = Math.ceil((58.1 + D) * FPS);
export const durationInFrames = FRAMES;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.2) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.25) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2.2)) });
const count = (t: number, a: number, b: number, to: number) => interpolate(t, [a, b], [0, to], { ...C, easing: Easing.out(Easing.quad) });

// scene windows
const SC = { hookA: 0, hookB: 2.1, hookC: 4.05, p1: 6.72, p2: 13.3, p3: 20.25, p4: 28.65, tease: 39.75, p5: 41.8, cta: 49.2, end: 58.1 };
const CUTS = [SC.hookB, SC.hookC, SC.p1, SC.p2, SC.p3, SC.p4, SC.tease, SC.p5, SC.cta];

type W = [string, number];
const Words: React.FC<{ t: number; words: W[]; style: React.CSSProperties; gap?: string }> = ({ t, words, style, gap = "0.24em" }) => (
  <>
    {words.map(([w, at], i) => {
      const k = e(t, at - 0.05, 0.18);
      return <span key={i} style={{ ...style, display: "inline-block", marginRight: i < words.length - 1 ? gap : 0, opacity: k, filter: `blur(${(1 - k) * 14}px)`, transform: `translateY(${(1 - k) * 30}px) scale(${0.85 + 0.15 * pop(t, at - 0.05, 0.22)})` }}>{w}</span>;
    })}
  </>
);
/** A block that is visible between a and b (fades out over 0.15 s). */
const Show: React.FC<{ t: number; a: number; b: number; top: number; children: React.ReactNode; lh?: number }> = ({ t, a, b, top, children, lh = 1 }) => {
  if (t < a - 0.1 || t > b + 0.2) return null;
  const out = e(t, b, 0.15);
  return <div data-el="caption" data-kind="content" style={{ position: "absolute", left: 70, width: 880, top, textAlign: "center", lineHeight: lh, opacity: 1 - out, filter: `blur(${out * 12}px)` }}>{children}</div>;
};
const Pill: React.FC<{ t: number; at: number; bg: string; fg: string; children: React.ReactNode; size?: number }> = ({ t, at, bg, fg, children, size = 48 }) => (
  <span style={{ display: "inline-block", fontFamily: GROT, fontWeight: 800, fontSize: size, color: fg, background: bg, padding: "8px 26px", borderRadius: 14, transformOrigin: "0 50%", transform: `scaleX(${e(t, at - 0.05, 0.2)})` }}>{children}</span>
);

const Hud: React.FC<{ dark: boolean; idx: string; t: number }> = ({ dark, idx, t }) => {
  const c = dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.6)";
  const tiny: React.CSSProperties = { fontFamily: GROT, fontWeight: 700, fontSize: 13, letterSpacing: 3, color: c, textTransform: "uppercase" };
  return (
    <>
      {/* logo block */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 158, display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
        <svg width={64} height={26}><path d="M0 26 L22 0 L64 0 L64 6 L26 6 L8 26 Z" fill={c} /><rect x={30} y={12} width={34} height={4} fill={c} /><rect x={30} y={20} width={22} height={4} fill={c} /></svg>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: c, letterSpacing: 2 }}>{idx}</div>
      </div>
      {/* vertical side text */}
      <div style={{ ...tiny, position: "absolute", left: 52, top: 960, transform: "translate(-50%,-50%) rotate(-90deg)", whiteSpace: "nowrap", fontSize: 15 }}>PAISA PLOT &nbsp;•&nbsp; SMART FACTS &nbsp;•&nbsp; 2027</div>
      <div style={{ ...tiny, position: "absolute", left: 1028, top: 960, transform: "translate(-50%,-50%) rotate(90deg)", whiteSpace: "nowrap", fontSize: 15 }}>DESIGN LAB 05 &nbsp;•&nbsp; MONEY / FACTS</div>
      {/* microtype row */}
      <div style={{ position: "absolute", left: 120, right: 120, top: 228, display: "flex", justifyContent: "space-between" }}>
        <span style={tiny}>paisa plot</span><span style={tiny}>► 05</span><span style={tiny}>smart facts</span>
      </div>
      {/* billing block */}
      <div style={{ position: "absolute", left: 190, width: 700, top: 1585, textAlign: "center", lineHeight: 1.5 }}>
        <div style={{ ...tiny, fontSize: 11, letterSpacing: 2 }}>a paisa plot production &nbsp; in association with the.paisa.plot &nbsp; "five facts" &nbsp; research by public data</div>
        <div style={{ ...tiny, fontSize: 11, letterSpacing: 2 }}>sources rbi · pib · dicgc · bank kfs &nbsp; edited by remotion &nbsp; voice by elevenlabs</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 3, marginTop: 10 }}>{Array.from({ length: 40 }, (_, i) => <div key={i} style={{ width: i % 3 ? 2 : 4, height: 30, background: c }} />)}</div>
      </div>
      <div style={{ ...tiny, position: "absolute", right: 150, top: 1700, fontFamily: MONO }}>{(t * 30).toFixed(0).padStart(4, "0")}</div>
    </>
  );
};
/** Film grain over everything. */
const Grain: React.FC<{ f: number }> = ({ f }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.22, pointerEvents: "none" }}>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 12} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width={1080} height={1920} filter="url(#grain)" />
  </svg>
);
/** Paper fibre texture for light scenes. */
const Paper: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.35 }}>
    <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={4} seed={3} /><feColorMatrix type="matrix" values="0 0 0 0 0.9  0 0 0 0 0.89  0 0 0 0 0.86  0 0 0 -0.9 1.1" /></filter>
    <rect width={1080} height={1920} filter="url(#paper)" />
  </svg>
);
/** Diagonal light sweep. */
const Sweep: React.FC<{ t: number; a: number; dark?: boolean }> = ({ t, a, dark }) => {
  const x = interpolate(t, [a, a + 1.6], [-900, 1500], C);
  return <div style={{ position: "absolute", left: x, top: -300, width: 420, height: 2600, transform: "rotate(28deg)", background: `linear-gradient(90deg, transparent, ${dark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.55)"}, transparent)`, mixBlendMode: dark ? "screen" : "soft-light", pointerEvents: "none" }} />;
};
/** One word stacked 4x in outline behind the object (poster style). */
const Stack: React.FC<{ t: number; at: number; word: string; color: string; top: number; size?: number }> = ({ t, at, word, color, top, size = 230 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", lineHeight: 0.82 }}>
    {[0, 1, 2, 3].map((i) => {
      const k = e(t, at + i * 0.06, 0.25);
      return <div key={i} style={{ fontFamily: GROT, fontWeight: 900, fontSize: size, letterSpacing: -8, color: "transparent", WebkitTextStroke: `2.5px ${color}`, opacity: k * (1 - i * 0.18), transform: `translateY(${(1 - k) * 40}px)`, whiteSpace: "nowrap" }}>{word}</div>;
    })}
  </div>
);
/** Poster card entrance from black with a 3D tilt. */
const PosterIn: React.FC<{ t: number; a: number; children: React.ReactNode }> = ({ t, a, children }) => {
  const k = interpolate(t, [a, a + 0.45], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#000", perspective: 1600 }}>
      <AbsoluteFill style={{ transform: `scale(${0.78 + 0.22 * k}) rotateY(${(1 - k) * 14}deg) rotateZ(${(1 - k) * -2}deg)`, boxShadow: "0 40px 120px rgba(0,0,0,0.8)", overflow: "hidden" }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
/** Vertical giant letters sliding on the right edge. */
const SideWord: React.FC<{ t: number; word: string; color: string; a: number }> = ({ t, word, color, a }) => (
  <div style={{ position: "absolute", left: 960, top: 0, width: 160, textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 200, lineHeight: 0.9, color, opacity: 0.85 * e(t, a, 0.3), transform: `translateY(${300 - (t - a) * 160}px)` }}>
    {word.split("").map((ch, i) => <div key={i}>{ch}</div>)}
  </div>
);
const Bg: React.FC<{ dark: boolean; glow?: string }> = ({ dark, glow }) => (
  <AbsoluteFill style={{ background: dark ? "radial-gradient(70% 55% at 50% 45%, #1C1E1A 0%, #060606 75%)" : `radial-gradient(80% 60% at 50% 40%, #F7F4EC 0%, #D3CFC4 100%)` }}>
    {glow && <AbsoluteFill style={{ background: `radial-gradient(55% 40% at 50% 46%, ${glow}, transparent 70%)` }} />}
    {!dark && <Paper />}
  </AbsoluteFill>
);
/** "number" + giant digit behind the object. */
const Head: React.FC<{ t: number; at: number; n: string; dark: boolean; until?: number }> = ({ t, at, n, dark, until = 99 }) => {
  const k = e(t, at - 0.05, 0.25), out = e(t, until, 0.2);
  const col = dark ? "#fff" : INK;
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 270, textAlign: "center", fontFamily: SERIF_I, fontWeight: 500, fontSize: 60, color: col, opacity: k * (1 - out) }}>number</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 760, lineHeight: 1, letterSpacing: -30, color: dark ? "transparent" : INK, WebkitTextStroke: dark ? "3px rgba(255,255,255,0.75)" : undefined, opacity: k * (dark ? 1 : 0.92) * (1 - out), transform: `scale(${1.25 - 0.25 * k})`, filter: `blur(${(1 - k) * 16}px)` }}>{n}</div>
    </>
  );
};

// ---------------- 3D ----------------
const Env: React.FC = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
  }, [gl, scene]);
  return <><directionalLight position={[3, 5, 6]} intensity={2.2} /><directionalLight position={[-4, -1, 3]} intensity={0.6} color="#AFC8FF" /></>;
};
const Stage: React.FC<{ children: React.ReactNode; z?: number }> = ({ children, z = 12 }) => (
  <ThreeCanvas width={1080} height={1920} camera={{ fov: 30, position: [0, 0, z] }} gl={{ alpha: true }} style={{ position: "absolute", inset: 0 }}>
    <Env />{children}
  </ThreeCanvas>
);
function tex(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 512, h = 512) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const Coin: React.FC = () => {
  const face = useMemo(() => tex((g) => {
    const grd = g.createRadialGradient(220, 200, 40, 256, 256, 256); grd.addColorStop(0, "#FFE7A0"); grd.addColorStop(0.6, "#E2AE3E"); grd.addColorStop(1, "#9C6B12");
    g.fillStyle = grd; g.beginPath(); g.arc(256, 256, 256, 0, 7); g.fill();
    g.strokeStyle = "rgba(90,55,5,0.7)"; g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 220, 0, 7); g.stroke();
    g.fillStyle = "rgba(95,60,8,0.9)"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold 250px Arial"; g.fillText("₹1", 256, 260);
  }), []);
  const mats = useMemo(() => { const f = new THREE.MeshPhysicalMaterial({ map: face, metalness: 0.9, roughness: 0.3 }); return [new THREE.MeshPhysicalMaterial({ color: "#D9A63A", metalness: 1, roughness: 0.28 }), f, f]; }, [face]);
  return <mesh rotation={[Math.PI / 2, 0, 0]} material={mats}><cylinderGeometry args={[0.55, 0.55, 0.1, 64]} /></mesh>;
};
const Phone: React.FC = () => {
  const screen = useMemo(() => tex((g, w, h) => {
    g.fillStyle = "#0B0F08"; g.fillRect(0, 0, w, h);
    g.fillStyle = LIME; g.textAlign = "center"; g.font = "900 150px Arial"; g.fillText("UPI", w / 2, h * 0.42);
    g.fillStyle = "#fff"; g.font = "bold 60px Arial"; g.fillText("₹ Paid ✓", w / 2, h * 0.6);
  }, 400, 800), []);
  return (
    <group>
      <mesh><boxGeometry args={[0.62, 1.2, 0.08]} /><meshPhysicalMaterial color="#1A1A1A" metalness={0.7} roughness={0.25} /></mesh>
      <mesh position={[0, 0, 0.042]}><planeGeometry args={[0.55, 1.1]} /><meshBasicMaterial map={screen} toneMapped={false} /></mesh>
    </group>
  );
};
const Bank: React.FC = () => {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#EDEAE2", roughness: 0.35 }), []);
  return (
    <group>
      <mesh position={[0, -0.45, 0]} material={m}><boxGeometry args={[1.1, 0.1, 0.6]} /></mesh>
      {[-0.4, -0.13, 0.13, 0.4].map((x) => <mesh key={x} position={[x, -0.1, 0]} material={m}><cylinderGeometry args={[0.06, 0.06, 0.6, 16]} /></mesh>)}
      <mesh position={[0, 0.25, 0]} material={m}><boxGeometry args={[1.1, 0.1, 0.6]} /></mesh>
      <mesh position={[0, 0.45, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 0.45, 0.55]} material={m}><coneGeometry args={[0.78, 0.6, 4]} /></mesh>
    </group>
  );
};
const Bars: React.FC = () => (
  <group position={[0, -0.5, 0]}>
    {[0.25, 0.5, 1.0].map((h, i) => <mesh key={i} position={[(i - 1) * 0.34, h / 2, 0]}><boxGeometry args={[0.24, h, 0.24]} /><meshPhysicalMaterial color={i === 2 ? LIME : "#2B2B2B"} emissive={i === 2 ? LIME : "#000"} emissiveIntensity={i === 2 ? 0.4 : 0} roughness={0.3} /></mesh>)}
  </group>
);
const Card: React.FC = () => {
  const face = useMemo(() => tex((g, w, h) => {
    const grd = g.createLinearGradient(0, 0, w, h); grd.addColorStop(0, "#1C1C1C"); grd.addColorStop(1, "#3B3B3B"); g.fillStyle = grd; g.fillRect(0, 0, w, h);
    g.fillStyle = "#D8B45A"; g.fillRect(60, 120, 110, 80);
    g.fillStyle = "#fff"; g.font = "bold 44px monospace"; g.fillText("•••• 4242", 60, 290);
    g.fillStyle = ALERT; g.font = "900 54px Arial"; g.fillText("42%", w - 170, 80);
  }, 640, 400), []);
  return (
    <group>
      <mesh><boxGeometry args={[1.1, 0.7, 0.03]} /><meshPhysicalMaterial color="#222" metalness={0.6} roughness={0.3} /></mesh>
      <mesh position={[0, 0, 0.017]}><planeGeometry args={[1.08, 0.68]} /><meshBasicMaterial map={face} toneMapped={false} /></mesh>
    </group>
  );
};
const Lock: React.FC<{ shut: number; glowK: number }> = ({ shut, glowK }) => {
  const body = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#1B1B1B", metalness: 0.8, roughness: 0.25 }), []);
  const steel = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#D8DCE0", metalness: 1, roughness: 0.18 }), []);
  const glow = useMemo(() => new THREE.MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: 0 }), []);
  glow.emissiveIntensity = glowK * 2;
  return (
    <group>
      <mesh material={body}><boxGeometry args={[1.5, 1.2, 0.5]} /></mesh>
      <mesh position={[0, 0.05, 0.26]} material={glow}><cylinderGeometry args={[0.13, 0.13, 0.04, 24]} /></mesh>
      <mesh position={[0, -0.18, 0.26]} material={glow}><boxGeometry args={[0.08, 0.3, 0.04]} /></mesh>
      <group position={[0, 0.6 + (1 - shut) * 0.45, 0]} rotation={[0, (1 - shut) * 0.6, 0]}>
        <mesh material={steel}><torusGeometry args={[0.48, 0.1, 18, 48, Math.PI]} /></mesh>
        <mesh position={[-0.48, -0.25, 0]} material={steel}><cylinderGeometry args={[0.1, 0.1, 0.5, 18]} /></mesh>
        <mesh position={[0.48, -0.25 - (1 - shut) * 0.0, 0]} material={steel}><cylinderGeometry args={[0.1, 0.1, 0.5, 18]} /></mesh>
      </group>
      <pointLight position={[0, 0, 2]} intensity={glowK * 25} distance={6} color={LIME} />
    </group>
  );
};
/** Object hero: pops in at `at`, gentle spin. */
const Hero: React.FC<{ t: number; at: number; y?: number; s?: number; spin?: number; children: React.ReactNode; tiltX?: number }> = ({ t, at, y = 0.35, s = 1.6, spin = 0.8, children, tiltX = 0.15 }) => {
  const k = pop(t, at - 0.05, 0.4);
  const u = 1 - Math.min(1, k);
  return <group position={[-u * 3.2, y - u * 2.2, 1]} rotation={[tiltX * Math.sin(t * 1.7) + u * 1.2, Math.sin(t * spin) * 0.6 + u * 3, -u * 1.4]} scale={Math.max(0.001, k) * s}>{children}</group>;
};


// ---------------- CSS mockups (look more real than primitive 3D) ----------------
const PhoneMock: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = pop(t, at - 0.05, 0.45), u = 1 - Math.min(1, k);
  const paid = e(t, at + 0.6, 0.3);
  return (
    <div style={{ position: "absolute", left: 540 - 190, top: 860 - 390, width: 380, height: 780, perspective: 1400, filter: `blur(${u * 14}px)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 62, background: "linear-gradient(145deg,#3a3a3c,#0d0d0e 40%,#1c1c1e)", padding: 14, boxSizing: "border-box",
        boxShadow: "0 60px 90px rgba(0,0,0,0.65), inset 0 0 0 2px rgba(255,255,255,0.18)", transform: `translate(${-u * 500}px, ${u * 300}px) rotateY(${-18 + Math.sin(t * 0.9) * 8 + u * 60}deg) rotateX(${6 + u * 30}deg) rotateZ(${-u * 30}deg) scale(${Math.max(0.01, k)})` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 50, overflow: "hidden", background: "linear-gradient(#10140C,#050605)", position: "relative" }}>
          <div style={{ position: "absolute", left: 130, top: 14, width: 96, height: 28, borderRadius: 14, background: "#000" }} />
          <div style={{ position: "absolute", top: 90, width: "100%", textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 40, color: "#fff", letterSpacing: 2 }}>UPI</div>
          <div style={{ position: "absolute", top: 210, left: "50%", width: 150, height: 150, marginLeft: -75, borderRadius: 75, background: LIME, transform: `scale(${pop(t, at + 0.6, 0.35)})`, boxShadow: `0 0 60px ${LIME}88`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, fontWeight: 900, color: INK }}>✓</div>
          <div style={{ position: "absolute", top: 400, width: "100%", textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 64, color: "#fff", opacity: paid }}>₹500</div>
          <div style={{ position: "absolute", top: 480, width: "100%", textAlign: "center", fontFamily: GROT, fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,0.7)", opacity: paid }}>Payment successful</div>
          {[560, 600, 640].map((y, i) => <div key={y} style={{ position: "absolute", top: y, left: 50, width: 250 - i * 40, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.12)" }} />)}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.16) ${40 + Math.sin(t) * 10}%, transparent 55%)` }} />
        </div>
      </div>
    </div>
  );
};
const CardMock: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = pop(t, at - 0.05, 0.45), u = 1 - Math.min(1, k);
  const sheen = ((t - at) * 0.5) % 1.6;
  return (
    <div style={{ position: "absolute", left: 540 - 360, top: 830 - 228, width: 720, height: 456, perspective: 1600, filter: `blur(${u * 14}px)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 36, position: "relative", overflow: "hidden", background: "linear-gradient(135deg,#2b2b2e 0%,#0c0c0d 45%,#262628 100%)",
        boxShadow: "0 60px 100px rgba(0,0,0,0.7), inset 0 0 0 1.5px rgba(255,255,255,0.15)", transform: `translate(${u * 600}px, ${-u * 200}px) rotateY(${14 + Math.sin(t * 1.1) * 10 - u * 70}deg) rotateX(${12 + Math.cos(t * 0.8) * 5}deg) rotateZ(${-6 + u * 40}deg) scale(${Math.max(0.01, k)})` }}>
        <div style={{ position: "absolute", left: 70, top: 150, width: 110, height: 84, borderRadius: 14, background: "linear-gradient(135deg,#f3d58a,#b8902f 50%,#e9c873)", boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.25)" }}>
          {[24, 42, 60].map((y) => <div key={y} style={{ position: "absolute", left: 0, right: 0, top: y, height: 2, background: "rgba(0,0,0,0.25)" }} />)}
        </div>
        <svg style={{ position: "absolute", left: 200, top: 165 }} width={50} height={56}>{[10, 20, 30].map((r) => <path key={r} d={`M ${10} ${28 - r} A ${r} ${r} 0 0 1 ${10} ${28 + r}`} transform={`translate(${r * 0.5} 0)`} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={4} />)}</svg>
        <div style={{ position: "absolute", left: 70, top: 290, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: "#E9E9E9", letterSpacing: 4, textShadow: "0 2px 0 rgba(0,0,0,0.6)" }}>•••• •••• •••• 4242</div>
        <div style={{ position: "absolute", left: 70, top: 370, fontFamily: GROT, fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,0.7)", letterSpacing: 3 }}>PAISA PLOT</div>
        <div style={{ position: "absolute", right: 50, top: 46, fontFamily: GROT, fontWeight: 900, fontSize: 52, color: ALERT }}>42% p.a.</div>
        <div style={{ position: "absolute", right: 50, bottom: 40, display: "flex" }}><div style={{ width: 60, height: 60, borderRadius: 30, background: "#d33" , opacity: 0.85 }} /><div style={{ width: 60, height: 60, borderRadius: 30, background: "#f2a12b", marginLeft: -24, opacity: 0.85 }} /></div>
        <div style={{ position: "absolute", top: -200, left: `${-60 + sheen * 120}%`, width: 200, height: 900, transform: "rotate(25deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)" }} />
      </div>
    </div>
  );
};

// ---------------- scenes ----------------
const T = { // voice.words starts (x1.09 take)
  doston: 0.2, ke: 0.54, beech: 0.69, sabse: 1.84, smart: 2.17, dikhna: 2.54, hai: 2.83, toh: 2.15, ye: 2.21, paanch: 2.38, paise: 2.6, ki: 2.85, baatein: 3.0, yaad: 3.26, n5h: 4.1, n5hd: 4.48, sun: 4.84, ke2: 5.06, sab: 5.77, chup: 5.86, ho: 6.05, jayenge: 6.14,
};

const Crowd: React.FC<{ t: number }> = ({ t }) => {
  const grey = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3A3D42", roughness: 0.6 }), []);
  const hero = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#E8FFD0", emissive: LIME, emissiveIntensity: 0, roughness: 0.3 }), []);
  const bulb = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#8E8E86", emissive: LIME, emissiveIntensity: 0, roughness: 0.1 }), []);
  const lit = e(t, T.smart - 0.05, 0.25);
  hero.emissiveIntensity = lit * 1.6; bulb.emissiveIntensity = lit * 4; bulb.color.set(lit > 0.5 ? "#F4FFD8" : "#8E8E86");
  const people: [number, number][] = [];
  for (let r = 0; r < 7; r++) for (let c = -5; c <= 5; c++) if (!(r === 2 && c === 0)) people.push([c * 0.9 + (r % 2) * 0.45, -r * 1.1]);
  const cam = interpolate(t, [0, SC.hookB + D], [0, 1], C);
  return (
    <group rotation={[0.35, 0, 0]} position={[0, -2.6 + cam * 0.2, -2 + cam * 1.2]}>
      {people.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.5, 0]} material={grey}><capsuleGeometry args={[0.22, 0.55, 6, 14]} /></mesh>
          <mesh position={[0, 1.08, 0]} material={grey}><sphereGeometry args={[0.2, 18, 18]} /></mesh>
        </group>
      ))}
      <group position={[0, 0, -2.2]}>
        <mesh position={[0, 0.5, 0]} material={hero}><capsuleGeometry args={[0.22, 0.55, 6, 14]} /></mesh>
        <mesh position={[0, 1.08, 0]} material={hero}><sphereGeometry args={[0.2, 18, 18]} /></mesh>
        <group position={[0, 1.75 + Math.sin(t * 4) * 0.04, 0]} scale={0.6 + 0.4 * pop(t, T.smart - 0.05, 0.35)}>
          <mesh material={bulb}><sphereGeometry args={[0.28, 28, 28]} /></mesh>
          <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.12, 0.1, 0.18, 20]} /><meshStandardMaterial color="#9AA0A6" metalness={1} roughness={0.3} /></mesh>
        </group>
        <pointLight position={[0, 1.8, 0.3]} intensity={lit * 30} distance={6} color={LIME} />
      </group>
    </group>
  );
};

const HookA: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <Bg dark />
    <div style={{ position: "absolute", left: -40, top: 640, fontFamily: SERIF, fontWeight: 700, fontSize: 560, color: "#fff", opacity: 0.06, filter: "blur(8px)", whiteSpace: "nowrap", transform: `translateX(${-t * 90}px)` }}>smart</div>
    <Hud dark idx="001" t={t} />
    <ThreeCanvas width={1080} height={1920} camera={{ fov: 32, position: [0, 2.2, 11] }} gl={{ alpha: true }} style={{ position: "absolute", inset: 0 }}><Env /><Crowd t={t} /></ThreeCanvas>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#070707 0%, rgba(7,7,7,0.85) 30%, transparent 50%)" }} />
    <SideWord t={t} word="SMART" color={LIME} a={1.27} />
    <Show t={t} a={0} b={99} top={400}><Words t={t} words={[["doston", T.doston], ["ke", T.ke], ["beech", T.beech]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 64, color: "#fff" }} /></Show>
    <Show t={t} a={0} b={99} top={480} lh={0.9}><Words t={t} words={[["sabse", T.sabse], ["smart", T.smart]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 200, color: "#fff", letterSpacing: -6 }} gap="0.16em" /></Show>
    <Show t={t} a={0} b={99} top={1330}><Words t={t} words={[["dikhna", T.dikhna], ["hai?", T.hai]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 84, color: LIME, letterSpacing: -2 }} /></Show>
  </AbsoluteFill>
);

const HookB: React.FC<{ t: number }> = ({ t }) => {
  const items = [Coin, Phone, Bank, Bars, Card];
  const pos: [number, number][] = [[-1.55, 0.55], [-0.78, -0.15], [0, 0.6], [0.78, -0.15], [1.55, 0.55]];
  return (
    <AbsoluteFill>
      <Bg dark={false} />
      <Hud dark={false} idx="002" t={t} />
      <Sweep t={t} a={2.25} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 820, lineHeight: 1, color: INK, letterSpacing: -40, opacity: e(t, T.paanch - 0.05, 0.2), transform: `scale(${1.25 - 0.25 * e(t, T.paanch - 0.05, 0.35)})`, filter: `blur(${(1 - e(t, T.paanch - 0.05, 0.25)) * 18}px)` }}>5</div>
      <Show t={t} a={0} b={99} top={300}><Words t={t} words={[["toh", T.toh], ["ye", T.ye]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 72, color: INK }} /></Show>
      <Stage>
        {items.map((Item, i) => {
          const k = pop(t, T.paise - 0.05 + i * 0.1, 0.3);
          const [x, y] = pos[i];
          return <group key={i} position={[x * 0.7, y + 0.2 + (1 - k) * -3, 1]} rotation={[0.15 * Math.sin(t * 2 + i), Math.sin(t * 2.4 + i) * 0.5, 0]} scale={Math.max(0.001, k) * 0.95}><Item /></group>;
        })}
      </Stage>
      <Show t={t} a={0} b={99} top={1180} lh={0.95}>
        <Words t={t} words={[["paise", T.paise], ["ki", T.ki]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 88, color: INK }} /><br />
        <Words t={t} words={[["BAATEIN", T.baatein]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 170, color: INK, letterSpacing: -9 }} />
      </Show>
      <Show t={t} a={0} b={99} top={1450}><Pill t={t} at={T.yaad} bg={INK} fg="#fff">yaad kar lo.</Pill></Show>
    </AbsoluteFill>
  );
};

const HookC: React.FC<{ t: number }> = ({ t }) => {
  const shut = e(t, T.chup - 0.05, 0.12);
  const shake = t > T.chup && t < T.chup + 0.25 ? Math.sin(t * 120) * 10 * (1 - (t - T.chup) / 0.25) : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
      <Bg dark glow={`rgba(216,255,62,${0.22 * e(t, T.chup, 0.2)})`} />
      <Hud dark idx="005" t={t} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 330, lineHeight: 1, letterSpacing: -16, color: "transparent", WebkitTextStroke: "3px rgba(255,255,255,0.85)", opacity: e(t, T.n5h - 0.05, 0.2), transform: `scale(${1.2 - 0.2 * e(t, T.n5h, 0.4)})` }}>NO.5</div>
      <Stage><Hero t={t} at={T.n5h} y={0.05} s={0.95} spin={1.5} tiltX={0.1}><Lock shut={shut} glowK={shut} /></Hero></Stage>
      <Show t={t} a={T.sun} b={T.sab - 0.1} top={1260}><Words t={t} words={[["sun", T.sun], ["ke...", T.ke2]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 90, color: "#fff" }} /></Show>
      <Show t={t} a={T.sab} b={99} top={1230}>
        <Words t={t} words={[["sab", T.sab], ["chup", T.chup]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 150, color: LIME, letterSpacing: -4, textShadow: `0 0 40px ${LIME}77` }} gap="0.2em" /><br />
        <Words t={t} words={[["ho", T.ho], ["jayenge.", T.jayenge]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 80, color: "#fff" }} />
      </Show>
    </AbsoluteFill>
  );
};

// ---- point 1: coin ----
const P1: React.FC<{ t: number }> = ({ t }) => {
  const v = count(t, 9.61, 10.75, 1.11);
  return (
    <AbsoluteFill>
      <Bg dark={false} />
      <Hud dark={false} idx="P01" t={t} />
      <Head t={t} at={6.79} n="1" dark={false} until={9.5} />
      <Sweep t={t} a={7.0} />
      {t > 7.8 && t < 9.6 && <Stack t={t} at={7.84} word="SIKKA" color={INK} top={560} size={180} />}
      <Stage><Hero t={t} at={7.84} s={1.7} spin={2.2}><Coin /></Hero></Stage>
      <Show t={t} a={7.84} b={9.5} top={1170} lh={1.05}>
        <Words t={t} words={[["₹1", 7.84], ["ka", 8.39], ["sikka", 8.52]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 110, color: INK, letterSpacing: -2 }} /><br />
        <Words t={t} words={[["banane", 8.8], ["mein...", 9.1]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 72, color: INK }} />
      </Show>
      <Show t={t} a={9.55} b={99} top={290}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK, letterSpacing: 4, opacity: e(t, 9.6) }}>BANANE KA KHARCHA</div>
        <div style={{ fontFamily: GROT, fontWeight: 900, fontSize: 250, lineHeight: 1, letterSpacing: -12, color: t > 10.75 ? ALERT : INK, transform: `scale(${1 + 0.12 * Math.exp(-(t - 10.8) * 8) * (t > 10.8 ? 1 : 0)})` }}>₹{v.toFixed(2)}</div>
      </Show>
      <Show t={t} a={10.8} b={99} top={1180}><Words t={t} words={[["lagte", 10.8], ["hain!", 11.09]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 110, color: INK }} /></Show>
      <Show t={t} a={11.72} b={99} top={1360}><Pill t={t} at={11.72} bg={ALERT} fg="#fff" size={52}>har sikke par sarkar ko GHAATA</Pill></Show>
    </AbsoluteFill>
  );
};

// ---- point 2: UPI ----
const P2: React.FC<{ t: number }> = ({ t }) => {
  const ring = count(t, 15.1, 15.9, 0.49);
  const R = 340, L = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <Bg dark glow="rgba(216,255,62,0.12)" />
      <Hud dark idx="P02" t={t} />
      <Head t={t} at={13.37} n="2" dark until={14.05} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={860} r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={26} opacity={e(t, 14.1)} />
        <circle cx={540} cy={860} r={R} fill="none" stroke={LIME} strokeWidth={26} strokeLinecap="round" strokeDasharray={`${L * ring} ${L}`} transform="rotate(-90 540 860)" style={{ filter: `drop-shadow(0 0 14px ${LIME})` }} />
      </svg>
      <PhoneMock t={t} at={14.11} />
      <SideWord t={t} word="INDIA" color={LIME} a={17.33} />
      <Show t={t} a={14.11} b={16.95} top={1260} lh={1.1}>
        <Words t={t} words={[["duniya", 14.11], ["ke", 14.56], ["lagbhag", 14.74], ["AADHE", 15.14]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 80, color: "#fff" }} /><br />
        <Words t={t} words={[["real-time", 15.48], ["digital", 15.96], ["payments...", 16.36]]} style={{ fontFamily: GROT, fontWeight: 700, fontSize: 54, color: "rgba(255,255,255,0.8)" }} />
      </Show>
      <Show t={t} a={17.06} b={18.3} top={1240} lh={0.95}>
        <Words t={t} words={[["sirf", 17.06]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 80, color: "#fff" }} /><br />
        <Words t={t} words={[["INDIA", 17.33]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 200, color: LIME, letterSpacing: -8, textShadow: `0 0 40px ${LIME}66` }} /><br />
        <Words t={t} words={[["mein", 17.55], ["hote", 17.7], ["hain!", 17.92]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 64, color: "#fff" }} />
      </Show>
      <Show t={t} a={18.36} b={99} top={1220} lh={0.95}>
        <Words t={t} words={[["UPI", 18.36], ["ka", 18.84]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 80, color: "#fff" }} /><br />
        <span style={{ fontFamily: GROT, fontWeight: 900, fontSize: 230, color: LIME, letterSpacing: -10, opacity: e(t, 19.1) }}>{Math.round(count(t, 19.13, 19.85, 49))}%</span>
        <span style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 70, color: "#fff", marginLeft: 20, opacity: e(t, 19.9) }}>share!</span>
      </Show>
      <div style={{ position: "absolute", left: 90, top: 1490, fontFamily: MONO, fontSize: 18, color: "rgba(255,255,255,0.45)", opacity: e(t, 18.4) }}>SOURCE: PIB, 2025</div>
    </AbsoluteFill>
  );
};

// ---- point 3: bank ----
const P3: React.FC<{ t: number }> = ({ t }) => {
  const sink = e(t, 21.76, 0.5) * (1 - e(t, 22.96, 0.4));
  const water = e(t, 21.6, 0.6) * (1 - e(t, 23.0, 0.4));
  return (
    <AbsoluteFill>
      <Bg dark={false} />
      <Hud dark={false} idx="P03" t={t} />
      <Head t={t} at={20.31} n="3" dark={false} until={21.35} />
      <Sweep t={t} a={20.5} />
      {t > 22.9 && t < 24.85 && <Stack t={t} at={22.96} word="SAFE" color={INK} top={560} size={200} />}
      <Stage>
        <group position={[0, -sink * 1.0, 0]} rotation={[0, 0, -sink * 0.25]}><Hero t={t} at={21.43} s={1.55} spin={0.9}><Bank /></Hero></group>
      </Stage>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1100 - water * 260, height: 260 + water * 260, background: "linear-gradient(rgba(40,90,160,0.55), rgba(20,50,110,0.85))", opacity: water, borderTop: "6px solid rgba(255,255,255,0.6)" }} />
      <Show t={t} a={21.43} b={22.9} top={1240}><Words t={t} words={[["bank", 21.43], ["doob", 21.76], ["jaaye...", 22.06]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 110, color: INK }} /></Show>
      <Show t={t} a={22.96} b={24.8} top={300}>
        <div style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 60, color: INK, opacity: e(t, 22.96) }}>tab bhi</div>
        <div style={{ fontFamily: GROT, fontWeight: 900, fontSize: 200, lineHeight: 1, letterSpacing: -10, color: INK, transform: `scale(${pop(t, 23.2, 0.3)})` }}>₹5 LAKH</div>
      </Show>
      <Show t={t} a={23.79} b={24.8} top={1250}>
        <Words t={t} words={[["aapka", 23.79], ["paisa", 24.01]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 80, color: INK }} />
        <div style={{ marginTop: 16 }}><Pill t={t} at={24.28} bg={LIME} fg={INK} size={70}>SAFE ✓</Pill></div>
      </Show>
      <Show t={t} a={24.85} b={25.95} top={300}>
        <div style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 70, color: INK, opacity: e(t, 24.85) }}>har bank mein</div>
        <div style={{ fontFamily: GROT, fontWeight: 900, fontSize: 180, lineHeight: 1, letterSpacing: -8, color: INK, opacity: e(t, 25.3) }}>ALAG</div>
      </Show>
      <Show t={t} a={24.85} b={25.95} top={1250}>
        <div style={{ display: "flex", gap: 20, justifyContent: "center" }}>
          {["Bank A", "Bank B", "Bank C"].map((b, i) => (
            <div key={b} style={{ background: INK, color: "#fff", borderRadius: 18, padding: "16px 22px", fontFamily: GROT, fontWeight: 800, fontSize: 34, transform: `scale(${pop(t, 25.0 + i * 0.12, 0.3)})` }}>{b}<div style={{ color: LIME, fontSize: 52 }}>₹5L</div></div>
          ))}
        </div>
      </Show>
      <Show t={t} a={26.02} b={99} top={300}>
        <div style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 64, color: INK, opacity: e(t, 26.02) }}>isliye ek bank mein</div>
        <div style={{ fontFamily: GROT, fontWeight: 900, fontSize: 170, lineHeight: 1, letterSpacing: -8, color: ALERT, transform: `scale(${pop(t, 27.05, 0.3)})` }}>₹5L+ ✕</div>
      </Show>
      <Show t={t} a={27.71} b={99} top={1270}><Pill t={t} at={27.71} bg={INK} fg="#fff" size={60}>zyada mat rakho.</Pill></Show>
      <div style={{ position: "absolute", left: 90, top: 1490, fontFamily: MONO, fontSize: 18, color: "rgba(0,0,0,0.45)", opacity: e(t, 23.3) }}>SOURCE: DICGC / RBI</div>
    </AbsoluteFill>
  );
};

// ---- point 4: rule of 72 ----
const Bar: React.FC<{ label: string; h: number; color: string; val: string; k: number }> = ({ label, h, color, val, k }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", width: 210, height: 420 }}>
    <div style={{ fontFamily: GROT, fontWeight: 900, fontSize: 54, color, opacity: k }}>{val}</div>
    <div style={{ width: 150, height: h * k, background: color, borderRadius: "16px 16px 0 0", boxShadow: `0 0 30px ${color}55` }} />
    <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, color: "#fff", marginTop: 12 }}>{label}</div>
  </div>
);
const P4: React.FC<{ t: number }> = ({ t }) => {
  const dbl = e(t, 34.06, 0.4), half = e(t, 38.8, 0.4);
  const inflation = t > 36.4;
  return (
    <AbsoluteFill>
      <Bg dark glow={inflation ? "rgba(255,77,46,0.16)" : "rgba(216,255,62,0.10)"} />
      <Hud dark idx="P04" t={t} />
      <Head t={t} at={28.7} n="4" dark until={29.55} />
      <SideWord t={t} word="DOUBLE" color={LIME} a={33.9} />
      <Show t={t} a={29.66} b={99} top={300} lh={0.9}>
        <Words t={t} words={[["rule", 29.66], ["of", 30.0]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 80, color: "#fff" }} /><br />
        <span style={{ display: "inline-block", fontFamily: GROT, fontWeight: 900, fontSize: 300, letterSpacing: -14, color: LIME, textShadow: `0 0 40px ${LIME}66`, transform: `scale(${pop(t, 30.2, 0.3)})` }}>72</span>
      </Show>
      <Show t={t} a={31.0} b={34.5} top={760}>
        <div style={{ display: "inline-block", border: "3px solid rgba(255,255,255,0.7)", borderRadius: 24, padding: "26px 40px", fontFamily: MONO, fontWeight: 800, fontSize: 58, color: "#fff", transform: `scale(${pop(t, 31.0, 0.3)})` }}>
          72 ÷ <span style={{ color: LIME }}>return</span> = <span style={{ color: LIME, opacity: e(t, 33.03) }}>saal</span>
        </div>
        <div style={{ marginTop: 40 }}><Words t={t} words={[["utne", 33.03], ["saal", 33.37], ["mein", 33.59], ["paisa", 33.77], ["DOUBLE.", 34.06]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 70, color: "#fff" }} gap="0.22em" /></div>
      </Show>
      <Show t={t} a={34.5} b={99} top={700}>
        <div style={{ display: "flex", justifyContent: "center", gap: 30 }}>
          <Bar label="AAJ" h={160} color="#fff" val="₹1L" k={1} />
          <Bar label={inflation ? "12 SAAL" : "6 SAAL"} h={inflation ? 160 - 80 * half : 320} color={inflation ? ALERT : LIME} val={inflation ? (half > 0.5 ? "₹50K" : "₹1L") : "₹2L"} k={inflation ? 1 : dbl} />
        </div>
      </Show>
      <Show t={t} a={34.62} b={36.4} top={1240}><Words t={t} words={[["12%", 34.62], ["par", 35.33], ["6", 35.54], ["saal.", 35.81]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 100, color: LIME, letterSpacing: -3 }} /></Show>
      <Show t={t} a={36.48} b={37.9} top={1240}><Words t={t} words={[["aur", 36.48], ["6%", 36.57], ["mehngai?", 37.11]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 100, color: ALERT, letterSpacing: -3 }} /></Show>
      <Show t={t} a={37.94} b={99} top={1230} lh={1}>
        <Words t={t} words={[["12", 37.94], ["saal", 38.17], ["mein", 38.43], ["aapka", 38.61], ["paisa", 38.8]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 64, color: "#fff" }} /><br />
        <span style={{ display: "inline-block", fontFamily: GROT, fontWeight: 900, fontSize: 170, letterSpacing: -8, color: ALERT, transform: `scale(${pop(t, 39.1, 0.3)})` }}>AADHA!</span>
      </Show>
      <div style={{ position: "absolute", left: 90, top: 1490, fontFamily: MONO, fontSize: 18, color: "rgba(255,255,255,0.45)", opacity: e(t, 34.6) }}>APPROX. MATHS (RULE OF 72)</div>
    </AbsoluteFill>
  );
};

// ---- tease before number 5: the hook lock opens ----
const Tease: React.FC<{ t: number }> = ({ t }) => {
  const open = e(t, 41.04, 0.25);
  const beat = 1 + 0.03 * Math.max(0, Math.sin(t * 9)) * (1 - open);
  return (
    <AbsoluteFill style={{ transform: `scale(${beat})` }}>
      <Bg dark glow={`rgba(216,255,62,${0.25 * open})`} />
      <Hud dark idx="005" t={t} />
      <Show t={t} a={39.82} b={99} top={330}><Words t={t} words={[["aur", 39.82], ["ab...", 39.92]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 90, color: "rgba(255,255,255,0.85)" }} /></Show>
      <Stage><Hero t={t} at={39.8} y={0.05} s={1.0} spin={0.6} tiltX={0.05}><Lock shut={1 - open} glowK={open} /></Hero></Stage>
      <Show t={t} a={40.35} b={99} top={1180} lh={0.9}>
        <span style={{ fontFamily: GROT, fontWeight: 900, fontSize: 280, letterSpacing: -14, color: open > 0.5 ? LIME : "transparent", WebkitTextStroke: open > 0.5 ? undefined : "3px #fff", textShadow: open > 0.5 ? `0 0 50px ${LIME}88` : undefined, opacity: e(t, 40.35) }}>NO.5</span>
      </Show>
    </AbsoluteFill>
  );
};

// ---- point 5: credit card ----
const P5: React.FC<{ t: number }> = ({ t }) => {
  const jaal = e(t, 44.1, 0.6);
  const shake = t > 47.94 && t < 48.3 ? Math.sin(t * 110) * 8 : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
      <Bg dark glow="rgba(255,77,46,0.18)" />
      <Hud dark idx="P05" t={t} />
      <Stack t={t} at={44.1} word="JAAL" color={ALERT} top={520} size={200} />
      <CardMock t={t} at={41.87} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.85 * (1 - e(t, 45.2, 0.3)) }}>
        {Array.from({ length: 9 }, (_, i) => (
          <React.Fragment key={i}>
            <line x1={140 + i * 100} y1={560} x2={140 + i * 100 - 300} y2={1160} stroke={ALERT} strokeWidth={5} strokeDasharray={700} strokeDashoffset={700 * (1 - jaal)} />
            <line x1={140 + i * 100 - 300} y1={560} x2={140 + i * 100} y2={1160} stroke={ALERT} strokeWidth={5} strokeDasharray={700} strokeDashoffset={700 * (1 - jaal)} />
          </React.Fragment>
        ))}
      </svg>
      <Show t={t} a={41.87} b={44.0} top={1240} lh={1.05}>
        <Words t={t} words={[["credit", 41.87], ["card", 42.11], ["ka", 42.31]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 72, color: "#fff" }} /><br />
        <Words t={t} words={[["MINIMUM", 42.44], ["DUE", 42.81]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 120, color: "#fff", letterSpacing: -5 }} /><br />
        <Words t={t} words={[["bharna...", 43.11]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 64, color: "#fff" }} />
      </Show>
      <Show t={t} a={44.1} b={45.15} top={1240} lh={0.95}>
        <Words t={t} words={[["sabse", 44.1], ["mehenga", 44.28]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 76, color: "#fff" }} /><br />
        <span style={{ display: "inline-block", fontFamily: GROT, fontWeight: 900, fontSize: 230, letterSpacing: -10, color: ALERT, textShadow: `0 0 40px ${ALERT}88`, transform: `scale(${pop(t, 44.62, 0.3)})` }}>JAAL!</span>
      </Show>
      <Show t={t} a={45.21} b={47.6} top={1230} lh={0.95}>
        <Words t={t} words={[["kai", 45.21], ["cards", 45.28], ["par", 45.56], ["byaaj", 45.65]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 70, color: "#fff" }} /><br />
        <span style={{ fontFamily: GROT, fontWeight: 900, fontSize: 210, letterSpacing: -10, color: "#fff", opacity: e(t, 45.95) }}>{count(t, 45.98, 46.6, 3.5).toFixed(1)}%</span>
        <span style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 64, color: "#fff", marginLeft: 16, opacity: e(t, 46.9) }}>mahina</span>
      </Show>
      <Show t={t} a={47.71} b={99} top={1230} lh={0.95}>
        <Words t={t} words={[["yaani", 47.71]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 70, color: "#fff" }} /><br />
        <span style={{ display: "inline-block", fontFamily: GROT, fontWeight: 900, fontSize: 260, letterSpacing: -12, color: ALERT, textShadow: `0 0 50px ${ALERT}99`, transform: `scale(${pop(t, 47.94, 0.3)})` }}>{Math.round(count(t, 47.94, 48.6, 42))}%</span>
        <span style={{ fontFamily: SERIF_I, fontWeight: 700, fontSize: 70, color: "#fff", marginLeft: 16, opacity: e(t, 48.71) }}>saal ka!</span>
      </Show>
      <div style={{ position: "absolute", left: 90, top: 1490, fontFamily: MONO, fontSize: 18, color: "rgba(255,255,255,0.45)", opacity: e(t, 46.0) }}>SOURCE: BANK KFS / RBI</div>
    </AbsoluteFill>
  );
};

// ---- CTA ----
const CTA: React.FC<{ t: number }> = ({ t }) => {
  const icons = ["₹1", "UPI", "₹5L", "72", "42%"];
  return (
    <AbsoluteFill>
      <Bg dark={false} />
      <Hud dark={false} idx="END" t={t} />
      <Sweep t={t} a={49.4} />
      <Show t={t} a={49.27} b={52.35} top={290} lh={1}>
        <Words t={t} words={[["kitne", 49.27], ["pehle", 49.54], ["se", 49.76], ["pata", 49.89], ["the?", 50.09]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 92, color: INK, letterSpacing: -2 }} gap="0.2em" />
      </Show>
      <Show t={t} a={50.4} b={52.35} top={600}>
        <div style={{ display: "flex", justifyContent: "center", gap: 18 }}>
          {icons.map((ic, i) => {
            const k = pop(t, 50.5 + i * 0.2, 0.3);
            return (
              <div key={ic} style={{ width: 150, height: 190, borderRadius: 24, background: INK, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotate(${(i - 2) * 3}deg)` }}>
                <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.6)" }}>0{i + 1}</div>
                <div style={{ fontFamily: GROT, fontWeight: 900, fontSize: 46, color: LIME }}>{ic}</div>
                <div style={{ width: 40, height: 40, marginTop: 10, borderRadius: 10, border: `3px solid ${LIME}`, color: LIME, fontSize: 30, fontWeight: 900, textAlign: "center", lineHeight: "36px" }}>{t > 50.7 + i * 0.2 ? "✓" : ""}</div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 40, fontFamily: GROT, fontWeight: 900, fontSize: 240, lineHeight: 1, letterSpacing: -12, color: INK, transform: `scale(${pop(t, 51.81, 0.3)})`, opacity: e(t, 51.8) }}>?/5</div>
      </Show>
      <Show t={t} a={50.53} b={52.35} top={1240}>
        <Words t={t} words={[["comment", 50.53], ["mein", 50.79], ["apna", 50.86], ["SCORE", 51.08], ["likho!", 51.3]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 76, color: INK, letterSpacing: -2 }} gap="0.2em" />
      </Show>
      <Show t={t} a={52.41} b={56.0} top={600} lh={1.05}>
        <Words t={t} words={[["ye", 52.69], ["reel", 52.83], ["us", 53.04], ["dost", 53.16], ["ko", 53.37], ["bhejo...", 53.49]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 96, color: INK, letterSpacing: -2 }} gap="0.2em" />
        <div style={{ marginTop: 40 }}>
          <Words t={t} words={[["jo", 54.45], ["khud", 54.54], ["ko", 54.74]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 70, color: INK }} /><br />
          <span style={{ display: "inline-block", fontFamily: GROT, fontWeight: 900, fontSize: 200, letterSpacing: -10, color: INK, background: LIME, padding: "0 30px", borderRadius: 20, marginTop: 14, transform: `scale(${pop(t, 54.83, 0.3)})` }}>SMART</span><br />
          <Words t={t} words={[["samajhta", 55.24], ["hai.", 55.62]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 70, color: INK }} />
        </div>
      </Show>
      <Show t={t} a={52.41} b={56.0} top={1330}><Pill t={t} at={52.83} bg={INK} fg="#fff" size={50}>SEND ↗ SHARE ↗</Pill></Show>
      <Show t={t} a={56.15} b={99} top={700} lh={1}>
        <Words t={t} words={[["follow", 56.15], ["karo", 56.4]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 90, color: INK }} /><br />
        <span style={{ display: "inline-block", marginTop: 24, fontFamily: GROT, fontWeight: 900, fontSize: 130, letterSpacing: -6, color: LIME, background: INK, padding: "10px 40px", borderRadius: 26, transform: `scale(${pop(t, 56.56, 0.3)})` }}>paisa plot.</span><br />
        <span style={{ display: "inline-block", marginTop: 24, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: INK, opacity: e(t, 56.9) }}>@the.paisa.plot</span>
      </Show>
    </AbsoluteFill>
  );
};

const SFX: [number, SfxName, number?][] = [
  [0.05, "riser"], [T.smart, "ding"], [SC.hookB, "whoosh"], [T.paanch, "boom"], [T.paise, "pop"], [T.paise + 0.1, "pop"], [T.paise + 0.2, "pop"], [T.paise + 0.3, "pop"], [T.paise + 0.4, "pop"],
  [SC.hookC, "whoosh"], [T.n5h, "impact"], [T.sun, "heartbeat"], [T.chup, "boom"],
  [SC.p1, "whoosh"], [7.84, "pop"], [9.3, "tick"], [9.61, "riser", 0.2], [10.8, "impact"], [11.72, "glitch"],
  [SC.p2, "whoosh"], [14.11, "pop"], [15.14, "rise"], [17.33, "impact"], [19.13, "ding"],
  [SC.p3, "whoosh"], [21.76, "boom"], [23.2, "impact"], [24.28, "ding"], [25.0, "pop"], [25.12, "pop"], [25.24, "pop"], [27.05, "glitch"],
  [SC.p4, "whoosh"], [30.2, "impact"], [31.0, "click"], [34.06, "rise"], [36.57, "glitch"], [39.1, "boom"],
  [SC.tease, "whoosh"], [39.9, "heartbeat"], [40.6, "heartbeat"], [41.04, "impact"],
  [41.87, "whoosh"], [44.62, "boom"], [45.98, "tick"], [47.94, "impact"],
  [SC.cta, "whoosh"], [50.7, "click"], [50.9, "click"], [51.1, "click"], [51.3, "click"], [51.5, "click"], [51.81, "ding"], [54.83, "pop"], [56.56, "ding"],
];

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const inA = t < SC.hookB + D;
  const ts = t - D; // timeline of everything after line 1
  const near = inA ? Math.abs(t - (SC.hookB + D)) : Math.min(...CUTS.map((c) => Math.abs(ts - c)));
  const blur = Math.max(0, 1 - near / 0.08) * 26;
  const late = [T.paanch, T.n5h, T.chup, 10.8, 17.33, 19.13, 23.2, 30.2, 39.1, 41.04, 44.62, 47.94, 51.81].map((p) => p + D);
  const punches = [T.smart, ...late];
  const z = 1 + punches.reduce((acc, p) => acc + (t >= p ? 0.045 * Math.exp(-(t - p) * 6) : 0), 0);
  const scene = inA ? <HookA t={t} /> : ts < SC.hookC ? <HookB t={ts} /> : ts < SC.p1 ? <HookC t={ts} /> : ts < SC.p2 ? <PosterIn t={ts} a={SC.p1}><P1 t={ts} /></PosterIn> : ts < SC.p3 ? <P2 t={ts} /> : ts < SC.p4 ? <PosterIn t={ts} a={SC.p3}><P3 t={ts} /></PosterIn> : ts < SC.tease ? <P4 t={ts} /> : ts < SC.p5 ? <Tease t={ts} /> : ts < SC.cta ? <P5 t={ts} /> : <PosterIn t={ts} a={SC.cta}><CTA t={ts} /></PosterIn>;
  const sfx = SFX.map(([a, n, v]) => [a === 0.05 || a === T.smart ? a : a + D, n, v] as [number, SfxName, number?]);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: `blur(${blur}px)`, transform: `scale(${z})` }}>{scene}</AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 50%, transparent 60%, rgba(0,0,0,0.45) 100%)" }} />
      <Grain f={f} />
      <Audio src={staticFile("reels/pp-smartfacts/vo.wav")} />
      <MusicBed src="music/tension.wav" volume={0.07} total={FRAMES} />
      {sfx.map(([a, n, v], i) => <Sfx key={i} at={Math.round(a * FPS)} name={n} volume={v ?? 0.22} />)}
    </AbsoluteFill>
  );
};
void PAPER; void Phone; void Card;
