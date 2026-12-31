// Reel "pp-ameer10" (Paisa Plot): 10 cheezein jin pe ameer log kanjoosi nahi karte. Script v3 approved 31 Dec 2026.
// Template "Glass Stack" (new, premium fintech look): ink background with a slow lime glow, a frosted card per point
// that rises in and pushes the previous one back into a stack, a 10-pill progress bar, clean Poppins/Inter type,
// box-less karaoke captions. Hook holds the ₹20 item back to #2 and "sabse sasti" back to #10 (open loops);
// locked ghost cards tease what is coming; ends on an Instagram-style comment "LIST" → DM mock, then loops to ₹20.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll } from "../../motion";
import { INK, LIME } from "../../paisaplot/Plot";
import { PPEndGraphic } from "../../paisaplot/EndGraphic";
import { FONTS, MONO } from "../../fonts";
import words from "../../../public/reels/pp-ameer10/captions.words.json";

export const AUDIO = "reels/pp-ameer10/vo.wav";
const POP = FONTS.Poppins, IN = FONTS.Inter;
const W = (i: number) => words[i].start;
const F = (s: number) => Math.round(s * 30);
const END_AT = W(132) + 0.2; // end graphic lands on "aaj"; the last words play over its lime fade-in
const END_FR = 70;
export const durationInFrames = F(END_AT) + END_FR;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 9) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const sp = (f: number, a: number, damping = 16) => (f < a ? 0 : spring({ frame: f - a, fps: 30, config: { damping, stiffness: 140, mass: 0.8 } }));
const KEYS = /^(₹20|₹2|lakh|₹1,000|₹2\.3|10|2027|kanjoosi|list|dm|khud|sasti|kamaau|aaj)$/i;

type Item = { n: number; at: number; sub: number; emoji: string; title: string; line: string; num?: string; tag: string; note?: string };
const ITEMS: Item[] = [
  { n: 1, at: W(30), sub: W(33), emoji: "bandage", title: "Health insurance", line: "1 hospital bill = saalon ki bachat", tag: "SURAKSHA" },
  { n: 2, at: W(43), sub: W(47), emoji: "locked", title: "PM Suraksha Bima", line: "₹20 / saal → ₹2 lakh cover", num: "₹2 lakh", tag: "SURAKSHA", note: "Accident death/disability cover · Source: PIB" },
  { n: 3, at: W(56), sub: W(59), emoji: "money-bag", title: "Emergency fund", line: "6 mahine ka kharcha alag", tag: "SURAKSHA" },
  { n: 4, at: W(64), sub: W(66), emoji: "chart-increasing", title: "SIP", line: "₹1,000 × 10 saal ≈ ₹2.3 lakh", num: "₹2.3 lakh", tag: "GROWTH", note: "12% saalana maan ke · estimate, guarantee nahi" },
  { n: 5, at: W(84), sub: W(85), emoji: "heart", title: "Sehat", line: "Health hi asli wealth", tag: "LIFESTYLE" },
  { n: 6, at: W(86), sub: W(90), emoji: "shopping-bags", title: "Roz ki cheezein", line: "Joote, bistar: quality lo", tag: "LIFESTYLE" },
  { n: 7, at: W(94), sub: W(95), emoji: "stopwatch", title: "Time", line: "Ghanton ka kaam → kisi aur se", tag: "LIFESTYLE" },
  { n: 8, at: W(102), sub: W(103), emoji: "book-open", title: "Paise ki samajh", line: "Seekhte raho", tag: "MINDSET" },
  { n: 9, at: W(106), sub: W(107), emoji: "speech-balloon", title: "Achhe log", line: "Sahi network", tag: "MINDSET" },
  { n: 10, at: W(115), sub: W(117), emoji: "rocket", title: "Khud pe", line: "Nayi skill = nayi kamaai", tag: "MINDSET" },
];
const HOOK_END = ITEMS[0].at;
const REHOOK = W(73);
const TEN_TEASE = W(109);
const CTA = W(119);
const LOOP = W(128);
// moments that push the current card back (next card, a tease or the CTA)
const CARD_AT = [...ITEMS.map((it) => it.at), W(23), W(78), TEN_TEASE];
const PUSH = [...CARD_AT, REHOOK, CTA].sort((a, b) => a - b);
const nextPush = (t: number) => PUSH.find((p) => p > t + 0.01) ?? 999;
const activeAt = (f: number) => ITEMS.filter((it) => f >= F(it.at)).length;

