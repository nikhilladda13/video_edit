// Reel "pp-s1p3": series "Do Dost, Same Salary", Part 3 of 3 (finale, standalone). Same template as Parts 1-2.
// Result-first hook (₹55,000 -> ₹0) -> it's Rahul -> decision 4: salary up, spending up -> flat, bike, weekends ->
// Aman: half of every hike into SIP -> final score -> lesson -> share to that friend -> follow.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import { ALERT, Card, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, Odometer, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { Ask, Badge } from "../../paisaplot/Story";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-s1p3/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-s1p3/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 2.0) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const S = {
  hook: [0, w(9, 4.95)],
  rahul: [w(9, 4.95), w(20, 8.03)],
  d4: [w(20, 8.03), w(29, 11.94)],
  spend: [w(29, 11.94), w(37, 15.35)],
  aman: [w(37, 15.35), w(50, 19.9)],
  score: [w(50, 19.9), w(60, 23.57)],
  lesson: [w(60, 23.57), w(67, 26.42)],
  share: [w(67, 26.42), w(81, 30.92)],
  cta: [w(81, 30.92), Math.round((LAST + 0.3) * 30)],
  end: [Math.round((LAST + 0.3) * 30), END],
} as const;
const CH = 8;
const KEYS = /^(Aman|Rahul|zero|pachpan|chaalis|hazaar|salary|skill|decision|chaar|kharcha|flat|bike|weekend|hike|aadha|SIP|score|kamaai|bachat|zyada|kamaana|bachana|seekho|dost|bhejo|follow|kahani)/i;

const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);

const Emoji: React.FC<{ name: string; size: number; at?: number; style?: React.CSSProperties }> = ({ name, size, at, style }) => {
  const f = useCurrentFrame();
  const k = at === undefined ? 1 : interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  if (at !== undefined && f < at) return null;
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, transform: `scale(${k})`, ...style }} />;
};

/** Bank SMS banner. */
const Sms: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top: 250, left: 60, width: 900, borderRadius: 36, background: INK, color: PAPER, padding: "26px 34px", fontFamily: UI, opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * -160}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#A9A9B0", fontWeight: 700 }}>
        <div style={{ width: 42, height: 42, borderRadius: 10, background: LIME, color: INK, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>₹</div>
        <span style={{ flex: 1 }}>BANK · 1 TAREEKH</span>
        <span>now</span>
      </div>
      <div style={{ fontSize: 46, fontWeight: 800, marginTop: 12 }}>
        ₹55,000 <span style={{ color: LIME }}>credited</span> · Salary
      </div>
    </div>
  );
};

