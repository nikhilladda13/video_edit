// Reel "pp-s1p2": series "Do Dost, Same Salary", Part 2 of 3 (story template v3).
// Secret revealed (Rahul invested in himself) -> recap 2-0 -> decision 3: a year of evenings + a course ->
// new offer 32k -> 55k (2-1) -> 3 years later: +15k a month, 3x Aman's SIP -> skill vs SIP debate ->
// cliff on decision 4 -> like + follow for Part 3 -> end card.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import { ALERT, Card, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, Odometer, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { Ask, Badge, Score } from "../../paisaplot/Story";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-s1p2/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-s1p2/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 2.4) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const S = {
  hook: [0, w(22, 6.1)],
  recap: [w(22, 6.1), w(35, 10.45)],
  year: [w(35, 10.45), w(65, 19.51)],
  offer: [w(65, 19.51), w(78, 24.12)],
  gap: [w(78, 24.12), w(105, 33.04)],
  ask: [w(105, 33.04), w(132, 40.31)],
  cliff: [w(132, 40.31), w(153, 47.22)],
  cta: [w(153, 47.22), Math.round((LAST + 0.25) * 30)],
  end: [Math.round((LAST + 0.25) * 30), END],
} as const;
const CH = 7;
const KEYS = /^(Aman|Rahul|secret|khud|invest|skill|course|fees|pachchees|offer|pachpan|battees|chaalis|pandrah|hazaar|SIP|guna|return|zaroori|side|galti|chaar|decision|like|follow|miss|jaldi|Part|score)/i;

const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);

const Emoji: React.FC<{ name: string; size: number; style?: React.CSSProperties }> = ({ name, size, style }) => (
  <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, ...style }} />
);

/** A checklist row that fades in; `strike` crosses it out. */
const Row: React.FC<{ at: number; text: string; mark: "x" | "ok"; strike?: boolean; dark?: boolean }> = ({ at, text, mark, strike, dark }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease });
  const line = interpolate(f, [at + 4, at + 12], [0, 1], clamp);
  return (
    <div data-fx="row" style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 14, opacity: k, transform: `translateY(${(1 - k) * 12}px)` }}>
      <div style={{ width: 46, height: 46, borderRadius: 10, background: mark === "ok" ? LIME : ALERT, color: INK, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 30, border: `3px solid ${INK}` }}>{mark === "ok" ? "✓" : "✕"}</div>
      <div style={{ position: "relative", fontFamily: DISPLAY, fontSize: 60, lineHeight: 1.05, textTransform: "uppercase", color: dark ? PAPER : INK, opacity: strike ? 0.55 : 1 }}>
        {text}
        {strike ? <div style={{ position: "absolute", left: 0, top: "52%", height: 6, width: `${line * 100}%`, background: ALERT }} /> : null}
      </div>
    </div>
  );
};

/** Horizontal salary bar with a counting value. */
const SalaryBar: React.FC<{ at: number; name: string; value: number; max: number; tone: string; dark?: boolean; top: number }> = ({ at, name, value, max, tone, dark, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: ease });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", color: dark ? PAPER : INK }}>
        <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>{name}</span>
        <Odometer value={value * k} size={64} color={dark ? PAPER : INK} />
      </div>
      <div style={{ height: 54, marginTop: 8, border: `4px solid ${dark ? PAPER : INK}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ width: `${(value / max) * 100 * k}%`, height: "100%", background: tone }} />
      </div>
    </div>
  );
};

/** n money blocks lighting up one by one. */
const Blocks: React.FC<{ at: number; n: number; tone: string; label: string; dark?: boolean }> = ({ at, n, tone, label, dark }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 230, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: dark ? PAPER : INK }}>{label}</div>
      {Array.from({ length: n }).map((_, i) => {
        const k = interpolate(f, [at + i * 6, at + i * 6 + 8], [0, 1], { ...clamp, easing: ease });
        return <div key={i} style={{ width: 150, height: 90, borderRadius: 12, background: tone, border: `4px solid ${dark ? PAPER : INK}`, opacity: k, transform: `scale(${0.9 + 0.1 * k})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 40, color: INK }}>₹5K</div>;
      })}
    </div>
  );
};

