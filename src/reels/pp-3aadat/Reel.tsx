// Reel "pp-3aadat" (Paisa Plot): 3 aadatein of people hooked on earning young. Remake of a reference reel the user sent
// (31 Dec 2026): same flow and words, our own voice (ElevenLabs "Sanju", bold) and our own visuals.
// Template "Noir film": full-bleed black-and-white stock footage (Mixkit, free licence) with film grain, vignette and
// letterbox, lime as the ONLY colour. Chapter cards with huge outlined numerals (01/02/03), Anton slam typography,
// white-flash punch cuts. "#3 sabse zaroori" is held from second 5 to the end (open loop).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll } from "../../motion";
import { LIME } from "../../paisaplot/Plot";
import { PPEndGraphic } from "../../paisaplot/EndGraphic";
import { DISPLAY, FONTS } from "../../fonts";
import words from "../../../public/reels/pp-3aadat/captions.words.json";

export const AUDIO = "reels/pp-3aadat/vo.wav";
const IN = FONTS.Inter;
const W = (i: number) => words[i].start;
const F = (s: number) => Math.round(s * 30);
const VO_END = 32.93;
const END_AT = VO_END + 0.15;
export const durationInFrames = F(END_AT) + 75;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const sp = (f: number, a: number, damping = 14) => (f < a ? 0 : spring({ frame: f - a, fps: 30, config: { damping, stiffness: 200, mass: 0.7 } }));
const KEYS = /^(3|nasha|teesri|teesra|zaroori|waqt|barbaad|opportunities|sharam|seekhega|kamaayega|depend|dum|jeene)$/i;

// ---------------------------------------------------------------- shots: clip, start inside the clip (s), window
type Shot = { clip: string; from: number; a: number; b: number; pan?: number };
const SHOTS: Shot[] = [
  { clip: "13259", from: 1, a: 0, b: W(11) },
  { clip: "47017", from: 2, a: W(11), b: W(18) },
  { clip: "28901", from: 1, a: W(18), b: W(23) },
  { clip: "28897", from: 0.5, a: W(23), b: W(33) },
  { clip: "43256", from: 0.5, a: W(33), b: W(38) },
  { clip: "39851", from: 1, a: W(38), b: W(43) },
  { clip: "31346", from: 1, a: W(43), b: W(52) },
  { clip: "20874", from: 0.5, a: W(52), b: W(57) },
  { clip: "47017", from: 3, a: W(57), b: W(64) },
  { clip: "23818", from: 0.5, a: W(64), b: W(74) },
  { clip: "35133", from: 3, a: W(74), b: END_AT + 0.5 },
];

const Clip: React.FC<{ s: Shot; idx: number }> = ({ s, idx }) => {
  const f = useCurrentFrame(); // local to the Sequence
  const len = F(s.b) - F(s.a);
  const punch = interpolate(f, [0, 10], [1.14, 1.04], { ...clamp, easing: Easing.out(Easing.cubic) });
  const drift = interpolate(f, [0, len], [0, 1], clamp);
  const scale = punch + drift * 0.06;
  const x = (idx % 2 ? -1 : 1) * drift * 30;
  return (
    <AbsoluteFill style={{ transform: `scale(${scale}) translateX(${x}px)` }}>
      <OffthreadVideo src={staticFile(`reels/pp-3aadat/clips/${s.clip}.mp4`)} startFrom={F(s.from)} muted
        style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.35) brightness(0.72)" }} />
    </AbsoluteFill>
  );
};
const HITS = () => [0, W(11), W(13), W(18), W(23), W(38), W(40), W(43), W(52), W(55), W(60), W(62), W(64), W(74), W(81), W(84)];
const Shake: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const h = HITS().map(F).filter((c) => f >= c && f < c + 8).pop();
  const a = h !== undefined ? interpolate(f - h, [0, 8], [18, 0], clamp) : 0;
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(f * 2.1) * a}px, ${Math.cos(f * 1.7) * a}px)` }}>{children}</AbsoluteFill>;
};
const Footage: React.FC = () => (
  <>
    {SHOTS.map((s, i) => (
      <Sequence key={i} from={F(s.a)} durationInFrames={F(s.b) - F(s.a) + 1} layout="none">
        <Clip s={s} idx={i} />
      </Sequence>
    ))}
  </>
);

/** film look: grain, vignette, letterbox, flash on every cut */
const FilmLook: React.FC = () => {
  const f = useCurrentFrame();
  const cut = SHOTS.map((s) => F(s.a)).filter((c) => c > 0 && f >= c && f < c + 5)[0];
  const flash = cut !== undefined ? interpolate(f - cut, [0, 4], [0.35, 0], clamp) : 0;
  const seed = f % 7;
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 35%, rgba(0,0,0,0.75) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 22%, transparent 60%, rgba(0,0,0,0.8) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.16, mixBlendMode: "overlay" }}>
        <svg width="100%" height="100%">
          <filter id={`g${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} /></filter>
          <rect width="100%" height="100%" filter={`url(#g${seed})`} />
        </svg>
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 120, background: "#000" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, background: "#000" }} />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash }} />
    </>
  );
};

