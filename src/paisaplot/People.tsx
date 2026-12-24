// Flat cartoon people and real-life backdrops for Paisa Plot "story" reels (street, shop, room,
// classroom, road, spotlight stage). Everything is drawn in SVG/CSS, so it is ours and re-colourable.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DISPLAY, INK, LIME, MONO, PAPER } from "./Plot";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.out(Easing.back(1.7));

export type Pose = "stand" | "think" | "point" | "hold" | "cheer" | "shrug" | "wave" | "cross";
export type Hair = "short" | "long" | "bun" | "grey" | "curly";
export type Mouth = "smile" | "o" | "flat" | "sad" | "grin";

type Arm = [number, number, number, number]; // elbow x,y hand x,y
const ARMS: Record<Pose, { l: Arm; r: Arm }> = {
  stand: { l: [50, 195, 54, 252], r: [150, 195, 146, 252] },
  think: { l: [52, 195, 58, 250], r: [150, 196, 112, 116] },
  point: { l: [50, 195, 54, 252], r: [176, 132, 206, 96] },
  hold: { l: [52, 196, 84, 186], r: [148, 196, 116, 186] },
  cheer: { l: [36, 104, 30, 52], r: [164, 104, 170, 52] },
  shrug: { l: [34, 176, 20, 132], r: [166, 176, 180, 132] },
  wave: { l: [50, 195, 54, 252], r: [172, 118, 182, 62] },
  cross: { l: [70, 205, 132, 192], r: [130, 205, 68, 192] },
};

export type PersonProps = {
  x: number; // centre x in px
  feet: number; // y of the feet in px
  h?: number; // height in px
  at?: number; // frame it appears (pops in)
  out?: number; // frame it leaves
  shirt?: string;
  pants?: string;
  skin?: string;
  hair?: Hair;
  hairColor?: string;
  glasses?: boolean;
  suit?: string; // jacket colour: formal suit with white shirt and tie
  tie?: string;
  pose?: Pose;
  mouth?: Mouth;
  flip?: boolean;
  walkFrom?: number; // x it walks in from
  walk?: [number, number]; // frames of walking (legs swing, x moves from walkFrom to x)
  box?: boolean; // holds a box (use with pose "hold")
  tag?: string; // price tag on the box
  bubble?: { text: string; at: number; out?: number; side?: "left" | "right"; tone?: "paper" | "lime" | "alert" };
  worried?: boolean;
};

