// Reel "pp-ep01": Paisa Plot EP 01, story template v3 (paper / ink, lime accent).
// Open loop (11:47 PM, ₹800, a message) -> real rewind (the scenes replay backwards) ->
// salary drains on a rolling counter -> KHATAM -> the loan message, he clicks -> comment CTA -> EP 02.
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Freeze,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import {
  ALERT,
  Card,
  Chip,
  Headline,
  INK,
  LIME,
  MONO,
  NextUp,
  Odometer,
  PAPER,
  PlotFrame,
  Reveal,
  Sticker,
  VHS,
  DISPLAY,
  UI,
  type Surface,
} from "../../paisaplot/Plot";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-ep01/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-ep01/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const END = Math.round((words[words.length - 1].end + 1.3) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const R0 = Math.round(7.4 * 30); // rewind starts (after "...barbaad kar diye.")
const S = {
  open: [0, w(14, 4.45)],
  msg: [w(14, 4.45), R0],
  rewind: [R0, w(35, 10.3)],
  salary: [w(35, 10.3), w(59, 18.69)],
  khatam: [w(59, 18.69), w(64, 21.23)],
  offer: [w(64, 21.23), w(84, 26.61)],
  cta: [w(84, 26.61), w(93, 29.05)],
  end: [w(93, 29.05), END],
} as const;
const CH = 6;
const KEYS =
  /^(11:47|₹?\d|aath|sau|message|barbaad|salary|battees|hazaar|kiraya|EMI|Swiggy|khatam|loan|lakh|click|comment|Rohan|episode)/i;

const Frame: React.FC<{
  s: keyof typeof S;
  surface: Surface;
  ch: number;
  label: string;
  wipeFrom?: Surface;
}> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame
    surface={surface}
    chapter={ch}
    chapters={CH}
    label={label}
    from={S[s][0]}
    total={S[s][1] - S[s][0]}
    wipeFrom={wipeFrom}
  />
);

const Row: React.FC<{ at: number; label: string; amount: string }> = ({
  at,
  label,
  amount,
}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 6], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.8)),
  });
  return (
    <div
      data-fx="row"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 0",
        borderTop: `3px dashed rgba(18,18,18,0.15)`,
        opacity: Math.min(1, k * 2),
        transform: `translateX(${(1 - Math.min(1, k)) * 60}px)`,
      }}
    >
      <span style={{ fontFamily: UI, fontWeight: 700, fontSize: 40 }}>
        {label}
      </span>
      <span
        data-fx="pop"
        style={{
          fontFamily: DISPLAY,
          fontSize: 52,
          background: INK,
          color: PAPER,
          padding: "0 14px",
          borderRadius: 8,
          transform: `scale(${k})`,
        }}
      >
        {amount}
      </span>
    </div>
  );
};