const Visuals: React.FC = () => {
  const f = useCurrentFrame();
  const typed = "pehle skill, SIP baad mein...";
  const nType = Math.floor(interpolate(f, [w(127, 39.1), w(131, 40.0) + 6], [0, typed.length], clamp));
  const salary = interpolate(f, [w(76, 23.04), w(77, 23.49) + 10], [32000, 55000], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <>
      {/* 1. the secret */}
      <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
        <Frame s="hook" surface="ink" ch={1} label="SAME SALARY. PHIR?" />
        <Headline surface="ink" size={170} top={350} lines={[[{ t: "₹32K →", at: -8 }], [{ t: "₹55K?", at: w(6, 1.9), accent: true }]]} />
        <Card at={w(13, 3.18)} surface="ink" top={760} dark>
          <div style={{ padding: "20px 34px 30px" }}>
            <Row at={w(13, 3.18)} text="Paisa invest kiya" mark="x" strike dark />
            <Row at={w(18, 4.94)} text="Khud ko invest kiya" mark="ok" dark />
          </div>
        </Card>
        <Sticker at={w(20, 5.31)} text="the secret" top={1150} left={560} rotate={-4} tone="lime" size={50} />
      </SceneBlock>

      {/* 2. recap + decision 3 */}
      <SceneBlock name="recap" from={S.recap[0]} to={S.recap[1]}>
        <Frame s="recap" surface="paper" ch={2} label="SCORE YAAD HAI?" wipeFrom="ink" />
        <Reveal from={S.recap[0]}>
          <Score top={380} surface="paper" at={S.recap[0]} a={[{ v: 2, at: w(26, 7.05) }]} />
          <Headline surface="paper" size={150} top={640} lines={[[{ t: "Decision", at: w(29, 7.91) }, { t: "no. 3", at: w(31, 8.72), accent: true }]]} />
          <Sticker at={w(32, 9.01)} text="khud pe invest" top={860} left={420} rotate={-4} tone="ink" size={58} />
        </Reveal>
      </SceneBlock>

      {/* 3. a year of evenings */}
      <SceneBlock name="year" from={S.year[0]} to={S.year[1]}>
        <Frame s="year" surface="ink" ch={3} label="SAAL 1" wipeFrom="paper" />
        <Reveal from={S.year[0]}>
          <Headline surface="ink" size={150} top={350} lines={[[{ t: "Saal", at: S.year[0] - 4 }, { t: "ek.", at: w(36, 10.54), accent: true }]]} />
          <Card at={w(37, 10.83)} surface="ink" top={540} dark>
            <div style={{ padding: "18px 30px 26px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Badge letter="R" tone="lime" size={60} />
                <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>RAHUL KA PLAN</span>
              </div>
              <Row at={w(39, 11.29)} text="Party" mark="x" strike dark />
              <Row at={w(42, 11.88)} text="2 ghante / har shaam" mark="ok" dark />
              <Row at={w(46, 13.12)} text="1 nayi skill" mark="ok" dark />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20, opacity: interpolate(f, [w(49, 14.19), w(49, 14.19) + 10], [0, 1], clamp) }}>
                <span style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, opacity: 0.7 }}>course fees</span>
                <Odometer value={25000 * interpolate(f, [w(52, 15.14), w(53, 15.59) + 6], [0, 1], { ...clamp, easing: ease })} size={72} color={LIME} />
              </div>
            </div>
          </Card>
          <Card at={w(54, 16.09)} surface="ink" top={1090}>
            <div style={{ padding: "18px 26px", display: "flex", alignItems: "center", gap: 20 }}>
              <Emoji name="laugh" size={84} />
              <div>
                <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2 }}>AMAN</div>
                <div style={{ fontWeight: 700, fontSize: 32, lineHeight: 1.2 }}>"itne mein toh 5 mahine ki SIP ho jaati"</div>
              </div>
            </div>
          </Card>
        </Reveal>
      </SceneBlock>

      {/* 4. the offer */}
      <SceneBlock name="offer" from={S.offer[0]} to={S.offer[1]}>
        <Frame s="offer" surface="paper" ch={4} label="DEDH SAAL BAAD" wipeFrom="ink" />
        <Reveal from={S.offer[0]}>
          <Headline surface="paper" size={150} top={350} lines={[[{ t: "Naya", at: S.offer[0] - 4 }, { t: "offer.", at: w(71, 20.8), accent: true }]]} />
          <Card at={S.offer[0] + 4} surface="paper" top={560} dark>
            <div style={{ padding: "26px 34px 30px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Badge letter="R" tone="lime" size={60} />
                <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>RAHUL · NEW SALARY</span>
                <div style={{ flex: 1 }} />
                {f >= w(76, 23.04) ? <Emoji name="rocket" size={64} /> : null}
              </div>
              <Odometer value={f >= w(73, 21.81) ? salary : 32000} size={150} color={f >= w(77, 23.49) ? LIME : PAPER} />
              <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, opacity: 0.7 }}>per month</div>
            </div>
          </Card>
          <Score top={1010} surface="paper" at={w(68, 20.04)} a={[{ v: 2, at: 0 }]} r={[{ v: 1, at: w(77, 23.49) }]} />
        </Reveal>
      </SceneBlock>

      {/* 5. the gap */}
      <SceneBlock name="gap" from={S.gap[0]} to={S.gap[1]}>
        <Frame s="gap" surface="ink" ch={5} label="3 SAAL BAAD" wipeFrom="paper" />
        <Reveal from={S.gap[0]}>
          <Headline surface="ink" size={150} top={350} lines={[[{ t: "Aur", at: S.gap[0] - 4 }, { t: "Aman?", at: w(79, 24.32), accent: true }]]} />
          <SalaryBar at={w(80, 24.59)} name="AMAN · SAME JOB" value={40000} max={55000} tone={PAPER} dark top={560} />
          <SalaryBar at={w(80, 24.59) + 8} name="RAHUL · NEW JOB" value={55000} max={55000} tone={LIME} dark top={720} />
          <Shake at={w(96, 29.44)} strength={5} frames={8}>
            <Sticker at={w(96, 29.44)} text="+₹15,000 / mahina" top={890} left={380} rotate={-3} tone="lime" size={60} />
          </Shake>
          {f >= w(98, 30.52) ? (
            <Card at={w(98, 30.52)} surface="ink" top={1040} dark>
              <div style={{ padding: "22px 30px", display: "flex", flexDirection: "column", gap: 16 }}>
                <Blocks at={w(100, 30.98)} n={1} tone={PAPER} label="AMAN KI SIP" dark />
                <Blocks at={w(103, 31.94)} n={3} tone={LIME} label="RAHUL KA EXTRA" dark />
              </div>
            </Card>
          ) : null}
        </Reveal>
      </SceneBlock>

      {/* 6. lesson + debate */}
      <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
        <Frame s="ask" surface="paper" ch={6} label="AAPKA SIDE?" wipeFrom="ink" />
        <Reveal from={S.ask[0]}>
          <Headline surface="paper" size={150} top={350} lines={[[{ t: "Skill", at: S.ask[0] - 4 }, { t: ">", at: w(108, 34.07) }, { t: "SIP?", at: w(111, 34.76), accent: true }]]} />
          {f >= w(111, 34.76) ? <Emoji name="think" size={130} style={{ position: "absolute", left: 720, top: 360 }} /> : null}
          <div style={{ position: "absolute", top: 530, left: 60, width: 900, fontFamily: UI, fontWeight: 700, fontSize: 36, opacity: interpolate(f, [S.ask[0], S.ask[0] + 10], [0, 1], clamp) }}>
            shuruaat mein sabse bada return: aapki skill
          </div>
          <Card at={w(117, 36.26)} surface="paper" top={640} left={60} width={420} dark>
            <div style={{ padding: "26px 26px 30px", minHeight: 250 }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: LIME }}>SIDE A</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 62, lineHeight: 1.05, marginTop: 14, textTransform: "uppercase" }}>Pehle khud pe invest</div>
            </div>
          </Card>
          <Card at={w(124, 38.12)} surface="paper" top={640} left={540} width={420}>
            <div style={{ padding: "26px 26px 30px", minHeight: 250, background: LIME, borderRadius: 18 }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2 }}>SIDE B</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 62, lineHeight: 1.05, marginTop: 14, textTransform: "uppercase" }}>Pehle SIP</div>
            </div>
          </Card>
          <Sticker at={w(124, 38.12)} text="vs" top={760} left={455} rotate={-6} tone="alert" size={54} />
          <Card at={w(127, 39.1)} surface="paper" top={1040}>
            <div style={{ padding: "20px 30px 24px" }}>
              <div style={{ fontWeight: 800, fontSize: 30, textAlign: "center" }}>Comments</div>
              <div style={{ height: 2, background: INK, opacity: 0.12, margin: "14px 0" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: LIME, border: `3px solid ${INK}` }} />
                <div style={{ flex: 1, border: `3px solid ${INK}`, borderRadius: 40, padding: "12px 22px", fontSize: 32, color: nType ? INK : "rgba(18,18,18,0.4)" }}>
                  {nType ? typed.slice(0, nType) : "Apna side likho..."}
                </div>
                <div style={{ fontWeight: 800, fontSize: 30, color: "#2F6BFF" }}>Post</div>
              </div>
            </div>
          </Card>
        </Reveal>
      </SceneBlock>

      {/* 7. cliff: decision 4 */}
      <SceneBlock name="cliff" from={S.cliff[0]} to={S.cliff[1]}>
        <Frame s="cliff" surface="ink" ch={7} label="DECISION 04" wipeFrom="paper" />
        <Reveal from={S.cliff[0]}>
          <Headline surface="ink" size={150} top={350} lines={[[{ t: "Decision", at: S.cliff[0] - 4 }, { t: "no. 4", at: w(143, 44.13), accent: true }]]} />
          <Card at={w(138, 42.11)} surface="ink" top={560} dark>
            <div style={{ padding: "22px 30px", display: "flex", alignItems: "center", gap: 20 }}>
              <Emoji name="money" size={84} />
              <div style={{ fontFamily: DISPLAY, fontSize: 64, lineHeight: 1, textTransform: "uppercase" }}>Salary <span style={{ color: LIME }}>badh gayi</span></div>
            </div>
          </Card>
          {f >= w(145, 44.68) ? (
            <Card at={w(145, 44.68)} surface="ink" top={800}>
              <div style={{ padding: "30px 30px", display: "flex", alignItems: "center", justifyContent: "center", gap: 34 }}>
                <Badge letter="A" tone="lime" size={150} />
                <span style={{ fontFamily: DISPLAY, fontSize: 200, lineHeight: 1 }}>?</span>
                <Badge letter="R" tone="ink" size={150} />
              </div>
              <div style={{ textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, paddingBottom: 24 }}>KAUN GALTI KAREGA?</div>
            </Card>
          ) : null}
        </Reveal>
      </SceneBlock>

      {/* 8. like + follow, both for Part 3 */}
      <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
        <Frame s="cta" surface="ink" ch={7} label="PART 3 UNLOCK" wipeFrom="ink" />
        <Headline surface="ink" size={130} top={350} lines={[[{ t: "Part 3", at: S.cta[0], accent: true }], [{ t: "jaldi chahiye?", at: w(155, 47.76) }]]} />
        <Ask at={w(157, 48.45)} on={w(160, 49.0)} left={60} emoji="heart" word="Like" sub="is reel ko" done="Liked" />
        <Ask at={w(162, 49.5)} on={w(165, 50.08)} left={540} emoji="bell" word="Follow" sub="page ko" done="Following" />
        <Card at={w(167, 50.59)} surface="ink" top={1130} dark>
          <div style={{ padding: "22px 30px", display: "flex", alignItems: "center", gap: 22 }}>
            <Emoji name="eyes" size={84} />
            <div style={{ fontFamily: DISPLAY, fontSize: 56, lineHeight: 1.05, textTransform: "uppercase" }}>
              warna final score <span style={{ color: LIME }}>miss</span>
            </div>
          </div>
        </Card>
      </SceneBlock>

      {/* 9. part 3 */}
      <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
        <AbsoluteFill style={{ background: INK }} />
        <NextUp at={S.end[0]} ep="PART 3" line="Final score." />
      </SceneBlock>
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.14 * Math.min(1, f / 10) * Math.min(1, Math.max(0, (END - f) / 30)) * (f > w(145, 44.68) - 10 && f < w(152, 46.89) ? 0.4 : 1)} />
    <Sfx at={0} name="impact" volume={0.4} />
    <Sfx at={w(13, 3.18)} name="pop" volume={0.3} />
    <Sfx at={w(18, 4.94)} name="ding" volume={0.45} />
    <Sfx at={S.recap[0]} name="whoosh" />
    <Sfx at={w(26, 7.05)} name="click" volume={0.35} />
    <Sfx at={w(32, 9.01)} name="pop" volume={0.3} />
    <Sfx at={S.year[0]} name="whoosh" />
    <Sfx at={w(39, 11.29)} name="pop" volume={0.25} />
    <Sfx at={w(42, 11.88)} name="pop" volume={0.25} />
    <Sfx at={w(46, 13.12)} name="pop" volume={0.25} />
    {[0, 4, 8, 12].map((d) => <Sfx key={d} at={w(52, 15.14) + d} name="tick" volume={0.2} />)}
    <Sfx at={w(54, 16.09)} name="pop" volume={0.3} />
    <Sfx at={S.offer[0]} name="whoosh" />
    <Sfx at={w(73, 21.81) - 20} name="riser" volume={0.3} />
    <Sfx at={w(77, 23.49)} name="impact" volume={0.5} />
    <Sfx at={w(77, 23.49) + 4} name="ding" volume={0.4} />
    <Sfx at={S.gap[0]} name="whoosh" />
    <Sfx at={w(80, 24.59)} name="whoosh" volume={0.25} />
    <Sfx at={w(96, 29.44)} name="impact" volume={0.45} />
    {[0, 6, 12, 18].map((d) => <Sfx key={d} at={w(100, 30.98) + d} name="pop" volume={0.2} />)}
    <Sfx at={S.ask[0]} name="whoosh" />
    <Sfx at={w(117, 36.26)} name="pop" volume={0.3} />
    <Sfx at={w(124, 38.12)} name="pop" volume={0.3} />
    {[0, 4, 8, 12, 16, 20].map((d) => <Sfx key={d} at={w(127, 39.1) + d} name="tick" volume={0.15} />)}
    <Sfx at={S.cliff[0]} name="whoosh" />
    <Sfx at={w(141, 43.19) - 16} name="riser" volume={0.3} />
    <Sfx at={w(145, 44.68)} name="boom" volume={0.55} />
    <Sfx at={w(146, 44.98)} name="heartbeat" volume={0.5} />
    <Sfx at={S.cta[0]} name="whoosh" />
    <Sfx at={w(160, 49.0)} name="click" volume={0.4} />
    <Sfx at={w(165, 50.08)} name="click" volume={0.4} />
    <Sfx at={w(167, 50.59)} name="pop" volume={0.3} />
    <Sfx at={S.end[0]} name="impact" volume={0.45} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Chip words={words} keys={KEYS} top={1430} />
    <Sounds />
  </ReelFrame>
);
