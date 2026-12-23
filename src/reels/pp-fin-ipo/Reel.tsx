// Reel "pp-fin-ipo" (@the.paisa.plot): 15 finance IPOs of 2026, only 5 above their listing-day close.
// New template: "market board" (dark exchange display, flip tiles, ticker tape, price counters, a checklist to screenshot).
// Source: Moneycontrol, 22 Dec 2026 ("Financial services firms fail to deliver on bourses since listing"). Prices as of 21 Dec 2026.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { ALERT, DISPLAY, INK, LIME, MONO, MUTED, PAPER } from "../../paisaplot/Plot";
import words from "../../../public/reels/pp-fin-ipo/captions.words.json";

export const AUDIO = "reels/pp-fin-ipo/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const LAST = W[W.length - 1].end;
export const durationInFrames = Math.round((LAST + 1.6) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const T = (i: number) => W[i].start; // time of spoken word i
const BOARD = "#0B0D0C", TILE = "#1A1E1C", GRID = "rgba(216,255,62,0.07)";
const emo = (n: string) => staticFile(`emoji/${n}.png`);

// ---------- scene shell ----------
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  if (f < F(from) || f >= F(to)) return null;
  const a = from === 0 ? 1 : ease(f, F(from), 4);
  const z = interpolate(f, [F(from), F(from) + 6], [from === 0 ? 1 : 1.04, 1], clamp);
  return <AbsoluteFill style={{ opacity: Math.min(a, 1 - ease(f, F(to) - 3, 3)), transform: `scale(${z})` }}>{children}</AbsoluteFill>;
};
const Kicker: React.FC<{ at: number; text: string; color?: string }> = ({ at, text, color = LIME }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: 80, top: 250, fontFamily: MONO, fontSize: 34, letterSpacing: 4, color, opacity: ease(f, F(at)) }}>{text}</div>;
};
const Big: React.FC<{ at: number; lines: React.ReactNode[]; top?: number; size?: number }> = ({ at, lines, top = 300, size = 128 }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 80, top, width: 880 }}>
      {lines.map((l, i) => (
        <div key={i} style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 0.95, color: PAPER, opacity: ease(f, F(at) + i * 4, 6), transform: `translateY(${(1 - ease(f, F(at) + i * 4, 8)) * 36}px)` }}>{l}</div>
      ))}
    </div>
  );
};
// price that counts from a to b
const Count: React.FC<{ at: number; a: number; b: number; d?: number; dec?: number; pre?: string; post?: string; style?: React.CSSProperties }> = ({ at, a, b, d = 24, dec = 0, pre = "₹", post = "", style }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [F(at), F(at) + d], [a, b], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <span style={style}>{pre}{v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec })}{post}</span>;
};
// a stock card: name, from -> to, % badge, mini line
const Stock: React.FC<{ at: number; name: string; sub: string; a: number; b: number; pct: string; up?: boolean; top?: number; dec?: number }> = ({ at, name, sub, a, b, pct, up, top = 700, dec = 0 }) => {
  const f = useCurrentFrame();
  const c = up ? LIME : ALERT;
  const k = ease(f, F(at) + 4, 26);
  const pts = Array.from({ length: 24 }, (_, i) => {
    const x = (i / 23) * 770;
    const trend = up ? -i * 11 : i * 11;
    const y = 130 + trend * 0.8 + Math.sin(i * 1.7) * 16;
    return `${x},${y}`;
  });
  const shown = pts.slice(0, Math.max(2, Math.round(k * 24))).join(" ");
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 80, top, width: 880, boxSizing: "border-box", borderRadius: 34, background: TILE, border: `3px solid ${c}`, padding: "34px 40px", opacity: ease(f, F(at)), transform: `translateY(${(1 - ease(f, F(at), 8)) * 50}px)`, boxShadow: `0 0 60px ${up ? "rgba(216,255,62,0.18)" : "rgba(255,77,46,0.2)"}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: DISPLAY, fontSize: 60, color: PAPER }}>{name}</div>
          <div style={{ fontFamily: MONO, fontSize: 24, color: MUTED, marginTop: 4 }}>{sub}</div>
        </div>
        <div style={{ fontFamily: DISPLAY, fontSize: 64, color: INK, background: c, borderRadius: 18, padding: "6px 22px", transform: `scale(${pop(f, F(at) + 26)})` }}>{up ? "▲" : "▼"} {pct}</div>
      </div>
      <svg width={780} height={260} style={{ marginTop: 16 }}>
        {[60, 150, 240].map((y) => <line key={y} x1={0} x2={780} y1={y} y2={y} stroke="rgba(242,238,228,0.08)" strokeWidth={2} />)}
        <polyline points={shown} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ display: "flex", alignItems: "baseline", gap: 24, fontFamily: DISPLAY }}>
        <span style={{ fontSize: 36, color: MUTED }}>₹{a.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec })} →</span>
        <Count at={F(at) / 30 + 0.15} a={a} b={b} dec={dec} style={{ fontSize: 96, color: c }} />
      </div>
    </div>
  );
};

// ---------- scenes ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const flip = F(T(5)); // "sirf"
  // 15 tiles: 5 green, 10 red (Moneycontrol). Order mixes them.
  const green = new Set([2, 6, 9, 11, 13]);
  return (
    <Scene from={0} to={T(15) - 0.05}>
      <Kicker at={0} text="2026 · FINANCE IPO BOARD" />
      <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 80, top: 300, fontFamily: DISPLAY, color: PAPER }}>
        <div style={{ fontSize: 120, lineHeight: 0.95 }}>15 IPO.</div>
        <div style={{ fontSize: 120, lineHeight: 0.95, color: f >= flip ? LIME : PAPER }}>{f >= flip ? <>sirf <Count at={T(5)} a={15} b={5} d={10} pre="" /> jeete.</> : "kitne jeete?"}</div>
      </div>
      <div style={{ position: "absolute", left: 80, top: 620, width: 880, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
        {Array.from({ length: 15 }, (_, i) => {
          const t = flip + i * 2;
          const on = f >= t;
          const g = green.has(i);
          const r = interpolate(f, [t, t + 6], [0, 180], clamp);
          return (
            <div key={i} style={{ height: 150, borderRadius: 18, background: on ? (g ? LIME : ALERT) : TILE, transform: `perspective(600px) rotateX(${r > 90 ? 180 - r : r}deg) scale(${f < 4 + i ? 0.6 : 1})`, opacity: ease(f, i, 6), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 64, color: on ? INK : MUTED }}>
              {on && r > 90 ? (g ? "▲" : "▼") : "?"}
            </div>
          );
        })}
      </div>
      {f >= F(T(10)) && (
        <div style={{ position: "absolute", left: 80, top: 1180, display: "flex", alignItems: "center", gap: 20, transform: `scale(${pop(f, F(T(10)))})`, transformOrigin: "0 50%" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 58, color: PAPER }}>SBI wala bhi</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 70, color: INK, background: ALERT, borderRadius: 16, padding: "4px 20px" }}>▼ 13%</div>
        </div>
      )}
    </Scene>
  );
};

const Tease: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(15) - 0.05} to={T(24) - 0.05}>
      <Kicker at={T(15)} text="KAUNSA IPO JEETEGA?" />
      <Big at={T(15)} lines={["pehchanne ka", "tarika..."]} />
      <div style={{ position: "absolute", left: 340, top: 700, width: 400, height: 400, borderRadius: 60, background: TILE, border: `4px dashed ${LIME}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, F(T(18)))}) rotate(${Math.sin(f / 4) * 3}deg)` }}>
        <Img src={emo("locked")} style={{ width: 220 }} />
      </div>
      {f >= F(T(21)) && <div style={{ position: "absolute", left: 0, top: 1150, width: 1080, textAlign: "center", fontFamily: DISPLAY, fontSize: 80, color: LIME, transform: `scale(${pop(f, F(T(21)))})` }}>end mein 👇</div>}
    </Scene>
  );
};

const Sbi: React.FC = () => (
  <Scene from={T(24) - 0.05} to={T(29) - 0.05}>
    <Kicker at={T(24)} text="LISTING DAY → 21 DEC" color={ALERT} />
    <Big at={T(24)} lines={["SBI Funds"]} />
    <Stock at={T(26) - 0.3} name="SBI Funds Mgmt" sub="listed 21 July" a={610} b={532} pct="13%" top={560} />
  </Scene>
);

const Turtle: React.FC = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [F(T(31)), F(T(32)) + 6], [600, 240], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <Scene from={T(29) - 0.05} to={T(34) - 0.05}>
      <Kicker at={T(29)} text="INSURANCE TECH" color={ALERT} />
      <Big at={T(29)} lines={["aur Turtlemint?"]} />
      <div style={{ position: "absolute", left: 200, bottom: 1920 - 1250, width: 260, height: 600, borderRadius: 24, background: TILE }} />
      <div style={{ position: "absolute", left: 200, top: 1250 - h, width: 260, height: h, borderRadius: 24, background: ALERT, boxShadow: "0 0 60px rgba(255,77,46,0.4)" }} />
      <div style={{ position: "absolute", left: 210, top: 1270, width: 240, textAlign: "center", fontFamily: MONO, fontSize: 26, color: MUTED }}>listing ₹135 → ~₹55</div>
      {f >= F(T(32)) && <div style={{ position: "absolute", left: 520, top: 760, fontFamily: DISPLAY, fontSize: 220, color: ALERT, transform: `scale(${pop(f, F(T(32)))})` }}>-60%</div>}
      {f >= F(T(33)) && <div style={{ position: "absolute", left: 540, top: 1000, fontFamily: DISPLAY, fontSize: 90, color: PAPER, transform: `rotate(-6deg) scale(${pop(f, F(T(33)))})` }}>saaf! 🫥</div>}
    </Scene>
  );
};

const Why: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(34) - 0.05} to={T(38) - 0.05}>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 120, top: 560, width: 840, textAlign: "center", fontFamily: DISPLAY, fontSize: 260, color: LIME, transform: `scale(${pop(f, F(T(34)), 10)})` }}>kyun?</div>
      <div style={{ position: "absolute", left: 0, top: 900, width: 1080, display: "flex", justifyContent: "center", gap: 30 }}>
        {[1, 2, 3].map((n, i) => <div key={n} style={{ width: 150, height: 150, borderRadius: 75, background: TILE, border: `4px solid ${LIME}`, fontFamily: DISPLAY, fontSize: 90, color: LIME, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, F(T(36)) + i * 4)})` }}>{n}</div>)}
      </div>
    </Scene>
  );
};