/** All picture, no sound (so the rewind can replay it). */
const Visuals: React.FC<{ replay?: boolean }> = ({ replay }) => {
  const f = useCurrentFrame();
  // salary balance
  const steps = [
    { at: w(39, 11.96), amt: 11000 },
    { at: w(42, 13.16), amt: 8000 },
    { at: w(46, 14.5), amt: 4500 },
    { at: w(52, 16.54), amt: 7700 },
  ];
  let bal =
    32000 *
    interpolate(f, [w(37, 11.04), w(37, 11.04) + 12], [0, 1], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });
  for (const st of steps)
    bal -=
      st.amt *
      interpolate(f, [st.at, st.at + 10], [0, 1], {
        ...clamp,
        easing: Easing.out(Easing.cubic),
      });
  const day =
    f < steps[1].at ? 1 : f < steps[2].at ? 2 : f < steps[3].at ? 3 : 5;
  // hook balance crash 32,000 -> 800
  const hookBal =
    32000 -
    31200 *
      interpolate(f, [w(5, 1.88), w(10, 3.16)], [0, 1], {
        ...clamp,
        easing: Easing.inOut(Easing.cubic),
      });
  // comment typing
  const typed = "main toh click nahi karta...";
  const nType = Math.floor(
    interpolate(f, [w(90, 28.16), w(92, 28.56) + 8], [0, typed.length], clamp),
  );
  const tapAt = w(81, 25.77);
  return (
    <>
      {/* 1. cold open */}
      <SceneBlock name="open" from={S.open[0]} to={S.open[1]}>
        <Frame s="open" surface="ink" ch={1} label="11:47 PM" />
        <Headline
          surface="ink"
          size={190}
          top={350}
          lines={[
            [{ t: "Raat ke", at: -8 }],
            [{ t: "11:47.", at: -8, accent: true }],
          ]}
        />
        <Card at={w(4, 1.52)} surface="ink" top={800}>
          <div style={{ padding: "30px 40px 34px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: 2,
                opacity: 0.6,
              }}
            >
              <span>SAVINGS A/C · ROHAN</span>
              <span>●●●● 4821</span>
            </div>
            <div
              style={{
                fontWeight: 700,
                fontSize: 30,
                marginTop: 24,
                opacity: 0.7,
              }}
            >
              Available balance
            </div>
            <Odometer
              value={hookBal}
              size={170}
              color={hookBal < 5000 ? ALERT : INK}
            />
          </div>
        </Card>
        <Sticker
          at={w(11, 3.31)}
          text="sirf ₹800 bache"
          top={1170}
          left={470}
          rotate={-5}
          tone="lime"
          size={54}
        />
      </SceneBlock>

      {/* 2. the message */}
      <SceneBlock name="msg" from={S.msg[0]} to={S.msg[1]}>
        <Frame s="msg" surface="ink" ch={2} label="EK MESSAGE" />
        <Headline
          surface="ink"
          size={150}
          top={350}
          lines={[
            [{ t: "Aur tabhi", at: S.msg[0] - 6 }],
            [{ t: "ek message.", at: w(15, 4.65), accent: true }],
          ]}
        />
        <Card at={w(15, 4.65)} surface="ink" top={720}>
          <div style={{ padding: "26px 34px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: 2,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: LIME,
                  border: `3px solid ${INK}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: DISPLAY,
                  fontSize: 28,
                }}
              >
                ₹
              </div>
              <span style={{ flex: 1 }}>QUICKLOAN</span>
              <span style={{ opacity: 0.5 }}>11:47 PM</span>
            </div>
            <div style={{ fontWeight: 800, fontSize: 42, marginTop: 16 }}>
              Congratulations Rohan!
            </div>
            <div style={{ fontSize: 34, marginTop: 6, lineHeight: 1.3 }}>
              Aapke liye{" "}
              <span style={{ filter: "blur(9px)" }}>
                ₹2,00,000 pre-approved loan ready hai
              </span>
            </div>
          </div>
        </Card>
        <Headline
          surface="ink"
          size={120}
          top={1060}
          lines={[
            [
              { t: "3 mahine", at: w(19, 6.22), accent: true },
              { t: "barbaad.", at: w(21, 6.85) },
            ],
          ]}
        />
      </SceneBlock>

      {/* 3. rewind: the last 7 seconds play backwards */}
      {!replay ? (
        <SceneBlock name="rewind" from={S.rewind[0]} to={S.rewind[1]}>
          <AbsoluteFill style={{ zIndex: 0, isolation: "isolate" }}>
            <Freeze
              frame={Math.max(
                0,
                Math.round(
                  interpolate(
                    f,
                    [S.rewind[0], S.rewind[1] - 4],
                    [S.rewind[0] - 1, 0],
                    { ...clamp, easing: Easing.in(Easing.quad) },
                  ),
                ),
              )}
            >
              <Visuals replay />
            </Freeze>
          </AbsoluteFill>
          <VHS
            from={S.rewind[0]}
            to={S.rewind[1]}
            label="5 din peeche"
            labelAt={w(30, 8.96)}
          />
        </SceneBlock>
      ) : null}

      {/* 4. salary drains */}
      <SceneBlock name="salary" from={S.salary[0]} to={S.salary[1]}>
        <Frame
          s="salary"
          surface="paper"
          ch={3}
          label="PEHLI SALARY"
          wipeFrom="ink"
        />
        <Reveal from={S.salary[0]}>
          <Headline
            surface="paper"
            size={140}
            top={350}
            lines={[
              [
                { t: "Pehli", at: S.salary[0] },
                { t: "salary.", at: w(36, 10.58), accent: true },
              ],
            ]}
          />
          <Card at={S.salary[0] + 4} surface="paper" top={540}>
            <div style={{ padding: "26px 40px 20px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: MONO,
                  fontWeight: 800,
                  fontSize: 26,
                  letterSpacing: 2,
                }}
              >
                <span>BALANCE</span>
                <span
                  style={{ background: INK, color: LIME, padding: "0 10px" }}
                >
                  DIN {day}
                </span>
              </div>
              <Odometer
                value={bal}
                size={160}
                color={bal < 5000 && f > steps[3].at ? ALERT : INK}
              />
              <div
                style={{
                  height: 14,
                  border: `3px solid ${INK}`,
                  borderRadius: 8,
                  overflow: "hidden",
                  margin: "6px 0 12px",
                }}
              >
                <div
                  style={{
                    width: `${Math.max(0, Math.min(100, (bal / 32000) * 100))}%`,
                    height: "100%",
                    background: bal < 5000 ? ALERT : LIME,
                  }}
                />
              </div>
              <Row at={steps[0].at} label="Kiraya" amount="−₹11,000" />
              <Row at={steps[1].at} label="Ghar bheje" amount="−₹8,000" />
              <Row at={steps[2].at} label="Phone EMI" amount="−₹4,500" />
              <Row at={steps[3].at} label="Party + Swiggy" amount="−₹7,700" />
            </div>
          </Card>
        </Reveal>
      </SceneBlock>

      {/* 5. KHATAM */}
      <SceneBlock name="khatam" from={S.khatam[0]} to={S.khatam[1]}>
        <Frame
          s="khatam"
          surface="ink"
          ch={4}
          label="5 DIN BAAD"
          wipeFrom="paper"
        />
        <Reveal from={S.khatam[0]}>
          <Shake at={w(63, 20.64)} strength={22} frames={12}>
            <Headline
              surface="ink"
              size={170}
              top={360}
              lines={[
                [{ t: "5 din.", at: S.khatam[0] }],
                [{ t: "₹32,000.", at: w(61, 19.34), accent: true }],
              ]}
            />
            {f >= w(63, 20.64) ? (
              <div
                style={{
                  position: "absolute",
                  top: 560,
                  left: 50,
                  height: 16,
                  width:
                    640 *
                    interpolate(
                      f,
                      [w(63, 20.64), w(63, 20.64) + 5],
                      [0, 1],
                      clamp,
                    ),
                  background: ALERT,
                  transform: "rotate(-4deg)",
                  transformOrigin: "left",
                }}
              />
            ) : null}
            <Headline
              surface="ink"
              size={250}
              top={820}
              lines={[[{ t: "Khatam.", at: w(63, 20.64) }]]}
            />
          </Shake>
          {f >= w(63, 20.64) ? (
            <AbsoluteFill
              style={{
                background: "#fff",
                opacity: interpolate(
                  f,
                  [w(63, 20.64), w(63, 20.64) + 5],
                  [0.7, 0],
                  clamp,
                ),
              }}
            />
          ) : null}
        </Reveal>
      </SceneBlock>

      {/* 6. the loan, the click */}
      <SceneBlock name="offer" from={S.offer[0]} to={S.offer[1]}>
        <Frame
          s="offer"
          surface="paper"
          ch={5}
          label="WOH MESSAGE"
          wipeFrom="ink"
        />
        <Reveal from={S.offer[0]}>
          <Headline
            surface="paper"
            size={140}
            top={350}
            lines={[
              [{ t: "Aur phir", at: S.offer[0] }],
              [{ t: "woh message.", at: w(66, 21.62), accent: true }],
            ]}
          />
          <Card at={w(68, 22.34)} surface="paper" top={700} dark>
            <div style={{ padding: "28px 36px 32px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontFamily: MONO,
                  fontWeight: 700,
                  fontSize: 24,
                  letterSpacing: 2,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: LIME,
                    color: INK,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: DISPLAY,
                    fontSize: 28,
                  }}
                >
                  ₹
                </div>
                <span style={{ flex: 1 }}>QUICKLOAN</span>
                <span style={{ opacity: 0.5 }}>now</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 46, marginTop: 16 }}>
                Badhaai ho Rohan!
              </div>
              <div
                style={{
                  fontSize: 36,
                  marginTop: 6,
                  lineHeight: 1.3,
                  opacity: 0.9,
                }}
              >
                ₹2,00,000 ka loan ready. Bas 1 click door.
              </div>
              <div style={{ position: "relative", marginTop: 26 }}>
                <div
                  style={{
                    textAlign: "center",
                    background: f >= tapAt ? "#B5D92F" : LIME,
                    color: INK,
                    fontFamily: DISPLAY,
                    fontSize: 48,
                    letterSpacing: 2,
                    padding: "14px 0",
                    borderRadius: 14,
                    border: `4px solid ${PAPER}`,
                    transform: `scale(${interpolate(f, [tapAt, tapAt + 3, tapAt + 8], [1, 0.92, 1], clamp)})`,
                  }}
                >
                  CLAIM NOW →
                </div>
                {f >= tapAt - 12 && f < tapAt + 10 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 560,
                      top: interpolate(f, [tapAt - 12, tapAt], [150, 26], {
                        ...clamp,
                        easing: Easing.out(Easing.cubic),
                      }),
                      width: 74,
                      height: 74,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.6)",
                      border: "5px solid #fff",
                      transform: `scale(${f >= tapAt ? interpolate(f, [tapAt, tapAt + 10], [1, 2], clamp) : 1})`,
                      opacity:
                        f >= tapAt
                          ? interpolate(f, [tapAt, tapAt + 10], [1, 0], clamp)
                          : 1,
                    }}
                  />
                ) : null}
              </div>
            </div>
          </Card>
          <Sticker
            at={w(72, 23.45)}
            text="₹2,00,000 · 1 click"
            top={1150}
            left={70}
            rotate={-4}
            tone="lime"
            size={50}
          />
          <Sticker
            at={w(83, 26.18)}
            text="Clicked."
            top={1150}
            left={640}
            rotate={5}
            tone="alert"
            size={50}
          />
        </Reveal>
      </SceneBlock>

      {/* 7. your turn */}
      <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
        <Frame
          s="cta"
          surface="ink"
          ch={6}
          label="AAPKI BAARI"
          wipeFrom="paper"
        />
        <Reveal from={S.cta[0]}>
          <Headline
            surface="ink"
            size={160}
            top={350}
            lines={[
              [{ t: "Aap Rohan", at: S.cta[0] }],
              [{ t: "hote toh?", at: w(86, 27.06), accent: true }],
            ]}
          />
          <Card at={w(88, 27.57)} surface="ink" top={760}>
            <div style={{ padding: "24px 34px 30px" }}>
              <div
                style={{ fontWeight: 800, fontSize: 34, textAlign: "center" }}
              >
                Comments
              </div>
              <div
                style={{
                  height: 2,
                  background: INK,
                  opacity: 0.12,
                  margin: "18px 0",
                }}
              />
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: LIME,
                    border: `3px solid ${INK}`,
                  }}
                />
                <div
                  style={{
                    flex: 1,
                    border: `3px solid ${INK}`,
                    borderRadius: 40,
                    padding: "14px 22px",
                    fontSize: 34,
                    color: nType ? INK : "rgba(18,18,18,0.4)",
                  }}
                >
                  {nType ? typed.slice(0, nType) : "Add a comment..."}
                  {nType && nType < typed.length ? (
                    <span style={{ opacity: f % 10 < 5 ? 1 : 0 }}>|</span>
                  ) : null}
                </div>
                <div
                  style={{ fontWeight: 800, fontSize: 32, color: "#2F6BFF" }}
                >
                  Post
                </div>
              </div>
            </div>
          </Card>
          <Sticker
            at={w(90, 28.16)}
            text="Comment karo"
            top={1060}
            left={560}
            rotate={4}
            tone="lime"
            size={48}
          />
        </Reveal>
      </SceneBlock>

      {/* 8. next episode */}
      <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
        <AbsoluteFill style={{ background: INK }} />
        <NextUp at={S.end[0]} ep="EP 02" line="Asli kahani ab shuru hogi." />
      </SceneBlock>
    </>
  );
};

const Sounds: React.FC = () => {
  const boomAt = w(63, 20.64);
  return (
    <>
      <Audio
        src={staticFile("music/plotbeat.wav")}
        volume={(f) => {
          const duck = f > boomAt - 14 && f < boomAt + 4 ? 0.25 : 1;
          const rw = f >= S.rewind[0] && f < S.rewind[1] ? 0.35 : 1;
          return (
            0.15 *
            Math.min(1, f / 10) *
            Math.min(1, Math.max(0, (END - f) / 30)) *
            duck *
            rw
          );
        }}
      />
      {/* open */}
      <Sfx at={0} name="impact" volume={0.4} />
      <Sfx at={w(3, 0.87)} name="tick" />
      <Sfx at={w(4, 1.52)} name="whoosh" volume={0.3} />
      {[0, 4, 8, 12, 16, 20, 24, 28, 32].map((d) => (
        <Sfx key={d} at={w(5, 1.88) + d} name="tick" volume={0.22} />
      ))}
      <Sfx at={w(11, 3.31)} name="pop" />
      {/* msg */}
      <Sfx at={S.msg[0]} name="whoosh" volume={0.3} />
      <Sfx at={w(12, 3.77)} name="heartbeat" volume={0.5} />
      <Sfx at={w(15, 4.65)} name="ding" />
      <Sfx at={w(19, 6.22)} name="heartbeat" volume={0.6} />
      <Sfx at={w(21, 6.85)} name="impact" volume={0.45} />
      {/* rewind */}
      <Sfx at={S.rewind[0]} name="rewind" volume={0.55} />
      <Sfx at={S.rewind[0]} name="glitch" volume={0.3} />
      <Sfx at={w(30, 8.96)} name="pop" />
      {/* salary */}
      <Sfx at={S.salary[0]} name="whoosh" />
      <Sfx at={w(37, 11.04)} name="impact" volume={0.45} />
      {[w(39, 11.96), w(42, 13.16), w(46, 14.5), w(52, 16.54)].map((a) => (
        <React.Fragment key={a}>
          <Sfx at={a} name="pop" volume={0.35} />
          <Sfx at={a + 2} name="tick" volume={0.25} />
        </React.Fragment>
      ))}
      {/* khatam */}
      <Sfx at={S.khatam[0]} name="whoosh" />
      <Sfx at={boomAt - 26} name="riser" volume={0.4} />
      <Sfx at={w(61, 19.34)} name="impact" volume={0.45} />
      <Sfx at={boomAt} name="boom" volume={0.7} />
      {/* offer */}
      <Sfx at={S.offer[0]} name="whoosh" />
      <Sfx at={w(68, 22.34)} name="ding" />
      <Sfx at={w(72, 23.45)} name="pop" />
      <Sfx at={w(81, 25.77)} name="click" volume={0.6} />
      <Sfx at={w(81, 25.77) + 3} name="glitch" volume={0.35} />
      <Sfx at={w(83, 26.18)} name="pop" />
      {/* cta */}
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(90, 28.16)} name="pop" />
      {[0, 4, 8, 12, 16, 20].map((d) => (
        <Sfx key={d} at={w(90, 28.16) + d} name="tick" volume={0.15} />
      ))}
      {/* end */}
      <Sfx at={S.end[0]} name="impact" volume={0.45} />
    </>
  );
};

export const Reel: React.FC<ReelProps> = ({
  brand = paisaPlot,
  debugSafeZones,
  probe,
}) => (
  <ReelFrame
    brand={brand}
    audio={AUDIO}
    debugSafeZones={debugSafeZones}
    probe={probe}
  >
    <Visuals />
    <Chip words={words} keys={KEYS} top={1430} />
    <Sounds />
  </ReelFrame>
);
