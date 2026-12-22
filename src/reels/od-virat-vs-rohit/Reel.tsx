// Reel "od-virat-vs-rohit" (@odds._.decoded): Virat vs Rohit, 5 rounds of IPL data, over real match/training clips.
// Stats: Cricsheet IPL ball-by-ball 2008 to 31 May 2026. Trophies: IPL winners list.
// Clips: IPL/Star Sports, Mumbai Indians, RCB posts on X/Instagram (credited on screen).
import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import words from "../../../public/reels/od-virat-vs-rohit/captions.words.json";

const HEAD = loadAnton().fontFamily;
const BODY = loadArchivo().fontFamily;
export const AUDIO = "reels/od-virat-vs-rohit/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const LAST = W[W.length - 1].end;
export const durationInFrames = Math.round((LAST + 1.6) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const VR = "#E3262E", RO = "#1F6BFF", GOLD = "#FFC83D", INK = "#0B0B0F", WHITE = "#FFFFFF";
const pop = (f: number, at: number) => interpolate(f, [at, at + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });

// ---------- clips with punch-in zoom ----------
const CLIPS: [string, number, number][] = [
  ["h1", 0, 1.9], ["h2", 1.9, 3.27], ["h3", 3.27, 5.27], ["h4", 5.27, 7.02],
  ["a1", 7.02, 11.0], ["a2", 11.0, 13.3], ["a3", 13.3, 14.67],
  ["b1", 14.67, 18.4], ["b2", 18.4, 19.95], ["b3", 19.95, 21.72],
  ["c1", 21.72, 24.9], ["c2", 24.9, 27.1],
  ["d1", 27.1, 30.9], ["d2", 30.9, 32.9], ["d3", 32.9, 34.42],
  ["e1", 34.42, 39.45], ["e2", 39.45, 40.5],
];
const Clip: React.FC<{ src: string; len: number; y?: string }> = ({ src, len, y = "50%" }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 6], [1.22, 1.06], { ...clamp, easing: Easing.out(Easing.cubic) }) + interpolate(f, [6, len], [0, 0.06], clamp);
  return <OffthreadVideo src={staticFile(`reels/od-virat-vs-rohit/clips/${src}.mp4`)} muted style={{ position: "absolute", inset: 0, width: 1080, height: 1920, objectFit: "cover", objectPosition: `50% ${y}`, transform: `scale(${s})` }} />;
};
const Clips: React.FC = () => (
  <>
    {CLIPS.map(([s, a, b]) => (
      <Sequence key={s} from={F(a)} durationInFrames={F(b) - F(a)}><Clip src={s} len={F(b) - F(a)} /></Sequence>
    ))}
    {/* end: split screen */}
    <Sequence from={F(40.5)} durationInFrames={END - F(40.5)}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 960, overflow: "hidden" }}><OffthreadVideo src={staticFile("reels/od-virat-vs-rohit/clips/endv.mp4")} muted style={{ width: 1080, height: 1920, marginTop: -420, objectFit: "cover" }} /></div>
      <div style={{ position: "absolute", left: 0, top: 960, width: 1080, height: 960, overflow: "hidden" }}><OffthreadVideo src={staticFile("reels/od-virat-vs-rohit/clips/endr.mp4")} muted style={{ width: 1080, height: 1920, marginTop: -300, objectFit: "cover" }} /></div>
      <div style={{ position: "absolute", left: 0, top: 952, width: 1080, height: 16, background: GOLD }} />
    </Sequence>
    {/* readability: dark top + bottom, vignette */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.55) 72%, rgba(0,0,0,0.85) 100%)" }} />
    <AbsoluteFill style={{ boxShadow: "inset 0 0 220px rgba(0,0,0,0.7)" }} />
  </>
);
/** Flash-free cut accent: a thin gold sweep across the frame on every cut. */
const Sweeps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {[...CLIPS.slice(1).map((c) => c[1]), 40.5].map((t) => {
        const a = F(t); if (f < a - 1 || f > a + 7) return null;
        const x = interpolate(f, [a - 1, a + 7], [-400, 1300]);
        return <div key={t} style={{ position: "absolute", top: -200, left: x, width: 90, height: 2400, background: GOLD, opacity: 0.55, transform: "rotate(18deg)" }} />;
      })}
    </>
  );
};

