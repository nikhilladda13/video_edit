// Reel "pp-s1p1": series "Do Dost, Same Salary", Part 1 of 3 (story template v3).
// Hook (one friend won every decision, then everything flipped) -> meet Aman & Rahul ->
// Decision 1 (first salary) -> Decision 2 (salary day) -> Decision 3 = "?" and Rahul overtakes ->
// debate question (phone on first salary: wrong, or enjoying life matters?) -> Part 2 card.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import { ALERT, Card, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, Odometer, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-s1p1/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-s1p1/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const END = Math.round((words[words.length - 1].end + 2.4) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const S = {
  hook: [0, w(25, 7.17)],
  intro: [w(25, 7.17), w(35, 10.82)],
  d1: [w(35, 10.82), w(61, 18.69)],
  d2: [w(61, 18.69), w(98, 29.88)],
  twist: [w(98, 29.88), w(134, 38.58)],
  ask: [w(134, 38.58), w(158, 45.38)],
  cta: [w(158, 45.41), Math.round((words[words.length - 1].end + 0.25) * 30)],
  end: [Math.round((words[words.length - 1].end + 0.25) * 30), END],
} as const;
const CH = 6;
const KEYS = /^(Aman|Rahul|salary|battees|hazaar|decision|emergency|fund|phone|EMI|paanch|investment|zero|teen|secret|galat|zaroori|comment|side|palat|Part|like|follow|miss)/i;

const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);

/** Initial badge for a character (no faces). */
const Badge: React.FC<{ letter: string; tone: "lime" | "ink"; size?: number }> = ({ letter, tone, size = 110 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: tone === "lime" ? LIME : INK, color: tone === "lime" ? INK : PAPER, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: size * 0.55 }}>{letter}</div>
);

/** AMAN n — n RAHUL scoreboard; a score bumps when it changes. */
const Score: React.FC<{ top: number; surface: Surface; a: { v: number; at: number }[]; r?: number; at: number; out?: number }> = ({ top, surface, a, r = 0, at, out }) => {
  const f = useCurrentFrame();
  if (f < at || (out !== undefined && f >= out)) return null;
  let av = 0;
  let bump = 0;
  for (const s of a) if (f >= s.at) {
    av = s.v;
    bump = interpolate(f, [s.at, s.at + 4, s.at + 10], [0, 1, 0], clamp);
  }
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease });
  const dark = surface === "ink";
  return (
    <div style={{ position: "absolute", top, left: 60, width: 900, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: dark ? "#1B1B1B" : "#FFFDF8", border: `4px solid ${dark ? PAPER : INK}`, boxShadow: `10px 10px 0 ${dark ? LIME : INK}`, borderRadius: 20, padding: "16px 34px", color: dark ? PAPER : INK }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>AMAN</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 110, lineHeight: 1, display: "flex", alignItems: "center", gap: 26 }}>
          <span data-fx="bump" style={{ display: "inline-block", color: dark ? LIME : INK, background: dark ? "transparent" : LIME, padding: "0 16px", borderRadius: 10, transform: `scale(${1 + bump * 0.1})` }}>{av}</span>
          <span style={{ opacity: 0.4 }}>—</span>
          <span>{r}</span>
        </div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>RAHUL</div>
      </div>
    </div>
  );
};

