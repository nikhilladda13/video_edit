// Reel "pp-25cr-loop" (Paisa Plot): ₹25 crore LOOP version (script approved 1 Jan 2027, gate PASS). Same math and look as pp-20kcrore,
// rebuilt as open loops: possible? -> shart? -> kitna? -> sirf 3.6 -> 21 crore kahan se? -> step-up -> asli 25? -> 2.4 -> CHART.
// Math (own calc, monthly 1%, SIP +15% each year): 24.7Cr; flat 3.56Cr; real 2.41Cr.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll } from "../../motion";
import { INK, LIME } from "../../paisaplot/Plot";
import { PPEndGraphic } from "../../paisaplot/EndGraphic";
import { FONTS, DISPLAY } from "../../fonts";
import words from "../../../public/reels/pp-25cr-loop/captions.words.json";

export const AUDIO = "reels/pp-25cr-loop/vo.wav";
const BR = FONTS.Bricolage;
const WW = words as { word: string; start: number; end: number }[];
const F = (s: number) => Math.round(s * 30);
const w = (i: number) => WW[i].start;
const END_AT = WW[WW.length - 1].end + 0.6;
export const durationInFrames = F(END_AT) + 70;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const GREY = "#8A8F98", RED = "#FF5A5A", WHITE = "#FFFFFF";

const T = {
  s20k: w(3), poss: w(6), hai: w(8), shart: w(11), p90: w(14), r3k: w(19), y40: w(22), kitna: w(24),
  q25: w(26), nahi: w(28), r36: w(30), q21: w(35), wahi: w(40), step: w(45), bas: w(47), from36: w(48), to25: w(53),
  asli: w(55), nahi2: w(62), infl: w(63), real: w(69), chart: w(71), comment: w(77), kw: w(79),
};
const SC = [0, w(8) - 0.05, w(19) - 0.06, w(26) - 0.06, w(32) - 0.06, w(42) - 0.06, w(55) - 0.06, w(71) - 0.06, END_AT];

// ---------- the math, month by month ----------
const series = (step: number) => {
  const out = [0];
  let bal = 0, p = 3000;
  for (let y = 0; y < 40; y++) {
    for (let m = 0; m < 12; m++) bal = (bal + p) * 1.01;
    out.push(bal);
    p *= 1 + step;
  }
  return out;
};
const STEP = series(0.15), FLAT = series(0);
const at = (arr: number[], yr: number) => {
  const i = Math.max(0, Math.min(39, Math.floor(yr)));
  return arr[i] + (arr[i + 1] - arr[i]) * (yr - i);
};
const fmt = (v: number) => (v >= 1e7 ? `₹${(v / 1e7).toFixed(v >= 1e8 ? 1 : 2)} Cr` : `₹${(v / 1e5).toFixed(1)} L`);