export const Person: React.FC<PersonProps> = ({
  x, feet, h = 520, at, out, shirt = "#2B3A55", pants = "#22252B", skin = "#E9B98F", hair = "short", hairColor = "#1F1A17",
  glasses, suit, tie = "#C8102E", pose = "stand", mouth = "smile", flip, walkFrom, walk, box, tag, bubble, worried,
}) => {
  const f = useCurrentFrame();
  if (at !== undefined && f < at) return null;
  if (out !== undefined && f >= out + 6) return null;
  const k = at === undefined ? 1 : interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: back });
  const o = out === undefined ? 1 : interpolate(f, [out, out + 6], [1, 0], clamp);
  const walking = walk ? f >= walk[0] && f < walk[1] : false;
  const px = walk && walkFrom !== undefined ? interpolate(f, walk, [walkFrom, x], { ...clamp, easing: Easing.inOut(Easing.quad) }) : x;
  const swing = walking ? Math.sin(f / 2.2) * 14 : 0;
  const bob = walking ? Math.abs(Math.sin(f / 2.2)) * -6 : Math.sin(f / 14 + x) * 2.5;
  const blink = (f + Math.round(x)) % 96 < 3;
  const w = (h * 220) / 420;
  const a = ARMS[pose];
  const wave = pose === "wave" ? Math.sin(f / 3) * 12 : 0;
  const ink = INK;
  const sleeve = (arm: Arm, sx: number, dx = 0) => (
    <g>
      <polyline points={`${sx},140 ${arm[0]},${arm[1]} ${arm[2] + dx},${arm[3]}`} fill="none" stroke={ink} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`${sx},140 ${arm[0]},${arm[1]} ${arm[2] + dx},${arm[3]}`} fill="none" stroke={suit ?? shirt} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={arm[2] + dx} cy={arm[3]} r={11} fill={skin} stroke={ink} strokeWidth={4} />
    </g>
  );
  const leg = (hx: number, fx: number, sw: number) => (
    <g transform={`rotate(${sw} ${hx} 258)`}>
      <line x1={hx} y1={258} x2={fx} y2={388} stroke={ink} strokeWidth={30} strokeLinecap="round" />
      <line x1={hx} y1={258} x2={fx} y2={388} stroke={pants} strokeWidth={22} strokeLinecap="round" />
      <ellipse cx={fx + (fx < 110 ? -6 : 6)} cy={398} rx={20} ry={10} fill={ink} />
    </g>
  );
  const hairEl = () => {
    const c = hair === "grey" ? "#BFC3C9" : hairColor;
    if (hair === "grey")
      return (
        <g fill={c} stroke={ink} strokeWidth={4}>
          <path d="M60,74 Q58,40 80,32 Q70,50 66,74 Z" />
          <path d="M140,74 Q142,40 120,32 Q130,50 134,74 Z" />
          <path d="M78,32 Q100,22 122,32 Q100,30 78,32 Z" />
        </g>
      );
    return (
      <g fill={c} stroke={ink} strokeWidth={4} strokeLinejoin="round">
        {hair === "long" ? <path d="M58,70 Q52,120 66,132 L74,80 Z M142,70 Q148,120 134,132 L126,80 Z" /> : null}
        {hair === "curly" ? (
          <path d="M58,72 Q50,46 66,36 Q66,18 88,22 Q100,8 114,22 Q136,18 136,38 Q152,48 142,72 Q130,52 100,52 Q72,52 58,72 Z" />
        ) : (
          <path d="M59,72 Q56,28 100,26 Q144,28 141,70 Q126,48 100,47 Q72,48 59,72 Z" />
        )}
        {hair === "bun" ? <circle cx={100} cy={22} r={15} /> : null}
      </g>
    );
  };
  const mouthEl = () => {
    const sw = { stroke: ink, strokeWidth: 4, fill: "none", strokeLinecap: "round" as const };
    if (mouth === "o") return <ellipse cx={100} cy={94} rx={6} ry={8} fill={ink} />;
    if (mouth === "flat") return <line x1={90} y1={94} x2={110} y2={94} {...sw} />;
    if (mouth === "sad") return <path d="M89,98 Q100,88 111,98" {...sw} />;
    if (mouth === "grin") return <path d="M86,88 Q100,104 114,88 Z" fill="#fff" stroke={ink} strokeWidth={4} strokeLinejoin="round" />;
    return <path d="M88,89 Q100,99 112,89" {...sw} />;
  };
  const bubbleEl = () => {
    if (!bubble || f < bubble.at || (bubble.out !== undefined && f >= bubble.out)) return null;
    const bk = interpolate(f, [bubble.at, bubble.at + 7], [0, 1], { ...clamp, easing: back });
    const side = bubble.side ?? "right";
    const bg = bubble.tone === "lime" ? LIME : bubble.tone === "alert" ? "#FF4D2E" : "#FFFFFF";
    return (
      <div
        style={{
          position: "absolute", bottom: h + 6, [side === "right" ? "left" : "right"]: w * 0.45, transform: `scale(${bk})`, transformOrigin: side === "right" ? "bottom left" : "bottom right",
          background: bg, color: INK, border: `5px solid ${INK}`, borderRadius: 24, padding: "10px 20px 14px", fontFamily: DISPLAY, fontSize: Math.max(34, h * 0.085), lineHeight: 1.05,
          textTransform: "uppercase", whiteSpace: "pre", boxShadow: `6px 6px 0 ${INK}`,
        }}
      >
        {bubble.text}
        <div style={{ position: "absolute", bottom: -22, [side === "right" ? "left" : "right"]: 18, width: 0, height: 0, borderLeft: "14px solid transparent", borderRight: "14px solid transparent", borderTop: `20px solid ${INK}` }} />
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: px - w / 2, top: feet - h + bob, width: w, height: h, opacity: o, transform: `scale(${k})`, transformOrigin: "50% 100%" }}>
      <svg viewBox="0 0 220 420" width={w} height={h} style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}>
        <g transform="translate(10,0)">
          <ellipse cx={100} cy={404} rx={58} ry={9} fill="rgba(0,0,0,0.16)" />
          {leg(84, 80, walking ? swing : 0)}
          {leg(116, 120, walking ? -swing : 0)}
          {pose !== "cross" && pose !== "hold" ? sleeve(a.l, 64) : null}
          <rect x={90} y={100} width={20} height={20} fill={skin} stroke={ink} strokeWidth={4} />
          <path d="M58,134 Q58,116 80,113 L120,113 Q142,116 142,134 L146,266 L54,266 Z" fill={suit ?? shirt} stroke={ink} strokeWidth={5} strokeLinejoin="round" />
          {suit ? (
            <g stroke={ink} strokeLinejoin="round">
              <path d="M82,113 L100,184 L118,113 Z" fill="#FFFFFF" strokeWidth={4} />
              <path d="M95,117 L105,117 L102,127 L98,127 Z" fill={tie} strokeWidth={3} />
              <path d="M98,127 L102,127 L107,168 L100,180 L93,168 Z" fill={tie} strokeWidth={3} />
              <path d="M82,113 L94,150 L86,156 L100,192" fill="none" strokeWidth={4} />
              <path d="M118,113 L106,150 L114,156 L100,192" fill="none" strokeWidth={4} />
              <circle cx={100} cy={212} r={4} fill={ink} />
              <circle cx={100} cy={236} r={4} fill={ink} />
              <path d="M118,176 L134,176" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
            </g>
          ) : (
            <path d="M88,113 L100,132 L112,113" fill="none" stroke={ink} strokeWidth={4} strokeLinejoin="round" />
          )}
          {pose !== "cross" && pose !== "hold" ? sleeve(a.r, 136, wave) : null}
          <circle cx={61} cy={76} r={9} fill={skin} stroke={ink} strokeWidth={4} />
          <circle cx={139} cy={76} r={9} fill={skin} stroke={ink} strokeWidth={4} />
          <circle cx={100} cy={70} r={40} fill={skin} stroke={ink} strokeWidth={5} />
          {hairEl()}
          {blink ? (
            <g stroke={ink} strokeWidth={4} strokeLinecap="round">
              <line x1={80} y1={74} x2={92} y2={74} />
              <line x1={108} y1={74} x2={120} y2={74} />
            </g>
          ) : (
            <g fill={ink}>
              <circle cx={86} cy={73} r={5} />
              <circle cx={114} cy={73} r={5} />
            </g>
          )}
          <g stroke={ink} strokeWidth={4} strokeLinecap="round">
            <line x1={78} y1={worried ? 58 : 61} x2={93} y2={worried ? 62 : 59} />
            <line x1={107} y1={worried ? 62 : 59} x2={122} y2={worried ? 58 : 61} />
          </g>
          {glasses ? (
            <g fill="none" stroke={ink} strokeWidth={4}>
              <circle cx={86} cy={73} r={12} />
              <circle cx={114} cy={73} r={12} />
              <line x1={98} y1={73} x2={102} y2={73} />
            </g>
          ) : null}
          {mouthEl()}
          {pose === "cross" ? (
            <g>
              <path d="M62,190 Q100,212 138,190" fill="none" stroke={ink} strokeWidth={30} strokeLinecap="round" />
              <path d="M62,190 Q100,212 138,190" fill="none" stroke={suit ?? shirt} strokeWidth={22} strokeLinecap="round" />
            </g>
          ) : null}
          {pose === "hold" ? (
            <g>
              {sleeve(a.l, 64)}
              {sleeve(a.r, 136)}
              {box ? (
                <g>
                  <rect x={58} y={150} width={84} height={70} rx={6} fill="#C98B4F" stroke={ink} strokeWidth={5} />
                  <path d="M58,170 L142,170" stroke={ink} strokeWidth={4} />
                  <rect x={92} y={150} width={16} height={20} fill="#E8C08A" stroke={ink} strokeWidth={3} />
                </g>
              ) : null}
              <circle cx={a.l[2]} cy={a.l[3]} r={11} fill={skin} stroke={ink} strokeWidth={4} />
              <circle cx={a.r[2]} cy={a.r[3]} r={11} fill={skin} stroke={ink} strokeWidth={4} />
            </g>
          ) : null}
        </g>
      </svg>
      {tag ? (
        <div style={{ position: "absolute", left: w * 0.62, top: h * 0.33, transform: "rotate(14deg)", background: "#F6D58E", color: INK, border: `4px solid ${INK}`, borderRadius: 10, padding: "4px 14px", fontFamily: DISPLAY, fontSize: h * 0.075, lineHeight: 1.1 }}>
          {tag}
        </div>
      ) : null}
      {bubbleEl()}
    </div>
  );
};

