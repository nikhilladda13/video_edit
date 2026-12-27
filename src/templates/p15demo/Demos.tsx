// 10-second look demos for pp-phone15k (hook only, real voice). Three professional looks:
// A Dark Keynote, B Fintech Dashboard, C Isometric Desk. No cartoon characters.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONTS, DISPLAY, MONO } from "../../fonts";
import words from "../../../public/reels/pp-phone15k/captions.words.json";

export const DEMO_FRAMES = 345;
const W = (i: number) => Math.round(words[i].start * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 14) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const back = (f: number, a: number, d = 12) => interpolate(f, [a - 2, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const LIME = "#D8FF3E";
const PHONE_AT = W(3), OTHERS_AT = W(16), YOU_AT = W(21);
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

const Voice: React.FC = () => (
  <>
    <Audio src={staticFile("reels/pp-phone15k/vo.wav")} volume={(f) => Math.min(1, Math.max(0, (DEMO_FRAMES - f) / 10))} />
    <Audio src={staticFile("music/pulse.wav")} volume={0.08} />
  </>
);

const Caps: React.FC<{ light?: boolean; font?: string; top?: number }> = ({ light, font = FONTS.Inter, top = 1460 }) => {
  const f = useCurrentFrame();
  const s = f / 30;
  let i = words.findIndex((x) => x.start <= s && s < x.end + 0.15);
  if (i < 0) i = words.findIndex((x) => x.start > s) - 1;
  if (i < 0 || words[i].end + 0.5 < s) return null;
  const g = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 140, top, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
      {words.slice(g, g + 4).map((x, j) => (
        <span key={j} style={{ fontFamily: font, fontWeight: 800, fontSize: 54, color: g + j === i ? (light ? "#111" : LIME) : light ? "#8A8A8A" : "rgba(255,255,255,0.55)", textTransform: "uppercase", letterSpacing: -1 }}>{x.word.replace(/[.,!?…]+$/g, "")}</span>
      ))}
    </div>
  );
};

// fake reels feed: colourful tiles scrolling
const Feed: React.FC<{ f: number; speed?: number; grey?: number }> = ({ f, speed = 22, grey = 0 }) => {
  const cols = ["#FF5E7E", "#6C5CE7", "#00B894", "#FDCB6E", "#0984E3", "#E17055"];
  const y = -((f * speed) % 600);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", filter: `grayscale(${grey})` }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: y + i * 600, height: 590, background: `linear-gradient(160deg, ${cols[i % 6]}, #111)` }}>
          <div style={{ position: "absolute", right: 18, bottom: 120, display: "flex", flexDirection: "column", gap: 26, fontSize: 40 }}>❤️<span>💬</span><span>↗️</span></div>
          <div style={{ position: "absolute", left: 22, bottom: 60, width: 260, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.7)" }} />
          <div style={{ position: "absolute", left: 22, bottom: 30, width: 180, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.45)" }} />
        </div>
      ))}
    </div>
  );
};

// editing timeline (the "earning" side)
const Timeline: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const k = ease(f, at, 16);
  const clips = [["#6C5CE7", 120], ["#00B894", 90], ["#FDCB6E", 150], ["#FF5E7E", 80], ["#0984E3", 110]] as const;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#141418", opacity: k }}>
      <div style={{ margin: "90px 24px 0", height: 360, borderRadius: 18, background: "linear-gradient(160deg,#FF5E7E,#6C5CE7)", position: "relative" }}>
        <div style={{ position: "absolute", left: "45%", top: "38%", fontSize: 70 }}>▶</div>
      </div>
      {[0, 1, 2].map((r) => (
        <div key={r} style={{ display: "flex", gap: 6, margin: "22px 24px 0", transform: `translateX(${(1 - k) * 300 * (r + 1)}px)` }}>
          {clips.map(([c, wd], j) => <div key={j} style={{ width: wd * (0.7 + 0.15 * r), height: 54, borderRadius: 10, background: c, opacity: 0.9 - r * 0.2 }} />)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 24 + interpolate(f, [at, at + 90], [0, 420], clamp), top: 470, width: 4, height: 260, background: "#fff" }} />
    </div>
  );
};

