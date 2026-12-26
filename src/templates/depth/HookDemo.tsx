// Smart-facts hook demo v2: faster cuts on the real voice; knowledge visuals first, then one object per point, lock on "chup".
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { FONTS, MONO } from "../../fonts";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { MusicBed, Sfx } from "../../motion";

const SERIF = loadPlayfair("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const SERIF_I = loadPlayfair("italic", { weights: ["500"], subsets: ["latin"] }).fontFamily;
const GROT = FONTS.Inter;
const LIME = "#C6FF3D";
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.2) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.25) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2.2)) });
export const HOOK_FRAMES = 246;

// word times from the take (public/reels/pp-smartfacts-hook/voice.words.json)
const T = { doston: 0.22, ke: 0.59, beech: 0.75, sabse: 1.03, smart: 1.39, dikhna: 1.79, hai: 2.05, toh: 2.34, ye: 2.41, paanch: 2.59, paise: 2.83, ki: 3.11, baatein: 3.27, yaad: 3.55, kar: 3.84, lo: 4.03, number: 4.47, n5: 4.88, sun: 5.28, ke2: 5.52, sab: 6.29, chup: 6.39, ho: 6.59, jayenge: 6.69 };
const CUT1 = 2.28, CUT2 = 4.4;

type W = [string, number];
const Words: React.FC<{ t: number; words: W[]; style: React.CSSProperties; gap?: string }> = ({ t, words, style, gap = "0.24em" }) => (
  <>
    {words.map(([w, at], i) => {
      const k = e(t, at - 0.05, 0.18);
      return <span key={i} style={{ ...style, display: "inline-block", marginRight: i < words.length - 1 ? gap : 0, opacity: k, filter: `blur(${(1 - k) * 14}px)`, transform: `translateY(${(1 - k) * 30}px) scale(${0.85 + 0.15 * pop(t, at - 0.05, 0.22)})` }}>{w}</span>;
    })}
  </>
);

const Hud: React.FC<{ dark: boolean; idx: string; t: number }> = ({ dark, idx, t }) => {
  const c = dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)";
  return (
    <>
      <div style={{ position: "absolute", inset: "150px 70px 330px 70px", border: `1px solid ${c}`, opacity: 0.35 }} />
      <div style={{ position: "absolute", left: 90, top: 170, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: c, letterSpacing: 3 }}>PAISA PLOT — {idx}</div>
      <div style={{ position: "absolute", right: 150, top: 170, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: c, letterSpacing: 3 }}>SMART / FACTS</div>
      <div style={{ position: "absolute", left: 90, top: 1520, display: "flex", gap: 3 }}>{Array.from({ length: 34 }, (_, i) => <div key={i} style={{ width: i % 3 ? 2 : 4, height: 40, background: c }} />)}</div>
      <div style={{ position: "absolute", right: 150, top: 1530, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: c }}>{(t * 30).toFixed(0).padStart(4, "0")}</div>
    </>
  );
};

const Env: React.FC<{ exposure?: number }> = ({ exposure = 1 }) => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = exposure;
  }, [gl, scene, exposure]);
  return <><directionalLight position={[3, 5, 6]} intensity={2.2} /><directionalLight position={[-4, -1, 3]} intensity={0.6} color="#AFC8FF" /></>;
};

function tex(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 512, h = 512) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- scene A: crowd, one mind lights up ----------
const Crowd: React.FC<{ t: number }> = ({ t }) => {
  const grey = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3A3D42", roughness: 0.6 }), []);
  const hero = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#E8FFD0", emissive: LIME, emissiveIntensity: 0, roughness: 0.3 }), []);
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#8E8E86", emissive: LIME, emissiveIntensity: 0, roughness: 0.1 }), []);
  const lit = e(t, T.smart - 0.05, 0.25);
  hero.emissiveIntensity = lit * 1.6;
  glass.emissiveIntensity = lit * 4; glass.color.set(lit > 0.5 ? "#F4FFD8" : "#8E8E86");
  const people: [number, number][] = [];
  for (let r = 0; r < 7; r++) for (let c = -5; c <= 5; c++) if (!(r === 2 && c === 0)) people.push([c * 0.9 + (r % 2) * 0.45, -r * 1.1]);
  const cam = interpolate(t, [0, CUT1], [0, 1], C);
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
          <mesh material={glass}><sphereGeometry args={[0.28, 28, 28]} /></mesh>
          <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.12, 0.1, 0.18, 20]} /><meshStandardMaterial color="#9AA0A6" metalness={1} roughness={0.3} /></mesh>
        </group>
        <pointLight position={[0, 1.8, 0.3]} intensity={lit * 30} distance={6} color={LIME} />
      </group>
    </group>
  );
};

