// Reel "od-death-best" (@odds._.decoded): best IPL death bowler, remake of the user's reference (2 Jan 2027, "make same as it is").
// Same script, flow and pacing as the reference; our voice, Odds Decoded branding.
// Numbers: Cricsheet IPL ball-by-ball 2008-2026, overs 16-20, min 300 legal balls (68 bowlers):
// Narine 7.25 (1,105 balls, 84 wkts), Malinga 7.86, Bumrah 8.19, Ashwin 8.24. Per-over economy for the chart from the same data.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadSora } from "@remotion/google-fonts/Sora";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Roll, Sfx } from "../../motion";
import { MONO } from "../../fonts";
import words from "../../../public/reels/od-death-best/captions.words.json";

// Beat times in seconds, from the recorded voice (captions.words.json word starts).
const W = (n: number) => (words as { start: number }[])[n].start;
const END = (words as { end: number }[])[words.length - 1].end;
export const T = {
  notB: 0.0, notM: W(3), grid: W(6), death: W(10), chart: W(12), who: W(18), min: W(27),
  r3: W(32), r3v: W(34), r2: W(38), r2v: W(40), first: W(41), r1: W(49), spin: W(51), r1v: W(53), balls: W(57), wk: W(62),
  fourth: W(64), another: W(69), r4: W(71), end: W(73), endSub: W(80), agree: W(88), fight: W(89), logo: END + 0.4, total: END + 3.2,
};
export const AUDIO: string | undefined = "reels/od-death-best/vo.wav";
export const durationInFrames = Math.round(T.total * 30);
const s = (x: number) => Math.round(x * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const SANS = loadSora("normal", { weights: ["600", "700", "800"], subsets: ["latin"] }).fontFamily;
const BG = "#0A0C14";
const ROW = "#151926";
const INK = "#F4F5F8";
const DIM = "#5E6478";
const PINK = "#FF4D8D";
const LIME = "#C8F53C";

const ease = Easing.out(Easing.cubic);
const inAt = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: ease });

/** Words that rise in one by one (blur to sharp). */
const Rise: React.FC<{ at: number; children: React.ReactNode; d?: number }> = ({ at, children, d = 9 }) => {
  const f = useCurrentFrame();
  const k = inAt(f, at, d);
  const kids = typeof children === "string" ? children.replace(/ /g, "\u00A0") : children;
  return <span style={{ display: "inline-block", opacity: k, transform: `translateY(${(1 - k) * 26}px)`, filter: `blur(${(1 - k) * 8}px)` }}>{kids}</span>;
};

const Kicker: React.FC<{ text: string; at: number }> = ({ text, at }) => (
  <div style={{ position: "absolute", left: 70, top: 300, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: LIME, letterSpacing: 1 }}>
    <Rise at={at}>{text}</Rise>
  </div>
);
const Head: React.FC<{ children: React.ReactNode; top?: number; size?: number }> = ({ children, top = 350, size = 92 }) => (
  <div data-el="title" data-kind="content" style={{ position: "absolute", left: 70, right: 170, top, fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.05, letterSpacing: -2, color: INK }}>{children}</div>
);

/** Strike line drawn through a word. */
const Strike: React.FC<{ at: number; children: React.ReactNode; color?: string }> = ({ at, children, color = PINK }) => {
  const f = useCurrentFrame();
  const k = inAt(f, at, 8);
  return (
    <span style={{ position: "relative", color }}>
      {children}
      <span style={{ position: "absolute", left: 0, top: "54%", height: 8, width: `${k * 100}%`, background: color, borderRadius: 4 }} />
    </span>
  );
};

// ---- 1. Hook: it's not Bumrah, it's not Malinga
const Hook: React.FC = () => (
  <>
    <Kicker text="ipl // the best death bowler ever" at={-10} />
    <Head>
      <div><Rise at={-10}>it's not </Rise><Rise at={-8}><Strike at={s(T.notM)}>bumrah.</Strike></Rise></div>
      <div><Rise at={s(T.notM)}>it's not </Rise><Rise at={s(T.notM) + 3}><Strike at={s(T.grid) - 10}>malinga.</Strike></Rise></div>
    </Head>
  </>
);

