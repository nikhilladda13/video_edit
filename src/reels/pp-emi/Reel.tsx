// Reel "pp-emi": "EMI wahi, loan lamba". RBI repo hike (5.50% -> 6.00%, 4 Dec 2026). Example loan:
// ₹50L, 20 years, 8% -> 8.5% with the same EMI ₹41,822 -> about 26 months longer, about ₹10.8 lakh more paid.
// Hook (EMI same, +₹10 lakh) -> RBI hike -> the trick (tenure, not EMI) -> example -> stretch -> +₹10.8L ->
// 2 fixes -> share to the home-loan friend -> follow.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import { ALERT, Card, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, Odometer, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { Ask } from "../../paisaplot/Story";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-emi/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-emi/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.8) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const S = {
  hook: [0, w(13, 4.40)],
  trick: [w(13, 4.40), w(22, 7.44)],
  rbi: [w(22, 7.44), w(32, 10.98)],
  example: [w(32, 10.98), w(46, 16.57)],
  stretch: [w(46, 16.57), w(59, 22.02)],
  extra: [w(59, 22.02), w(64, 24.71)],
  fix: [w(64, 24.71), w(90, 33.15)],
  share: [w(90, 33.15), w(104, 36.65)],
  cta: [w(104, 36.65), Math.round((LAST + 0.3) * 30)],
  end: [Math.round((LAST + 0.3) * 30), END],
} as const;
const CH = 8;
const KEYS = /^(EMI|wahi|das|lakh|zyada|RBI|repo|rate|aadha|percent|bank|loan|lamba|pachaas|bees|saal|aath|iktalees|saadhe|mahine|extra|remaining|tenure|bonus|prepay|farak|dost|bhejo|follow|asli|kaise|roz|shaam|baje|7)/i;

const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);

const Emoji: React.FC<{ name: string; size: number; at?: number; style?: React.CSSProperties }> = ({ name, size, at, style }) => {
  const f = useCurrentFrame();
  if (at !== undefined && f < at) return null;
  const k = at === undefined ? 1 : interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, transform: `scale(${k})`, ...style }} />;
};

const fadeUp = (f: number, at: number) => interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease });

/** Bank-app EMI card. */
const EmiCard: React.FC<{ at: number; top: number; tick?: number }> = ({ at, top, tick }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const ok = tick !== undefined && f >= tick;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, borderRadius: 36, background: PAPER, color: INK, padding: "28px 36px", fontFamily: UI, opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * -140}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 700, opacity: 0.6 }}>
        <Img src={staticFile("emoji/bank.png")} style={{ width: 44, height: 44 }} />
        <span style={{ flex: 1 }}>HOME LOAN · NEXT EMI</span>
        <span>5 JAN</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
        <Odometer value={41822} size={130} color={INK} step={1} />
        <div style={{ fontFamily: DISPLAY, fontSize: 56, background: ok ? LIME : "transparent", border: `4px solid ${INK}`, borderRadius: 14, padding: "4px 18px", textTransform: "uppercase" }}>{ok ? "same ✓" : "..."}</div>
      </div>
    </div>
  );
};

/** Big red damage number that crashes in. */
const Damage: React.FC<{ at: number; top: number; value: number; label: string }> = ({ at, top, value, label }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
  const v = value * interpolate(f, [at, at + 16], [0.3, 1], { ...clamp, easing: ease });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, textAlign: "center", transform: `scale(${1.4 - 0.4 * k}) rotate(${-3 * k}deg)`, opacity: k }}>
      <Shake at={at} strength={12} frames={10}>
        <div style={{ display: "inline-block", background: ALERT, border: `6px solid ${INK}`, boxShadow: `12px 12px 0 ${LIME}`, borderRadius: 22, padding: "10px 34px 18px" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: INK }}>{label}</div>
          <Odometer value={v} size={150} color={INK} prefix="+₹" step={1000} />
        </div>
      </Shake>
    </div>
  );
};

/** Repo rate ticker. */
const Repo: React.FC<{ at: number; up: number; top: number }> = ({ at, up, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const v = interpolate(f, [up, up + 14], [5.5, 6.0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const hit = f >= up + 14;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, opacity: fadeUp(f, at) }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: INK, opacity: 0.6 }}>RBI REPO RATE</div>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 230, lineHeight: 1, color: INK }}>{v.toFixed(2)}%</span>
        <span style={{ fontFamily: DISPLAY, fontSize: 150, color: hit ? ALERT : "transparent", transform: `translateY(${hit ? 0 : 30}px)` }}>↑</span>
      </div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 34, color: INK, opacity: 0.7 }}>5.50% → 6.00% · +0.50%</div>
    </div>
  );
};