// ---------- stage (reference look, our colours: cream, ink, lime) ----------
const CREAM = "#F1EEE7", MUTE = "#8C8A84", LINE = "rgba(17,17,17,0.08)";
const MS = FONTS.Montserrat;
const Bg: React.FC = () => <AbsoluteFill style={{ background: CREAM }} />;
const Header: React.FC = () => null;
const Scene: React.FC<{ i: number; a?: number; b?: number; bg?: string; children: React.ReactNode }> = ({ i, a: a0, b: b0, bg, children }) => {
  const f = useCurrentFrame();
  const a = a0 ?? SC[i], b = b0 ?? SC[i + 1];
  if (f < F(a) || f >= F(b)) return null;
  const k = a === 0 ? 1 : io(f, F(a), 6);
  return <AbsoluteFill style={{ background: bg, transform: `translateY(${(1 - k) * 24}px)` }}>{children}</AbsoluteFill>;
};
const Lbl: React.FC<{ text: string; top: number; left?: number; size?: number; color?: string; at?: number }> = ({ text, top, left = 110, size = 46, color = MUTE, at = -1 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left, top, fontFamily: MS, fontWeight: 700, fontSize: size, color, opacity: at < 0 ? 1 : io(f, F(at), 6) }}>{text}</div>;
};
const Num: React.FC<{ text: string; at: number; top: number; left?: number; size?: number; color?: string }> = ({ text, at, top, left = 105, size = 190, color = INK }) => (
  <div style={{ position: "absolute", left, top, fontFamily: MS, fontWeight: 900, fontSize: size, lineHeight: 1, color, letterSpacing: -4 }}>
    <Roll text={text} at={F(at)} dur={14} />
  </div>
);
const Emoji: React.FC<{ name: string; size: number; style?: React.CSSProperties }> = ({ name, size, style }) => (
  <Img src={staticFile(`emoji/${name}`)} style={{ width: size, height: size, ...style }} />
);
// Full lime slam screen (the reference's green screen, in our lime).
const Slam: React.FC<{ top: string; big: string; small: string; at: number; foot?: string; footAt?: number }> = ({ top, big, small, at, foot, footAt }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: LIME }}>
      {top && <div style={{ position: "absolute", left: 110, top: 470, fontFamily: MS, fontWeight: 800, fontSize: 60, color: INK }}>{top}</div>}
      <div style={{ position: "absolute", left: 100, top: 550, fontFamily: MS, fontWeight: 900, fontSize: 330, lineHeight: 1, color: INK, letterSpacing: -10 }}><Roll text={big} at={F(at)} dur={16} /></div>
      <div style={{ position: "absolute", left: 110, top: 880, fontFamily: MS, fontWeight: 900, fontSize: 180, lineHeight: 1, color: "rgba(17,17,17,0.55)", opacity: at === 0 ? 1 : io(f, F(at) + 4, 6) }}>{small}</div>
      {foot && <><div style={{ position: "absolute", left: 110, top: 1110, width: 860, height: 3, background: "rgba(17,17,17,0.25)" }} />
      <div style={{ position: "absolute", left: 110, top: 1140, fontFamily: MS, fontWeight: 700, fontSize: 52, color: INK, opacity: io(f, footAt !== undefined ? F(footAt) - 2 : F(at) + 8, 6) }}>{foot}</div></>}
    </AbsoluteFill>
  );
};