/* ------------------------------ A: DARK KEYNOTE ------------------------------ */
export const DemoKeynote: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [2, 40], [0, 15000], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ph = ease(f, PHONE_AT, 20);
  const big = 1 - 0.55 * ph;
  const you = f >= YOU_AT;
  const zoom = interpolate(f, [YOU_AT, YOU_AT + 20], [1, 1.08], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(1200px 900px at 50% 35%, #1B1F2E 0%, #07080C 70%)", color: "#fff", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      {/* headline number */}
      <div data-el="kn-num" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: interpolate(ph, [0, 1], [560, 250]), textAlign: "center", transform: `scale(${big})`, transformOrigin: "50% 0%" }}>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 600, fontSize: 30, letterSpacing: 10, color: "rgba(255,255,255,0.5)" }}>EXTRA KAMAAI</div>
        <div style={{ fontFamily: FONTS.SpaceGrotesk, fontWeight: 700, fontSize: 230, lineHeight: 1, letterSpacing: -10, background: `linear-gradient(180deg,#FFFFFF 30%, ${LIME})`, WebkitBackgroundClip: "text", color: "transparent" }}>{inr(n)}</div>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 800, fontSize: 52, color: LIME, opacity: ease(f, W(1), 10) }}>HAR MAHINE</div>
      </div>
      {/* floating phone */}
      {f >= PHONE_AT - 2 ? (
        <div style={{ position: "absolute", left: 0, right: 80, top: 620, display: "flex", justifyContent: "center", perspective: 1800 }}>
          <div data-el="kn-phone" data-kind="content" style={{ width: 430, height: 820, borderRadius: 58, background: "#0B0B0D", padding: 14, boxSizing: "border-box", boxShadow: `0 60px 120px rgba(0,0,0,0.6), 0 0 0 2px #2A2C33, 0 0 ${you ? 90 : 0}px ${you ? "rgba(216,255,62,0.35)" : "transparent"}`, transform: `translateY(${(1 - ph) * 700}px) rotateY(${interpolate(f, [PHONE_AT, PHONE_AT + 60], [-18, -8], clamp)}deg) rotateX(6deg) scale(${zoom})` }}>
            <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 44, overflow: "hidden", background: "#000" }}>
              <Feed f={f} speed={you ? 4 : 22} grey={interpolate(f, [OTHERS_AT, OTHERS_AT + 10, YOU_AT], [0, 0.9, 0.9], clamp)} />
              {you ? <Timeline f={f} at={YOU_AT} /> : null}
              <div style={{ position: "absolute", top: 14, left: "50%", marginLeft: -60, width: 120, height: 32, borderRadius: 20, background: "#000" }} />
            </div>
          </div>
        </div>
      ) : null}
      {/* left/right labels */}
      {f >= OTHERS_AT ? (
        <div style={{ position: "absolute", left: 90, top: 470, opacity: ease(f, OTHERS_AT) * (you ? 0.35 : 1), fontFamily: FONTS.Inter }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>BAAKI LOG</div>
          <div style={{ fontSize: 50, fontWeight: 800 }}>👀 DEKHTE <span style={{ fontSize: 30, fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>· ₹0</span></div>
        </div>
      ) : null}
      {you ? (
        <div style={{ position: "absolute", right: 150, top: 470, textAlign: "right", fontFamily: FONTS.Inter, transform: `translateX(${(1 - back(f, YOU_AT + 4)) * 200}px)` }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: LIME, fontWeight: 600 }}>TUM</div>
          <div style={{ fontSize: 50, fontWeight: 800, color: LIME }}>💸 KAMAOGE</div>
        </div>
      ) : null}
      {f >= YOU_AT + 20 ? (
        <div style={{ position: "absolute", left: 250, top: 1240, padding: "18px 26px", borderRadius: 24, background: "rgba(30,32,40,0.75)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.12)", fontFamily: FONTS.Inter, display: "flex", gap: 16, alignItems: "center", transform: `translateY(${(1 - back(f, YOU_AT + 20)) * -80}px)`, opacity: ease(f, YOU_AT + 20, 6) }}>
          <div style={{ width: 54, height: 54, borderRadius: 14, background: LIME, color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 30 }}>₹</div>
          <div><div style={{ fontSize: 22, color: "rgba(255,255,255,0.6)" }}>Payment received</div><div style={{ fontSize: 36, fontWeight: 800 }}>+ ₹1,000</div></div>
        </div>
      ) : null}
      <Caps />
      <Voice />
    </AbsoluteFill>
  );
};

/* ---------------------------- B: FINTECH DASHBOARD ---------------------------- */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; title: string; at: number; f: number; accent?: string; children?: React.ReactNode }> = ({ x, y, w, h, title, at, f, accent = "#2EE6D6", children }) => {
  const k = ease(f, at, 12);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, border: `1px solid ${accent}55`, background: "rgba(10,16,24,0.85)", borderRadius: 14, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 18px", borderBottom: `1px solid ${accent}33`, fontFamily: MONO, fontSize: 20, color: accent, letterSpacing: 3 }}>
        <span>{title}</span><span style={{ opacity: f % 30 < 15 ? 1 : 0.3 }}>● LIVE</span>
      </div>
      {children}
    </div>
  );
};

