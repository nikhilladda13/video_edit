// Reel "od-abhishek32" (@odds._.decoded): Abhishek Sharma 6,6,6,6,4,4 = 32 off Theekshana, Rajkot, 22 Dec 2026.
// Format after the user's reference reel: dark photo frames, gold condensed titles, 6-ball tracker, 2007 flashback,
// guru/chela split, 36 vs 32, "KAB?" ending. Own words; sources in projects/od-abhishek32/script.md.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadScript } from "@remotion/google-fonts/GreatVibes";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import lines from "../../../public/reels/od-abhishek32/lines.json";

export const AUDIO = "reels/od-abhishek32/vo.wav";
export const durationInFrames = Math.round((39.16 + 1.6) * 30);
const s = (x: number) => Math.round(x * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const HEAD = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const BODY = loadArchivo("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const SCRIPT = loadScript("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const GOLD = "#F2C14E";
const NAVY = "#0B1326";
const BLUE4 = "#3D8BFF";
const WHITE = "#F4F1E8";

const ph = (n: string) => staticFile(`players/ab32/${n}.jpg`);
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], clamp);

// full-bleed photo with slow push-in and a navy fade into the bottom half
const Photo: React.FC<{ src: string; from: number; pos?: string; dim?: number; zoom?: [number, number] }> = ({ src, from, pos = "50% 25%", dim = 0, zoom = [1.04, 1.14] }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [from, from + 150], zoom, clamp);
  return (
    <AbsoluteFill style={{ background: NAVY, overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1500, objectFit: "cover", objectPosition: pos, transform: `scale(${z})`, transformOrigin: "50% 30%", filter: dim ? `brightness(${1 - dim})` : undefined }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(11,19,38,0) 40%, rgba(11,19,38,0.85) 66%, ${NAVY} 80%)` }} />
    </AbsoluteFill>
  );
};

// the six-ball tracker: gold "6", blue "4", empty = dark
const Tracker: React.FC<{ balls: { v: string; at: number }[]; top?: number }> = ({ balls, top = 1040 }) => {
  const f = useCurrentFrame();
  return (
    <div data-kind="content" style={{ position: "absolute", left: 140, top, width: 800, height: 120, borderRadius: 60, background: "rgba(8,14,30,0.82)", border: `3px solid rgba(242,193,78,0.55)`, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 18px" }}>
      {Array.from({ length: 6 }).map((_, i) => {
        const b = balls[i];
        const on = b && f >= b.at;
        const p = on ? ease(f, b.at, 6) : 0;
        const col = on ? (b.v === "4" ? BLUE4 : GOLD) : "transparent";
        return (
          <div key={i} style={{ width: 96, height: 96, borderRadius: 48, border: `4px solid ${on ? col : "rgba(61,139,255,0.55)"}`, background: on ? col : "#14234A", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${on ? interpolate(p, [0, 0.6, 1], [1.5, 0.92, 1]) : 1})` }}>
            {on ? <span style={{ fontFamily: HEAD, fontSize: 62, color: b.v === "4" ? WHITE : NAVY }}>{b.v}</span> : null}
          </div>
        );
      })}
    </div>
  );
};

