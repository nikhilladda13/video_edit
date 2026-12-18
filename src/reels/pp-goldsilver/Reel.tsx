// Reel "pp-goldsilver": why silver fell 60%+ and gold 30%+ from their records (Paisa Plot template).
// Hook (both crashes) -> buy or wait? -> the game is in America -> 1 inflation (Iran war, oil) ->
// 2 US Fed rate hikes -> effect: interest vs no interest, demand down -> 3 strong dollar ->
// bonus: why silver fell more (industry, solar -19%) -> ask in comments -> follow 7 PM.
// Sources in projects/pp-goldsilver/script.md.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx, Shake } from "../../motion";
import { ALERT, Card, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { Ask } from "../../paisaplot/Story";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-goldsilver/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-goldsilver/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.8) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });

const S = {
  hook: [0, w(17, 6.12)],
  q: [w(17, 6.12), w(26, 9.07)],
  usa: [w(26, 9.07), w(35, 11.7)],
  r1: [w(35, 11.7), w(51, 16.87)],
  r2: [w(51, 16.87), w(70, 23.81)],
  effect: [w(70, 23.81), w(94, 30.78)],
  r3: [w(94, 30.78), w(113, 37.23)],
  bonus: [w(113, 37.23), w(134, 43.95)],
  solar: [w(134, 43.95), w(148, 48.17)],
  ask: [w(148, 48.17), w(166, 53.97)],
  cta: [w(166, 53.97), Math.round((LAST + 0.3) * 30)],
  end: [Math.round((LAST + 0.3) * 30), END],
} as const;
const CH = 9;
const KEYS = /^(chaandi|record|60|sona|30|kyun|khareed|rukein|america|pehla|mehngai|iran|tel|doosra|fed|federal|interest|rate|december|bank|bond|bina|demand|daam|teesra|dollar|mazboot|mehnga|solar|electronics|ev|19|mauka|girawat|comment|follow|roz|shaam|7|baje)/i;

const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);

const Emoji: React.FC<{ name: string; size: number; at?: number; style?: React.CSSProperties }> = ({ name, size, at, style }) => {
  const f = useCurrentFrame();
  if (at !== undefined && f < at) return null;
  const k = at === undefined ? 1 : pop(f, at);
  return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, transform: `scale(${k})`, ...style }} />;
};

