// 8-second look test for the "bank cyber attack" reel (no voice): presenter in front of 3D banks,
// calendar flip, ₹92 crore counter with notes flying. Character is a placeholder until the user picks one.
import React, { useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { FONTS } from "../../fonts";
import { Mascot, type PoseKey } from "../depth/Mascot";
import { PAISA_PLOT } from "../depth/theme";
import { MusicBed, Sfx } from "../../motion";

const SERIF_I = loadPlayfair("italic", { weights: ["700"], subsets: ["latin"] }).fontFamily;
const GROT = FONTS.Inter;
const FPS = 30;
export const BANK_DEMO_FRAMES = 8 * FPS;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.25) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2)) });
const RED = "#FF3B3B";

const BANKS = ["Kotak", "Bank of Maharashtra", "Punjab & Sind", "Indian Bank", "Bank of India", "CSB Bank"];
// x (units), y, z for each bank in a shallow arc behind the presenter
const SLOTS: [number, number, number][] = [[-2.05, -0.2, -3], [-1.45, 0.55, -4.5], [-0.58, 0.95, -6], [0.58, 0.95, -6], [1.45, 0.55, -4.5], [2.05, -0.2, -3]];
const BS = 0.78;

const Env: React.FC = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.8;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.05;
  }, [gl, scene]);
  return <><directionalLight position={[-4, 6, 8]} intensity={2.3} /><directionalLight position={[5, 2, 4]} intensity={0.7} color="#BFD4FF" /></>;
};
const Bank3D: React.FC<{ hit: number; t: number }> = ({ hit, t }) => {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#C9D3F2", roughness: 0.3, metalness: 0.15, clearcoat: 0.6 }), []);
  const win = useMemo(() => new THREE.MeshStandardMaterial({ color: "#FFD27A", emissive: "#FFB648", emissiveIntensity: 1.2 }), []);
  const alarm = useMemo(() => new THREE.MeshStandardMaterial({ color: RED, emissive: RED, emissiveIntensity: 2 }), []);
  const flick = hit > 0 ? 0.5 + 0.5 * Math.sin(t * 22) : 0;
  return (
    <group>
      <mesh position={[0, -0.5, 0]} material={m}><boxGeometry args={[1.25, 0.12, 0.7]} /></mesh>
      <mesh position={[0, -0.38, 0]} material={m}><boxGeometry args={[1.12, 0.1, 0.62]} /></mesh>
      {[-0.42, -0.14, 0.14, 0.42].map((x) => <mesh key={x} position={[x, -0.05, 0.12]} material={m}><cylinderGeometry args={[0.065, 0.075, 0.58, 18]} /></mesh>)}
      <mesh position={[0, -0.05, -0.08]} material={win}><boxGeometry args={[1.0, 0.5, 0.3]} /></mesh>
      <mesh position={[0, 0.3, 0]} material={m}><boxGeometry args={[1.25, 0.12, 0.7]} /></mesh>
      <mesh position={[0, 0.52, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 0.42, 0.6]} material={m}><coneGeometry args={[0.88, 0.62, 4]} /></mesh>
      {hit > 0 && <mesh position={[0, 0.95, 0]} scale={hit * (0.8 + flick * 0.4)} material={alarm}><sphereGeometry args={[0.09, 16, 16]} /></mesh>}
      {hit > 0 && <pointLight position={[0, 0.9, 0.4]} intensity={8 * hit * (0.4 + flick)} distance={3} color={RED} />}
    </group>
  );
};

