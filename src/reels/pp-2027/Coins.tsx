// pp-2027 3D set: "data physicalization" grammar (Lemo-Opuscar style guide, adapted for Remotion).
// Real coins on a walnut base, studio light. Priya's terracotta gullak in the centre, 12 month stacks around it.
// Ring unit: 1 coin = ₹50 (said on screen). Hero stacks at the front: 1 coin = ₹1.
// Everything is a pure function of time t (seconds).
import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// ---------- data (2027 is not a leap year) ----------
export const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MONTH_SUM: number[] = (() => {
  let d = 0;
  return DAYS.map((n) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += ++d;
    return s;
  });
})(); // JAN 496 ... DEC 10,850; total 66,795
const UNIT = 50;
const COUNT = MONTH_SUM.map((s) => Math.round(s / UNIT));
const TOTAL_COINS = COUNT.reduce((a, b) => a + b, 0);
const EVEN = Math.floor(TOTAL_COINS / 12);

// ---------- geometry constants ----------
const R_RING = 10;
const COIN_R = 1.15;
const COIN_H = 0.22;
const HERO_R = 0.9;
const HERO_H = 0.12;
const BASE_TOP = 0;
// Jan front-right, going round the front to the left, Sep–Dec at the back (tall stacks behind short ones).
const ANG = (m: number) => THREE.MathUtils.degToRad(75 - m * 30);
export const monthPos = (m: number) => new THREE.Vector3(Math.sin(ANG(m)) * R_RING, 0, Math.cos(ANG(m)) * R_RING);

// ---------- timeline (seconds, from voice.words.json) ----------
export const T = {
  heroCoin: 0.75,
  hookBuild: [1.9, 4.9],
  ghost: 5.75,
  ringHide: [7.6, 8.3],
  gullak: 10.39,
  din: [13.66, 15.14, 16.25],
  tower: [16.75, 19.2],
  heroHide: [19.6, 20.3],
  ringBuild: [19.85, 22.05],
  topple: 34.04,
  migrate: [37.4, 42.2],
  bigCoin: [42.5, 43.45],
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 5);
const easeIO = (x: number) => {
  const k = clamp01(x);
  return k < 0.5 ? 16 * k ** 5 : 1 - Math.pow(-2 * k + 2, 5) / 2;
};
// deterministic hash
const rnd = (i: number, s = 1) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Drop-in of a piece landing at `land`: 0 before, 1 when landed. */
const landK = (t: number, land: number, dur = 0.28) => clamp01((t - (land - dur)) / dur);

// ---------- ring coin plan ----------
type Coin = { m: number; j: number; ruler: boolean; tm: number; jm: number; moveAt: number; scatter: THREE.Vector3 | null; hookLand: number; buildLand: number };
const PLAN: Coin[] = (() => {
  const coins: Coin[] = [];
  MONTHS.forEach((_, m) => {
    for (let j = 0; j < COUNT[m]; j++) {
      // hook build: every stack assembles bottom-to-top inside the window, tall stacks finish last
      const hb = T.hookBuild[0] + (T.hookBuild[1] - T.hookBuild[0]) * (j / 217) * 0.98;
      const rb = T.ringBuild[0] + (T.ringBuild[1] - T.ringBuild[0]) * (m / 12 + (j / Math.max(1, COUNT[m])) / 12);
      coins.push({ m, j, ruler: j % 10 === 9, tm: m, jm: j, moveAt: 0, scatter: null, hookLand: hb, buildLand: rb });
    }
  });
  // December breaks: its top half flies off at the topple.
  const dec = coins.filter((c) => c.m === 11);
  const keep = Math.round(dec.length * 0.45);
  dec.forEach((c, i) => {
    if (c.j >= keep) {
      const a = rnd(i, 3) * Math.PI * 2;
      const r = 3 + rnd(i, 4) * 9;
      const p = monthPos(11);
      c.scatter = new THREE.Vector3(p.x * 0.6 + Math.cos(a) * r, 0, p.z * 0.6 + Math.sin(a) * r);
    }
  });
  // Jugaad: every month ends with EVEN coins (+1 for the first remainder months). Surplus coins move to short months.
  const target = MONTHS.map((_, m) => EVEN + (m < TOTAL_COINS - EVEN * 12 ? 1 : 0));
  const fill = MONTHS.map(() => 0);
  const movers: Coin[] = [];
  MONTHS.forEach((_, m) => {
    coins
      .filter((c) => c.m === m)
      .forEach((c) => {
        if (!c.scatter && fill[m] < target[m]) {
          c.tm = m;
          c.jm = fill[m]++;
        } else movers.push(c);
      });
  });
  let k = 0;
  movers.forEach((c) => {
    while (fill[k] >= target[k]) k++;
    c.tm = k;
    c.jm = fill[k]++;
  });
  movers.forEach((c, i) => {
    c.moveAt = T.migrate[0] + (T.migrate[1] - T.migrate[0] - 0.6) * (i / movers.length);
  });
  return coins;
})();
const MOVE_DUR = 0.6;