// ---- 2. Overs grid, 16-20 light up, "the death."
const Grid: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Kicker text="overs sixteen to twenty" at={s(T.grid)} />
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, top: 380, width: 820, display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 12 }}>
        {Array.from({ length: 20 }, (_, i) => {
          const k = inAt(f, s(T.grid) + i * 1.2, 8);
          const hot = i >= 15 && f >= s(T.grid) + 18 + (i - 15) * 4;
          return (
            <div key={i} style={{ height: 74, borderRadius: 14, background: hot ? LIME : ROW, color: hot ? BG : DIM, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, opacity: k, transform: `scale(${0.7 + 0.3 * k}) ${hot ? "translateY(-4px)" : ""}`, boxShadow: hot ? `0 0 30px ${LIME}66` : undefined }}>{i + 1}</div>
          );
        })}
      </div>
      <Head top={620} size={130}><span style={{ color: PINK }}><Rise at={s(T.death)} d={7}>the death.</Rise></span></Head>
    </>
  );
};

// ---- 3. Where bowlers go to get hit: runs per over, IPL 2008-2026
const ECON = [6.17, 7.44, 8.25, 8.53, 8.56, 8.56, 6.9, 7.4, 7.68, 7.57, 7.88, 8.06, 8.06, 8.33, 8.62, 8.95, 9.34, 9.97, 10.36, 11.15];
const Chart: React.FC = () => {
  const f = useCurrentFrame();
  const a = s(T.chart);
  const hot = f >= a + 30;
  return (
    <>
      <Kicker text="runs per over, ipl 2008–2026" at={a} />
      <Head><Rise at={a}>where bowlers </Rise><Rise at={a + 4}>go to get hit.</Rise></Head>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, top: 640, width: 840, height: 620, display: "flex", alignItems: "flex-end", gap: 8 }}>
        {ECON.map((e, i) => {
          const k = inAt(f, a + 6 + i * 1.3, 14);
          const h = ((e - 4) / (11.6 - 4)) * 560 * k;
          const pink = hot && i >= 15;
          return (
            <div key={i} style={{ flex: 1, height: h, borderRadius: "8px 8px 2px 2px", background: pink ? PINK : "#2A3145", position: "relative" }}>
              {i === 19 && hot ? <div style={{ position: "absolute", top: -56, right: 0, textAlign: "right", fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK }}><Roll text="11.15" at={a + 30} /></div> : null}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 70, width: 840, top: 1280, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 24, color: DIM }}>
        <span>over 1</span><span>over 20</span>
      </div>
    </>
  );
};

// ---- 4. Ranking
type R = { n: number; name: string; v: string; at: number; vAt: number; tag?: string; tagAt?: number };
const RANK: R[] = [
  { n: 1, name: "sunil narine", v: "7.25", at: s(T.r1), vAt: s(T.r1v), tag: "spinner", tagAt: s(T.spin) },
  { n: 2, name: "lasith malinga", v: "7.86", at: s(T.r2), vAt: s(T.r2v) },
  { n: 3, name: "jasprit bumrah", v: "8.19", at: s(T.r3), vAt: s(T.r3v) },
  { n: 4, name: "ravichandran ashwin", v: "8.24", at: s(T.r4), vAt: s(T.r4) + 12, tag: "spinner", tagAt: s(T.another) },
];
const Row: React.FC<{ r: R; y: number; slotAt: number }> = ({ r, y, slotAt }) => {
  const f = useCurrentFrame();
  const slot = inAt(f, slotAt, 10);
  const named = f >= r.at;
  const nk = inAt(f, r.at, 9);
  const top = r.n === 1 && named;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, width: 840, top: y, height: 118, borderRadius: 20, background: top ? "#1C2410" : ROW, border: top ? `3px solid ${LIME}55` : "3px solid transparent", opacity: slot, transform: `translateY(${(1 - slot) * 30}px)`, display: "flex", alignItems: "center", padding: "0 34px", boxSizing: "border-box", fontFamily: SANS }}>
      <div style={{ width: 90, fontWeight: 800, fontSize: 40, color: top ? LIME : DIM }}>#{r.n}</div>
      <div style={{ flex: 1, position: "relative" }}>
        {named ? (
          <div style={{ fontWeight: 700, fontSize: 44, lineHeight: 1.1, color: INK, opacity: nk, filter: `blur(${(1 - nk) * 8}px)` }}>{r.name}</div>
        ) : (
          <div style={{ fontWeight: 700, fontSize: 44, lineHeight: 1.1, color: DIM }}>?</div>
        )}
        {r.tag && r.tagAt !== undefined && f >= r.tagAt ? (
          <div style={{ position: "absolute", left: 0, top: 58, background: PINK, color: BG, fontFamily: MONO, fontWeight: 800, fontSize: 20, padding: "2px 12px", borderRadius: 999, transform: `scale(${inAt(f, r.tagAt, 8)})`, transformOrigin: "0 50%" }}>{r.tag}</div>
        ) : null}
      </div>
      <div style={{ fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: top ? LIME : INK, minWidth: 130, textAlign: "right" }}>{f >= r.vAt ? <Roll text={r.v} at={r.vAt} /> : null}</div>
    </div>
  );
};

