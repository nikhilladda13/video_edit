// Paisa Plot presenter: a stylised 3D character based on the user's own look (quiff, thick square glasses,
// short beard, tilak, small gold earring). Outfit is a prop, so clothes change per reel.
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Arm, mouthAt, rigAt, type PoseKey, type Word } from "../depth/Mascot";
import { FONTS } from "../../fonts";

export type Outfit = "suit" | "hoodie" | "kurta" | "tee";
type Look = { main: string; sheen: string; inner?: string; trim?: string; cuff?: string };
const LOOKS: Record<Outfit, Look> = {
  suit: { main: "#26282D", sheen: "#5A5F6B", inner: "#F6F7F9", cuff: "#F6F7F9" },
  hoodie: { main: "#8FB4E8", sheen: "#DCE8FF", trim: "#FFFFFF" },
  kurta: { main: "#F1E6CF", sheen: "#FFF6E2", trim: "#B98A3A" },
  tee: { main: "#C6FF3D", sheen: "#EFFFC2", trim: "#121212" },
};

const frameGeo = (w: number, h: number, t: number, r: number) => {
  const rr = (s: THREE.Shape | THREE.Path, W: number, H: number, R: number) => {
    s.moveTo(-W / 2 + R, -H / 2); s.lineTo(W / 2 - R, -H / 2); s.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R);
    s.lineTo(W / 2, H / 2 - R); s.quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2); s.lineTo(-W / 2 + R, H / 2);
    s.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - R); s.lineTo(-W / 2, -H / 2 + R); s.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2);
  };
  const s = new THREE.Shape(); rr(s, w, h, r);
  const hole = new THREE.Path(); rr(hole, w - t * 2, h - t * 2, Math.max(0.01, r - t * 0.6)); s.holes.push(hole);
  return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 });
};

