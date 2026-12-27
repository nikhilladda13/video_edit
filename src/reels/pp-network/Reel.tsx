// Reel "pp-network" v2: "Paison ki duniya ka KING banna hai? Ye 6 log contacts mein hone chahiye."
// Look from the user's reference reel (27 Dec): cream grid paper, lime-boxed headings, white object cards
// with a number badge and a tag, tick rows under each card, power-circle ending. Our own words and order.
// CTA: comment NETWORK, guide comes in DM (automation is live).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx } from "../../motion";
import { DISPLAY, INK, LIME, MONO } from "../../paisaplot/Plot";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-network/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-network/vo.wav";
const w = (i: number) => t.at(i, 0);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 0.9) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BG = "#F4F3EE", RED = "#E5382E", GREEN = "#1F8A5B", MINT = "#E6F7EE";
const back = Easing.out(Easing.back(1.6));
const pop = (f: number, at: number, d = 10) => at <= 0 ? 1 : interpolate(f, [at - 2, at + d], [0, 1], { ...clamp, easing: back });
const ease = (f: number, at: number, d = 14) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const img = (n: string) => staticFile(`reels/pp-network/img/${n}.png`);

const S = {
  hook: [0, w(16)],
  n1: [w(16), w(27)],
  n2: [w(27), w(41)],
  n3: [w(41), w(54)],
  n4: [w(54), w(68)],
  n5: [w(68), w(83)],
  n6: [w(83), w(93)],
  power: [w(93), w(100)],
  count: [w(100), w(107)],
  share: [w(107), w(119)],
  cta: [w(119), END],
} as const;

/* ---------------------------------------------------------------- pieces */
const Paper: React.FC = () => (
  <AbsoluteFill style={{ background: BG, backgroundImage: "linear-gradient(rgba(0,0,0,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,0.035) 2px, transparent 2px)", backgroundSize: "54px 54px" }} />
);

const Header: React.FC<{ top: string; main: string; at: number; size?: number; flip?: boolean }> = ({ top, main, at, size = 88, flip }) => {
  const f = useCurrentFrame();
  const a = flip ? 1 : pop(f, at), b = at <= 0 ? 1 : flip ? ease(f, at, 7) : pop(f, at + 4);
  return (
    <div data-el={`head-${at}`} data-kind="content" style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center", fontFamily: DISPLAY, color: INK }}>
      <div style={{ fontSize: 58, lineHeight: 1, letterSpacing: 1, opacity: a, transform: `translateY(${(1 - a) * 24}px)` }}>{top}</div>
      {main ? <div style={{ display: "inline-block", marginTop: 10, fontSize: size, lineHeight: 1.08, background: LIME, border: `5px solid ${INK}`, borderRadius: 12, padding: "2px 26px", boxShadow: `6px 6px 0 ${INK}`, transform: flip ? `scaleY(${0.2 + 0.8 * b})` : `scale(${b}) rotate(${(1 - b) * -4}deg)` }}>{main}</div> : null}
    </div>
  );
};

const Float: React.FC<{ name: string; at: number; w: number; x: number; y: number }> = ({ name, at, w: wd, x, y }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, 16);
  const bob = Math.sin((f - at) / 14) * 7;
  return (
    <Img src={img(name)} style={{ position: "absolute", left: x - wd / 2, top: y, width: wd, opacity: k, transform: `translateY(${(1 - k) * 60 + bob}px) scale(${0.7 + 0.3 * k}) perspective(900px) rotateY(${(1 - k) * 25}deg)`, filter: "drop-shadow(0 26px 22px rgba(0,0,0,0.22))" }} />
  );
};