/** Balance draining to zero as payments fly past. */
const Drain: React.FC<{ from: number; zeroAt: number }> = ({ from, zeroAt }) => {
  const f = useCurrentFrame();
  const items: [string, string, number][] = [
    ["house", "Rent", 18000],
    ["phone", "EMI", 12000],
    ["pizza", "Swiggy / Zomato", 9500],
    ["bag", "Shopping", 15500],
  ];
  const span = zeroAt - from;
  let bal = 55000;
  items.forEach(([, , amt], i) => {
    const a = from + (span * i) / items.length;
    bal -= amt * interpolate(f, [a, a + 10], [0, 1], { ...clamp, easing: ease });
  });
  const zero = f >= zeroAt;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top: 520, left: 60, width: 900, color: INK }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 3, opacity: 0.6 }}>BALANCE</div>
      <Shake at={zeroAt} strength={10} frames={10}>
        <div style={{ display: "inline-block", marginTop: 6, padding: "4px 22px 10px", marginLeft: -22, borderRadius: 18, background: zero ? ALERT : "transparent" }}>
          <Odometer value={zero ? 0 : Math.max(0, bal)} size={190} color={INK} />
        </div>
      </Shake>
      <div style={{ marginTop: 22 }}>
        {items.map(([emo, label, amt], i) => {
          const a = from + (span * i) / items.length;
          const k = interpolate(f, [a, a + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
          if (f < a) return null;
          const name = emo === "phone" ? "mobile-phone" : emo === "bag" ? "shopping-bags" : emo;
          return (
            <div key={i} data-fx="row" style={{ display: "flex", alignItems: "center", gap: 18, padding: "12px 0", borderBottom: `3px solid rgba(18,18,18,0.12)`, opacity: k, transform: `translateX(${(1 - k) * 80}px)` }}>
              <Img src={staticFile(`emoji/${name}.png`)} style={{ width: 62, height: 62 }} />
              <span style={{ flex: 1, fontFamily: DISPLAY, fontSize: 56, textTransform: "uppercase" }}>{label}</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 56, background: INK, color: PAPER, padding: "0 16px", borderRadius: 10 }}>−₹{amt.toLocaleString("en-IN")}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** UPI payment pop-up. */
const Upi: React.FC<{ at: number; emoji: string; to: string; amt: string; top: number; rot: number }> = ({ at, emoji, to, amt, top, rot }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 90, width: 840, borderRadius: 28, background: PAPER, color: INK, border: `4px solid ${INK}`, boxShadow: `10px 10px 0 ${LIME}`, padding: "20px 28px", display: "flex", alignItems: "center", gap: 22, transform: `rotate(${rot}deg) scale(${0.7 + 0.3 * k})`, opacity: k }}>
      <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 92, height: 92 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, opacity: 0.6 }}>UPI · PAID TO</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 58, lineHeight: 1.05, textTransform: "uppercase" }}>{to}</div>
      </div>
      <div style={{ fontFamily: DISPLAY, fontSize: 60, color: ALERT }}>−{amt}</div>
    </div>
  );
};

/** Up / up arrows for decision 4. */
const UpRow: React.FC<{ at: number; label: string; tone: string; top: number }> = ({ at, label, tone, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, display: "flex", alignItems: "center", gap: 24, opacity: k, transform: `translateX(${(1 - k) * -60}px)` }}>
      <div style={{ width: 130, height: 130, borderRadius: 24, background: tone, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 110, color: INK, transform: `translateY(${(1 - k) * 30}px)` }}>↑</div>
      <span style={{ fontFamily: DISPLAY, fontSize: 120, textTransform: "uppercase", color: INK }}>{label}</span>
    </div>
  );
};

/** Hike bar that splits in half: SIP vs life. */
const HikeSplit: React.FC<{ at: number; splitAt: number; top: number }> = ({ at, splitAt, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease });
  const s = interpolate(f, [splitAt, splitAt + 12], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900 }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: PAPER }}>HAR HIKE</div>
      <div style={{ display: "flex", gap: 30 * s, marginTop: 10, width: 900 * k }}>
        <div style={{ flex: 1, height: 150, borderRadius: 18, background: LIME, border: `4px solid ${PAPER}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, transform: `translateY(${-30 * s}px)` }}>
          {s > 0.5 ? <><Img src={staticFile("emoji/chart-increasing.png")} style={{ width: 80, height: 80 }} /><span style={{ fontFamily: DISPLAY, fontSize: 70, color: INK }}>50% SIP</span></> : null}
        </div>
        <div style={{ flex: 1, height: 150, borderRadius: 18, background: PAPER, border: `4px solid ${PAPER}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - 0.35 * s }}>
          {s > 0.5 ? <span style={{ fontFamily: DISPLAY, fontSize: 70, color: INK }}>50% LIFE</span> : null}
        </div>
      </div>
    </div>
  );
};