export const DemoDashboard: React.FC = () => {
  const f = useCurrentFrame();
  const you = f >= YOU_AT;
  const n = interpolate(f, [2, 40], [0, 15000], { ...clamp, easing: Easing.out(Easing.cubic) });
  const pts = Array.from({ length: 40 }).map((_, i) => {
    const base = 260 - i * 2 - Math.sin(i * 0.9) * 14;
    const spike = you ? interpolate(f, [YOU_AT, YOU_AT + 40], [0, 1], clamp) * Math.max(0, i - 28) * 14 : 0;
    return [i * 22, Math.max(20, base - spike)];
  });
  const draw = interpolate(f, [4, 60], [0, 1], clamp);
  const path = pts.slice(0, Math.max(2, Math.round(pts.length * draw))).map(([a, b], i) => `${i ? "L" : "M"}${a},${b}`).join(" ");
  const screen = interpolate(f, [PHONE_AT, PHONE_AT + 50], [0, 192], clamp);
  return (
    <AbsoluteFill style={{ background: "#04070C", color: "#E8F1F5", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(46,230,214,0.12) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div style={{ position: "absolute", left: 60, top: 250, fontFamily: MONO, fontSize: 22, letterSpacing: 6, color: "#2EE6D6" }}>EARNINGS_TERMINAL // MONTHLY</div>
      <div data-el="db-num" data-kind="content" style={{ position: "absolute", left: 56, top: 290, fontFamily: MONO, fontWeight: 800, fontSize: 150, letterSpacing: -6, color: LIME, textShadow: `0 0 40px ${LIME}55` }}>{inr(n)}<span style={{ fontSize: 44, color: "#7D8B96" }}> /mo</span></div>
      <Panel x={56} y={500} w={830} h={330} title="GROWTH.CHART" at={4} f={f} accent={LIME}>
        <svg width={830} height={280}><path d={path} stroke={LIME} strokeWidth={5} fill="none" style={{ filter: `drop-shadow(0 0 8px ${LIME})` }} /></svg>
      </Panel>
      <Panel x={56} y={860} w={400} h={250} title="SCREEN.TIME" at={PHONE_AT} f={f}>
        <div style={{ padding: 18, fontFamily: MONO }}>
          <div style={{ fontSize: 64, fontWeight: 800 }}>{Math.floor(screen / 60)}h {Math.round(screen % 60)}m</div>
          <div style={{ fontSize: 22, color: "#7D8B96", marginTop: 6 }}>app: REELS · daily</div>
          <div style={{ marginTop: 18, height: 16, borderRadius: 8, background: "#12202A" }}><div style={{ width: `${(screen / 192) * 100}%`, height: "100%", borderRadius: 8, background: "#FF5E7E" }} /></div>
        </div>
      </Panel>
      <Panel x={486} y={860} w={400} h={250} title="BAAKI_LOG" at={OTHERS_AT} f={f} accent="#7D8B96">
        <div style={{ padding: 18, fontFamily: MONO, color: "#7D8B96" }}>
          <div style={{ fontSize: 26 }}>mode: WATCH 👀</div>
          <div style={{ fontSize: 64, fontWeight: 800, marginTop: 8 }}>₹0</div>
          <div style={{ fontSize: 22 }}>earned today</div>
        </div>
      </Panel>
      <Panel x={56} y={1140} w={830} h={250} title="TUM // MODE: CREATE" at={YOU_AT} f={f} accent={LIME}>
        <div style={{ padding: "10px 18px", fontFamily: MONO }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 30, padding: "10px 0", borderBottom: "1px solid #12202A", opacity: ease(f, YOU_AT + 8 + i * 8, 6), transform: `translateX(${(1 - ease(f, YOU_AT + 8 + i * 8, 8)) * 60}px)` }}>
              <span style={{ color: "#7D8B96" }}>{["reel_edit_01", "reel_edit_02", "reel_edit_03"][i]}</span><span style={{ color: LIME, fontWeight: 800 }}>+ ₹1,000</span>
            </div>
          ))}
        </div>
      </Panel>
      <Caps font={MONO} top={1420} />
      <Voice />
    </AbsoluteFill>
  );
};

/* ------------------------------ C: ISOMETRIC DESK ------------------------------ */
const Block: React.FC<{ x: number; y: number; z: number; w: number; d: number; h: number; top: string; left: string; right: string; children?: React.ReactNode }> = ({ x, y, z, w, d, h, top, left, right, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: d, transformStyle: "preserve-3d", transform: `translateZ(${z}px)` }}>
    <div style={{ position: "absolute", inset: 0, background: top, transform: `translateZ(${h}px)` }}>{children}</div>
    <div style={{ position: "absolute", left: 0, top: d, width: w, height: h, background: left, transformOrigin: "0 0", transform: "rotateX(90deg)" }} />
    <div style={{ position: "absolute", left: w, top: 0, width: h, height: d, background: right, transformOrigin: "0 0", transform: "rotateY(-90deg)" }} />
  </div>
);

