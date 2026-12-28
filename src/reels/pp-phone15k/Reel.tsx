// Reel "pp-phone15k": ₹15,000 har mahine, phone se (Fiverr, Upwork, Contra). Youth side hustle.
// Look (user, 28 Dec): dark studio with a soft white light sweep, SOLID dark cards (no rainbow glass, no green),
// black / white / gold palette. Numbers bold like the bank reel (Playfair Display Black), heads in Anton.
// CTA: comment JUGAAD, guide in DM.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx } from "../../motion";
import { FONTS, DISPLAY, MONO } from "../../fonts";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-phone15k/captions.words.json";

const NUM = loadPlayfair("normal", { weights: ["900"], subsets: ["latin"] }).fontFamily;
export const t = timing(words);
export const AUDIO = "reels/pp-phone15k/vo.wav";
const w = (i: number) => t.at(i, 0);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 0.8) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GOLD = "#FFC93C", RED = "#FF4D5E", CARD = "#16171B";
const ease = (f: number, a: number, d = 14) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 12) => (a <= 0 ? 1 : interpolate(f, [a - 2, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) }));
const slam = (f: number, a: number) => interpolate(f, [a - 1, a + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

const S = {
  hook: [0, w(13)], farak: [w(13), w(27)], apps: [w(27), w(38)], fiverr: [w(38), w(53)], crowd: [w(53), w(64)],
  upwork: [w(64), w(81)], teesra: [w(81), w(89)], contra: [w(89), w(99)], sum: [w(99), w(104)], cta: [w(104), END],
} as const;

/* ---------------- shared glass pieces ---------------- */
const Studio: React.FC<{ tint?: string; dark?: number }> = ({ tint = "rgba(120,140,255,0.13)", dark = 0 }) => {
  const f = useCurrentFrame();
  const sweep = ((f * 13) % 2600) - 700;
  return (
    <AbsoluteFill style={{ background: "#0B0B0C" }}>
      <div style={{ position: "absolute", left: -300, right: -300, bottom: -360, height: 1000, background: "radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.05), transparent 70%)", opacity: tint ? 1 : 1 }} />
      <div style={{ position: "absolute", top: -500, left: sweep, width: 180, height: 3200, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)", transform: "rotate(22deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: "#000", opacity: dark }} />
    </AbsoluteFill>
  );
};

const Glass: React.FC<{ x: number; y: number; w: number; h: number; r?: number; el?: string; style?: React.CSSProperties; children?: React.ReactNode; glow?: string }> = ({ x, y, w: wd, h, r = 36, el, style, children, glow }) => {
  const f = useCurrentFrame();
  return (
    <div data-el={el} data-kind={el ? "content" : undefined} style={{ position: "absolute", left: x, top: y, width: wd, height: h, ...style }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: r, background: CARD, border: `2px solid ${glow ? "rgba(255,201,60,0.7)" : "rgba(255,255,255,0.12)"}`, overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.55)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 1, background: "rgba(255,255,255,0.18)", opacity: f >= 0 ? 1 : 0 }} />
        {children}
      </div>
    </div>
  );
};

const Kicker: React.FC<{ text: string; color?: string }> = ({ text, color = "rgba(255,255,255,0.6)" }) => (
  <div style={{ fontFamily: FONTS.Inter, fontWeight: 600, fontSize: 26, letterSpacing: 12, color }}>{text}</div>
);
const Head: React.FC<{ text: string; color?: string; size?: number }> = ({ text, color = "#fff", size = 110 }) => (
  <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color, letterSpacing: 1 }}>{text}</div>
);
const Big: React.FC<{ v: string; color?: string; size?: number; glow?: boolean }> = ({ v, color = "#fff", size = 200, glow }) => (
  <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: -4, color, textShadow: glow ? "0 6px 0 rgba(0,0,0,0.35)" : "0 8px 30px rgba(0,0,0,0.6)" }}>{v}</div>
);
const Top: React.FC<{ children: React.ReactNode; el?: string; top?: number }> = ({ children, el, top = 250 }) => (
  <div data-el={el} data-kind={el ? "content" : undefined} style={{ position: "absolute", left: 60, right: 140, top, textAlign: "center" }}>{children}</div>
);

