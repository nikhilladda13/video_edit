// Demo: editorial kinetic typography (after the user's reference): serif + grotesk mix, giant blurred word behind,
// one premium 3D object per beat with text behind and in front, paper/black alternation, editorial HUD marks. 10 s, no voice.
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { FONTS, MONO } from "../../fonts";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { MusicBed, Sfx } from "../../motion";

const SERIF_N = loadPlayfair("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const GROT = FONTS.Inter;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const LIME = "#C6FF3D";
export const EDITORIAL_FRAMES = 300;

type W = [string, number];
const Words: React.FC<{ t: number; words: W[]; style: React.CSSProperties; gap?: string }> = ({ t, words, style, gap = "0.25em" }) => (
  <>
    {words.map(([w, at], i) => {
      const k = e(t, at, 0.35);
      return <span key={i} style={{ ...style, display: "inline-block", marginRight: i < words.length - 1 ? gap : 0, opacity: k, filter: `blur(${(1 - k) * 18}px)`, transform: `translateY(${(1 - k) * 24}px) scale(${0.92 + 0.08 * k})` }}>{w}</span>;
    })}
  </>
);

/** Editorial furniture: frame lines, tiny labels, barcode, dots. */
const Hud: React.FC<{ dark: boolean; idx: string; t: number }> = ({ dark, idx, t }) => {
  const c = dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)";
  return (
    <>
      <div style={{ position: "absolute", inset: "150px 70px 330px 70px", border: `1px solid ${c}`, opacity: 0.35 }} />
      <div style={{ position: "absolute", left: 90, top: 170, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: c, letterSpacing: 3 }}>PAISA PLOT — {idx}</div>
      <div style={{ position: "absolute", right: 150, top: 170, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: c, letterSpacing: 3 }}>MONEY / FACTS / 2027</div>
      <div style={{ position: "absolute", left: 90, top: 1520, display: "flex", gap: 3 }}>{Array.from({ length: 34 }, (_, i) => <div key={i} style={{ width: i % 3 ? 2 : 4, height: 40, background: c }} />)}</div>
      <div style={{ position: "absolute", right: 150, top: 1530, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: c }}>{(t * 30).toFixed(0).padStart(4, "0")} / 0300</div>
      <div style={{ position: "absolute", left: 90, top: 215, display: "flex", gap: 10 }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: c, opacity: 0.8 }} />)}</div>
    </>
  );
};

const Env: React.FC = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
  }, [gl, scene]);
  return <><directionalLight position={[3, 5, 6]} intensity={2.2} /><directionalLight position={[-4, -1, 3]} intensity={0.6} color="#AFC8FF" /></>;
};

function faceTexture(txt: string, sub: string) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(220, 200, 40, 256, 256, 256); grd.addColorStop(0, "#FFE7A0"); grd.addColorStop(0.6, "#E2AE3E"); grd.addColorStop(1, "#9C6B12");
  g.fillStyle = grd; g.beginPath(); g.arc(256, 256, 256, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(90,55,5,0.7)"; g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 220, 0, Math.PI * 2); g.stroke();
  g.fillStyle = "rgba(95,60,8,0.9)"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "bold 230px Arial"; g.fillText(txt, 256, 240);
  g.font = "bold 44px Arial"; g.fillText(sub, 256, 395);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const Coin: React.FC<{ y?: number; rotY: number; rotX?: number; scale?: number }> = ({ y = 0, rotY, rotX = 0, scale = 1 }) => {
  const face = useMemo(() => faceTexture("₹1", "BHARAT"), []);
  const mats = useMemo(() => {
    const edge = new THREE.MeshPhysicalMaterial({ color: "#D9A63A", metalness: 1, roughness: 0.28 });
    const f = new THREE.MeshPhysicalMaterial({ map: face, metalness: 0.9, roughness: 0.3, clearcoat: 0.5 });
    return [edge, f, f];
  }, [face]);
  return (
    <group position={[0, y, 0]} rotation={[Math.PI / 2 + rotX, 0, rotY]} scale={scale}>
      <mesh material={mats}><cylinderGeometry args={[1, 1, 0.16, 96]} /></mesh>
    </group>
  );
};

// ---------- scenes ----------
const Scene1: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "radial-gradient(70% 55% at 50% 45%, #2A2A2A 0%, #0B0B0B 70%)" }}>
    <div style={{ position: "absolute", left: -60, top: 520, fontFamily: SERIF_N, fontWeight: 700, fontSize: 620, color: "#fff", opacity: 0.07, filter: "blur(10px)", whiteSpace: "nowrap", transform: `translateX(${-t * 40}px)` }}>smart</div>
    <Hud dark idx="001" t={t} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center" }}>
      <Words t={t} words={[["doston", 0.2], ["ke", 0.52], ["beech", 0.66]]} style={{ fontFamily: SERIF_N, fontWeight: 500, fontSize: 58, color: "#fff", letterSpacing: -1 }} />
    </div>
    <ThreeCanvas width={1080} height={1920} camera={{ fov: 30, position: [0, 0, 12] }} gl={{ alpha: true }} style={{ position: "absolute", inset: 0 }}>
      <Env />
      <Coin y={-0.2} rotY={t * 2.2} rotX={Math.sin(t * 1.4) * 0.25} scale={1.05 * e(t, 0.05, 0.6)} />
    </ThreeCanvas>
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", lineHeight: 0.9 }}>
      <Words t={t} words={[["sabse", 1.15], ["smart", 1.55]]} style={{ fontFamily: SERIF_N, fontWeight: 700, fontSize: 190, color: "#fff", letterSpacing: -6 }} gap="0.18em" />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1330, textAlign: "center" }}>
      <Words t={t} words={[["dikhna", 2.1], ["hai?", 2.45]]} style={{ fontFamily: GROT, fontWeight: 800, fontSize: 64, color: LIME, letterSpacing: -2 }} />
    </div>
  </AbsoluteFill>
);

