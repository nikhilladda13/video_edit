// 3D set for od-wobble-seam: low-poly stadium, pitch, stumps, mannequin bowler (teal) and batsman (white),
// and a big red ball with a seam. Everything is a pure function of the shot props (no state).
import React, { useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

export type Shot =
  | { kind: "wide"; t: number }                       // establishing orbit of the stadium
  | { kind: "ball"; t: number; wobble: number; tilt: number; spin: number } // close-up ball
  | { kind: "delivery"; t: number; path: "in" | "out" | "straight" | "fan"; wobble: number } // side view, ball travels
  | { kind: "batsman"; t: number; puzzled: number };  // close on batsman

const TEAL = "#16B8A6", WHITE = "#EDEDED", SKIN = "#C9C9C9";
const RED = "#B3121C", SEAM = "#F4E6C8";

/* ---------------- primitives ---------------- */
const Limb: React.FC<{ a: THREE.Vector3; b: THREE.Vector3; r: number; color: string }> = ({ a, b, r, color }) => {
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const len = a.distanceTo(b);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return (
    <mesh position={mid} quaternion={q} castShadow>
      <capsuleGeometry args={[r, Math.max(0.01, len - r * 2), 4, 10]} />
      <meshStandardMaterial color={color} roughness={0.55} flatShading />
    </mesh>
  );
};

/** Mannequin: pose = joint positions relative to feet origin. */
const Mannequin: React.FC<{ pos: [number, number, number]; rotY: number; color: string; pose: Record<string, [number, number, number]>; helmet?: boolean; bat?: boolean }> = ({ pos, rotY, color, pose, helmet, bat }) => {
  const v = (k: string) => new THREE.Vector3(...pose[k]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Limb a={v("hip")} b={v("neck")} r={0.28} color={color} />
      <mesh position={v("head")} castShadow>
        <sphereGeometry args={[0.26, 14, 10]} />
        <meshStandardMaterial color={helmet ? "#1C2A6B" : SKIN} roughness={0.5} flatShading />
      </mesh>
      {helmet ? (
        <mesh position={v("head").add(new THREE.Vector3(0, -0.05, 0.22))}>
          <boxGeometry args={[0.34, 0.2, 0.08]} />
          <meshStandardMaterial color="#888" metalness={0.6} roughness={0.3} />
        </mesh>
      ) : null}
      <Limb a={v("neck")} b={v("lElbow")} r={0.09} color={color} />
      <Limb a={v("lElbow")} b={v("lHand")} r={0.08} color={color} />
      <Limb a={v("neck")} b={v("rElbow")} r={0.09} color={color} />
      <Limb a={v("rElbow")} b={v("rHand")} r={0.08} color={color} />
      <Limb a={v("hip")} b={v("lKnee")} r={0.12} color={color} />
      <Limb a={v("lKnee")} b={v("lFoot")} r={0.1} color={color} />
      <Limb a={v("hip")} b={v("rKnee")} r={0.12} color={color} />
      <Limb a={v("rKnee")} b={v("rFoot")} r={0.1} color={color} />
      {bat ? (
        <group position={v("rHand")} rotation={[0.3, 0, 0.5]}>
          <mesh position={[0, -0.55, 0]} castShadow>
            <boxGeometry args={[0.16, 1.0, 0.06]} />
            <meshStandardMaterial color="#D9B77A" roughness={0.7} />
          </mesh>
        </group>
      ) : null}
    </group>
  );
};

const mix = (a: [number, number, number], b: [number, number, number], k: number): [number, number, number] => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const mixPose = (A: Record<string, [number, number, number]>, B: Record<string, [number, number, number]>, k: number) => {
  const o: Record<string, [number, number, number]> = {};
  for (const key of Object.keys(A)) o[key] = mix(A[key], B[key], k);
  return o;
};

const STAND = { hip: [0, 1.0, 0], neck: [0, 1.75, 0], head: [0, 2.1, 0], lElbow: [-0.35, 1.4, 0], lHand: [-0.4, 1.05, 0.05], rElbow: [0.35, 1.4, 0], rHand: [0.4, 1.05, 0.05], lKnee: [-0.15, 0.5, 0.05], lFoot: [-0.18, 0.05, 0], rKnee: [0.15, 0.5, 0.05], rFoot: [0.18, 0.05, 0] } as Record<string, [number, number, number]>;
const LOAD = { hip: [0, 1.0, 0], neck: [0, 1.72, -0.15], head: [0, 2.05, -0.2], lElbow: [-0.2, 2.1, 0.3], lHand: [-0.1, 2.6, 0.5], rElbow: [0.3, 1.6, -0.5], rHand: [0.3, 1.2, -0.9], lKnee: [-0.15, 0.7, 0.5], lFoot: [-0.18, 0.25, 0.7], rKnee: [0.15, 0.5, -0.2], rFoot: [0.18, 0.05, -0.4] } as Record<string, [number, number, number]>;
const RELEASE = { hip: [0, 0.95, 0.2], neck: [0, 1.6, 0.55], head: [0, 1.9, 0.75], lElbow: [-0.3, 1.2, 0.2], lHand: [-0.35, 0.9, -0.1], rElbow: [0.25, 2.3, 0.6], rHand: [0.2, 2.75, 0.9], lKnee: [-0.15, 0.55, 0.6], lFoot: [-0.18, 0.05, 0.8], rKnee: [0.15, 0.6, -0.3], rFoot: [0.18, 0.25, -0.6] } as Record<string, [number, number, number]>;
const GUARD = { hip: [0, 0.95, 0], neck: [0.05, 1.65, 0.1], head: [0.05, 1.98, 0.18], lElbow: [-0.15, 1.3, 0.35], lHand: [0.05, 1.05, 0.4], rElbow: [0.25, 1.3, 0.3], rHand: [0.1, 1.05, 0.42], lKnee: [-0.2, 0.5, 0.15], lFoot: [-0.25, 0.05, 0], rKnee: [0.2, 0.5, 0.15], rFoot: [0.25, 0.05, 0] } as Record<string, [number, number, number]>;
const SHRUG = { hip: [0, 0.98, 0], neck: [0, 1.72, 0], head: [0.08, 2.06, 0.02], lElbow: [-0.45, 1.5, 0.1], lHand: [-0.6, 1.75, 0.2], rElbow: [0.45, 1.5, 0.1], rHand: [0.6, 1.75, 0.2], lKnee: [-0.18, 0.5, 0.05], lFoot: [-0.22, 0.05, 0], rKnee: [0.18, 0.5, 0.05], rFoot: [0.22, 0.05, 0] } as Record<string, [number, number, number]>;

/** Cricket ball with a raised seam ring; tilt + wobble rotate the seam. */
export const Ball: React.FC<{ pos: [number, number, number]; r: number; tilt: number; wobble: number; spin: number; t: number }> = ({ pos, r, tilt, wobble, spin, t }) => {
  const wob = wobble * Math.sin(t * 14) * 0.6 + wobble * Math.sin(t * 23) * 0.3;
  return (
    <group position={pos} rotation={[0, 0.5, tilt + wob]}>
      <group rotation={[spin * t * 18, 0, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[r, 40, 28]} />
        <meshStandardMaterial color={RED} roughness={0.35} metalness={0.05} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[r * 1.002, r * 0.045, 8, 64]} />
        <meshStandardMaterial color={SEAM} roughness={0.6} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} rotation={[0, Math.PI / 2, 0]} position={[s * r * 0.07, 0, 0]}>
          <torusGeometry args={[r * 0.996, r * 0.02, 6, 64]} />
          <meshStandardMaterial color="#E8D3A8" roughness={0.6} />
        </mesh>
      ))}
      </group>
    </group>
  );
};

