// Reel "pp-lock": "EMI late, phone lock?" RBI loan-recovery directions, in force 1 Jan 2027
// (Business Standard 16 Aug 2026; Ventura 11 Aug 2026). Hook question + pause -> answer at once ("Haan... par") ->
// only the financed phone -> 30 days partial / 60 days full -> calls, SMS, emergency always on ->
// unlock in 1 hour or up to ₹250/hour -> calls 8-7, no photos on social media -> share -> follow.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import { ALERT, Card, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, Odometer, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { Ask } from "../../paisaplot/Story";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-lock/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-lock/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.8) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
const PAUSE = Math.round(3.9 * 30);

const S = {
  hook: [0, w(14, 4.83)],
  yes: [w(14, 4.83), w(24, 8.84)],
  only: [w(24, 8.84), w(33, 11.5)],
  days: [w(33, 11.5), w(43, 15.84)],
  always: [w(43, 15.84), w(52, 20.16)],
  hour: [w(52, 20.16), w(66, 25.44)],
  agent: [w(66, 25.44), w(82, 31.0)],
  share: [w(82, 31.0), w(93, 33.7)],
  cta: [w(93, 33.7), Math.round((LAST + 0.3) * 30)],
  end: [Math.round((LAST + 0.3) * 30), END],
} as const;
const CH = 8;
const KEYS = /^(EMI|late|phone|lock|bank|haan|january|RBI|niyamon|loan|khareeda|tees|saath|thoda|poora|incoming|call|SMS|emergency|band|paisa|ghante|chalu|₹250|recovery|subah|shaam|social|photo|mana|dost|bhejo|follow|asli)/i;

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

/** Phone lock screen that slams shut. */
const LockPhone: React.FC<{ lockAt: number; top: number }> = ({ lockAt, top }) => {
  const f = useCurrentFrame();
  const locked = f >= lockAt;
  const k = interpolate(f, [lockAt, lockAt + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.5)) });
  const dim = interpolate(f, [lockAt, lockAt + 8], [0, 1], clamp);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 290, width: 500, height: 640, borderRadius: 70, background: "#2A2A2E", border: `10px solid ${PAPER}`, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 18, left: 175, width: 130, height: 34, borderRadius: 20, background: INK }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(160deg, #3B5BDB, #7048E8)`, opacity: 1 - 0.75 * dim }} />
      <div style={{ position: "absolute", top: 80, width: "100%", textAlign: "center", fontFamily: UI, fontWeight: 300, fontSize: 120, color: PAPER }}>9:41</div>
      <Shake at={lockAt} strength={14} frames={10}>
        <div style={{ position: "absolute", top: 250, width: 480, display: "flex", justifyContent: "center" }}>
          {locked ? <Img src={staticFile("emoji/locked.png")} style={{ width: 190, height: 190, transform: `scale(${0.4 + 0.6 * k})` }} /> : null}
        </div>
      </Shake>
      {locked ? (
        <div style={{ position: "absolute", left: 30, right: 30, top: 470, background: ALERT, color: INK, borderRadius: 22, padding: "16px 18px", fontFamily: DISPLAY, fontSize: 52, textAlign: "center", transform: `scale(${k})` }}>EMI OVERDUE</div>
      ) : null}
    </div>
  );
};

/** Day track: 0 -> 30 -> 60 with lock stages. */
const DayTrack: React.FC<{ at: number; p30: number; p60: number; top: number }> = ({ at, p30, p60, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const fill = interpolate(f, [p30 - 10, p30, p60 - 10, p60], [0, 0.5, 0.5, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const Stage: React.FC<{ on: number; x: number; day: string; label: string; tone: string }> = ({ on, x, day, label, tone }) => {
    const k = fadeUp(f, on);
    return (
      <div style={{ position: "absolute", left: x, top: 150, width: 380, marginLeft: -190, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>
        <Img src={staticFile("emoji/locked.png")} style={{ width: 100, height: 100, opacity: tone === ALERT ? 1 : 0.65 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 84, color: PAPER, lineHeight: 1 }}>{day}</div>
        <div style={{ display: "inline-block", marginTop: 8, fontFamily: DISPLAY, fontSize: 52, background: tone, color: INK, padding: "2px 18px", borderRadius: 12, textTransform: "uppercase" }}>{label}</div>
      </div>
    );
  };
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, height: 560, opacity: fadeUp(f, at) }}>
      <div style={{ position: "absolute", top: 60, left: 0, width: 900, height: 40, borderRadius: 20, background: "rgba(242,238,228,0.15)" }}>
        <div style={{ width: `${fill * 100}%`, height: "100%", borderRadius: 20, background: `linear-gradient(90deg, ${LIME}, ${ALERT})` }} />
      </div>
      <div style={{ position: "absolute", top: 0, left: 0, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: PAPER }}>EMI LATE · DIN</div>
      <Stage on={p30} x={230} day="30 din" label="thoda lock" tone={LIME} />
      <Stage on={p60} x={680} day="60 din" label="poora lock" tone={ALERT} />
    </div>
  );
};

/** "Always on" chip. */
const OnChip: React.FC<{ at: number; top: number; emoji: string; label: string }> = ({ at, top, emoji, label }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, display: "flex", alignItems: "center", gap: 26, background: INK, color: PAPER, borderRadius: 26, padding: "18px 30px", boxShadow: `10px 10px 0 ${LIME}`, opacity: k, transform: `translateX(${(1 - k) * 80}px)` }}>
      <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 96, height: 96 }} />
      <span style={{ flex: 1, fontFamily: DISPLAY, fontSize: 76, textTransform: "uppercase" }}>{label}</span>
      <span style={{ fontFamily: DISPLAY, fontSize: 48, background: LIME, color: INK, borderRadius: 12, padding: "4px 16px" }}>ON ✓</span>
    </div>
  );
};