const SceneA: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "radial-gradient(70% 55% at 50% 50%, #1D1F1C 0%, #070707 75%)" }}>
    <div style={{ position: "absolute", left: -40, top: 640, fontFamily: SERIF, fontWeight: 700, fontSize: 560, color: "#fff", opacity: 0.06, filter: "blur(8px)", whiteSpace: "nowrap", transform: `translateX(${-t * 90}px)` }}>smart</div>
    <Hud dark idx="001" t={t} />
    <ThreeCanvas width={1080} height={1920} camera={{ fov: 32, position: [0, 2.2, 11] }} gl={{ alpha: true }} style={{ position: "absolute", inset: 0 }}>
      <Env />
      <Crowd t={t} />
    </ThreeCanvas>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#070707 0%, rgba(7,7,7,0.85) 30%, transparent 50%)" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 400, textAlign: "center" }}>
      <Words t={t} words={[["doston", T.doston], ["ke", T.ke], ["beech", T.beech]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 64, color: "#fff" }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", lineHeight: 0.9 }}>
      <Words t={t} words={[["sabse", T.sabse], ["smart", T.smart]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 200, color: "#fff", letterSpacing: -6 }} gap="0.16em" />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1330, textAlign: "center" }}>
      <Words t={t} words={[["dikhna", T.dikhna], ["hai?", T.hai]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 84, color: LIME, letterSpacing: -2 }} />
    </div>
  </AbsoluteFill>
);

// ---------- scene B: the 5 points as objects ----------
const Coin: React.FC = () => {
  const face = useMemo(() => tex((g) => {
    const grd = g.createRadialGradient(220, 200, 40, 256, 256, 256); grd.addColorStop(0, "#FFE7A0"); grd.addColorStop(0.6, "#E2AE3E"); grd.addColorStop(1, "#9C6B12");
    g.fillStyle = grd; g.beginPath(); g.arc(256, 256, 256, 0, 7); g.fill();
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
    <group scale={0.95}>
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
    g.fillStyle = "#FF4D2E"; g.font = "900 54px Arial"; g.fillText("42%", w - 170, 80);
  }, 640, 400), []);
  return (
    <group>
      <mesh><boxGeometry args={[1.1, 0.7, 0.03]} /><meshPhysicalMaterial color="#222" metalness={0.6} roughness={0.3} /></mesh>
      <mesh position={[0, 0, 0.017]}><planeGeometry args={[1.08, 0.68]} /><meshBasicMaterial map={face} toneMapped={false} /></mesh>
    </group>
  );
};

const SceneB: React.FC<{ t: number }> = ({ t }) => {
  const items = [Coin, Phone, Bank, Bars, Card];
  const pos: [number, number][] = [[-1.55, 0.55], [-0.78, -0.15], [0, 0.6], [0.78, -0.15], [1.55, 0.55]];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 40%, #F4F4F2 0%, #CBCBC6 100%)" }}>
      <Hud dark={false} idx="002" t={t} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 820, lineHeight: 1, color: "#111", letterSpacing: -40, opacity: e(t, T.paanch - 0.05, 0.2), transform: `scale(${1.25 - 0.25 * e(t, T.paanch - 0.05, 0.35)})`, filter: `blur(${(1 - e(t, T.paanch - 0.05, 0.25)) * 18}px)` }}>5</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center" }}>
        <Words t={t} words={[["toh", T.toh], ["ye", T.ye]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 72, color: "#111" }} />
      </div>
      <ThreeCanvas width={1080} height={1920} camera={{ fov: 30, position: [0, 0, 12] }} gl={{ alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <Env />
        {items.map((Item, i) => {
          const k = pop(t, T.paise - 0.05 + i * 0.1, 0.3);
          const [x, y] = pos[i];
          return (
            <group key={i} position={[x * 0.7, y + 0.2 + (1 - k) * -3, 1]} rotation={[0.15 * Math.sin(t * 2 + i), Math.sin(t * 2.4 + i) * 0.5, 0]} scale={Math.max(0.001, k) * 0.95}>
              <Item />
            </group>
          );
        })}
      </ThreeCanvas>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center", lineHeight: 0.95 }}>
        <Words t={t} words={[["paise", T.paise], ["ki", T.ki]]} style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 88, color: "#111" }} />
        <br />
        <Words t={t} words={[["BAATEIN", T.baatein]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 170, color: "#111", letterSpacing: -9 }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1450, textAlign: "center" }}>
        <span style={{ display: "inline-block", fontFamily: GROT, fontWeight: 800, fontSize: 48, color: "#fff", background: "#111", padding: "6px 22px", transformOrigin: "0 50%", transform: `scaleX(${e(t, T.yaad - 0.05, 0.2)})` }}>yaad kar lo.</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene C: number 5, lock snaps shut ----------
