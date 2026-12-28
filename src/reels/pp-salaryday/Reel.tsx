// Reel "pp-salaryday": Salary day rule (script by the user, 28 Dec 2026).
// Template "Bank app": the story plays inside a banking-app phone on a deep-violet stage.
// Salary credit, balance draining, 3 scheduled transfers built one by one as they are spoken, savings chart,
// bills paid, free-to-spend balance. Kinetic type around the phone. Fonts Unbounded + Manrope (new for this page).
// Apple emoji only. No green.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadUnbounded } from "@remotion/google-fonts/Unbounded";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx } from "../../motion";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-salaryday/captions.words.json";

const HEAD = loadUnbounded("normal", { weights: ["700", "900"], subsets: ["latin"] }).fontFamily;
const UI = loadManrope("normal", { weights: ["600", "700", "800"], subsets: ["latin"] }).fontFamily;
export const t = timing(words);
export const AUDIO = "reels/pp-salaryday/vo.wav";
const w = (i: number) => t.at(i, 0);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 0.8) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const BG1 = "#120C2E", BG2 = "#2A1563", VIOLET = "#7C5CFF", PINK = "#FF4D8D", GOLD = "#FFC83D", RED = "#FF4D5E", WHITE = "#FFFFFF";
const APP = "#0E0B1F", CARD = "#1C1838", MUTED = "#9C97C4";
const ease = (f: number, a: number, d = 14) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 12) => (a <= 0 ? 1 : interpolate(f, [a - 2, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) }));
const slam = (f: number, a: number) => interpolate(f, [a - 1, a + 6], [1.7, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const vis = (f: number, a: number) => (f < a - 2 ? 0 : 1);
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

const E: React.FC<{ n: string; s: number; style?: React.CSSProperties }> = ({ n, s, style }) => (
  <Img src={staticFile(`emoji/${n}.png`)} style={{ width: s, height: s, display: "inline-block", verticalAlign: "middle", ...style }} />
);

/* ---------------- stage ---------------- */
const Stage: React.FC<{ red?: number }> = ({ red = 0 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 35%, ${BG2}, ${BG1} 70%)` }}>
      <div style={{ position: "absolute", left: -200 + Math.sin(f / 50) * 40, top: 300, width: 700, height: 700, borderRadius: 350, background: VIOLET, opacity: 0.25, filter: "blur(120px)" }} />
      <div style={{ position: "absolute", right: -220, top: 1100 + Math.cos(f / 60) * 40, width: 650, height: 650, borderRadius: 325, background: PINK, opacity: 0.18, filter: "blur(130px)" }} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.12, backgroundImage: "radial-gradient(rgba(255,255,255,0.6) 1.5px, transparent 1.5px)", backgroundSize: "44px 44px" }} />
      <div style={{ position: "absolute", inset: 0, background: RED, opacity: red * 0.35 }} />
    </AbsoluteFill>
  );
};

/* big kinetic headline above the phone */
const Head: React.FC<{ children: React.ReactNode; f: number; at: number; size?: number; el?: string; top?: number }> = ({ children, f, at, size = 76, el, top = 240 }) => (
  <div data-el={el} data-kind={el ? "content" : undefined} style={{ position: "absolute", left: 60, right: 140, top, textAlign: "center", fontFamily: HEAD, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: WHITE, letterSpacing: -1,
    opacity: vis(f, at), transform: `translateY(${(1 - ease(f, at, 10)) * 40}px)` }}>{children}</div>
);

/* phone shell */
const PX = 200, PY = 440, PW = 600, PH = 1000;
const Phone: React.FC<{ children: React.ReactNode; shake?: number }> = ({ children, shake = 0 }) => (
  <div data-el="phone" data-kind="content" style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, borderRadius: 70, background: "#05040C", padding: 14, boxSizing: "border-box",
    boxShadow: "0 40px 90px rgba(0,0,0,0.55), 0 0 0 3px #3A3560, 0 0 80px rgba(124,92,255,0.35)", transform: `translateX(${shake}px)` }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 58, background: APP, overflow: "hidden", fontFamily: UI, color: WHITE }}>
      <div style={{ position: "absolute", left: 40, right: 40, top: 22, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 24, zIndex: 5 }}>
        <span>9:41</span>
        <span>5G</span>
      </div>
      <div style={{ width: 150, height: 34, borderRadius: 17, background: "#000", position: "absolute", left: "50%", marginLeft: -75, top: 18, zIndex: 6 }} />
      {children}
    </div>
  </div>
);

const AppHeader: React.FC<{ title: string; sub?: string }> = ({ title, sub }) => (
  <div style={{ position: "absolute", left: 36, right: 36, top: 80 }}>
    <div style={{ fontSize: 22, fontWeight: 700, color: MUTED }}>{sub ?? "Paisa Bank"}</div>
    <div style={{ fontSize: 38, fontWeight: 800 }}>{title}</div>
  </div>
);

/* ---------------- scenes ---------------- */
const SPENDS: [string, string, number][] = [["pizza", "Khana order", 640], ["shopping-bags", "Online shopping", 3499], ["car", "Cab", 380], ["camera-with-flash", "Weekend plan", 2200], ["trolley", "Grocery", 1850], ["pizza", "Khana order", 720]];

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const d0 = w(3), d1 = w(6) + 4;
  const bal = interpolate(f, [d0, d1], [50000, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const zero = f >= d1;
  const day = Math.round(interpolate(f, [d0, d1], [1, 10], clamp));
  const shake = zero && f < d1 + 12 ? Math.sin(f * 2.7) * 14 : 0;
  return (
    <AbsoluteFill>
      <Stage red={zero ? ease(f, d1, 6) * (1 - ease(f, d1 + 10, 20)) : 0} />
      <Head el="title" f={f} at={0} size={54}>SALARY GAYAB<br />KYUN HO JAATI HAI?</Head>
      <Phone shake={shake}>
        <AppHeader title="Salary account" sub={`${day} tareekh`} />
        <div style={{ position: "absolute", left: 24, right: 24, top: interpolate(pop(f, 4), [0, 1], [-160, 170]), borderRadius: 28, background: "rgba(255,255,255,0.12)", padding: "18px 22px", display: "flex", gap: 16, alignItems: "center", opacity: 1 - ease(f, d0, 10) }}>
          <E n="bank" s={60} />
          <div><div style={{ fontSize: 22, color: MUTED, fontWeight: 700 }}>Credited</div><div style={{ fontSize: 30, fontWeight: 800 }}>Salary ₹50,000 aa gayi!</div></div>
        </div>
        <div style={{ position: "absolute", left: 36, right: 36, top: 300, borderRadius: 34, padding: "26px 30px", background: zero ? "linear-gradient(135deg,#5A1020,#2A0A14)" : `linear-gradient(135deg, ${VIOLET}, #4B2BD6)` }}>
          <div style={{ fontSize: 24, fontWeight: 700, opacity: 0.8 }}>Balance</div>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 88, letterSpacing: -3, color: zero ? RED : WHITE }}>{inr(bal)}</div>
        </div>
        <div style={{ position: "absolute", left: 36, right: 36, top: 520 }}>
          {SPENDS.map(([e, l, a], k) => {
            const at = d0 + k * ((d1 - d0) / SPENDS.length);
            if (f < at - 1) return null;
            return (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 16, height: 64, opacity: ease(f, at, 6), transform: `translateX(${(1 - ease(f, at, 8)) * 60}px)` }}>
                <E n={e} s={42} /><span style={{ flex: 1, fontSize: 26, fontWeight: 700 }}>{l}</span><span style={{ fontSize: 26, fontWeight: 800, color: PINK }}>−₹{a.toLocaleString("en-IN")}</span>
              </div>
            );
          })}
        </div>
      </Phone>
      {f >= w(6) ? (
        <div data-el="gayab" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 1200, textAlign: "center", transform: `scale(${slam(f, w(6))}) rotate(-4deg)` }}>
          <span style={{ background: RED, color: WHITE, fontFamily: HEAD, fontWeight: 900, fontSize: 56, padding: "10px 28px", borderRadius: 18 }}>10 DIN MEIN GAYAB</span>
        </div>
      ) : null}
      {f >= w(7) ? (
        <AbsoluteFill style={{ background: "rgba(10,6,30,0.86)", opacity: ease(f, w(7), 6) }}>
          <div style={{ position: "absolute", left: 60, right: 140, top: 600, textAlign: "center", fontFamily: HEAD, fontWeight: 900, color: WHITE }}>
            <div style={{ fontSize: 58, opacity: 0.85 }}>GALTI <span style={{ textDecoration: "line-through", textDecorationColor: RED, textDecorationThickness: 9 }}>KHARCHE</span> KI NAHI</div>
            {f >= w(12) ? <div style={{ fontSize: 160, lineHeight: 1.05, marginTop: 30, color: GOLD, transform: `scale(${slam(f, w(12))})` }}>ORDER<br />KI!</div> : null}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

const Three: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage />
      <Head el="t3" f={f} at={w(15)} size={56}>SALARY WALE DIN</Head>
      <div data-el="three" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 480, textAlign: "center", fontFamily: HEAD, fontWeight: 900, color: WHITE, opacity: vis(f, w(18)) }}>
        <div style={{ fontSize: 420, lineHeight: 1, color: GOLD, transform: `scale(${slam(f, w(19))})`, textShadow: "0 20px 60px rgba(255,200,61,0.35)" }}>3</div>
        <div style={{ fontSize: 86, marginTop: -10 }}>TRANSFER</div>
      </div>
      {f >= w(23) ? (
        <div style={{ position: "absolute", left: 60, right: 140, top: 1180, textAlign: "center", opacity: ease(f, w(23), 8) }}>
          <span style={{ border: `4px solid ${PINK}`, color: WHITE, fontFamily: HEAD, fontWeight: 700, fontSize: 44, padding: "12px 28px", borderRadius: 999 }}>kharcha baad mein</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* the scheduled-transfers list that builds up, one row per spoken transfer */
const ROWS = [
  { at: 28, icon: "house", name: "Rent + EMI", note: "fixed", color: VIOLET },
  { at: 44, icon: "money-bag", name: "Bachat account", note: "20%", color: GOLD },
  { at: 73, icon: "zap", name: "Saare bill", note: "ek saath", color: PINK },
];
const Schedule: React.FC<{ f: number; top: number; upto: number; settled?: boolean }> = ({ f, top, upto, settled }) => (
  <div style={{ position: "absolute", left: 30, right: 30, top }}>
    <div style={{ fontSize: 22, fontWeight: 800, color: MUTED, marginBottom: 10 }}>SALARY DAY · AUTO TRANSFER</div>
    {ROWS.slice(0, upto).map((r, k) => {
      const a = settled ? -100 : w(r.at);
      return (
        <div key={k} style={{ display: "flex", alignItems: "center", gap: 14, background: CARD, borderRadius: 22, padding: "12px 18px", marginBottom: 10, borderLeft: `8px solid ${r.color}`,
          opacity: ease(f, a, 8), transform: `translateY(${(1 - ease(f, a, 10)) * 40}px)` }}>
          <E n={r.icon} s={42} />
          <div style={{ flex: 1 }}><div style={{ fontSize: 26, fontWeight: 800 }}>{k + 1}. {r.name}</div><div style={{ fontSize: 20, color: MUTED, fontWeight: 700 }}>{r.note}</div></div>
          {f >= a + 16 ? <E n="check" s={38} style={{ transform: `scale(${pop(f, a + 16)})` }} /> : null}
        </div>
      );
    })}
  </div>
);

/* swipe-to-schedule sheet */
const Sheet: React.FC<{ f: number; at: number; to: string; amount: React.ReactNode; icon: string; color: string; top?: number }> = ({ f, at, to, amount, icon, color, top = 520 }) => {
  const k = ease(f, at + 6, 16);
  const done = f >= at + 22;
  return (
    <div style={{ position: "absolute", left: 20, right: 20, top, borderRadius: 36, background: "#231E45", padding: "22px 26px", boxShadow: "0 -20px 40px rgba(0,0,0,0.4)", transform: `translateY(${(1 - ease(f, at - 4, 10)) * 500}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <E n={icon} s={54} />
        <div><div style={{ fontSize: 20, color: MUTED, fontWeight: 700 }}>Bhejo</div><div style={{ fontSize: 32, fontWeight: 800 }}>{to}</div></div>
      </div>
      <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 52, margin: "12px 0", color }}>{amount}</div>
      <div style={{ position: "relative", height: 72, borderRadius: 36, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${12 + k * 88}%`, background: color, opacity: 0.9, borderRadius: 36 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800, color: done ? APP : WHITE }}>{done ? "Scheduled" : "Swipe to schedule  >>>"}</div>
      </div>
    </div>
  );
};

const Transfers: React.FC = () => {
  const f = useCurrentFrame();
  const step = f < w(38) ? 0 : f < w(68) ? 1 : 2;
  const heads = ["PEHLA TRANSFER", "DUSRA TRANSFER", "TEESRA TRANSFER"];
  const headAt = [w(26), w(38), w(68)][step];
  const chartAt = w(59);
  const showChart = step === 1 && f >= chartAt - 2;
  const upto = f >= w(73) ? 3 : f >= w(44) ? 2 : f >= w(28) ? 1 : 0;
  const listTop = 160;
  const below = listTop + 50 + upto * 92; // first free y under the list
  return (
    <AbsoluteFill>
      <Stage />
      <Head key={step} el={`h${step}`} f={f} at={headAt} size={58}>
        <span style={{ color: [VIOLET, GOLD, PINK][step] }}>{step + 1}.</span> {heads[step]}
      </Head>
      <Phone>
        <AppHeader title="Transfers" />
        <Schedule f={f} top={listTop} upto={upto} />
        {step === 0 && f >= w(28) - 4 ? <Sheet f={f} at={w(28)} to="Rent + EMI" amount={<span style={{ fontSize: 44 }}>Fixed kharcha</span>} icon="house" color={VIOLET} top={420} /> : null}
        {step === 0 && f >= w(31) ? (
          <div style={{ position: "absolute", left: 30, right: 30, top: 800, textAlign: "center", fontSize: 34, fontWeight: 800, color: RED, opacity: ease(f, w(31), 8) }}><E n="locked" s={44} /> bhaagna nahi hai</div>
        ) : null}
        {step === 1 && !showChart && f >= w(42) - 4 ? (
          <Sheet f={f} at={w(42)} to="Bachat account" icon="money-bag" color={GOLD} top={below + 20}
            amount={f < w(47) ? <span>Salary ka 20%</span> : <span><span style={{ color: MUTED, fontSize: 34 }}>₹50,000 →</span> <span style={{ display: "inline-block", transform: `scale(${slam(f, w(51))})` }}>{f >= w(51) - 2 ? "₹10,000" : "..."}</span></span>} />
        ) : null}
        {step === 1 && !showChart && f >= w(55) ? (
          <div style={{ position: "absolute", left: 30, right: 30, top: 890, textAlign: "center", fontSize: 32, fontWeight: 800, color: RED, opacity: ease(f, w(55), 8) }}><E n="prohibited" s={40} /> ye chhuna nahi hai</div>
        ) : null}
        {showChart ? (
          <div data-el="chart" data-kind="content" style={{ position: "absolute", left: 24, right: 24, top: below + 10, borderRadius: 34, background: CARD, padding: "20px 22px 24px", opacity: ease(f, chartAt, 8) }}>
            <div style={{ fontSize: 22, color: MUTED, fontWeight: 800 }}>BACHAT · 12 MAHINE</div>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 64, color: GOLD }}>{inr(interpolate(f, [chartAt, w(62) + 8], [10000, 120000], { ...clamp, easing: Easing.out(Easing.quad) }))}</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 230, marginTop: 8 }}>
              {Array.from({ length: 12 }).map((_, m) => (
                <div key={m} style={{ flex: 1, height: ease(f, chartAt + m * 3, 10) * (16 + (m + 1) * 17), borderRadius: 8, background: `linear-gradient(${GOLD}, #FF9F1C)` }} />
              ))}
            </div>
            {f >= w(66) ? <div style={{ marginTop: 12, fontSize: 30, fontWeight: 800, opacity: ease(f, w(66), 8) }}>bina soche <E n="sparkles" s={36} /></div> : null}
          </div>
        ) : null}
        {step === 2 ? (
          <div style={{ position: "absolute", left: 24, right: 24, top: below + 10 }}>
            {[["zap", 70, "Bijli bill"], ["mobile-phone", 71, "Phone bill"], ["battery", 72, "Recharge"]].map(([n, at, l]) => {
              const a = w(at as number);
              if (f < a - 2) return null;
              return (
                <div key={n as string} style={{ display: "flex", alignItems: "center", gap: 16, background: "#231E45", borderRadius: 22, padding: "12px 18px", marginBottom: 10, transform: `scale(${pop(f, a)})` }}>
                  <E n={n as string} s={44} /><span style={{ flex: 1, fontSize: 28, fontWeight: 800 }}>{l as string}</span>
                  {f >= w(74) ? <span style={{ fontSize: 22, fontWeight: 900, color: APP, background: PINK, borderRadius: 10, padding: "6px 12px", transform: `rotate(-6deg) scale(${pop(f, w(74))})` }}>PAID</span> : null}
                </div>
              );
            })}
            {f >= w(81) ? <div style={{ textAlign: "center", fontSize: 28, fontWeight: 800, color: GOLD, marginTop: 6, opacity: ease(f, w(81), 8) }}>beech mahine jhatka nahi <E n="zap" s={34} /></div> : null}
          </div>
        ) : null}
      </Phone>
    </AbsoluteFill>
  );
};