const Scene2: React.FC<{ t: number }> = ({ t }) => {
  const s = t - 3.0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 40%, #F4F4F2 0%, #CFCFCB 100%)" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.18, backgroundImage: "repeating-radial-gradient(circle at 30% 40%, rgba(0,0,0,0.25) 0 1px, transparent 1px 3px)" }} />
      <Hud dark={false} idx="002" t={t} />
      {/* giant 5 behind the stack */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 900, lineHeight: 1, color: "#111", letterSpacing: -40, opacity: e(t, 3.5, 0.4), filter: `blur(${(1 - e(t, 3.5, 0.4)) * 20}px)`, transform: `scale(${1.15 - 0.15 * e(t, 3.5, 0.6)})` }}>5</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center" }}>
        <Words t={t} words={[["toh", 3.15], ["ye", 3.35]]} style={{ fontFamily: SERIF_N, fontWeight: 500, fontSize: 70, color: "#111", letterSpacing: -1 }} />
      </div>
      <ThreeCanvas width={1080} height={1920} camera={{ fov: 30, position: [0, 0.4, 12] }} gl={{ alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <Env />
        <group rotation={[0.55, s * 0.6, 0]} position={[0, 0.35, 0]} scale={0.8}>
          {[0, 1, 2, 3, 4].map((i) => {
            const drop = 1 - e(t, 3.95 + i * 0.12, 0.3);
            return <Coin key={i} y={i * 0.19 + drop * 4} rotY={i * 0.7} rotX={-Math.PI / 2 + 0.0001} scale={1.05} />;
          })}
        </group>
      </ThreeCanvas>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1200, textAlign: "center", lineHeight: 0.95 }}>
        <Words t={t} words={[["paise", 3.98], ["ki", 4.35]]} style={{ fontFamily: SERIF_N, fontWeight: 500, fontSize: 90, color: "#111", letterSpacing: -2 }} />
        <br />
        <Words t={t} words={[["BAATEIN", 4.48]]} style={{ fontFamily: GROT, fontWeight: 900, fontSize: 170, color: "#111", letterSpacing: -9 }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1470, textAlign: "center" }}>
        <span style={{ display: "inline-block", fontFamily: GROT, fontWeight: 800, fontSize: 46, color: "#fff", background: "#111", padding: "6px 22px", transformOrigin: "0 50%", transform: `scaleX(${e(t, 5.0, 0.3)})` }}>yaad kar lo.</span>
      </div>
    </AbsoluteFill>
  );
};

const Scene3: React.FC<{ t: number }> = ({ t }) => {
  const zoom = 1 + 0.05 * e(t, 6.0, 3);
  return (
    <AbsoluteFill style={{ background: "#050505", transform: `scale(${zoom})` }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(55% 40% at 50% 50%, rgba(198,255,61,0.18), transparent 70%)", opacity: e(t, 7.6, 0.5) }} />
      <Hud dark idx="005" t={t} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: GROT, fontWeight: 900, fontSize: 420, lineHeight: 1, letterSpacing: -20, color: "transparent", WebkitTextStroke: "3px rgba(255,255,255,0.8)", opacity: e(t, 6.1, 0.4) * (1 - e(t, 7.5, 0.3)), filter: `blur(${(1 - e(t, 6.1, 0.4)) * 20}px)` }}>NO.5</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", opacity: 1 - e(t, 7.45, 0.15) }}>
        <Words t={t} words={[["sun", 7.0], ["ke", 7.2], ["sab", 7.32]]} style={{ fontFamily: SERIF_N, fontWeight: 500, fontSize: 80, color: "#fff" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", lineHeight: 1 }}>
        <Words t={t} words={[["“chup", 7.65]]} style={{ fontFamily: SERIF_N, fontWeight: 700, fontSize: 220, color: LIME, letterSpacing: -6, textShadow: `0 0 50px ${LIME}66` }} />
        <br />
        <Words t={t} words={[["ho", 8.1], ["jayenge.”", 8.25]]} style={{ fontFamily: SERIF_N, fontWeight: 500, fontStyle: "italic", fontSize: 84, color: "#fff" }} />
      </div>
    </AbsoluteFill>
  );
};

export const EditorialDemo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  // whip-blur at the cuts
  const cut = (a: number) => Math.max(0, 1 - Math.abs(t - a) / 0.12);
  const blur = Math.max(cut(3.0), cut(6.0)) * 24;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: `blur(${blur}px)`, transform: `scale(${1 + 0.04 * (t % 3) / 3})` }}>
        {t < 3.0 ? <Scene1 t={t} /> : t < 6.0 ? <Scene2 t={t} /> : <Scene3 t={t} />}
      </AbsoluteFill>
      <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(75% 60% at 50% 50%, transparent 60%, rgba(0,0,0,0.55) 100%)" }} />
      <MusicBed src="music/pulse.wav" volume={0.1} total={EDITORIAL_FRAMES} />
      {[[0.1, "riser"], [1.55, "impact"], [3.0, "whoosh"], [3.5, "boom"], [3.95, "click"], [4.07, "click"], [4.19, "click"], [4.31, "click"], [4.43, "ding"], [6.0, "whoosh"], [6.1, "impact"], [7.65, "boom"]].map(([a, n], i) => (
        <Sfx key={i} at={Math.round((a as number) * 30)} name={n as "boom"} volume={0.3} />
      ))}
    </AbsoluteFill>
  );
};