const jitter = (i: number) => new THREE.Vector3((rnd(i, 7) - 0.5) * 0.08, 0, (rnd(i, 8) - 0.5) * 0.08);

const STEEL = new THREE.Color("#E4E7EB");
const BRASS = new THREE.Color("#D2B07A");
const GHOST = new THREE.Color("#E9E1D4");

function ringCoin(c: Coin, i: number, t: number, out: { pos: THREE.Vector3; rot: number; tilt: number; scale: number; ghost: number }) {
  const home = monthPos(c.m).add(jitter(i));
  const stackY = (j: number) => BASE_TOP + COIN_H * (j + 0.5);
  out.ghost = 0;
  out.tilt = 0;
  out.rot = rnd(i, 2) * 6.28;
  // phase 1: hook build, ghost, hide
  if (t < T.ringBuild[0]) {
    const k = landK(t, c.hookLand, 0.22);
    const hide = clamp01((t - T.ringHide[0]) / (T.ringHide[1] - T.ringHide[0]));
    out.pos = home.setY(stackY(c.j) + (1 - easeOut(k)) * 4 - easeIO(hide) * 60);
    out.scale = k > 0 && hide < 1 ? 1 : 0;
    out.ghost = c.m >= 6 ? clamp01((t - T.ghost) / 0.5) * 0.8 : 0;
    out.rot += (1 - easeOut(k)) * 2;
    return;
  }
  // focus: in the Jan and Dec beats every other month fades back
  {
    const focus = t >= 25.2 && t < 27.6 ? 0 : t >= 27.6 && t < 34.0 ? 11 : -1;
    const fin = Math.min(clamp01((t - (focus === 0 ? 25.2 : 27.6)) / 0.4), clamp01(((focus === 0 ? 27.6 : 34.0) - t) / 0.3));
    if (focus >= 0 && c.m !== focus) out.ghost = 0.75 * fin;
  }
  // phase 2: feed build for the total
  const kb = landK(t, c.buildLand, 0.25);
  if (kb <= 0) {
    out.pos = home;
    out.scale = 0;
    return;
  }
  let p = home.clone().setY(stackY(c.j) + (1 - easeOut(kb)) * 5);
  out.rot += (1 - easeOut(kb)) * 2.5;
  out.scale = 1;
  // phase 3: topple (December's top half flies off)
  if (c.scatter && t >= T.topple) {
    const d = Math.min(1, (t - T.topple - (c.j % 20) * 0.006) / 0.9);
    if (d > 0) {
      const from = p.clone();
      const to = c.scatter.clone().setY(COIN_H * 0.5 + (i % 3) * COIN_H);
      const arc = Math.sin(Math.PI * d) * 3;
      p = from.lerp(to, easeOut(d)).setY(THREE.MathUtils.lerp(from.y, to.y, d * d) + arc);
      out.tilt = d < 1 ? d * 6 : Math.PI / 2 * 0; // tumble in flight, flat on landing
    }
  }
  // phase 4: migrate to even stacks
  if (t >= c.moveAt && c.moveAt > 0) {
    const d = clamp01((t - c.moveAt) / MOVE_DUR);
    const to = monthPos(c.tm).add(jitter(i + 999)).setY(stackY(c.jm));
    const from = p.clone();
    const e = easeIO(d);
    p = from.lerp(to, e);
    p.y += Math.sin(Math.PI * d) * 4;
    out.tilt = 0;
  }
  out.pos = p;
}