/* ------------------------------------------------------------------ backdrops */
// Backdrops start below the header (y 380) so the Paisa Plot header stays readable.
const TOP = 380;
const Fade: React.FC<{ from: number; children: React.ReactNode }> = ({ from, children }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [from, from + 8], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: k }}>{children}</AbsoluteFill>;
};

export const StreetBG: React.FC<{ from: number }> = ({ from }) => {
  const shops = [
    { x: 0, w: 290, wall: "#E9D3B0", awn: ["#2F6E73", "#F2EEE4"], sign: "KIRANA" },
    { x: 290, w: 260, wall: "#D9C2A0", awn: ["#C7553A", "#F2EEE4"], sign: "CHAI" },
    { x: 550, w: 280, wall: "#E4CFA8", awn: ["#3B5C8C", "#F2EEE4"], sign: "MOBILE" },
    { x: 830, w: 250, wall: "#D7BE96", awn: ["#7A8F3B", "#F2EEE4"], sign: "SWEETS" },
  ];
  return (
    <Fade from={from}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F2EEE4" />
            <stop offset="1" stopColor="#CFE3EA" />
          </linearGradient>
        </defs>
        <rect x={0} y={TOP} width={1080} height={1000} fill="url(#sky)" />
        {shops.map((s, i) => (
          <g key={i}>
            <rect x={s.x} y={760 - (i % 2) * 40} width={s.w} height={560 + (i % 2) * 40} fill={s.wall} stroke={INK} strokeWidth={4} />
            <rect x={s.x + 30} y={800 - (i % 2) * 40} width={s.w - 60} height={70} fill="#FFF8EA" stroke={INK} strokeWidth={4} rx={6} />
            <text x={s.x + s.w / 2} y={848 - (i % 2) * 40} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} letterSpacing={3} fill={INK}>{s.sign}</text>
            {Array.from({ length: 6 }).map((_, j) => (
              <path key={j} d={`M${s.x + (j * s.w) / 6},900 L${s.x + ((j + 1) * s.w) / 6},900 L${s.x + ((j + 1) * s.w) / 6 + 6},965 L${s.x + (j * s.w) / 6 + 6},965 Z`} fill={s.awn[j % 2]} stroke={INK} strokeWidth={3} />
            ))}
            <rect x={s.x + 40} y={985} width={s.w - 80} height={335} fill="#5B5246" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 7 }).map((_, j) => <line key={j} x1={s.x + 40} x2={s.x + s.w - 40} y1={1000 + j * 45} y2={1000 + j * 45} stroke="#6E6457" strokeWidth={6} />)}
          </g>
        ))}
        <rect x={0} y={1320} width={1080} height={100} fill="#BDB6A8" stroke={INK} strokeWidth={4} />
        <rect x={0} y={1420} width={1080} height={500} fill="#8E8A82" />
        {[100, 400, 700, 1000].map((x) => <rect key={x} x={x} y={1560} width={140} height={14} fill="#E9E4DA" />)}
        <circle cx={980} cy={560} r={60} fill="#F6D58E" opacity={0.8} />
      </svg>
    </Fade>
  );
};

