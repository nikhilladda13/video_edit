// Paisa Plot: 6 bank cyber attacks + RBI's 1 Jan 2027 refund rule. No presenter.
// Styles mixed (user's pick, 27 Dec): GIANT TYPE, NEWSPAPER, SWISS GRID, DEBIT CARD.
// Times = public/reels/pp-bankattack/captions.words.json (take trimmed + x1.10, 59.2 s).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { FONTS } from "../../fonts";
import { MusicBed, Sfx, type SfxName } from "../../motion";
import { INK, LIME, PAPER } from "../../paisaplot/Plot";
import WORDS from "../../../public/reels/pp-bankattack/captions.words.json";

const ANTON = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const MONO = loadMono("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily;
const SERIF = loadPlayfair("normal", { weights: ["900"], subsets: ["latin"] }).fontFamily;
const SERIF_I = loadPlayfair("italic", { weights: ["700"], subsets: ["latin"] }).fontFamily;
const GROT = FONTS.Inter;
const FPS = 30;
const END = 59.2;
export const FRAMES = Math.ceil(END * FPS);
export const durationInFrames = FRAMES;
const RED = "#FF2D3D";
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const e = (t: number, a: number, d = 0.2) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.cubic) });
const pop = (t: number, a: number, d = 0.28) => interpolate(t, [a, a + d], [0, 1], { ...C, easing: Easing.out(Easing.back(2.2)) });
const cnt = (t: number, a: number, b: number, to: number) => Math.round(interpolate(t, [a, b], [0, to], { ...C, easing: Easing.out(Easing.quad) }));
const inr = (n: number) => n.toLocaleString("en-IN");

// scene start times
const S = { hook: 0, crore: 3.15, tease: 5.46, banks: 10.78, bom: 16.8, boi: 23.15, toh: 30.4, rbi: 32.98, math: 34.9, days: 41.65, todo: 47.15, cmt: 53.4, end: 55.5 };
const CUTS = [S.crore, S.tease, S.banks, S.bom, S.boi, S.toh, S.rbi, S.math, S.days, S.todo, S.cmt, S.end];
const between = (t: number, a: number, b: number) => t >= a && t < b;

/* ---------------- shared bits ---------------- */
const Brand: React.FC<{ dark?: boolean }> = ({ dark = true }) => (
  <div style={{ position: "absolute", left: 60, top: 170, font: `900 30px ${GROT}`, color: dark ? LIME : INK }}>paisa plot.</div>
);
const Grain: React.FC = () => <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1.2px)", backgroundSize: "5px 5px", pointerEvents: "none" }} />;
const Slam: React.FC<{ t: number; at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ t, at, children, style }) => {
  if (t < at - 0.05) return null;
  const k = e(t, at - 0.05, 0.22);
  return <div style={{ ...style, opacity: k, transform: `${style?.transform ?? ""} scale(${1.5 - 0.5 * k})`, filter: `blur(${(1 - k) * 10}px)` }}>{children}</div>;
};

