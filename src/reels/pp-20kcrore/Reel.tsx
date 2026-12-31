// Reel "pp-20kcrore" (Paisa Plot): ₹20,000 salary se ₹25 crore? Step-up SIP + the inflation truth. Script v2 approved 31 Dec 2026.
// Reference: DhRr1EvBR5h (same idea and hook shape, our own words, math and visuals; risky small-cap advice dropped).
// Format (user, 31 Dec: "reference jaisi, apne style mein"): the reference's clean infographic look (big left numbers, slam screens, white caption pill) in our cream/ink/lime. Was: ink stage, one lime line drawing itself while the y-axis rescales at every milestone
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
const Slam: React.FC<{ top: string; big: string; small: string; at: number; foot?: string }> = ({ top, big, small, at, foot }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: LIME }}>
      {top && <div style={{ position: "absolute", left: 110, top: 470, fontFamily: MS, fontWeight: 800, fontSize: 60, color: INK }}>{top}</div>}
      <div style={{ position: "absolute", left: 100, top: 550, fontFamily: MS, fontWeight: 900, fontSize: 330, lineHeight: 1, color: INK, letterSpacing: -10 }}><Roll text={big} at={F(at)} dur={16} /></div>
      <div style={{ position: "absolute", left: 110, top: 880, fontFamily: MS, fontWeight: 900, fontSize: 180, lineHeight: 1, color: "rgba(17,17,17,0.55)", opacity: io(f, F(at) + 4, 6) }}>{small}</div>
      {foot && <><div style={{ position: "absolute", left: 110, top: 1110, width: 860, height: 3, background: "rgba(17,17,17,0.25)" }} />
      <div style={{ position: "absolute", left: 110, top: 1140, fontFamily: MS, fontWeight: 700, fontSize: 52, color: INK, opacity: io(f, F(at) + 8, 6) }}>{foot}</div></>}
    </AbsoluteFill>
  );
};

