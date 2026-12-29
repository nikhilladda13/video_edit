// Reel "pp-intro" (@the.paisa.plot): page intro, after the user's reference (editora.mov intro, 29 Dec 2026):
// "a new beginning" -> word wheel -> "introducing my new account" with highlight -> IG logo morphs into the
// profile card -> cursor taps Follow -> Following -> dark end with glow and the name. Our words, our brand.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DISPLAY } from "../../fonts";
import { INK, LIME, PAPER, MUTED } from "../../paisaplot/Plot";
import { MusicBed, Sfx } from "../../motion";

export const durationInFrames = 360;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const back = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const FONT = DISPLAY;

/** Word typed in letter by letter with a soft blur, like the reference. */
const Type: React.FC<{ text: string; at: number; per?: number; color?: string; hi?: boolean }> = ({ text, at, per = 1.2, color = INK, hi }) => {
  const f = useCurrentFrame();
  return (
    <span style={{ position: "relative", display: "inline-block", whiteSpace: "pre" }}>
      {hi && <span style={{ position: "absolute", left: -8, right: -8, top: 6, bottom: 2, background: LIME, borderRadius: 8, transformOrigin: "left", transform: `scaleX(${io(f, at, 10)})` }} />}
      {text.split("").map((c, i) => {
        const k = io(f, at + i * per, 6);
        return <span key={i} style={{ position: "relative", color, opacity: k, filter: `blur(${(1 - k) * 8}px)` }}>{c}</span>;
      })}
    </span>
  );
};

const Dot: React.FC<{ x: number; y: number; at: number; s?: number }> = ({ x, y, at, s = 22 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s, background: LIME, border: `3px solid ${INK}`, transform: `scale(${back(f, at)})` }} />;
};

// ---- scene 1: "Ek nayi shuruaat!" (0-50)
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const out = 1 - io(f, 44, 6);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: out, filter: `blur(${(1 - out) * 12}px)` }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 104, letterSpacing: -2 }}>
        <Type text="Ek " at={4} /><Type text="nayi shuruaat" at={10} /><Type text="!" at={30} color="#7A8F00" />
      </div>
      <Dot x={540 - 330} y={890} at={0} />
    </AbsoluteFill>
  );
};

// ---- scene 2: word wheel (50-125)
const WORDS = ["Saving", "Investing", "Tax", "Business", "Paisa"];
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f - 50;
  const pos = interpolate(t, [0, 12, 26, 40, 54, 68], [-0.6, 0, 1, 2, 3, 4], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const out = 1 - io(f, 118, 7);
  return (
    <AbsoluteFill style={{ opacity: out * io(f, 50, 6), filter: `blur(${(1 - out) * 12}px)` }}>
      {WORDS.map((w, i) => {
        const d = i - pos;
        const a = Math.max(0, 1 - Math.abs(d) * 0.75);
        const last = i === WORDS.length - 1;
        return (
          <div key={w} style={{ position: "absolute", left: 0, width: 1080, top: 900 + d * 130 - 70, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 120 - Math.min(1, Math.abs(d)) * 40, letterSpacing: -2, color: last && Math.abs(d) < 0.3 ? INK : INK, opacity: a, filter: `blur(${Math.min(1, Math.abs(d)) * 6}px)` }}>
            {last && Math.abs(d) < 0.3 ? <span style={{ background: LIME, padding: "0 18px", borderRadius: 12 }}>{w}</span> : w}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 150, top: 892, width: 22, height: 22, borderRadius: 22, background: LIME, border: `3px solid ${INK}` }} />
    </AbsoluteFill>
  );
};

// ---- scene 3: "Introducing Paisa Plot..." (125-205)
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const out = 1 - io(f, 198, 7);
  const L: React.CSSProperties = { fontFamily: FONT, fontWeight: 900, fontSize: 78, letterSpacing: -1.5, lineHeight: 1.14 };
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", opacity: out * io(f, 125, 4), filter: `blur(${(1 - out) * 12}px)` }}>
      <div style={L}><Type text="Introducing " at={126} per={0.8} /><Type text="Paisa Plot" at={138} per={1} color="#7A8F00" /></div>
      <div style={L}><Type text="har din paise ki" at={150} per={0.8} /></div>
      <div style={L}><Type text="ek " at={164} /><Type text="kaam ki baat" at={168} per={0.9} hi /><Type text="." at={182} /></div>
      <div style={{ ...L, fontSize: 44, color: MUTED, marginTop: 24 }}><Type text="Seedhe numbers mein." at={180} per={0.7} color={MUTED} /></div>
    </AbsoluteFill>
  );
};