const Chip: React.FC<{ at: number; x: number; y: number; dark?: boolean; children: React.ReactNode }> = ({ at, x, y, dark, children }) => {
  const f = useCurrentFrame();
  if (f < at - 2) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${pop(f, at)}) rotate(-3deg)`, background: dark ? INK : LIME, color: dark ? LIME : INK, border: `4px solid ${INK}`, borderRadius: 10, padding: "6px 16px", fontFamily: MONO, fontWeight: 800, fontSize: 26, whiteSpace: "nowrap" }}>{children}</div>
  );
};

const Card: React.FC<{ at: number; n: number; tag: string; children: React.ReactNode }> = ({ at, n, tag, children }) => {
  const f = useCurrentFrame();
  const k = at < 0 ? 1 : pop(f, at, 12);
  return (
    <div data-el={`card-${n}`} data-kind="content" style={{ position: "absolute", left: 100, top: 480, width: 840, height: 560, background: "#FFFFFF", borderRadius: 30, border: "3px solid #E4E3DC", boxShadow: "0 24px 50px rgba(0,0,0,0.10)", opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 80}px) scale(${0.9 + 0.1 * k})`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 28, top: 26, width: 66, height: 66, borderRadius: 14, background: LIME, border: `4px solid ${INK}`, fontFamily: DISPLAY, fontSize: 42, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3 }}>{n}</div>
      <div style={{ position: "absolute", right: 28, top: 34, background: MINT, color: GREEN, border: `2px solid #BFE8D2`, borderRadius: 999, padding: "6px 20px", fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2, zIndex: 3 }}>{tag}</div>
      {children}
    </div>
  );
};