// ---------- scenes ----------
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const g = interpolate(t, [0, 2.9], [0.02, 0.55], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cx = (u: number) => 110 + u * 860, cy = (u: number) => 1150 - Math.pow(u, 3.2) * 520;
  const pts = (u1: number) => { const p: string[] = []; for (let u = 0; u <= u1 + 1e-6; u += 0.01) p.push(`${cx(u).toFixed(1)},${cy(u).toFixed(1)}`); return "M" + p.join(" L"); };
  return (
    <>
      <Scene i={0} b={T.cr25}>
        <Lbl text="Monthly salary" top={300} />
        <Num text="₹20,000" at={0} top={360} />
        <div style={{ position: "absolute", right: 110, top: 570, fontFamily: MS, fontWeight: 900, fontSize: 80, color: INK, background: LIME, padding: "0 16px", borderRadius: 12, opacity: io(f, F(1.6), 6) }}>₹25 Crore?</div>
        {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 110, top: 720 + k * 108, width: 860, height: 2, background: LINE }} />)}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d={pts(1)} fill="none" stroke={MUTE} strokeWidth={5} strokeDasharray="3 14" strokeLinecap="round" />
          <path d={pts(g)} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <circle cx={cx(g)} cy={cy(g)} r={18} fill={LIME} stroke={INK} strokeWidth={6} />
        </svg>
        <div style={{ position: "absolute", left: cx(g) - 60, top: cy(g) - 90, fontFamily: MS, fontWeight: 900, fontSize: 48, color: INK }}>{2026 + Math.round(g * 40)}</div>
        <Lbl text="2026" top={1180} size={36} /><Lbl text="2066" top={1180} left={870} size={36} />
      </Scene>
      <Scene i={0} a={T.cr25} b={SC[1]}>
        <Slam top="" big="₹25" small="Crore" at={T.cr25} foot="from ₹20,000 salary" />
        <div style={{ position: "absolute", left: 110, top: 1240, opacity: pop(f, F(T.kaise), 10), fontFamily: MS, fontWeight: 900, fontSize: 70, color: INK, background: CREAM, borderRadius: 20, padding: "6px 26px" }}>kaise?</div>
      </Scene>
    </>
  );
};
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene i={1}>
      <Emoji name="shushing-face-160.png" size={220} style={{ position: "absolute", left: 110, top: 470, transform: `scale(${0.6 + 0.4 * pop(f, F(SC[1]), 10)})` }} />
      <div style={{ position: "absolute", left: 110, top: 740, fontFamily: MS, fontWeight: 900, fontSize: 110, lineHeight: 1.05, color: INK }}>End mein<br /><span style={{ background: LIME, padding: "0 14px" }}>ek sach</span></div>
      <Lbl text="jo koi nahi batata" top={1010} size={56} at={T.sach + 0.6} />
    </Scene>
  );
};
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const left = interpolate(t, [9.3, T.r3k], [20000, 3000], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const exp = 1 - left / 20000;
  const phase = t < T.sip - 0.2 ? 0 : t < T.step - 0.2 ? 1 : 2;
  const stairs = io(f, F(T.step), 20);
  return (
    <Scene i={2}>
      {phase === 0 && <>
        <Lbl text="Kharche ke baad" top={300} />
        <div style={{ position: "absolute", left: 105, top: 360, fontFamily: MS, fontWeight: 900, fontSize: 190, lineHeight: 1, color: INK, letterSpacing: -4 }}>₹{Math.round(left).toLocaleString("en-IN")}</div>
        <div style={{ position: "absolute", left: 110, top: 640, width: 860, height: 380 * exp + 1, background: "#D6D3CB", borderRadius: 24, overflow: "hidden" }}>
          <div style={{ padding: "26px 34px", fontFamily: MS, fontWeight: 800, fontSize: 60, color: INK }}>Kharche<br /><span style={{ fontSize: 70 }}>₹{Math.round(20000 - left).toLocaleString("en-IN")}</span></div>
        </div>
        <div style={{ position: "absolute", left: 110, top: 640 + 380 * exp + 20, width: 860, height: 380 * (1 - exp) * 0.25 + 40, background: LIME, borderRadius: 24 }} />
      </>}
      {phase === 1 && <>
        <Lbl text="Tumhara monthly" top={300} />
        <div style={{ position: "absolute", left: 110, top: 360, fontFamily: MS, fontWeight: 900, fontSize: 96, color: INK }}>SIP</div>
        <Num text="₹3,000" at={T.sip} top={490} size={170} />
        {Array.from({ length: 10 }, (_, k) => (
          <div key={k} style={{ position: "absolute", left: 110 + k * 88, top: 1230 - 470 * Math.min(1, Math.max(0, (t - T.sip - k * 0.05) * 3)), width: 70, height: 470 * Math.min(1, Math.max(0, (t - T.sip - k * 0.05) * 3)), borderRadius: 14, background: INK }} />
        ))}
        <div style={{ position: "absolute", left: 110, top: 1262, fontFamily: MS, fontWeight: 800, fontSize: 46, color: INK, opacity: io(f, F(T.ret), 6) }}>Return: <span style={{ background: LIME, padding: "0 10px" }}>12% saal</span> <span style={{ color: MUTE, fontWeight: 700, fontSize: 36 }}>(maan ke)</span></div>
      </>}
      {phase === 2 && <>
        <Lbl text="Har saal SIP badhao" top={300} />
        <Num text="+15%" at={T.step} top={360} size={210} />
        <Lbl text="jaise salary badhti hai" top={590} size={46} color={INK} at={18.4} />
        {Array.from({ length: 8 }, (_, k) => {
          const h = (90 + 70 * Math.pow(1.32, k) * 1.2) * stairs;
          return <div key={k} style={{ position: "absolute", left: 110 + k * 110, top: 1250 - Math.min(560, h), width: 92, height: Math.min(560, h), borderRadius: 16, background: k === 7 ? INK : k > 3 ? "#9CA63A" : LIME }} />;
        })}
      </>}
    </Scene>
  );
};