const Toast: React.FC<{ f: number; at: number; y: number; text: string; sub?: string }> = ({ f, at, y, text, sub = "Payment received" }) => {
  if (f < at - 2) return null;
  const k = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: 170, width: 560, top: y, transform: `translateY(${(1 - k) * -60}px) scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 22px", borderRadius: 26, background: "rgba(28,30,38,0.8)", border: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 18px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ width: 58, height: 58, borderRadius: 16, background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NUM, fontWeight: 900, fontSize: 34, color: "#000" }}>₹</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONTS.Inter, fontSize: 22, color: "rgba(255,255,255,0.6)" }}>{sub}</div>
          <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 40, color: "#fff" }}>{text}</div>
        </div>
      </div>
    </div>
  );
};

// wallet pill shown from the first app to the sum
const Wallet: React.FC = () => {
  const f = useCurrentFrame();
  if (f < S.fiverr[0] || f >= S.sum[0]) return null;
  const v = interpolate(f, [w(50), w(52) + 6, w(78), w(80) + 6, w(96), w(96) + 8], [0, 5000, 5000, 10000, 10000, 15000], clamp);
  const k = ease(f, S.fiverr[0], 10);
  const bump = [w(52), w(80), w(96)].some((a) => f >= a && f < a + 8) ? 1.12 : 1;
  return (
    <div style={{ position: "absolute", right: 235, top: 268, opacity: k, transform: `scale(${bump})`, transformOrigin: "100% 50%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 18px", borderRadius: 40, background: "rgba(255,201,60,0.12)", border: `2px solid ${GOLD}` }}>
        <span style={{ fontSize: 30 }}>💰</span>
        <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 40, color: "#fff" }}>{inr(v)}</span>
      </div>
    </div>
  );
};

// floating glass phone with reels light inside
const Phone: React.FC<{ f: number; at: number; grey?: number; fillAt?: number; y?: number; scale?: number }> = ({ f, at, grey = 0, fillAt, y = 640, scale = 1 }) => {
  const ph = ease(f, at, 24);
  const level = fillAt !== undefined && f >= fillAt ? interpolate(f, [fillAt, fillAt + 40], [0, 0.8], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 0;
  const orbit = Math.sin(f / 40) * 10;
  return (
    <div style={{ position: "absolute", left: 0, right: 80, top: y, display: "flex", justifyContent: "center", perspective: 2200 }}>
      <div data-el="phone" data-kind="content" style={{ position: "relative", width: 400, height: 760, transform: `translateY(${(1 - ph) * 600}px) rotateY(${orbit - 14 * (1 - ph)}deg) rotateX(8deg) scale(${scale})`, opacity: ph }}>
        <Glass x={0} y={0} w={400} h={760} r={62} glow={level > 0 ? "rgba(255,201,60,0.45)" : undefined}>
          {[0, 1, 2, 3].map((i) => {
            const yy = 760 - ((f * 6 + i * 220) % 1000);
            const c = ["#FF5E7E", "#6C8CFF", "#FF8A3D", "#C77DFF"][i];
            return <div key={i} style={{ position: "absolute", left: 50 + (i % 2) * 120, top: yy, width: 230, height: 230, borderRadius: 230, background: c, filter: `blur(48px) grayscale(${grey})`, opacity: 0.75 * (1 - grey * 0.7) * (1 - level) }} />;
          })}
          {level > 0 ? (
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${level * 100}%`, background: GOLD, borderTop: "2px solid rgba(255,255,255,0.85)" }}>
              <div style={{ position: "absolute", top: 20, left: 0, right: 0, textAlign: "center", fontFamily: NUM, fontWeight: 900, fontSize: 70, color: "#0B0B0B", opacity: ease(f, (fillAt ?? 0) + 26, 8) }}>+₹1,000</div>
            </div>
          ) : null}
        </Glass>
      </div>
    </div>
  );
};

