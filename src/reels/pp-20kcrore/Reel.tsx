// Reel "pp-20kcrore" (Paisa Plot): ₹20,000 salary se ₹25 crore? Step-up SIP + the inflation truth. Script v2 approved 31 Dec 2026.
// Reference: DhRr1EvBR5h (same idea and hook shape, our own words, math and visuals; risky small-cap advice dropped).
// Format: "zoom-out growth chart": ink stage, one lime line drawing itself while the y-axis rescales at every milestone
// (10 / 20 / 30 / 40 saal), then a grey no-step-up line, then the inflation shrink, then the CHART comment CTA.
// Math (own calc, monthly 1%, SIP +15% each year): 12.4L / 90.8L / 5.02Cr / 24.7Cr; flat 3.56Cr; yr-40 SIP 6.99L; real 2.41Cr.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll } from "../../motion";
import { INK, LIME } from "../../paisaplot/Plot";
import { PPEndGraphic } from "../../paisaplot/EndGraphic";
import { FONTS, DISPLAY } from "../../fonts";
import words from "../../../public/reels/pp-20kcrore/captions.words.json";

export const AUDIO = "reels/pp-20kcrore/vo.wav";
const BR = FONTS.Bricolage;
const WW = words as { word: string; start: number; end: number }[];
const F = (s: number) => Math.round(s * 30);
const END_AT = 56.5;
export const durationInFrames = F(END_AT) + 70;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const GREY = "#8A8F98", RED = "#FF5A5A", WHITE = "#FFFFFF";

// Spoken moments (s, after the 1.10 tempo), from voice.words.json.
const T = {
  s20k: 1.0, cr25: 3.0, kaise: 4.9, sach: 7.0, r3k: 11.7, sip: 13.8, ret: 14.7, step: 17.3,
  y10: 20.4, y20: 22.5, y30: 24.8, y40: 28.0, hero: 29.7, flat: 30.7, flatv: 34.1,
  sach2: 35.5, infl: 36.2, real: 41.0, sip7: 44.2, salary: 46.1, from3k: 48.2, real2: 49.5, comp: 51.4,
  chart: 53.2, comment: 53.9, kw: 54.7, dm: 55.5,
};
const SC = [0, 6.3, 8.6, 19.3, 35.0, 42.05, 47.0, 51.9, END_AT];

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