const Stumps: React.FC<{ z: number }> = ({ z }) => (
  <group position={[0, 0, z]}>
    {[-0.12, 0, 0.12].map((x) => (
      <mesh key={x} position={[x, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.72, 8]} />
        <meshStandardMaterial color="#F2E3C2" />
      </mesh>
    ))}
  </group>
);

const Stadium: React.FC = () => {
  const stands = useMemo(() => {
    const arr: { a: number; tier: number; c: string }[] = [];
    for (let tier = 0; tier < 3; tier++) for (let i = 0; i < 48; i++) arr.push({ a: (i / 48) * Math.PI * 2, tier, c: ["#2B3A8C", "#3B4CB0", "#1E2A66", "#C33", "#E9B300"][(i * 7 + tier * 3) % 5] });
    return arr;
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[70, 64]} />
        <meshStandardMaterial color="#3E8E3A" roughness={0.95} />
      </mesh>
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
          <ringGeometry args={[i * 5, i * 5 + 2.5, 64]} />
          <meshStandardMaterial color="#47A142" roughness={0.95} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[3.2, 22]} />
        <meshStandardMaterial color="#CDB37E" roughness={1} />
      </mesh>
      {[-8.8, 8.8].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, z]}>
          <planeGeometry args={[3, 0.06]} />
          <meshBasicMaterial color="#fff" />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[63.5, 64, 96]} />
        <meshBasicMaterial color="#fff" />
      </mesh>
      {stands.map((s, i) => (
        <mesh key={i} position={[Math.sin(s.a) * (74 + s.tier * 6), 3 + s.tier * 5, Math.cos(s.a) * (74 + s.tier * 6)]} rotation={[0, s.a, 0]}>
          <boxGeometry args={[9.6, 4.6, 5]} />
          <meshStandardMaterial color={s.c} roughness={0.9} flatShading />
        </mesh>
      ))}
      {[0, 1, 2, 3].map((i) => {
        const a = Math.PI / 4 + (i * Math.PI) / 2;
        return (
          <group key={i} position={[Math.sin(a) * 95, 0, Math.cos(a) * 95]}>
            <mesh position={[0, 20, 0]}><cylinderGeometry args={[0.6, 0.9, 40, 8]} /><meshStandardMaterial color="#888" /></mesh>
            <mesh position={[0, 41, 0]}><boxGeometry args={[8, 4, 1]} /><meshBasicMaterial color="#FFF6D8" /></mesh>
          </group>
        );
      })}
    </group>
  );
};

