// Flat cricket characters playing on the green strip at the bottom (decoration, loops every 3 s).
import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

const BLUE = "#1F5FD1", DARK = "#0B2A7A", SKIN = "#C98B5E", PAD = "#F4F4F4", GOLD = "#FFC93C", ZGREEN = "#1E9E3A", ZRED = "#D62828";
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const L = 90; // loop length in frames

const Limb: React.FC<{ x: number; y: number; len: number; deg: number; w: number; color: string; children?: React.ReactNode }> = ({ x, y, len, deg, w, color, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${deg})`}>
    <rect x={-w / 2} y={0} width={w} height={len} rx={w / 2} fill={color} />
    {children && <g transform={`translate(0 ${len})`}>{children}</g>}
  </g>
);
const Head: React.FC<{ x: number; y: number; helmet: string; face?: number }> = ({ x, y, helmet, face = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={17} fill={SKIN} />
    <path d="M-19 2 A19 19 0 0 1 19 2 L19 -2 L-19 -2 Z" fill={helmet} transform="translate(0 -4)" />
    <path d="M-19 -6 A19 19 0 0 1 19 -6 Z" fill={helmet} />
    <rect x={face > 0 ? 2 : -24} y={-6} width={22} height={4} rx={2} fill={helmet} />
    <circle cx={face * 7} cy={2} r={2.2} fill="#222" />
  </g>
);

// Batter (India) at the left crease, facing right.
const Batter: React.FC<{ t: number }> = ({ t }) => {
  const swing = t < 44 ? interpolate(t, [20, 40], [0, -35], C) : interpolate(t, [44, 54], [-35, 120], { ...C, easing: Easing.out(Easing.cubic) });
  const back = interpolate(swing, [-35, 120], [-6, 10], C);
  return (
    <g transform="translate(250 1690)">
      <Limb x={-10} y={-40} len={44} deg={8} w={15} color={PAD} />
      <Limb x={10} y={-40} len={44} deg={-14} w={15} color={PAD} />
      <g transform={`rotate(${back} 0 -40)`}>
        <rect x={-20} y={-95} width={40} height={58} rx={14} fill={BLUE} />
        <rect x={-20} y={-60} width={40} height={6} fill={GOLD} />
        <Head x={4} y={-115} helmet={DARK} />
        <g transform={`translate(4 -82) rotate(${-60 + swing})`}>
          <rect x={-6} y={0} width={12} height={34} rx={6} fill={BLUE} />
          <g transform="translate(0 34)">
            <rect x={-5} y={-4} width={10} height={20} rx={3} fill="#8B5A2B" />
            <rect x={-9} y={14} width={18} height={58} rx={6} fill="#E8C48A" stroke="#B8894A" strokeWidth={2} />
          </g>
        </g>
      </g>
    </g>
  );
};

// Bowler (Zimbabwe) running in from the right, arm windmills, releases at ~frame 28.
const Bowler: React.FC<{ t: number }> = ({ t }) => {
  const x = interpolate(t, [0, 26, 40], [930, 790, 770], C);
  const bob = Math.sin(t / 2.2) * (t < 26 ? 5 : 0);
  const arm = interpolate(t, [10, 30], [40, 400], C);
  const leg = t < 26 ? Math.sin(t / 2.2) * 32 : 10;
  return (
    <g transform={`translate(${x} ${1690 + bob})`}>
      <Limb x={-8} y={-40} len={44} deg={leg} w={14} color="#F2F2F2" />
      <Limb x={8} y={-40} len={44} deg={-leg} w={14} color="#F2F2F2" />
      <rect x={-19} y={-95} width={38} height={58} rx={14} fill={ZRED} />
      <rect x={-19} y={-66} width={38} height={8} fill={ZGREEN} />
      <Head x={-3} y={-114} helmet={ZGREEN} face={-1} />
      <Limb x={0} y={-84} len={36} deg={arm} w={12} color={ZRED}>
        {t < 28 && <circle r={7} fill="#E23" />}
      </Limb>
      <Limb x={0} y={-84} len={34} deg={-arm * 0.3 + 30} w={12} color={ZRED} />
    </g>
  );
};

// Keeper crouched behind the stumps on the left.
const Keeper: React.FC<{ t: number }> = ({ t }) => {
  const up = t > 44 && t < 70 ? interpolate(t, [44, 52, 70], [0, -18, 0], C) : 0;
  return (
    <g transform={`translate(130 ${1700 + up})`}>
      <Limb x={-10} y={-26} len={30} deg={40} w={15} color="#F2F2F2" />
      <Limb x={10} y={-26} len={30} deg={-40} w={15} color="#F2F2F2" />
      <rect x={-20} y={-70} width={40} height={48} rx={14} fill={ZRED} />
      <Head x={6} y={-88} helmet={ZGREEN} />
      <circle cx={26} cy={-40} r={10} fill={GOLD} />
    </g>
  );
};

const Stumps: React.FC<{ x: number; hit?: boolean }> = ({ x }) => (
  <g transform={`translate(${x} 1700)`}>
    {[-9, 0, 9].map((d) => <rect key={d} x={d - 2.5} y={-62} width={5} height={62} rx={2} fill="#F7E7C6" />)}
    <rect x={-13} y={-65} width={26} height={4} rx={2} fill="#E2B85C" />
  </g>
);

// Ball: bowler hand -> bounce -> bat -> flies out over the top-right (a six).
const Ball: React.FC<{ t: number }> = ({ t }) => {
  if (t < 28 || t > 82) return null;
  let x: number, y: number;
  if (t < 46) {
    x = interpolate(t, [28, 46], [760, 280], C);
    const k = (t - 28) / 18;
    y = k < 0.65 ? interpolate(k, [0, 0.65], [1580, 1696]) : interpolate(k, [0.65, 1], [1696, 1640]);
  } else {
    const k = (t - 46) / 36;
    x = 280 + k * 760;
    y = 1640 - Math.sin(k * Math.PI) * 220 - k * 60;
  }
  return (
    <g>
      <circle cx={x} cy={y} r={8} fill="#E23" />
      <circle cx={x} cy={y} r={8} fill="none" stroke="#fff" strokeWidth={1.5} strokeDasharray="3 3" />
    </g>
  );
};

export const PitchPlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f % L;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      <rect x={180} y={1688} width={640} height={24} rx={6} fill="#C9B26E" opacity={0.55} />
      <ellipse cx={250} cy={1702} rx={44} ry={8} fill="rgba(0,0,0,0.18)" />
      <ellipse cx={130} cy={1704} rx={38} ry={7} fill="rgba(0,0,0,0.18)" />
      <Stumps x={190} />
      <Stumps x={810} />
      <Keeper t={t} />
      <Batter t={t} />
      <Bowler t={t} />
      <Ball t={t} />
      {t > 52 && t < 82 && (
        <text x={540} y={1800} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={54} fill={GOLD} stroke={DARK} strokeWidth={3} paintOrder="stroke" opacity={interpolate(t, [52, 58, 76, 82], [0, 1, 1, 0], C)}>SIX! 🏏</text>
      )}
    </svg>
  );
};