const Ticks: React.FC<{ items: [string, number, boolean?][] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 100, top: 1068, width: 840 }}>
      {items.map(([txt, at, bad], i) => {
        if (f < at - 2) return null;
        const k = pop(f, at);
        return (
          <div key={i} data-el={`tick-${at}`} data-kind="content" style={{ display: "flex", alignItems: "center", gap: 18, height: 64, marginBottom: 12, background: bad ? RED : "#FFFFFF", border: `3px solid ${bad ? RED : "#E4E3DC"}`, borderRadius: 14, padding: "0 22px", boxShadow: "0 8px 18px rgba(0,0,0,0.06)", opacity: k, transform: `translateX(${(1 - k) * -50}px)` }}>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: bad ? "#FFF" : LIME, border: `3px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 24, color: bad ? RED : INK }}>{bad ? "!" : "✓"}</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 40, letterSpacing: 1, color: bad ? "#FFF" : INK }}>{txt}</div>
          </div>
        );
      })}
    </div>
  );
};

const Coin: React.FC<{ x: number; y: number; at: number; s?: number }> = ({ x, y, at, s = 70 }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2 + Math.sin((f + x) / 11) * 9, width: s, height: s, borderRadius: s, background: "linear-gradient(145deg,#FFE07A,#F2B705)", border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: s * 0.5, color: INK, transform: `scale(${k}) rotate(${Math.sin((f + x) / 20) * 12}deg)`, boxShadow: "0 10px 16px rgba(0,0,0,0.18)" }}>₹</div>
  );
};

/* ---------------------------------------------------------------- scenes */
const Rays: React.FC<{ at: number; x: number; y: number; size: number }> = ({ at, x, y, size }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, 12);
  return <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, opacity: 0.55 * k, transform: `rotate(${(f - at) * 1.2}deg) scale(${0.6 + 0.4 * k})`, background: `repeating-conic-gradient(${LIME} 0deg 10deg, transparent 10deg 24deg)`, WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 70%)", maskImage: "radial-gradient(circle, black 30%, transparent 70%)" }} />;
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const SIRF = w(4), KAUN = w(9), TUM = w(11);
  const v = Math.round(interpolate(f, [0, 16], [9874288, 10000000], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const land = 16;
  const shake = (at: number) => (f >= at && f < at + 10 ? Math.sin((f - at) * 2.6) * (10 - (f - at)) * 2.2 : 0);
  const sx = shake(land) + shake(KAUN);
  const punch = interpolate(f, [0, 8], [1.12, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bag = interpolate(f, [3, 14], [0, 1], { ...clamp, easing: back });
  const up = ease(f, SIRF, 12);
  const phoneK = pop(f, SIRF + 2, 12);
  const known = 0;
  return (
    <div data-fx="shake" style={{ position: "absolute", inset: 0, transform: `translateX(${sx}px) scale(${punch})` }}>
      <div data-el="hookhead" data-kind="content" style={{ position: "absolute", left: 60, right: 120, top: 240, textAlign: "center", fontFamily: DISPLAY, color: INK }}>
        <div style={{ fontSize: 64, lineHeight: 1 }}>₹1 CRORE KA BUSINESS</div>
        {f >= SIRF - 2 ? (
          <div style={{ display: "inline-block", marginTop: 10, fontSize: 92, lineHeight: 1.05, background: LIME, border: `6px solid ${INK}`, borderRadius: 14, padding: "0 28px", boxShadow: `6px 6px 0 ${INK}`, transform: `scale(${interpolate(f, [SIRF - 2, SIRF + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) })}) rotate(-2deg)` }}>SIRF 6 PHONE NUMBER!</div>
        ) : null}
      </div>
      {/* money: big on frame 1, then shrinks to a badge top-left */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${-300 * up}px, ${-40 * up}px) scale(${1 - 0.55 * up})`, transformOrigin: "540px 480px", opacity: 1 - up }}>
        <div data-el="networth" data-kind="content" style={{ position: "absolute", left: 110, top: 470, width: 820, height: 220, background: INK, borderRadius: 28, boxShadow: "0 26px 46px rgba(0,0,0,0.28)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: f >= land ? `6px solid ${LIME}` : "6px solid #333" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: LIME }}>BUSINESS</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 136, lineHeight: 1.02, color: f >= land ? LIME : "#FFFFFF" }}>₹{v.toLocaleString("en-IN")}</div>
        </div>
        {f < SIRF + 12 ? (
          <div style={{ opacity: 1 - ease(f, SIRF, 10) }}>
            <Img src={img("briefcase")} style={{ position: "absolute", left: 370, top: 730, width: 340, filter: "drop-shadow(0 30px 24px rgba(0,0,0,0.25))", transform: `scale(${bag}) rotate(${(1 - bag) * -20}deg)`, transformOrigin: "50% 100%" }} />
            {Array.from({ length: 8 }).map((_, i) => {
              const ang = (i / 8) * Math.PI * 2 - Math.PI / 2;
              const k = ease(f, 12 + i, 14);
              const r = 210 + 120 * k;
              return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * r * k - 34, top: 930 + Math.sin(ang) * r * k * 0.75 - 34, width: 68, height: 68, borderRadius: 68, background: "linear-gradient(145deg,#FFE07A,#F2B705)", border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 36, opacity: k, transform: `scale(${k}) rotate(${(f - 12) * 6 + i * 40}deg)` }}>₹</div>;
            })}
          </div>
        ) : null}
      </div>
      {/* phone with 6 locked contacts */}
      {f >= SIRF ? (
        <div data-el="phone" data-kind="content" style={{ position: "absolute", left: 320, top: 470, width: 440, height: 745, background: INK, borderRadius: 56, padding: 18, boxSizing: "border-box", boxShadow: "0 30px 60px rgba(0,0,0,0.3)", transform: `translateY(${(1 - phoneK) * 500}px) rotate(${(1 - phoneK) * 8}deg)` }}>
          <div style={{ width: "100%", height: "100%", background: "#FFF", borderRadius: 44, overflow: "hidden", position: "relative" }}>
            <div style={{ width: 120, height: 26, borderRadius: 20, background: INK, margin: "12px auto 0" }} />
            <div style={{ fontFamily: DISPLAY, fontSize: 40, padding: "14px 26px 8px" }}>CONTACTS</div>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const k = pop(f, SIRF + 6 + i * 3, 8);
              const tick = i < known;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, margin: "0 16px 8px", padding: "8px 12px", borderRadius: 16, background: tick ? LIME : "#F1F1EC", border: `3px solid ${tick ? INK : "#E1E1DA"}`, transform: `translateX(${(1 - k) * 300}px)`, opacity: k }}>
                  <div style={{ width: 58, height: 58, borderRadius: 58, background: INK, color: LIME, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 32 }}>{i + 1}</div>
                  <div style={{ flex: 1, fontFamily: DISPLAY, fontSize: 36, color: INK }}>{tick ? "✓ SAVED" : "🔒 ???"}</div>
                  <div style={{ fontSize: 30 }}>📞</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
      {f >= KAUN - 2 && f < TUM ? (
        <div style={{ position: "absolute", left: 60, right: 120, top: 1225, display: "flex", justifyContent: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 104, color: "#FFF", background: RED, border: `6px solid ${INK}`, borderRadius: 16, padding: "0 34px", boxShadow: `6px 6px 0 ${INK}`, transform: `scale(${interpolate(f, [KAUN - 2, KAUN + 5], [2.6, 1], { ...clamp, easing: Easing.out(Easing.cubic) })}) rotate(4deg)` }}>KAUNSE 6?</div>
        </div>
      ) : null}
      {f >= TUM - 2 ? (
        <div style={{ position: "absolute", left: 60, right: 120, top: 1235, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, transform: `scale(${pop(f, TUM) * (f > TUM + 10 ? 1 + 0.03 * Math.sin((f - TUM) / 3) : 1)})` }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 64, background: "#FFF", border: `5px solid ${INK}`, borderRadius: 14, padding: "4px 24px" }}>TUMHARE PAAS</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 96, background: LIME, border: `6px solid ${INK}`, borderRadius: 14, padding: "0 24px", boxShadow: `5px 5px 0 ${INK}` }}>{known ? known : "?"}/6</div>
        </div>
      ) : null}
    </div>
  );
};