/** A lever row: label + state. */
const Lever: React.FC<{ at: number; top: number; label: string; state: string; tone: string; cross?: number }> = ({ at, top, label, state, tone, cross }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = fadeUp(f, at);
  const x = cross !== undefined ? interpolate(f, [cross, cross + 8], [0, 1], clamp) : 0;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, display: "flex", alignItems: "center", gap: 24, opacity: k, transform: `translateX(${(1 - k) * -60}px)` }}>
      <span style={{ position: "relative", fontFamily: DISPLAY, fontSize: 120, textTransform: "uppercase", color: PAPER, opacity: x > 0 ? 0.5 : 1 }}>
        {label}
        {cross !== undefined ? <span style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 12, background: ALERT, transform: `scaleX(${x})`, transformOrigin: "left" }} /> : null}
      </span>
      <span style={{ fontFamily: DISPLAY, fontSize: 64, background: tone, color: INK, border: `4px solid ${PAPER}`, borderRadius: 14, padding: "4px 20px", textTransform: "uppercase", whiteSpace: "nowrap", flexShrink: 0 }}>{state}</span>
    </div>
  );
};

/** Loan fact row. */
const Fact: React.FC<{ at: number; label: string; value: string; hi?: boolean }> = ({ at, label, value, hi }) => {
  const f = useCurrentFrame();
  const k = fadeUp(f, at);
  return (
    <div data-fx="row" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "16px 0", borderBottom: `3px solid rgba(242,238,228,0.15)`, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
      <span style={{ fontFamily: UI, fontWeight: 700, fontSize: 36, opacity: 0.7 }}>{label}</span>
      <span style={{ fontFamily: DISPLAY, fontSize: 76, color: hi ? LIME : PAPER }}>{value}</span>
    </div>
  );
};

/** Loan timeline that stretches. */
const Timeline: React.FC<{ at: number; grow: number; top: number }> = ({ at, grow, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const base = 900 * (240 / 266);
  const g = interpolate(f, [grow, grow + 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, opacity: fadeUp(f, at) }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: PAPER }}>
        <span>AAJ</span>
        <span style={{ color: g > 0.5 ? ALERT : PAPER }}>{g > 0.5 ? "22 SAAL 2 MAHINE" : "20 SAAL"}</span>
      </div>
      <div style={{ display: "flex", height: 90, marginTop: 10 }}>
        <div style={{ width: base, background: PAPER, borderRadius: "14px 0 0 14px", display: "flex", alignItems: "center", paddingLeft: 24, fontFamily: DISPLAY, fontSize: 46, color: INK }}>LOAN · 20 SAAL</div>
        <div style={{ width: (900 - base) * g, background: ALERT, borderRadius: "0 14px 14px 0" }} />
      </div>
      {g > 0.6 ? <div style={{ textAlign: "right", fontFamily: DISPLAY, fontSize: 60, color: ALERT, marginTop: 10 }}>+2 SAAL 2 MAHINE</div> : null}
    </div>
  );
};

/** Numbered fix card. */
const Fix: React.FC<{ at: number; top: number; n: string; emoji: string; title: string; sub: string }> = ({ at, top, n, emoji, title, sub }) => (
  <Card at={at} surface="paper" top={top} dark>
    <div style={{ padding: "24px 30px", display: "flex", alignItems: "center", gap: 24 }}>
      <div style={{ width: 84, height: 84, borderRadius: 18, background: LIME, color: INK, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 64 }}>{n}</div>
      <Emoji name={emoji} size={90} at={at + 4} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 62, lineHeight: 1.02, textTransform: "uppercase" }}>{title}</div>
        <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, opacity: 0.7, marginTop: 4 }}>{sub}</div>
      </div>
    </div>
  </Card>
);

