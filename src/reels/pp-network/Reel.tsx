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
  hook: [0, w(8)],
  king: [w(8), w(26)],
  n1: [w(26), w(42)],
  n2: [w(42), w(56)],
  n3: [w(56), w(71)],
  n4: [w(71), w(85)],
  n5: [w(85), w(100)],
  n6: [w(100), w(110)],
  power: [w(110), w(117)],
  count: [w(117), w(132)],
  cta: [w(132), w(161)],
  end: [w(161), END],
} as const;

/* ---------------------------------------------------------------- pieces */
const Paper: React.FC = () => (
  <AbsoluteFill style={{ background: BG, backgroundImage: "linear-gradient(rgba(0,0,0,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,0.035) 2px, transparent 2px)", backgroundSize: "54px 54px" }} />
);

const Header: React.FC<{ top: string; main: string; at: number; size?: number }> = ({ top, main, at, size = 88 }) => {
  const f = useCurrentFrame();
  const a = pop(f, at), b = at <= 0 ? 1 : pop(f, at + 4);
  return (
    <div data-el={`head-${at}`} data-kind="content" style={{ position: "absolute", left: 60, right: 120, top: 250, textAlign: "center", fontFamily: DISPLAY, color: INK }}>
      <div style={{ fontSize: 58, lineHeight: 1, letterSpacing: 1, opacity: a, transform: `translateY(${(1 - a) * 24}px)` }}>{top}</div>
      <div style={{ display: "inline-block", marginTop: 10, fontSize: size, lineHeight: 1.08, background: LIME, border: `5px solid ${INK}`, borderRadius: 12, padding: "2px 26px", boxShadow: `6px 6px 0 ${INK}`, transform: `scale(${b}) rotate(${(1 - b) * -4}deg)` }}>{main}</div>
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
  const k = pop(f, at, 12);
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
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [0, 18], [9874288, 10000000], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <>
      <Header top="SIRF KARODPATI" main="BANNA HAI?" at={0} />
      <div data-el="networth" data-kind="content" style={{ position: "absolute", left: 130, top: 480, width: 780, height: 190, background: INK, borderRadius: 26, boxShadow: "0 22px 40px rgba(0,0,0,0.25)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: LIME, opacity: 0.8 }}>NET WORTH TARGET</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 112, lineHeight: 1.05, color: f >= 18 ? LIME : "#FFFFFF" }}>₹{v.toLocaleString("en-IN")}</div>
      </div>
      <Float name="briefcase" at={4} w={360} x={520} y={720} />
      <Coin x={230} y={800} at={8} /><Coin x={830} y={790} at={11} /><Coin x={210} y={1020} at={14} /><Coin x={850} y={1040} at={17} />
      <div style={{ position: "absolute", left: 0, right: 120, top: 1180, display: "flex", justifyContent: "center", paddingLeft: 60 }}>
        <div style={{ transform: `scale(${pop(f, w(6))})`, background: LIME, border: `5px solid ${INK}`, borderRadius: 999, padding: "8px 46px", fontFamily: DISPLAY, fontSize: 58, boxShadow: `5px 5px 0 ${INK}` }}>BUSINESS</div>
      </div>
    </>
  );
};

const ROLES = ["POLITICIAN", "CA", "BANKER", "INVESTOR", "OWNER", "LAWYER"];
const Circle: React.FC<{ at: number; nodesAt: number; hex?: boolean; cy?: number }> = ({ at, nodesAt, hex, cy = 790 }) => {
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
            <div style={{ position: "absolute", left: -40, width: 200, top: 128, boxSizing: "border-box", fontFamily: MONO, fontWeight: 800, fontSize: 24, background: LIME, border: `3px solid ${INK}`, borderRadius: 8, padding: "2px 6px" }}>{ROLES[i]}</div>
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
      <Header top="PAISON KI DUNIYA KA" main="KING?" at={S.king[0]} size={110} />
      <Circle at={S.king[0] + 3} nodesAt={w(18)} />
      <div style={{ position: "absolute", left: 60, right: 120, top: 1240, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `scale(${pop(f, w(18))})`, background: INK, color: LIME, borderRadius: 999, padding: "8px 40px", fontFamily: DISPLAY, fontSize: 52 }}>6 CONNECTIONS</div>
      </div>
    </>
  );
};

type N = { n: number; role: string; tag: string; img: string; iw: number; iy: number; s: readonly [number, number]; chips?: [string, number, number, number, boolean?][]; ticks: [string, number, boolean?][] };
const NUMS: N[] = [
  { n: 1, role: "POLITICIANS", tag: "POLICY & POWER", img: "parliament", iw: 600, iy: 125, s: S.n1, ticks: [["SYSTEM KAISE CHALTA HAI", w(29)], ["BADE FAISLE", w(33)]] },
  { n: 2, role: "CA", tag: "TAX & STRATEGY", img: "calculator", iw: 470, iy: 150, s: S.n2, chips: [["TAX", w(44), 560, 170], ["GST", w(46), 600, 260, true], ["ITR ✓", w(51), 560, 350]], ticks: [["TAX BACHATE HAIN", w(44)], ["MONEY MANAGEMENT", w(49)], ["POORA HISAAB", w(51)]] },
  { n: 3, role: "BANKERS", tag: "LIQUIDITY & ACCESS", img: "bank", iw: 430, iy: 120, s: S.n3, chips: [["CAPITAL", w(60), 610, 150], ["CREDIT LINE", w(58), 40, 440, true]], ticks: [["BADA LOAN", w(58)], ["CAPITAL", w(60)], ["NAYE MAUKE", w(63)]] },
  { n: 4, role: "INVESTORS", tag: "COMPOUNDING & ROI", img: "chart", iw: 640, iy: 150, s: S.n4, ticks: [["SMART INVESTING", w(76)], ["PAISA KHUD PAISA BANAYE", w(80)]] },
  { n: 5, role: "BUSINESS OWNERS", tag: "SCALE & EXECUTION", img: "building", iw: 520, iy: 130, s: S.n5, chips: [["OPEN 24×7", w(86), 40, 140, true], ["↗ 10x", w(94), 640, 150]], ticks: [["EXPERIENCE", w(89)], ["NETWORK", w(91)], ["10X TEZ GROWTH", w(94)]] },
  { n: 6, role: "LAWYERS", tag: "LEGAL SHIELD", img: "scales", iw: 420, iy: 130, s: S.n6, chips: [["100% PROTECTED", w(102), 520, 150, true]], ticks: [["LEGAL SAFETY", w(102)], ["GALAT AGREEMENT = KAMAAI DOOB", w(105), true]] },
];

const NumScene: React.FC<{ d: N }> = ({ d }) => {
  const f = useCurrentFrame();
  const a = d.s[0];
  const sinkK = d.n === 6 ? interpolate(f, [w(109), w(109) + 10], [0, 1], clamp) : 0;
  return (
    <>
      <Header top={`NUMBER ${d.n}:`} main={d.role} at={a} size={d.role.length > 12 ? 76 : 88} />
      <Card at={a + 2} n={d.n} tag={d.tag}>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${sinkK * 30}px)`, filter: sinkK ? `grayscale(${sinkK})` : undefined }}>
          <Float name={d.img} at={a + 6} w={d.iw} x={420} y={d.iy} />
        </div>
        {(d.chips ?? []).map(([txt, at, x, y, dark], i) => <Chip key={i} at={at} x={x} y={y} dark={dark}>{txt}</Chip>)}
      </Card>
      <Ticks items={d.ticks} />
      {f < a + 16 ? <div style={{ position: "absolute", inset: 0, background: LIME, opacity: interpolate(f, [a, a + 6], [0.35, 0], clamp) }} /> : null}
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
  const n = f < w(121) ? 0 : Math.min(6, Math.floor((f - w(121)) / 5) % 7);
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
      {f >= w(128) - 2 ? (
        <div style={{ position: "absolute", left: 60, right: 120, top: 1180, display: "flex", justifyContent: "center", transform: `scale(${pop(f, w(128))})` }}>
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

const Cta: React.FC = () => (
  <>
    <GuideCard at={S.cta[0] + 4} dm={w(157)} />
    <Header top="NETWORK BANANA HAI?" main="COMMENT: NETWORK" at={S.cta[0]} size={80} />
    <FollowCard at={w(144)} click={w(146)} />
    <CommentBox at={w(149)} dm={w(153)} />
  </>
);

const End: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.end[0];
  return (
    <>
      <Header top="AUR BANO PAISON KI DUNIYA KE" main="KING!" at={a} size={130} />
      <Circle at={a} nodesAt={a} hex cy={830} />
      <Img src={staticFile("emoji/crown.png")} style={{ position: "absolute", left: 430, top: 520, width: 160, transform: `translateY(${interpolate(f, [w(167), w(167) + 10], [-200, 0], { ...clamp, easing: Easing.bounce })}px)`, opacity: f >= w(167) - 2 ? 1 : 0 }} />
    </>
  );
};

const Visuals: React.FC = () => (
  <>
    <Paper />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    <SceneBlock name="king" from={S.king[0]} to={S.king[1]}><King /></SceneBlock>
    {NUMS.map((d) => (
      <SceneBlock key={d.n} name={`n${d.n}`} from={d.s[0]} to={d.s[1]}><NumScene d={d} /></SceneBlock>
    ))}
    <SceneBlock name="power" from={S.power[0]} to={S.power[1]}><Power /></SceneBlock>
    <SceneBlock name="count" from={S.count[0]} to={S.count[1]}><Count /></SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}><Cta /></SceneBlock>
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}><End /></SceneBlock>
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
    <Sfx at={18} name="ding" volume={0.35} />
    <Sfx at={w(13)} name="impact" volume={0.5} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Sfx key={i} at={w(18) + i * 4} name="pop" volume={0.25} />)}
    {NUMS.flatMap((d) => d.ticks.map(([, at], j) => <Sfx key={`${d.n}-${j}`} at={at} name="pop" volume={0.28} />))}
    <Sfx at={w(109)} name="glitch" volume={0.35} />
    <Sfx at={w(121)} name="riser" volume={0.22} />
    <Sfx at={w(146)} name="click" volume={0.45} />
    <Sfx at={w(153)} name="ding" volume={0.4} />
    <Sfx at={w(167)} name="impact" volume={0.45} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Captions />
    <Sounds />
  </ReelFrame>
);