const noteTex = (tint: string) => {
  const c = document.createElement("canvas"); c.width = 256; c.height = 120; const g = c.getContext("2d")!;
  g.fillStyle = tint; g.fillRect(0, 0, 256, 120);
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 4; g.strokeRect(8, 8, 240, 104);
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.arc(186, 60, 34, 0, 7); g.fill();
  g.fillStyle = "#fff"; g.font = "bold 54px sans-serif"; g.fillText("₹", 24, 78);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const Notes: React.FC<{ t: number; a: number }> = ({ t, a }) => {
  const mats = useMemo(() => ["#3E9B5B", "#B85C9E", "#D9893B", "#4D7FC9"].map((c) => new THREE.MeshStandardMaterial({ map: noteTex(c), side: THREE.DoubleSide, roughness: 0.6 })), []);
  if (t < a) return null;
  return (
    <group>
      {Array.from({ length: 34 }, (_, i) => {
        const s = Math.sin(i * 12.9898) * 43758.5453; const r = s - Math.floor(s);
        const r2 = (Math.sin(i * 78.233) * 12345.678) % 1;
        const k = t - a - (i % 10) * 0.06;
        if (k < 0) return null;
        const x = (r - 0.5) * 6 + Math.sin(k * 2 + i) * 0.4;
        const y = 1.6 + k * (2.4 + r * 1.2) - k * k * 0.9;
        const z = -1 + Math.abs(r2) * 3;
        return <mesh key={i} position={[x, y - 1.2, z]} rotation={[k * (3 + r * 4), k * (2 + i % 3), k * 1.5 + i]} material={mats[i % 4]}><planeGeometry args={[0.62, 0.29]} /></mesh>;
      })}
    </group>
  );
};

const Calendar: React.FC<{ t: number; a: number; real?: boolean }> = ({ t, a, real }) => {
  const days = [14, 19, 24];
  const step = Math.min(2, Math.max(0, Math.floor((t - a - 0.3) / 0.55)));
  const flip = ((t - a - 0.3) % 0.55) / 0.55;
  const inK = pop(t, a, 0.35);
  const ripping = t - a > 0.3 && step < 2 && flip < 0.5;
  const tilt = ripping ? -flip * 2 * 100 : 0;
  const Card: React.FC<{ d: number; rot?: number; z?: number }> = ({ d, rot = 0, z = 0 }) => (
    <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 0%", transform: `rotateX(${rot}deg) translateZ(${z}px)`, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#FFFFFF,#E9E9EE)", boxShadow: "0 30px 70px rgba(0,0,0,0.55)", backfaceVisibility: "hidden" }}>
      <div style={{ height: 120, background: "linear-gradient(#FF4B4B,#D61F2C)", color: "#fff", font: `800 58px ${GROT}`, display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: 4 }}>DECEMBER</div>
      <div style={{ font: `900 250px ${GROT}`, color: "#141414", textAlign: "center", lineHeight: "300px", letterSpacing: -10 }}>{d}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: real ? 660 : 600, top: real ? 360 : 520, width: 380, height: 440, perspective: 1400, transform: `scale(${inK * (real ? 0.82 : 1)}) rotate(${8 - inK * 4}deg)` }}>
      {[-12, 12].map((x) => <div key={x} style={{ position: "absolute", top: -26, left: 190 + x * 9 - 11, width: 22, height: 62, borderRadius: 11, background: "#B9BCC6", zIndex: 5 }} />)}
      <Card d={days[Math.min(2, step + (ripping ? 1 : 0))]} />
      {ripping && <Card d={days[step]} rot={tilt} z={1} />}
      {!ripping && <Card d={days[step]} />}
    </div>
  );
};

const Line: React.FC<{ t: number; a: number; plain: string; fancy?: string; color?: string }> = ({ t, a, plain, fancy, color = RED }) => (
  <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", opacity: e(t, a, 0.15), transform: `translateY(${(1 - e(t, a)) * 20}px)` }}>
    <span style={{ font: `800 74px ${GROT}`, color: "#fff", letterSpacing: -1 }}>{plain} </span>
    {fancy && <span style={{ font: `700 84px ${SERIF_I}`, color, filter: `blur(${(1 - e(t, a + 0.08, 0.2)) * 10}px)` }}>{fancy}</span>}
  </div>
);

