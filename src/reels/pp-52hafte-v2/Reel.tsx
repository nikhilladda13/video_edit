// Reel "pp-52hafte-v2" (Paisa Plot): 52 hafte ka challenge, trial-reel remake of our hit (2.44 lakh views).
// Same script and voice as pp-52hafte; character is now Rahul; ending asks to comment CHART (chart goes by DM).
// Template "Savings board": page frame + Rahul, with motion graphics that carry the story: a 52-bar staircase,
// January / December calendar cards, a December bill, and the 52-cell chart that gets crossed off live.
// Every number rolls (Roll / CountUp). Pure math: 100 x (1+..+52) = 1,37,800; Jan 4 weeks = 1,000; Dec last 4 = 20,200.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { CountUp, MusicBed, Roll, Sfx, Shake } from "../../motion";
import { ALERT, Chip, DISPLAY, INK, LIME, MONO, MUTED, PAPER, PlotFrame, Sticker, type Surface } from "../../paisaplot/Plot";
import { Person } from "../../paisaplot/People";
import words from "../../../public/reels/pp-52hafte/captions.words.json";

export const AUDIO = "reels/pp-52hafte/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.2) * 30);
export const durationInFrames = END;
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const ease = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const WHITE = "#FFFFFF";
const RAHUL = { shirt: "#2B5DAA", pants: "#22252B", hair: "short" as const };
const KEYS = /^(₹100|2027|₹1,37,800!?|december\.?|rukna|rahul|₹200|zyada|₹1,000|pizza|shaadiyaan|₹20,200!?|haar|ulta|january|chart|52|₹5,200|kaato|tight|bonus|darta|comment|chart!|dm|follow|paisa|plot)[.,!?:…]*$/i;

const S = {
  hook: [0, W(16)], plan: [W(16), W(32)], jan: [W(32), W(41)], dec: [W(41), W(53)], quit: [W(53), W(59)],
  ulta: [W(59), W(66)], chart: [W(66), W(88)], win: [W(88), W(95)], cta: [W(95), END],
} as const;
const CH = 9;
const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string }> = ({ s, surface, ch, label }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} />
);
const Emoji: React.FC<{ name: string; size: number; at: number; left: number; top: number }> = ({ name, size, at, left, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ position: "absolute", left, top, width: size, height: size, transform: `scale(${pop(f, at)})` }} />;
};
/** Scene title: fully on screen on the scene's first frame (no blink). */
const Title: React.FC<{ top: number; size?: number; color?: string; children: React.ReactNode }> = ({ top, size = 100, color = INK, children }) => (
  <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 60, width: 820, top, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 1.02, color }}>{children}</div>
);
/** Big rolling money card. */
const MoneyCard: React.FC<{ at: number; text: string; top: number; size?: number; sub?: string; bg?: string; c?: string; rot?: number }> = ({ at, text, top, size = 190, sub, bg = LIME, c = INK, rot = -2 }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  const k = at <= 0 ? 1 : pop(f, at);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 820, textAlign: "center", transform: `scale(${k}) rotate(${rot}deg)` }}>
      <span style={{ display: "inline-block", background: bg, color: c, fontFamily: DISPLAY, fontSize: size, lineHeight: 1.08, padding: "0 30px", border: `6px solid ${INK}`, borderRadius: 20, boxShadow: `12px 12px 0 ${INK}` }}>
        <Roll text={text} at={Math.max(at, 0)} dur={14} />
      </span>
      {sub && <div style={{ marginTop: 16, fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 3 }}><span style={{ background: WHITE, padding: "4px 14px", borderRadius: 8, border: `3px solid ${INK}` }}>{sub}</span></div>}
    </div>
  );
};