// ---------- hero coins (₹1 each) ----------
const HERO_X = [-3.2, 0, 3.2];
const HERO_Z = 6.2;
const TOWER_POS = new THREE.Vector3(0, 0, 6.2);
type Hero = { pos: THREE.Vector3; land: number; kind: "din" | "tower" | "first" };
const HEROES: Hero[] = (() => {
  const h: Hero[] = [{ pos: new THREE.Vector3(0, HERO_H / 2, 4.2), land: T.heroCoin, kind: "first" }];
  [1, 2, 3].forEach((n, s) => {
    for (let j = 0; j < n; j++) h.push({ pos: new THREE.Vector3(HERO_X[s], HERO_H * (j + 0.5), HERO_Z), land: T.din[s] + j * 0.12, kind: "din" });
  });
  for (let j = 0; j < 365; j++) {
    const k = j / 364;
    h.push({ pos: TOWER_POS.clone().setY(HERO_H * (j + 0.5)), land: T.tower[0] + (T.tower[1] - T.tower[0]) * (1 - Math.pow(1 - k, 1.6)), kind: "tower" });
  }
  return h;
})();
export const TOWER_TOP = HERO_H * 365;

// ---------- camera keys ----------
type Key = { t: number; p: [number, number, number]; l: [number, number, number] };
const DEC = monthPos(11);
const JAN = monthPos(0);
const KEYS: Key[] = [
  { t: 0, p: [0, 4.5, 17.5], l: [0, 0.4, 4.2] },
  { t: 1.7, p: [0, 5.5, 19], l: [0, 0.6, 4.0] },
  { t: 4.6, p: [0, 72, 78], l: [0, 12, 0] },
  { t: 7.5, p: [18, 68, 76], l: [0, 12, 0] },
  { t: 10.2, p: [0, 9, 30], l: [0, 2.8, 0] },
  { t: 13.0, p: [0, 8, 34], l: [0, 2.2, 2] },
  { t: 16.4, p: [0, 7, 38], l: [0, 1.2, 4.5] },
  // 16.6–19.6: camera follows the top of the day-365 tower (see camAt)
  { t: 19.6, p: [0, TOWER_TOP + 7, 6.2 + 38], l: [0, TOWER_TOP - 3, 6.2] },
  { t: 20.6, p: [0, 52, 72], l: [0, 8, 0] },
  { t: 22.4, p: [0, 76, 84], l: [0, 14, 0] },
  { t: 25.0, p: [22, 72, 80], l: [0, 14, 0] },
  { t: 26.0, p: [JAN.x + 10, 6.5, JAN.z + 19], l: [JAN.x, 1.8, JAN.z] },
  { t: 27.5, p: [JAN.x + 11, 7, JAN.z + 20], l: [JAN.x, 1.8, JAN.z] },
  { t: 28.6, p: [DEC.x + 30, 26, DEC.z + 40], l: [DEC.x, 22, DEC.z] },
  { t: 31.0, p: [DEC.x + 34, 48, DEC.z + 42], l: [DEC.x, 38, DEC.z] },
  { t: 33.9, p: [DEC.x + 36, 40, DEC.z + 50], l: [DEC.x * 0.6, 16, DEC.z * 0.6] },
  { t: 35.6, p: [6, 66, 92], l: [0, 26, 0] },
  { t: 42.3, p: [-8, 62, 90], l: [0, 26, 0] },
  { t: 43.6, p: [0, 13, 30], l: [0, 8, 0] },
  { t: 45.0, p: [0, 14, 31], l: [0, 8, 0] },
  { t: 47.2, p: [16, 70, 80], l: [0, 22, 0] },
  { t: 60, p: [-22, 72, 78], l: [0, 22, 0] },
];