const CARD = { x: 90, y: 470, w: 900, h: 760 };

// ---------------------------------------------------------------- background
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const bx = 300 + Math.sin(f / 70) * 160, by = 520 + Math.cos(f / 90) * 120;
  return (
    <AbsoluteFill style={{ background: "#0A0B08" }}>
      <div style={{ position: "absolute", left: bx - 520, top: by - 520, width: 1040, height: 1040, borderRadius: 520, background: "radial-gradient(circle, rgba(216,255,62,0.20) 0%, rgba(216,255,62,0.05) 45%, transparent 70%)", filter: "blur(30px)" }} />
      <div style={{ position: "absolute", right: -300, bottom: 200, width: 800, height: 800, borderRadius: 400, background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 65%)" }} />
      <AbsoluteFill style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "90px 90px", backgroundPosition: `0 ${(f * 0.4) % 90}px`,
        maskImage: "radial-gradient(ellipse at 50% 45%, black 10%, transparent 65%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, black 10%, transparent 65%)",
      }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- header: title + 10-pill progress
const Header: React.FC = () => {
  const f = useCurrentFrame();
  const act = activeAt(f);
  const k = io(f, 0, 10);
  return (
    <div style={{ position: "absolute", top: 250, left: 90, right: 90, opacity: k }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontFamily: IN, fontWeight: 800, fontSize: 38, color: "#FFFFFF", letterSpacing: "-0.01em" }}>Ameer log ki list</div>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: act ? LIME : "#6B6B6B" }}>
          {String(act).padStart(2, "0")}<span style={{ color: "#6B6B6B" }}> / 10</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
        {ITEMS.map((it) => {
          const fill = io(f, F(it.at), 10);
          return (
            <div key={it.n} style={{ flex: 1, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
              <div style={{ width: `${fill * 100}%`, height: "100%", background: LIME, boxShadow: fill ? "0 0 12px rgba(216,255,62,0.6)" : undefined }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- glass card shell (enter + push-back stack motion)
const glass: React.CSSProperties = {
  position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 56,
  background: "linear-gradient(160deg, #23261A 0%, #15170F 55%, #191B12 100%)",
  border: "1.5px solid rgba(255,255,255,0.14)", boxShadow: "0 40px 120px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.12)",
  overflow: "hidden",
};
const Stacked: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame();
  const p1 = nextPush(at), p2 = nextPush(p1);
  if (f < F(at) - 1 || f >= F(p2) + 10) return null;
  const k = sp(f, F(at));
  const e1 = sp(f, F(p1), 20), e2 = sp(f, F(p2), 20);
  const y = (1 - k) * 320 - e1 * 70 - e2 * 50;
  const s = 1 - e1 * 0.07 - e2 * 0.05;
  const byCard = CARD_AT.some((c) => Math.abs(c - p1) < 0.01);
  const op = Math.min(1, k * 4) * (1 - e1 * (byCard ? 0.45 : 1)) * (1 - e2);
  return (
    <AbsoluteFill style={{ opacity: op, transform: `perspective(1600px) translateY(${y}px) rotateX(${(1 - k) * 16}deg) scale(${s})`, transformOrigin: "50% 30%", filter: e1 > 0.05 ? `blur(${e1 * 3}px)` : undefined }}>
      {children}
    </AbsoluteFill>
  );
};

const ItemCard: React.FC<{ it: Item }> = ({ it }) => {
  const f = useCurrentFrame();
  const t = io(f, F(it.at) + 4, 10);
  const s = io(f, F(it.sub), 10);
  const tick = sp(f, F(it.sub) + 4, 11);
  const float = Math.sin((f - F(it.at)) / 14) * 6;
  const parts = it.num ? it.line.split(it.num) : [it.line];
  return (
    <Stacked at={it.at}>
      <div style={glass}>
        <div style={{ position: "absolute", top: 44, left: 56, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: LIME }}>№ {String(it.n).padStart(2, "0")}</div>
        <div style={{ position: "absolute", top: 46, right: 56, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: "rgba(255,255,255,0.5)", border: "1.5px solid rgba(255,255,255,0.18)", borderRadius: 30, padding: "4px 18px" }}>{it.tag}</div>
        {/* icon */}
        <div style={{ position: "absolute", top: 120, left: CARD.w / 2 - 170, width: 340, height: 340, borderRadius: 170, background: "radial-gradient(circle, rgba(216,255,62,0.22) 0%, rgba(216,255,62,0.04) 55%, transparent 72%)",
          display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${float}px)` }}>
          <Img src={staticFile(`emoji/${it.emoji}.png`)} style={{ width: 210, height: 210, filter: "drop-shadow(0 24px 30px rgba(0,0,0,0.55))" }} />
          <div style={{ position: "absolute", right: 34, bottom: 40, width: 92, height: 92, borderRadius: 46, background: LIME, border: "7px solid #15170F",
            display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${tick})`, boxShadow: "0 0 30px rgba(216,255,62,0.55)" }}>
            <svg width={48} height={48} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        {/* title + line */}
        <div style={{ position: "absolute", top: 478, left: 40, right: 40, textAlign: "center", fontFamily: POP, fontWeight: 800, fontSize: it.title.length > 14 ? 82 : 96, lineHeight: 1.05,
          color: "#FFFFFF", letterSpacing: "-0.02em", opacity: t, transform: `translateY(${(1 - t) * 30}px)` }}>{it.title}</div>
        <div style={{ position: "absolute", top: 600, left: 120, right: 120, height: 1.5, background: "rgba(255,255,255,0.12)", transform: `scaleX(${s})` }} />
        <div style={{ position: "absolute", top: 628, left: 40, right: 40, textAlign: "center", fontFamily: IN, fontWeight: 600, fontSize: 46, color: "#C9C9C2", opacity: s, transform: `translateY(${(1 - s) * 20}px)` }}>
          {parts[0]}
          {it.num ? <span style={{ background: LIME, color: INK, fontWeight: 800, padding: "2px 16px", borderRadius: 12 }}><Roll text={it.num} at={F(it.sub) + 8} dur={14} /></span> : null}
          {parts[1] ?? ""}
        </div>
        {it.note ? <div style={{ position: "absolute", bottom: 22, left: 0, right: 0, textAlign: "center", fontFamily: IN, fontWeight: 500, fontSize: 24, color: "rgba(255,255,255,0.42)", opacity: s }}>{it.note}</div> : null}
      </div>
    </Stacked>
  );
};

/** a locked card that teases a point before it is revealed */
const GhostCard: React.FC<{ at: number; n: number; label: string; labelAt: number; pill?: string; pillAt?: number }> = ({ at, n, label, labelAt, pill, pillAt = 0 }) => {
  const f = useCurrentFrame();
  const l = io(f, F(labelAt), 10);
  const p = sp(f, F(pillAt), 12);
  const shake = n === 10 && f >= F(TEN_TEASE) ? Math.sin(f * 1.3) * 3 : 0;
  return (
    <Stacked at={at}>
      <div style={{ ...glass, borderStyle: "dashed", borderColor: "rgba(216,255,62,0.45)", transform: `translateX(${shake}px)` }}>
        <div style={{ position: "absolute", top: 44, left: 56, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: LIME }}>№ {String(n).padStart(2, "0")}</div>
        <div style={{ position: "absolute", top: 46, right: 56, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: "rgba(255,255,255,0.5)" }}>LOCKED</div>
        <div style={{ position: "absolute", top: 150, left: CARD.w / 2 - 130, width: 260, height: 260, borderRadius: 130, background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile("emoji/locked.png")} style={{ width: 150, height: 150, opacity: 0.9 }} />
        </div>
        <div style={{ position: "absolute", top: 470, left: 40, right: 40, textAlign: "center", fontFamily: POP, fontWeight: 800, fontSize: 86, color: "#FFFFFF", letterSpacing: "-0.02em", opacity: l, transform: `translateY(${(1 - l) * 24}px)` }}>{label}</div>
        {pill ? (
          <div style={{ position: "absolute", top: 600, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${p})` }}>
            <div style={{ background: LIME, color: INK, fontFamily: POP, fontWeight: 800, fontSize: 56, padding: "8px 30px", borderRadius: 18 }}>{pill}</div>
          </div>
        ) : null}
      </div>
    </Stacked>
  );
};

// ---------------------------------------------------------------- hook (kinetic type, no card)
const Line: React.FC<{ at: number; until: number; top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, until, top, children, style }) => {
  const f = useCurrentFrame();
  if (f < F(at) - 1 || f >= F(until) + 6) return null;
  const k = at <= 0 ? 1 : sp(f, F(at), 15);
  const out = interpolate(f, [F(until), F(until) + 6], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", opacity: Math.min(1, k * 1.3) * out, transform: `translateY(${(1 - k) * 50 - (1 - out) * 30}px)`, ...style }}>{children}</div>
  );
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const strike = io(f, F(W(16)) + 6, 10);
  return (
    <>
      {/* frame 1: ₹20 rolls in big */}
      <Line at={0} until={W(3)} top={600}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 330, lineHeight: 1, color: LIME, letterSpacing: "-0.04em" }}><Roll text="₹20" at={0} dur={12} /></div></Line>
      <Line at={0} until={W(3)} top={950}><div style={{ fontFamily: IN, fontWeight: 600, fontSize: 64, color: "rgba(255,255,255,0.8)" }}>saal ka</div></Line>
      {/* ₹2 lakh cover */}
      <Line at={W(3)} until={W(8)} top={560}><div style={{ fontFamily: IN, fontWeight: 600, fontSize: 56, color: "rgba(255,255,255,0.7)" }}><span style={{ color: LIME, fontWeight: 800 }}>₹20</span> saal ka, aur</div></Line>
      <Line at={W(3)} until={W(8)} top={660}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 200, lineHeight: 1, color: "#FFFFFF", letterSpacing: "-0.04em" }}><Roll text="₹2,00,000" at={F(W(3))} dur={18} /></div></Line>
      <Line at={W(6)} until={W(8)} top={900}><span style={{ background: LIME, color: INK, fontFamily: POP, fontWeight: 800, fontSize: 64, padding: "8px 30px", borderRadius: 18 }}>ka cover</span></Line>
      {/* 2027 · 10 cheezein · kanjoosi nahi */}
      <Line at={W(8)} until={W(19)} top={560}><div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 44, letterSpacing: 6, color: LIME }}>2027 · AMEER LOG</div></Line>
      <Line at={W(13)} until={W(19)} top={650}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 210, lineHeight: 1, color: "#FFFFFF", letterSpacing: "-0.04em" }}><Roll text="10" at={F(W(13))} dur={12} /></div></Line>
      <Line at={W(13)} until={W(19)} top={870}><div style={{ fontFamily: POP, fontWeight: 800, fontSize: 92, color: "#FFFFFF", letterSpacing: "-0.02em" }}>cheezein</div></Line>
      <Line at={W(16)} until={W(19)} top={1000}>
        <span style={{ position: "relative", fontFamily: IN, fontWeight: 700, fontSize: 60, color: "rgba(255,255,255,0.75)" }}>
          jin pe <span style={{ position: "relative", color: "#FFFFFF" }}>kanjoosi<span style={{ position: "absolute", left: -6, right: -6, top: "52%", height: 8, borderRadius: 4, background: LIME, transform: `scaleX(${strike})`, transformOrigin: "left" }} /></span> nahi
        </span>
      </Line>
      {/* question */}
      <Line at={W(19)} until={W(23)} top={620}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 230, lineHeight: 1, color: LIME }}>?</div></Line>
      <Line at={W(19)} until={W(23)} top={880}><div style={{ fontFamily: POP, fontWeight: 800, fontSize: 96, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.05 }}>Tum kitni<br />karte ho?</div></Line>
    </>
  );
};
const ReHook: React.FC = () => (
  <>
    <Line at={REHOOK} until={W(78)} top={600}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 210, lineHeight: 1, color: LIME }}>? / 4</div></Line>
    <Line at={REHOOK} until={W(78)} top={860}><div style={{ fontFamily: POP, fontWeight: 800, fontSize: 96, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.05 }}>Ab tak kitni<br />karte ho?</div></Line>
  </>
);

// ---------------------------------------------------------------- CTA: Instagram-style comment → DM mock, then loop
const Cta: React.FC = () => {
  const f = useCurrentFrame();
  if (f < F(CTA) - 1 || f >= F(LOOP) + 6) return null;
  const a = sp(f, F(CTA), 15), c = sp(f, F(W(122)), 14), d = sp(f, F(W(125)), 14);
  const out = interpolate(f, [F(LOOP) - 5, F(LOOP)], [1, 0], clamp);
  const typed = "LIST".slice(0, Math.max(0, Math.min(4, Math.floor((f - F(W(122))) / 2))));
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: POP, fontWeight: 800, fontSize: 92, color: "#FFFFFF", letterSpacing: "-0.02em", opacity: a, transform: `translateY(${(1 - a) * 40}px)` }}>Poori list chahiye?</div>
      {/* comment box */}
      <div style={{ position: "absolute", top: 680, left: 110, right: 110, height: 130, borderRadius: 65, background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.18)",
        display: "flex", alignItems: "center", padding: "0 22px", gap: 22, opacity: c, transform: `translateY(${(1 - c) * 50}px)` }}>
        <div style={{ width: 86, height: 86, borderRadius: 43, background: LIME, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: POP, fontWeight: 900, fontSize: 34, color: INK }}>TU</div>
        <div style={{ flex: 1, fontFamily: IN, fontWeight: 800, fontSize: 58, color: "#FFFFFF" }}>{typed}<span style={{ opacity: f % 20 < 10 ? 1 : 0, color: LIME }}>|</span></div>
        <div style={{ fontFamily: IN, fontWeight: 800, fontSize: 40, color: LIME }}>Post</div>
      </div>
      {/* DM bubble */}
      <div style={{ position: "absolute", top: 880, left: 110, right: 110, display: "flex", justifyContent: "flex-end", opacity: d, transform: `translateY(${(1 - d) * 50}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, background: "linear-gradient(135deg, #D8FF3E, #B7E01E)", borderRadius: "44px 44px 10px 44px", padding: "24px 34px" }}>
          <Img src={staticFile("emoji/send.png")} style={{ width: 70, height: 70 }} />
          <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 54, color: INK }}>List DM mein aayegi</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
const Loop: React.FC = () => {
  const f = useCurrentFrame();
  if (f < F(LOOP) - 1) return null;
  const al = sp(f, F(W(131)) + 4, 11);
  return (
    <>
      <Line at={LOOP + 0.1} until={END_AT + 3} top={560}><div style={{ fontFamily: POP, fontWeight: 900, fontSize: 300, lineHeight: 1, color: LIME, letterSpacing: "-0.04em" }}>₹20</div></Line>
      <Line at={W(129) + 0.2} until={END_AT + 3} top={880}><div style={{ fontFamily: IN, fontWeight: 700, fontSize: 64, color: "rgba(255,255,255,0.8)" }}>wala kaam</div></Line>
      <Line at={W(131)} until={END_AT + 3} top={980}><span style={{ background: LIME, color: INK, fontFamily: POP, fontWeight: 900, fontSize: 96, padding: "6px 34px", borderRadius: 22 }}>aaj hi karo</span></Line>
      <div style={{ position: "absolute", top: 1140, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${al})` }}>
        <Img src={staticFile("emoji/alarm-clock.png")} style={{ width: 120, height: 120 }} />
      </div>
    </>
  );
};

// ---------------------------------------------------------------- captions (no box)
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const groups: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => { cur.push(i); if (/[.,!?…:]$/.test(w.word) || cur.length >= 3) { groups.push(cur); cur = []; } });
  if (cur.length) groups.push(cur);
  const gi = groups.findIndex((g, i) => words[g[0]].start - 0.04 <= t && t < (groups[i + 1] ? words[groups[i + 1][0]].start - 0.04 : words[g[g.length - 1]].end + 0.4));
  if (gi < 0 || t >= END_AT) return null;
  const g = groups[gi];
  const k = io(f, F(words[g[0]].start), 5);
  return (
    <div style={{ position: "absolute", top: 1330, left: 60, right: 60, textAlign: "center", fontFamily: IN, fontWeight: 800, fontSize: 60, letterSpacing: "-0.01em",
      textShadow: "0 4px 18px rgba(0,0,0,0.9)", opacity: k, transform: `translateY(${(1 - k) * 12}px)` }}>
      {g.map((i, n) => {
        const raw = words[i].word.replace(/[.,!?…:]+$/, "");
        const on = words[i].start <= t + 0.02;
        return <span key={i} style={{ marginLeft: n ? 16 : 0, color: !on ? "rgba(255,255,255,0.35)" : KEYS.test(raw) ? LIME : "#FFFFFF" }}>{raw}</span>;
      })}
    </div>
  );
};

// ---------------------------------------------------------------- sound
const SFX: [number, string, number][] = [
  [0, "whoosh_deep", 0.1], [W(3), "rise", 0.08], [W(8), "whoosh_soft", 0.08], [W(13), "key_1", 0.1], [W(16), "marker", 0.09],
  [W(19), "pop", 0.08], [W(23), "whoosh_soft", 0.08], [W(27), "click", 0.09],
  ...ITEMS.flatMap((it, i): [number, string, number][] => [[it.at - 0.05, "whoosh_soft", 0.09], [it.at, `key_${(i % 3) + 1}`, 0.08], [it.sub + 0.13, "tick", 0.07]]),
  [REHOOK, "whoosh_soft", 0.08], [W(78), "click", 0.09], [TEN_TEASE, "rise", 0.09], [ITEMS[9].at, "slam", 0.1],
  [CTA, "whoosh_deep", 0.08], [W(122), "key_2", 0.1], [W(125), "swipe", 0.09],
  [LOOP, "whoosh_soft", 0.08], [W(131), "pop", 0.1], [END_AT, "whoosh_deep", 0.1],
];
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.07} total={durationInFrames} />
    {SFX.map(([t, n, v], i) => (
      <Sequence key={i} from={Math.max(0, F(t))} layout="none"><Audio src={staticFile(`sfx/sq/${n}.wav`)} volume={v} /></Sequence>
    ))}
  </>
);

const Visuals: React.FC = () => (
  <>
    <Bg />
    <GhostCard at={W(23)} n={2} label="₹20 wali cheez?" labelAt={W(23)} pill="№ 02 pe" pillAt={W(27)} />
    {ITEMS.map((it) => <ItemCard key={it.n} it={it} />)}
    <GhostCard at={W(78)} n={10} label="Ruko..." labelAt={W(78)} pill="Sabse sasti" pillAt={W(81)} />
    <GhostCard at={TEN_TEASE} n={10} label="Sabse sasti..." labelAt={W(111)} pill="Sabse kamaau" pillAt={W(113)} />
    <Hook />
    <ReHook />
    <Cta />
    <Loop />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: "#000000" }} />
    <Visuals />
    <Header />
    <Captions />
    <Sequence from={F(END_AT)} layout="none"><AbsoluteFill><PPEndGraphic /></AbsoluteFill></Sequence>
    <Sounds />
  </ReelFrame>
);