export const BankDemo: React.FC<{ real?: boolean }> = ({ real = false }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const track: PoseKey[] = [{ at: 0, pose: "present" }, { at: 2.6, pose: "point", look: 0.6 }, { at: 4.7, pose: "shrug", tilt: 0.3 }, { at: 6.6, pose: "present" }];
  const shake = t > 4.75 && t < 5.2 ? Math.sin(t * 90) * 10 : 0;
  const crore = Math.round(interpolate(t, [4.8, 6.1], [0, 92], { ...C, easing: Easing.out(Easing.quad) }));
  const hitAt = (i: number) => 0.7 + i * 0.25;
  const camZ = interpolate(t, [0, 8], [13.5, 12.4]);
  const redPulse = 0.35 + 0.25 * Math.sin(t * 6);
  return (
    <AbsoluteFill style={{ background: "#05060E", overflow: "hidden", transform: `translateX(${shake}px)` }}>
      {/* curtain + red stage light */}
      <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, rgba(120,0,10,0.55) 0 26px, rgba(40,0,6,0.7) 26px 52px)", maskImage: "linear-gradient(#000 0%, #000 30%, transparent 62%)", WebkitMaskImage: "linear-gradient(#000 0%, #000 30%, transparent 62%)", opacity: 0.75 }} />
      <AbsoluteFill style={{ background: `radial-gradient(60% 34% at 50% 30%, rgba(255,40,60,${redPulse}), transparent 70%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(70% 22% at 50% 92%, rgba(90,120,255,0.28), transparent 70%)" }} />
      <ThreeCanvas width={1080} height={1920} linear={false} camera={{ fov: 30, position: [0, 0.35, camZ] }} gl={{ alpha: true, antialias: true }} style={{ position: "absolute", inset: 0 }}>
        {SLOTS.map((p, i) => {
          const k = pop(t, 0.1 + i * 0.07, 0.4);
          return <group key={i} position={[p[0], p[1] - (1 - k) * 1.5, p[2]]} scale={BS * k} rotation={[0.05, -p[0] * 0.08, 0]}><Bank3D hit={e(t, hitAt(i), 0.2)} t={t} /></group>;
        })}
        {real && <Env />}
        {!real && <group position={[0, -1.55, 1.5]} scale={0.66}>
          <Mascot t={t} words={[]} track={track} theme={{ ...PAISA_PLOT, outfit: "#8FB4E8", outfitSheen: "#DCE8FF", trim: "#FFFFFF" }} />
        </group>}
        <Notes t={t} a={4.8} />
      </ThreeCanvas>
      {real && (() => {
        // 3D presenter image (700x2006): body layer + head layer that nods/tilts around the neck
        const W = 760, H = Math.round(2006 * W / 700), top = 760, neck = 0.205;
        const inK = e(t, 0, 0.5);
        const breathe = 1 + Math.sin(t * 2.1) * 0.006;
        const sway = Math.sin(t * 0.8) * 0.5 + (t > 4.75 && t < 5.3 ? Math.sin(t * 40) * 1 : 0);
        const nod = Math.sin(t * 3.1) * 1.6 + Math.sin(t * 7.3) * 0.5;
        const src = staticFile("presenter/host-3d.png");
        const glow = `drop-shadow(0 0 30px rgba(255,60,60,${0.22 + 0.18 * Math.sin(t * 6)})) drop-shadow(0 30px 40px rgba(0,0,0,0.6))`;
        return (
          <div style={{ position: "absolute", left: 540 - W / 2, top: top + (1 - inK) * 60, width: W, height: H, opacity: inK, transformOrigin: "50% 60%", transform: `rotate(${sway}deg) scale(1, ${breathe})`, filter: glow }}>
            <Img src={src} style={{ position: "absolute", inset: 0, width: W, height: H }} />
            <Img src={src} style={{ position: "absolute", inset: 0, width: W, height: H, transformOrigin: `50% ${neck * 100}%`, transform: `rotate(${nod}deg)`, WebkitMaskImage: `linear-gradient(#000 ${neck * 100 - 3}%, transparent ${neck * 100 + 1}%)`, maskImage: `linear-gradient(#000 ${neck * 100 - 3}%, transparent ${neck * 100 + 1}%)` }} />
          </div>
        );
      })()}
      {/* bank name tags */}
      {t < 2.6 && BANKS.map((b, i) => {
        const [x, y, z] = SLOTS[i]; const d = 13.5 - z; const ppu = 1920 / (2 * d * Math.tan((15 * Math.PI) / 180));
        const k = pop(t, 0.35 + i * 0.07, 0.3);
        return <div key={b} style={{ position: "absolute", left: 540 + x * ppu - 120, top: 960 - (y + 1.05 * BS - 0.35) * ppu - 34, width: 240, textAlign: "center", transform: `scale(${k})` }}>
          <span style={{ background: t > hitAt(i) ? RED : "#fff", color: t > hitAt(i) ? "#fff" : "#111", font: `800 ${b.length > 12 ? 20 : 24}px ${GROT}`, padding: "6px 12px", borderRadius: 10, boxShadow: "0 8px 20px rgba(0,0,0,0.4)", whiteSpace: "nowrap" }}>{b}</span>
        </div>;
      })}
      {/* text */}
      {t < 1.3 && <Line t={t} a={0.05} plain="11 din." fancy="6 bank." />}
      {t >= 1.3 && t < 2.6 && <Line t={t} a={1.3} plain="sab par" fancy="cyber attack!" />}
      {t >= 2.6 && t < 4.7 && <Line t={t} a={2.6} plain="sirf" fancy="11 din" color="#FFD27A" />}
      {t >= 2.6 && t < 4.7 && <Calendar t={t} a={2.6} real={real} />}
      {t >= 4.7 && (
        <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ font: `900 170px ${GROT}`, color: "#fff", letterSpacing: -6, textShadow: "0 10px 40px rgba(255,60,60,0.5)", transform: `scale(${0.8 + 0.2 * pop(t, 4.7)})` }}>
            ₹{crore}<span style={{ font: `700 96px ${SERIF_I}`, color: RED }}> crore</span>
          </div>
          <div style={{ marginTop: -6, font: `800 60px ${GROT}`, color: "#fff", opacity: e(t, 6.0) }}>
            ek bank se <span style={{ background: RED, padding: "0 16px", borderRadius: 12 }}>ud gaye!</span>
          </div>
        </div>
      )}
      {/* glitch flash on attack */}
      {t > 1.3 && t < 1.45 && <AbsoluteFill style={{ background: "rgba(255,40,60,0.35)", mixBlendMode: "screen" }} />}
      <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 50%, transparent 60%, rgba(0,0,0,0.55) 100%)" }} />
      <div style={{ position: "absolute", left: 60, top: 160, font: `800 30px ${GROT}`, color: "#C6FF3D", letterSpacing: 1 }}>paisa plot.</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, textAlign: "center", font: `700 22px ${GROT}`, color: "rgba(255,255,255,0.55)", letterSpacing: 3 }}>DEMO · NO VOICE</div>
      <MusicBed src="music/tension.wav" volume={0.18} total={BANK_DEMO_FRAMES} />
      <Sfx at={2} name="riser" volume={0.25} />
      <Sfx at={Math.round(1.3 * FPS)} name="glitch" volume={0.35} />
      <Sfx at={Math.round(2.6 * FPS)} name="whoosh" volume={0.3} />
      {[3.15, 3.7].map((s) => <Sfx key={s} at={Math.round(s * FPS)} name="tick" volume={0.35} />)}
      <Sfx at={Math.round(4.75 * FPS)} name="boom" volume={0.45} />
      <Sfx at={Math.round(6.0 * FPS)} name="impact" volume={0.3} />
    </AbsoluteFill>
  );
};