const Lock: React.FC<{ t: number }> = ({ t }) => {
  const shut = e(t, T.chup - 0.05, 0.12);
  const body = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#1B1B1B", metalness: 0.8, roughness: 0.25 }), []);
  const steel = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#D8DCE0", metalness: 1, roughness: 0.18 }), []);
  const glow = useMemo(() => new THREE.MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: 0 }), []);
  glow.emissiveIntensity = shut * 2;
  const k = pop(t, T.number - 0.05, 0.35);
  return (
    <group position={[0, 0.05, 0]} rotation={[0.1, Math.sin(t * 1.5) * 0.35, 0]} scale={k * 0.95}>
      <mesh material={body}><boxGeometry args={[1.5, 1.2, 0.5]} /></mesh>
      <mesh position={[0, 0.05, 0.26]} material={glow}><cylinderGeometry args={[0.13, 0.13, 0.04, 24]} /></mesh>
      <mesh position={[0, -0.18, 0.26]} material={glow}><boxGeometry args={[0.08, 0.3, 0.04]} /></mesh>
      <group position={[0, 0.6 + (1 - shut) * 0.45, 0]}>
        <mesh material={steel}><torusGeometry args={[0.48, 0.1, 18, 48, Math.PI]} /></mesh>
        <mesh position={[-0.48, -0.25, 0]} material={steel}><cylinderGeometry args={[0.1, 0.1, 0.5, 18]} /></mesh>
        <mesh position={[0.48, -0.25, 0]} material={steel}><cylinderGeometry args={[0.1, 0.1, 0.5, 18]} /></mesh>
      </group>
      <pointLight position={[0, 0, 2]} intensity={shut * 25} distance={6} color={LIME} />
    </group>
  );
};

const SceneC: React.FC<{ t: number }> = ({ t }) => {
  const shake = t > T.chup && t < T.chup + 0.25 ? Math.sin(t * 120) * 10 * (1 - (t - T.chup) / 0.25) : 0;
  return (
    <AbsoluteFill style={{ background: "#050505", transform: `translateX(${shake}px)` }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(55% 40% at 50% 55%, rgba(198,255,61,0.22), transparent 70%)", opacity: e(t, T.chup, 0.2) }} />
      <Hud dark idx="005" t={t} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 330, lineHeight: 1, letterSpacing: -16, color: "transparent", WebkitTextStroke: "3px rgba(255,255,255,0.85)", opacity: e(t, T.number - 0.05, 0.2), transform: `scale(${1.2 - 0.2 * e(t, T.number, 0.4)})` }}>NO.5</div>
      <ThreeCanvas width={1080} height={1920} camera={{ fov: 30, position: [0, 0, 12] }} gl={{ alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <Env />
        <Lock t={t} />
      </ThreeCanvas>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1260, textAlign: "center", opacity: 1 - e(t, T.sab - 0.1, 0.1) }}>
        <Words t={t} words={[["sun", T.sun], ["ke...", T.ke2]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 90, color: "#fff" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1230, textAlign: "center", lineHeight: 1 }}>
        <Words t={t} words={[["sab", T.sab], ["chup", T.chup]]} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 150, color: LIME, letterSpacing: -4, textShadow: `0 0 40px ${LIME}77` }} gap="0.2em" />
        <br />
        <Words t={t} words={[["ho", T.ho], ["jayenge.", T.jayenge]]} style={{ fontFamily: SERIF_I, fontWeight: 500, fontSize: 80, color: "#fff" }} />
      </div>
    </AbsoluteFill>
  );
};

export const HookDemo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const cut = (a: number) => Math.max(0, 1 - Math.abs(t - a) / 0.08);
  const blur = Math.max(cut(CUT1), cut(CUT2)) * 26;
  const punch = (a: number) => (t >= a ? 0.05 * Math.exp(-(t - a) * 6) : 0);
  const z = 1 + punch(T.smart) + punch(T.paanch) + punch(T.n5) + punch(T.chup) * 1.4;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: `blur(${blur}px)`, transform: `scale(${z})` }}>
        {t < CUT1 ? <SceneA t={t} /> : t < CUT2 ? <SceneB t={t} /> : <SceneC t={t} />}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 50%, transparent 60%, rgba(0,0,0,0.5) 100%)" }} />
      <Audio src={staticFile("reels/pp-smartfacts-hook/vo.wav")} />
      <MusicBed src="music/tension.wav" volume={0.09} total={HOOK_FRAMES} />
      {([[0.05, "riser"], [T.smart, "ding"], [CUT1, "whoosh"], [T.paanch, "boom"], [T.paise, "pop"], [T.paise + 0.1, "pop"], [T.paise + 0.2, "pop"], [T.paise + 0.3, "pop"], [T.paise + 0.4, "pop"], [CUT2, "whoosh"], [T.n5, "impact"], [T.sun, "heartbeat"], [T.chup, "boom"]] as [number, string][]).map(([a, n], i) => (
        <Sfx key={i} at={Math.round(a * 30)} name={n as "boom"} volume={0.25} />
      ))}
    </AbsoluteFill>
  );
};