const Ranking: React.FC = () => {
  const f = useCurrentFrame();
  const heads: [number, React.ReactNode, string?][] = [
    [s(T.who), <>so who's the best<br />at it?</>],
    [s(T.min), <>lowest economy,<br />overs 16–20</>],
    [s(T.first), <>and first?</>],
    [s(T.spin), <span style={{ color: PINK }}>a spinner.</span>],
    [s(T.another), <span style={{ color: PINK }}>another<br />spinner.</span>],
  ];
  let cur = 0;
  heads.forEach((h, i) => { if (f >= h[0]) cur = i; });
  const [hAt, head] = heads[cur];
  const y = [760, 900, 1040, 1180];
  return (
    <>
      {f >= s(T.min) ? <Kicker text="min 300 balls // 68 bowlers" at={s(T.min)} /> : null}
      <Head>
        <div key={cur} style={{ opacity: inAt(f, hAt, 8), transform: `translateY(${(1 - inAt(f, hAt, 8)) * 24}px)`, filter: `blur(${(1 - inAt(f, hAt, 8)) * 8}px)` }}>{head}</div>
      </Head>
      {f >= s(T.first) && f < s(T.spin) ? (
        <div style={{ position: "absolute", left: 70, top: 470, fontFamily: SANS, fontWeight: 600, fontSize: 40, color: "#A9AFC0", opacity: inAt(f, s(T.first) + 20, 8) }}>not a fast bowler at all.</div>
      ) : null}
      {f >= s(T.balls) ? (
        <div style={{ position: "absolute", left: 70, top: 580, display: "flex", gap: 14 }}>
          <div style={{ background: LIME, color: BG, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "8px 20px", borderRadius: 999, transform: `scale(${inAt(f, s(T.balls), 8)})` }}><Roll text="1,105" at={s(T.balls)} /> balls</div>
          {f >= s(T.wk) ? <div style={{ background: LIME, color: BG, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "8px 20px", borderRadius: 999, transform: `scale(${inAt(f, s(T.wk), 8)})` }}><Roll text="84" at={s(T.wk)} /> wickets</div> : null}
        </div>
      ) : null}
      <Row r={RANK[2]} y={y[2]} slotAt={s(T.min) + 12} />
      <Row r={RANK[1]} y={y[1]} slotAt={s(T.r3v) + 20} />
      <Row r={RANK[0]} y={y[0]} slotAt={s(T.first)} />
      {f >= s(T.fourth) ? <Row r={RANK[3]} y={y[3]} slotAt={s(T.fourth)} /> : null}
      <div style={{ position: "absolute", left: 70, width: 840, top: 1330, textAlign: "right", fontFamily: MONO, fontSize: 24, color: DIM, opacity: inAt(f, s(T.min) + 12, 10) }}>runs per over · lower is better</div>
    </>
  );
};

// ---- 5. Verdict + CTA
const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Head top={560} size={104}>
        <Rise at={s(T.end)}>spin at the </Rise><Rise at={s(T.end) + 4}>death isn't </Rise><br />
        <span style={{ color: LIME }}><Rise at={s(T.end) + 9}>a gamble.</Rise></span>
      </Head>
      <div data-el="sub" style={{ position: "absolute", left: 70, top: 930, fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: 1.25, color: INK, opacity: inAt(f, s(T.endSub), 10) }}>it might be the smartest<br />move in t20.</div>
      {f >= s(T.agree) ? (
        <div style={{ position: "absolute", left: 70, top: 1110, background: PINK, color: BG, fontFamily: MONO, fontWeight: 800, fontSize: 34, padding: "12px 28px", borderRadius: 999, transform: `scale(${inAt(f, s(T.agree), 8)})`, transformOrigin: "0 50%" }}>agree? fight us in the comments ↓</div>
      ) : null}
    </>
  );
};