/** Unlock timer: counts 60:00 down, then the ₹250/hour penalty card. */
const Timer: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const mins = Math.round(interpolate(f, [at, at + 40], [60, 0], clamp));
  return (
    <Card at={at} surface="ink" top={top} dark>
      <div style={{ padding: "24px 34px", display: "flex", alignItems: "center", gap: 26 }}>
        <Img src={staticFile("emoji/stopwatch.png")} style={{ width: 120, height: 120 }} />
        <div>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, opacity: 0.7 }}>PAISA BHARA → UNLOCK</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 130, lineHeight: 1, color: mins === 0 ? LIME : PAPER }}>{mins === 0 ? "1 GHANTA" : `${String(mins).padStart(2, "0")}:00`}</div>
        </div>
      </div>
    </Card>
  );
};

const Penalty: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, textAlign: "center", opacity: k, transform: `scale(${1.3 - 0.3 * k}) rotate(${-3 * k}deg)` }}>
      <Shake at={at} strength={10} frames={8}>
        <div style={{ display: "inline-block", background: LIME, border: `6px solid ${INK}`, boxShadow: `12px 12px 0 ${ALERT}`, borderRadius: 22, padding: "10px 34px 16px" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: INK }}>WARNA BANK DEGA</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, justifyContent: "center" }}>
            <Odometer value={250 * interpolate(f, [at, at + 12], [0.2, 1], clamp)} size={140} color={INK} step={10} />
            <span style={{ fontFamily: DISPLAY, fontSize: 60, color: INK }}>/ GHANTA TAK</span>
          </div>
        </div>
      </Shake>
    </div>
  );
};

