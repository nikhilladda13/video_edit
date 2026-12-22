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
  ["h_r", 0, 1.9], ["h_v", 1.9, 3.27], ["h_both", 3.27, 7.19],
  ["r1", 7.19, 14.22], ["r2", 14.22, 20.37], ["r3", 20.37, 24.14], ["r4a", 24.14, 27.94], ["r4b", 27.94, 30.92],
  ["r5r", 30.92, 35.05], ["r5v", 35.05, 36.1],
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
    <Sequence from={F(36.1)} durationInFrames={END - F(36.1)}>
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
      {[...CLIPS.slice(1).map((c) => c[1]), 36.1].map((t) => {
        const a = F(t); if (f < a - 1 || f > a + 7) return null;
        const x = interpolate(f, [a - 1, a + 7], [-400, 1300]);
        return <div key={t} style={{ position: "absolute", top: -200, left: x, width: 90, height: 2400, background: GOLD, opacity: 0.55, transform: "rotate(18deg)" }} />;
      })}
    </>
  );
};

// ---------- score + rounds ----------
const SCORE: [number, number, number][] = [[0, 0, 0], [12.72, 1, 0], [18.48, 1, 1], [23.6, 2, 1], [29.39, 3, 1], [35.3, 3, 2]];
const Scoreboard: React.FC = () => {
  const f = useCurrentFrame();
  if (f < F(7.19) || f >= F(36.1)) return null;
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
const Round: React.FC<{ n: number; title: string; from: number; to: number; first: [string, string, number, number]; second: [string, string, number, number]; winAt: number; winFirst: boolean; note?: string; noteAt?: number }> = ({ n, title, from, to, first, second, winAt, winFirst, note, noteAt }) => (
  <SceneBlock name={`r${n}`} from={F(from)} to={F(to)}>
    <RoundTag n={n} title={title} at={F(from)} />
    <Row name={first[0]} c={first[1]} v={first[2]} at={F(first[3])} win={winFirst ? F(winAt) : undefined} top={880} />
    <Row name={second[0]} c={second[1]} v={second[2]} at={F(second[3])} win={!winFirst ? F(winAt) : undefined} top={1070} />
    {note && <Note text={note} at={F(noteAt!)} />}
  </SceneBlock>
);
const Note: React.FC<{ text: string; at: number }> = ({ text, at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <div data-el="card" data-kind="content" style={{ position: "absolute", top: 560, left: 90, transform: `scale(${pop(f, at)}) rotate(-3deg)`, background: WHITE, color: INK, fontFamily: HEAD, fontSize: 54, padding: "6px 22px", border: `4px solid ${INK}` }}>{text}</div>;
};

const Visuals: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <SceneBlock name="hook" from={0} to={F(7.19)}>
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 300, left: 90, width: 740 }}>
          {f < F(1.9) && <div style={{ fontFamily: HEAD, fontSize: 150, lineHeight: 0.95, color: WHITE, textShadow: "0 8px 30px #000" }}>ROHIT<br /><span style={{ color: RO }}>6 🏆</span></div>}
          {f >= F(1.9) && f < F(3.27) && <div style={{ fontFamily: HEAD, fontSize: 150, lineHeight: 0.95, color: WHITE, textShadow: "0 8px 30px #000" }}>VIRAT<br /><span style={{ color: VR }}>2 🏆</span></div>}
          {f >= F(3.27) && <div style={{ fontFamily: HEAD, fontSize: 132, lineHeight: 0.95, color: WHITE, textShadow: "0 8px 30px #000", transform: `scale(${pop(f, F(3.27))})` }}>ASLI <span style={{ color: GOLD }}>KING</span><br />KAUN?</div>}
        </div>
        {f >= F(5.44) && <div data-el="card" data-kind="content" style={{ position: "absolute", top: 640, left: 90, transform: `scale(${pop(f, F(5.44))})`, background: GOLD, color: INK, fontFamily: HEAD, fontSize: 60, padding: "4px 24px" }}>5 ROUND · SIRF DATA</div>}
      </SceneBlock>
      <Round n={1} title="RUNS" from={7.19} to={14.22} first={["VIRAT", VR, 9346, 9.08]} second={["ROHIT", RO, 7331, 11.0]} winAt={12.72} winFirst />
      <Round n={2} title="CHHAKKE" from={14.22} to={20.37} first={["ROHIT", RO, 324, 16.05]} second={["VIRAT", VR, 317, 17.41]} winAt={18.48} winFirst note="HITMAN 🔥" noteAt={18.48} />
      <Round n={3} title="CENTURY" from={20.37} to={24.14} first={["VIRAT", VR, 9, 22.6]} second={["ROHIT", RO, 2, 22.95]} winAt={23.6} winFirst />
      <Round n={4} title="DEATH OVERS SR" from={24.14} to={30.92} first={["VIRAT", VR, 188, 26.96]} second={["ROHIT", RO, 181, 28.46]} winAt={29.39} winFirst />
      <Round n={5} title="TROPHY 🏆" from={30.92} to={36.1} first={["ROHIT", RO, 6, 34.33]} second={["VIRAT", VR, 2, 35.05]} winAt={35.3} winFirst note="SABSE BADA ROUND" noteAt={31.91} />
      <SceneBlock name="end" from={F(36.1)} to={END}>
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 836, left: 90, width: 740, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: INK, border: `5px solid ${GOLD}`, padding: "8px 28px", fontFamily: HEAD, fontSize: 70, color: WHITE, transform: `scale(${pop(f, F(36.1))})` }}>
            {f < F(38.83) ? <>STATS <span style={{ color: VR }}>VIRAT</span> · 🏆 <span style={{ color: RO }}>ROHIT</span></> : <>ASLI <span style={{ color: GOLD }}>KING</span> KAUN?</>}
          </span>
        </div>
        {f >= F(40.26) && <div data-el="card" data-kind="content" style={{ position: "absolute", top: 300, left: 90, transform: `scale(${pop(f, F(40.26))})`, background: VR, color: WHITE, fontFamily: HEAD, fontSize: 70, padding: "6px 30px", borderRadius: 14 }}>💬 VIRAT</div>}
        {f >= F(41.6) && <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1130, left: 90, transform: `scale(${pop(f, F(41.6))})`, background: RO, color: WHITE, fontFamily: HEAD, fontSize: 70, padding: "6px 30px", borderRadius: 14 }}>💬 ROHIT</div>}
        {f >= F(42.4) && <div data-el="card" data-kind="content" style={{ position: "absolute", top: 1010, left: 90, width: 740, textAlign: "center" }}><span style={{ display: "inline-block", background: GOLD, color: INK, fontFamily: HEAD, fontSize: 50, padding: "4px 26px", transform: `scale(${pop(f, F(42.4))})` }}>FOLLOW @odds._.decoded</span></div>}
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
    <div style={{ position: "absolute", top: 1470, left: 60, width: 900, textAlign: "center", fontFamily: BODY, fontSize: 15, color: "rgba(255,255,255,0.55)", letterSpacing: 1 }}>DATA: CRICSHEET (IPL 2008-2026) · CLIPS: IPL, MUMBAI INDIANS, RCB</div>
    <div style={{ position: "absolute", top: 1494, left: 60, width: 900, textAlign: "center", fontFamily: BODY, fontSize: 15, color: "rgba(255,255,255,0.55)" }}>@odds._.decoded</div>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/sport-verdict.wav" volume={0.12} total={END} />
    {CLIPS.slice(1).map((c) => <Sfx key={c[1]} at={F(c[1])} name="whoosh" volume={0.4} />)}
    <Sfx at={F(36.1)} name="whoosh" volume={0.4} />
    <Sfx at={0} name="impact" volume={0.5} />
    {[9.08, 11.0, 16.05, 17.41, 22.6, 22.95, 26.96, 28.46, 34.33, 35.05].map((t) => <Sfx key={t} at={F(t)} name="tick" volume={0.3} />)}
    {[12.72, 18.48, 23.6, 29.39, 35.3].map((t) => <Sfx key={t} at={F(t)} name="impact" volume={0.5} />)}
    <Sfx at={F(31.91)} name="riser" volume={0.35} />
    <Sfx at={F(40.26)} name="pop" volume={0.4} />
    <Sfx at={F(41.6)} name="pop" volume={0.4} />
    <Sfx at={F(42.4)} name="ding" volume={0.4} />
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