// ---------------------------------------------------------------- typography
const Slam: React.FC<{ at: number; children: React.ReactNode; size?: number; color?: string; top: number; out?: number }> = ({ at, children, size = 150, color = "#FFFFFF", top, out }) => {
  const f = useCurrentFrame();
  if (f < F(at) - 1 || (out !== undefined && f >= F(out))) return null;
  const k = at <= 0 ? 1 : sp(f, F(at));
  const o = out !== undefined ? interpolate(f, [F(out) - 5, F(out)], [1, 0], clamp) : 1;
  return (
    <div style={{ position: "absolute", top, left: 50, right: 50, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 0.95, color, textTransform: "uppercase",
      letterSpacing: 1, textShadow: "0 8px 40px rgba(0,0,0,0.7)", opacity: Math.min(1, k * 2) * o, transform: `scale(${1.6 - 0.6 * k})` }}>
      {children}
    </div>
  );
};
/** chapter card: huge outlined numeral behind a lime label */
const Chapter: React.FC<{ n: string; at: number; out: number; label: string; sub?: string }> = ({ n, at, out, label, sub }) => {
  const f = useCurrentFrame();
  if (f < F(at) - 1 || f >= F(out)) return null;
  const k = sp(f, F(at), 16);
  const o = interpolate(f, [F(out) - 5, F(out)], [1, 0], clamp);
  const lineK = io(f, F(at) + 4, 10);
  return (
    <AbsoluteFill style={{ opacity: o }}>
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.55)", opacity: io(f, F(at), 6) }} />
    <div style={{ position: "absolute", top: 360, left: 0, right: 0 }}>
      <div style={{ textAlign: "center", fontFamily: DISPLAY, fontSize: 520, lineHeight: 0.85, color: "transparent", WebkitTextStroke: "4px rgba(255,255,255,0.85)",
        transform: `translateY(${(1 - k) * 80}px)`, opacity: Math.min(1, k * 2) }}>
        <Roll text={n} at={F(at)} dur={12} />
      </div>
      <div style={{ margin: "10px auto 0", width: 720 * lineK, height: 6, background: LIME }} />
      <div style={{ textAlign: "center", marginTop: 26, fontFamily: DISPLAY, fontSize: 120, color: LIME, textTransform: "uppercase", letterSpacing: 2,
        opacity: io(f, F(at) + 3, 8), transform: `translateY(${(1 - io(f, F(at) + 3, 8)) * 30}px)` }}>{label}</div>
      {sub ? <div style={{ textAlign: "center", marginTop: 6, fontFamily: IN, fontWeight: 700, fontSize: 44, color: "rgba(255,255,255,0.85)", opacity: io(f, F(at) + 8, 8) }}>{sub}</div> : null}
    </div>
    </AbsoluteFill>
  );
};
const Tag: React.FC<{ at: number; out: number; text: string; top: number; lime?: boolean; strike?: boolean }> = ({ at, out, text, top, lime, strike }) => {
  const f = useCurrentFrame();
  if (f < F(at) - 1 || f >= F(out)) return null;
  const k = sp(f, F(at), 15);
  const o = interpolate(f, [F(out) - 5, F(out)], [1, 0], clamp);
  const st = io(f, F(at) + 8, 8);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ position: "relative", background: lime ? LIME : "rgba(0,0,0,0.6)", color: lime ? "#111" : "#fff", border: lime ? "none" : "2px solid rgba(255,255,255,0.5)",
        fontFamily: DISPLAY, fontSize: 84, textTransform: "uppercase", padding: "8px 34px", letterSpacing: 2, transform: `translateY(${(1 - k) * 60}px) rotate(${lime ? -2 : 1}deg)`, opacity: Math.min(1, k * 2) }}>
        {text}
        {strike ? <div style={{ position: "absolute", left: -10, top: "52%", height: 10, width: `${st * 105}%`, background: "#FF3B3B" }} /> : null}
      </div>
    </div>
  );
};