function camAt(t: number) {
  if (t > 16.4 && t < 19.6) {
    // crane with the rising top of the day-365 tower
    const h = Math.max(1.2, towerLanded(t) * HERO_H);
    const k = easeIO((t - 16.4) / 0.6);
    const p = new THREE.Vector3(0, THREE.MathUtils.lerp(7, h + 7, k), THREE.MathUtils.lerp(38, 6.2 + 38, k));
    const l = new THREE.Vector3(0, THREE.MathUtils.lerp(1.2, h - 3, k), THREE.MathUtils.lerp(4.5, 6.2, k));
    p.x += Math.sin(t * 0.35) * 0.4;
    return { p, l };
  }
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1].t) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const k = easeIO((t - a.t) / (b.t - a.t));
  const p = new THREE.Vector3(...a.p).lerp(new THREE.Vector3(...b.p), k);
  const l = new THREE.Vector3(...a.l).lerp(new THREE.Vector3(...b.l), k);
  // never stop: a small creep
  p.x += Math.sin(t * 0.35) * 0.4;
  return { p, l };
}

/** World → screen (1080×1920) for pinned readings. */
export function project(t: number, v: THREE.Vector3) {
  const { p, l } = camAt(t);
  const cam = new THREE.PerspectiveCamera(32, 1080 / 1920, 0.5, 600);
  cam.position.copy(p);
  cam.lookAt(l);
  cam.updateMatrixWorld();
  const q = v.clone().project(cam);
  return { x: (q.x + 1) * 540, y: (1 - q.y) * 960 };
}

// ---------- textures ----------
function canvasTex(draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, w = 1024, h = 1024) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!, w, h);
  const tx = new THREE.CanvasTexture(cv);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 8;
  return tx;
}

function baseTexture() {
  return canvasTex((c, w, h) => {
    // walnut veneer: warm brown with grain lines
    c.fillStyle = "#6A4429";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      c.strokeStyle = `rgba(${30 + rnd(i) * 40},${18 + rnd(i, 2) * 20},10,${0.05 + rnd(i, 3) * 0.08})`;
      c.lineWidth = 1 + rnd(i, 4) * 3;
      c.beginPath();
      const y = rnd(i, 5) * h;
      c.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin(x * 0.01 + i) * 10 + Math.sin(x * 0.003 + i * 2) * 24);
      c.stroke();
    }
    // inlaid month names and tick ring (brass inlay)
    c.translate(w / 2, h / 2);
    const s = w / 2 / 15; // base radius 15 units
    c.strokeStyle = "rgba(226,196,140,0.75)";
    c.lineWidth = 3;
    c.beginPath();
    c.arc(0, 0, 13.2 * s, 0, Math.PI * 2);
    c.stroke();
    MONTHS.forEach((name, m) => {
      const a = ANG(m);
      // canvas x = world x, canvas y = world z (plane is rotated so +y canvas → +z world)
      const x = Math.cos(a) * 13.9 * s;
      const y = -Math.sin(a) * 13.9 * s;
      const phi = Math.atan2(y, x);
      c.save();
      c.translate(x, y);
      c.rotate(phi - Math.PI / 2);
      c.fillStyle = "rgba(236,208,150,0.92)";
      c.font = "bold 34px DejaVu Sans, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(name, 0, 0);
      c.restore();
      c.save();
      c.rotate(Math.atan2(-Math.sin(a), Math.cos(a)) - Math.PI / 2);
      c.fillRect(-1.5, 12.4 * s, 3, 0.8 * s);
      c.restore();
    });
  });
}

function bigCoinTexture() {
  return canvasTex((c, w, h) => {
    const g = c.createRadialGradient(w * 0.4, h * 0.35, 40, w / 2, h / 2, w / 2);
    g.addColorStop(0, "#F3DCA2");
    g.addColorStop(0.7, "#D2B07A");
    g.addColorStop(1, "#9C7A43");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(90,62,24,0.65)";
    c.lineWidth = 14;
    c.beginPath();
    c.arc(w / 2, h / 2, w * 0.43, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = "rgba(70,46,14,0.92)";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 150px DejaVu Sans, sans-serif";
    c.fillText("₹66,795", w / 2, h / 2 - 10);
    c.font = "bold 70px DejaVu Sans, sans-serif";
    c.fillText("2027", w / 2, h / 2 + 170);
    c.font = "bold 52px DejaVu Sans, sans-serif";
    c.fillText("365 DIN", w / 2, h / 2 - 180);
  });
}

// ---------- scene ----------
const Env: React.FC = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 1.1;
    scene.background = new THREE.Color("#E9E1D4");
    scene.fog = new THREE.Fog("#E9E1D4", 140, 320);
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    return () => pm.dispose();
  }, [gl, scene]);
  return null;
};