const Logo: React.FC = () => {
  const f = useCurrentFrame();
  const a = s(T.logo);
  const k = inAt(f, a, 14);
  return (
    <AbsoluteFill style={{ background: BG, opacity: k, alignItems: "center", justifyContent: "center" }}>
      <Img data-el="card" data-kind="content" src={staticFile("brand/od-round.png")} style={{ width: 380, height: 380, borderRadius: "50%", transform: `scale(${0.8 + 0.2 * k})` }} />
      <div style={{ marginTop: 40, fontFamily: SANS, fontWeight: 800, fontSize: 84, color: INK, letterSpacing: -2 }}>odds decoded</div>
      <div style={{ marginTop: 10, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: LIME }}>// the numbers behind the game</div>
      <div style={{ marginTop: 36, background: PINK, color: BG, fontFamily: MONO, fontWeight: 800, fontSize: 32, padding: "12px 28px", borderRadius: 999, opacity: inAt(f, a + 12, 10) }}>follow @odds._.decoded</div>
    </AbsoluteFill>
  );
};

const Frame: React.FC = () => (
  <>
    <Img src={staticFile("brand/od-round.png")} style={{ position: "absolute", right: 70, top: 290, width: 96, height: 96, borderRadius: "50%" }} />
    <div style={{ position: "absolute", left: 70, right: 130, top: 1470, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: DIM }}>
      <span>@odds._.decoded</span><span>data: cricsheet</span>
    </div>
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: BG }} />
    <MusicBed src="music/sport-verdict.wav" volume={0.13} total={durationInFrames} />
    <Frame />
    <SceneBlock name="hook" from={0} to={s(T.grid)}><Hook /><Sfx at={0} name="impact" /><Sfx at={s(T.notM)} name="whoosh" /></SceneBlock>
    <SceneBlock name="grid" from={s(T.grid)} to={s(T.chart)}><Grid /><Sfx at={s(T.grid) + 18} name="tick" /><Sfx at={s(T.death)} name="boom" /></SceneBlock>
    <SceneBlock name="chart" from={s(T.chart)} to={s(T.who)}><Chart /><Sfx at={s(T.chart) + 30} name="impact" /></SceneBlock>
    <SceneBlock name="rank" from={s(T.who)} to={s(T.end)}>
      <Ranking />
      {[T.r3, T.r2, T.r1, T.r4].map((x, i) => <Sfx key={i} at={s(x)} name="pop" />)}
      <Sfx at={s(T.spin)} name="boom" /><Sfx at={s(T.another)} name="impact" />
    </SceneBlock>
    <SceneBlock name="verdict" from={s(T.end)} to={s(T.logo) + 7}><Verdict /><Sfx at={s(T.end)} name="whoosh" /><Sfx at={s(T.agree)} name="ding" /></SceneBlock>
    <SceneBlock name="logo" from={s(T.logo)} to={durationInFrames}><Logo /></SceneBlock>
  </ReelFrame>
);