const Free: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage />
      <Head el="free" f={f} at={w(84)} size={50}>JO BACHA...<br /><span style={{ color: GOLD }}>WOH TUMHARA</span></Head>
      <Phone>
        <AppHeader title="Free to spend" />
        <div style={{ position: "absolute", left: 30, right: 30, top: 170, borderRadius: 34, padding: "28px 30px", background: `linear-gradient(135deg, ${PINK}, ${VIOLET})`, opacity: vis(f, w(87)), transform: `scale(${pop(f, w(87))})` }}>
          <div style={{ fontSize: 24, fontWeight: 800, opacity: 0.85 }}>3 transfer ke baad</div>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 60, lineHeight: 1.1 }}>Kharch karo <E n="party" s={64} /></div>
        </div>
        <Schedule f={f} top={440} upto={3} settled />
      </Phone>
      {f >= w(91) ? (
        <div data-el="guilt" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 1200, textAlign: "center", transform: `scale(${slam(f, w(91))}) rotate(-3deg)` }}>
          <span style={{ background: GOLD, color: APP, fontFamily: HEAD, fontWeight: 900, fontSize: 56, padding: "10px 28px", borderRadius: 18 }}>BINA GUILT!</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const flip = f >= w(103);
  const k = ease(f, w(103), 10);
  const line = (txt: string, n: string, y: number, c: string, at: number) => (
    <div style={{ position: "absolute", left: 60, right: 140, top: y, display: "flex", alignItems: "center", gap: 26, opacity: vis(f, at), transform: `translateX(${(1 - ease(f, at, 10)) * -80}px)` }}>
      <div style={{ width: 130, height: 130, borderRadius: 65, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 70, color: APP, flexShrink: 0 }}>{n}</div>
      <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 70, color: WHITE, lineHeight: 1 }}>{txt}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Stage red={flip ? k * 0.8 : 0} />
      <Head el="rule" f={f} at={w(96)} size={52}>RULE YAAD RAKHO <E n="pin" s={56} style={{ marginTop: -12 }} /></Head>
      {line("PEHLE TRANSFER", "1", interpolate(k, [0, 1], [520, 800]), flip ? RED : GOLD, w(99))}
      {line("PHIR KHARCHA", "2", interpolate(k, [0, 1], [800, 520]), flip ? RED : VIOLET, w(101))}
      {flip ? (
        <div data-el="ulta" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 1110, textAlign: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 68, color: WHITE, opacity: vis(f, w(106)), transform: `scale(${slam(f, w(106))})` }}>
          ULTA? SALARY GAYAB <E n="money-wings" s={76} style={{ marginTop: -14 }} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const q = "Tumhari salary kitne din chalti hai?";
  const n = Math.floor(interpolate(f, [w(113), w(118) + 4], [0, q.length], clamp));
  const share = f >= w(119);
  return (
    <AbsoluteFill>
      <Stage />
      <Head el="cta" f={f} at={w(110)} size={52}>{share ? "US DOST KO BHEJO" : "COMMENT MEIN BATAO"}</Head>
      <Phone>
        <AppHeader title={share ? "Share" : "Comments"} sub="the.paisa.plot" />
        {!share ? (
          <div style={{ position: "absolute", left: 24, right: 24, top: 180 }}>
            <div style={{ background: CARD, borderRadius: 26, padding: "22px 24px", fontSize: 38, fontWeight: 800, minHeight: 110, lineHeight: 1.25 }}>{q.slice(0, n)}{n < q.length && f % 16 < 8 ? "|" : ""}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
              {["5 din", "10 din", "20 din", "poora mahina"].map((x, i) => (
                <div key={x} style={{ fontSize: 30, fontWeight: 800, padding: "12px 22px", borderRadius: 999, background: i === 1 ? GOLD : "rgba(255,255,255,0.1)", color: i === 1 ? APP : WHITE, opacity: vis(f, w(118) + i * 3), transform: `scale(${pop(f, w(118) + i * 3)})` }}>{x}</div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ position: "absolute", left: 24, right: 24, top: 180 }}>
            <div style={{ background: CARD, borderRadius: 26, padding: 22, display: "flex", gap: 18, alignItems: "center", transform: `scale(${pop(f, w(119))})` }}>
              <div style={{ width: 90, height: 90, borderRadius: 45, background: `linear-gradient(135deg, ${PINK}, ${VIOLET})`, display: "flex", alignItems: "center", justifyContent: "center" }}><E n="flushed" s={60} /></div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 30, fontWeight: 800 }}>Wo dost</div><div style={{ fontSize: 19, color: MUTED, fontWeight: 700 }}>salary 10 din mein khatam</div></div>
              <div style={{ background: f >= w(123) ? GOLD : VIOLET, color: f >= w(123) ? APP : WHITE, fontWeight: 900, fontSize: 26, padding: "12px 20px", borderRadius: 16 }}>{f >= w(123) + 6 ? "Sent" : "Send"}</div>
            </div>
            {f >= w(123) ? <div style={{ textAlign: "center", marginTop: 50, transform: `scale(${pop(f, w(123))})` }}><E n="send" s={180} /></div> : null}
          </div>
        )}
      </Phone>
    </AbsoluteFill>
  );
};