// ---------- scenes ----------
const S0: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene i={0}>
      <Slam top="" big="₹25" small="Crore" at={0} foot="tumhari ₹20,000 salary se?" footAt={T.s20k} />
      <div style={{ position: "absolute", left: 110, top: 1240, opacity: pop(f, F(T.poss), 10), transform: `scale(${0.7 + 0.3 * pop(f, F(T.poss), 10)})`, transformOrigin: "left center", display: "flex", alignItems: "center", gap: 16, fontFamily: MS, fontWeight: 900, fontSize: 70, color: INK, background: CREAM, borderRadius: 20, padding: "6px 26px" }}>
        <Emoji name="thinking.png" size={70} />possible hai?
      </div>
    </Scene>
  );
};
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const lock = pop(f, F(T.shart), 10);
  return (
    <Scene i={1}>
      <div style={{ position: "absolute", left: 110, top: 330, display: "flex", alignItems: "center", gap: 20, fontFamily: MS, fontWeight: 900, fontSize: 130, color: INK, transform: `scale(${0.7 + 0.3 * pop(f, F(T.hai), 10)})`, transformOrigin: "left center" }}>
        <Emoji name="check-mark-button-160.png" size={130} />Hai.
      </div>
      <Emoji name="locked.png" size={230} style={{ position: "absolute", left: 110, top: 600, opacity: lock, transform: `scale(${0.5 + 0.5 * lock}) rotate(${(1 - lock) * -20}deg)` }} />
      <div style={{ position: "absolute", left: 110, top: 860, fontFamily: MS, fontWeight: 900, fontSize: 110, lineHeight: 1.05, color: INK, opacity: io(f, F(T.shart), 6) }}>Par ek<br /><span style={{ background: LIME, padding: "0 14px" }}>shart</span></div>
      <div style={{ position: "absolute", left: 110, top: 1130, display: "flex", alignItems: "baseline", gap: 18, opacity: io(f, F(T.p90) - 2, 6) }}>
        <span style={{ fontFamily: MS, fontWeight: 900, fontSize: 110, color: RED, letterSpacing: -3 }}><Roll text="90%" at={F(T.p90)} dur={12} /></span>
        <span style={{ fontFamily: MS, fontWeight: 800, fontSize: 52, color: INK }}>log tod dete hain</span>
      </div>
    </Scene>
  );
};
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const g = (k: number) => Math.min(1, Math.max(0, (t - T.y40 - k * 0.06) * 2.5));
  return (
    <Scene i={2}>
      <Lbl text="Har mahine SIP" top={300} />
      <div style={{ opacity: io(f, F(T.r3k) - 3, 4) }}><Num text="₹3,000" at={T.r3k} top={360} size={190} /></div>
      <div style={{ position: "absolute", left: 110, top: 590, fontFamily: MS, fontWeight: 800, fontSize: 46, color: INK, opacity: io(f, F(T.r3k) + 8, 6) }}>Return: <span style={{ background: LIME, padding: "0 10px" }}>12% saal</span> <span style={{ color: MUTE, fontWeight: 700, fontSize: 36 }}>(maan ke)</span></div>
      <div style={{ position: "absolute", left: 110, top: 690, fontFamily: MS, fontWeight: 900, fontSize: 90, color: INK, opacity: io(f, F(T.y40), 6) }}><Roll text="40 saal" at={F(T.y40)} dur={12} /></div>
      {Array.from({ length: 10 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 110 + k * 88, top: 1250 - 330 * g(k), width: 70, height: 330 * g(k), borderRadius: 14, background: INK }} />
      ))}
      <div style={{ position: "absolute", right: 110, top: 700, fontFamily: MS, fontWeight: 900, fontSize: 200, color: LIME, WebkitTextStroke: `6px ${INK}`, opacity: pop(f, F(T.kitna), 10), transform: `scale(${0.5 + 0.5 * pop(f, F(T.kitna), 10)})` }}>?</div>
    </Scene>
  );
};
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const no = io(f, F(T.nahi), 8);
  const g = io(f, F(T.r36) - 4, 16);
  return (
    <Scene i={3}>
      <Lbl text="40 saal baad" top={300} />
      <div style={{ position: "absolute", left: 105, top: 360, fontFamily: MS, fontWeight: 900, fontSize: 135, lineHeight: 1, color: no > 0.5 ? MUTE : INK, letterSpacing: -4 }}>
        <Roll text="₹25 Crore?" at={F(T.q25)} dur={12} />
        <div style={{ position: "absolute", left: 0, top: 62, height: 14, width: `${no * 100}%`, background: RED, borderRadius: 7 }} />
      </div>
      <Emoji name="prohibited.png" size={120} style={{ position: "absolute", right: 110, top: 500, opacity: no, transform: `scale(${0.5 + 0.5 * pop(f, F(T.nahi), 10)})` }} />
      <div style={{ position: "absolute", left: 110, top: 640, fontFamily: MS, fontWeight: 700, fontSize: 52, color: MUTE, opacity: io(f, F(T.r36) - 6, 6) }}>sirf</div>
      <div style={{ position: "absolute", left: 105, top: 710, fontFamily: MS, fontWeight: 900, fontSize: 150, lineHeight: 1, color: INK, letterSpacing: -4, opacity: io(f, F(T.r36) - 2, 4) }}><span style={{ background: LIME, padding: "0 14px" }}><Roll text="₹3.6 Crore" at={F(T.r36)} dur={14} /></span></div>
      <div style={{ position: "absolute", left: 150, top: 1250 - 90 * g, width: 340, height: 90 * g, borderRadius: 24, background: INK }} />
      <div style={{ position: "absolute", left: 590, top: 1250 - 330, width: 340, height: 330, borderRadius: 24, border: `5px dashed ${MUTE}`, opacity: no }} />
      <Lbl text="bina badhaye" top={1272} left={150} size={38} at={T.r36} />
      <Lbl text="₹25 crore ka sapna" top={1272} left={590} size={38} at={T.nahi} />
    </Scene>
  );
};
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const gap = io(f, F(SC[4]), 14);
  return (
    <Scene i={4}>
      <Lbl text="Toh baaki ke..." top={300} size={60} color={INK} at={SC[4]} />
      <div style={{ position: "absolute", left: 105, top: 360, fontFamily: MS, fontWeight: 900, fontSize: 165, lineHeight: 1, color: RED, letterSpacing: -4, opacity: io(f, F(T.q21) - 3, 4) }}><Roll text="₹21 Crore" at={F(T.q21)} dur={14} /></div>
      <div style={{ position: "absolute", left: 110, top: 600, fontFamily: MS, fontWeight: 900, fontSize: 90, color: INK, opacity: io(f, F(T.q21) + 10, 6) }}>kahan se aaye?</div>
      <div style={{ position: "absolute", left: 590, top: 1250 - 90, width: 340, height: 90, borderRadius: 24, background: INK }} />
      <div style={{ position: "absolute", left: 590, top: 1250 - 90 - 190 * gap - 80, width: 340, textAlign: "center", fontFamily: MS, fontWeight: 900, fontSize: 130, color: RED, opacity: gap }}>?</div>
      <div style={{ position: "absolute", left: 590, top: 1250 - 90 - 380 * gap, width: 340, height: 380 * gap, borderRadius: 24, border: `6px dashed ${RED}`, background: "rgba(255,90,90,0.12)" }} />
      <div style={{ position: "absolute", left: 150, top: 900, display: "flex", alignItems: "center", gap: 18, opacity: pop(f, F(T.wahi), 10), transform: `scale(${0.6 + 0.4 * pop(f, F(T.wahi), 10)})`, transformOrigin: "left center" }}>
        <Emoji name="shushing-face-160.png" size={110} />
        <span style={{ fontFamily: MS, fontWeight: 900, fontSize: 64, color: INK, background: LIME, padding: "0 14px", borderRadius: 12 }}>wahi shart</span>
      </div>
    </Scene>
  );
};
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const stairs = io(f, F(SC[5]), 30);
  const grow = interpolate(t, [T.from36, T.to25], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const v = 3.6 + (24.7 - 3.6) * grow;
  const slam = t >= T.to25 - 0.1;
  if (slam) return <Scene i={5} a={T.to25 - 0.1}><Slam top="har saal SIP +15%" big="₹25" small="Crore" at={T.to25 - 0.1} foot="lagbhag ₹24.7 crore" /></Scene>;
  return (
    <Scene i={5}>
      <Lbl text="Har saal SIP badhao" top={300} />
      <div style={{ opacity: io(f, F(T.step) - 3, 4) }}><Num text="+15%" at={T.step} top={360} size={210} /></div>
      <div style={{ position: "absolute", left: 110, top: 600, fontFamily: MS, fontWeight: 900, fontSize: 70, color: INK, opacity: pop(f, F(T.bas), 10) }}>Bas.</div>
      <div style={{ position: "absolute", left: 105, top: 700, fontFamily: MS, fontWeight: 900, fontSize: 150, lineHeight: 1, color: INK, letterSpacing: -3, opacity: io(f, F(T.from36) - 4, 6) }}>₹{v.toFixed(1)} Cr</div>
      {Array.from({ length: 8 }, (_, k) => {
        const h = (70 + 45 * Math.pow(1.32, k)) * stairs;
        return <div key={k} style={{ position: "absolute", left: 110 + k * 110, top: 1250 - Math.min(330, h), width: 92, height: Math.min(330, h), borderRadius: 16, background: k === 7 ? INK : k > 3 ? "#9CA63A" : LIME }} />;
      })}
    </Scene>
  );
};
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = interpolate(f, [F(T.infl), F(T.real) + 6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Scene i={6}>
      <div style={{ position: "absolute", left: 110, top: 300, display: "flex", alignItems: "center", gap: 18 }}>
        <Emoji name="thinking.png" size={90} />
        <span style={{ fontFamily: MS, fontWeight: 900, fontSize: 66, color: INK }}>Asli ₹25 crore?</span>
      </div>
      <Emoji name="prohibited.png" size={110} style={{ position: "absolute", right: 110, top: 290, opacity: pop(f, F(T.nahi2), 10) }} />
      <div style={{ position: "absolute", left: 110, top: 440, fontFamily: MS, fontWeight: 800, fontSize: 54, color: CREAM, background: INK, borderRadius: 14, padding: "4px 20px", opacity: io(f, F(T.infl), 6) }}>Mehngai: 6% saal</div>
      <Lbl text="40 saal baad ke" top={600} />
      <div style={{ position: "absolute", left: 105, top: 660, fontFamily: MS, fontWeight: 900, fontSize: 155 - 50 * shrink, lineHeight: 1, color: shrink > 0.5 ? MUTE : INK, textDecoration: shrink > 0.9 ? "line-through" : undefined }}>₹25 Crore</div>
      <div style={{ position: "absolute", left: 110, top: 900, width: 860, opacity: io(f, F(T.real) - 2, 5) }}>
        <div style={{ fontFamily: MS, fontWeight: 700, fontSize: 46, color: MUTE }}>aaj ki keemat mein, sirf</div>
        <div style={{ fontFamily: MS, fontWeight: 900, fontSize: 145, lineHeight: 1.1, color: INK, letterSpacing: -3 }}><span style={{ background: LIME, padding: "0 14px" }}><Roll text="₹2.4 Crore" at={F(T.real)} dur={14} /></span></div>
      </div>
    </Scene>
  );
};
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const k = pop(f, F(SC[7]), 12);
  const rows = [[1, "₹3,000"], [5, "₹5,247"], [10, "₹10,554"], [20, "₹42,695"], [30, "₹1.73 L"], [40, "₹6.99 L"]];
  return (
    <Scene i={7}>
      <div style={{ position: "absolute", left: 110, top: 300, width: 860, borderRadius: 34, background: "#FFFFFF", padding: "30px 40px", boxShadow: "0 20px 60px rgba(0,0,0,0.12)", transform: `scale(${0.85 + 0.15 * k})`, opacity: k }}>
        <div style={{ fontFamily: MS, fontWeight: 900, fontSize: 50, color: INK }}>₹25 crore wala SIP chart</div>
        {rows.map(([y, v], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", borderTop: `3px solid ${LINE}`, marginTop: 14, paddingTop: 12, fontFamily: MS, fontWeight: 800, fontSize: 42, color: INK, filter: i > 2 ? "blur(7px)" : undefined }}>
            <span>saal {y}</span><span>{v}/mahina</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 110, top: 1010, display: "flex", alignItems: "center", gap: 18, background: INK, borderRadius: 50, padding: "18px 36px", opacity: pop(f, F(T.comment), 10) }}>
        <Emoji name="speech-balloon.png" size={64} />
        <span style={{ fontFamily: MS, fontWeight: 900, fontSize: 54, color: CREAM }}>Comment karo <span style={{ color: INK, background: LIME, padding: "0 12px", borderRadius: 10 }}>CHART</span></span>
      </div>
      <div style={{ position: "absolute", left: 110, top: 1150, display: "flex", alignItems: "center", gap: 16, opacity: pop(f, F(T.kw) + 6, 10) }}>
        <Emoji name="incoming-envelope-160.png" size={72} />
        <span style={{ fontFamily: MS, fontWeight: 800, fontSize: 52, color: INK }}>DM mein bhej denge</span>
      </div>
    </Scene>
  );
};