const ROLES = ["POLITICIAN", "CA", "BANKER", "INVESTOR", "OWNER", "LAWYER"];
const Circle: React.FC<{ at: number; nodesAt: number; hex?: boolean; cy?: number; locked?: boolean }> = ({ at, nodesAt, hex, cy = 790, locked }) => {
  const f = useCurrentFrame();
  const cx = 510, R = 290;
  const pts = ROLES.map((_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as const;
  });
  const k0 = pop(f, at, 12);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <div data-el={`circle-${at}`} data-kind="content" style={{ position: "absolute", left: cx - R - 100, top: cy - R - 60, width: 2 * R + 200, height: 2 * R + 160 }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2].map((r) => {
          const p = ((f - at) / 45 + r / 3) % 1;
          return <circle key={r} cx={cx} cy={cy} r={110 + p * 230} fill="none" stroke={GREEN} strokeOpacity={0.35 * (1 - p) * k0} strokeWidth={4} />;
        })}
        {hex ? <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="rgba(216,255,62,0.18)" stroke={INK} strokeWidth={6} strokeDasharray={2400} strokeDashoffset={2400 * (1 - ease(f, nodesAt, 24))} /> : null}
        {pts.map(([x, y], i) => {
          const k = ease(f, nodesAt + i * 4, 12);
          return <line key={i} x1={cx} y1={cy} x2={cx + (x - cx) * k} y2={cy + (y - cy) * k} stroke={INK} strokeWidth={4} strokeDasharray="10 10" opacity={0.7} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: cx - 105, top: cy - 105, width: 210, height: 210, borderRadius: 210, background: INK, border: `8px solid ${LIME}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${k0})`, boxShadow: "0 18px 40px rgba(0,0,0,0.3)" }}>
        <Img src={staticFile("emoji/crown.png")} style={{ width: 70, height: 70, marginTop: -6 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 64, color: LIME, lineHeight: 1 }}>YOU</div>
      </div>
      {pts.map(([x, y], i) => {
        const k = pop(f, nodesAt + i * 4);
        return (
          <div key={i} style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, transform: `scale(${k})`, textAlign: "center" }}>
            <div style={{ width: 120, height: 120, borderRadius: 120, background: "#FFF", border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 60, boxShadow: `4px 4px 0 ${INK}` }}>{i + 1}</div>
            <div style={{ position: "absolute", left: -40, width: 200, top: 128, boxSizing: "border-box", fontFamily: MONO, fontWeight: 800, fontSize: 24, background: LIME, border: `3px solid ${INK}`, borderRadius: 8, padding: "2px 6px" }}>{locked ? "🔒 ???" : ROLES[i]}</div>
          </div>
        );
      })}
    </div>
  );
};

const King: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Header top="PAISON KI DUNIYA KA" main="KING?" at={0} size={110} />
      <Circle at={0} nodesAt={w(18)} locked />
      <div style={{ position: "absolute", left: 60, right: 120, top: 1240, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `scale(${pop(f, w(18))})`, background: INK, color: LIME, borderRadius: 999, padding: "8px 40px", fontFamily: DISPLAY, fontSize: 52 }}>6 CONNECTIONS</div>
      </div>
    </>
  );
};