const Reason: React.FC<{ from: number; to: number; n: number; title: string; lines: string[]; lineAt: number[]; icons: string[]; children?: React.ReactNode }> = ({ from, to, n, title, lines, lineAt, icons, children }) => {
  const f = useCurrentFrame();
  return (
    <Scene from={from} to={to}>
      <div style={{ position: "absolute", left: 80, top: 250, width: 120, height: 120, borderRadius: 60, background: LIME, fontFamily: DISPLAY, fontSize: 80, color: INK, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, F(from))})` }}>{n}</div>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 230, top: 262, fontFamily: DISPLAY, fontSize: 96, color: PAPER, opacity: ease(f, F(from) + 3) }}>{title}</div>
      <div style={{ position: "absolute", left: 80, top: 430, display: "flex", gap: 50 }}>
        {icons.map((ic, i) => <Img key={ic} src={emo(ic)} style={{ width: 320, transform: `scale(${pop(f, F(lineAt[Math.min(i, lineAt.length - 1)]))}) rotate(${Math.sin((f + i * 20) / 8) * 4}deg)` }} />)}
      </div>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 80, top: 840, width: 880 }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontFamily: DISPLAY, fontSize: 84, color: i === lines.length - 1 ? LIME : PAPER, marginBottom: 20, opacity: ease(f, F(lineAt[i])), transform: `translateX(${(1 - ease(f, F(lineAt[i]), 8)) * 60}px)` }}>{l}</div>
        ))}
      </div>
      {children}
    </Scene>
  );
};

const Kissht: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(58) - 0.05} to={T(69) - 0.1}>
      <div style={{ position: "absolute", left: 80, top: 250, width: 120, height: 120, borderRadius: 60, background: LIME, fontFamily: DISPLAY, fontSize: 80, color: INK, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, F(T(58)))})` }}>3</div>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 230, top: 262, fontFamily: DISPLAY, fontSize: 96, color: PAPER }}>daam</div>
      <div style={{ position: "absolute", left: 80, top: 420, display: "flex", alignItems: "center", gap: 24, opacity: ease(f, F(T(60))) }}>
        <Img src={emo("money-bag")} style={{ width: 130, transform: `rotate(${Math.sin(f / 8) * 5}deg)` }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 56, color: PAPER, lineHeight: 1.05 }}>IPO sasta tha<br /><span style={{ color: LIME, fontSize: 40 }}>~1.4x book value</span></div>
      </div>
      <Stock at={T(65)} name="Kissht (OnEMI)" sub="listed 8 May" a={208.63} b={314.25} pct="51%" up top={620} dec={2} />
    </Scene>
  );
};