export const DemoIso: React.FC = () => {
  const f = useCurrentFrame();
  const you = f >= YOU_AT;
  const n = interpolate(f, [2, 40], [0, 15000], { ...clamp, easing: Easing.out(Easing.cubic) });
  const lit = f >= PHONE_AT;
  const fill = you ? interpolate(f, [YOU_AT + 6, YOU_AT + 45], [0, 0.55], clamp) : 0;
  const cam = interpolate(f, [0, DEMO_FRAMES], [1, 1.12], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#F3F1EA,#E5E1D6)", overflow: "hidden" }}>
      <div data-el="iso-num" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 250, textAlign: "center", fontFamily: FONTS.SpaceGrotesk }}>
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#6B675C", fontWeight: 600 }}>MAHINE KI EXTRA KAMAAI</div>
        <div style={{ fontSize: 170, fontWeight: 700, color: "#15140F", letterSpacing: -6, lineHeight: 1 }}>{inr(n)}</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 80, top: 640, height: 760, perspective: 4000, transform: `scale(${cam})` }}>
        <div style={{ position: "absolute", left: 300, top: 120, width: 520, height: 520, transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-42deg)" }}>
          {/* desk */}
          <Block x={0} y={0} z={0} w={520} d={520} h={40} top="#D9CBB0" left="#B9A887" right="#C9B998" />
          {/* laptop */}
          <Block x={40} y={60} z={40} w={230} d={160} h={14} top="#2B2D33" left="#1B1C20" right="#222328" />
          {/* phone */}
          <Block x={320} y={70} z={40} w={90} d={170} h={12} top={lit ? (you ? LIME : "#FF5E7E") : "#1B1C20"} left="#111" right="#161616">
            {lit && !you ? <div style={{ position: "absolute", inset: 8, background: "repeating-linear-gradient(0deg,#FF5E7E 0 20px,#6C5CE7 20px 40px)", backgroundPositionY: f * 3 }} /> : null}
          </Block>
          {/* gullak jar */}
          <Block x={300} y={330} z={40} w={150} d={150} h={150} top="rgba(255,255,255,0.25)" left="rgba(150,190,210,0.45)" right="rgba(120,170,195,0.45)">
            <div />
          </Block>
          <Block x={305} y={335} z={40} w={140} d={140} h={145 * fill + 1} top="#E8C547" left="#C9A62E" right="#D8B53A" />
          {/* falling coins */}
          {you ? [0, 1, 2, 3].map((i) => {
            const t0 = YOU_AT + 4 + i * 9;
            const z = interpolate(f, [t0, t0 + 14], [320, 60], { ...clamp, easing: Easing.in(Easing.quad) });
            return f >= t0 && f < t0 + 14 ? <Block key={i} x={355} y={385} z={z} w={40} d={40} h={10} top="#F5D35B" left="#C9A62E" right="#D8B53A" /> : null;
          }) : null}
        </div>
        {/* labels with leader lines */}
        {lit ? (
          <div style={{ position: "absolute", left: 640, top: 40, fontFamily: FONTS.SpaceGrotesk, opacity: ease(f, PHONE_AT) }}>
            <div style={{ width: 2, height: 120, background: "#15140F", position: "absolute", left: 0, top: 50 }} />
            <div style={{ fontSize: 24, letterSpacing: 4, color: "#6B675C", fontWeight: 600 }}>{you ? "TUM" : "BAAKI LOG"}</div>
            <div style={{ fontSize: 46, fontWeight: 700, color: "#15140F" }}>{you ? "REELS BANAO" : "REELS DEKHO"}</div>
          </div>
        ) : null}
        {you ? (
          <div style={{ position: "absolute", left: 90, top: 520, fontFamily: FONTS.SpaceGrotesk, opacity: ease(f, YOU_AT + 10) }}>
            <div style={{ fontSize: 24, letterSpacing: 4, color: "#6B675C", fontWeight: 600 }}>GULLAK</div>
            <div style={{ fontSize: 50, fontWeight: 700, color: "#15140F" }}>+ {inr(interpolate(f, [YOU_AT + 6, YOU_AT + 45], [0, 5000], clamp))}</div>
          </div>
        ) : null}
      </div>
      <Caps light font={FONTS.SpaceGrotesk} />
      <Voice />
    </AbsoluteFill>
  );
};