const Env: React.FC = () => {
  const { scene } = useThree();
  useLayoutEffect(() => {
    scene.background = new THREE.Color("#0B1B3A");
    scene.fog = new THREE.Fog("#0B1B3A", 90, 180);
  }, [scene]);
  return null;
};

const Cam: React.FC<{ p: [number, number, number]; look: [number, number, number]; fov?: number }> = ({ p, look, fov = 40 }) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(...p);
    c.fov = fov;
    c.near = 0.05;
    c.far = 400;
    c.lookAt(...look);
    c.updateProjectionMatrix();
  });
  return null;
};

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

/** Ball path from release (z=-8.5) to bounce (z=+5) to stumps (z=+8.8), sideways drift after bounce. */
const ballAt = (k: number, side: number, wobble: number, t: number): [number, number, number] => {
  const zR = -8.2, zB = 4.5, zE = 9.2;
  if (k < 0.65) {
    const u = k / 0.65;
    return [0.15 + wobble * 0.04 * Math.sin(t * 30), 2.5 - 2.47 * u * u * 0.6 - 2.47 * u * 0.4, zR + (zB - zR) * u];
  }
  const u = (k - 0.65) / 0.35;
  return [0.15 + side * 0.55 * u * u, 0.03 + 0.85 * Math.sin(u * Math.PI * 0.55), zB + (zE - zB) * u];
};

export const WobbleSet: React.FC<{ shot: Shot }> = ({ shot }) => {
  const t = shot.t;
  let cam: { p: [number, number, number]; look: [number, number, number]; fov?: number };
  let bowlerPose = STAND, batPose = GUARD, bowlerZ = -9.5;
  let ball: React.ReactNode = null;
  if (shot.kind === "wide") {
    const a = -0.6 + t * 0.12;
    cam = { p: [Math.sin(a) * 34, 15 - t * 0.8, Math.cos(a) * 34], look: [0, 0, 0], fov: 42 };
    bowlerPose = mixPose(STAND, LOAD, ease((t % 3) / 1.5));
  } else if (shot.kind === "ball") {
    cam = { p: [0, 0, 7.5], look: [0, 0, 0], fov: 30 };
    ball = <Ball pos={[0, 0, 0]} r={1} tilt={shot.tilt} wobble={shot.wobble} spin={shot.spin} t={t} />;
    return (
      <>
        <Env />
        <Cam {...cam} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <pointLight position={[-4, -2, 3]} intensity={18} color="#5EC8FF" />
        {ball}
      </>
    );
  } else if (shot.kind === "delivery") {
    const run = ease(t / 0.9);
    bowlerZ = -14 + 5 * run;
    const k = Math.max(0, (t - 0.9) / 1.3);
    bowlerPose = t < 0.6 ? mixPose(STAND, LOAD, ease(t / 0.6)) : mixPose(LOAD, RELEASE, ease((t - 0.6) / 0.3));
    cam = { p: [-2.2, 6.2, -25], look: [0, 0.4, 5], fov: 34 };
    const paths = shot.path === "fan" ? [-1, 0, 1] : [shot.path === "in" ? -1 : shot.path === "out" ? 1 : 0];
    if (t > 0.9) {
      ball = (
        <>
          {paths.map((side, i) => {
            const kk = Math.min(1, k);
            const pts: THREE.Vector3[] = [];
            for (let j = 0; j <= 40; j++) pts.push(new THREE.Vector3(...ballAt((j / 40) * kk, side, 0, 0)));
            const col = side < 0 ? "#FFB020" : side > 0 ? "#4FD1FF" : "#FFFFFF";
            return (
              <group key={i}>
                <mesh>
                  <tubeGeometry args={[new THREE.CatmullRomCurve3(pts.length > 1 ? pts : [pts[0], pts[0].clone().add(new THREE.Vector3(0, 0, 0.01))]), 40, 0.09, 6, false]} />
                  <meshBasicMaterial color={col} transparent opacity={0.85} />
                </mesh>
                {kk < 1 || i === 0 ? <Ball pos={ballAt(kk, side, shot.wobble, t)} r={0.12} tilt={0.3} wobble={shot.wobble} spin={1} t={t} /> : null}
              </group>
            );
          })}
        </>
      );
    }
  } else {
    batPose = mixPose(GUARD, SHRUG, ease(shot.puzzled));
    cam = { p: [2.4, 2.0, 13.8], look: [0, 1.4, 9.2], fov: 38 };
  }
  return (
    <>
      <Env />
      <Cam {...cam!} />
      <hemisphereLight args={["#DDE8FF", "#2C4A22", 0.9]} />
      <directionalLight position={[20, 40, 10]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20} />
      <Stadium />
      <Stumps z={-8.8} />
      <Stumps z={8.8} />
      <Mannequin pos={[0.9, 0, bowlerZ]} rotY={0} color={TEAL} pose={bowlerPose} />
      <Mannequin pos={[-0.35, 0, 9.4]} rotY={Math.PI} color={WHITE} pose={batPose} helmet bat />
      {ball}
    </>
  );
};