type N = { n: number; role: string; tag: string; img: string; iw: number; iy: number; s: readonly [number, number]; chips?: [string, number, number, number, boolean?][]; ticks: [string, number, boolean?][] };
const NUMS: N[] = [
  { n: 1, role: "POLITICIANS", tag: "POLICY & POWER", img: "parliament", iw: 600, iy: 125, s: S.n1, ticks: [["SYSTEM KAISE CHALTA HAI", w(19)], ["ANDAR KI JAANKARI", w(23)]] },
  { n: 2, role: "CA", tag: "TAX & STRATEGY", img: "calculator", iw: 470, iy: 150, s: S.n2, chips: [["TAX", w(29), 560, 170], ["GST", w(31), 600, 260, true], ["ITR ✓", w(36), 560, 350]], ticks: [["TAX BACHATE HAIN", w(29)], ["MONEY MANAGEMENT", w(34)], ["POORA HISAAB", w(36)]] },
  { n: 3, role: "BANKERS", tag: "LIQUIDITY & ACCESS", img: "bank", iw: 430, iy: 120, s: S.n3, chips: [["CREDIT LINE", w(43), 40, 440, true], ["CAPITAL", w(45), 610, 150]], ticks: [["BADA LOAN", w(43)], ["CAPITAL", w(45)], ["NAYE MAUKE", w(49)]] },
  { n: 4, role: "INVESTORS", tag: "COMPOUNDING & ROI", img: "chart", iw: 640, iy: 150, s: S.n4, ticks: [["SMART INVESTING", w(59)], ["PAISA KHUD PAISA BANAYE", w(63)]] },
  { n: 5, role: "BUSINESS OWNERS", tag: "SCALE & EXECUTION", img: "building", iw: 520, iy: 130, s: S.n5, chips: [["OPEN 24×7", w(69), 40, 140, true], ["↗ 10x", w(77), 640, 150]], ticks: [["EXPERIENCE", w(72)], ["NETWORK", w(74)], ["10X TEZ GROWTH", w(77)]] },
  { n: 6, role: "LAWYERS", tag: "LEGAL SHIELD", img: "scales", iw: 420, iy: 130, s: S.n6, chips: [["100% PROTECTED", w(85), 520, 150, true]], ticks: [["LEGAL SAFETY", w(85)], ["GALAT AGREEMENT = KAMAAI DOOB", w(88), true]] },
];

const Slide: React.FC<{ d: N; at: number; out?: boolean }> = ({ d, at, out }) => {
  const f = useCurrentFrame();
  const k = out ? ease(f, at, 9) : ease(f, at, 12);
  const x = out ? -700 * k : 700 * (1 - k);
  const bob = Math.sin((f - at) / 14) * 7;
  return (
    <Img src={img(d.img)} style={{ position: "absolute", left: 420 - d.iw / 2 + x, top: d.iy + (out ? 0 : bob), width: d.iw, transform: `rotate(${out ? -8 * k : 8 * (1 - k)}deg)`, filter: "drop-shadow(0 26px 22px rgba(0,0,0,0.22))" }} />
  );
};

const NumScene: React.FC<{ d: N }> = ({ d }) => {
  const f = useCurrentFrame();
  const a = d.s[0];
  const first = d.n === 1;
  const prev = first ? null : NUMS[d.n - 2];
  const sinkK = d.n === 6 ? interpolate(f, [w(92), w(92) + 10], [0, 1], clamp) : 0;
  return (
    <>
      <Header top={`NUMBER ${d.n}:`} main={d.role} at={a} size={d.role.length > 12 ? 76 : 88} flip={!first} />
      <Card at={first ? a + 2 : -1} n={d.n} tag={d.tag}>
        {prev && f < a + 10 ? <Slide d={prev} at={a} out /> : null}
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${sinkK * 30}px)`, filter: sinkK ? `grayscale(${sinkK})` : undefined }}>
          <Slide d={d} at={first ? a + 4 : a + 2} />
        </div>
        {(d.chips ?? []).map(([txt, at, x, y, dark], i) => <Chip key={i} at={at} x={x} y={y} dark={dark}>{txt}</Chip>)}
      </Card>
      {prev && f < a + 9 ? <div style={{ opacity: 1 - ease(f, a, 8), transform: `translateX(${-120 * ease(f, a, 8)}px)` }}><Ticks items={prev.ticks.map(([t2, , bad]) => [t2, 0, bad] as [string, number, boolean?])} /></div> : null}
      <Ticks items={d.ticks} />
    </>
  );
};

const Power: React.FC = () => (
  <>
    <Header top="YAHI 6 LOG" main="ASLI POWER CIRCLE" at={S.power[0]} size={80} />
    <Circle at={S.power[0]} nodesAt={S.power[0] + 2} hex cy={820} />
  </>
);

const Count: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.count[0];
  const n = f < w(102) ? 0 : Math.min(6, Math.floor((f - w(102)) / 4));
  return (
    <>
      <Header top="IMAANDAARI SE" main="GINO!" at={a} size={110} />
      <div data-el="countcard" data-kind="content" style={{ position: "absolute", left: 120, top: 500, width: 800, background: "#FFF", border: `5px solid ${INK}`, borderRadius: 28, boxShadow: `8px 8px 0 ${INK}`, padding: "34px 30px", textAlign: "center", transform: `scale(${pop(f, a + 3)})` }}>
        <div style={{ display: "inline-block", fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 3, background: LIME, border: `3px solid ${INK}`, borderRadius: 999, padding: "4px 18px" }}>DROP YOUR SCORE BELOW</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 70, lineHeight: 1.1, marginTop: 18 }}>INMEIN SE KITNE<br />TUMHARE PHONE MEIN?</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 200, lineHeight: 1, marginTop: 10, color: INK }}>{n}<span style={{ color: "#BDBDB5" }}>/6</span></div>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 10 }}>
          {ROLES.map((r, i) => <div key={i} style={{ width: 90, height: 18, borderRadius: 9, background: i < n ? LIME : "#E4E3DC", border: `3px solid ${INK}` }} />)}
        </div>
      </div>
      {false ? (
        <div style={{ position: "absolute", left: 60, right: 120, top: 1180, display: "flex", justifyContent: "center", transform: `scale(${pop(f, w(107))})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, background: INK, color: LIME, borderRadius: 999, padding: "10px 36px", fontFamily: DISPLAY, fontSize: 52 }}>
            <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 54, height: 54 }} />NUMBER COMMENT KARO
          </div>
        </div>
      ) : null}
    </>
  );
};