const Title: React.FC<{ text: React.ReactNode; at: number; top?: number; size?: number; sub?: string; color?: string }> = ({ text, at, top = 1200, size = 120, sub, color = GOLD }) => {
  const f = useCurrentFrame();
  const p = ease(f, at, 7);
  return (
    <div data-kind="content" style={{ position: "absolute", left: 60, width: 960, top, textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
      <div style={{ fontFamily: HEAD, fontSize: size, lineHeight: 1, color, letterSpacing: 2, textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>{text}</div>
      {sub ? <div style={{ fontFamily: BODY, fontSize: 28, color: "rgba(244,241,232,0.85)", letterSpacing: 5, marginTop: 14 }}>{sub}</div> : null}
    </div>
  );
};

const Pill: React.FC<{ text: string; at: number; left: number; top: number; bg?: string; fg?: string }> = ({ text, at, left, top, bg = GOLD, fg = NAVY }) => {
  const f = useCurrentFrame();
  const p = ease(f, at, 6);
  return <div data-kind="content" style={{ position: "absolute", left, top, padding: "8px 22px", borderRadius: 30, background: bg, color: fg, fontFamily: BODY, fontSize: 28, letterSpacing: 3, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>{text}</div>;
};

const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const l = (lines as { start: number; end: number; text: string }[]).find((x) => t >= x.start - 0.05 && t <= x.end + 0.35);
  if (!l) return null;
  return (
    <div data-kind="caption" style={{ position: "absolute", left: 90, width: 900, top: 1420, textAlign: "center", fontFamily: BODY, fontSize: 32, lineHeight: 1.3, color: WHITE, textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>{l.text}</div>
  );
};

const Brand: React.FC = () => (
  <>
    <Img src={staticFile("brand/od-round.png")} style={{ position: "absolute", left: 930, top: 236, width: 64, height: 64, borderRadius: 32, boxShadow: "0 2px 10px rgba(0,0,0,0.5)" }} />
    <div style={{ position: "absolute", left: 60, width: 960, top: 1500, textAlign: "center", fontFamily: BODY, fontSize: 15, letterSpacing: 2, color: "rgba(244,241,232,0.45)" }}>FILE PHOTOS · NEWS AGENCIES</div>
    <div style={{ position: "absolute", left: 60, width: 960, top: 1524, textAlign: "center", fontFamily: BODY, fontSize: 15, letterSpacing: 2, color: "rgba(244,241,232,0.45)" }}>@odds._.decoded</div>
  </>
);

const Split: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const p = ease(f, at, 10);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1500, overflow: "hidden" }}>
        <Img src={staticFile("players/ab32/yuvi_face.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 10%" }} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1500, overflow: "hidden" }}>
        <Img src={ph("abhi_portrait")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 8%" }} />
      </div>
      <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1500 * p, background: GOLD, boxShadow: `0 0 24px ${GOLD}` }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(11,19,38,0) 45%, rgba(11,19,38,0.9) 70%, ${NAVY} 80%)` }} />
    </AbsoluteFill>
  );
};

const BigNum: React.FC<{ n: string; label: string; x: number; at: number; col: string }> = ({ n, label, x, at, col }) => {
  const f = useCurrentFrame();
  const p = ease(f, at, 8);
  return (
    <div data-kind="content" style={{ position: "absolute", left: x, width: 440, top: 1060, textAlign: "center", opacity: p, transform: `scale(${interpolate(p, [0, 0.6, 1], [1.4, 0.95, 1])})` }}>
      <div style={{ fontFamily: BODY, fontSize: 30, letterSpacing: 5, color: col }}>{label}</div>
      <div style={{ fontFamily: HEAD, fontSize: 230, lineHeight: 1, color: col }}>{n}</div>
    </div>
  );
};

const SIX = (a: number[]) => a.map((at) => ({ v: "6", at: s(at) }));
const OVER = [...SIX([0.24, 0.69, 1.15, 1.6])];

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const at = s(36.8);
  const p = ease(f, at, 10);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1B2A55, ${NAVY} 70%)` }}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 560, display: "flex", flexDirection: "column", alignItems: "center", opacity: p, transform: `scale(${0.85 + 0.15 * p})` }}>
        <Img src={staticFile("brand/od-round.png")} style={{ width: 300, height: 300, borderRadius: 150, boxShadow: `0 0 60px rgba(242,193,78,0.35)` }} />
        <div style={{ fontFamily: HEAD, fontSize: 110, color: WHITE, letterSpacing: 4, marginTop: 40 }}>ODDS <span style={{ color: GOLD }}>DECODED</span></div>
        <div style={{ fontFamily: SCRIPT, fontSize: 64, color: GOLD, marginTop: 6 }}>@odds._.decoded</div>
        <div style={{ marginTop: 50, padding: "16px 60px", borderRadius: 14, background: f >= s(37.65) ? GOLD : "transparent", border: `4px solid ${GOLD}`, fontFamily: BODY, fontSize: 40, letterSpacing: 6, color: f >= s(37.65) ? NAVY : GOLD }}>{f >= s(37.65) ? "FOLLOWED ✓" : "FOLLOW"}</div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <MusicBed src="music/sport-verdict.wav" volume={0.12} total={durationInFrames} />
    {[0.24, 0.69, 1.15, 1.6].map((x) => <React.Fragment key={x}><Sfx at={s(x)} name="impact" /><Sfx at={s(x) + 2} name="boom" /></React.Fragment>)}
    <Sfx at={s(4.06)} name="whoosh" />
    <Sfx at={s(6.33)} name="rewind" />
    <Sfx at={s(10.34)} name="impact" />
    <Sfx at={s(12.3)} name="whoosh" />
    <Sfx at={s(15.95)} name="whoosh" />
    <Sfx at={s(18.66)} name="heartbeat" />
    <Sfx at={s(23.81)} name="pop" />
    <Sfx at={s(25.23)} name="pop" />
    <Sfx at={s(26.57)} name="boom" />
    <Sfx at={s(27.98)} name="ding" />
    <Sfx at={s(33.57)} name="riser" />
    <Sfx at={s(35.92)} name="impact" />
    <Sfx at={s(37.65)} name="click" />

    <SceneBlock name="hook" from={0} to={s(4.06)}>
      <Photo src={ph("abhi_bat")} from={0} pos="55% 20%" zoom={[1.0, 1.18]} />
      <Tracker balls={OVER} />
      <Title at={s(0.24)} text="ABHISHEK SHARMA" size={104} sub="INDIA v SRI LANKA · RAJKOT" />
      <Title at={s(2.44)} text={<span style={{ color: WHITE }}>4 BALLS, <span style={{ color: GOLD }}>4 SIXES</span></span>} top={920} size={76} />
    </SceneBlock>

    <SceneBlock name="onename" from={s(4.06)} to={s(6.33)}>
      <Photo src={ph("yuvi07b")} from={s(4.06)} dim={0.75} pos="50% 30%" />
      <Title at={s(4.3)} text="SIRF EK NAAM" size={60} top={880} sub="ONLY ONE NAME" />
    </SceneBlock>

    <SceneBlock name="y2007" from={s(6.33)} to={s(9.14)}>
      <Photo src={ph("yuvi07b")} from={s(6.33)} pos="50% 20%" />
      <Title at={s(6.4)} text="2007" size={230} top={1040} sub="DURBAN · YUVRAJ SINGH" />
    </SceneBlock>

    <SceneBlock name="broad" from={s(9.14)} to={s(12.3)}>
      <AbsoluteFill style={{ background: NAVY }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1500, overflow: "hidden" }}><Img src={ph("broad07")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%" }} /></div>
        <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1500, overflow: "hidden" }}><Img src={ph("yuvi07")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%" }} /></div>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(11,19,38,0) 45%, rgba(11,19,38,0.9) 68%, ${NAVY} 80%)` }} />
      </AbsoluteFill>
      <Pill text="STUART BROAD" at={s(9.41)} left={120} top={900} bg={WHITE} />
      <Pill text="YUVRAJ" at={s(9.41)} left={700} top={900} />
      <Tracker balls={SIX([10.34, 10.5, 10.66, 10.82, 10.98, 11.14])} />
      <Title at={s(10.34)} text="6 BALLS, 6 SIXES" size={96} top={1210} />
    </SceneBlock>

    <SceneBlock name="chela" from={s(12.3)} to={s(15.95)}>
      <Photo src={ph("abhi_portrait")} from={s(12.3)} pos="50% 15%" />
      <Pill text="RAJKOT · 22 DEC 2026" at={s(12.64)} left={330} top={1010} />
      <Title at={s(14.21)} text="YUVRAJ KA CHELA" size={46} top={1090} color={WHITE} />
      <Title at={s(14.67)} text="ABHISHEK SHARMA" size={110} top={1170} />
    </SceneBlock>

    <SceneBlock name="trained" from={s(15.95)} to={s(18.66)}>
      <Photo src={ph("gurucela")} from={s(15.95)} pos="45% 30%" />
      <Pill text="GURU" at={s(16.69)} left={190} top={930} />
      <Pill text="CHELA" at={s(16.69)} left={640} top={930} bg={BLUE4} fg={WHITE} />
      <Title at={s(17.74)} text="TRAINED BY YUVI" size={110} top={1150} sub="LOCKDOWN · 2020" />
    </SceneBlock>

    <SceneBlock name="theek" from={s(18.66)} to={s(22.96)}>
      <Photo src={ph("theek")} from={s(18.66)} pos="35% 20%" />
      <Tracker balls={SIX([18.66, 18.66, 18.66, 18.66])} />
      <Title at={s(19.69)} text="THEEKSHANA" size={120} top={1200} sub="SRI LANKA KA SPINNER" />
      <Title at={s(22.05)} text={<span style={{ color: WHITE }}>2 GEND BAAKI</span>} size={56} top={1350} />
    </SceneBlock>

    <SceneBlock name="fours" from={s(22.96)} to={s(26.03)}>
      <Photo src={ph("abhi_bat")} from={s(22.96)} pos="55% 20%" zoom={[1.15, 1.3]} />
      <Tracker balls={[...SIX([22.96, 22.96, 22.96, 22.96]), { v: "4", at: s(23.81) }, { v: "4", at: s(25.23) }]} />
      <Title at={s(23.81)} text={<span style={{ color: BLUE4 }}>FOUR</span>} size={160} top={1190} />
    </SceneBlock>

    <SceneBlock name="vs" from={s(26.03)} to={s(29.97)}>
      <Split at={s(26.03)} />
      <Pill text="GURU" at={s(26.1)} left={210} top={960} />
      <Pill text="CHELA" at={s(26.1)} left={760} top={960} bg={BLUE4} fg={WHITE} />
      <BigNum n="32" label="RAJKOT 2026" x={590} at={s(26.57)} col={WHITE} />
      <BigNum n="36" label="DURBAN 2007" x={50} at={s(27.98)} col={GOLD} />
      <Title at={s(28.7)} text="SIRF 4 KAM" size={64} top={1340} color={WHITE} />
    </SceneBlock>

    <SceneBlock name="record" from={s(29.97)} to={s(33.57)}>
      <Photo src={ph("yuvi07b")} from={s(29.97)} dim={0.35} pos="50% 20%" />
      <Title at={s(29.97)} text="INDIA · 1 OVER · MOST RUNS" size={44} top={930} color={WHITE} />
      {[["1", "YUVRAJ SINGH", "36", GOLD, 30.3], ["2", "ABHISHEK SHARMA", "32", WHITE, 31.27]].map(([r, n, v, c, at]) => (
        <div key={r as string} data-kind="content" style={{ position: "absolute", left: 140, width: 800, top: r === "1" ? 1030 : 1170, height: 116, borderRadius: 20, background: "rgba(8,14,30,0.85)", border: `3px solid ${c}`, display: "flex", alignItems: "center", padding: "0 34px", opacity: ease(useCurrentFrame(), s(at as number), 6) }}>
          <span style={{ fontFamily: HEAD, fontSize: 60, color: c as string, width: 70 }}>{r}</span>
          <span style={{ fontFamily: BODY, fontSize: 40, color: WHITE, flex: 1 }}>{n}</span>
          <span style={{ fontFamily: HEAD, fontSize: 80, color: c as string }}>{v}</span>
        </div>
      ))}
    </SceneBlock>

    <SceneBlock name="when" from={s(33.57)} to={s(36.8)}>
      <Photo src={ph("abhi_portrait")} from={s(33.57)} pos="50% 15%" zoom={[1.1, 1.2]} />
      <Tracker balls={[]} />
      <Title at={s(34.36)} text="GURU WALE 6 CHHAKKE" size={60} top={930} color={WHITE} />
      <Title at={s(35.92)} text="KAB?" size={170} top={1190} />
    </SceneBlock>

    <SceneBlock name="cta" from={s(36.8)} to={durationInFrames}>
      <EndCard />
    </SceneBlock>

    <Brand />
    <Caption />
  </ReelFrame>
);
