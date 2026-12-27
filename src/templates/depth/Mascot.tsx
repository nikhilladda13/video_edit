// "Plotty": the shared 3D brand mascot, built from primitives with PBR materials so it renders in Remotion with no assets.
// Everything is a pure function of time t (seconds) and a Pose track, so any reel can drive it.
import React, { useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { DepthTheme } from "./theme";

export type Word = { word: string; start: number; end: number };
/** A gesture key: from time `at` the body eases into `pose`. */
export type PoseKey = { at: number; pose: PoseName; look?: number; tilt?: number };
export type PoseName = "idle" | "wave" | "point" | "five" | "shush" | "shrug" | "present";

type Rig = { lsz: number; lsx: number; lel: number; rsz: number; rsx: number; rel: number; finger: number; palm: number };
const POSES: Record<PoseName, Rig> = {
  // l* = character's right arm (screen left); r* = character's left arm (screen right). sz: raise sideways, sx: forward, el: elbow bend.
  idle:    { lsz: -0.12, lsx: 0, lel: -0.25, rsz: 0.12, rsx: 0, rel: -0.25, finger: 0, palm: 0 },
  wave:    { lsz: -2.35, lsx: -0.2, lel: -1.1, rsz: 0.14, rsx: 0, rel: -0.3, finger: 0, palm: 1 },
  point:   { lsz: -0.25, lsx: -1.45, lel: -0.15, rsz: 0.14, rsx: 0, rel: -0.3, finger: 1, palm: 0 },
  five:    { lsz: -0.12, lsx: 0, lel: -0.3, rsz: 2.3, rsx: -0.35, rel: -0.9, finger: 0, palm: 1 },
  shush:   { lsz: 0.55, lsx: -1.05, lel: -2.05, rsz: 0.12, rsx: 0, rel: -0.3, finger: 1, palm: 0 },
  shrug:   { lsz: -0.9, lsx: -0.4, lel: -1.4, rsz: 0.9, rsx: -0.4, rel: -1.4, finger: 0, palm: 1 },
  present: { lsz: -0.5, lsx: -0.9, lel: -0.9, rsz: 0.14, rsx: 0, rel: -0.3, finger: 0, palm: 1 },
};
const ss = (x: number) => x * x * (3 - 2 * x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function rigAt(t: number, track: PoseKey[]): Rig & { look: number; tilt: number } {
  const keys = [...track].sort((a, b) => a.at - b.at);
  let prev = keys[0], next = keys[0];
  for (const k of keys) { if (k.at <= t) prev = k; }
  const i = keys.indexOf(prev);
  next = keys[Math.min(i + 1, keys.length - 1)];
  const blendIn = ss(Math.min(1, Math.max(0, (t - prev.at) / 0.35)));
  const before = keys[Math.max(0, i - 1)];
  const A = POSES[before.pose], B = POSES[prev.pose];
  const out = {} as Rig;
  (Object.keys(A) as (keyof Rig)[]).forEach((k) => (out[k] = lerp(A[k], B[k], i === 0 ? 1 : blendIn)));
  const look = lerp(before.look ?? 0, prev.look ?? 0, i === 0 ? 1 : blendIn);
  const tilt = lerp(before.tilt ?? 0, prev.tilt ?? 0, i === 0 ? 1 : blendIn);
  void next;
  return { ...out, look, tilt };
}

/** Mouth opening from word timings (0..1). */
export function mouthAt(t: number, words: Word[]): number {
  for (const w of words) {
    if (t >= w.start && t <= w.end) {
      const k = (t - w.start) / Math.max(0.05, w.end - w.start);
      const syl = 0.55 + 0.45 * Math.abs(Math.sin(t * 22 + w.start * 7));
      return Math.sin(Math.PI * k) * syl;
    }
  }
  return 0;
}

export const useSkin = () => useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#B5754F", roughness: 0.5, sheen: 0.35, sheenColor: new THREE.Color("#FFB79A"), clearcoat: 0.08 }), []);

function chestTexture(glyph: string, color: string) {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, 512, 512);
  g.fillStyle = color;
  g.font = glyph.length > 1 ? "900 230px Anton, Impact, sans-serif" : "900 380px Arial, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = color; g.shadowBlur = 30;
  g.fillText(glyph, 256, 280);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

export const Arm: React.FC<{ side: 1 | -1; sz: number; sx: number; el: number; finger: number; palm: number; fabric: THREE.Material; skin: THREE.Material; children?: React.ReactNode }> = ({ side, sz, sx, el, finger, palm, fabric, skin, children }) => (
  <group position={[side * 1.02, -0.62, 0]} rotation={[sx, 0, sz]}>
    <mesh position={[0, -0.42, 0]} material={fabric} castShadow><capsuleGeometry args={[0.27, 0.62, 8, 20]} /></mesh>
    <group position={[0, -0.86, 0]} rotation={[el, 0, 0]}>
      <mesh position={[0, -0.36, 0]} material={fabric} castShadow><capsuleGeometry args={[0.24, 0.52, 8, 20]} /></mesh>
      <group position={[0, -0.78, 0]}>
        <mesh material={skin} scale={[1, 1.08, 0.82]} castShadow><sphereGeometry args={[0.23, 28, 28]} /></mesh>
        {/* thumb */}
        <mesh material={skin} position={[side * -0.17, 0.05, 0.08]} rotation={[0, 0, side * 0.7]}><capsuleGeometry args={[0.07, 0.14, 6, 12]} /></mesh>
        {/* index finger, extends when pointing */}
        {finger > 0.05 && <mesh material={skin} position={[0, -0.22 - 0.1 * finger, 0.02]} scale={[1, finger, 1]}><capsuleGeometry args={[0.06, 0.26, 6, 12]} /></mesh>}
        {/* open palm: four fingers */}
        {palm > 0.05 && [-0.12, -0.04, 0.04, 0.12].map((x, i) => (
          <mesh key={i} material={skin} position={[x, -0.24, 0]} scale={[1, palm, 1]}><capsuleGeometry args={[0.048, 0.2 - Math.abs(x) * 0.3, 6, 10]} /></mesh>
        ))}
        {children}
      </group>
    </group>
  </group>
);

export const Mascot: React.FC<{ t: number; words: Word[]; track: PoseKey[]; theme: DepthTheme; handProp?: React.ReactNode; leftHandProp?: React.ReactNode }> = ({ t, words, track, theme, handProp, leftHandProp }) => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.75;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.05;
  }, [gl, scene]);
  const skin = useSkin();
  const fabric = useMemo(() => new THREE.MeshPhysicalMaterial({ color: theme.outfit, roughness: 0.82, sheen: 1, sheenRoughness: 0.45, sheenColor: new THREE.Color(theme.outfitSheen) }), [theme]);
  const hair = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#17110D", roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.6 }), []);
  const trim = useMemo(() => new THREE.MeshStandardMaterial({ color: theme.trim, emissive: theme.trim, emissiveIntensity: 0.55, roughness: 0.3 }), [theme]);
  const white = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#FAFAF7", roughness: 0.15, clearcoat: 1 }), []);
  const iris = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#3A2414", roughness: 0.1, clearcoat: 1 }), []);
  const black = useMemo(() => new THREE.MeshStandardMaterial({ color: "#050505", roughness: 0.2 }), []);
  const mouthMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4B1814", roughness: 0.6 }), []);
  const lip = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8A3E32", roughness: 0.5 }), []);
  const chest = useMemo(() => chestTexture(theme.chest, theme.trim), [theme]);

  const r = rigAt(t, track);
  const breathe = Math.sin(t * 2.2) * 0.025;
  const sway = Math.sin(t * 0.9) * 0.04;
  const blinkPhase = (t % 3.3) / 3.3;
  const blink = blinkPhase > 0.955 ? 0.12 : 1;
  const open = mouthAt(t, words);
  const browUp = r.finger > 0.5 ? 0.06 : 0;
  const nod = Math.sin(t * 5.5) * 0.03 * (open > 0.1 ? 1 : 0);
  const eyeX = r.look * 0.05;

  return (
    <>
      <directionalLight position={[-4, 6, 8]} intensity={2.4} castShadow />
      <directionalLight position={[5, 2, 4]} intensity={0.6} color="#BFD4FF" />
      <pointLight position={[0, 2.2, -3]} intensity={38} distance={9} color={theme.accent} />
      <pointLight position={[-3.2, 0.5, -1.5]} intensity={22} distance={7} color={theme.accent2} />
      <group position={[0, -0.42 + breathe, 0]} rotation={[0, sway, 0]}>
        {/* torso + hood */}
        <mesh position={[0, -1.85, 0]} scale={[1.18, 1, 0.74]} material={fabric} castShadow><capsuleGeometry args={[0.98, 1.7, 12, 32]} /></mesh>
        <mesh position={[0, -0.3, -0.36]} rotation={[1.25, 0, 0]} material={fabric}><torusGeometry args={[0.55, 0.24, 18, 40]} /></mesh>
        {[-0.2, 0.2].map((x) => (
          <group key={x}>
            <mesh position={[x, -0.95, 0.74]} material={trim}><cylinderGeometry args={[0.025, 0.025, 0.7, 10]} /></mesh>
            <mesh position={[x, -1.33, 0.74]} material={trim}><capsuleGeometry args={[0.04, 0.08, 6, 10]} /></mesh>
          </group>
        ))}
        <mesh position={[0, -1.65, 0.73]}><planeGeometry args={[0.75, 0.75]} /><meshBasicMaterial map={chest} transparent toneMapped={false} /></mesh>
        {/* neck */}
        <mesh position={[0, -0.18, 0]} material={skin}><cylinderGeometry args={[0.24, 0.27, 0.5, 24]} /></mesh>
        {/* arms */}
        <Arm side={-1} sz={r.lsz} sx={r.lsx} el={r.lel} finger={r.finger} palm={r.palm} fabric={fabric} skin={skin}>{handProp}</Arm>
        <Arm side={1} sz={r.rsz} sx={r.rsx} el={r.rel} finger={0} palm={r.palm > 0 && r.rsz > 1 ? 1 : 0} fabric={fabric} skin={skin}>{leftHandProp}</Arm>
        {/* head */}
        <group position={[0, 0.62, 0]} rotation={[nod - r.tilt * 0.3, r.look * 0.35, r.tilt * 0.12]}>
          <mesh scale={[0.98, 1.06, 0.94]} material={skin} castShadow><sphereGeometry args={[0.74, 48, 48]} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.71, -0.02, -0.02]} scale={[0.55, 1, 0.7]} material={skin}><sphereGeometry args={[0.17, 20, 20]} /></mesh>)}
          {/* hair: cap + swept fringe */}
          <mesh position={[0, 0.27, -0.08]} scale={[1.03, 0.78, 1.0]} material={hair}><sphereGeometry args={[0.76, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.5]} /></mesh>
          <mesh position={[-0.12, 0.5, 0.36]} rotation={[0.9, 0.2, 0.35]} scale={[1.9, 0.55, 0.9]} material={hair}><sphereGeometry args={[0.26, 32, 32]} /></mesh>
          <mesh position={[0.28, 0.47, 0.33]} rotation={[0.9, -0.2, -0.5]} scale={[1.3, 0.5, 0.8]} material={hair}><sphereGeometry args={[0.24, 32, 32]} /></mesh>
          <mesh position={[0, 0.66, 0.12]} rotation={[0.3, 0, 0]} scale={[1.6, 0.6, 1.2]} material={hair}><sphereGeometry args={[0.3, 32, 32]} /></mesh>
          {/* eyes */}
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.26, 0.03, 0.6]} scale={[1, blink, 1]}>
              <mesh scale={[1, 1.12, 0.55]} material={white}><sphereGeometry args={[0.165, 28, 28]} /></mesh>
              <mesh position={[eyeX, -0.01, 0.07]} scale={[1, 1, 0.5]} material={iris}><sphereGeometry args={[0.1, 24, 24]} /></mesh>
              <mesh position={[eyeX, -0.01, 0.115]} scale={[1, 1, 0.4]} material={black}><sphereGeometry args={[0.048, 16, 16]} /></mesh>
              <mesh position={[eyeX + 0.035, 0.035, 0.135]}><sphereGeometry args={[0.022, 10, 10]} /><meshBasicMaterial color="#ffffff" /></mesh>
            </group>
          ))}
          {/* brows */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.27, 0.27 + browUp * (s > 0 ? 1.4 : 0.6), 0.64]} rotation={[0, 0, Math.PI / 2 + s * 0.12]} material={hair}><capsuleGeometry args={[0.035, 0.2, 6, 12]} /></mesh>
          ))}
          {/* nose */}
          <mesh position={[0, -0.12, 0.72]} scale={[1, 0.85, 0.8]} material={skin}><sphereGeometry args={[0.085, 20, 20]} /></mesh>
          {/* mouth */}
          {open > 0.06 ? (
            <group position={[0, -0.34, 0.66]}>
              <mesh scale={[1.05 - open * 0.2, 0.18 + open * 0.75, 0.45]} material={mouthMat}><sphereGeometry args={[0.13, 24, 24]} /></mesh>
              <mesh position={[0, 0.02 + open * 0.06, 0.03]} scale={[0.8, 0.18, 0.4]} material={white}><sphereGeometry args={[0.11, 16, 16]} /></mesh>
            </group>
          ) : (
            <mesh position={[0, -0.3, 0.665]} rotation={[0.25, 0, Math.PI]} material={lip}><torusGeometry args={[0.12, 0.024, 10, 24, Math.PI]} /></mesh>
          )}
        </group>
      </group>
    </>
  );
};

/** A gold coin that can live in a hand or orbit the body. */
export const Coin3D: React.FC<{ scale?: number; spin?: number; position?: [number, number, number] }> = ({ scale = 1, spin = 0, position = [0, 0, 0] }) => {
  const gold = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#E8B84A", metalness: 1, roughness: 0.22, clearcoat: 0.6 }), []);
  return (
    <group position={position} rotation={[Math.PI / 2, spin, 0]} scale={scale}>
      <mesh material={gold} castShadow><cylinderGeometry args={[0.32, 0.32, 0.07, 48]} /></mesh>
      <mesh material={gold} position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.27, 0.025, 10, 40]} /></mesh>
    </group>
  );
};