const FollowCard: React.FC<{ at: number; click: number }> = ({ at, click }) => {
  const f = useCurrentFrame();
  if (f < at - 2) return null;
  const done = f >= click + 4;
  const press = interpolate(f, [click, click + 3, click + 7], [1, 0.88, 1], clamp);
  return (
    <div data-el="follow" data-kind="content" style={{ position: "absolute", left: 110, top: 500, width: 820, height: 180, display: "flex", alignItems: "center", gap: 26, background: INK, borderRadius: 28, padding: "0 30px", boxShadow: "0 20px 40px rgba(0,0,0,0.25)", transform: `scale(${pop(f, at)})` }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: LIME, border: "5px solid #FFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 32, lineHeight: 0.9, textAlign: "center" }}>paisa<br />plot.</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 44, color: "#FFF" }}>@the.paisa.plot</div>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: "#9A9A9A", letterSpacing: 2 }}>PAISA · BUSINESS · INDIA</div>
      </div>
      <div style={{ transform: `scale(${press})`, background: done ? "#333" : LIME, color: done ? "#FFF" : INK, borderRadius: 999, padding: "12px 30px", fontFamily: DISPLAY, fontSize: 40 }}>{done ? "FOLLOWING ✓" : "+ FOLLOW"}</div>
      {f >= click - 8 && f < click + 14 ? <Img src={staticFile("emoji/point.png")} style={{ position: "absolute", right: 90, top: 120, width: 80, transform: `translateY(${interpolate(f, [click - 8, click], [50, 0], clamp)}px)` }} /> : null}
    </div>
  );
};

const CommentBox: React.FC<{ at: number; dm: number }> = ({ at, dm }) => {
  const f = useCurrentFrame();
  if (f < at - 2) return null;
  const typed = "NETWORK".slice(0, Math.max(0, Math.floor((f - at) / 3)));
  return (
    <div style={{ position: "absolute", left: 110, top: 760, width: 820, transform: `translateY(${(1 - pop(f, at)) * 40}px)`, opacity: pop(f, at) }}>
      <div data-el="comment" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 18, background: "#FFF", border: `5px solid ${INK}`, borderRadius: 999, padding: "18px 32px", boxShadow: `6px 6px 0 ${INK}` }}>
        <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 56, height: 56 }} />
        <span style={{ fontFamily: DISPLAY, fontSize: 64, color: INK }}>{typed}<span style={{ opacity: f % 20 < 10 ? 1 : 0 }}>|</span></span>
      </div>
      {false ? (
        <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 24, background: "#FFF", border: `3px solid #E4E3DC`, borderRadius: 24, padding: "22px 28px", boxShadow: "0 16px 30px rgba(0,0,0,0.10)", transform: `scale(${pop(f, dm)})` }}>
          <div style={{ width: 96, height: 120, borderRadius: 12, background: RED, color: "#FFF", fontFamily: DISPLAY, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", border: `4px solid ${INK}` }}>PDF</div>
          <div>
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: GREEN, letterSpacing: 2 }}>DM MEIN AAYEGI</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 56, lineHeight: 1.05 }}>NETWORK GUIDE 📩</div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