/** One side of the final scoreboard. */
const Side: React.FC<{ at: number; left: number; letter: string; tone: "lime" | "ink"; label: string; emoji: string; name: string }> = ({ at, left, letter, tone, label, emoji, name }) => (
  <Card at={at} surface="ink" top={620} left={left} width={420} dark={tone === "ink"}>
    <div style={{ padding: "28px 24px 32px", minHeight: 520, display: "flex", flexDirection: "column", alignItems: "center", background: tone === "lime" ? LIME : undefined, color: INK, borderRadius: 18 }}>
      <Badge letter={letter} tone={tone === "lime" ? "ink" : "lime"} size={110} />
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3, marginTop: 14, color: tone === "lime" ? INK : PAPER }}>{name}</div>
      <Emoji name={emoji} size={130} at={at + 4} style={{ marginTop: 18 }} />
      <div style={{ fontFamily: DISPLAY, fontSize: 74, lineHeight: 1, marginTop: 18, textAlign: "center", textTransform: "uppercase", color: tone === "lime" ? INK : PAPER }}>
        {label}
        <br />
        <span style={{ color: tone === "lime" ? INK : LIME }}>zyada</span>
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
  const bob = Math.sin(f / 6) * 6;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top: 700, left: 60, width: 900, borderRadius: 32, background: PAPER, color: INK, padding: "30px 34px", opacity: k, transform: `scale(${0.85 + 0.15 * k})` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 3, opacity: 0.6 }}>SHARE TO</div>
      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 18 }}>
        <div style={{ width: 96, height: 96, borderRadius: "50%", background: LIME, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile("emoji/face-with-tears-of-joy.png")} style={{ width: 70, height: 70 }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 40, fontFamily: UI }}>Woh dost</div>
          <div style={{ fontSize: 28, fontFamily: UI, opacity: 0.6 }}>salary: 10 tareekh tak khatam</div>
        </div>
        <div style={{ background: sent ? INK : "#2F6BFF", color: sent ? LIME : "#fff", fontFamily: UI, fontWeight: 900, fontSize: 36, padding: "18px 30px", borderRadius: 18, transform: `scale(${press}) translateY(${sent ? 0 : bob}px)`, display: "flex", alignItems: "center", gap: 10 }}>
          {sent ? "Sent ✓" : <>Send <Img src={staticFile("emoji/plane.png")} style={{ width: 44, height: 44 }} /></>}
        </div>
      </div>
    </div>
  );
};