// ---- scene 4: IG logo -> profile card -> follow (205-300)
const IgLogo: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s, height: s, borderRadius: s * 0.28, background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: s * 0.62, height: s * 0.62, borderRadius: s * 0.19, border: `${s * 0.07}px solid #fff`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: s * 0.26, height: s * 0.26, borderRadius: s, border: `${s * 0.07}px solid #fff` }} />
      <div style={{ position: "absolute", right: s * 0.06, top: s * 0.05, width: s * 0.07, height: s * 0.07, borderRadius: s, background: "#fff" }} />
    </div>
  </div>
);
const CLICK = 268;
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const logoIn = back(f, 204, 10);
  const grow = io(f, 222, 12);          // dark card grows out of the logo
  const fill = io(f, 232, 10);          // card content fades in
  const out = 1 - io(f, 296, 6);
  const W = interpolate(grow, [0, 1], [190, 900]), H = interpolate(grow, [0, 1], [190, 560]);
  const following = f >= CLICK;
  const press = interpolate(f, [CLICK - 3, CLICK, CLICK + 4], [1, 0.92, 1], clamp);
  const cx = interpolate(f, [244, CLICK - 2], [880, 330], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cy = interpolate(f, [244, CLICK - 2], [1560, 1095], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const ring = io(f, CLICK, 12);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <div style={{ position: "absolute", left: 540 - W / 2, top: 960 - H / 2, width: W, height: H, borderRadius: interpolate(grow, [0, 1], [54, 40]), background: grow > 0 ? "#16161A" : "transparent", boxShadow: grow > 0 ? "0 30px 80px rgba(0,0,0,0.35)" : "none", transform: `scale(${grow > 0 ? 1 : logoIn})`, overflow: "hidden" }}>
        {fill < 1 && <div style={{ position: "absolute", left: W / 2 - 95, top: H / 2 - 95 - grow * 150, opacity: 1 - fill, transform: `scale(${1 - grow * 0.4}) rotate(${(1 - logoIn) * -20}deg)` }}><IgLogo s={190} /></div>}
        <div style={{ position: "absolute", inset: 0, padding: "34px 44px", opacity: fill, fontFamily: FONT, color: "#fff" }}>
          <div style={{ textAlign: "center", fontWeight: 800, fontSize: 36 }}>the.paisa.plot ⌄</div>
          <div style={{ display: "flex", alignItems: "center", gap: 34, marginTop: 34 }}>
            <div style={{ width: 150, height: 150, borderRadius: 150, background: LIME, border: "4px solid #333", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 64, color: INK }}>₹</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 34 }}>Paisa Plot | Money, Simple</div>
              <div style={{ display: "flex", gap: 14, marginTop: 16 }}>
                {["Saving", "Investing", "Business"].map((c) => <span key={c} style={{ fontSize: 24, fontWeight: 700, background: "#2A2A30", borderRadius: 8, padding: "6px 12px" }}>{c}</span>)}
              </div>
            </div>
          </div>
          <div style={{ fontSize: 28, marginTop: 30, color: "#D8D8D8" }}>Paisa samjho. Seedhe numbers ke saath.</div>
          <div style={{ display: "flex", gap: 16, marginTop: 40 }}>
            <div style={{ flex: 1, height: 78, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 32, background: following ? LIME : "#4F5BFF", color: following ? INK : "#fff", transform: `scale(${press})`, boxShadow: following ? `0 0 0 ${ring * 14}px rgba(216,255,62,${0.5 * (1 - ring)})` : "none" }}>{following ? "Following ✓" : "Follow"}</div>
            <div style={{ flex: 1, height: 78, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 32, background: "#2A2A30" }}>Message</div>
          </div>
        </div>
      </div>
      {f >= 244 && (
        <svg width={70} height={90} viewBox="0 0 24 30" style={{ position: "absolute", left: cx, top: cy, transform: `scale(${interpolate(f, [CLICK - 3, CLICK, CLICK + 4], [1, 0.85, 1], clamp)})`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
          <path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 17 L20 17 Z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

// ---- scene 5: dark end with glow (296-360)
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const k = io(f, 298, 8);
  const bar = interpolate(f, [300, 314], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const g = io(f, 312, 20);
  return (
    <AbsoluteFill style={{ background: "#0B0B0C", opacity: k }}>
      <div style={{ position: "absolute", left: 300, top: -520, width: 900, height: 700, borderRadius: "50%", background: LIME, filter: "blur(140px)", opacity: 0.75 * g }} />
      <div style={{ position: "absolute", right: -420, bottom: -300, width: 760, height: 1000, borderRadius: "50%", background: LIME, filter: "blur(150px)", opacity: 0.7 * g }} />
      {f < 318 && <div style={{ position: "absolute", left: 540 - 26, top: 950, width: 52, height: 20, borderRadius: 20, background: LIME, transform: `rotate(${bar * 80}deg) scale(${1 - io(f, 314, 4)})` }} />}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 900, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 92, color: "#fff", letterSpacing: -1 }}>
        <Type text="the.paisa.plot" at={316} per={1} color="#fff" />
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1020, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 40, color: LIME, opacity: io(f, 334, 8) }}>Follow karo. Paisa samjho.</div>
    </AbsoluteFill>
  );
};

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(80% 60% at 50% 45%, #FFFFFF 0%, ${PAPER} 60%, #E2DDD1 100%)` }}>
      {f < 52 && <S1 />}
      {f >= 50 && f < 127 && <S2 />}
      {f >= 125 && f < 207 && <S3 />}
      {f >= 203 && f < 304 && <S4 />}
      {f >= 296 && <S5 />}
      <MusicBed src="music/pulse.wav" volume={0.35} total={durationInFrames} />
      {[[0, "pop"], [10, "tick"], [50, "whoosh"], [64, "tick"], [78, "tick"], [92, "tick"], [106, "ding"], [125, "whoosh"], [168, "pop"], [204, "pop"], [222, "whoosh"], [CLICK, "click"], [CLICK + 2, "ding"], [298, "whoosh"], [316, "rise"]].map(([t, n], i) => (
        <Sfx key={i} at={t as number} name={n as "pop"} volume={0.35} />
      ))}
    </AbsoluteFill>
  );
};