// ---------- stage ----------
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0C0F", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)", backgroundSize: "60px 60px", transform: `translateY(${(f * 0.4) % 60}px)` }} />
      <div style={{ position: "absolute", left: -300, top: 200 + Math.sin(f / 50) * 60, width: 1100, height: 1100, borderRadius: "50%", background: `radial-gradient(circle, ${LIME}22 0%, transparent 65%)` }} />
    </AbsoluteFill>
  );
};
const Header: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= F(END_AT)) return null;
  return (
  <div style={{ position: "absolute", top: 240, left: 0, width: 1080, display: "flex", justifyContent: "center", zIndex: 30 }}>
    <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 30, color: INK, background: LIME, borderRadius: 30, padding: "8px 24px" }}>₹20,000 salary → ₹25 crore?</div>
  </div>
  );
};
const Scene: React.FC<{ i: number; to?: number; children: React.ReactNode }> = ({ i, to, children }) => {
  const f = useCurrentFrame();
  const a = SC[i], b = to ?? SC[i + 1];
  if (f < F(a) || f >= F(b)) return null;
  const k = i === 0 ? 1 : io(f, F(a), 5);
  const out = 1 - io(f, F(b) - 4, 4);
  return <AbsoluteFill style={{ opacity: out, transform: `translateY(${(1 - k) * 30}px)` }}>{children}</AbsoluteFill>;
};
const Big: React.FC<{ text: string; at: number; size?: number; color?: string; top: number }> = ({ text, at, size = 200, color = WHITE, top }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color, opacity: at <= 0 ? 1 : io(f, F(at) - 1, 3) }}>
      <Roll text={text} at={F(at)} dur={16} />
    </div>
  );
};
const Label: React.FC<{ text: string; at: number; top: number; color?: string; size?: number; bg?: string; fg?: string }> = ({ text, at, top, color = WHITE, size = 52, bg, fg }) => {
  const f = useCurrentFrame();
  const k = pop(f, F(at), 10);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${0.7 + 0.3 * k})` }}>
      <div style={{ fontFamily: BR, fontWeight: 800, fontSize: size, color: fg ?? color, background: bg, borderRadius: 22, padding: bg ? "10px 28px" : 0, textAlign: "center" }}>{text}</div>
    </div>
  );
};

// ---------- scenes ----------
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const arrow = io(f, F(T.cr25) - 6, 10);
  return (
    <Scene i={0}>
      <div style={{ position: "absolute", left: 140, top: 380, width: 800, borderRadius: 34, background: "#16181D", border: "2px solid rgba(255,255,255,0.12)", padding: "26px 40px" }}>
        <div style={{ fontFamily: BR, fontWeight: 700, fontSize: 32, color: GREY }}>SALARY CREDITED</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 150, color: WHITE, lineHeight: 1.05 }}><Roll text="₹20,000" at={0} dur={16} /></div>
      </div>
      <div style={{ position: "absolute", left: 510, top: 680, width: 60, height: 140 * arrow, background: LIME, borderRadius: 30 }} />
      <Big text="₹25 CRORE" at={T.cr25} size={210} color={LIME} top={860} />
      <Label text="kaise? 👇" at={T.kaise} top={1110} size={64} />
    </Scene>
  );
};
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene i={1}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.55)" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 560, textAlign: "center", fontSize: 200, opacity: io(f, F(SC[1]), 6) }}>🤫</div>
      <Label text="end mein ek SACH" at={T.sach - 0.3} top={860} size={84} />
      <Label text="jo koi nahi batata" at={T.sach + 0.6} top={990} size={56} color={GREY} />
    </Scene>
  );
};
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const left = interpolate(f, [F(9.2), F(T.r3k)], [20000, 3000], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const barW = (left / 20000) * 800;
  const stairs = io(f, F(T.step), 18);
  return (
    <Scene i={2}>
      <div style={{ position: "absolute", left: 140, top: 360, fontFamily: BR, fontWeight: 700, fontSize: 34, color: GREY }}>kharche ke baad</div>
      <div style={{ position: "absolute", left: 140, top: 410, width: 800, height: 90, borderRadius: 20, background: "#1C1F25" }} />
      <div style={{ position: "absolute", left: 140, top: 410, width: barW, height: 90, borderRadius: 20, background: LIME }} />
      <div style={{ position: "absolute", left: 140, top: 520, fontFamily: DISPLAY, fontSize: 120, color: WHITE }}>₹{Math.round(left).toLocaleString("en-IN")}</div>
      {/* SIP card */}
      <div style={{ position: "absolute", left: 140, top: 700, width: 800, borderRadius: 30, border: `4px solid ${LIME}`, padding: "20px 34px", opacity: pop(f, F(T.sip) - 8, 10) }}>
        <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 54, color: WHITE }}>SIP: ₹3,000 / mahina</div>
        <div style={{ fontFamily: BR, fontWeight: 700, fontSize: 40, color: LIME, marginTop: 6, opacity: io(f, F(T.ret) - 2, 5) }}>12% saal ka return (maan ke)</div>
      </div>
      {/* step-up stairs */}
      <div style={{ position: "absolute", left: 140, top: 1300 - 330, width: 800, height: 330, opacity: io(f, F(T.step) - 4, 5) }}>
        {Array.from({ length: 8 }, (_, i) => {
          const h = 40 * Math.pow(1.15, i * 1.6) * stairs;
          return <div key={i} style={{ position: "absolute", left: i * 100, bottom: 0, width: 80, height: Math.min(310, h), borderRadius: 12, background: i === 7 ? LIME : "rgba(216,255,62,0.45)" }} />;
        })}
      </div>
      <Label text="+15% har saal" at={T.step} top={890} size={70} bg={LIME} fg={INK} />
    </Scene>
  );
};

// growth chart (S3 + flat line), rescaling y-axis
const CH = { x: 130, y: 470, w: 820, h: 760 };
const yrAt = (t: number) => interpolate(t, [18.9, T.y10, T.y20, T.y30, T.y40], [0, 10, 20, 30, 40], { ...clamp, easing: Easing.linear });
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const yr = yrAt(t);
  // y max rescales (log-smooth) so every milestone fills the chart
  const lmax = interpolate(yr, [0, 10, 20, 30, 40], [Math.log(14e5), Math.log(14e5), Math.log(100e5), Math.log(5.6e7), Math.log(2.7e8)], clamp);
  const ymax = Math.exp(lmax);
  const px = (y: number) => CH.x + (y / 40) * CH.w;
  const py = (v: number) => CH.y + CH.h - Math.min(1.05, v / ymax) * CH.h;
  const path = (arr: number[], upto: number) => {
    const pts: string[] = [];
    for (let s = 0; s <= upto * 4; s++) { const y = s / 4; pts.push(`${px(y).toFixed(1)},${py(at(arr, y)).toFixed(1)}`); }
    pts.push(`${px(upto).toFixed(1)},${py(at(arr, upto)).toFixed(1)}`);
    return "M" + pts.join(" L");
  };
  const flatYr = interpolate(t, [T.flat, T.flatv], [0, 40], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tipV = at(STEP, yr);
  const miles: [number, number][] = [[10, T.y10], [20, T.y20], [30, T.y30], [40, T.y40]];
  const ticks = [0.25, 0.5, 0.75, 1].map((k) => k * ymax);
  return (
    <Scene i={3}>
      {/* counter */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 320, textAlign: "center" }}>
        <div style={{ fontFamily: BR, fontWeight: 700, fontSize: 34, color: GREY }}>{Math.round(yr)} saal baad</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 130, color: LIME, lineHeight: 1 }}>{fmt(tipV)}</div>
      </div>
      {/* axes */}
      {ticks.map((v, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: CH.x, top: py(v), width: CH.w, height: 2, background: "rgba(255,255,255,0.08)" }} />
          <div style={{ position: "absolute", left: CH.x + CH.w - 200, top: py(v) - 34, width: 200, textAlign: "right", fontFamily: BR, fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,0.35)" }}>{fmt(v)}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: CH.x, top: CH.y + CH.h, width: CH.w, height: 3, background: "rgba(255,255,255,0.3)" }} />
      {[0, 10, 20, 30, 40].map((y) => (
        <div key={y} style={{ position: "absolute", left: px(y) - 40, top: CH.y + CH.h + 14, width: 80, textAlign: "center", fontFamily: BR, fontWeight: 800, fontSize: 28, color: yr >= y ? WHITE : "rgba(255,255,255,0.3)" }}>{y}y</div>
      ))}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {t >= T.flat && <path d={path(FLAT, flatYr)} fill="none" stroke={GREY} strokeWidth={8} strokeLinecap="round" strokeDasharray="2 16" />}
        <path d={path(STEP, Math.max(0.01, yr))} fill="none" stroke={LIME} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 14px ${LIME}88)` }} />
        <circle cx={px(yr)} cy={py(tipV)} r={16} fill={LIME} />
      </svg>
      {/* milestone chips */}
      {miles.map(([y, a]) => {
        const k = pop(f, F(a), 10);
        const fade = y < 40 ? 1 - io(f, F(a) + 30, 8) : 1;
        return (
          <div key={y} style={{ position: "absolute", left: 140, width: 800, top: 1300, display: "flex", justifyContent: "center", opacity: k * fade, transform: `scale(${0.7 + 0.3 * k})` }}>
            <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 56, color: INK, background: LIME, borderRadius: 20, padding: "8px 26px" }}>{y} saal: {y === 10 ? "₹12 lakh" : y === 20 ? "₹91 lakh" : y === 30 ? "₹5 crore" : "₹25 crore!"}</div>
          </div>
        );
      })}
      {/* step-up vs flat labels */}
      <div style={{ position: "absolute", left: 160, top: 560, opacity: pop(f, F(T.hero), 10) }}>
        <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 44, color: LIME }}>● step-up: ₹25 Cr</div>
        <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 44, color: GREY, marginTop: 8, opacity: io(f, F(T.flatv) - 6, 6) }}>● bina step-up: ₹3.6 Cr</div>
      </div>
      <Label text="ASLI HERO = STEP-UP" at={T.hero} top={1300} size={60} bg={WHITE} fg={INK} />
    </Scene>
  );
};
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = interpolate(f, [F(39.2), F(T.real) + 6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const size = 210 - 70 * shrink;
  return (
    <Scene i={4}>
      <Label text="🤫 ab wo SACH" at={SC[4]} top={360} size={64} />
      <Label text="mehngai 6% saal" at={T.infl} top={480} size={54} bg={RED} fg={WHITE} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 700, textAlign: "center", fontFamily: BR, fontWeight: 700, fontSize: 38, color: GREY }}>40 saal baad ke</div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 760, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color: shrink > 0.5 ? GREY : LIME, textDecoration: shrink > 0.9 ? "line-through" : undefined, opacity: 1 }}>₹25 CRORE</div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1000, textAlign: "center", opacity: io(f, F(T.real) - 2, 5) }}>
        <div style={{ fontFamily: BR, fontWeight: 700, fontSize: 40, color: WHITE }}>aaj ki keemat mein</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 200, color: WHITE, lineHeight: 1.05 }}><Roll text="₹2.4 CRORE" at={F(T.real)} dur={14} /></div>
      </div>
    </Scene>
  );
};
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const g = io(f, F(T.sip7) - 4, 18);
  return (
    <Scene i={5}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 340, textAlign: "center", fontFamily: BR, fontWeight: 800, fontSize: 52, color: WHITE }}>tumhari mahine ki SIP</div>
      <div style={{ position: "absolute", left: 200, top: 1180, width: 220, height: 14, background: LIME, borderRadius: 7 }} />
      <div style={{ position: "absolute", left: 200, top: 1210, width: 220, textAlign: "center", fontFamily: BR, fontWeight: 800, fontSize: 40, color: WHITE }}>saal 1<br /><span style={{ color: LIME }}>₹3,000</span></div>
      <div style={{ position: "absolute", left: 660, top: 1194 - 700 * g, width: 220, height: 700 * g, background: LIME, borderRadius: 18 }} />
      <div style={{ position: "absolute", left: 600, top: 1210, width: 340, textAlign: "center", fontFamily: BR, fontWeight: 800, fontSize: 40, color: WHITE }}>saal 40<br /><span style={{ color: LIME }}><Roll text="₹7 lakh" at={F(T.sip7)} dur={14} /></span></div>
      <Label text="salary bhi badhani padegi 💼" at={T.salary} top={460} size={50} bg={WHITE} fg={INK} />
    </Scene>
  );
};
const S6: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene i={6}>
      <Big text="₹3,000" at={SC[6] + 0.04} size={170} top={440} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 640, textAlign: "center", fontFamily: DISPLAY, fontSize: 120, color: LIME, opacity: io(f, F(T.from3k) + 10, 6) }}>↓</div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 790, textAlign: "center", opacity: io(f, F(T.real2) - 2, 5) }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 190, color: LIME, lineHeight: 1 }}><Roll text="₹2.4 CRORE" at={F(T.real2)} dur={14} /></div>
        <div style={{ fontFamily: BR, fontWeight: 700, fontSize: 40, color: WHITE, marginTop: 8 }}>aaj ki keemat mein</div>
      </div>
      <Label text="YAHI HAI COMPOUNDING" at={T.comp} top={1150} size={64} bg={LIME} fg={INK} />
    </Scene>
  );
};
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const k = pop(f, F(SC[7]), 12);
  const rows = [[1, "₹3,000"], [5, "₹5,247"], [10, "₹10,554"], [20, "₹42,695"], [30, "₹1.73 L"], [40, "₹6.99 L"]];
  return (
    <Scene i={7}>
      <div style={{ position: "absolute", left: 190, top: 360, width: 700, borderRadius: 30, background: LIME, padding: "26px 34px", transform: `rotate(-2deg) scale(${0.8 + 0.2 * k})`, opacity: k, boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
        <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 44, color: INK }}>Step-up SIP chart</div>
        {rows.map(([y, v], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", borderTop: "3px solid rgba(17,17,17,0.2)", marginTop: 12, paddingTop: 10, fontFamily: BR, fontWeight: 800, fontSize: 38, color: INK, filter: i > 2 ? "blur(6px)" : undefined }}>
            <span>saal {y}</span><span>{v}/mahina</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1040, display: "flex", justifyContent: "center", opacity: pop(f, F(T.comment), 10) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, background: WHITE, borderRadius: 50, padding: "16px 34px" }}>
          <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 56, height: 56 }} />
          <span style={{ fontFamily: BR, fontWeight: 800, fontSize: 50, color: INK }}>comment karo <span style={{ background: LIME, padding: "0 12px", borderRadius: 10 }}>CHART</span></span>
        </div>
      </div>
      <Label text="📩 DM mein bhej denge" at={T.dm} top={1170} size={50} />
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
      <div style={{ background: "rgba(0,0,0,0.75)", borderRadius: 20, padding: "8px 22px", fontFamily: BR, fontWeight: 800, fontSize: 44, color: WHITE, textAlign: "center" }}>
        {c.text.map((w, i) => (
          <span key={i} style={{ color: t >= c.starts[i] ? (/[₹\d]/.test(w) ? LIME : WHITE) : "rgba(255,255,255,0.4)", marginRight: 11 }}>{w.replace(/[.,]$/, "")}</span>
        ))}
      </div>
    </div>
  );
};
const Note: React.FC = () => (
  <div style={{ position: "absolute", top: 1490, left: 0, width: 1080, textAlign: "center", fontFamily: BR, fontWeight: 500, fontSize: 18, color: "rgba(255,255,255,0.5)", zIndex: 40 }}>12% saalana maan ke, guarantee nahi · mehngai 6% maan ke · information only, not financial advice</div>
);