const Story: React.FC = () => (
  <>
    {/* hook */}
    <Slam at={0} top={520} size={130} out={W(11)}>Bachpan se hi</Slam>
    <Slam at={W(3)} top={680} size={150} color={LIME} out={W(11)}>paise kamaane</Slam>
    <Slam at={W(7)} top={850} size={130} out={W(11)}>ka nasha</Slam>
    <Slam at={W(11)} top={470} size={560} color={LIME} out={W(18)}><Roll text="3" at={F(W(13))} dur={12} /></Slam>
    <Slam at={W(14)} top={1010} size={150} out={W(18)}>aadatein</Slam>
    {/* open loop on #3 */}
    <Tag at={W(18)} out={W(23)} text="#3 = sabse zaroori" top={640} lime />
    <Slam at={W(20)} top={820} size={110} out={W(23)}>end tak ruko</Slam>
    {/* 01 */}
    <Chapter n="01" at={W(23)} out={W(33)} label="Waqt" sub="faltu cheezon mein barbaad nahi" />
    <Tag at={W(33)} out={W(38)} text="gossip" top={700} strike />
    <Slam at={W(38)} top={660} size={130} out={W(43)}>nayi</Slam>
    <Slam at={W(40)} top={800} size={120} color={LIME} out={W(43)}>opportunities</Slam>
    {/* 02 */}
    <Chapter n="02" at={W(43)} out={W(52)} label="Sharam nahi" sub="koi bhi kaam karne mein" />
    <Slam at={W(52)} top={640} size={150} out={W(57)}>chhota</Slam>
    <Slam at={W(55)} top={800} size={150} out={W(57)}>ya bada</Slam>
    <Slam at={W(57)} top={460} size={100} out={W(64)}>woh dekhta hai:</Slam>
    <Tag at={W(60)} out={W(64)} text="+ kitna seekhega" top={620} />
    <Tag at={W(62)} out={W(64)} text="+ kitna kamaayega" top={780} lime />
    {/* 03 */}
    <Chapter n="03" at={W(64)} out={W(74)} label="Apne dum pe" sub="doosron pe depend nahi" />
    <Slam at={W(74)} top={560} size={110} out={END_AT}>sirf paise ka nahi...</Slam>
    <Slam at={W(81)} top={720} size={170} color={LIME} out={END_AT}>apne dum pe</Slam>
    <Slam at={W(84)} top={900} size={130} out={END_AT}>jeene ka nasha</Slam>
  </>
);

/** 3 progress ticks: which aadat we are on */
const Ticks: React.FC = () => {
  const f = useCurrentFrame();
  const starts = [W(23), W(43), W(64)];
  if (f < F(W(23)) || f >= F(END_AT)) return null;
  return (
    <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
      {starts.map((s, i) => {
        const on = f >= F(s);
        return <div key={i} style={{ width: 120, height: 10, background: on ? LIME : "rgba(255,255,255,0.3)", transform: `scaleX(${on ? 0.4 + 0.6 * io(f, F(s), 8) : 1})` }} />;
      })}
    </div>
  );
};

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  if (t >= END_AT) return null;
  const groups: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => { cur.push(i); if (/[.,!?…:]$/.test(w.word) || cur.length >= 3) { groups.push(cur); cur = []; } });
  if (cur.length) groups.push(cur);
  const gi = groups.findIndex((g, i) => words[g[0]].start - 0.04 <= t && t < (groups[i + 1] ? words[groups[i + 1][0]].start - 0.04 : words[g[g.length - 1]].end + 0.4));
  if (gi < 0) return null;
  const g = groups[gi];
  return (
    <div style={{ position: "absolute", top: 1360, left: 60, right: 60, textAlign: "center", fontFamily: IN, fontWeight: 800, fontSize: 54, textShadow: "0 4px 16px rgba(0,0,0,0.95)" }}>
      {g.map((i, n) => {
        const raw = words[i].word.replace(/[.,!?…:]+$/, "");
        const on = words[i].start <= t + 0.02;
        return <span key={i} style={{ marginLeft: n ? 14 : 0, color: !on ? "rgba(255,255,255,0.35)" : KEYS.test(raw) ? LIME : "#FFFFFF" }}>{raw}</span>;
      })}
    </div>
  );
};

const SFX: [number, string, number][] = [
  [0, "slam", 0.18], [W(7), "whoosh_fast", 0.1], [W(11), "slam", 0.2], [W(18), "rise", 0.14], [W(20), "slam", 0.16], [W(23), "slam", 0.2], [W(33), "whoosh_fast", 0.12], [W(38), "slam", 0.14],
  [W(43), "slam", 0.2], [W(52), "whoosh_fast", 0.12], [W(55), "slam", 0.14], [W(60), "slam", 0.14], [W(62), "slam", 0.16], [W(64), "slam", 0.2], [W(74), "rise", 0.14], [W(81), "slam", 0.2], [W(84), "slam", 0.16],
  [END_AT, "whoosh_deep", 0.1],
];
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/anthem-polly.wav" volume={0.19} total={durationInFrames} />
    {SFX.map(([t, n, v], i) => (
      <Sequence key={i} from={Math.max(0, F(t))} layout="none"><Audio src={staticFile(`sfx/sq/${n}.wav`)} volume={v} /></Sequence>
    ))}
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: "#000" }} />
    <Shake><Footage /></Shake>
    <FilmLook />
    <Shake><Story /></Shake>
    <Ticks />
    <Captions />
    <Sequence from={F(END_AT)} layout="none"><AbsoluteFill><PPEndGraphic /></AbsoluteFill></Sequence>
    <Sounds />
  </ReelFrame>
);