// ---------- score + rounds ----------
const SCORE: [number, number, number][] = [[0, 0, 0], [13.32, 1, 0], [19.98, 1, 1], [26.0, 2, 1], [32.89, 3, 1], [40.0, 3, 2]];
const Scoreboard: React.FC = () => {
  const f = useCurrentFrame();
  if (f < F(7.02) || f >= F(40.5)) return null;
  const cur = [...SCORE].reverse().find((s) => f >= F(s[0]))!;
  const k = F(cur[0]);
  const bump = cur[0] > 0 ? interpolate(f, [k, k + 4, k + 10], [1, 1.25, 1], clamp) : 1;
  const sh = cur[0] > 0 && f < k + 8 ? Math.sin(f * 3) * 8 : 0;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top: 250, left: 140, width: 660, height: 96, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", borderRadius: 48, background: "rgba(11,11,15,0.82)", border: `3px solid ${GOLD}`, transform: `translateX(${sh}px)` }}>
      <span style={{ fontFamily: HEAD, fontSize: 52, color: VR }}>VIRAT</span>
      <span style={{ fontFamily: HEAD, fontSize: 70, color: WHITE, transform: `scale(${bump})` }}>{cur[1]} - {cur[2]}</span>
      <span style={{ fontFamily: HEAD, fontSize: 52, color: RO }}>ROHIT</span>
    </div>
  );
};
const RoundTag: React.FC<{ n: number; title: string; at: number }> = ({ n, title, at }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [at, at + 8], [-700, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 380, left: 90, transform: `translateX(${x}px)` }}>
      <div style={{ display: "inline-block", background: GOLD, color: INK, fontFamily: HEAD, fontSize: 40, padding: "2px 18px", transform: "skewX(-10deg)" }}>ROUND {n}</div>
      <div style={{ fontFamily: HEAD, fontSize: 112, color: WHITE, lineHeight: 1, marginTop: 6, textShadow: "0 6px 20px rgba(0,0,0,0.8)" }}>{title}</div>
    </div>
  );
};
const Count: React.FC<{ to: number; at: number; dur?: number }> = ({ to, at, dur = 14 }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <>{v.toLocaleString("en-IN")}</>;
};
/** Stat row: name + counted number; the winner row lights up with a crown. */
const Row: React.FC<{ name: string; c: string; v: number; at: number; win?: number; top: number; unit?: string }> = ({ name, c, v, at, win, top, unit }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const w = win !== undefined && f >= win;
  const lose = win === undefined && f >= at + 30;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 740, top, height: 170, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px", background: w ? c : "rgba(11,11,15,0.78)", border: `4px solid ${w ? GOLD : c}`, transform: `scale(${pop(f, at) * (w ? interpolate(f, [win!, win! + 5, win! + 10], [1, 1.07, 1.03], clamp) : 1)})`, opacity: lose ? 0.7 : 1, boxShadow: w ? `0 0 60px ${c}` : "none" }}>
      <span style={{ fontFamily: HEAD, fontSize: 66, color: WHITE }}>{w ? "👑 " : ""}{name}</span>
      <span style={{ fontFamily: HEAD, fontSize: 104, color: w ? WHITE : c === VR ? "#FF6B70" : "#7FA8FF" }}><Count to={v} at={at} />{unit ?? ""}</span>
    </div>
  );
};
const Round: React.FC<{ n: number; title: string; from: number; to: number; intro: number; first: [string, string, number, number]; second: [string, string, number, number]; winAt: number; winFirst: boolean; note?: string; noteAt?: number }> = ({ n, title, from, to, intro, first, second, winAt, winFirst, note, noteAt }) => (
  <SceneBlock name={`r${n}`} from={F(from)} to={F(to)}>
    <Intro n={n} title={title} from={F(from)} to={F(intro)} />
    <RoundTag n={n} title={title} at={F(intro)} />
    <Row name={first[0]} c={first[1]} v={first[2]} at={F(first[3])} win={winFirst ? F(winAt) : undefined} top={880} />
    <Row name={second[0]} c={second[1]} v={second[2]} at={F(second[3])} win={!winFirst ? F(winAt) : undefined} top={1070} />
    {note && <Note text={note} at={F(noteAt!)} />}
  </SceneBlock>
);
/** Round card that fills the pause before each round. */
const Intro: React.FC<{ n: number; title: string; from: number; to: number }> = ({ n, title, from, to }) => {
  const f = useCurrentFrame();
  if (f >= to + 2) return null;
  const k = pop(f, from), out = interpolate(f, [to - 3, to + 2], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.55 * out})`, alignItems: "center", justifyContent: "center", opacity: out }}>
      <div data-el="headline" data-kind="content" style={{ textAlign: "center", transform: `scale(${k})`, marginTop: -160 }}>
        <div style={{ fontFamily: HEAD, fontSize: 64, color: INK, background: GOLD, display: "inline-block", padding: "0 26px" }}>ROUND {n}</div>
        <div style={{ fontFamily: HEAD, fontSize: 130, color: WHITE, lineHeight: 1.05, textShadow: "0 8px 30px #000", maxWidth: 740 }}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};
const Note: React.FC<{ text: string; at: number }> = ({ text, at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <div data-el="card" data-kind="content" style={{ position: "absolute", top: 560, left: 90, transform: `scale(${pop(f, at)}) rotate(-3deg)`, background: WHITE, color: INK, fontFamily: HEAD, fontSize: 54, padding: "6px 22px", border: `4px solid ${INK}` }}>{text}</div>;
};

const Visuals: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <SceneBlock name="hook" from={0} to={F(7.02)}>
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 300, left: 90, width: 740 }}>
          {f < F(1.9) && <div style={{ fontFamily: HEAD, fontSize: 150, lineHeight: 0.95, color: WHITE, textShadow: "0 8px 30px #000" }}>ROHIT<br /><span style={{ color: RO }}>6 🏆</span></div>}
          {f >= F(1.9) && f < F(3.27) && <div style={{ fontFamily: HEAD, fontSize: 150, lineHeight: 0.95, color: WHITE, textShadow: "0 8px 30px #000" }}>VIRAT<br /><span style={{ color: VR }}>2 🏆</span></div>}
          {f >= F(3.27) && <div style={{ fontFamily: HEAD, fontSize: 132, lineHeight: 0.95, color: WHITE, textShadow: "0 8px 30px #000", transform: `scale(${pop(f, F(3.27))})` }}>ASLI <span style={{ color: GOLD }}>KING</span><br />KAUN?</div>}
        </div>
        {f >= F(5.44) && <div data-el="card" data-kind="content" style={{ position: "absolute", top: 640, left: 90, transform: `scale(${pop(f, F(5.44))})`, background: GOLD, color: INK, fontFamily: HEAD, fontSize: 60, padding: "4px 24px" }}>5 ROUND · SIRF DATA</div>}
      </SceneBlock>
      <Round n={1} title="RUNS" from={7.02} to={14.67} intro={7.79} first={["VIRAT", VR, 9346, 9.68]} second={["ROHIT", RO, 7331, 11.6]} winAt={13.32} winFirst />
      <Round n={2} title="CHHAKKE" from={14.67} to={21.72} intro={15.72} first={["ROHIT", RO, 324, 17.55]} second={["VIRAT", VR, 317, 18.91]} winAt={19.98} winFirst note="HITMAN 🔥" noteAt={19.98} />
      <Round n={3} title="CENTURY" from={21.72} to={27.1} intro={22.77} first={["VIRAT", VR, 9, 24.29]} second={["ROHIT", RO, 2, 25.33]} winAt={26.0} winFirst />
      <Round n={4} title="DEATH OVERS SR" from={27.1} to={34.42} intro={27.64} first={["VIRAT", VR, 188, 30.46]} second={["ROHIT", RO, 181, 31.96]} winAt={32.89} winFirst />
      <Round n={5} title="TROPHY 🏆" from={34.42} to={40.5} intro={35.32} first={["ROHIT", RO, 6, 38.73]} second={["VIRAT", VR, 2, 39.45]} winAt={40.0} winFirst note="SABSE BADA ROUND" noteAt={36.3} />
      <SceneBlock name="end" from={F(40.5)} to={END}>
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 836, left: 90, width: 740, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: INK, border: `5px solid ${GOLD}`, padding: "8px 28px", fontFamily: HEAD, fontSize: 70, color: WHITE, transform: `scale(${pop(f, F(40.5))})` }}>
            {f < F(44.03) ? <>STATS <span style={{ color: VR }}>VIRAT</span> · 🏆 <span style={{ color: RO }}>ROHIT</span></> : <>ASLI <span style={{ color: GOLD }}>KING</span> KAUN?</>}
          </span>
        </div>
        {f >= F(46.22) && <div data-el="card" data-kind="content" style={{ position: "absolute", top: 300, left: 90, transform: `scale(${pop(f, F(46.22))})`, background: VR, color: WHITE, fontFamily: HEAD, fontSize: 70, padding: "6px 30px", borderRadius: 14 }}>💬 VIRAT</div>}
        {f >= F(46.94) && <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1130, left: 90, transform: `scale(${pop(f, F(46.94))})`, background: RO, color: WHITE, fontFamily: HEAD, fontSize: 70, padding: "6px 30px", borderRadius: 14 }}>💬 ROHIT</div>}
        {f >= F(47.72) && <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1010, left: 90, width: 740, textAlign: "center" }}><span style={{ display: "inline-block", background: GOLD, color: INK, fontFamily: HEAD, fontSize: 50, padding: "4px 26px", transform: `scale(${pop(f, F(47.72))})` }}>FOLLOW @odds._.decoded</span></div>}
      </SceneBlock>
    </>
  );
};

const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  const groups: { a: number; b: number }[] = [];
  let i = 0;
  while (i < W.length) { let j = i; while (j < W.length - 1 && j - i < 3 && !/[.?!,]$/.test(W[j].word)) j++; groups.push({ a: i, b: j }); i = j + 1; }
  const g = groups.find((x, n) => sec >= W[x.a].start - 0.05 && (n === groups.length - 1 || sec < W[groups[n + 1].a].start - 0.05));
  if (!g || sec > LAST + 0.6) return null;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1370, left: 60, width: 900, display: "flex", justifyContent: "center", zIndex: 50 }}>
      <div style={{ padding: "8px 22px", background: "rgba(11,11,15,0.85)", borderRadius: 12, fontFamily: BODY, fontSize: 40, whiteSpace: "nowrap" }}>
        {W.slice(g.a, g.b + 1).map((w, n) => {
          const c = w.word.replace(/[.,!?]+$/, "").replace(/\.\.\.$/, "");
          const on = sec >= w.start - 0.03;
          const col = /virat/i.test(c) ? "#FF6B70" : /rohit|hitman/i.test(c) ? "#7FA8FF" : /^\d|king|trophy|round/i.test(c) ? GOLD : WHITE;
          return <span key={n} style={{ color: on ? col : "rgba(255,255,255,0.35)", marginRight: 12 }}>{c.toUpperCase()}</span>;
        })}
      </div>
    </div>
  );
};
const Credit: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 1470, left: 60, width: 900, textAlign: "center", fontFamily: BODY, fontSize: 15, color: "rgba(255,255,255,0.55)", letterSpacing: 1 }}>DATA: CRICSHEET (IPL 2008-2026) · CLIPS: IPL (X)</div>
    <div style={{ position: "absolute", top: 1494, left: 60, width: 900, textAlign: "center", fontFamily: BODY, fontSize: 15, color: "rgba(255,255,255,0.55)" }}>@odds._.decoded</div>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/sport-verdict.wav" volume={0.12} total={END} />
    {CLIPS.slice(1).map((c) => <Sfx key={c[1]} at={F(c[1])} name="whoosh" volume={0.4} />)}
    <Sfx at={F(40.5)} name="whoosh" volume={0.4} />
    <Sfx at={0} name="impact" volume={0.5} />
    {[9.68, 11.6, 17.55, 18.91, 24.29, 25.33, 30.46, 31.96, 38.73, 39.45].map((t) => <Sfx key={t} at={F(t)} name="tick" volume={0.3} />)}
    {[13.32, 19.98, 26.0, 32.89, 40.0, 7.02, 14.67, 21.72, 27.1, 34.42].map((t) => <Sfx key={t} at={F(t)} name="impact" volume={0.5} />)}
    <Sfx at={F(36.3)} name="riser" volume={0.35} />
    <Sfx at={F(46.22)} name="pop" volume={0.4} />
    <Sfx at={F(46.94)} name="pop" volume={0.4} />
    <Sfx at={F(47.72)} name="ding" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: INK }} />
    <Clips />
    <Sweeps />
    <Scoreboard />
    <Visuals />
    <Caption />
    <Credit />
    <Sounds />
  </ReelFrame>
);