export const ShopBG: React.FC<{ from: number }> = ({ from }) => (
  <Fade from={from}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={TOP} width={1080} height={1540} fill="#F1DDBD" />
      {[200, 540, 880].map((x) => (
        <g key={x}>
          <line x1={x} y1={TOP} x2={x} y2={TOP + 80} stroke={INK} strokeWidth={4} />
          <path d={`M${x - 50},${TOP + 80} L${x + 50},${TOP + 80} L${x + 30},${TOP + 125} L${x - 30},${TOP + 125} Z`} fill="#3A3A3A" />
          <ellipse cx={x} cy={TOP + 160} rx={130} ry={40} fill="#FFE9A8" opacity={0.35} />
        </g>
      ))}
      {[640, 800, 960].map((y) => (
        <g key={y}>
          <rect x={60} y={y} width={960} height={16} fill="#8A5A33" stroke={INK} strokeWidth={3} />
          {Array.from({ length: 9 }).map((_, j) => (
            <rect key={j} x={80 + j * 105} y={y - 90 + (j % 3) * 10} width={80} height={90 - (j % 3) * 10} fill={["#D9A25F", "#C98B4F", "#E0B878"][j % 3]} stroke={INK} strokeWidth={3} rx={4} />
          ))}
        </g>
      ))}
      <rect x={0} y={1180} width={1080} height={740} fill="#B98A5A" />
      <rect x={0} y={1180} width={1080} height={26} fill="#8A5A33" />
      {Array.from({ length: 10 }).map((_, j) => <line key={j} x1={j * 120} y1={1206} x2={j * 120} y2={1420} stroke="#9E7249" strokeWidth={5} />)}
    </svg>
  </Fade>
);