const CHECK = [["daam", "sasta ya mehenga?", T(78)], ["rule", "regulator kuch badal sakta hai?", T(81)], ["mood", "market gir raha hai?", T(85)]] as const;
const Checklist: React.FC<{ big?: boolean; at: number }> = ({ big = true, at }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 80, top: big ? 560 : 520, width: 880, boxSizing: "border-box", borderRadius: 36, background: PAPER, padding: "40px 44px", transform: `scale(${pop(f, F(at), 10)})`, boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 3, color: MUTED }}>PAISA PLOT · SAVE KARO</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 70, color: INK, marginTop: 6 }}>IPO se pehle checklist</div>
      {CHECK.map(([k, d, t], i) => {
        const on = f >= F(t);
        return (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 30, opacity: big ? 1 : 0.95 }}>
            <div style={{ width: 84, height: 84, borderRadius: 20, border: `5px solid ${INK}`, background: on ? LIME : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 64, color: INK, transform: `scale(${on ? pop(f, F(t)) : 1})` }}>{on ? "✓" : i + 1}</div>
            <div>
              <div style={{ fontFamily: DISPLAY, fontSize: 56, color: INK }}>{k}</div>
              <div style={{ fontFamily: MONO, fontSize: 28, color: "#4A4740" }}>{d}</div>
            </div>
          </div>
        );
      })}
      <div style={{ fontFamily: MONO, fontSize: 20, color: MUTED, marginTop: 26 }}>opinion, not investment advice</div>
    </div>
  );
};
const Check: React.FC = () => (
  <Scene from={T(69) - 0.1} to={T(90) - 0.05}>
    <Kicker at={T(69)} text="AGLE IPO SE PEHLE" />
    <Checklist at={T(70)} />
  </Scene>
);