// ---------- captions ----------
type Chunk = { text: string[]; starts: number[]; s: number; e: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: Chunk | null = null;
  WW.forEach((w, i) => {
    if (!cur) cur = { text: [], starts: [], s: w.start, e: w.end };
    cur.text.push(w.word); cur.starts.push(w.start); cur.e = w.end;
    if (/[.,!?:]$/.test(w.word) || cur.text.length >= 4 || i === WW.length - 1) { out.push(cur); cur = null; }
  });
  out.forEach((c, i) => { c.e = i < out.length - 1 ? out[i + 1].s : END_AT; });
  return out;
})();
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const c = CHUNKS.find((x) => t >= x.s && t < x.e);
  if (!c || t >= END_AT) return null;
  return (
    <div style={{ position: "absolute", left: 90, width: 900, top: 1410, display: "flex", justifyContent: "center", zIndex: 50, opacity: io(f, F(c.s), 3) }}>
      <div style={{ background: "#FFFFFF", borderRadius: 20, padding: "10px 26px", boxShadow: "0 8px 24px rgba(0,0,0,0.10)", fontFamily: FONTS.Montserrat, fontWeight: 800, fontSize: 44, color: INK, textAlign: "center" }}>
        {c.text.map((w, i) => (
          <span key={i} style={{ color: t >= c.starts[i] ? INK : "rgba(17,17,17,0.35)", background: t >= c.starts[i] && /[₹\d]/.test(w) ? LIME : undefined, borderRadius: 6, marginRight: 11 }}>{w.replace(/[.,]$/, "")}</span>
        ))}
      </div>
    </div>
  );
};
const Note: React.FC = () => (
  <div style={{ position: "absolute", top: 1500, left: 0, width: 1080, textAlign: "center", fontFamily: BR, fontWeight: 500, fontSize: 18, color: "rgba(17,17,17,0.45)", zIndex: 40 }}>12% saalana maan ke, guarantee nahi · mehngai 6% maan ke · information only, not financial advice</div>
);