export const RoomBG: React.FC<{ from: number; night?: boolean }> = ({ from, night = true }) => (
  <Fade from={from}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={TOP} width={1080} height={1540} fill="#E8E0D2" />
      <rect x={640} y={520} width={360} height={520} fill={night ? "#2A3348" : "#BFDDEB"} stroke={INK} strokeWidth={6} />
      {night ? [690, 760, 840, 910].map((x, i) => <rect key={x} x={x} y={820 - i * 40} width={50} height={220 + i * 40} fill="#1C2233" />) : null}
      {night ? [700, 780, 860, 930].map((x, i) => <rect key={x} x={x + 10} y={860 - i * 30} width={12} height={12} fill="#F6D58E" />) : null}
      <line x1={820} y1={520} x2={820} y2={1040} stroke={INK} strokeWidth={6} />
      <rect x={620} y={500} width={80} height={560} fill="#C8B9A0" stroke={INK} strokeWidth={4} />
      <rect x={110} y={560} width={220} height={260} fill="#F5EFE4" stroke={INK} strokeWidth={6} />
      <circle cx={190} cy={680} r={60} fill="#D9A25F" />
      <path d="M220,800 Q250,680 310,680 L310,800 Z" fill="#3B4A5C" />
      <rect x={60} y={1100} width={560} height={24} fill="#8A5A33" stroke={INK} strokeWidth={4} />
      <rect x={90} y={1124} width={20} height={200} fill="#8A5A33" />
      <rect x={570} y={1124} width={20} height={200} fill="#8A5A33" />
      <path d="M300,1100 L330,980 L470,980 L500,1100 Z" fill="#5E6672" stroke={INK} strokeWidth={4} />
      <line x1={140} y1={1100} x2={170} y2={990} stroke={INK} strokeWidth={6} />
      <path d="M130,990 L210,990 L190,940 L150,940 Z" fill="#F6D58E" stroke={INK} strokeWidth={4} />
      <rect x={0} y={1320} width={1080} height={600} fill="#B98A5A" />
      {Array.from({ length: 10 }).map((_, j) => <line key={j} x1={j * 120} y1={1320} x2={j * 120 - 60} y2={1920} stroke="#A27850" strokeWidth={4} />)}
    </svg>
  </Fade>
);

export const ClassBG: React.FC<{ from: number }> = ({ from }) => (
  <Fade from={from}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={TOP} width={1080} height={1540} fill="#9DB39A" />
      <rect x={110} y={560} width={860} height={470} rx={10} fill="#2F4A3A" stroke="#7A5434" strokeWidth={22} />
      <rect x={110} y={1040} width={860} height={18} fill="#7A5434" />
      <rect x={0} y={1320} width={1080} height={600} fill="#B98A5A" />
      {Array.from({ length: 10 }).map((_, j) => <line key={j} x1={j * 120} y1={1320} x2={j * 120 - 60} y2={1920} stroke="#A27850" strokeWidth={4} />)}
    </svg>
  </Fade>
);