const Gullak: React.FC<{ t: number }> = ({ t }) => {
  const geo = useMemo(() => {
    // terracotta matka: lathe profile (x = radius, y = height)
    const pts = [
      [0, 0], [1.4, 0.05], [2.3, 0.5], [3.0, 1.4], [3.25, 2.4], [3.05, 3.4], [2.4, 4.3], [1.5, 4.85], [0.9, 5.05], [0.95, 5.35], [0.7, 5.45], [0, 5.45],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 64);
  }, []);
  const k = easeOut((t - (T.gullak - 0.6)) / 0.7);
  if (k <= 0) return null;
  const s = 0.6 + 0.4 * k + Math.sin(Math.min(1, (t - T.gullak + 0.6) / 0.7) * Math.PI) * 0.05;
  return (
    <group position={[0, BASE_TOP, 0]} scale={[s, s, s]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial color="#B85A31" roughness={0.78} metalness={0} />
      </mesh>
      {/* painted band */}
      <mesh position={[0, 2.9, 0]}>
        <cylinderGeometry args={[3.27, 3.27, 0.28, 64, 1, true]} />
        <meshStandardMaterial color="#F2E3C0" roughness={0.8} />
      </mesh>
      {/* coin slot */}
      <mesh position={[0, 5.46, 0]}>
        <boxGeometry args={[1.0, 0.04, 0.16]} />
        <meshStandardMaterial color="#2A1408" roughness={1} />
      </mesh>
    </group>
  );
};

const BigCoin: React.FC<{ t: number }> = ({ t }) => {
  const tex = useMemo(() => bigCoinTexture(), []);
  const [a, b] = T.bigCoin;
  if (t < a) return null;
  const d = clamp01((t - a) / (b - a));
  // gravity fall, one small damped bounce
  const rest = 5.45 * 1 + 3.1; // standing on the gullak lid, centre height
  let y = rest + (1 - d * d) * 26;
  if (t > b) y = rest + Math.abs(Math.sin((t - b) * 9)) * 0.9 * Math.exp(-(t - b) * 6);
  const spin = (1 - easeOut(d)) * 4;
  return (
    <group position={[0, y, 0.2]} rotation={[0, spin, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[3, 3, 0.55, 96]} />
        <meshStandardMaterial attach="material-0" color="#B8945A" metalness={0.9} roughness={0.32} />
        <meshStandardMaterial attach="material-1" map={tex} metalness={0.55} roughness={0.38} />
        <meshStandardMaterial attach="material-2" map={tex} metalness={0.55} roughness={0.38} />
      </mesh>
    </group>
  );
};

export const CoinSet: React.FC<{ t: number }> = ({ t }) => {
  const { camera, invalidate } = useThree();
  const ring = useRef<THREE.InstancedMesh>(null);
  const hero = useRef<THREE.InstancedMesh>(null);
  const baseTex = useMemo(() => baseTexture(), []);
  const coinGeo = useMemo(() => new THREE.CylinderGeometry(COIN_R, COIN_R, COIN_H * 0.92, 40), []);
  const heroGeo = useMemo(() => new THREE.CylinderGeometry(HERO_R, HERO_R, HERO_H * 0.9, 40), []);

  useLayoutEffect(() => {
    const { p, l } = camAt(t);
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = 32;
    cam.near = 0.5;
    cam.far = 600;
    cam.position.copy(p);
    cam.lookAt(l);
    cam.updateProjectionMatrix();

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const sc = new THREE.Vector3();
    const col = new THREE.Color();
    const o = { pos: new THREE.Vector3(), rot: 0, tilt: 0, scale: 1, ghost: 0 };
    const rm = ring.current!;
    PLAN.forEach((c, i) => {
      ringCoin(c, i, t, o);
      e.set(o.tilt, o.rot, o.tilt * 0.6);
      q.setFromEuler(e);
      sc.setScalar(Math.max(0.0001, o.scale));
      m4.compose(o.pos, q, sc);
      rm.setMatrixAt(i, m4);
      col.copy(c.ruler ? BRASS : STEEL).lerp(GHOST, o.ghost);
      rm.setColorAt(i, col);
    });
    rm.instanceMatrix.needsUpdate = true;
    if (rm.instanceColor) rm.instanceColor.needsUpdate = true;

    const hm = hero.current!;
    const heroOut = clamp01((t - T.heroHide[0]) / (T.heroHide[1] - T.heroHide[0]));
    HEROES.forEach((h, i) => {
      const k = landK(t, h.land, h.kind === "tower" ? 0.18 : 0.32);
      const firstGone = h.kind === "first" ? clamp01((t - 9.6) / 0.5) : h.kind === "din" ? clamp01((t - 16.6) / 0.3) : 0;
      const vis = k > 0 && heroOut < 1 && firstGone < 1;
      const pos = h.pos.clone();
      pos.y += (1 - easeOut(k)) * (h.kind === "first" ? 6 : 2.5);
      pos.y -= heroOut * 60;
      e.set(0, rnd(i, 9) * 6.28 + (1 - easeOut(k)) * 3, 0);
      q.setFromEuler(e);
      sc.setScalar(vis ? 1 - firstGone : 0.0001);
      m4.compose(pos, q, sc);
      hm.setMatrixAt(i, m4);
      hm.setColorAt(i, (i - 7) % 10 === 9 && h.kind === "tower" ? BRASS : STEEL);
    });
    hm.instanceMatrix.needsUpdate = true;
    if (hm.instanceColor) hm.instanceColor.needsUpdate = true;
    invalidate();
  }, [t, camera, invalidate]);

  return (
    <>
      <Env />
      <ambientLight intensity={0.25} />
      {/* warm key, low angle, long shadows */}
      <directionalLight
        position={[-30, 34, 26]}
        intensity={2.4}
        color="#FFE6C4"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={60}
        shadow-camera-bottom={-40}
        shadow-camera-near={1}
        shadow-camera-far={160}
        shadow-bias={-0.0004}
      />
      {/* cool rim so metal separates from wood */}
      <directionalLight position={[26, 20, -34]} intensity={1.1} color="#CFE3FF" />
      {/* seamless sweep */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]} receiveShadow>
        <circleGeometry args={[300, 64]} />
        <meshStandardMaterial color="#D9D1C4" roughness={0.95} />
      </mesh>
      {/* walnut base */}
      <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[15, 15.3, 1.24, 128]} />
        <meshStandardMaterial attach="material-0" color="#4A2E1C" roughness={0.6} />
        <meshStandardMaterial attach="material-1" map={baseTex} roughness={0.5} />
        <meshStandardMaterial attach="material-2" color="#3A2416" roughness={0.7} />
      </mesh>
      <instancedMesh ref={ring} args={[coinGeo, undefined, PLAN.length]} castShadow receiveShadow frustumCulled={false}>
        <meshStandardMaterial metalness={0.7} roughness={0.26} />
      </instancedMesh>
      <instancedMesh ref={hero} args={[heroGeo, undefined, HEROES.length]} castShadow receiveShadow frustumCulled={false}>
        <meshStandardMaterial metalness={0.7} roughness={0.26} />
      </instancedMesh>
      <Gullak t={t} />
      <BigCoin t={t} />
    </>
  );
};

/** Coins visible on screen, for the counter: landed pieces in the hero tower / ring. */
export const towerLanded = (t: number) => HEROES.filter((h) => h.kind === "tower" && t >= h.land).length;
export const ringRupees = (t: number) => {
  if (t < T.ringBuild[0]) return Math.min(66795, Math.round(PLAN.filter((c) => t >= c.hookLand).length * UNIT));
  return Math.min(66795, PLAN.filter((c) => t >= c.buildLand).length * UNIT);
};
export const TOTAL_PLAN = { coins: TOTAL_COINS, even: EVEN, count: COUNT };
export const monthTop = (m: number) => monthPos(m).setY(COUNT[m] * COIN_H + 0.6);
export const DEC_POS = DEC;
export const JAN_POS = JAN;