const GuideCard: React.FC<{ at: number; dm: number }> = ({ at, dm }) => {
  const f = useCurrentFrame();
  if (f < at - 2) return null;
  const arrived = f >= dm;
  return (
    <div data-el="guide" data-kind="content" style={{ position: "absolute", left: 110, top: 1010, width: 820, display: "flex", alignItems: "center", gap: 24, background: "#FFF", border: `3px solid ${arrived ? GREEN : "#E4E3DC"}`, borderRadius: 24, padding: "22px 28px", boxShadow: "0 16px 30px rgba(0,0,0,0.10)", transform: `scale(${pop(f, at)}) translateY(${Math.sin(f / 12) * 4}px)` }}>
      <div style={{ width: 96, height: 120, borderRadius: 12, background: RED, color: "#FFF", fontFamily: DISPLAY, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", border: `4px solid ${INK}` }}>PDF</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: GREEN, letterSpacing: 2 }}>{arrived ? "DM MEIN AA GAYI ✓" : "FREE GUIDE"}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 56, lineHeight: 1.05 }}>NETWORK GUIDE 📩</div>
      </div>
    </div>
  );
};

const FRIENDS: [string, string][] = [["DOST", "#FFB4A2"], ["BHAI", "#A0E7E5"], ["PARTNER", "#B4F8C8"], ["CA DOST", "#FBE7C6"]];
const Share: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.share[0];
  const send = w(112);
  const sent = f >= send + 3;
  const press = interpolate(f, [send, send + 3, send + 7], [1, 0.9, 1], clamp);
  const crownK = interpolate(f, [w(116) - 2, w(116) + 10], [0, 1], { ...clamp, easing: back });
  return (
    <>
      <Header top="YE REEL US DOST KO" main="SEND KARO" at={a} size={104} />
      {f >= w(116) - 2 ? <Rays at={w(116)} x={540} y={1110} size={820} /> : null}
      <div data-el="sharesheet" data-kind="content" style={{ position: "absolute", left: 110, top: 500, width: 820, boxSizing: "border-box", background: "#FFF", borderRadius: 32, border: `5px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, padding: "28px 30px", transform: `translateY(${(1 - pop(f, a + 2, 12)) * 300}px)` }}>
        <div style={{ width: 90, height: 8, borderRadius: 8, background: "#DDD", margin: "0 auto 18px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: DISPLAY, fontSize: 46 }}>
          <Img src={staticFile("emoji/send.png")} style={{ width: 50, height: 50 }} />SEND TO
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 26 }}>
          {FRIENDS.map(([name, col], i) => {
            const on = f >= a + 10 + i * 6;
            const k = pop(f, a + 10 + i * 6, 8);
            return (
              <div key={i} style={{ width: 170, textAlign: "center" }}>
                <div style={{ position: "relative", width: 140, height: 140, margin: "0 auto", borderRadius: 140, background: col, border: `5px solid ${on ? INK : "#CCC"}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 60, color: INK }}>
                  {name[0]}
                  {on ? <div style={{ position: "absolute", right: -6, bottom: -6, width: 54, height: 54, borderRadius: 54, background: LIME, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, transform: `scale(${k})` }}>✓</div> : null}
                </div>
                <div style={{ marginTop: 12, fontFamily: MONO, fontWeight: 800, fontSize: 24 }}>{name}</div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 30, transform: `scale(${press})`, background: sent ? GREEN : INK, color: sent ? "#FFF" : LIME, borderRadius: 18, padding: "18px 0", textAlign: "center", fontFamily: DISPLAY, fontSize: 54 }}>{sent ? "SENT ✓" : "SEND"}</div>
        {f >= send - 8 && f < send + 12 ? <Img src={staticFile("emoji/point.png")} style={{ position: "absolute", left: 380, bottom: -70, width: 90, transform: `translateY(${interpolate(f, [send - 8, send], [60, 0], clamp)}px)` }} /> : null}
      </div>
      {sent && f < send + 24 ? <Img src={staticFile("emoji/plane.png")} style={{ position: "absolute", left: interpolate(f, [send + 3, send + 24], [480, 1000], clamp), top: interpolate(f, [send + 3, send + 24], [980, 380], clamp), width: 110 }} /> : null}
      {f >= w(116) - 2 ? (
        <div data-el="kingx2" data-kind="content" style={{ position: "absolute", left: 60, right: 120, top: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, transform: `scale(${crownK})` }}>
          <Img src={staticFile("emoji/crown.png")} style={{ width: 120, height: 120 }} />
          <div style={{ fontFamily: DISPLAY, fontSize: 96, background: LIME, border: `6px solid ${INK}`, borderRadius: 14, padding: "0 28px", boxShadow: `6px 6px 0 ${INK}`, transform: "rotate(-3deg)" }}>DONO KING</div>
        </div>
      ) : null}
    </>
  );
};