/** A metal ingot drawn in CSS. */
const Ingot: React.FC<{ metal: "gold" | "silver"; w?: number }> = ({ metal, w: width = 220 }) => {
  const g = metal === "gold" ? ["#FFE27A", "#E2A92B", "#9C6A12"] : ["#FFFFFF", "#C9CED6", "#7D848F"];
  return (
    <div style={{ width, height: width * 0.42, position: "relative" }}>
      <div style={{ position: "absolute", left: width * 0.12, right: width * 0.12, top: 0, height: "38%", background: `linear-gradient(180deg, ${g[0]}, ${g[1]})`, clipPath: "polygon(8% 0, 92% 0, 100% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: "38%", bottom: 0, background: `linear-gradient(180deg, ${g[1]}, ${g[2]})`, borderRadius: 8 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: "52%", textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: width * 0.1, letterSpacing: 3, color: "rgba(0,0,0,0.45)" }}>{metal === "gold" ? "GOLD" : "SILVER"}</div>
    </div>
  );
};

/** Price line that climbs to a record and then crashes; a red badge slams in. */
const Crash: React.FC<{ at: number; top: number; metal: "gold" | "silver"; pct: string; drop: number; slam: number }> = ({ at, top, metal, pct, drop, slam }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const pts: [number, number][] = [[0, 250], [80, 220], [150, 170], [220, 120], [280, 40], [330, 60], [380, 60 + drop * 0.3], [440, 60 + drop * 0.55], [500, 60 + drop * 0.8], [560, 60 + drop]];
  const n = Math.max(2, Math.ceil(pts.length * k));
  const path = pts.slice(0, n).map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  const s = pop(f, slam);
  const col = metal === "gold" ? "#E2A92B" : "#C9CED6";
  return (
    <div data-el="chart" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, height: 330 }}>
      <div style={{ position: "absolute", left: 0, top: 30 }}><Ingot metal={metal} w={230} /></div>
      <svg width={600} height={330} style={{ position: "absolute", left: 280, top: 0, overflow: "visible" }}>
        <path d={path} fill="none" stroke={col} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
        {n > 5 ? <path d={pts.slice(4, n).map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} fill="none" stroke={ALERT} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" /> : null}
        {n > 4 ? <text x={250} y={22} fill={PAPER} fontFamily={MONO} fontWeight={800} fontSize={24} letterSpacing={2}>RECORD</text> : null}
      </svg>
      {f >= slam ? (
        <div style={{ position: "absolute", left: 20, top: 150, transform: `scale(${1.5 - 0.5 * s}) rotate(${-4 * s}deg)`, opacity: Math.min(1, s * 1.5) }}>
          <Shake at={slam} strength={12} frames={10}>
            <div style={{ background: ALERT, color: INK, border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${LIME}`, borderRadius: 20, padding: "4px 26px 10px", fontFamily: DISPLAY, fontSize: 120, lineHeight: 1 }}>{pct}</div>
          </Shake>
        </div>
      ) : null}
    </div>
  );
};

/** Big pill button (BUY / WAIT). */
const Btn: React.FC<{ at: number; text: string; bg: string; fg: string; left: number; top: number; hit?: number }> = ({ at, text, bg, fg, left, top, hit }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  const press = hit !== undefined ? interpolate(f, [hit, hit + 3, hit + 9], [1, 0.9, 1], clamp) : 1;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, top, width: 400, padding: "26px 0", textAlign: "center", borderRadius: 30, background: bg, color: fg, border: `6px solid ${PAPER}`, fontFamily: DISPLAY, fontSize: 88, lineHeight: 1, transform: `scale(${k * press})` }}>
      {text}
    </div>
  );
};

/** Labelled icon tile. */
const Tile: React.FC<{ at: number; left: number; top: number; emoji: string; label: string; sub?: string; tone?: "paper" | "ink" | "alert"; w?: number; ls?: number }> = ({ at, left, top, emoji, label, sub, tone = "paper", w: width = 420, ls = 62 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  const bg = tone === "alert" ? ALERT : tone === "ink" ? INK : PAPER;
  const fg = tone === "ink" ? PAPER : INK;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, top, width, borderRadius: 28, background: bg, color: fg, border: `5px solid ${tone === "ink" ? PAPER : INK}`, boxShadow: `10px 10px 0 ${LIME}`, padding: "22px 20px", display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${k})` }}>
      <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 130, height: 130 }} />
      <div style={{ fontFamily: DISPLAY, fontSize: ls, lineHeight: 1.05, textTransform: "uppercase", marginTop: 8, textAlign: "center" }}>{label}</div>
      {sub ? <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 30, opacity: 0.7, marginTop: 4, textAlign: "center" }}>{sub}</div> : null}
    </div>
  );
};