const S = { hook: [0, w(15)], three: [w(15), w(26)], tr: [w(26), w(84)], free: [w(84), w(96)], rule: [w(96), w(110)], cta: [w(110), END] } as const;
const Visuals: React.FC = () => (
  <>
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    <SceneBlock name="three" from={S.three[0]} to={S.three[1]}><Three /></SceneBlock>
    <SceneBlock name="transfers" from={S.tr[0]} to={S.tr[1]}><Transfers /></SceneBlock>
    <SceneBlock name="free" from={S.free[0]} to={S.free[1]}><Free /></SceneBlock>
    <SceneBlock name="rule" from={S.rule[0]} to={S.rule[1]}><Rule /></SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}><Cta /></SceneBlock>
  </>
);

/* captions: one word at a time, big, glowing, under the phone */
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  const i = words.findIndex((x, k) => x.start <= s && (k === words.length - 1 || s < words[k + 1].start));
  if (i < 0 || words[i].end + 0.4 < s) return null;
  const k = ease(f, Math.round(words[i].start * 30), 4);
  return (
    <div style={{ position: "absolute", left: 60, right: 140, top: 1462, textAlign: "center" }}>
      <span style={{ display: "inline-block", fontFamily: HEAD, fontWeight: 900, fontSize: 60, color: WHITE, textShadow: `0 0 30px ${VIOLET}, 0 6px 14px rgba(0,0,0,0.6)`, transform: `scale(${0.85 + 0.15 * k})` }}>
        {words[i].word.replace(/[.,!?:…]+$/g, "")}
      </span>
    </div>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/pulse.wav")} loop volume={(f) => 0.08 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    <Sfx at={6} name="ding" volume={0.4} />
    {SPENDS.map((_, k) => <Sfx key={`s${k}`} at={Math.round(w(3) + k * ((w(6) + 4 - w(3)) / SPENDS.length))} name="tick" volume={0.25} />)}
    <Sfx at={w(6) + 4} name="glitch" volume={0.4} />
    <Sfx at={w(12)} name="impact" volume={0.5} />
    <Sfx at={w(19)} name="boom" volume={0.4} />
    {[w(28), w(42), w(70)].map((a, i) => (
      <React.Fragment key={i}>
        <Sfx at={a - 4} name="whoosh" volume={0.35} />
        <Sfx at={a + 22} name="ding" volume={0.35} />
      </React.Fragment>
    ))}
    <Sfx at={w(31)} name="click" volume={0.4} />
    <Sfx at={w(51)} name="impact" volume={0.45} />
    <Sfx at={w(59)} name="riser" volume={0.3} />
    <Sfx at={w(62) + 8} name="ding" volume={0.45} />
    <Sfx at={w(74)} name="pop" volume={0.4} />
    <Sfx at={w(87)} name="pop" volume={0.4} />
    <Sfx at={w(91)} name="impact" volume={0.4} />
    <Sfx at={w(103)} name="rewind" volume={0.4} />
    <Sfx at={w(106)} name="boom" volume={0.4} />
    <Sfx at={w(110)} name="whoosh" volume={0.3} />
    <Sfx at={w(119)} name="pop" volume={0.4} />
    <Sfx at={w(123) + 6} name="whoosh" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Captions />
    <Sounds />
  </ReelFrame>
);