/** DM share row with a send tap. */
const ShareRow: React.FC<{ at: number; tapAt: number }> = ({ at, tapAt }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
  const sent = f >= tapAt;
  const press = interpolate(f, [tapAt, tapAt + 3, tapAt + 8], [1, 0.88, 1], clamp);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top: 700, left: 60, width: 900, borderRadius: 32, background: PAPER, color: INK, padding: "30px 34px", opacity: k, transform: `scale(${0.85 + 0.15 * k})` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 3, opacity: 0.6 }}>SHARE TO</div>
      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 18 }}>
        <div style={{ width: 96, height: 96, borderRadius: "50%", background: LIME, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile("emoji/house.png")} style={{ width: 64, height: 64 }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 40, fontFamily: UI }}>Home loan wala dost</div>
          <div style={{ fontSize: 28, fontFamily: UI, opacity: 0.6 }}>use pata bhi nahi 👀</div>
        </div>
        <div style={{ background: sent ? INK : "#2F6BFF", color: sent ? LIME : "#fff", fontFamily: UI, fontWeight: 900, fontSize: 36, padding: "18px 30px", borderRadius: 18, transform: `scale(${press}) translateY(${sent ? 0 : Math.sin(f / 6) * 6}px)`, display: "flex", alignItems: "center", gap: 10 }}>
          {sent ? "Sent ✓" : <>Send <Img src={staticFile("emoji/plane.png")} style={{ width: 44, height: 44 }} /></>}
        </div>
      </div>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    {/* 1. EMI same, +₹10 lakh, then a beat */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="EMI ALERT" />
      <Headline surface="ink" size={190} top={330} lines={[[{ t: "EMI", at: -12 }, { t: "same…", at: -12, accent: true }]]} />
      <EmiCard at={-4} top={560} tick={w(2, 1.19)} />
      <Damage at={w(7, 2.50)} top={850} value={1000000} label="PHIR BHI ZYADA" />
      <Sticker at={w(12, 4.5)} text="kaise? 👇" top={1200} left={330} rotate={-4} tone="lime" size={70} />
    </SceneBlock>

    {/* 2. RBI hike */}
    <SceneBlock name="rbi" from={S.rbi[0]} to={S.rbi[1]}>
      <Frame s="rbi" surface="paper" ch={3} label="4 DECEMBER 2026" wipeFrom="ink" />
      <Reveal from={S.rbi[0]}>
        <Headline surface="paper" size={150} top={340} lines={[[{ t: "RBI ne", at: S.rbi[0] - 4 }, { t: "rate", at: w(28, 9.43), accent: true }], [{ t: "badhaya.", at: w(31, 10.38) }]]} />
        <Repo at={S.rbi[0] + 4} up={w(29, 9.79)} top={720} />
      </Reveal>
    </SceneBlock>

    {/* 3. the trick */}
    <SceneBlock name="trick" from={S.trick[0]} to={S.trick[1]}>
      <Frame s="trick" surface="ink" ch={2} label="BANK KA TRICK" wipeFrom="ink" />
      <Reveal from={S.trick[0]}>
        <Headline surface="ink" size={150} top={340} lines={[[{ t: "Bank ka", at: S.trick[0] - 4 }, { t: "trick", at: w(15, 4.89), accent: true }]]} />
        <Lever at={w(15, 4.89)} top={600} label="EMI ↑" state="nahi" tone={PAPER} cross={w(16, 5.10)} />
        <Lever at={w(18, 6.17)} top={820} label="Loan →" state="lamba" tone={ALERT} />
        <Emoji name="bank" size={130} at={w(19, 6.38)} style={{ position: "absolute", left: 780, top: 1060 }} />
      </Reveal>
    </SceneBlock>

    {/* 4. example loan */}
    <SceneBlock name="example" from={S.example[0]} to={S.example[1]}>
      <Frame s="example" surface="ink" ch={4} label="EXAMPLE" wipeFrom="paper" />
      <Reveal from={S.example[0]}>
        <Headline surface="ink" size={150} top={340} lines={[[{ t: "Ek", at: S.example[0] - 4 }, { t: "example", at: w(33, 11.31), accent: true }]]} />
        <Card at={w(32, 10.98) + 2} surface="ink" top={560} dark>
          <div style={{ padding: "14px 34px 22px" }}>
            <Fact at={w(32, 10.98) + 4} label="Home loan" value="₹50,00,000" />
            <Fact at={w(37, 12.48)} label="Tenure" value="20 saal" />
            <Fact at={w(39, 13.34)} label="Rate" value="8%" />
            <Fact at={w(41, 14.42)} label="EMI" value="₹41,822" hi />
          </div>
        </Card>
      </Reveal>
    </SceneBlock>

    {/* 5. the stretch */}
    <SceneBlock name="stretch" from={S.stretch[0]} to={S.stretch[1]}>
      <Frame s="stretch" surface="ink" ch={5} label="RATE 8% → 8.5%" wipeFrom="ink" />
      <Reveal from={S.stretch[0]}>
        <Headline surface="ink" size={150} top={340} lines={[[{ t: "Rate", at: S.stretch[0] - 4 }, { t: "8.5%", at: w(48, 17.14), accent: true }]]} />
        <Sticker at={w(50, 17.95)} text="EMI wahi ✓" top={560} left={80} rotate={-3} tone="lime" size={60} />
        <Timeline at={w(52, 19.50)} grow={w(54, 20.20)} top={760} />
      </Reveal>
    </SceneBlock>

    {/* 6. +₹10.8 lakh */}
    <SceneBlock name="extra" from={S.extra[0]} to={S.extra[1]}>
      <Frame s="extra" surface="ink" ch={6} label="ASLI KEEMAT" wipeFrom="ink" />
      <Headline surface="ink" size={150} top={340} lines={[[{ t: "Yaani", at: S.extra[0] }, { t: "extra", at: w(63, 23.95), accent: true }]]} />
      <Damage at={w(61, 22.78)} top={620} value={1080000} label="EXTRA BYAAJ · APPROX" />
    </SceneBlock>

    {/* 7. two fixes */}
    <SceneBlock name="fix" from={S.fix[0]} to={S.fix[1]}>
      <Frame s="fix" surface="paper" ch={7} label="AAJ HI KARO" wipeFrom="ink" />
      <Reveal from={S.fix[0]}>
        <Headline surface="paper" size={150} top={340} lines={[[{ t: "Aaj hi", at: w(65, 24.88) }, { t: "karo", at: w(69, 25.64), accent: true }]]} />
        <Fix at={w(67, 25.16)} top={580} n="1" emoji="mobile-phone" title="Remaining tenure check" sub="bank app → loan details" />
        <Fix at={w(75, 27.73)} top={830} n="2" emoji="money-bag" title="Bonus = prepay" sub="saal mein 1 EMI extra" />
        <Sticker at={w(86, 32.14)} text="bada farak" top={1100} left={520} rotate={-4} tone="ink" size={58} />
      </Reveal>
    </SceneBlock>

    {/* 8. share */}
    <SceneBlock name="share" from={S.share[0]} to={S.share[1]}>
      <Frame s="share" surface="ink" ch={8} label="BHEJO" wipeFrom="paper" />
      <Reveal from={S.share[0]}>
        <Headline surface="ink" size={130} top={340} lines={[[{ t: "Us dost", at: S.share[0] - 4 }, { t: "ko bhejo", at: w(93, 33.64), accent: true }]]} />
        <ShareRow at={w(94, 33.94)} tapAt={w(102, 36.19)} />
        <Emoji name="eyes" size={120} at={w(100, 35.73)} style={{ position: "absolute", left: 120, top: 1050 }} />
      </Reveal>
    </SceneBlock>

    {/* 9. follow */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={8} label="PAISA PLOT" wipeFrom="ink" />
      <Headline surface="ink" size={130} top={340} lines={[[{ t: "Roz shaam", at: w(107, 40.0) }], [{ t: "7 baje.", at: w(109, 40.6), accent: true }]]} />
      <Ask at={S.cta[0] + 2} on={w(105, 36.93)} left={300} emoji="bell" word="Follow" sub="Paisa Plot" done="Following" />
      <div style={{ position: "absolute", top: 1220, left: 60, width: 900, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: PAPER, opacity: 0.55 }}>
        Source: RBI policy, 4 Dec 2026 · example loan, figures approx.
      </div>
    </SceneBlock>

    {/* 10. end */}
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
      <AbsoluteFill style={{ background: INK }} />
      <NextUp at={S.end[0]} ep="PAISA PLOT" line="Kal shaam 7 baje: next kahani." />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.14 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    <Sfx at={0} name="ding" volume={0.4} />
    <Sfx at={w(2, 1.19)} name="click" volume={0.35} />
    <Sfx at={w(7, 2.50)} name="impact" volume={0.55} />
    <Sfx at={w(12, 4.5)} name="heartbeat" volume={0.5} />
    <Sfx at={S.rbi[0]} name="whoosh" />
    <Sfx at={w(29, 9.79)} name="riser" volume={0.25} />
    <Sfx at={w(29, 9.79) + 14} name="impact" volume={0.4} />
    <Sfx at={S.trick[0]} name="whoosh" />
    <Sfx at={w(16, 5.10)} name="glitch" volume={0.35} />
    <Sfx at={w(18, 6.17)} name="pop" volume={0.35} />
    <Sfx at={S.example[0]} name="whoosh" />
    {[w(37, 12.48), w(39, 13.34), w(41, 14.42)].map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.3} />)}
    <Sfx at={S.stretch[0]} name="whoosh" />
    <Sfx at={w(50, 17.95)} name="ding" volume={0.35} />
    <Sfx at={w(54, 20.20)} name="riser" volume={0.3} />
    <Sfx at={w(58, 21.41)} name="impact" volume={0.45} />
    <Sfx at={w(61, 22.78)} name="boom" volume={0.5} />
    <Sfx at={S.fix[0]} name="whoosh" />
    <Sfx at={w(67, 25.16)} name="pop" volume={0.35} />
    <Sfx at={w(75, 27.73)} name="pop" volume={0.35} />
    <Sfx at={S.share[0]} name="whoosh" />
    <Sfx at={w(102, 36.19)} name="click" volume={0.45} />
    <Sfx at={S.cta[0]} name="whoosh" />
    <Sfx at={w(105, 36.93)} name="click" volume={0.4} />
    <Sfx at={S.end[0]} name="impact" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Chip words={words} keys={KEYS} top={1430} />
    <Sounds />
  </ReelFrame>
);