/** Rising rate-hike stairs. */
const Stairs: React.FC<{ at: number; top: number; label: string; tag: number }> = ({ at, top, label, tag }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const hs = [110, 170, 240, 320, 410];
  return (
    <div data-el="chart" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, height: 470 }}>
      <div style={{ position: "absolute", bottom: 0, left: 60, display: "flex", alignItems: "flex-end", gap: 26 }}>
        {hs.map((h, i) => {
          const k = interpolate(f, [at + i * 5, at + i * 5 + 10], [0, 1], { ...clamp, easing: ease });
          const last = i === hs.length - 1;
          return <div key={i} style={{ width: 120, height: h * k, background: last && f >= tag ? ALERT : PAPER, borderRadius: "12px 12px 0 0" }} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 60, top: 0, fontFamily: DISPLAY, fontSize: 70, color: LIME, opacity: interpolate(f, [at + 10, at + 18], [0, 1], clamp) }}>RATE HIKE ↑</div>
      {f >= tag ? (
        <div style={{ position: "absolute", right: 30, top: 0, transform: `scale(${pop(f, tag)}) rotate(3deg)`, background: LIME, color: INK, border: `5px solid ${INK}`, borderRadius: 16, padding: "8px 18px", fontFamily: DISPLAY, fontSize: 50, lineHeight: 1.05, textAlign: "center", whiteSpace: "pre-line" }}>
          {label}
        </div>
      ) : null}
    </div>
  );
};

/** Falling demand bars + price tag down. */
const Falling: React.FC<{ at: number; top: number; label: string; color?: string }> = ({ at, top, label, color = PAPER }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const hs = [300, 240, 170, 110, 60];
  return (
    <div data-el="chart" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, height: 380 }}>
      <div style={{ position: "absolute", bottom: 0, left: 40, display: "flex", alignItems: "flex-end", gap: 22 }}>
        {hs.map((h, i) => {
          const k = interpolate(f, [at + i * 4, at + i * 4 + 10], [0, 1], { ...clamp, easing: ease });
          return <div key={i} style={{ width: 90, height: h * k, background: i > 2 ? ALERT : color, borderRadius: "10px 10px 0 0" }} />;
        })}
      </div>
      <div style={{ position: "absolute", right: 20, top: 40, fontFamily: DISPLAY, fontSize: 96, lineHeight: 1, color: ALERT, textAlign: "right", whiteSpace: "pre-line", opacity: interpolate(f, [at + 14, at + 22], [0, 1], clamp) }}>{label}</div>
    </div>
  );
};

