// Aesthetic travel reels from the user's own Nandi Hills clips (public/reels/nandi/*.mp4, pre-graded with ffmpeg).
// Music: original tracks from tools/music/compose.py (synthesised, royalty-free). Silent copies: out/<id>-silent.mp4.
import React from "react";
import { AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadScript } from "@remotion/google-fonts/GreatVibes";

const FPS = 30;
const XF = 10; // crossfade frames
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SANS = loadFont("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] }).fontFamily;
loadFont("italic", { weights: ["400", "500"], subsets: ["latin"] });
const SCRIPT = loadScript("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

type Shot = { src: string; sec: number; from?: number };

/** Clips laid end to end with soft crossfades and a slow push-in. */
const Shots: React.FC<{ shots: Shot[] }> = ({ shots }) => {
  let at = 0;
  return (
    <>
      {shots.map((s, i) => {
        const len = Math.round(s.sec * FPS);
        const start = at;
        at += len - XF;
        return (
          <Sequence key={i} from={start} durationInFrames={len}>
            <Clip src={s.src} len={len} first={i === 0} startFrom={Math.round((s.from ?? 0) * FPS)} />
          </Sequence>
        );
      })}
    </>
  );
};
const Clip: React.FC<{ src: string; len: number; first: boolean; startFrom: number }> = ({ src, len, first, startFrom }) => {
  const f = useCurrentFrame();
  const op = first ? 1 : interpolate(f, [0, XF], [0, 1], clamp);
  const sc = interpolate(f, [0, len], [1.0, 1.06]);
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <OffthreadVideo src={staticFile(`reels/nandi/${src}.mp4`)} startFrom={startFrom} muted
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${sc})` }} />
    </AbsoluteFill>
  );
};

/** Film look on top: soft dark top/bottom, a faint grain. */
const Film: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.35) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay",
        backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)", backgroundSize: "3px 3px",
        backgroundPosition: `${(f * 7) % 3}px ${(f * 5) % 3}px` }} />
    </AbsoluteFill>
  );
};

/** Small centred line that drifts up and fades, like the references. */
const Line: React.FC<{ from: number; to: number; text: string; size?: number; y?: number; spaced?: boolean; italic?: boolean }> = ({ from, to, text, size = 50, y = 0, spaced, italic }) => {
  const f = useCurrentFrame();
  const a = from * FPS, b = to * FPS;
  const op = interpolate(f, [a, a + 12, b - 12, b], [0, 1, 1, 0], clamp);
  const blur = interpolate(f, [a, a + 14], [8, 0], clamp);
  const dy = interpolate(f, [a, b], [14, -10], clamp);
  if (f < a || f > b) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 110px" }}>
      <div style={{ opacity: op, filter: `blur(${blur}px)`, transform: `translateY(${y + dy}px)`,
        color: "#fff", fontFamily: SANS, fontWeight: spaced ? 600 : 500, fontStyle: italic ? "italic" : "normal",
        fontSize: size, lineHeight: 1.35, textAlign: "center", letterSpacing: spaced ? "0.42em" : "0.01em", whiteSpace: spaced ? "nowrap" : "normal", marginRight: spaced ? "-0.42em" : 0,
        textShadow: "0 2px 18px rgba(0,0,0,0.55)" }}>{text}</div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------ Reel 1: mood / quote */
const MOOD: Shot[] = [
  { src: "road", sec: 4.0 }, { src: "trees", sec: 3.4 }, { src: "rider", sec: 3.6 },
  { src: "clouds", sec: 5.0 }, { src: "sun", sec: 5.6 },
];
const total = (s: Shot[]) => s.reduce((n, x) => n + Math.round(x.sec * FPS) - XF, XF);
export const NANDI_MOOD_FRAMES = total(MOOD) + 30;

export const NandiMood: React.FC = () => {
  const f = useCurrentFrame();
  const end = NANDI_MOOD_FRAMES;
  const black = interpolate(f, [end - 50, end - 30], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("reels/nandi/music-mood.wav")} />
      <Shots shots={MOOD} />
      <Film />
      <Line from={0.2} to={3.5} text="subah 4:30 ka alarm..." />
      <Line from={3.9} to={6.9} text="jab poora Bangalore so raha tha" />
      <Line from={7.3} to={10.3} text="hum baadlon ke andar the ☁️" />
      <Line from={10.8} to={15.0} text="kuch nazare neend se zyada keemti hote hain" italic />
      <Line from={15.4} to={19.6} text="NANDI HILLS" size={58} spaced />
      <Line from={16.2} to={19.6} text="BENGALURU" size={26} y={74} spaced />
      <AbsoluteFill style={{ background: "#000", opacity: black }} />
      <Line from={(end - 34) / FPS} to={end / FPS + 1} text="worth waking up for." size={40} italic />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------ Reel 2: 5G -> 3G -> no internet */
// One shot per network step, each foggier than the last, then the sunrise with no signal at all.
const NET: Shot[] = [
  { src: "clear", sec: 2.4 }, { src: "rider", sec: 2.3 }, { src: "trees", sec: 2.3 },
  { src: "fogblue", sec: 2.3 }, { src: "road", sec: 2.3 }, { src: "sunlong", sec: 13.0, from: 0.2 },
];
export const NANDI_NET_FRAMES = total(NET);

const Signal: React.FC<{ bars: number; label: string; from: number; to: number; strike?: boolean; weak?: boolean }> = ({ bars, label, from, to, strike, weak }) => {
  const f = useCurrentFrame();
  const a = from * FPS, b = to * FPS;
  if (f < a || f > b) return null;
  const op = interpolate(f, [a, a + 8, b - 8, b], [0, 1, 1, 0], clamp);
  const s = interpolate(f, [a, a + 10], [0.85, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const blink = strike || weak ? (Math.floor((f - a) / 9) % 2 === 0 ? 1 : 0.35) : 1;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ opacity: op, transform: `scale(${s})`, display: "flex", alignItems: "flex-end", gap: 18,
        filter: "drop-shadow(0 3px 14px rgba(0,0,0,0.5))" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 7, position: "relative", opacity: blink }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ width: 15, height: 18 + i * 13, borderRadius: 3,
              background: i < bars ? "#fff" : "rgba(255,255,255,0.3)" }} />
          ))}
          {strike && <div style={{ position: "absolute", left: -6, right: -6, top: 26, height: 5, background: "#fff",
            transform: "rotate(-38deg)", borderRadius: 3 }} />}
        </div>
        <div style={{ color: "#fff", fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: 1 }}>{label}</div>
      </div>
    </AbsoluteFill>
  );
};

export const NandiNet: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("reels/nandi/music-net.wav")} />
    <Shots shots={NET} />
    <Film />
    <Signal bars={4} label="5G" from={0.15} to={2.07} />
    <Signal bars={3} label="4G" from={2.07} to={4.03} />
    <Signal bars={2} label="3G" from={4.03} to={6.0} />
    <Signal bars={1} label="2G" from={6.0} to={7.97} />
    <Signal bars={1} label="E" from={7.97} to={9.93} weak />
    <Signal bars={0} label="" from={9.93} to={12.0} strike />
    <Line from={10.4} to={22.7} text="no internet." size={50} y={110} />
    <Line from={12.6} to={22.7} text="lost signal, found sunrise." size={36} y={180} italic />
  </AbsoluteFill>
);

/* ------------------------------------------------------------ Reel 3: "Morning 4:30am. Bruh, why?" -> "For this." */
// Dark, cold fog shots, then a hard cut to vivid sunrise shots every ~2 s (public/reels/nandi/why/*.mp4).
const WHY: { src: string; sec: number }[] = [
  { src: "d1", sec: 1.65 }, { src: "d2", sec: 1.5 }, { src: "d3", sec: 1.65 }, { src: "d4", sec: 1.6 },
  // "For this." shots get ~3 s each so the view can breathe
  { src: "r1", sec: 2.4 }, { src: "n2", sec: 3.4 }, { src: "n1", sec: 3.0 }, { src: "n3", sec: 3.3 },
  { src: "r3", sec: 1.6 }, { src: "n4", sec: 2.9 }, { src: "r7", sec: 3.3 },
];
// 6.4 s = the exact moment the reference reel cuts to the sunrise, so its audio (added via "Use audio") drops on "For this."
export const WHY_SWITCH = 6.4;
export const NANDI_WHY_FRAMES = WHY.reduce((n, s) => n + Math.round(s.sec * FPS), 0);

const Cut: React.FC<{ src: string; len: number; reward: boolean }> = ({ src, len, reward }) => {
  const f = useCurrentFrame();
  const sc = interpolate(f, [0, len], reward ? [1.04, 1.0] : [1.0, 1.05]);
  return (
    <AbsoluteFill>
      <OffthreadVideo src={staticFile(`reels/nandi/why/${src}.mp4`)} muted
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${sc})` }} />
    </AbsoluteFill>
  );
};