// growth chart, rescaling y-axis
const CH = { x: 110, y: 620, w: 860, h: 600 };
const yrAt = (t: number) => interpolate(t, [19.3, T.y10, T.y20, T.y30, T.y40], [0, 10, 20, 30, 40], clamp);
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const yr = yrAt(t);
  const lmax = interpolate(yr, [0, 10, 20, 30, 40], [Math.log(14e5), Math.log(14e5), Math.log(100e5), Math.log(5.6e7), Math.log(2.7e8)], clamp);
  const ymax = Math.exp(lmax);
  const px = (y: number) => CH.x + (y / 40) * CH.w;
  const py = (v: number) => CH.y + CH.h - Math.min(1.05, v / ymax) * CH.h;
  const path = (arr: number[], upto: number, close = false) => {
    const pts: string[] = [];
    for (let s = 0; s <= upto * 4; s++) { const y = s / 4; pts.push(`${px(y).toFixed(1)},${py(at(arr, y)).toFixed(1)}`); }
    pts.push(`${px(upto).toFixed(1)},${py(at(arr, upto)).toFixed(1)}`);
    return "M" + pts.join(" L") + (close ? ` L${px(upto).toFixed(1)},${CH.y + CH.h} L${CH.x},${CH.y + CH.h} Z` : "");
  };
  const tipV = at(STEP, yr);
  return (
    <>
      <Scene i={3} b={T.y40}>
        <Lbl text={`${Math.max(1, Math.round(yr))} saal`} top={300} size={56} color={INK} />
        <div style={{ position: "absolute", left: 105, top: 380, fontFamily: MS, fontWeight: 900, fontSize: 150, lineHeight: 1, color: INK, letterSpacing: -3 }}>{fmt(tipV)}</div>
        {[0.25, 0.5, 0.75, 1].map((k, i) => <div key={i} style={{ position: "absolute", left: CH.x, top: py(k * ymax), width: CH.w, height: 2, background: LINE }} />)}
        <div style={{ position: "absolute", left: CH.x, top: CH.y + CH.h, width: CH.w, height: 3, background: "rgba(17,17,17,0.35)" }} />
        {[0, 10, 20, 30, 40].map((y) => <div key={y} style={{ position: "absolute", left: px(y) - 75, top: CH.y + CH.h + 16, width: 150, textAlign: "center", whiteSpace: "nowrap", fontFamily: MS, fontWeight: 800, fontSize: 32, color: yr >= y ? INK : MUTE }}>{y}y</div>)}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d={path(STEP, Math.max(0.01, yr), true)} fill={LIME} opacity={0.55} />
          <path d={path(STEP, Math.max(0.01, yr))} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={px(yr)} cy={py(tipV)} r={16} fill={LIME} stroke={INK} strokeWidth={6} />
        </svg>
      </Scene>
      <Scene i={3} a={T.y40} b={T.hero}><Slam top="40 saal mein" big="₹25" small="Crore" at={T.y40} foot="lagbhag ₹24.7 crore" /></Scene>
      <Scene i={3} a={T.hero} b={SC[4]}>
        <Lbl text="Asli hero" top={300} />
        <div style={{ position: "absolute", left: 110, top: 360, fontFamily: MS, fontWeight: 900, fontSize: 130, color: INK }}><span style={{ background: LIME, padding: "0 16px" }}>Step-up</span></div>
        {[{ l: "Har saal +15%", v: "₹24.7 Cr", h: 620, c: INK, a: T.hero }, { l: "Bina badhaye", v: "₹3.6 Cr", h: 90, c: "#C9C5BC", a: T.flat }].map((r, k) => {
          const g = io(f, F(r.a) + 4, 18);
          return (
            <React.Fragment key={k}>
              <div style={{ position: "absolute", left: 150 + k * 430, top: 1240 - r.h * g, width: 340, height: r.h * g, borderRadius: 24, background: r.c }} />
              <div style={{ position: "absolute", left: 150 + k * 430, top: 1240 - r.h * g - 80, width: 340, textAlign: "center", fontFamily: MS, fontWeight: 900, fontSize: 62, color: INK, opacity: io(f, F(k ? T.flatv : r.a) + 6, 6) }}>{r.v}</div>
              <div style={{ position: "absolute", left: 150 + k * 430, top: 1262, width: 340, textAlign: "center", fontFamily: MS, fontWeight: 700, fontSize: 38, color: MUTE, opacity: io(f, F(r.a), 6) }}>{r.l}</div>
            </React.Fragment>
          );
        })}
      </Scene>
    </>
  );
};
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = interpolate(f, [F(39.2), F(T.real) + 6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Scene i={4}>
      <div style={{ position: "absolute", left: 110, top: 300, display: "flex", alignItems: "center", gap: 18 }}>
        <Emoji name="shushing-face-160.png" size={90} />
        <span style={{ fontFamily: MS, fontWeight: 900, fontSize: 70, color: INK }}>Ab wo sach</span>
      </div>
      <div style={{ position: "absolute", left: 110, top: 430, fontFamily: MS, fontWeight: 800, fontSize: 54, color: CREAM, background: INK, borderRadius: 14, padding: "4px 20px", opacity: io(f, F(T.infl), 6) }}>Mehngai: 6% saal</div>
      <Lbl text="40 saal baad ke" top={600} />
      <div style={{ position: "absolute", left: 105, top: 660, fontFamily: MS, fontWeight: 900, fontSize: 155 - 50 * shrink, lineHeight: 1, color: shrink > 0.5 ? MUTE : INK, textDecoration: shrink > 0.9 ? "line-through" : undefined }}>₹25 Crore</div>
      <div style={{ position: "absolute", left: 110, top: 900, width: 860, opacity: io(f, F(T.real) - 2, 5) }}>
        <div style={{ fontFamily: MS, fontWeight: 700, fontSize: 46, color: MUTE }}>aaj ki keemat mein</div>
        <div style={{ fontFamily: MS, fontWeight: 900, fontSize: 145, lineHeight: 1.1, color: INK, letterSpacing: -3 }}><span style={{ background: LIME, padding: "0 14px" }}><Roll text="₹2.4 Crore" at={F(T.real)} dur={14} /></span></div>
      </div>
    </Scene>
  );
};
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const g = io(f, F(T.sip7) - 4, 18);
  return (
    <Scene i={5}>
      <Lbl text="40ve saal tumhari SIP" top={300} />
      <Num text="₹7 lakh" at={T.sip7} top={360} size={170} />
      <Lbl text="har mahine" top={540} size={50} color={INK} />
      <div style={{ position: "absolute", left: 150, top: 1220, width: 300, height: 18, background: INK, borderRadius: 9 }} />
      <Lbl text="saal 1: ₹3,000" top={1262} left={150} size={40} color={INK} />
      <div style={{ position: "absolute", left: 600, top: 1238 - 560 * g, width: 330, height: 560 * g, background: INK, borderRadius: 24 }} />
      <Lbl text="saal 40: ₹7 lakh" top={1262} left={600} size={40} color={INK} />
      <div style={{ position: "absolute", left: 110, top: 660, fontFamily: MS, fontWeight: 900, fontSize: 64, color: INK, background: LIME, borderRadius: 16, padding: "6px 22px", opacity: pop(f, F(T.salary), 10) }}>salary bhi badhani padegi</div>
    </Scene>
  );
};
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const items = [["Bachao", SC[6]], ["SIP karo", T.from3k], ["Har saal badhao", T.real2], ["Lambe time tak ruko", T.comp]] as const;
  return (
    <Scene i={6}>
      <Lbl text="₹3,000 se, aaj ke" top={300} />
      <div style={{ position: "absolute", left: 105, top: 370, fontFamily: MS, fontWeight: 900, fontSize: 145, lineHeight: 1, color: INK, letterSpacing: -3 }}><span style={{ background: LIME, padding: "0 14px" }}><Roll text="₹2.4 Crore" at={F(T.real2)} dur={14} /></span></div>
      {items.map(([txt, a], k) => (
        <div key={k} style={{ position: "absolute", left: 110, top: 680 + k * 140, width: 860, display: "flex", alignItems: "center", gap: 26, borderBottom: `3px solid ${LINE}`, paddingBottom: 22, opacity: io(f, F(a), 6), transform: `translateX(${(1 - io(f, F(a), 8)) * -40}px)` }}>
          <Emoji name="check-mark-button-160.png" size={76} />
          <span style={{ fontFamily: MS, fontWeight: 900, fontSize: 64, color: INK }}>{txt}</span>
        </div>
      ))}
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
        <div style={{ fontFamily: MS, fontWeight: 900, fontSize: 50, color: INK }}>Step-up SIP chart</div>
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
      <div style={{ position: "absolute", left: 110, top: 1150, display: "flex", alignItems: "center", gap: 16, opacity: pop(f, F(T.dm), 10) }}>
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