export const RoadBG: React.FC<{ from: number; stones: { label: string; at: number }[] }> = ({ from, stones }) => {
  const f = useCurrentFrame();
  const pos = [
    { x: 230, y: 1270, s: 1 },
    { x: 760, y: 1120, s: 0.82 },
    { x: 330, y: 990, s: 0.66 },
    { x: 690, y: 890, s: 0.52 },
    { x: 470, y: 810, s: 0.42 },
  ];
  return (
    <Fade from={from}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={0} y={TOP} width={1080} height={400} fill="#DCEBEF" />
        <path d={`M0,780 Q200,650 420,720 Q640,640 860,700 Q980,670 1080,700 L1080,1920 L0,1920 Z`} fill="#9FBF7A" />
        <path d={`M0,840 Q300,760 540,820 Q800,760 1080,800 L1080,1920 L0,1920 Z`} fill="#86AC62" />
        <path d="M440,1920 Q300,1500 620,1240 Q900,1060 560,930 Q400,860 520,780 L560,780 Q470,860 610,925 Q1000,1070 700,1250 Q420,1480 700,1920 Z" fill="#8E8A82" stroke={INK} strokeWidth={4} />
        <path d="M570,1920 Q420,1500 660,1245 Q950,1065 585,928 Q440,860 540,780" fill="none" stroke="#F2EEE4" strokeWidth={8} strokeDasharray="30 26" />
      </svg>
      {stones.map((st, i) => {
        if (f < st.at) return null;
        const k = interpolate(f, [st.at, st.at + 8], [0, 1], { ...clamp, easing: back });
        const p = pos[i];
        return (
          <div key={i} style={{ position: "absolute", left: p.x - 90 * p.s, top: p.y - 150 * p.s, width: 180 * p.s, transform: `scale(${k})`, transformOrigin: "50% 100%" }}>
            <div style={{ height: 150 * p.s, background: "#F2EEE4", border: `${5 * p.s}px solid ${INK}`, borderRadius: `${90 * p.s}px ${90 * p.s}px ${10 * p.s}px ${10 * p.s}px`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              <div style={{ width: "100%", height: 34 * p.s, background: i === stones.length - 1 ? LIME : "#E0A43A", marginTop: -20 * p.s }} />
              <div style={{ fontFamily: DISPLAY, fontSize: 44 * p.s, lineHeight: 1, color: INK, marginTop: 10 * p.s, whiteSpace: "pre", textAlign: "center" }}>{st.label}</div>
            </div>
          </div>
        );
      })}
    </Fade>
  );
};

export const StageBG: React.FC<{ from: number }> = ({ from }) => (
  <Fade from={from}>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 520px 760px at 50% 62%, rgba(255,214,140,0.20), rgba(0,0,0,0) 70%)` }} />
    <div style={{ position: "absolute", left: 240, top: 1300, width: 600, height: 90, borderRadius: "50%", background: "rgba(255,200,120,0.22)", filter: "blur(18px)" }} />
  </Fade>
);

/** Chalk text that writes itself on a blackboard. */
export const Chalk: React.FC<{ at: number; text: string; top: number; left: number; size?: number; color?: string; strike?: number }> = ({ at, text, top, left, size = 64, color = PAPER, strike }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const n = Math.round(interpolate(f, [at, at + 10], [0, text.length], clamp));
  const sk = strike !== undefined ? interpolate(f, [strike, strike + 6], [0, 1], clamp) : 0;
  return (
    <div style={{ position: "absolute", top, left, fontFamily: "Comic Sans MS, 'Patrick Hand', cursive", fontSize: size, color, opacity: 0.92, whiteSpace: "pre" }}>
      {text.slice(0, n)}
      {sk > 0 ? <div style={{ position: "absolute", left: -6, top: "52%", height: 7, width: `${sk * 105}%`, background: "#FF4D2E", borderRadius: 4, transform: "rotate(-4deg)" }} /> : null}
    </div>
  );
};