const AB: React.FC = () => {
  const f = useCurrentFrame();
  const btn = (k: string, label: string, c: string, at: number, x: number) => (
    <div style={{ position: "absolute", left: x, top: 640, width: 410, height: 410, borderRadius: 40, background: c, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, F(at))})`, boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 190, color: INK, lineHeight: 1 }}>{k}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 70, color: INK }}>{label}</div>
    </div>
  );
  return (
    <Scene from={T(90) - 0.05} to={T(100) - 0.05}>
      <Big at={T(90)} lines={["tum kya karoge?"]} size={110} />
      {btn("A", "apply", LIME, T(93), 80)}
      {btn("B", "ruko", ALERT, T(96), 550)}
      {f >= F(T(98)) && <div data-el="card" data-kind="content" style={{ position: "absolute", left: 240, top: 1140, width: 600, textAlign: "center", fontFamily: DISPLAY, fontSize: 60, color: PAPER, transform: `scale(${pop(f, F(T(98)))})` }}>comment karo 👇</div>}
    </Scene>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={T(100) - 0.05} to={END / 30 + 1}>
      <Kicker at={T(100)} text="US DOST KO BHEJO" />
      <div style={{ position: "absolute", left: 80, top: 300, display: "flex", alignItems: "center", gap: 20, opacity: ease(f, F(T(100))) }}>
        <Img src={emo("send")} style={{ width: 110 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 60, color: PAPER, lineHeight: 1.05 }}>jo har IPO mein<br />apply karta hai 😅</div>
      </div>
      <Checklist big={false} at={T(100) + 0.3} />
      {f >= F(T(116)) && <div style={{ position: "absolute", left: 240, top: 1250, width: 600, textAlign: "center", fontFamily: DISPLAY, fontSize: 52, color: INK, background: LIME, borderRadius: 20, padding: "10px 0", transform: `scale(${pop(f, F(T(116)))})` }}>follow @the.paisa.plot</div>}
    </Scene>
  );
};

// ticker tape along the top of the board
const TAPE = "SBI FUNDS ▼13%   TURTLEMINT ▼60%   GAJA ▼28%   MONEYVIEW ▼19%   ARCIL ▼14%   KISSHT ▲51%   FIBE ▲2.3%   VERITAS ▼2.5%   ";
const Tape: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, top: 1365, width: 1080, height: 50, overflow: "hidden", background: "rgba(216,255,62,0.08)", borderTop: `2px solid rgba(216,255,62,0.25)`, borderBottom: `2px solid rgba(216,255,62,0.25)` }}>
      <div style={{ whiteSpace: "nowrap", fontFamily: MONO, fontSize: 26, lineHeight: "50px", color: LIME, transform: `translateX(${-((f * 4) % 1500)}px)` }}>{TAPE.repeat(4)}</div>
    </div>
  );
};

const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  const groups: { a: number; b: number }[] = [];
  let i = 0;
  while (i < W.length) { let j = i; while (j < W.length - 1 && j - i < 3 && !/[.?!,:]$/.test(W[j].word)) j++; groups.push({ a: i, b: j }); i = j + 1; }
  const g = groups.find((x, n) => sec >= W[x.a].start - 0.05 && (n === groups.length - 1 || sec < W[groups[n + 1].a].start - 0.05));
  if (!g || sec > LAST + 0.4) return null;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1440, left: 60, width: 960, textAlign: "center", fontFamily: DISPLAY, fontSize: 50, whiteSpace: "nowrap", zIndex: 50 }}>
      {W.slice(g.a, g.b + 1).map((w, n) => {
        const c = w.word.replace(/\.\.\.$/, "").replace(/[,!?:]+$/, "").replace(/\.$/, "");
        const on = sec >= w.start - 0.03;
        return <span key={n} style={{ color: on ? (/\d/.test(c) ? LIME : PAPER) : "rgba(242,238,228,0.35)", marginRight: 14, textShadow: "0 3px 12px rgba(0,0,0,0.6)" }}>{c}</span>;
      })}
    </div>
  );
};

const Footer: React.FC = () => (
  <div style={{ position: "absolute", top: 1525, left: 0, width: 1080, textAlign: "center", fontFamily: MONO, fontSize: 19, color: MUTED }}>listing-day close se, 21 Dec 2026 tak · source: Moneycontrol · not investment advice</div>
);

const CUES: [number, "whoosh" | "pop" | "impact" | "ding" | "tick" | "riser"][] = [
  [0, "whoosh"], [T(5), "riser"], [T(10), "impact"], [T(15), "whoosh"], [T(21), "pop"], [T(24), "whoosh"], [T(26), "tick"], [T(29), "whoosh"], [T(32), "impact"],
  [T(34), "whoosh"], [T(38), "pop"], [T(47), "pop"], [T(58), "pop"], [T(66), "ding"], [T(69), "whoosh"], [T(78), "ding"], [T(81), "ding"], [T(85), "ding"],
  [T(93), "pop"], [T(96), "pop"], [T(100), "whoosh"], [T(116), "pop"],
];
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.08} total={END} />
    {CUES.map(([t, n], i) => <Sfx key={i} at={F(t)} name={n} volume={n === "impact" ? 0.42 : n === "riser" ? 0.25 : 0.28} />)}
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: BOARD, backgroundImage: `linear-gradient(${GRID} 2px, transparent 2px), linear-gradient(90deg, ${GRID} 2px, transparent 2px)`, backgroundSize: "60px 60px" }} />
    <Tape />
    <Hook />
    <Tease />
    <Sbi />
    <Turtle />
    <Why />
    <Reason from={T(38) - 0.05} to={T(47) - 0.05} n={1} title="market ka mood" lines={["market gira", "crude oil mehenga"]} lineAt={[T(39) , T(44)]} icons={["chart-decreasing", "oil-drum"]} />
    <Reason from={T(47) - 0.05} to={T(58) - 0.05} n={2} title="rule badle" lines={["IRDAI: commission paper", "Turtlemint ▼"]} lineAt={[T(48), T(56)]} icons={["classical-building", "write"]} />
    <Kissht />
    <Check />
    <AB />
    <Outro />
    <Caption />
    <Footer />
    <Sounds />
  </ReelFrame>
);