const Visuals: React.FC = () => {
  const f = useCurrentFrame();
  const salary = interpolate(f, [w(14, 6.4), w(18, 7.3) + 6], [32000, 55000], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <>
      {/* 1. ₹55,000 -> ₹0 */}
      <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
        <Frame s="hook" surface="paper" ch={1} label="MONTH END" />
        <Sms at={-4} />
        <Drain from={12} zeroAt={w(8, 4.13)} />
        <Sticker at={w(8, 4.13)} text="10 tareekh: ZERO" top={1290} left={380} rotate={-5} tone="alert" size={58} />
      </SceneBlock>

      {/* 2. it's Rahul */}
      <SceneBlock name="rahul" from={S.rahul[0]} to={S.rahul[1]}>
        <Frame s="rahul" surface="ink" ch={2} label="KAUN HAI YEH?" wipeFrom="paper" />
        <Reveal from={S.rahul[0]}>
          <Headline surface="ink" size={150} top={340} lines={[[{ t: "Yeh", at: S.rahul[0] - 4 }, { t: "Rahul", at: w(10, 5.08), accent: true }, { t: "hai.", at: w(11, 5.32) }]]} />
          <Card at={w(12, 5.7)} surface="ink" top={560} dark>
            <div style={{ padding: "26px 34px 30px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Badge letter="R" tone="lime" size={60} />
                <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>RAHUL · SKILL WALA DOST</span>
                <div style={{ flex: 1 }} />
                <Emoji name="rocket" size={64} at={w(17, 7.08)} />
              </div>
              <Odometer value={salary} size={150} color={f >= w(18, 7.3) + 6 ? LIME : PAPER} />
              <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, opacity: 0.7 }}>per month</div>
            </div>
          </Card>
          <Sticker at={w(17, 7.08)} text="aage nikla" top={990} left={500} rotate={-4} tone="lime" size={58} />
        </Reveal>
      </SceneBlock>

      {/* 3. decision 4 */}
      <SceneBlock name="d4" from={S.d4[0]} to={S.d4[1]}>
        <Frame s="d4" surface="paper" ch={3} label="DECISION 04" wipeFrom="ink" />
        <Reveal from={S.d4[0]}>
          <Headline surface="paper" size={150} top={340} lines={[[{ t: "Decision", at: S.d4[0] - 4 }, { t: "no. 4", at: w(22, 8.72), accent: true }]]} />
          <UpRow at={w(23, 9.26)} label="Salary" tone={LIME} top={620} />
          <UpRow at={w(26, 10.91)} label="Kharcha" tone={ALERT} top={820} />
          <Sticker at={w(28, 11.39)} text="galti no. 1" top={1040} left={520} rotate={-5} tone="ink" size={54} />
        </Reveal>
      </SceneBlock>

      {/* 4. flat, bike, weekends */}
      <SceneBlock name="spend" from={S.spend[0]} to={S.spend[1]}>
        <Frame s="spend" surface="ink" ch={4} label="RAHUL KA KHARCHA" wipeFrom="paper" />
        <Upi at={w(29, 11.94)} emoji="house" to="Naya flat" amt="₹22,000" top={360} rot={-2} />
        <Upi at={w(31, 13.04)} emoji="motorcycle" to="Bike EMI" amt="₹6,500" top={600} rot={2} />
        <Upi at={w(33, 13.88)} emoji="pizza" to="Weekend dinner" amt="₹3,200" top={840} rot={-1.5} />
        <Upi at={w(35, 14.53)} emoji="pizza" to="Weekend brunch" amt="₹2,800" top={1080} rot={1.5} />
      </SceneBlock>

      {/* 5. Aman: half of every hike into SIP */}
      <SceneBlock name="aman" from={S.aman[0]} to={S.aman[1]}>
        <Frame s="aman" surface="ink" ch={5} label="AUR AMAN?" wipeFrom="ink" />
        <Reveal from={S.aman[0]}>
          <Headline surface="ink" size={150} top={340} lines={[[{ t: "Aur", at: S.aman[0] - 4 }, { t: "Aman?", at: w(38, 15.46), accent: true }]]} />
          <Card at={w(39, 15.8)} surface="ink" top={540} dark>
            <div style={{ padding: "22px 34px 26px", display: "flex", alignItems: "center", gap: 20 }}>
              <Badge letter="A" tone="lime" size={70} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2 }}>AMAN · SALARY</div>
                <Odometer value={40000 * interpolate(f, [w(40, 16.33), w(41, 16.67) + 6], [0, 1], { ...clamp, easing: ease })} size={110} color={PAPER} />
              </div>
            </div>
          </Card>
          <HikeSplit at={w(43, 17.32)} splitAt={w(46, 18.1)} top={860} />
          <Sticker at={w(48, 19.29)} text="seedha SIP" top={1150} left={80} rotate={-4} tone="lime" size={58} />
        </Reveal>
      </SceneBlock>

      {/* 6. final score */}
      <SceneBlock name="score" from={S.score[0]} to={S.score[1]}>
        <Frame s="score" surface="ink" ch={6} label="FINAL SCORE" wipeFrom="ink" />
        <Reveal from={S.score[0]}>
          <Headline surface="ink" size={150} top={340} lines={[[{ t: "Final", at: S.score[0] - 4 }, { t: "score", at: w(51, 20.19), accent: true }]]} />
          <Side at={w(52, 20.65)} left={60} letter="R" tone="ink" name="RAHUL" label="Kamaai" emoji="money-wings" />
          <Side at={w(56, 22.17)} left={540} letter="A" tone="lime" name="AMAN" label="Bachat" emoji="money-bag" />
        </Reveal>
      </SceneBlock>

      {/* 7. the lesson */}
      <SceneBlock name="lesson" from={S.lesson[0]} to={S.lesson[1]}>
        <Frame s="lesson" surface="paper" ch={7} label="SEEKH" wipeFrom="ink" />
        <Reveal from={S.lesson[0]}>
          <Headline surface="paper" size={140} top={400} lines={[[{ t: "Kamaana", at: w(60, 23.57) }], [{ t: "Rahul se.", at: w(61, 23.91), accent: true }]]} />
          <Headline surface="paper" size={140} top={800} lines={[[{ t: "Bachana", at: w(64, 25.04) }], [{ t: "Aman se.", at: w(65, 25.54), accent: true }]]} />
          <Emoji name="sparkles" size={120} at={w(65, 25.54)} style={{ position: "absolute", left: 800, top: 920 }} />
        </Reveal>
      </SceneBlock>

      {/* 8. share to that friend */}
      <SceneBlock name="share" from={S.share[0]} to={S.share[1]}>
        <Frame s="share" surface="ink" ch={8} label="TAG KARO" wipeFrom="paper" />
        <Reveal from={S.share[0]}>
          <Headline surface="ink" size={130} top={340} lines={[[{ t: "Us dost", at: S.share[0] - 4 }, { t: "ko bhejo", at: w(71, 27.54), accent: true }]]} />
          <ShareRow at={w(69, 27.09)} tapAt={w(80, 30.52)} />
          <Emoji name="eyes" size={120} at={w(74, 28.9)} style={{ position: "absolute", left: 120, top: 1050 }} />
          <Sticker at={w(77, 29.86)} text="khud ko nahi pata" top={1080} left={300} rotate={-4} tone="lime" size={56} />
        </Reveal>
      </SceneBlock>

      {/* 9. follow */}
      <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
        <Frame s="cta" surface="ink" ch={8} label="NEXT WEEK" wipeFrom="ink" />
        <Headline surface="ink" size={130} top={340} lines={[[{ t: "Agli kahani", at: S.cta[0] }], [{ t: "next week", at: w(85, 32.13), accent: true }]]} />
        <Ask at={S.cta[0] + 2} on={w(82, 31.15)} left={300} emoji="bell" word="Follow" sub="Paisa Plot" done="Following" />
      </SceneBlock>

      {/* 10. end */}
      <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
        <AbsoluteFill style={{ background: INK }} />
        <NextUp at={S.end[0]} ep="THE END" line="Nayi kahani soon." />
      </SceneBlock>
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.14 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    <Sfx at={0} name="ding" volume={0.45} />
    {[0, 1, 2, 3].map((i) => <Sfx key={i} at={12 + Math.round(((w(8, 4.13) - 12) * i) / 4)} name="click" volume={0.3} />)}
    <Sfx at={w(8, 4.13)} name="impact" volume={0.55} />
    <Sfx at={S.rahul[0]} name="whoosh" />
    <Sfx at={w(14, 6.4)} name="riser" volume={0.25} />
    <Sfx at={w(18, 7.3) + 6} name="ding" volume={0.4} />
    <Sfx at={S.d4[0]} name="whoosh" />
    <Sfx at={w(23, 9.26)} name="pop" volume={0.35} />
    <Sfx at={w(26, 10.91)} name="impact" volume={0.4} />
    <Sfx at={S.spend[0]} name="whoosh" />
    {[w(29, 11.94), w(31, 13.04), w(33, 13.88), w(35, 14.53)].map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.35} />)}
    <Sfx at={S.aman[0]} name="whoosh" />
    {[0, 4, 8].map((d) => <Sfx key={d} at={w(40, 16.33) + d} name="tick" volume={0.2} />)}
    <Sfx at={w(46, 18.1)} name="whoosh" volume={0.3} />
    <Sfx at={w(48, 19.29)} name="ding" volume={0.4} />
    <Sfx at={S.score[0]} name="whoosh" />
    <Sfx at={w(52, 20.65)} name="pop" volume={0.35} />
    <Sfx at={w(56, 22.17)} name="pop" volume={0.35} />
    <Sfx at={S.lesson[0]} name="impact" volume={0.45} />
    <Sfx at={w(64, 25.04)} name="impact" volume={0.4} />
    <Sfx at={S.share[0]} name="whoosh" />
    <Sfx at={w(80, 30.52)} name="click" volume={0.45} />
    <Sfx at={S.cta[0]} name="whoosh" />
    <Sfx at={w(82, 31.15)} name="click" volume={0.4} />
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