export const Presenter: React.FC<{ t: number; words: Word[]; track: PoseKey[]; outfit: Outfit; env?: boolean }> = ({ t, words, track, outfit, env = true }) => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    if (!env) return;
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.8;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.05;
  }, [gl, scene, env]);
  const L = LOOKS[outfit];
  const skin = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#C28763", roughness: 0.5, sheen: 0.35, sheenColor: new THREE.Color("#FFC2A0"), clearcoat: 0.06 }), []);
  const fabric = useMemo(() => new THREE.MeshPhysicalMaterial({ color: L.main, roughness: outfit === "suit" ? 0.6 : 0.82, sheen: 1, sheenRoughness: 0.45, sheenColor: new THREE.Color(L.sheen) }), [L, outfit]);
  const inner = useMemo(() => new THREE.MeshPhysicalMaterial({ color: L.inner ?? "#fff", roughness: 0.5, sheen: 0.6 }), [L]);
  const trim = useMemo(() => new THREE.MeshStandardMaterial({ color: L.trim ?? "#fff", roughness: 0.4 }), [L]);
  const hair = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#121010", roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.5 }), []);
  const beard = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#1A1512", roughness: 0.9 }), []);
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#0B0B0B", roughness: 0.18, clearcoat: 1 }), []);
  const lens = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: 0.12, roughness: 0, transmission: 0.6 }), []);
  const white = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#FAFAF7", roughness: 0.15, clearcoat: 1 }), []);
  const iris = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#2E1B0F", roughness: 0.1, clearcoat: 1 }), []);
  const black = useMemo(() => new THREE.MeshStandardMaterial({ color: "#050505", roughness: 0.2 }), []);
  const mouthMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4B1814", roughness: 0.6 }), []);
  const red = useMemo(() => new THREE.MeshStandardMaterial({ color: "#D8262C", emissive: "#7A0E10", roughness: 0.5 }), []);
  const gold = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#E8B84A", metalness: 1, roughness: 0.2 }), []);
  const lensGeo = useMemo(() => frameGeo(0.42, 0.34, 0.06, 0.07), []);

  const r = rigAt(t, track);
  const breathe = Math.sin(t * 2.2) * 0.02;
  const sway = Math.sin(t * 0.9) * 0.04;
  const blink = (t % 3.4) / 3.4 > 0.955 ? 0.12 : 1;
  const open = mouthAt(t, words);
  const nod = Math.sin(t * 5.5) * 0.03 * (open > 0.1 ? 1 : 0);
  const eyeX = r.look * 0.04;
  const sleeve = outfit === "suit" ? fabric : fabric;

  return (
    <>
      <directionalLight position={[-4, 6, 8]} intensity={2.3} />
      <directionalLight position={[5, 2, 4]} intensity={0.7} color="#BFD4FF" />
      <pointLight position={[0, 2.2, -3]} intensity={30} distance={9} color="#C6FF3D" />
      <group position={[0, -0.42 + breathe, 0]} rotation={[0, sway, 0]}>
        {/* torso */}
        <mesh position={[0, -1.85, 0]} scale={[1.2, 1, 0.74]} material={fabric}><capsuleGeometry args={[0.98, 1.7, 12, 32]} /></mesh>
        {outfit === "suit" && (
          <group>
            {/* white shirt V + collar */}
            <mesh position={[0, -1.0, 0.62]} rotation={[0.18, 0, Math.PI]} scale={[1, 1, 0.3]} material={inner}><coneGeometry args={[0.36, 1.25, 3]} /></mesh>
            {[-1, 1].map((s) => <mesh key={s} position={[s * 0.2, -0.43, 0.42]} rotation={[0.4, 0, s * 0.7]} material={inner}><boxGeometry args={[0.32, 0.12, 0.08]} /></mesh>)}
            {/* lapels */}
            {[-1, 1].map((s) => <mesh key={s} position={[s * 0.3, -0.98, 0.66]} rotation={[0.16, 0, s * 0.33]} material={fabric}><boxGeometry args={[0.2, 1.15, 0.06]} /></mesh>)}
            {[-1.55, -1.9].map((y) => <mesh key={y} position={[0, y, 0.72]} material={inner}><sphereGeometry args={[0.03, 10, 10]} /></mesh>)}
            <mesh position={[0, -2.15, 0.71]} material={black}><sphereGeometry args={[0.055, 12, 12]} /></mesh>
            <mesh position={[0.55, -1.15, 0.6]} rotation={[0.1, 0.35, 0]} material={inner}><boxGeometry args={[0.22, 0.06, 0.02]} /></mesh>
          </group>
        )}
        {outfit === "hoodie" && (
          <group>
            <mesh position={[0, -0.3, -0.36]} rotation={[1.25, 0, 0]} material={fabric}><torusGeometry args={[0.55, 0.24, 18, 40]} /></mesh>
            {[-0.2, 0.2].map((x) => <mesh key={x} position={[x, -0.95, 0.74]} material={trim}><cylinderGeometry args={[0.025, 0.025, 0.7, 10]} /></mesh>)}
          </group>
        )}
        {outfit === "kurta" && (
          <group>
            <mesh position={[0, -0.4, 0.05]} material={fabric}><cylinderGeometry args={[0.34, 0.38, 0.22, 28]} /></mesh>
            <mesh position={[0, -0.95, 0.72]} material={trim}><boxGeometry args={[0.1, 0.9, 0.04]} /></mesh>
            {[-0.7, -0.95, -1.2].map((y) => <mesh key={y} position={[0, y, 0.75]} material={gold}><sphereGeometry args={[0.035, 10, 10]} /></mesh>)}
          </group>
        )}
        {outfit === "tee" && (
          <mesh position={[0, -0.42, 0.18]} rotation={[1.35, 0, 0]} material={trim}><torusGeometry args={[0.33, 0.05, 10, 32]} /></mesh>
        )}
        {/* neck */}
        <mesh position={[0, -0.18, 0]} material={skin}><cylinderGeometry args={[0.25, 0.28, 0.5, 24]} /></mesh>
        {/* arms (watch on the screen-right wrist) */}
        <Arm side={-1} sz={r.lsz} sx={r.lsx} el={r.lel} finger={r.finger} palm={r.palm} fabric={sleeve} skin={skin} />
        <Arm side={1} sz={r.rsz} sx={r.rsx} el={r.rel} finger={0} palm={r.palm > 0 && r.rsz > 1 ? 1 : 0} fabric={sleeve} skin={skin}>
          <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={black}><torusGeometry args={[0.2, 0.05, 10, 24]} /></mesh>
        </Arm>
        {/* head */}
        <group position={[0, 0.64, 0]} rotation={[nod - r.tilt * 0.3, r.look * 0.35, r.tilt * 0.12]}>
          <mesh scale={[0.92, 1.1, 0.92]} material={skin}><sphereGeometry args={[0.74, 48, 48]} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.67, -0.02, -0.04]} scale={[0.55, 1, 0.7]} material={skin}><sphereGeometry args={[0.17, 20, 20]} /></mesh>)}
          <mesh position={[0.7, -0.17, 0.02]} material={gold}><sphereGeometry args={[0.035, 12, 12]} /></mesh>
          {/* hair: short sides + tall swept-back quiff */}
          <mesh position={[0, 0.3, -0.12]} scale={[0.95, 0.72, 0.95]} rotation={[-0.25, 0, 0]} material={hair}><sphereGeometry args={[0.77, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.5]} /></mesh>
          <mesh position={[0.03, 0.78, 0.02]} rotation={[-0.3, 0, -0.06]} scale={[1.6, 0.62, 1.5]} material={hair}><sphereGeometry args={[0.38, 40, 40]} /></mesh>
          <mesh position={[0.02, 0.86, 0.36]} rotation={[-0.9, 0, -0.08]} scale={[1.9, 0.55, 0.75]} material={hair}><sphereGeometry args={[0.26, 32, 32]} /></mesh>
          
          {/* eyes */}
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.24, 0.02, 0.62]} scale={[1, blink, 1]}>
              <mesh scale={[1, 1.0, 0.5]} material={white}><sphereGeometry args={[0.13, 28, 28]} /></mesh>
              <mesh position={[eyeX, -0.01, 0.055]} scale={[1, 1, 0.5]} material={iris}><sphereGeometry args={[0.08, 24, 24]} /></mesh>
              <mesh position={[eyeX, -0.01, 0.09]} scale={[1, 1, 0.4]} material={black}><sphereGeometry args={[0.04, 16, 16]} /></mesh>
              <mesh position={[eyeX + 0.03, 0.03, 0.1]}><sphereGeometry args={[0.018, 10, 10]} /><meshBasicMaterial color="#ffffff" /></mesh>
            </group>
          ))}
          {/* brows */}
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.25, 0.24, 0.67]} rotation={[0, 0, Math.PI / 2 + s * 0.1]} material={hair}><capsuleGeometry args={[0.04, 0.2, 6, 12]} /></mesh>)}
          {/* thick square glasses */}
          <group position={[0, 0.02, 0.72]}>
            {[-1, 1].map((s) => (
              <group key={s} position={[s * 0.25, 0, 0]}>
                <mesh geometry={lensGeo} material={glass} position={[0, 0, -0.03]} />
                <mesh material={lens}><planeGeometry args={[0.32, 0.24]} /></mesh>
              </group>
            ))}
            <mesh position={[0, 0.05, 0]} material={glass}><boxGeometry args={[0.1, 0.045, 0.05]} /></mesh>
            {[-1, 1].map((s) => <mesh key={s} position={[s * 0.5, 0.06, -0.3]} rotation={[0, s * 0.15, 0]} material={glass}><boxGeometry args={[0.04, 0.05, 0.62]} /></mesh>)}
          </group>
          {/* nose */}
          <mesh position={[0, -0.1, 0.72]} scale={[1, 0.9, 0.85]} material={skin}><sphereGeometry args={[0.09, 20, 20]} /></mesh>
          {/* short full beard + moustache */}
          <mesh position={[0, -0.42, -0.02]} scale={[0.88, 0.46, 0.84]} material={beard}><sphereGeometry args={[0.74, 40, 40, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.6, -0.22, 0.08]} rotation={[0, s * 0.5, 0]} scale={[0.3, 0.8, 0.5]} material={beard}><sphereGeometry args={[0.3, 20, 20]} /></mesh>)}
          <mesh position={[0, -0.25, 0.7]} rotation={[0, 0, Math.PI / 2]} scale={[0.45, 0.9, 0.45]} material={beard}><capsuleGeometry args={[0.07, 0.24, 8, 14]} /></mesh>
          {/* smile */}
          {open > 0.06 ? (
            <group position={[0, -0.39, 0.7]}>
              <mesh scale={[1.1 - open * 0.2, 0.2 + open * 0.7, 0.45]} material={mouthMat}><sphereGeometry args={[0.13, 24, 24]} /></mesh>
              <mesh position={[0, 0.02 + open * 0.06, 0.03]} scale={[0.85, 0.2, 0.4]} material={white}><sphereGeometry args={[0.11, 16, 16]} /></mesh>
            </group>
          ) : (
            <group position={[0, -0.37, 0.71]}>
              <mesh scale={[1.25, 0.42, 0.4]} material={mouthMat}><sphereGeometry args={[0.13, 24, 24, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} /></mesh>
              <mesh position={[0, -0.015, 0.02]} scale={[1.1, 0.2, 0.35]} material={white}><sphereGeometry args={[0.12, 16, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} /></mesh>
            </group>
          )}
        </group>
      </group>
    </>
  );
};