/* ---------- the 52-bar staircase ---------- */
const Stairs: React.FC<{ from: number; showTo: (f: number) => number; top: number; h: number; flipAt?: number; dark?: boolean }> = ({ from, showTo, top, h, flipAt, dark }) => {
  const f = useCurrentFrame();
  const n = showTo(f);
  const flip = flipAt !== undefined ? interpolate(f, [flipAt, flipAt + 18], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }) : 0;
  const bw = 820 / 52;
  return (
    <div data-el="stairs" data-kind="content" style={{ position: "absolute", left: 60, top, width: 820, height: h, transform: `scaleX(${1 - 2 * flip})`, opacity: ease(f, from - 1, 4) }}>
      {Array.from({ length: 52 }, (_, i) => {
        const k = interpolate(n, [i, i + 1], [0, 1], clamp);
        if (k <= 0) return null;
        const bh = ((i + 1) / 52) * h * k;
        const hot = i >= 48;
        return <div key={i} style={{ position: "absolute", left: i * bw + 1, bottom: 0, width: bw - 3, height: bh, background: hot ? ALERT : i < 4 ? LIME : dark ? "#3A3A3A" : INK, borderRadius: "4px 4px 0 0", border: i < 4 ? `2px solid ${INK}` : undefined }} />;
      })}
      <div style={{ position: "absolute", left: -10, right: -10, bottom: -6, height: 6, background: dark ? PAPER : INK }} />
    </div>
  );
};

/* ---------- calendar card ---------- */
const Cal: React.FC<{ at: number; top: number; title: string; head: string; rows: { l: string; r: string; at: number }[]; total: { at: number; value: number; color?: string } }> = ({ at, top, title, head, rows, total }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  return (
    <div data-el="calendar" data-kind="content" style={{ position: "absolute", left: 140, top, width: 660, background: WHITE, border: `6px solid ${INK}`, borderRadius: 22, boxShadow: `14px 14px 0 ${INK}`, overflow: "hidden", transform: `translateY(${(1 - ease(f, at, 10)) * 60}px)` }}>
      <div style={{ background: head, color: head === LIME ? INK : WHITE, fontFamily: DISPLAY, fontSize: 78, textAlign: "center", padding: "6px 0", borderBottom: `6px solid ${INK}` }}>{title}</div>
      <div style={{ padding: "12px 34px" }}>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", fontFamily: DISPLAY, fontSize: 56, lineHeight: 1.25, color: INK, opacity: f >= r.at ? 1 : 0.12 }}>
            <span>{r.l}</span>
            <span>{f >= r.at ? <Roll text={r.r} at={r.at} dur={10} /> : "₹ —"}</span>
          </div>
        ))}
        <div style={{ borderTop: `4px dashed ${INK}`, marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between", fontFamily: DISPLAY, fontSize: 80, color: total.color ?? INK }}>
          <span>TOTAL</span>
          <span>{f >= total.at ? <CountUp to={total.value} at={total.at} dur={16} format={inr} /> : "₹ ?"}</span>
        </div>
      </div>
    </div>
  );
};