/* ---------------- GIANT TYPE scenes ---------------- */
const Marquee: React.FC<{ t: number; text: string; color: string }> = ({ t, text, color }) => (
  <>
    {Array.from({ length: 9 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: 0, top: 120 + i * 200, whiteSpace: "nowrap", font: `400 220px ${ANTON}`, color: "transparent", WebkitTextStroke: `2px ${color}`, transform: `translateX(${(i % 2 ? -1 : 1) * ((t * 200) % 1400) - 700}px)` }}>{(text + " · ").repeat(6)}</div>
    ))}
  </>
);
const SceneHook: React.FC<{ t: number }> = ({ t }) => {
  const atk = t >= 2.3;
  return (
    <AbsoluteFill style={{ background: atk ? RED : "#0D0D0D", overflow: "hidden" }}>
      <Marquee t={t} text={atk ? "CYBER ATTACK" : "11 DIN 6 BANK"} color={atk ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.1)"} />
      {!atk && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center" }}>
          <Slam t={t} at={-1}><span style={{ font: `400 400px ${ANTON}`, color: "#fff", lineHeight: 0.9 }}>11</span> <span style={{ font: `700 160px ${SERIF_I}`, color: RED }}>din.</span></Slam>
          <Slam t={t} at={1.3}><span style={{ font: `400 400px ${ANTON}`, color: "#fff", lineHeight: 0.9 }}>6</span> <span style={{ font: `700 160px ${SERIF_I}`, color: RED }}>bank.</span></Slam>
        </div>
      )}
      {atk && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center" }}>
          <Slam t={t} at={2.3}><div style={{ font: `700 120px ${SERIF_I}`, color: INK }}>sab par</div></Slam>
          <Slam t={t} at={2.38}><div style={{ font: `400 260px ${ANTON}`, color: "#fff", lineHeight: 0.9, textShadow: `8px 8px 0 ${INK}`, transform: `translateX(${Math.sin(t * 70) * (t < 3 ? 6 : 0)}px)` }}>CYBER<br />ATTACK!</div></Slam>
        </div>
      )}
      <Brand dark={!atk} />
    </AbsoluteFill>
  );
};
const SceneCrore: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "#0D0D0D", overflow: "hidden" }}>
    <Marquee t={t} text="₹92 CRORE" color="rgba(255,45,61,0.13)" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center" }}>
      <Slam t={t} at={3.2}><div style={{ font: `700 110px ${SERIF_I}`, color: "rgba(255,255,255,0.8)" }}>ek bank se toh…</div></Slam>
      {t > 4.35 && <div style={{ font: `400 360px ${ANTON}`, color: RED, lineHeight: 1, transform: `scale(${0.7 + 0.3 * pop(t, 4.35)})`, textShadow: "0 0 60px rgba(255,45,61,0.5)" }}>₹{cnt(t, 4.4, 5.0, 92)}</div>}
      <Slam t={t} at={4.9}><div style={{ font: `400 150px ${ANTON}`, color: "#fff", lineHeight: 1 }}>CRORE</div></Slam>
      <Slam t={t} at={5.3}><div style={{ display: "inline-block", marginTop: 20, padding: "6px 30px", background: "#fff", color: INK, font: `400 90px ${ANTON}`, transform: "rotate(-3deg)" }}>UD GAYE!</div></Slam>
    </div>
    <Brand />
  </AbsoluteFill>
);
const SceneBanks: React.FC<{ t: number }> = ({ t }) => {
  const B: [string, number][] = [["KOTAK", 10.84], ["BANK OF\nMAHARASHTRA", 11.42], ["PUNJAB\n& SIND", 12.76], ["INDIAN\nBANK", 13.89], ["BANK OF\nINDIA", 15.01], ["CSB", 15.74]];
  let cur = 0; B.forEach(([, at], i) => { if (t >= at - 0.05) cur = i; });
  const [name, at] = B[cur];
  return (
    <AbsoluteFill style={{ background: "#0D0D0D", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(60% 40% at 50% 50%, rgba(255,45,61,${0.25 + 0.15 * Math.sin(t * 9)}), transparent 70%)` }} />
      <div style={{ position: "absolute", left: 60, top: 260, font: `800 34px ${MONO}`, color: RED, letterSpacing: 4 }}>● ATTACK {cur + 1}/6 · {["14", "14–17", "22", "23", "24", "24"][cur]} DEC</div>
      <div key={cur} style={{ position: "absolute", left: 40, right: 40, top: 520, textAlign: "center", whiteSpace: "pre", font: `400 ${name.length > 8 ? 190 : 300}px ${ANTON}`, color: "#fff", lineHeight: 0.92, transform: `scale(${1.6 - 0.6 * e(t, at - 0.05, 0.2)})`, opacity: e(t, at - 0.05, 0.12) }}>{name}</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1130, display: "flex", gap: 14 }}>
        {B.map((_, i) => <div key={i} style={{ flex: 1, height: 18, borderRadius: 9, background: i <= cur ? RED : "rgba(255,255,255,0.15)", boxShadow: i === cur ? `0 0 20px ${RED}` : "none" }} />)}
      </div>
      <Brand />
    </AbsoluteFill>
  );
};
const SceneToh: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "#0D0D0D", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center" }}>
      <Slam t={t} at={30.45}><div style={{ font: `700 96px ${SERIF_I}`, color: "rgba(255,255,255,0.85)", lineHeight: 1.1 }}>ab agar tumhara paisa</div></Slam>
      <Slam t={t} at={31.4}><div style={{ font: `400 150px ${ANTON}`, color: RED, lineHeight: 1 }}>FRAUD MEIN GAYA…</div></Slam>
    </div>
    {t > 32.38 && <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", font: `400 520px ${ANTON}`, color: "#fff", lineHeight: 1, transform: `scale(${0.5 + 0.5 * pop(t, 32.38, 0.3)})` }}>TOH?</div>}
    <Brand />
  </AbsoluteFill>
);
const SceneComment: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: LIME, overflow: "hidden" }}>
    <Marquee t={t} text="TUMHARA BANK" color="rgba(0,0,0,0.08)" />
    <div style={{ position: "absolute", left: 50, right: 50, top: 380, textAlign: "center" }}>
      <Slam t={t} at={53.45}><div style={{ font: `700 110px ${SERIF_I}`, color: INK }}>comment mein likho…</div></Slam>
      <Slam t={t} at={54.35}><div style={{ font: `400 200px ${ANTON}`, color: INK, lineHeight: 0.95 }}>TUMHARA<br />BANK<br /><span style={{ color: RED }}>KAUNSA?</span></div></Slam>
    </div>
    <div style={{ position: "absolute", left: 160, right: 160, top: 1268, padding: "12px 0", borderRadius: 60, background: INK, color: "#fff", textAlign: "center", font: `800 44px ${GROT}`, opacity: e(t, 54.9) }}>💬 SBI? HDFC? Kotak?</div>
    <Brand dark={false} />
  </AbsoluteFill>
);

/* ---------------- NEWSPAPER scenes ---------------- */
const Paper: React.FC<{ t: number; at: number; tilt: number; children: React.ReactNode }> = ({ t, at, tilt, children }) => {
  const spin = interpolate(t, [at, at + 0.55], [720, 0], { ...C, easing: Easing.out(Easing.cubic) });
  const sc = interpolate(t, [at, at + 0.55], [0.08, 1], { ...C, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <AbsoluteFill style={{ background: "radial-gradient(50% 40% at 50% 45%, rgba(255,240,200,0.2), transparent 70%)" }} />
      <div style={{ position: "absolute", left: 90, top: 280, width: 900, height: 1030, background: "#F3EEDF", boxShadow: "0 40px 100px rgba(0,0,0,0.8)", transform: `rotate(${spin + tilt}deg) scale(${sc * (1 + (t - at) * 0.008)})`, padding: 46, overflow: "hidden" }}>
        <div style={{ font: `900 86px ${SERIF}`, color: "#111", textAlign: "center", borderBottom: "6px double #111", paddingBottom: 8 }}>The Paisa Times</div>
        <div style={{ display: "flex", justifyContent: "space-between", font: `700 22px ${GROT}`, color: "#333", padding: "8px 0", borderBottom: "2px solid #111" }}><span>DEC 2026</span><span>BANKING SPECIAL</span><span>₹5</span></div>
        {children}
        <div style={{ position: "absolute", left: 46, right: 46, bottom: 40, height: 150, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {[0, 1, 2].map((c) => <div key={c} style={{ font: `500 19px ${SERIF}`, color: "#666", lineHeight: 1.5, textAlign: "justify" }}>{"Banks reported cyber security incidents in December. Customers are advised to check recent transactions and report any fraud quickly."}</div>)}
        </div>
      </div>
      <Brand />
    </AbsoluteFill>
  );
};
const Stamp: React.FC<{ t: number; at: number; text: string; color?: string; style?: React.CSSProperties }> = ({ t, at, text, color = RED, style }) =>
  t < at ? null : <div style={{ position: "absolute", padding: "4px 24px", border: `8px solid ${color}`, color, font: `400 70px ${ANTON}`, letterSpacing: 3, transform: `rotate(-10deg) scale(${2.2 - 1.2 * pop(t, at, 0.2)})`, ...style }}>{text}</div>;
const SceneTease: React.FC<{ t: number }> = ({ t }) => (
  <Paper t={t} at={S.tease} tilt={-2}>
    <div style={{ font: `900 120px ${SERIF}`, color: "#111", lineHeight: 0.95, marginTop: 40, textAlign: "center" }}>1 JANUARY SE<br /><span style={{ color: "#B3121F" }}>NAYA RULE</span></div>
    <div style={{ font: `700 46px ${SERIF_I}`, color: "#333", textAlign: "center", marginTop: 26, opacity: e(t, 8.84) }}>jo tumhara paisa wapas dila sakta hai…</div>
    <div style={{ position: "relative", height: 200 }}>
      <Stamp t={t} at={5.95} text="END TAK RUKNA" style={{ left: 150, top: 50 }} />
    </div>
  </Paper>
);
const SceneRbi: React.FC<{ t: number }> = ({ t }) => (
  <Paper t={t} at={S.rbi} tilt={2}>
    <div style={{ font: `900 150px ${SERIF}`, color: "#111", lineHeight: 0.95, marginTop: 50, textAlign: "center" }}>RBI KA<br /><span style={{ color: "#1E7145" }}>NAYA RULE</span></div>
    <div style={{ font: `700 50px ${SERIF_I}`, color: "#333", textAlign: "center", marginTop: 26, opacity: e(t, 34.3) }}>1 January 2027 se lagu</div>
    <div style={{ position: "relative", height: 200 }}><Stamp t={t} at={34.3} text="1 JAN 2027" color="#1E7145" style={{ left: 230, top: 40 }} /></div>
  </Paper>
);
const SceneEnd: React.FC<{ t: number }> = ({ t }) => (
  <Paper t={t} at={S.end} tilt={-1.5}>
    <div style={{ font: `900 150px ${SERIF}`, color: "#111", lineHeight: 0.95, marginTop: 40, textAlign: "center" }}>FOLLOW</div><div style={{ font: `900 84px ${SERIF}`, color: "#B3121F", textAlign: "center", marginTop: 10 }}>@the.paisa.plot</div>
    <div style={{ font: `700 54px ${SERIF_I}`, color: "#333", textAlign: "center", marginTop: 30, opacity: e(t, 56.75) }}>agla attack…<br /><b>pehle pata chalega.</b></div>
  </Paper>
);

/* ---------------- SWISS GRID scenes ---------------- */
const Swiss: React.FC<{ t: number; tag: string; children: React.ReactNode }> = ({ t, tag, children }) => (
  <AbsoluteFill style={{ background: "#F4F2EE" }}>
    {[180, 540, 900].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 0, bottom: 0, width: 1, background: "rgba(0,0,0,0.1)" }} />)}
    <div style={{ position: "absolute", left: 60, top: 230, font: `800 26px ${GROT}`, color: INK, letterSpacing: 2 }}>{tag}</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 270, height: 4, background: INK }} />
    {children}
    <Brand dark={false} />
  </AbsoluteFill>
);
const BigNum: React.FC<{ t: number; at: number; value: string; label: string; color?: string; size?: number }> = ({ t, at, value, label, color = INK, size = 420 }) => (
  <div key={at} style={{ position: "absolute", left: 40, right: 40, top: 300 }}>
    <div style={{ font: `900 ${size}px ${GROT}`, letterSpacing: -size * 0.06, color, lineHeight: 1, transform: `translateY(${(1 - e(t, at - 0.05, 0.3)) * 120}px)`, opacity: e(t, at - 0.05, 0.15) }}>{value}</div>
    <div style={{ font: `900 76px ${GROT}`, color: INK, letterSpacing: -2, marginLeft: 20, opacity: e(t, at + 0.1) }}>{label}</div>
  </div>
);
const SceneBom: React.FC<{ t: number }> = ({ t }) => {
  const step = t < 19.7 ? 0 : t < 21.25 ? 1 : 2;
  return (
    <Swiss t={t} tag="BANK OF MAHARASHTRA · 14–17 DEC">
      {step === 0 && t > 18.6 && <BigNum t={t} at={18.67} value="4" label="din. sirf." />}
      {step === 0 && t <= 18.6 && <div style={{ position: "absolute", left: 60, right: 60, top: 420, font: `900 150px ${GROT}`, letterSpacing: -6, color: INK, lineHeight: 0.95, opacity: e(t, 16.85) }}>Bank of<br />Maharashtra</div>}
      {step === 1 && <BigNum t={t} at={19.72} value={inr(cnt(t, 19.72, 20.5, 1113))} label="transactions" size={300} />}
      {step === 2 && <BigNum t={t} at={21.27} value={`₹${cnt(t, 21.3, 21.9, 92)}`} label="crore saaf!" color={RED} />}
      <div style={{ position: "absolute", left: 60, right: 60, top: 980 }}>
        {[["din", "4", 18.67], ["transactions", "1,113", 19.72], ["paisa gaya", "₹92.54 cr", 21.27], ["kitne bankon mein", "57", 22.4]].map(([l, v, at], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", font: `800 44px ${GROT}`, color: t >= (at as number) ? INK : "rgba(0,0,0,0.15)", borderTop: `3px solid ${t >= (at as number) ? INK : "rgba(0,0,0,0.12)"}`, padding: "18px 0" }}><span>{l}</span><span style={{ color: i === 2 && t >= 21.27 ? RED : undefined }}>{v}</span></div>
        ))}
      </div>
    </Swiss>
  );
};
const SceneMath: React.FC<{ t: number }> = ({ t }) => {
  const ex = t >= 39.75;
  return (
    <Swiss t={t} tag="RBI RULE · 1 JAN 2027">
      {!ex && (
        <>
          {t < 36.75 ? <BigNum t={t} at={34.92} value="₹50K" label="tak ka fraud…" size={330} /> : <BigNum t={t} at={36.78} value="85%" label="wapas" color="#1E7145" />}
          <div style={{ position: "absolute", left: 60, right: 60, top: 1000, padding: "26px 30px", background: INK, color: "#fff", font: `900 58px ${GROT}`, opacity: e(t, 37.85), transform: `translateY(${(1 - e(t, 37.85)) * 40}px)` }}>max <span style={{ color: LIME }}>₹25,000</span> wapas</div>
        </>
      )}
      {ex && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 360 }}>
          <div style={{ font: `800 40px ${GROT}`, color: "rgba(0,0,0,0.55)" }}>EXAMPLE</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 10, opacity: e(t, 39.8) }}><span style={{ font: `900 190px ${GROT}`, letterSpacing: -10, color: RED }}>−₹20K</span><span style={{ font: `900 60px ${GROT}`, color: INK }}>gaye</span></div>
          <div style={{ font: `400 120px ${ANTON}`, color: INK, margin: "10px 0 0 20px", opacity: e(t, 40.2) }}>↓</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20, transform: `scale(${0.8 + 0.2 * pop(t, 40.34)})`, transformOrigin: "0 50%", opacity: e(t, 40.34) }}><span style={{ font: `900 190px ${GROT}`, letterSpacing: -10, color: "#1E7145" }}>+₹{inr(cnt(t, 40.34, 41.0, 17000))}</span></div>
          <div style={{ font: `900 70px ${GROT}`, color: INK, marginLeft: 10, opacity: e(t, 41.05) }}>wapas! ✅</div>
        </div>
      )}
    </Swiss>
  );
};
const SceneDays: React.FC<{ t: number }> = ({ t }) => {
  const late = t >= 44.9;
  return late ? (
    <AbsoluteFill style={{ background: RED }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center" }}>
        <Slam t={t} at={44.92}><div style={{ font: `700 130px ${SERIF_I}`, color: INK }}>late kiya…</div></Slam>
        {t > 46.1 && <div style={{ font: `400 520px ${ANTON}`, color: "#fff", lineHeight: 1, transform: `scale(${0.6 + 0.4 * pop(t, 46.12)})` }}>₹0</div>}
        <Slam t={t} at={46.3}><div style={{ font: `400 90px ${ANTON}`, color: INK }}>KUCH NAHI MILEGA</div></Slam>
      </div>
      <Brand dark={false} />
    </AbsoluteFill>
  ) : (
    <Swiss t={t} tag="SHART · SABSE ZAROORI">
      <BigNum t={t} at={42.18} value="5" label="din ke andar" size={520} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 1010, display: "flex", gap: 24 }}>
        <div style={{ flex: 1, padding: "26px 0", textAlign: "center", background: INK, color: "#fff", font: `900 56px ${GROT}`, opacity: e(t, 42.76) }}>🏦 BANK</div>
        <div style={{ flex: 1, padding: "26px 0", textAlign: "center", background: RED, color: "#fff", font: `900 56px ${GROT}`, opacity: e(t, 43.1), transform: `scale(${0.8 + 0.2 * pop(t, 43.1)})` }}>📞 1930</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1170, textAlign: "center", font: `800 40px ${GROT}`, color: INK, opacity: e(t, 43.85) }}>dono jagah complaint karo</div>
    </Swiss>
  );
};
const SceneTodo: React.FC<{ t: number }> = ({ t }) => {
  const items: [string, string, number, number][] = [["01", "Last 10 transactions dekho", 48.4, 49.45], ["02", "Bank ka password badlo", 49.88, 50.85], ["03", "Koi OTP maange… phone kaato!", 51.25, 52.75]];
  return (
    <Swiss t={t} tag="AAJ HI · 3 KAAM">
      <div style={{ position: "absolute", left: 60, right: 60, top: 320, font: `900 170px ${GROT}`, letterSpacing: -8, color: INK, lineHeight: 0.95, opacity: e(t, 47.2) }}>Aaj hi<br /><span style={{ color: RED }}>3 kaam.</span></div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 740 }}>
        {items.map(([n, s, at, done]) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 26, borderTop: `4px solid ${INK}`, padding: "26px 0", opacity: e(t, at - 0.05), transform: `translateX(${(1 - e(t, at - 0.05, 0.3)) * 80}px)` }}>
            <div style={{ font: `900 90px ${GROT}`, color: t >= done ? "#1E7145" : INK, width: 130 }}>{t >= done ? "✓" : n}</div>
            <div style={{ font: `900 52px ${GROT}`, color: INK, lineHeight: 1.1 }}>{s}</div>
          </div>
        ))}
      </div>
    </Swiss>
  );
};

/* ---------------- DEBIT CARD scene ---------------- */
const SceneBoi: React.FC<{ t: number }> = ({ t }) => {
  const leak = t >= 24.6, band = t >= 27.05, bal = t >= 27.45, noSend = t >= 29.8;
  const rot = interpolate(t, [23.15, 23.9], [-35, 6], { ...C, easing: Easing.out(Easing.cubic) }) + Math.sin(t * 1.3) * 3;
  const glitch = leak && !band && Math.sin(t * 37) > 0.55;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg,#10131C,#05060A)" }}>
      <AbsoluteFill style={{ background: `radial-gradient(45% 25% at 50% 50%, rgba(255,45,61,${leak ? 0.35 : 0.12}), transparent 70%)` }} />
      <div style={{ position: "absolute", top: 250, left: 60, right: 60 }}>
        <div style={{ font: `800 32px ${MONO}`, color: RED }}>BANK OF INDIA · 24 DEC</div>
        <div key={band ? 2 : leak ? 1 : 0} style={{ font: `400 120px ${ANTON}`, color: "#fff", lineHeight: 1, marginTop: 8, opacity: e(t, band ? 27.05 : leak ? 24.6 : 23.2) }}>{band ? (bal ? "BALANCE DIKHEGA…" : "ONLINE TRANSFER BAND") : leak ? "LOGIN DETAILS LEAK?" : "BANK OF INDIA"}</div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 690, width: 840, height: 530, perspective: 1800 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "linear-gradient(135deg,#2B2F3C,#0D0F15 60%,#3A2030)", boxShadow: "0 50px 120px rgba(0,0,0,0.7), inset 0 0 0 2px rgba(255,255,255,0.15)", transform: `rotateY(${rot}deg) rotateX(12deg) translateX(${glitch ? 18 : 0}px)`, overflow: "hidden" }}>
          <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.18) 45%, transparent 60%)", transform: `translateX(${((t * 400) % 1800) - 900}px)` }} />
          <div style={{ position: "absolute", left: 60, top: 60, font: `900 40px ${GROT}`, color: "#fff" }}>DEBIT CARD</div>
          <div style={{ position: "absolute", left: 60, top: 150, width: 110, height: 84, borderRadius: 14, background: "linear-gradient(135deg,#E8C66A,#9C7A2A)" }} />
          <div style={{ position: "absolute", left: 60, top: 290, font: `500 56px ${MONO}`, color: "#fff", letterSpacing: 4 }}>{glitch ? "#### ▓▓▓▓ ░░░░ 2027" : "4519  ••••  ••••  2027"}</div>
          <div style={{ position: "absolute", left: 60, bottom: 50, font: `800 30px ${GROT}`, color: "rgba(255,255,255,0.6)" }}>BALANCE</div>
          <div style={{ position: "absolute", right: 60, bottom: 40, font: `900 64px ${GROT}`, color: bal ? LIME : "#fff", transform: `scale(${bal ? 1 + 0.08 * pop(t, 27.45) : 1})` }}>₹4,82,300</div>
          {band && !bal && <AbsoluteFill style={{ background: "rgba(255,45,61,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ font: `400 120px ${ANTON}`, color: "#fff", border: "8px solid #fff", padding: "0 30px", transform: `rotate(-12deg) scale(${2 - pop(t, 27.05, 0.2)})` }}>BLOCKED</div></AbsoluteFill>}
        </div>
      </div>
      {bal && (
        <div style={{ position: "absolute", left: 160, right: 160, top: 1290, padding: "26px 0", borderRadius: 24, background: noSend ? "#3A0B10" : "#1E2433", border: `4px solid ${noSend ? RED : "rgba(255,255,255,0.3)"}`, textAlign: "center", font: `900 54px ${GROT}`, color: noSend ? RED : "#fff", transform: `translateX(${noSend && t < 30.3 ? Math.sin(t * 80) * 14 : 0}px)`, opacity: e(t, 28.85) }}>{noSend ? "✕ SEND FAILED · ₹0 GAYA" : "➤ SEND MONEY"}</div>
      )}
      <Brand />
    </AbsoluteFill>
  );
};

/* ---------------- captions (muted viewers) ---------------- */
type Wd = { word: string; start: number; end: number };
const W = WORDS as Wd[];
const CHUNKS: { a: number; b: number; words: Wd[] }[] = (() => {
  const out: { a: number; b: number; words: Wd[] }[] = []; let cur: Wd[] = [];
  W.forEach((w, i) => {
    cur.push(w);
    const nx = W[i + 1];
    if (cur.length >= 4 || /[.!?,]$|\.\.\.$/.test(w.word) || !nx || nx.start - w.end > 0.35) { out.push({ a: cur[0].start, b: cur[cur.length - 1].end, words: cur }); cur = []; }
  });
  return out;
})();
const Captions: React.FC<{ t: number; light: boolean }> = ({ t, light }) => {
  const c = CHUNKS.find((k, i) => t >= k.a - 0.08 && t < (CHUNKS[i + 1]?.a ?? k.b + 0.6) - 0.08);
  if (!c) return null;
  return (
    <div style={{ position: "absolute", left: 80, right: 230, top: 1375, display: "flex", flexWrap: "wrap", gap: "0 14px", font: `900 46px ${GROT}`, textShadow: light ? "none" : "0 3px 12px rgba(0,0,0,0.8)" }}>
      {c.words.map((w, i) => <span key={i} style={{ color: t >= w.start - 0.03 ? (light ? INK : "#fff") : light ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.4)" }}>{w.word}</span>)}
    </div>
  );
};

export const Reel: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const scenes: [number, number, React.FC<{ t: number }>, boolean][] = [
    [S.hook, S.crore, SceneHook, false], [S.crore, S.tease, SceneCrore, false], [S.tease, S.banks, SceneTease, false], [S.banks, S.bom, SceneBanks, false],
    [S.bom, S.boi, SceneBom, true], [S.boi, S.toh, SceneBoi, false], [S.toh, S.rbi, SceneToh, false], [S.rbi, S.math, SceneRbi, false],
    [S.math, S.days, SceneMath, true], [S.days, S.todo, SceneDays, true], [S.todo, S.cmt, SceneTodo, true], [S.cmt, S.end, SceneComment, true], [S.end, END + 1, SceneEnd, false],
  ];
  const cur = scenes.find(([a, b]) => between(t, a, b)) ?? scenes[scenes.length - 1];
  const Comp = cur[2];
  const lightCap = cur[3] && !(cur[2] === SceneDays && t >= 44.9);
  const flash = CUTS.some((c) => t >= c && t < c + 0.1);
  const sfx: [number, SfxName, number?][] = [
    [0.35, "boom"], [1.3, "boom"], [2.38, "glitch"], [3.15, "whoosh"], [4.4, "boom"], [5.3, "impact"], [5.46, "whoosh"], [5.95, "impact"], [6.4, "heartbeat", 0.5],
    [10.84, "impact"], [11.42, "impact"], [12.76, "impact"], [13.89, "impact"], [15.01, "impact"], [15.74, "impact"],
    [16.8, "whoosh"], [18.67, "pop"], [19.72, "tick"], [21.27, "boom"], [23.15, "whoosh"], [24.6, "glitch"], [27.05, "impact"], [29.8, "glitch"],
    [30.4, "heartbeat", 0.6], [31.6, "riser"], [32.38, "boom"], [32.98, "whoosh"], [34.3, "impact"], [36.78, "ding"], [37.85, "pop"], [40.34, "ding"],
    [41.65, "whoosh"], [42.18, "impact"], [43.1, "pop"], [44.9, "glitch"], [46.12, "boom"], [47.15, "whoosh"], [49.45, "click"], [50.85, "click"], [52.75, "click"],
    [53.4, "whoosh"], [54.35, "pop"], [55.5, "whoosh"],
  ];
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Comp t={t} />
      <Grain />
      <Captions t={t} light={lightCap} />
      {flash && <AbsoluteFill style={{ background: "#fff", opacity: 0.55 }} />}
      <Audio src={staticFile("reels/pp-bankattack/vo.wav")} />
      {/* danger bed until the RBI rule, then a lighter beat */}
      <Sequence from={0} durationInFrames={Math.round(33.2 * FPS)}><MusicBed src="music/tension.wav" volume={0.13} total={Math.round(33.2 * FPS)} /></Sequence>
      <Sequence from={Math.round(32.9 * FPS)}><MusicBed src="music/plotbeat.wav" volume={0.09} total={FRAMES - Math.round(32.9 * FPS)} /></Sequence>
      {sfx.map(([a, n, v], i) => <Sfx key={i} at={Math.round(a * FPS)} name={n} volume={v ?? 0.32} />)}
    </AbsoluteFill>
  );
};