/** Weak $ vs strong $ seesaw. */
const Seesaw: React.FC<{ at: number; tilt: number; top: number }> = ({ at, tilt, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const a = interpolate(f, [tilt, tilt + 16], [0, -14], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <div data-el="chart" data-kind="content" style={{ position: "absolute", top, left: 60, width: 900, height: 460, opacity: interpolate(f, [at, at + 8], [0, 1], clamp) }}>
      <div style={{ position: "absolute", left: 410, bottom: 0, width: 0, height: 0, borderLeft: "40px solid transparent", borderRight: "40px solid transparent", borderBottom: `110px solid ${PAPER}` }} />
      <div style={{ position: "absolute", left: 80, right: 80, bottom: 110, height: 16, background: PAPER, borderRadius: 8, transform: `rotate(${a}deg)`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", left: 10, bottom: 16, display: "flex", flexDirection: "column", alignItems: "center", transform: `rotate(${-a}deg)` }}>
          <Img src={staticFile("emoji/dollar.png")} style={{ width: 170, height: 170 }} />
          <div style={{ fontFamily: DISPLAY, fontSize: 60, color: LIME }}>MAZBOOT $</div>
        </div>
        <div style={{ position: "absolute", right: 30, bottom: 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `rotate(${-a}deg)` }}>
          <Ingot metal="gold" w={170} />
          <Ingot metal="silver" w={170} />
          <div style={{ fontFamily: DISPLAY, fontSize: 52, color: f >= tilt + 10 ? ALERT : PAPER }}>MEHNGA ↑</div>
        </div>
      </div>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    {/* 1. Hook: silver -60%, gold -30% (visible from frame 1) */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="MARKET CRASH" />
      <Headline surface="ink" size={130} top={320} lines={[[{ t: "Chaandi", at: -12 }, { t: "crash", at: -12, accent: true }]]} />
      <Crash at={-12} top={520} metal="silver" pct="−60%+" drop={240} slam={2} />
      <Crash at={w(10, 3.36)} top={900} metal="gold" pct="−30%+" drop={140} slam={w(13, 4.4)} />
    </SceneBlock>

    {/* 2. Why? Buy or wait? */}
    <SceneBlock name="q" from={S.q[0]} to={S.q[1]}>
      <Frame s="q" surface="ink" ch={2} label="SAWAAL" wipeFrom="ink" />
      <Reveal from={S.q[0]}>
        <Headline surface="ink" size={210} top={340} align="center" lines={[[{ t: "Kyun?", at: S.q[0] - 2, accent: true }]]} />
        <Emoji name="thinking" size={220} at={w(19, 6.41)} style={{ position: "absolute", left: 430, top: 590 }} />
        <Btn at={w(23, 7.47)} text="KHAREEDO" bg={LIME} fg={INK} left={60} top={900} />
        <Btn at={w(25, 8.42)} text="RUKO" bg={PAPER} fg={INK} left={560} top={900} />
        <Sticker at={w(24, 8.27)} text="ya" top={950} left={470} rotate={-6} tone="alert" size={60} />
      </Reveal>
    </SceneBlock>

    {/* 3. The game is in America */}
    <SceneBlock name="usa" from={S.usa[0]} to={S.usa[1]}>
      <Frame s="usa" surface="paper" ch={3} label="ASLI KHEL" wipeFrom="ink" />
      <Reveal from={S.usa[0]}>
        <Headline surface="paper" size={150} top={340} lines={[[{ t: "Khel", at: w(29, 9.81) }, { t: "America", at: w(30, 10.34), accent: true }], [{ t: "mein", at: w(31, 10.86) }]]} />
        <Emoji name="flag-us" size={240} at={w(30, 10.34)} style={{ position: "absolute", left: 90, top: 760 }} />
        <Emoji name="classical-building" size={260} at={w(30, 10.34) + 5} style={{ position: "absolute", left: 400, top: 740 }} />
        <Emoji name="dollar" size={220} at={w(32, 11.01)} style={{ position: "absolute", left: 720, top: 780 }} />
      </Reveal>
    </SceneBlock>

    {/* 4. Reason 1: inflation */}
    <SceneBlock name="r1" from={S.r1[0]} to={S.r1[1]}>
      <Frame s="r1" surface="ink" ch={4} label="KAARAN 1" wipeFrom="paper" />
      <Reveal from={S.r1[0]}>
        <Headline surface="ink" size={160} top={340} lines={[[{ t: "1 ·", at: S.r1[0] - 2 }, { t: "Mehngai", at: w(37, 12.48), accent: true }]]} />
        <Tile at={w(38, 13.21)} left={60} top={600} emoji="oil-drum" label="Tel ↑" sub="Iran war" />
        <Tile at={w(47, 15.48)} left={540} top={600} emoji="trolley" label="Mehngai ↑" sub="duniya bhar mein" tone="alert" />
      </Reveal>
    </SceneBlock>

    {/* 5. Reason 2: US Fed */}
    <SceneBlock name="r2" from={S.r2[0]} to={S.r2[1]}>
      <Frame s="r2" surface="ink" ch={5} label="KAARAN 2" wipeFrom="ink" />
      <Reveal from={S.r2[0]}>
        <Headline surface="ink" size={160} top={340} lines={[[{ t: "2 ·", at: S.r2[0] - 2 }, { t: "US Fed", at: w(53, 18.33), accent: true }]]} />
        <Emoji name="classical-building" size={150} at={w(54, 18.42)} style={{ position: "absolute", left: 800, top: 340 }} />
        <Stairs at={w(62, 21.07)} top={600} label={"DEC: PHIR ↑\n4.00–4.25%"} tag={w(66, 22.37)} />
      </Reveal>
    </SceneBlock>

    {/* 6. Effect: interest vs no interest, demand down */}
    <SceneBlock name="effect" from={S.effect[0]} to={S.effect[1]}>
      <Frame s="effect" surface="paper" ch={5} label="ASAR" wipeFrom="ink" />
      <Reveal from={S.effect[0]}>
        <Headline surface="paper" size={130} top={340} lines={[[{ t: "Interest", at: S.effect[0] - 2 }, { t: "vs zero", at: w(82, 26.35), accent: true }]]} />
        <Tile at={w(72, 24.13)} left={60} top={540} emoji="bank" label="Bank · Bond" sub="interest ✓" tone="ink" />
        <Tile at={w(82, 26.35)} left={540} top={540} emoji="coin" label="Sona · Chaandi" sub="interest ✗" tone="alert" ls={56} />
        <Falling at={w(90, 28.66)} top={960} label={"DEMAND ↓\nDAAM ↓"} color={INK} />
      </Reveal>
    </SceneBlock>

    {/* 7. Reason 3: strong dollar */}
    <SceneBlock name="r3" from={S.r3[0]} to={S.r3[1]}>
      <Frame s="r3" surface="ink" ch={6} label="KAARAN 3" wipeFrom="paper" />
      <Reveal from={S.r3[0]}>
        <Headline surface="ink" size={150} top={340} lines={[[{ t: "3 ·", at: S.r3[0] - 2 }, { t: "Mazboot $", at: w(96, 31.69), accent: true }]]} />
        <Seesaw at={w(98, 32.9)} tilt={w(99, 33.17)} top={640} />
        <Sticker at={w(104, 34.41)} text="baaki deshon ke liye" top={1180} left={250} rotate={-3} tone="lime" size={50} />
      </Reveal>
    </SceneBlock>

    {/* 8. Bonus: why silver fell more */}
    <SceneBlock name="bonus" from={S.bonus[0]} to={S.bonus[1]}>
      <Frame s="bonus" surface="ink" ch={7} label="BONUS" wipeFrom="ink" />
      <Reveal from={S.bonus[0]}>
        <Headline surface="ink" size={120} top={340} lines={[[{ t: "Chaandi", at: S.bonus[0] - 2 }, { t: "zyada", at: w(117, 38.2), accent: true }], [{ t: "kyun giri?", at: w(118, 38.41) }]]} />
        <Tile at={w(125, 41.13)} left={60} top={640} emoji="sun" label="Solar" w={280} />
        <Tile at={w(127, 41.86)} left={370} top={640} emoji="laptop" label="Electronics" w={280} ls={46} />
        <Tile at={w(129, 42.83)} left={680} top={640} emoji="car" label="EV" w={280} />
      </Reveal>
    </SceneBlock>

    {/* 8b. solar demand */}
    <SceneBlock name="solar" from={S.solar[0]} to={S.solar[1]}>
      <Frame s="solar" surface="ink" ch={7} label="BONUS" wipeFrom="ink" />
      <Reveal from={S.solar[0]}>
        <Headline surface="ink" size={130} top={340} lines={[[{ t: "Solar", at: S.solar[0] - 2 }, { t: "demand", at: w(141, 45.77), accent: true }]]} />
        <Emoji name="sun" size={220} at={S.solar[0] + 2} style={{ position: "absolute", left: 90, top: 620 }} />
        <Falling at={w(139, 45.41)} top={900} label={"SOLAR DEMAND\n−19%"} />
        <Sticker at={w(144, 47.11)} text="is saal · ummeed" top={660} left={420} rotate={-3} tone="lime" size={56} />
      </Reveal>
    </SceneBlock>

    {/* 9. Ask in comments */}
    <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
      <Frame s="ask" surface="paper" ch={8} label="TUMHARI RAI" wipeFrom="ink" />
      <Reveal from={S.ask[0]}>
        <Headline surface="paper" size={140} top={340} lines={[[{ t: "Sabse bada", at: S.ask[0] - 2 }], [{ t: "sawaal", at: w(151, 48.68), accent: true }]]} />
        <Emoji name="thinking" size={200} at={w(152, 49.41)} style={{ position: "absolute", left: 440, top: 700 }} />
        <Btn at={w(155, 50.23)} text="MAUKA" bg={LIME} fg={INK} left={60} top={950} hit={w(163, 52.93)} />
        <Btn at={w(160, 51.94)} text="RUKO" bg={INK} fg={PAPER} left={560} top={950} hit={w(164, 53.27)} />
                <Sticker at={w(163, 52.93)} text="comment mein batao 👇" top={1200} left={200} rotate={-3} tone="ink" size={52} />
      </Reveal>
    </SceneBlock>

    {/* 10. Follow */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={9} label="PAISA PLOT" wipeFrom="paper" />
      <Headline surface="ink" size={130} top={340} lines={[[{ t: "Roz shaam", at: w(176, 56.42) }], [{ t: "7 baje.", at: w(178, 57.31), accent: true }]]} />
      <Ask at={S.cta[0] + 2} on={w(173, 55.52)} left={300} emoji="bell" word="Follow" sub="Paisa Plot" done="Following" />
      <div style={{ position: "absolute", top: 1180, left: 60, width: 900, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: PAPER, opacity: 0.55 }}>
        Not investment advice · Sources: Yahoo Finance/Euronews, Goodreturns, Silver Institute via Raisina Hills
      </div>
    </SceneBlock>

    {/* 11. End */}
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
      <AbsoluteFill style={{ background: INK }} />
      <NextUp at={S.end[0]} ep="PAISA PLOT" line="Kal shaam 7 baje: next update." />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.14 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    <Sfx at={2} name="impact" volume={0.55} />
    <Sfx at={w(13, 4.4)} name="impact" volume={0.5} />
    <Sfx at={S.q[0]} name="whoosh" />
    <Sfx at={w(23, 7.47)} name="pop" volume={0.35} />
    <Sfx at={w(25, 8.42)} name="pop" volume={0.35} />
    <Sfx at={S.usa[0]} name="whoosh" />
    <Sfx at={w(30, 10.34)} name="pop" volume={0.35} />
    <Sfx at={S.r1[0]} name="whoosh" />
    <Sfx at={w(38, 13.21)} name="pop" volume={0.35} />
    <Sfx at={w(47, 15.48)} name="pop" volume={0.35} />
    <Sfx at={S.r2[0]} name="whoosh" />
    <Sfx at={w(62, 21.07)} name="riser" volume={0.25} />
    <Sfx at={w(66, 22.37)} name="impact" volume={0.4} />
    <Sfx at={S.effect[0]} name="whoosh" />
    <Sfx at={w(72, 24.13)} name="pop" volume={0.35} />
    <Sfx at={w(82, 26.35)} name="pop" volume={0.35} />
    <Sfx at={w(90, 28.66)} name="glitch" volume={0.35} />
    <Sfx at={S.r3[0]} name="whoosh" />
    <Sfx at={w(99, 33.17)} name="impact" volume={0.4} />
    <Sfx at={S.bonus[0]} name="whoosh" />
    {[w(125, 41.13), w(127, 41.86), w(129, 42.83)].map((a, i) => <Sfx key={i} at={a} name="pop" volume={0.3} />)}
    <Sfx at={w(142, 46.55)} name="boom" volume={0.45} />
    <Sfx at={S.ask[0]} name="whoosh" />
    <Sfx at={w(163, 52.93)} name="click" volume={0.4} />
    <Sfx at={S.cta[0]} name="whoosh" />
    <Sfx at={w(173, 55.52)} name="click" volume={0.4} />
    <Sfx at={S.end[0]} name="impact" volume={0.4} />
  </>
);

const ChipUntilEnd: React.FC = () => (useCurrentFrame() >= S.end[0] ? null : <Chip words={words} keys={KEYS} top={1430} />);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <ChipUntilEnd />
    <Sounds />
  </ReelFrame>
);