/* ---------- the 52-cell chart ---------- */
const Board: React.FC<{ at: number; top: number; left?: number; cw?: number; chh?: number; fs?: number; crossed?: [number, number][]; allAt?: number; blur?: number; cascade?: number }> = ({ at, top, left = 70, cw = 200, chh = 64, fs = 40, crossed = [], allAt, blur = 0, cascade = 1 }) => {
  const CELL_W = cw, CELL_H = chh;
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  const cx = new Map(crossed);
  return (
    <div data-el="board" data-kind="content" style={{ position: "absolute", left, top, width: 4 * CELL_W + 32, filter: blur ? `blur(${blur}px)` : undefined, background: WHITE, border: `6px solid ${INK}`, borderRadius: 20, padding: 10, boxShadow: `12px 12px 0 ${INK}` }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(4, ${CELL_W - 6}px)`, gap: 6 }}>
        {Array.from({ length: 52 }, (_, i) => {
          const a = at + Math.floor(i * cascade);
          const x = cx.get(i) ?? (allAt !== undefined ? allAt + Math.floor(i / 3) : undefined);
          const done = x !== undefined && f >= x;
          const k = x !== undefined ? ease(f, x, 6) : 0;
          return (
            <div key={i} style={{ position: "relative", height: CELL_H, borderRadius: 10, border: `3px solid ${INK}`, background: done ? LIME : i >= 48 ? "#FFE3DD" : PAPER, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: fs, color: INK, opacity: f >= a ? 1 : 0, transform: `scale(${f >= a ? pop(f, a) : 0})` }}>
              {inr((i + 1) * 100)}
              {done && (
                <svg width={CELL_W - 12} height={CELL_H - 6} style={{ position: "absolute", inset: 0 }}>
                  <line x1={14} y1={CELL_H * 0.72} x2={14 + (CELL_W - 46) * k} y2={CELL_H * 0.72 - CELL_H * 0.45 * k} stroke={ALERT} strokeWidth={6} strokeLinecap="round" />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- scenes ---------- */
const CROSS: [number, number][] = [[6, W(81)], [17, W(81) + 4], [29, W(81) + 8], [40, W(81) + 12], [11, W(81) + 16], [0, W(84)], [51, W(87)]];

const Visuals: React.FC = () => (
  <>
    {/* 1 hook */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="paper" ch={1} label="52 HAFTE · 2027" />
      <MoneyCard at={-10} text="₹1,37,800" top={362} sub="2027 MEIN" />
      <HookStairs />
      <Person {...RAHUL} x={820} feet={1380} h={470} pose="point" mouth="grin" at={-12} flip />
      <Sticker at={W(0)} text="₹100 SE SHURU" top={700} left={90} tone="ink" size={44} />
      <DecStamp at={W(7)} />
      <Sticker at={W(13)} text="END TAK RUKNA 👇" top={1290} left={90} tone="lime" size={40} rotate={-3} />
    </SceneBlock>

    {/* 2 the plan: +₹100 every week */}
    <SceneBlock name="plan" from={S.plan[0]} to={S.plan[1]}>
      <Frame s="plan" surface="paper" ch={2} label="PLAN" />
      <Title top={362} size={96}>HAR HAFTE <span style={{ background: LIME, padding: "0 12px" }}>+₹100</span></Title>
      <WeekChip at={W(21)} n={1} amt="₹100" top={470} left={90} />
      <WeekChip at={W(24)} n={2} amt="₹200" top={470} left={490} />
      <Stairs from={S.plan[0]} top={640} h={640} showTo={(f) => (f < W(23) ? 0 : f < W(26) ? 1 : f < W(27) ? 2 : interpolate(f, [W(27), W(31)], [2, 52], clamp))} />
      <Person {...RAHUL} x={170} feet={1380} h={330} pose="hold" mouth="smile" at={S.plan[0] - 15} />
    </SceneBlock>

    {/* 3 January */}
    <SceneBlock name="jan" from={S.jan[0]} to={S.jan[1]}>
      <Frame s="jan" surface="paper" ch={3} label="JANUARY" />
      <Cal at={S.jan[0]} top={370} title="JANUARY" head={LIME}
        rows={[{ l: "HAFTA 1", r: "₹100", at: W(33) }, { l: "HAFTA 2", r: "₹200", at: W(33) + 3 }, { l: "HAFTA 3", r: "₹300", at: W(33) + 6 }, { l: "HAFTA 4", r: "₹400", at: W(33) + 9 }]}
        total={{ at: W(35), value: 1000 }} />
      <Emoji name="pizza" size={190} at={W(37)} left={120} top={1000} />
      <Sticker at={W(37)} text="PIZZA SE BHI KAM" top={1070} left={330} tone="ink" size={46} rotate={-3} />
      <Person {...RAHUL} x={830} feet={1380} h={360} pose="cheer" mouth="grin" at={S.jan[0] - 15} flip />
    </SceneBlock>

    {/* 4 December */}
    <SceneBlock name="dec" from={S.dec[0]} to={S.dec[1]}>
      <Frame s="dec" surface="ink" ch={4} label="DECEMBER" />
      <Title top={362} size={110} color={PAPER}>PHIR AAYA <span style={{ color: ALERT }}>DECEMBER</span></Title>
      <Emoji name="ring" size={120} at={W(44)} left={150} top={630} />
      <Emoji name="shopping-bags" size={120} at={W(45)} left={410} top={630} />
      <Emoji name="party" size={120} at={W(46)} left={670} top={630} />
      <Shake at={W(52)} strength={16}>
        <div style={{ position: "absolute", inset: 0 }}>
          <Cal at={W(47)} top={790} title="DECEMBER BILL" head={ALERT}
            rows={[{ l: "HAFTA 49", r: "₹4,900", at: W(48) }, { l: "HAFTA 50", r: "₹5,000", at: W(48) + 3 }, { l: "HAFTA 51", r: "₹5,100", at: W(49) }, { l: "HAFTA 52", r: "₹5,200", at: W(50) }]}
            total={{ at: W(52), value: 20200, color: ALERT }} />
        </div>
      </Shake>
    </SceneBlock>

    {/* 5 Rahul quits */}
    <SceneBlock name="quit" from={S.quit[0]} to={S.quit[1]}>
      <Frame s="quit" surface="paper" ch={5} label="HAAR" />
      <Title top={362} size={104}>RAHUL NE <span style={{ color: ALERT }}>HAAR MAAN LI</span></Title>
      <Stairs from={S.quit[0]} top={620} h={420} showTo={() => 52} />
      <QuitStamp at={W(56)} />
      <Person {...RAHUL} x={790} feet={1380} h={380} pose="cross" mouth="sad" worried at={S.quit[0] - 15} flip />
    </SceneBlock>

    {/* 6 ulta */}
    <SceneBlock name="ulta" from={S.ulta[0]} to={S.ulta[1]}>
      <Frame s="ulta" surface="paper" ch={6} label="ULTA" />
      <Title top={362} size={110}>ULTA CHALO?</Title>
      <Stairs from={S.ulta[0]} top={500} h={420} showTo={() => 52} flipAt={W(59) + 4} />
      <MoneyCard at={W(62)} text="₹20,200" top={980} size={150} sub="JANUARY MEIN" />
    </SceneBlock>

    {/* 7 the chart */}
    <SceneBlock name="chart" from={S.chart[0]} to={S.chart[1]}>
      <Frame s="chart" surface="paper" ch={7} label="ASLI JUGAAD" />
      <Title top={362} size={66}>52 KHAANE · <span style={{ background: LIME, padding: "0 10px" }}>₹100 → ₹5,200</span></Title>
      <Board at={S.chart[0] - 14} top={470} left={96} cw={182} chh={56} fs={36} crossed={CROSS} cascade={0.5} />
      <CellTag at={W(84)} text="TIGHT HAFTA → ₹100" top={1338} left={70} tone="ink" />
      <CellTag at={W(87)} text="BONUS → ₹5,200" top={1338} left={500} tone="alert" />
    </SceneBlock>

    {/* 8 win */}
    <SceneBlock name="win" from={S.win[0]} to={S.win[1]}>
      <Frame s="win" surface="paper" ch={8} label="DECEMBER? EASY" />
      <MoneyCard at={S.win[0] - 10} text="₹1,37,800" top={362} size={170} sub="52/52 KHAANE" />
      <Board at={S.win[0] - 10} top={660} left={66} cw={108} chh={42} fs={21} allAt={S.win[0] - 30} cascade={0} />
      <Person {...RAHUL} x={780} feet={1380} h={520} pose="cheer" mouth="grin" at={S.win[0] - 15} flip bubble={{ text: "December?\neasy!", at: W(91), side: "left", tone: "lime" }} />
    </SceneBlock>

    {/* 9 CTA: comment CHART */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="paper" ch={9} label="CHART CHAHIYE?" />
      <Title top={362} size={104}>YE CHART CHAHIYE?</Title>
      <Board at={S.cta[0] - 10} top={490} left={150} cw={170} chh={42} fs={28} blur={7} cascade={0} />
      <Emoji name="locked" size={200} at={S.cta[0] - 8} left={400} top={720} />
      <CommentPill at={W(98)} />
      <Emoji name="send" size={100} at={W(102)} left={700} top={1296} />
      <Sticker at={W(105)} text="₹100 SE SHURU · 1 JAN" top={1310} left={110} tone="ink" size={38} rotate={-2} />
    </SceneBlock>
  </>
);

const HookStairs: React.FC = () => (
  <Stairs from={0} top={850} h={430} showTo={(f) => interpolate(f, [4, 40], [0, 52], { ...clamp, easing: Easing.out(Easing.cubic) })} />
);
const DecStamp: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 5], [2.2, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <div data-el="stamp" data-kind="content" style={{ position: "absolute", left: 470, top: 700, transform: `rotate(-6deg) scale(${k})`, border: `7px solid ${ALERT}`, borderRadius: 18, padding: "2px 18px", color: ALERT, fontFamily: DISPLAY, fontSize: 64, background: "rgba(255,255,255,0.85)" }}>
      DECEMBER?!
    </div>
  );
};
const QuitStamp: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 5], [2.2, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <div data-el="stamp" data-kind="content" style={{ position: "absolute", left: 80, top: 1110, transform: `rotate(-5deg) scale(${k})`, border: `8px solid ${ALERT}`, borderRadius: 20, padding: "2px 22px", color: ALERT, fontFamily: DISPLAY, fontSize: 70, background: "rgba(255,255,255,0.9)" }}>
      CHALLENGE ✗
    </div>
  );
};
const WeekChip: React.FC<{ at: number; n: number; amt: string; top: number; left: number }> = ({ at, n, amt, top, left }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="week" data-kind="content" style={{ position: "absolute", top, left, width: 360, background: WHITE, border: `5px solid ${INK}`, borderRadius: 16, boxShadow: `8px 8px 0 ${INK}`, padding: "6px 0", textAlign: "center", transform: `scale(${pop(f, at)})` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: MUTED }}>HAFTA {n}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 92, lineHeight: 1, color: INK }}><Roll text={amt} at={at} dur={10} /></div>
    </div>
  );
};
const CellTag: React.FC<{ at: number; text: string; top: number; left: number; tone: "ink" | "alert" }> = ({ at, text, top, left, tone }) => (
  <Sticker at={at} text={text} top={top} left={left} tone={tone} size={36} rotate={-3} />
);
const CommentPill: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const big = f >= W(100);
  return (
    <div data-el="comment" data-kind="content" style={{ position: "absolute", left: 90, top: 1160, display: "flex", alignItems: "center", gap: 18, background: INK, borderRadius: 26, padding: "16px 30px", transform: `scale(${pop(f, at) * (big ? 1 + 0.06 * Math.sin((f - W(100)) / 4) : 1)}) rotate(-2deg)` }}>
      <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 90, height: 90 }} />
      <span style={{ fontFamily: DISPLAY, fontSize: 80, color: PAPER }}>COMMENT <span style={{ background: LIME, color: INK, padding: "0 14px", borderRadius: 10 }}>CHART</span></span>
    </div>
  );
};

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={2} name="impact" volume={0.5} />
    <Sfx at={4} name="riser" volume={0.25} />
    <Sfx at={W(7)} name="boom" volume={0.45} />
    <Sfx at={W(13)} name="pop" volume={0.35} />
    {[S.plan, S.jan, S.dec, S.quit, S.ulta, S.chart, S.win, S.cta].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    {[21, 24].map((i) => <Sfx key={"k" + i} at={W(i)} name="pop" volume={0.35} />)}
    <Sfx at={W(27)} name="rise" volume={0.3} />
    <Sfx at={W(35)} name="ding" volume={0.4} />
    <Sfx at={W(37)} name="pop" volume={0.35} />
    {[44, 45, 46].map((i) => <Sfx key={"d" + i} at={W(i)} name="pop" volume={0.35} />)}
    {[48, 49, 50].map((i) => <Sfx key={"b" + i} at={W(i)} name="click" volume={0.35} />)}
    <Sfx at={W(52)} name="impact" volume={0.55} />
    <Sfx at={W(56)} name="glitch" volume={0.4} />
    <Sfx at={W(59) + 4} name="rewind" volume={0.4} />
    <Sfx at={W(62)} name="ding" volume={0.4} />
    {CROSS.map(([, t], i) => <Sfx key={"x" + i} at={t} name="tick" volume={0.35} />)}
    <Sfx at={S.win[0]} name="boom" volume={0.45} />
    <Sfx at={W(98)} name="pop" volume={0.4} />
    <Sfx at={W(102)} name="whoosh" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: PAPER }} />
    <Visuals />
    <Chip words={words} keys={KEYS} top={1430} />
    <Sounds />
  </ReelFrame>
);