/** Two racing bars; Rahul overtakes when `flip` frame arrives. */
const Race: React.FC<{ top: number; at: number; flip: number; surface: Surface; label?: string }> = ({ top, at, flip, surface, label }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
  const fl = interpolate(f, [flip, flip + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const aman = 0.78 * k + 0.07 * fl;
  const rahul = 0.3 * k + 0.68 * fl;
  const dark = surface === "ink";
  const row = (name: string, v: number, lead: boolean, tone: string) => (
    <div style={{ marginTop: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: dark ? PAPER : INK }}>
        <span>{name}</span>
        {lead ? <span style={{ background: LIME, color: INK, padding: "0 10px" }}>AAGE</span> : null}
      </div>
      <div style={{ height: 46, marginTop: 8, border: `4px solid ${dark ? PAPER : INK}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ width: `${Math.min(100, v * 100)}%`, height: "100%", background: tone }} />
      </div>
    </div>
  );
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900 }}>
      {label ? <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: dark ? LIME : INK }}>{label}</div> : null}
      {row("AMAN", aman, aman >= rahul, dark ? PAPER : INK)}
      {row("RAHUL", rahul, rahul > aman, rahul > aman ? LIME : "#8C877C")}
    </div>
  );
};

/** A step chip in a flow row (pops in on its word). */
const Step: React.FC<{ at: number; text: string; tone: "ink" | "lime" | "alert" | "plain" }> = ({ at, text, tone }) => {
  const f = useCurrentFrame();
  if (f < at) return <span style={{ visibility: "hidden", fontFamily: DISPLAY, fontSize: 46, padding: "6px 16px" }}>{text}</span>;
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bg = tone === "ink" ? INK : tone === "lime" ? LIME : tone === "alert" ? ALERT : "transparent";
  const col = tone === "ink" ? PAPER : INK;
  return (
    <span data-fx="step" style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: 46, padding: "6px 16px", background: bg, color: col, border: `3px solid ${INK}`, borderRadius: 10, opacity: k, transform: `scale(${0.92 + 0.08 * k})`, whiteSpace: "nowrap" }}>
      {text}
    </span>
  );
};
const Arrow: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  return <span style={{ fontFamily: DISPLAY, fontSize: 46, opacity: interpolate(f, [at, at + 4], [0, 1], clamp), margin: "0 10px" }}>→</span>;
};

const Visuals: React.FC = () => {
  const f = useCurrentFrame();
  const rahulLeft = 32000 - 32000 * interpolate(f, [w(86, 26.59), w(97, 29.46)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const typed = "life bhi toh enjoy karni hai yaar...";
  const nType = Math.floor(interpolate(f, [w(153, 44.15), w(157, 45.02) + 6], [0, typed.length], clamp));
  return (
    <>
      {/* 1. hook */}
      <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
        <Frame s="hook" surface="ink" ch={1} label="PART 1 / 3" />
        <Headline surface="ink" size={170} top={350} lines={[[{ t: "Do dost.", at: -8 }], [{ t: "Same salary.", at: w(2, 0.8), accent: true }]]} />
        <Sticker at={w(4, 1.54)} text="same office" top={880} left={600} rotate={4} tone="lime" size={50} />
        <Race top={1000} at={w(9, 3.36)} flip={w(23, 6.6)} surface="ink" label="2 SAAL · HAR DECISION" />
        <Shake at={w(23, 6.6)} strength={6} frames={8}>
          <Sticker at={w(23, 6.6)} text="sab palat gaya" top={1300} left={480} rotate={-5} tone="alert" size={56} />
        </Shake>
      </SceneBlock>

      {/* 2. meet them */}
      <SceneBlock name="intro" from={S.intro[0]} to={S.intro[1]}>
        <Frame s="intro" surface="paper" ch={2} label="AMAN VS RAHUL" wipeFrom="ink" />
        <Reveal from={S.intro[0]}>
          <Headline surface="paper" size={135} top={350} lines={[[{ t: "Aman", at: w(26, 7.51) }, { t: "vs", at: w(27, 7.75) }, { t: "Rahul", at: w(28, 7.86), accent: true }]]} />
          {[
            { at: w(26, 7.51), left: 60, letter: "A", name: "AMAN", tone: "lime" as const },
            { at: w(28, 7.86), left: 540, letter: "R", name: "RAHUL", tone: "ink" as const },
          ].map((p) => (
            <Card key={p.name} at={p.at} surface="paper" top={620} left={p.left} width={420}>
              <div style={{ padding: "30px 30px 28px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Badge letter={p.letter} tone={p.tone} size={150} />
                <div style={{ fontFamily: DISPLAY, fontSize: 64, marginTop: 18 }}>{p.name}</div>
                <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, opacity: 0.6, marginTop: 4 }}>AGE 23 · PEHLI JOB</div>
                <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 26, opacity: 0.6, marginTop: 22 }}>salary / month</div>
                <Odometer value={32000 * interpolate(f, [w(33, 9.53), w(33, 9.53) + 14], [0, 1], { ...clamp, easing: ease })} size={84} color={INK} />
              </div>
            </Card>
          ))}
        </Reveal>
      </SceneBlock>

      {/* 3. decision 1 */}
      <SceneBlock name="d1" from={S.d1[0]} to={S.d1[1]}>
        <Frame s="d1" surface="ink" ch={3} label="DECISION 01" wipeFrom="paper" />
        <Reveal from={S.d1[0]}>
          <Headline surface="ink" size={150} top={350} lines={[[{ t: "Pehli", at: S.d1[0] - 4 }, { t: "salary.", at: w(39, 12.06), accent: true }]]} />
          <Card at={w(40, 12.46)} surface="ink" top={560} left={60} width={420}>
            <div style={{ padding: "26px 26px 30px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Badge letter="A" tone="lime" size={70} />
                <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>AMAN</span>
              </div>
              <div style={{ fontFamily: DISPLAY, fontSize: 70, lineHeight: 1, marginTop: 22, textTransform: "uppercase" }}>Emergency fund</div>
              <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, marginTop: 12, opacity: 0.75 }}>3 mahine ka kharcha alag</div>
              <div style={{ marginTop: 18 }}>
                <Step at={w(49, 14.66)} text="SAFE" tone="lime" />
              </div>
            </div>
          </Card>
          <Card at={w(51, 15.91)} surface="ink" top={560} left={540} width={420}>
            <div style={{ padding: "26px 26px 30px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Badge letter="R" tone="ink" size={70} />
                <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>RAHUL</span>
              </div>
              <div style={{ fontFamily: DISPLAY, fontSize: 70, lineHeight: 1, marginTop: 22, textTransform: "uppercase" }}>Naya phone</div>
              <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, marginTop: 12, opacity: 0.75 }}>pehli salary pe</div>
              <div style={{ marginTop: 18 }}>
                <Step at={w(59, 17.96)} text="EMI" tone="alert" />
              </div>
            </div>
          </Card>
          <Score top={1100} surface="ink" at={w(40, 12.46)} a={[{ v: 1, at: w(50, 15.27) }]} />
        </Reveal>
      </SceneBlock>

      {/* 4. decision 2 */}
      <SceneBlock name="d2" from={S.d2[0]} to={S.d2[1]}>
        <Frame s="d2" surface="paper" ch={4} label="DECISION 02" wipeFrom="ink" />
        <Reveal from={S.d2[0]}>
          <Headline surface="paper" size={120} top={350} lines={[[{ t: "Salary", at: S.d2[0] - 4 }, { t: "aate hi.", at: w(65, 20.09), accent: true }]]} />
          <Card at={w(67, 20.64)} surface="paper" top={560}>
            <div style={{ padding: "22px 30px 26px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Badge letter="A" tone="lime" size={60} />
                <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>AMAN · PAY YOURSELF FIRST</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", marginTop: 18 }}>
                <Step at={w(67, 20.64)} text="SALARY" tone="plain" />
                <Arrow at={w(74, 22.35)} />
                <Step at={w(74, 22.35)} text="₹5,000 INVEST" tone="lime" />
                <Arrow at={w(79, 24.22)} />
                <Step at={w(79, 24.22)} text="KHARCHA" tone="plain" />
              </div>
            </div>
          </Card>
          <Card at={w(82, 25.52)} surface="paper" top={810} dark>
            <div style={{ padding: "22px 30px 26px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Badge letter="R" tone="lime" size={60} />
                <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>RAHUL · PEHLE KHARCHA</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 }}>
                <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, opacity: 0.7 }}>mahine ke end mein bacha</div>
                <Odometer value={rahulLeft} size={84} color={f >= w(97, 29.46) ? ALERT : PAPER} />
              </div>
            </div>
          </Card>
          <Score top={1110} surface="paper" at={w(67, 20.64)} a={[{ v: 1, at: w(67, 20.64) - 30 }, { v: 2, at: w(80, 24.62) }]} />
        </Reveal>
      </SceneBlock>

      {/* 5. decision 3: the flip */}
      <SceneBlock name="twist" from={S.twist[0]} to={S.twist[1]}>
        <Frame s="twist" surface="ink" ch={5} label="DECISION 03" wipeFrom="paper" />
        <Reveal from={S.twist[0]}>
          <Headline surface="ink" size={150} top={350} lines={[[{ t: "Decision", at: w(107, 31.58) }, { t: "no. 3", at: w(109, 32.27), accent: true }]]} />
          <Score top={350} surface="ink" at={S.twist[0]} a={[{ v: 2, at: S.twist[0] - 30 }]} out={w(107, 31.58)} />
          {f >= w(111, 32.64) ? (
            <Shake at={w(112, 32.84)} strength={6} frames={8}>
              <Card at={w(111, 32.64)} surface="ink" top={560}>
                <div style={{ height: 300, display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
                  <span style={{ fontFamily: DISPLAY, fontSize: 250, lineHeight: 1 }}>?</span>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, lineHeight: 1.5 }}>
                    RAHUL NE
                    <br />
                    KYA KIYA?
                    <br />
                    <span style={{ background: LIME, padding: "0 8px" }}>PART 2</span>
                  </div>
                </div>
              </Card>
            </Shake>
          ) : null}
          <Race top={960} at={w(126, 36.06)} flip={w(130, 37.37)} surface="ink" label="3 SAAL BAAD" />
          <Sticker at={w(131, 37.73)} text="Rahul aage" top={1250} left={540} rotate={-4} tone="lime" size={56} />
        </Reveal>
      </SceneBlock>

      {/* 6. the debate */}
      <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
        <Frame s="ask" surface="paper" ch={6} label="AAPKA SIDE?" wipeFrom="ink" />
        <Reveal from={S.ask[0]}>
          <Headline surface="paper" size={130} top={350} lines={[[{ t: "Ek sawaal.", at: S.ask[0] }], [{ t: "Sach batana.", at: w(136, 39.34), accent: true }]]} />
          <Card at={w(139, 40.38)} surface="paper" top={640} left={60} width={420} dark>
            <div style={{ padding: "26px 26px 30px", minHeight: 250 }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: LIME }}>SIDE A</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 62, lineHeight: 1.05, marginTop: 14, textTransform: "uppercase" }}>Pehli salary pe phone = galat</div>
            </div>
          </Card>
          <Card at={w(146, 42.31)} surface="paper" top={640} left={540} width={420}>
            <div style={{ padding: "26px 26px 30px", minHeight: 250, background: LIME, borderRadius: 18 }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2 }}>SIDE B</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 62, lineHeight: 1.05, marginTop: 14, textTransform: "uppercase" }}>Life enjoy karna bhi zaroori</div>
            </div>
          </Card>
          <Sticker at={w(146, 42.31)} text="vs" top={760} left={455} rotate={-6} tone="alert" size={54} />
          <Card at={w(153, 44.15)} surface="paper" top={1040}>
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

      {/* 7. like + follow */}
      <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
        <Frame s="cta" surface="ink" ch={6} label="AAP BHI RAHUL THE?" wipeFrom="paper" />
        <Reveal from={S.cta[0]}>
          <Headline surface="ink" size={130} top={350} lines={[[{ t: "Aap bhi", at: S.cta[0] }], [{ t: "Rahul the?", at: w(162, 46.14), accent: true }]]} />
          <Card at={w(164, 46.62)} surface="ink" top={690}>
            <div style={{ padding: "30px 34px", display: "flex", alignItems: "center", gap: 30 }}>
              <svg width="130" height="120" viewBox="0 0 24 22">
                <path d="M12 21s-8.5-5.3-10.6-10.2C-0.1 6.2 3 1.6 7.1 1.6c2.1 0 3.8 1.1 4.9 2.8 1.1-1.7 2.8-2.8 4.9-2.8 4.1 0 7.2 4.6 5.7 9.2C20.5 15.7 12 21 12 21z" fill={f >= w(165, 46.74) ? ALERT : "none"} stroke={f >= w(165, 46.74) ? ALERT : PAPER} strokeWidth="1.6" style={{ transformOrigin: "12px 11px", transform: `scale(${1 + 0.12 * interpolate(f, [w(165, 46.74), w(165, 46.74) + 5, w(165, 46.74) + 12], [0, 1, 0], clamp)})` }} />
              </svg>
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: 84, lineHeight: 1, textTransform: "uppercase" }}>Like karo</div>
                <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 32, opacity: 0.7, marginTop: 10 }}>agar aap bhi kabhi Rahul the</div>
              </div>
            </div>
          </Card>
          <Card at={w(168, 47.39)} surface="ink" top={980}>
            <div style={{ padding: "26px 34px", display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 96, height: 96, borderRadius: "50%", background: LIME, border: `4px solid ${PAPER}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 38, color: INK }}>pp.</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 36 }}>the.paisa.plot</div>
                <div style={{ fontSize: 26, opacity: 0.65, marginTop: 4 }}>Money, but make it a story.</div>
              </div>
              {(() => {
                const on = f >= w(169, 47.58) + 4;
                return (
                  <div style={{ fontWeight: 800, fontSize: 32, padding: "14px 30px", borderRadius: 14, background: on ? "#2A2A2A" : "#2F6BFF", color: PAPER, border: on ? `2px solid ${PAPER}` : "2px solid transparent", whiteSpace: "nowrap" }}>
                    {on ? "Following ✓" : "Follow"}
                  </div>
                );
              })()}
            </div>
          </Card>
          <Sticker at={w(176, 49.47)} text="warna secret miss" top={1250} left={430} rotate={-4} tone="lime" size={50} />
        </Reveal>
      </SceneBlock>

      {/* 8. part 2 */}
      <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
        <AbsoluteFill style={{ background: INK }} />
        <NextUp at={S.end[0]} ep="PART 2" line="Rahul ka secret." />
      </SceneBlock>
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.14 * Math.min(1, f / 10) * Math.min(1, Math.max(0, (END - f) / 30)) * (f > w(130, 37.37) - 12 && f < w(130, 37.37) + 4 ? 0.3 : 1)} />
    <Sfx at={0} name="impact" volume={0.4} />
    <Sfx at={w(2, 0.8)} name="pop" volume={0.35} />
    <Sfx at={w(4, 1.54)} name="pop" />
    <Sfx at={w(9, 3.36)} name="whoosh" volume={0.3} />
    <Sfx at={w(23, 6.6)} name="boom" volume={0.55} />
    <Sfx at={S.intro[0]} name="whoosh" />
    <Sfx at={w(26, 7.51)} name="pop" volume={0.35} />
    <Sfx at={w(28, 7.86)} name="pop" volume={0.35} />
    {[0, 4, 8, 12].map((d) => <Sfx key={d} at={w(33, 9.53) + d} name="tick" volume={0.22} />)}
    <Sfx at={S.d1[0]} name="whoosh" />
    <Sfx at={w(40, 12.46)} name="pop" volume={0.35} />
    <Sfx at={w(50, 15.27)} name="ding" volume={0.45} />
    <Sfx at={w(51, 15.91)} name="pop" volume={0.35} />
    <Sfx at={w(59, 17.96)} name="impact" volume={0.35} />
    <Sfx at={S.d2[0]} name="whoosh" />
    <Sfx at={w(74, 22.35)} name="pop" volume={0.35} />
    <Sfx at={w(80, 24.62)} name="ding" volume={0.45} />
    {[0, 6, 12, 18, 24, 30, 36, 42].map((d) => <Sfx key={d} at={w(86, 26.59) + d} name="tick" volume={0.2} />)}
    <Sfx at={w(97, 29.46)} name="impact" volume={0.5} />
    <Sfx at={S.twist[0]} name="whoosh" />
    <Sfx at={w(107, 31.58) - 20} name="riser" volume={0.35} />
    <Sfx at={w(112, 32.84)} name="boom" volume={0.6} />
    <Sfx at={w(119, 34.53)} name="heartbeat" volume={0.55} />
    <Sfx at={w(130, 37.37)} name="impact" volume={0.55} />
    <Sfx at={w(131, 37.73)} name="pop" />
    <Sfx at={S.ask[0]} name="whoosh" />
    <Sfx at={w(139, 40.38)} name="pop" volume={0.35} />
    <Sfx at={w(146, 42.31)} name="pop" volume={0.35} />
    {[0, 4, 8, 12, 16, 20].map((d) => <Sfx key={d} at={w(153, 44.15) + d} name="tick" volume={0.15} />)}
    <Sfx at={S.cta[0]} name="whoosh" />
    <Sfx at={w(165, 46.74)} name="pop" volume={0.35} />
    <Sfx at={w(169, 47.58) + 4} name="click" volume={0.45} />
    <Sfx at={w(176, 49.47)} name="pop" volume={0.3} />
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