const SFX: [number, string, number][] = [
  [0, "whoosh_deep", 0.1], [0.2, "slam", 0.1], [T.poss, "pop", 0.08],
  [SC[1], "whoosh_fast", 0.08], [T.hai, "pop", 0.08], [T.shart, "marker", 0.08], [T.p90, "tick", 0.08],
  [SC[2], "whoosh_fast", 0.08], [T.r3k, "pop", 0.08], [T.y40, "rise", 0.08], [T.kitna, "pop", 0.08],
  [SC[3], "whoosh_fast", 0.08], [T.q25, "rise", 0.08], [T.nahi, "glitch_short", 0.08], [T.r36, "slam", 0.09],
  [SC[4], "whoosh_soft", 0.07], [T.q21, "slam", 0.09], [T.wahi, "pop", 0.08],
  [SC[5], "whoosh_fast", 0.08], [T.step, "rise", 0.08], [T.bas, "click", 0.08], [T.from36, "rise", 0.08], [T.to25, "slam", 0.11],
  [SC[6], "whoosh_soft", 0.07], [T.nahi2, "glitch_short", 0.07], [T.infl, "pen", 0.07], [T.real, "slam", 0.09],
  [SC[7], "swipe", 0.08], [T.comment, "pop", 0.08], [T.kw, "key_2", 0.09], [END_AT, "whoosh_deep", 0.09],
];
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.07} total={durationInFrames} />
    {SFX.map(([t, n, v], i) => (
      <Sequence key={i} from={Math.max(0, F(t))} layout="none"><Audio src={staticFile(`sfx/sq/${n}.wav`)} volume={v} /></Sequence>
    ))}
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Bg />
    <Header />
    <S0 /><S1 /><S2 /><S3 /><S4 /><S5 /><S6 /><S7 />
    <Captions />
    <Note />
    <Sequence from={F(END_AT)} layout="none"><AbsoluteFill><PPEndGraphic /></AbsoluteFill></Sequence>
    <Sounds />
  </ReelFrame>
);