// ---- showcase: same character, 4 outfits, ~6 s ----
export const CHAR_FRAMES = 6 * 30;
const ORDER: Outfit[] = ["suit", "hoodie", "kurta", "tee"];
const NAMES: Record<Outfit, string> = { suit: "SUIT", hoodie: "HOODIE", kurta: "KURTA", tee: "PAISA PLOT TEE" };
export const CharShowcase: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const i = Math.min(3, Math.floor(t / 1.5));
  const local = t - i * 1.5;
  const flash = interpolate(local, [0, 0.12], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const track: PoseKey[] = [{ at: 0, pose: "wave" }, { at: 1.5, pose: "present" }, { at: 3, pose: "point", look: 0.4 }, { at: 4.5, pose: "shrug", tilt: 0.25 }];
  const words: Word[] = [{ word: "a", start: 0.3, end: 0.9 }, { word: "b", start: 1.8, end: 2.4 }, { word: "c", start: 3.3, end: 3.9 }, { word: "d", start: 4.8, end: 5.4 }];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(70% 45% at 50% 42%, #1E2A12 0%, #07090A 70%)" }}>
      <ThreeCanvas width={1080} height={1920} linear={false} camera={{ fov: 30, position: [0, 0.2, 12.5] }} gl={{ alpha: true, antialias: true }} style={{ position: "absolute", inset: 0 }}>
        <group position={[0, -0.6, 0]} scale={1.05}><Presenter t={t} words={words} track={track} outfit={ORDER[i]} /></group>
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.5 }} />
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", font: `900 64px ${FONTS.Inter}`, color: "#fff" }}>PAISA PLOT <span style={{ color: "#C6FF3D" }}>PRESENTER</span></div>
      <div style={{ position: "absolute", bottom: 380, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#C6FF3D", color: "#111", font: `900 46px ${FONTS.Inter}`, padding: "10px 26px", borderRadius: 16 }}>{NAMES[ORDER[i]]}</span>
      </div>
    </AbsoluteFill>
  );
};