const Caption: React.FC<{ lines: string[]; from: number; to: number; pop?: boolean }> = ({ lines, from, to, pop }) => {
  const f = useCurrentFrame();
  const a = Math.round(from * FPS), b = Math.round(to * FPS);
  if (f < a || f >= b) return null;
  const op = interpolate(f, [a, a + (pop ? 2 : 8), b - 10, b], [0, 1, 1, 0], clamp);
  const s = pop ? interpolate(f, [a, a + 6], [1.12, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ opacity: op, transform: `scale(${s})`, textAlign: "center", color: "#fff", fontFamily: SANS,
        fontWeight: 600, fontSize: 48, lineHeight: 1.3, textShadow: "0 1px 3px rgba(0,0,0,0.55), 0 2px 22px rgba(0,0,0,0.7)" }}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </AbsoluteFill>
  );
};

/** Creator handle at the bottom centre: script font with a slowly moving holographic shimmer. */
export const Handle: React.FC<{ handle?: string }> = ({ handle = "nikhil._.ladda" }) => {
  const f = useCurrentFrame();
  const shift = (f * 2.2) % 400;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 250, pointerEvents: "none" }}>
      <div style={{ position: "relative", fontFamily: SCRIPT, fontSize: 64, lineHeight: 1.2, padding: "0 20px" }}>
        <div style={{ position: "absolute", inset: 0, padding: "0 20px", color: "transparent",
          textShadow: "0 0 18px rgba(180,220,255,0.55), 0 2px 10px rgba(0,0,0,0.55)" }}>{handle}</div>
        <div style={{ position: "relative", color: "transparent", WebkitBackgroundClip: "text", backgroundClip: "text",
          backgroundImage: "linear-gradient(100deg, #ffd6f5 0%, #a7f3ff 18%, #fdfbff 30%, #c8b6ff 45%, #9ff5d2 60%, #fff3b0 75%, #ffd6f5 100%)",
          backgroundSize: "400px 100%", backgroundPosition: `${shift}px 0`, opacity: 0.92 }}>{handle}</div>
      </div>
    </AbsoluteFill>
  );
};

export const NandiWhy: React.FC = () => {
  const f = useCurrentFrame();
  const end = NANDI_WHY_FRAMES;
  let at = 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("reels/nandi/music-why.wav")} />
      {WHY.map((s, i) => {
        const len = Math.round(s.sec * FPS);
        const start = at;
        at += len;
        return (
          <Sequence key={i} from={start} durationInFrames={len}>
            <Cut src={s.src} len={len} reward={s.src.startsWith("r")} />
          </Sequence>
        );
      })}
      <Film />
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(f, [WHY_SWITCH * FPS - 6, WHY_SWITCH * FPS - 1, WHY_SWITCH * FPS], [0, 0.8, 0], clamp) }} />
      <Caption lines={["Morning 4:30am.", "Bruh, why?"]} from={0.15} to={WHY_SWITCH} />
      <Caption lines={["For this."]} from={WHY_SWITCH} to={end / FPS} pop />
      <Handle />
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(f, [end - 18, end], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};