/** Recovery-agent rule cards. */
const RuleCard: React.FC<{ at: number; top: number; emoji: string; title: string; sub: string; ban?: number }> = ({ at, top, emoji, title, sub, ban }) => {
  const f = useCurrentFrame();
  const banned = ban !== undefined && f >= ban;
  const b = ban !== undefined ? interpolate(f, [ban, ban + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) }) : 0;
  return (
    <Card at={at} surface="paper" top={top} dark>
      <div style={{ padding: "22px 30px", display: "flex", alignItems: "center", gap: 24, position: "relative" }}>
        <div style={{ position: "relative", width: 110, height: 110 }}>
          <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 110, height: 110 }} />
          {banned ? <Img src={staticFile("emoji/prohibited.png")} style={{ position: "absolute", inset: 0, width: 110, height: 110, transform: `scale(${b})` }} /> : null}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 70, lineHeight: 1.02, textTransform: "uppercase" }}>{title}</div>
          <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, opacity: 0.7, marginTop: 4 }}>{sub}</div>
        </div>
        {banned ? <div style={{ fontFamily: DISPLAY, fontSize: 56, background: ALERT, color: INK, borderRadius: 12, padding: "4px 16px", transform: `scale(${b})` }}>MANA</div> : null}
      </div>
    </Card>
  );
};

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
          <Img src={staticFile("emoji/mobile-phone.png")} style={{ width: 64, height: 64 }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 40, fontFamily: UI }}>EMI wala phone dost</div>
          <div style={{ fontSize: 28, fontFamily: UI, opacity: 0.6 }}>yeh rule pata hona chahiye</div>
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
    {/* 1. phone locked? + pause */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="EMI ALERT" />
      <Headline surface="ink" size={180} top={330} lines={[[{ t: "Phone", at: -12 }, { t: "lock?", at: -12, accent: true }]]} />
      <LockPhone lockAt={w(5, 1.77)} top={560} />
      <Sticker at={PAUSE} text="legal hai? 👇" top={1235} left={300} rotate={-4} tone="lime" size={68} />
    </SceneBlock>

    {/* 2. yes, but */}
    <SceneBlock name="yes" from={S.yes[0]} to={S.yes[1]}>
      <Frame s="yes" surface="paper" ch={2} label="RBI KE NIYAM" wipeFrom="ink" />
      <Reveal from={S.yes[0]}>
        <Headline surface="paper" size={200} top={360} lines={[[{ t: "Haan…", at: S.yes[0] - 2 }], [{ t: "par", at: w(15, 5.68), accent: true }]]} />
        <Sticker at={w(16, 6.1)} text="1 JAN 2027 SE" top={850} left={80} rotate={-4} tone="alert" size={76} />
        <Sticker at={w(20, 7.47)} text="sirf RBI ke niyam" top={1010} left={330} rotate={3} tone="ink" size={60} />
      </Reveal>
    </SceneBlock>

    {/* 3. only the financed phone */}
    <SceneBlock name="only" from={S.only[0]} to={S.only[1]}>
      <Frame s="only" surface="ink" ch={3} label="NIYAM 1" wipeFrom="paper" />
      <Reveal from={S.only[0]}>
        <Headline surface="ink" size={140} top={340} lines={[[{ t: "Sirf", at: S.only[0] - 4 }, { t: "wahi phone", at: w(27, 9.97), accent: true }]]} />
        <Card at={w(27, 9.97)} surface="ink" top={600} dark>
          <div style={{ padding: "26px 34px", display: "flex", alignItems: "center", gap: 24 }}>
            <Emoji name="mobile-phone" size={110} />
            <div style={{ flex: 1, fontFamily: DISPLAY, fontSize: 64, lineHeight: 1.05, textTransform: "uppercase" }}>Loan se <span style={{ color: LIME }}>khareeda</span> phone</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 52, background: LIME, color: INK, borderRadius: 12, padding: "4px 14px" }}>LOCK ✓</div>
          </div>
        </Card>
        <Card at={w(31, 10.93)} surface="ink" top={860} dark>
          <div style={{ padding: "26px 34px", display: "flex", alignItems: "center", gap: 24 }}>
            <Emoji name="money-bag" size={110} />
            <div style={{ flex: 1, fontFamily: DISPLAY, fontSize: 64, lineHeight: 1.05, textTransform: "uppercase" }}>Doosra loan → tumhara phone</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 52, background: ALERT, color: INK, borderRadius: 12, padding: "4px 14px" }}>NO ✕</div>
          </div>
        </Card>
      </Reveal>
    </SceneBlock>

    {/* 4. 30 / 60 days */}
    <SceneBlock name="days" from={S.days[0]} to={S.days[1]}>
      <Frame s="days" surface="ink" ch={4} label="NIYAM 2" wipeFrom="ink" />
      <Reveal from={S.days[0]}>
        <Headline surface="ink" size={150} top={340} lines={[[{ t: "Kab", at: S.days[0] - 4 }, { t: "lock?", at: w(34, 11.75), accent: true }]]} />
        <DayTrack at={S.days[0] + 2} p30={w(37, 12.71)} p60={w(41, 14.61)} top={580} />
      </Reveal>
    </SceneBlock>

    {/* 5. always on */}
    <SceneBlock name="always" from={S.always[0]} to={S.always[1]}>
      <Frame s="always" surface="paper" ch={5} label="NIYAM 3" wipeFrom="ink" />
      <Reveal from={S.always[0]}>
        <Headline surface="paper" size={120} top={340} lines={[[{ t: "Kabhi", at: S.always[0] - 2 }, { t: "band nahi", at: w(50, 19.48), accent: true }]]} />
        <OnChip at={w(44, 15.95)} top={600} emoji="telephone-receiver" label="Incoming call" />
        <OnChip at={w(46, 17.39)} top={790} emoji="speech-balloon" label="SMS" />
        <OnChip at={w(48, 18.18)} top={980} emoji="sos-button" label="Emergency" />
      </Reveal>
    </SceneBlock>

    {/* 6. unlock in 1 hour or ₹250/hour */}
    <SceneBlock name="hour" from={S.hour[0]} to={S.hour[1]}>
      <Frame s="hour" surface="ink" ch={6} label="NIYAM 4" wipeFrom="paper" />
      <Reveal from={S.hour[0]}>
        <Headline surface="ink" size={150} top={340} lines={[[{ t: "Paisa", at: S.hour[0] - 2 }, { t: "bhara?", at: w(53, 20.44), accent: true }]]} />
        <Timer at={w(54, 20.97)} top={560} />
        <Penalty at={w(63, 24.33)} top={900} />
      </Reveal>
    </SceneBlock>

    {/* 7. recovery agents */}
    <SceneBlock name="agent" from={S.agent[0]} to={S.agent[1]}>
      <Frame s="agent" surface="paper" ch={7} label="RECOVERY AGENT" wipeFrom="ink" />
      <Reveal from={S.agent[0]}>
        <Headline surface="paper" size={120} top={340} lines={[[{ t: "Recovery", at: S.agent[0] - 2 }, { t: "agent", at: w(67, 25.81), accent: true }]]} />
        <RuleCard at={w(68, 26.25)} top={600} emoji="alarm-clock" title="Call: 8 AM – 7 PM" sub="sirf itne time" />
        <RuleCard at={w(75, 28.42)} top={850} emoji="camera-with-flash" title="Social media pe photo" sub="tumhari details, video, audio" ban={w(80, 30.03)} />
      </Reveal>
    </SceneBlock>

    {/* 8. share */}
    <SceneBlock name="share" from={S.share[0]} to={S.share[1]}>
      <Frame s="share" surface="ink" ch={8} label="BHEJO" wipeFrom="paper" />
      <Reveal from={S.share[0]}>
        <Headline surface="ink" size={130} top={340} lines={[[{ t: "Us dost", at: S.share[0] - 4 }, { t: "ko bhejo", at: w(85, 31.47), accent: true }]]} />
        <ShareRow at={w(86, 32.03)} tapAt={w(92, 33.47)} />
      </Reveal>
    </SceneBlock>

    {/* 9. follow */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={8} label="PAISA PLOT" wipeFrom="ink" />
      <Headline surface="ink" size={130} top={340} lines={[[{ t: "Har kahani", at: S.cta[0] }], [{ t: "asli.", at: w(100, 35.79), accent: true }]]} />
      <Ask at={S.cta[0] + 2} on={w(94, 33.98)} left={300} emoji="bell" word="Follow" sub="Paisa Plot" done="Following" />
      <div style={{ position: "absolute", top: 1220, left: 60, width: 900, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: PAPER, opacity: 0.55 }}>
        Source: RBI recovery directions, in force 1 Jan 2027 (Business Standard, Ventura)
      </div>
    </SceneBlock>

    {/* 10. end */}
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
      <AbsoluteFill style={{ background: INK }} />
      <NextUp at={S.end[0]} ep="PAISA PLOT" line="Kal: next kahani." />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.14 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    <Sfx at={0} name="ding" volume={0.4} />
    <Sfx at={w(5, 1.77)} name="impact" volume={0.55} />
    <Sfx at={PAUSE} name="heartbeat" volume={0.5} />
    <Sfx at={S.yes[0]} name="whoosh" />
    <Sfx at={w(16, 6.1)} name="impact" volume={0.4} />
    <Sfx at={S.only[0]} name="whoosh" />
    <Sfx at={w(27, 9.97)} name="pop" volume={0.35} />
    <Sfx at={w(31, 10.93)} name="glitch" volume={0.3} />
    <Sfx at={S.days[0]} name="whoosh" />
    <Sfx at={w(37, 12.71)} name="click" volume={0.4} />
    <Sfx at={w(41, 14.61)} name="impact" volume={0.45} />
    <Sfx at={S.always[0]} name="whoosh" />
    {[w(44, 15.95), w(46, 17.39), w(48, 18.18)].map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.35} />)}
    <Sfx at={S.hour[0]} name="whoosh" />
    {[0, 8, 16, 24, 32].map((d) => <Sfx key={d} at={w(54, 20.97) + d} name="tick" volume={0.2} />)}
    <Sfx at={w(54, 20.97) + 40} name="ding" volume={0.4} />
    <Sfx at={w(63, 24.33)} name="boom" volume={0.45} />
    <Sfx at={S.agent[0]} name="whoosh" />
    <Sfx at={w(68, 26.25)} name="pop" volume={0.35} />
    <Sfx at={w(80, 30.03)} name="impact" volume={0.45} />
    <Sfx at={S.share[0]} name="whoosh" />
    <Sfx at={w(92, 33.47)} name="click" volume={0.45} />
    <Sfx at={S.cta[0]} name="whoosh" />
    <Sfx at={w(94, 33.98)} name="click" volume={0.4} />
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