const Cta: React.FC = () => (
  <>
    <Header top="POORI GUIDE CHAHIYE?" main="COMMENT KARO" at={S.cta[0]} size={100} />
    <CommentBox at={w(123)} dm={99999} />
    <GuideCard at={S.cta[0] + 4} dm={w(125) + 4} />
  </>
);

const Visuals: React.FC = () => (
  <>
    <Paper />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    {NUMS.map((d) => (
      <SceneBlock key={d.n} name={`n${d.n}`} from={d.s[0]} to={d.s[1]}><NumScene d={d} /></SceneBlock>
    ))}
    <SceneBlock name="power" from={S.power[0]} to={S.power[1]}><Power /></SceneBlock>
    <SceneBlock name="count" from={S.count[0]} to={S.count[1]}><Count /></SceneBlock>
    <SceneBlock name="share" from={S.share[0]} to={S.share[1]}><Share /></SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}><Cta /></SceneBlock>
  </>
);

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  let i = words.findIndex((x) => x.start <= s && s < x.end + 0.15);
  if (i < 0) { i = words.findIndex((x) => x.start > s) - 1; if (i < 0) return null; }
  if (words[i].end + 0.5 < s) return null;
  const g = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 120, top: 1400, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 6, background: "#FFF", border: "3px solid #E4E3DC", borderRadius: 16, padding: "10px 14px", boxShadow: "0 10px 24px rgba(0,0,0,0.08)" }}>
        {words.slice(g, g + 4).map((x, j) => (
          <span key={j} style={{ fontFamily: DISPLAY, fontSize: 46, lineHeight: 1.1, color: INK, background: g + j === i ? LIME : "transparent", padding: "0 10px", borderRadius: 8 }}>{x.word.replace(/[.,!?…"]+$/g, "").toUpperCase()}</span>
        ))}
      </div>
    </div>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/pulse.wav")} loop volume={(f) => 0.09 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    {Object.values(S).map(([a], i) => (i ? <Sfx key={i} at={a} name="whoosh" volume={0.32} /> : null))}
    <Sfx at={1} name="impact" volume={0.45} />
    <Sfx at={16} name="ding" volume={0.35} />
    <Sfx at={w(9)} name="impact" volume={0.55} />
    <Sfx at={w(4)} name="impact" volume={0.4} />
    <Sfx at={8} name="whoosh" volume={0.3} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Sfx key={i} at={w(4) + 6 + i * 3} name="pop" volume={0.22} />)}
    {NUMS.flatMap((d) => d.ticks.map(([, at], j) => <Sfx key={`${d.n}-${j}`} at={at} name="pop" volume={0.28} />))}
    <Sfx at={w(92)} name="glitch" volume={0.35} />
    <Sfx at={w(102)} name="riser" volume={0.22} />
    <Sfx at={w(112)} name="click" volume={0.45} />
    {[0, 1, 2, 3].map((i) => <Sfx key={`f${i}`} at={S.share[0] + 10 + i * 6} name="pop" volume={0.25} />)}
    <Sfx at={w(112) + 4} name="whoosh" volume={0.35} />
    <Sfx at={w(123)} name="click" volume={0.3} />
    <Sfx at={w(125) + 4} name="ding" volume={0.4} />
    <Sfx at={w(116)} name="impact" volume={0.45} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Captions />
    <Sounds />
  </ReelFrame>
);