const SFX: [number, string, number][] = [
  [0, "whoosh_deep", 0.1], [T.cr25, "slam", 0.1], [T.kaise, "pop", 0.08], [SC[1], "whoosh_soft", 0.07],
  [SC[2], "whoosh_fast", 0.08], [T.r3k, "tick", 0.08], [T.sip, "pop", 0.08], [T.ret, "click", 0.08], [T.step, "rise", 0.08],
  [SC[3], "whoosh_fast", 0.08], [T.y10, "pop", 0.08], [T.y20, "pop", 0.08], [T.y30, "pop", 0.09], [T.y40 - 0.6, "rise", 0.09], [T.y40, "slam", 0.11],
  [T.hero, "marker", 0.08], [T.flat, "pen", 0.07], [T.flatv, "pop", 0.08],
  [SC[4], "whoosh_soft", 0.07], [T.infl, "glitch_short", 0.07], [T.real, "slam", 0.09],
  [SC[5], "whoosh_fast", 0.08], [T.sip7, "rise", 0.08], [T.salary, "pop", 0.08],
  [SC[6], "whoosh_soft", 0.07], [T.real2, "slam", 0.09], [T.comp, "marker", 0.08],
  [SC[7], "swipe", 0.08], [T.comment, "pop", 0.08], [T.kw, "key_2", 0.09], [T.dm, "click", 0.08], [END_AT, "whoosh_deep", 0.09],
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