/* ---------------- scenes ---------------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 18], [12487, 15000], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const ph = ease(f, w(3), 24);
  const shake = f >= 18 && f < 28 ? Math.sin((f - 18) * 2.6) * (28 - f) * 2.2 : 0;
  return (
    <AbsoluteFill>
      <Studio />
      <div data-el="hooknum" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: interpolate(ph, [0, 1], [600, 250]), textAlign: "center", transform: `translateX(${shake}px) scale(${interpolate(ph, [0, 1], [1, 0.62])})`, transformOrigin: "50% 0%" }}>
        <Kicker text="EXTRA KAMAAI" />
        <Big v={inr(n)} size={210} color={f >= 18 ? GOLD : "#fff"} />
        <div style={{ marginTop: 10, transform: `scale(${slam(f, w(1))})`, opacity: f >= w(1) - 1 ? 1 : 0 }}><Head text="HAR MAHINE!" color={GOLD} size={96} /></div>
      </div>
      {f >= w(3) - 2 ? <Phone f={f} at={w(3)} /> : null}
      {f >= w(6) ? (
        <div style={{ position: "absolute", left: 60, right: 140, top: 1300, textAlign: "center", opacity: ease(f, w(6), 10) }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 52, color: "#fff", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", padding: "6px 22px", borderRadius: 14 }}>📱 ISI PHONE SE</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Farak: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.farak[0];
  const you = f >= w(23);
  return (
    <AbsoluteFill>
      <Studio tint={you ? "rgba(255,201,60,0.18)" : "rgba(120,140,255,0.12)"} />
      <Top el="farakhead">
        <Kicker text="FARAK BAS ITNA" />
      </Top>
      <Phone f={f} at={a - 30} grey={interpolate(f, [w(16), w(16) + 10], [0, 1], clamp)} fillAt={w(23)} y={520} scale={0.95} />
      <div style={{ position: "absolute", left: 70, top: 330, opacity: ease(f, w(16)) * (you ? 0.35 : 1), transform: `translateX(${(1 - ease(f, w(16))) * -80}px)` }}>
        <Kicker text="BAAKI LOG" />
        <Head text="👀 DEKHTE" size={84} />
        <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 50, color: "rgba(255,255,255,0.45)" }}>₹0</div>
      </div>
      {you ? (
        <div style={{ position: "absolute", left: 60, right: 140, top: 1290, textAlign: "center", transform: `scale(${slam(f, w(24))})` }}>
          <Kicker text="AUR TUM?" color={GOLD} />
          <Head text="REELS SE KAMAOGE!" color={GOLD} size={66} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const AppTile: React.FC<{ x: number; y: number; label: string; color: string; at: number; locked?: boolean; open?: number }> = ({ x, y, label, color, at, locked, open = 0 }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 220, textAlign: "center", transform: `scale(${k})`, opacity: Math.min(1, k * 1.4) }}>
      <Glass x={10} y={0} w={200} h={200} r={50} >
        <div style={{ position: "absolute", inset: 22, borderRadius: 34, background: locked && open < 1 ? "rgba(255,255,255,0.06)" : color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: locked && open < 1 ? 90 : 70, color: locked && open < 1 ? "#fff" : "#000" }}>{locked && open < 1 ? "?" : label[0]}</div>
      </Glass>
      <div style={{ marginTop: 216, fontFamily: FONTS.Inter, fontWeight: 800, fontSize: 32, color: "#fff" }}>{locked && open < 1 ? "???" : label}</div>
    </div>
  );
};

const Apps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Studio />
      <Top el="kaise"><div style={{ transform: `scale(${slam(f, w(27))})` }}><Head text="KAISE?" size={150} /></div></Top>
      <div style={{ position: "absolute", left: 60, top: 470, width: 780, height: 300 }}>
        <AppTile x={10} y={0} label="Fiverr" color="#FFFFFF" at={w(28)} />
        <AppTile x={280} y={0} label="Upwork" color="#FFFFFF" at={w(28) + 4} />
        <AppTile x={550} y={0} label="Contra" color="#FFFFFF" at={w(28) + 8} locked />
        <div style={{ position: "absolute", left: 0, right: 0, top: -60, textAlign: "center", opacity: ease(f, w(29)) }}><Kicker text="3 APPS" color={GOLD} /></div>
      </div>
      {f >= w(30) - 2 ? (
        <Glass el="expcard" x={170} y={880} w={560} h={300} r={30} style={{ transform: `translateY(${(1 - ease(f, w(30))) * 300}px)`, opacity: ease(f, w(30), 8) }}>
          <div style={{ padding: "26px 34px" }}>
            <Kicker text="TUMHARA CV" />
            <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 10 }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 64, color: "#fff" }}>EXPERIENCE:</div>
              <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 110, color: RED }}>0</div>
            </div>
            {f >= w(34) ? <div style={{ marginTop: 6, display: "inline-block", padding: "6px 18px", borderRadius: 30, border: `2px solid ${GOLD}`, fontFamily: FONTS.Inter, fontWeight: 800, fontSize: 28, color: GOLD, transform: `scale(${pop(f, w(34))})` }}>🔒 JUGAAD · END MEIN</div> : null}
          </div>
        </Glass>
      ) : null}
    </AbsoluteFill>
  );
};

const AppHeader: React.FC<{ n: string; name: string; color: string; at: number }> = ({ n, name, color, at }) => {
  const f = useCurrentFrame();
  return (
    <div data-el={`head-${name}`} data-kind="content" style={{ position: "absolute", left: 70, top: 250 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 16, transform: `scale(${slam(f, at)})`, transformOrigin: "0% 50%" }}>
        <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 70, color }}>{n}</span>
        <Head text={name.toUpperCase()} size={100} />
      </div>
    </div>
  );
};

const Fiverr: React.FC = () => {
  const f = useCurrentFrame();
  const split = ease(f, w(45), 20);
  return (
    <AbsoluteFill>
      <Studio tint="rgba(29,191,115,0.16)" />
      <AppHeader n="01" name="Fiverr" color={GOLD} at={S.fiverr[0]} />
      <Glass el="gig" x={150} y={430} w={600} h={330} r={30} style={{ transform: `translateY(${(1 - ease(f, w(40))) * 200}px)`, opacity: ease(f, w(40), 8) }}>
        <div style={{ display: "flex", gap: 22, padding: 26 }}>
          <div style={{ width: 200, height: 270, borderRadius: 20, background: "linear-gradient(160deg,#FF5E7E,#6C5CE7)", position: "relative" }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 14, right: 14, bottom: 16 + i * 26, height: 18, borderRadius: 6, background: ["#FDCB6E", "#00B894", "#0984E3"][i] }} />)}
          </div>
          <div style={{ flex: 1 }}>
            <Kicker text="GIG" />
            <div style={{ fontFamily: DISPLAY, fontSize: 44, color: "#fff", lineHeight: 1.05, marginTop: 6 }}>MAIN TUMHARI REEL EDIT KARUNGA</div>
            <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 56, color: GOLD, marginTop: 10 }}>₹1,250</div>
          </div>
        </div>
      </Glass>
      {f >= w(45) - 2 ? (
        <div data-el="split" data-kind="content" style={{ position: "absolute", left: 150, width: 600, top: 800, opacity: ease(f, w(45), 8) }}>
          <div style={{ display: "flex", height: 84, borderRadius: 20, overflow: "hidden", border: "1px solid rgba(255,255,255,0.3)" }}>
            <div style={{ width: `${80 * split}%`, background: GOLD, display: "flex", alignItems: "center", paddingLeft: 20, fontFamily: NUM, fontWeight: 900, fontSize: 46, color: "#000" }}>80% TUMHARA</div>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.5)" }}>20%</div>
          </div>
        </div>
      ) : null}
      {[0, 1, 2, 3, 4].map((i) => <Toast key={i} f={f} at={w(50) + i * 4} y={930 + i * 22} text="+₹1,000" sub={`Order #00${i + 1} · Payment received`} />)}
      {f >= w(52) ? (
        <Top top={1180}><div style={{ transform: `scale(${slam(f, w(52))})` }}><Big v="₹5,000" color={GOLD} size={150} /></div></Top>
      ) : null}
      <div style={{ position: "absolute", left: 60, right: 140, top: 1395, textAlign: "center", fontFamily: FONTS.Inter, fontSize: 22, color: "rgba(255,255,255,0.4)" }}>example · Fiverr: seller ko har order ka 80%</div>
    </AbsoluteFill>
  );
};

const Crowd: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.crowd[0];
  return (
    <AbsoluteFill>
      <Studio tint="rgba(255,77,94,0.12)" />
      {Array.from({ length: 18 }).map((_, i) => {
        const k = pop(f, a + i * 1.5, 8);
        const x = 60 + (i % 3) * 260, y = 420 + Math.floor(i / 3) * 150;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 240, height: 130, borderRadius: 20, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", transform: `scale(${k}) rotate(${((i * 37) % 9) - 4}deg)`, opacity: k * interpolate(f, [w(60), w(60) + 10], [1, 0.25], clamp), padding: 14, boxSizing: "border-box" }}>
            <div style={{ width: 60, height: 60, borderRadius: 60, background: "rgba(255,255,255,0.25)" }} />
            <div style={{ marginTop: 10, width: 170, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.25)" }} />
          </div>
        );
      })}
      <Top el="bheed" top={340}><div style={{ transform: `scale(${slam(f, w(56))})`, opacity: f >= w(56) - 1 ? 1 : 0 }}><Head text="BHEED BAHUT HAI 😵" color={RED} size={96} /></div></Top>
      {f >= w(60) ? (
        <div data-el="badapaisa" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 760, textAlign: "center", transform: `scale(${slam(f, w(60))})` }}>
          <Kicker text="TOH" />
          <Head text="BADA PAISA" size={150} />
          <Head text="KAHAN HAI?" color={GOLD} size={150} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const JOBS = [["Reel thumbnails chahiye", "₹5,000"], ["Website banani hai", "₹8,000"], ["Data entry · 2 din", "₹3,000"]] as const;
const Upwork: React.FC = () => {
  const f = useCurrentFrame();
  const press = f >= w(76) && f < w(76) + 6;
  const hired = f >= w(78);
  return (
    <AbsoluteFill>
      <Studio tint="rgba(20,168,0,0.16)" />
      <AppHeader n="02" name="Upwork" color={GOLD} at={S.upwork[0]} />
      <div style={{ position: "absolute", left: 150, top: 410, width: 600, opacity: ease(f, w(66)) }}><Kicker text="CLIENT KHUD KAAM POST KARTE HAIN" color="rgba(255,255,255,0.55)" /></div>
      {JOBS.map(([title, price], i) => (
        <Glass key={i} el={i === 0 ? "job0" : undefined} x={150} y={470 + i * 165} w={600} h={145} r={26} style={{ transform: `translateX(${(1 - ease(f, w(67) + i * 4)) * 700}px)`, opacity: i === 0 || !hired ? 1 : 0.35 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 30px", height: "100%" }}>
            <div style={{ fontFamily: FONTS.Inter, fontWeight: 800, fontSize: 30, color: "#fff" }}>{title}</div>
            <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 40, color: GOLD }}>{price}</div>
          </div>
        </Glass>
      ))}
      {f >= w(76) - 2 ? (
        <div style={{ position: "absolute", left: 150, width: 600, top: 980, display: "flex", justifyContent: "center", transform: `scale(${press ? 0.94 : pop(f, w(76) - 2)})` }}>
          <div style={{ padding: "22px 60px", borderRadius: 50, background: hired ? GOLD : "#FFFFFF", fontFamily: DISPLAY, fontSize: 56, color: "#000", boxShadow: `0 0 40px ${hired ? GOLD : "#FFFFFF"}33` }}>{hired ? "✓ HIRED!" : "SEND PROPOSAL →"}</div>
        </div>
      ) : null}
      {f >= w(80) ? <Top top={1150}><div style={{ transform: `scale(${slam(f, w(80))})` }}><Big v="₹5,000" color={GOLD} size={150} /></div></Top> : null}
      <div style={{ position: "absolute", left: 60, right: 140, top: 1395, textAlign: "center", fontFamily: FONTS.Inter, fontSize: 22, color: "rgba(255,255,255,0.4)" }}>example · Upwork fee: 0–15% per contract</div>
    </AbsoluteFill>
  );
};

const Teesra: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 1.7) * 3;
  return (
    <AbsoluteFill>
      <Studio dark={0.55} />
      <Top el="teesra" top={340}><div style={{ opacity: ease(f, S.teesra[0]) }}><Kicker text="AB TEESRA" color={GOLD} /><Head text="🤫" size={110} /></div></Top>
      <div style={{ position: "absolute", left: 0, right: 80, top: 560, display: "flex", justifyContent: "center", transform: `translateX(${shake}px)` }}>
        <div style={{ position: "relative", width: 300, height: 300 }}>
          <Glass x={0} y={0} w={300} h={300} r={70} glow="rgba(255,255,255,0.18)">
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NUM, fontWeight: 900, fontSize: 170, color: "#fff" }}>?</div>
          </Glass>
        </div>
      </div>
      {f >= w(83) ? (
        <div data-el="kamlog" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 960, textAlign: "center", opacity: ease(f, w(83), 12) }}>
          <Head text="BAHUT KAM LOG" size={100} />
          <Head text="JAANTE HAIN..." color="rgba(255,255,255,0.55)" size={100} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Contra: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.contra[0];
  const flash = interpolate(f, [a, a + 8], [0.8, 0], clamp);
  return (
    <AbsoluteFill>
      <Studio tint="rgba(255,255,255,0.12)" />
      <AppHeader n="03" name="Contra" color={GOLD} at={a} />
      {f >= w(92) - 2 ? (
        <div data-el="zero" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 450, textAlign: "center" }}>
          <Kicker text="COMMISSION" />
          <div style={{ transform: `scale(${slam(f, w(93))})`, opacity: f >= w(93) - 1 ? 1 : 0 }}><Big v="0%" color={GOLD} size={380} /></div>
        </div>
      ) : null}
      {f >= w(94) ? (
        <Glass el="contrabar" x={150} y={1000} w={600} h={190} r={30} style={{ opacity: ease(f, w(94), 8), transform: `translateY(${(1 - ease(f, w(94))) * 120}px)` }}>
          <div style={{ padding: "22px 30px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.6)" }}><span>EK PROJECT</span><span>POORA TUMHARA</span></div>
            <div style={{ marginTop: 14, height: 70, borderRadius: 18, overflow: "hidden", background: "rgba(255,255,255,0.08)" }}>
              <div style={{ width: `${100 * ease(f, w(96), 18)}%`, height: "100%", background: GOLD, display: "flex", alignItems: "center", paddingLeft: 20, fontFamily: NUM, fontWeight: 900, fontSize: 46, color: "#000" }}>₹5,000 · 100%</div>
            </div>
          </div>
        </Glass>
      ) : null}
      <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: flash }} />
      <div style={{ position: "absolute", left: 60, right: 140, top: 1395, textAlign: "center", fontFamily: FONTS.Inter, fontSize: 22, color: "rgba(255,255,255,0.4)" }}>example · Contra: freelancer se 0% commission</div>
    </AbsoluteFill>
  );
};

const Sum: React.FC = () => {
  const f = useCurrentFrame();
  const at = [w(99), w(100), w(101)];
  const total = f >= w(103);
  return (
    <AbsoluteFill>
      <Studio tint={total ? "rgba(255,201,60,0.25)" : "rgba(120,140,255,0.12)"} />
      {at.map((a, i) => {
        const k = pop(f, a);
        const merge = ease(f, w(102), 10);
        return (
          <Glass key={i} el={i === 0 ? "sum0" : undefined} x={150 + (1 - merge) * 0} y={interpolate(merge, [0, 1], [420 + i * 170, 560])} w={600} h={140} r={30} style={{ transform: `scale(${k * (1 - 0.3 * merge)})`, opacity: Math.min(1, k * 1.4) * (1 - merge) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "100%", padding: "0 34px" }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 52, color: "rgba(255,255,255,0.75)" }}>{["FIVERR", "UPWORK", "CONTRA"][i]}</span>
              <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 70, color: "#fff" }}>₹5,000</span>
            </div>
          </Glass>
        );
      })}
      {f >= w(102) ? (
        <div data-el="total" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 560, textAlign: "center", transform: `scale(${total ? slam(f, w(103)) : 0.7})`, opacity: ease(f, w(102), 8) }}>
          <Kicker text="POORE" color={GOLD} />
          <Big v={inr(interpolate(f, [w(102), w(103) + 6], [10000, 15000], { ...clamp, easing: Easing.out(Easing.cubic) }))} color={GOLD} size={230} />
          <Head text="HAR MAHINE" size={80} />
        </div>
      ) : null}
      {total ? Array.from({ length: 22 }).map((_, i) => {
        const ang = (i / 22) * Math.PI * 2;
        const k = ease(f, w(103), 20);
        return <div key={i} style={{ position: "absolute", left: 450 + Math.cos(ang) * 420 * k, top: 760 + Math.sin(ang) * 420 * k, width: 16, height: 16, borderRadius: 4, background: i % 2 ? GOLD : "#fff", opacity: 1 - k * 0.8, transform: `rotate(${f * 12 + i * 20}deg)` }} />;
      }) : null}
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const a = S.cta[0];
  const typed = "JUGAAD".slice(0, Math.max(0, Math.min(6, Math.floor((f - w(111)) / 2))));
  return (
    <AbsoluteFill>
      <Studio />
      <Top el="ctahead"><div style={{ transform: `scale(${slam(f, a)})` }}><Head text="EXPERIENCE KA" size={96} /><Head text="JUGAAD CHAHIYE?" color={GOLD} size={112} /></div></Top>
      {f >= w(108) - 2 ? (
        <div style={{ position: "absolute", left: 60, right: 140, top: 560, textAlign: "center", transform: `scale(${slam(f, w(108))})` }}><Kicker text="TOH COMMENT KARO" /></div>
      ) : null}
      {f >= w(108) - 2 ? (
        <Glass el="comment" x={130} y={620} w={640} h={150} r={75} style={{ opacity: ease(f, w(108), 8) }}>
          <div style={{ display: "flex", alignItems: "center", height: "100%", padding: "0 40px", gap: 20 }}>
            <span style={{ fontSize: 50 }}>💬</span>
            <span style={{ fontFamily: DISPLAY, fontSize: 86, color: GOLD }}>{typed}<span style={{ opacity: f % 20 < 10 ? 1 : 0, color: "#fff" }}>|</span></span>
          </div>
        </Glass>
      ) : null}
      {f >= w(112) - 2 ? (
        <Glass el="dm" x={130} y={840} w={640} h={260} r={34} glow="gold" style={{ transform: `translateY(${(1 - pop(f, w(112))) * -80}px)`, opacity: Math.min(1, pop(f, w(112)) * 1.4) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 26, padding: 34 }}>
            <div style={{ width: 130, height: 170, borderRadius: 16, background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 40, color: "#000" }}>PDF</div>
              <div style={{ width: 80, height: 8, background: GOLD, marginTop: 10 }} />
            </div>
            <div>
              <Kicker text="DM MEIN ✓" color={GOLD} />
              <div style={{ fontFamily: DISPLAY, fontSize: 60, color: "#fff", lineHeight: 1.05 }}>₹15,000 SIDE HUSTLE GUIDE</div>
            </div>
          </div>
        </Glass>
      ) : null}
      <div style={{ position: "absolute", left: 60, right: 140, top: 1190, textAlign: "center", opacity: ease(f, w(114), 10), fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 34, color: "rgba(255,255,255,0.75)" }}>Follow @the.paisa.plot</div>
    </AbsoluteFill>
  );
};

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  let i = words.findIndex((x) => x.start <= s && s < x.end + 0.15);
  if (i < 0) { i = words.findIndex((x) => x.start > s) - 1; if (i < 0) return null; }
  if (words[i].end + 0.5 < s) return null;
  const g = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 140, top: 1460, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
      {words.slice(g, g + 4).map((x, j) => (
        <span key={j} style={{ fontFamily: DISPLAY, fontSize: 56, color: g + j === i ? GOLD : "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>{x.word.replace(/[.,!?…]+$/g, "")}</span>
      ))}
    </div>
  );
};

const Visuals: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    <SceneBlock name="farak" from={S.farak[0]} to={S.farak[1]}><Farak /></SceneBlock>
    <SceneBlock name="apps" from={S.apps[0]} to={S.apps[1]}><Apps /></SceneBlock>
    <SceneBlock name="fiverr" from={S.fiverr[0]} to={S.fiverr[1]}><Fiverr /></SceneBlock>
    <SceneBlock name="crowd" from={S.crowd[0]} to={S.crowd[1]}><Crowd /></SceneBlock>
    <SceneBlock name="upwork" from={S.upwork[0]} to={S.upwork[1]}><Upwork /></SceneBlock>
    <SceneBlock name="teesra" from={S.teesra[0]} to={S.teesra[1]}><Teesra /></SceneBlock>
    <SceneBlock name="contra" from={S.contra[0]} to={S.contra[1]}><Contra /></SceneBlock>
    <SceneBlock name="sum" from={S.sum[0]} to={S.sum[1]}><Sum /></SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}><Cta /></SceneBlock>
    <Wallet />
  </AbsoluteFill>
);

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/tension.wav")} loop volume={(f) => (f > w(99) ? 0.06 : 0.09) * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    {Object.values(S).map(([a], i) => (i ? <Sfx key={i} at={a} name="whoosh" volume={0.3} /> : null))}
    <Sfx at={18} name="impact" volume={0.55} />
    <Sfx at={0} name="tick" volume={0.3} />
    <Sfx at={w(1)} name="boom" volume={0.35} />
    <Sfx at={w(24)} name="impact" volume={0.45} />
    {[0, 1, 2].map((i) => <Sfx key={i} at={w(28) + i * 4} name="pop" volume={0.3} />)}
    {[0, 1, 2, 3, 4].map((i) => <Sfx key={`o${i}`} at={w(50) + i * 4} name="ding" volume={0.22} />)}
    <Sfx at={w(56)} name="glitch" volume={0.3} />
    <Sfx at={w(76)} name="click" volume={0.5} />
    <Sfx at={w(78)} name="ding" volume={0.4} />
    <Sfx at={w(83)} name="heartbeat" volume={0.4} />
    <Sfx at={w(87)} name="riser" volume={0.3} />
    <Sfx at={w(93)} name="impact" volume={0.6} />
    <Sfx at={w(96)} name="ding" volume={0.35} />
    {[w(99), w(100), w(101)].map((a, i) => <Sfx key={`s${i}`} at={a} name="pop" volume={0.35} />)}
    <Sfx at={w(103)} name="boom" volume={0.5} />
    <Sfx at={w(104)} name="impact" volume={0.4} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Sfx key={`k${i}`} at={w(111) + i * 2} name="click" volume={0.25} />)}
    <Sfx at={w(112)} name="ding" volume={0.45} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Captions />
    <Sounds />
  </ReelFrame>
);
