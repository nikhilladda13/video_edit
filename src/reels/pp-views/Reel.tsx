// Reel "pp-views": 10 lakh views ke kitne paise? (business-money lane, ₹1 crore character template).
// Script and sources: projects/pp-views/script.md. Money figures are estimates and say so on screen.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Shake, SoundTrack } from "../../motion";
import { ALERT, Chip, DISPLAY, Headline, INK, LIME, MONO, NextUp, PAPER, PlotFrame, Reveal, Sticker, UI, type Surface } from "../../paisaplot/Plot";
import { Ask } from "../../paisaplot/Story";
import { Person, RoomBG, ShopBG, StageBG, StreetBG } from "../../paisaplot/People";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-views/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-views/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.5) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });

const S = {
  hook: [0, w(26, 11.23)],
  kaise: [w(26, 11.23), w(34, 13.93)],
  rule: [w(34, 13.93), w(58, 21.37)],
  rate: [w(58, 21.37), w(75, 27.46)],
  rohit: [w(75, 27.46), w(85, 31.34)],
  priya: [w(85, 31.34), w(114, 41.0)],
  month: [w(114, 41.0), w(128, 45.37)],
  lesson: [w(128, 45.37), w(137, 48.22)],
  ask: [w(137, 48.22), w(148, 52.16)],
  cta: [w(148, 52.16), Math.round((LAST + 0.3) * 30)],
  end: [Math.round((LAST + 0.3) * 30), END],
} as const;
const CH = 10;
const KEYS = /^(10|lakh|views|₹1\.5|₹30|₹5|₹25|₹150\.?|₹1|₹2|₹8,000|₹50,000!?|1,000|4,000|90|crore|zero!?|instagram|youtube|shorts|kaise|math|finance|rohit|priya|brand|20|hazaar|followers|4|deal…|bina|audience|paisa|comment|save|follow|7|baje,?|plot!?)/i;

// cast
const ROHIT = { shirt: "#2B3A55", hair: "short" as const };
const PRIYA = { shirt: "#B3456B", hair: "long" as const };
const GURU = { shirt: "#C98B2B", hair: "grey" as const, glasses: true };

const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string; wipeFrom?: Surface }> = ({ s, surface, ch, label, wipeFrom }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} wipeFrom={wipeFrom} />
);

/** Big number slam with a shake. */
const Slam: React.FC<{ at: number; text: string; top: number; size?: number; sub?: string; bg?: string; left?: number; width?: number; color?: string }> = ({ at, text, top, size = 150, sub, bg = LIME, left = 140, width = 800, color = INK }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = pop(f, at);
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", left, top, width, display: "flex", justifyContent: "center", transform: `scale(${1.4 - 0.4 * s}) rotate(${-3 * s}deg)`, opacity: Math.min(1, s * 1.5) }}>
      <Shake at={at} strength={12} frames={10}>
        <div style={{ background: bg, color, border: `7px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 26, padding: "6px 30px 14px", textAlign: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: size, lineHeight: 1, whiteSpace: "nowrap" }}>{text}</div>
          {sub ? <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, marginTop: 4 }}>{sub}</div> : null}
        </div>
      </Shake>
    </div>
  );
};

/** Three platform price rows in the hook: YouTube / Shorts / Instagram. */
const PriceRow: React.FC<{ at: number; top: number; emoji: string; name: string; price: string; tone: "lime" | "paper" | "alert"; swapAt?: number; swapPrice?: string }> = ({ at, top, emoji, name, price, tone, swapAt, swapPrice }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  const swapped = swapAt !== undefined && f >= swapAt;
  const bg = swapped ? ALERT : tone === "lime" ? LIME : tone === "alert" ? ALERT : PAPER;
  const ks = swapped ? pop(f, swapAt as number) : 1;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, top, width: 880, height: 150, display: "flex", alignItems: "center", gap: 22, background: PAPER, border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `10px 10px 0 ${INK}`, padding: "0 26px", transform: `translateX(${(1 - k) * 160}px)`, opacity: Math.min(1, k * 1.4) }}>
      <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 92, height: 92 }} />
      <div style={{ fontFamily: DISPLAY, fontSize: 64, color: INK, flex: 1, whiteSpace: "nowrap" }}>{name}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 70, color: INK, background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: "0 20px", whiteSpace: "nowrap", transform: `scale(${1.2 - 0.2 * ks})` }}>{swapped ? swapPrice : price}</div>
    </div>
  );
};

/** A view counter that runs up to 10,00,000. */
const Views: React.FC<{ from: number; to: number; top: number; surface: Surface }> = ({ from, to, top, surface }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [from, to], [0, 1000000], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const txt = v.toLocaleString("en-IN");
  return (
    <div data-el="number" data-kind="content" style={{ position: "absolute", left: 60, top, width: 900, display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
      <Img src={staticFile("emoji/eyes.png")} style={{ width: 110, height: 110 }} />
      <div style={{ fontFamily: DISPLAY, fontSize: 124, color: surface === "ink" ? LIME : INK, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{txt}</div>
    </div>
  );
};

/** YouTube's rule as a checklist: 1,000 subs, then 4,000 hours OR 1 crore Shorts views. */
const RuleCard: React.FC<{ top: number }> = ({ top }) => {
  const f = useCurrentFrame();
  const rows: { at: number; emoji: string; big: string; small: string }[] = [
    { at: w(40, 15.34), emoji: "bell", big: "1,000", small: "SUBSCRIBERS" },
    { at: w(46, 17.17), emoji: "stopwatch", big: "4,000 GHANTE", small: "WATCH TIME · 1 SAAL" },
    { at: w(54, 19.73), emoji: "zap", big: "1 CRORE", small: "SHORTS VIEWS · 90 DIN" },
  ];
  if (f < rows[0].at - 4) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, top, width: 870, background: PAPER, border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${LIME}`, padding: "24px 26px" }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK, opacity: 0.65, marginBottom: 10 }}>YOUTUBE PAISE KAB DETA HAI</div>
      {rows.map((r, i) => {
        if (f < r.at) return <div key={i} style={{ height: 128 }} />;
        const k = interpolate(f, [r.at, r.at + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <React.Fragment key={i}>
            {i === 2 ? <div style={{ fontFamily: DISPLAY, fontSize: 46, color: ALERT, textAlign: "center", lineHeight: 1, margin: "2px 0 4px", opacity: k }}>YA</div> : null}
            <div style={{ display: "flex", alignItems: "center", gap: 20, height: 120, transform: `scale(${k})`, transformOrigin: "left center" }}>
              <Img src={staticFile(`emoji/${r.emoji}.png`)} style={{ width: 86, height: 86 }} />
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: 60, color: INK, lineHeight: 1, whiteSpace: "nowrap" }}>{r.big}</div>
                <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: INK, opacity: 0.6 }}>{r.small}</div>
              </div>
              <Img src={staticFile("emoji/check.png")} style={{ width: 60, height: 60, marginLeft: "auto" }} />
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Earnings per 1,000 views as two bars: long video vs Shorts. */
const RateBars: React.FC<{ top: number }> = ({ top }) => {
  const f = useCurrentFrame();
  const a = w(66, 23.49);
  const b = w(72, 26.52);
  if (f < a) return null;
  const ka = interpolate(f, [a, a + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const kb = interpolate(f, [b, b + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bar = (label: string, value: string, frac: number, k: number, color: string) => (
    <div style={{ marginBottom: 26 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 52, color: INK, lineHeight: 1 }}>{label}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 62, color: INK, lineHeight: 1, opacity: k }}>{value}</div>
      </div>
      <div style={{ position: "relative", height: 84, background: "rgba(0,0,0,0.08)", borderRadius: 16, border: `5px solid ${INK}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${frac * k * 100}%`, background: color }} />
      </div>
    </div>
  );
  return (
    <div data-el="chart" data-kind="content" style={{ position: "absolute", left: 70, top, width: 870, background: PAPER, border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${INK}`, padding: "24px 30px 4px" }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK, opacity: 0.65, marginBottom: 14 }}>HAR 1,000 VIEWS PE · ESTIMATE</div>
      {bar("Video", "₹25 – ₹150", 1, ka, LIME)}
      {f >= b ? bar("Shorts", "₹5 – ₹30", 0.2, kb, ALERT) : <div style={{ height: 160 }} />}
    </div>
  );
};

/** Stack of notes that grows. */
const Cash: React.FC<{ at: number; left: number; top: number; n?: number }> = ({ at, left, top, n = 9 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left, top }}>
      {Array.from({ length: n }).map((_, i) => {
        const k = interpolate(f, [at + i * 2, at + i * 2 + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
        return (
          <div key={i} style={{ position: "absolute", left: (i % 2) * 14, top: -i * 30, width: 230, height: 44, background: "#8FBF7A", border: `4px solid ${INK}`, borderRadius: 6, transform: `scale(${k})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 60, height: 26, borderRadius: 13, border: `3px solid ${INK}`, background: "#B8DCA6" }} />
          </div>
        );
      })}
    </div>
  );
};

/** Phone screen with a reel and a "₹0" views payout, then a brand-deal card. */
const Phone: React.FC<{ at: number; left: number; top: number; zeroAt: number }> = ({ at, left, top, zeroAt }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, top, width: 330, height: 560, background: INK, border: `8px solid ${INK}`, borderRadius: 46, boxShadow: `10px 10px 0 ${LIME}`, transform: `scale(${k})`, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 10, borderRadius: 36, background: "linear-gradient(160deg, #B3456B, #F5A35C)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: DISPLAY, fontSize: 48, color: PAPER }}>MY REEL</div>
      <div style={{ position: "absolute", left: 24, bottom: 120, display: "flex", alignItems: "center", gap: 10 }}>
        <Img src={staticFile("emoji/eyes.png")} style={{ width: 54, height: 54 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 48, color: PAPER }}>10 L</div>
      </div>
      {f >= zeroAt ? (
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 34, background: PAPER, borderRadius: 16, padding: "6px 10px", textAlign: "center", fontFamily: DISPLAY, fontSize: 44, color: ALERT, transform: `scale(${pop(f, zeroAt)})` }}>VIEWS ₹ ≈ 0</div>
      ) : null}
    </div>
  );
};

/** Brand deal card: ₹8,000 – ₹50,000 per reel at 20K followers. */
const Deal: React.FC<{ at: number; top: number; priceAt: number }> = ({ at, top, priceAt }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, top, width: 560, background: PAPER, border: `6px solid ${INK}`, borderRadius: 28, boxShadow: `10px 10px 0 ${INK}`, padding: "18px 24px", transform: `scale(${pop(f, at)}) rotate(-2deg)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Img src={staticFile("emoji/shopping-bags.png")} style={{ width: 80, height: 80 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 56, color: INK, lineHeight: 1 }}>BRAND DEAL</div>
      </div>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: INK, opacity: 0.6, marginTop: 8 }}>20K FOLLOWERS · 1 REEL · ESTIMATE</div>
      {f >= priceAt ? <div style={{ fontFamily: DISPLAY, fontSize: 72, color: INK, background: LIME, border: `5px solid ${INK}`, borderRadius: 16, padding: "0 14px", marginTop: 12, display: "inline-block", whiteSpace: "nowrap", transform: `scale(${pop(f, priceAt)})` }}>₹8K – ₹50K</div> : null}
    </div>
  );
};

/** Four deal tiles for the month. */
const Month: React.FC<{ top: number }> = ({ top }) => {
  const f = useCurrentFrame();
  const at = w(116, 41.47);
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 80, top, width: 840, display: "flex", justifyContent: "center", gap: 18 }}>
      {[0, 1, 2, 3].map((i) => {
        const k = pop(f, at + i * 4);
        return (
          <div key={i} style={{ width: 186, height: 200, background: PAPER, border: `5px solid ${INK}`, borderRadius: 24, boxShadow: `8px 8px 0 ${LIME}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotate(${(i % 2 ? 2 : -2) * k}deg)` }}>
            <Img src={staticFile("emoji/money-bag.png")} style={{ width: 96, height: 96 }} />
            <div style={{ fontFamily: DISPLAY, fontSize: 40, color: INK, lineHeight: 1, marginTop: 6, whiteSpace: "nowrap" }}>DEAL {i + 1}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Comment box with two answer buttons. */
const CommentBox: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const btn = (emoji: string, label: string, on: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, background: f >= on ? LIME : "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 20, padding: "10px 22px", transform: `scale(${f >= on ? pop(f, on) * 0.06 + 0.97 : 1})` }}>
      <Img src={staticFile(`emoji/${emoji}.png`)} style={{ width: 60, height: 60 }} />
      <div style={{ fontFamily: DISPLAY, fontSize: 54, color: INK }}>{label}</div>
    </div>
  );
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, top, width: 870, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${LIME}`, padding: "22px 28px", transform: `scale(${pop(f, at)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 70, height: 70 }} />
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK, opacity: 0.6 }}>COMMENT KARO</div>
      </div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 46, color: INK, margin: "12px 0 18px" }}>Main yahan hoon:</div>
      <div style={{ display: "flex", gap: 24, justifyContent: "center" }}>
        {btn("camera-with-flash", "YouTube", w(140, 49.2))}
        {btn("mobile-phone", "Instagram", w(144, 50.39))}
      </div>
    </div>
  );
};

const Visuals: React.FC = () => (
  <>
    {/* 1. Hook: 10 lakh views -> YouTube ₹1.5 L, Shorts ₹30K, Instagram ≈ 0 */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="10 LAKH VIEWS KA MATH" />
      <StageBG from={-10} />
      <Views from={-20} to={w(5, 1.26)} top={330} surface="ink" />
      <PriceRow at={w(6, 1.89)} top={520} emoji="camera-with-flash" name="YouTube video" price="₹1.5 L" tone="lime" />
      <PriceRow at={w(12, 4.48)} top={700} emoji="zap" name="Shorts" price="₹30K" tone="paper" />
      <PriceRow at={w(18, 6.89)} top={880} emoji="mobile-phone" name="Instagram" price={"?"} tone="paper" swapAt={w(25, 10.52)} swapPrice="≈ ₹0" />
      <Sticker at={w(25, 10.52)} text="VIEWS KE SEEDHE PAISE?" top={1080} left={300} rotate={-3} tone="alert" size={50} />
      <Person {...PRIYA} x={170} feet={1400} h={330} pose="shrug" mouth="o" worried at={w(20, 7.89)} />
      <div style={{ position: "absolute", left: 300, top: 1040, width: 650, textAlign: "right", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: PAPER, opacity: 0.55 }}>tak · estimate</div>
    </SceneBlock>

    {/* 2. Then how do Instagram creators earn? */}
    <SceneBlock name="kaise" from={S.kaise[0]} to={S.kaise[1]}>
      <Frame s="kaise" surface="paper" ch={2} label="SAWAAL" wipeFrom="ink" />
      <Reveal from={S.kaise[0]}>
        <StreetBG from={S.kaise[0]} />
        <Headline surface="paper" size={120} top={360} align="center" lines={[[{ t: "Phir", at: S.kaise[0] + 2 }, { t: "kaise?", at: w(30, 12.45), accent: true }]]} />
        <Person {...PRIYA} x={300} feet={1400} h={470} pose="think" mouth="o" at={S.kaise[0] + 2} bubble={{ text: "kamaate\nkaise?", at: w(29, 12.1), side: "right" }} />
        <Person {...GURU} x={800} feet={1400} h={500} pose="point" mouth="grin" at={w(32, 13.07)} flip />
        <Sticker at={w(32, 13.07)} text="MATH DEKHO 👇" top={620} left={480} rotate={4} tone="lime" size={58} />
      </Reveal>
    </SceneBlock>

    {/* 3. YouTube's rule */}
    <SceneBlock name="rule" from={S.rule[0]} to={S.rule[1]}>
      <Frame s="rule" surface="paper" ch={3} label="YOUTUBE KA RULE" wipeFrom="paper" />
      <Reveal from={S.rule[0]}>
        <Headline surface="paper" size={100} top={330} lines={[[{ t: "Paise", at: S.rule[0] + 2 }, { t: "kab?", at: w(39, 15.19), accent: true }]]} />
        <RuleCard top={500} />
        <Person {...ROHIT} x={860} feet={1420} h={300} pose="think" mouth="o" at={S.rule[0] + 4} flip />
      </Reveal>
    </SceneBlock>

    {/* 4. Rate per 1,000 views */}
    <SceneBlock name="rate" from={S.rate[0]} to={S.rate[1]}>
      <Frame s="rate" surface="paper" ch={4} label="RATE" wipeFrom="paper" />
      <Reveal from={S.rate[0]}>
        <Headline surface="paper" size={100} top={330} lines={[[{ t: "Har 1,000", at: w(61, 21.9) }, { t: "views", at: w(62, 22.16), accent: true }]]} />
        <RateBars top={520} />
        <Person {...GURU} x={250} feet={1420} h={330} pose="point" mouth="smile" at={S.rate[0] + 2} />
        <Sticker at={w(72, 26.52)} text="SHORTS = KAM 😬" top={1060} left={480} rotate={-4} tone="alert" size={54} />
      </Reveal>
    </SceneBlock>

    {/* 5. Rohit: finance video, 10 lakh views -> ~₹1 lakh */}
    <SceneBlock name="rohit" from={S.rohit[0]} to={S.rohit[1]}>
      <Frame s="rohit" surface="paper" ch={5} label="ROHIT · YOUTUBE" wipeFrom="paper" />
      <Reveal from={S.rohit[0]}>
        <RoomBG from={S.rohit[0]} />
        <Headline surface="paper" size={110} top={340} lines={[[{ t: "Finance", at: w(77, 27.7) }, { t: "video", at: w(78, 28.14), accent: true }]]} />
        <Person {...ROHIT} x={300} feet={1400} h={520} pose="hold" box tag="10 L VIEWS" mouth="smile" at={S.rohit[0]} />
        <Slam at={w(83, 30.46)} text="≈ ₹1 LAKH" sub="ESTIMATE" top={560} size={104} left={450} width={500} />
        <Cash at={w(83, 30.46)} left={640} top={1300} n={9} />
      </Reveal>
    </SceneBlock>

    {/* 6. Priya: Instagram views pay little, but a brand reel pays ₹8K–₹50K */}
    <SceneBlock name="priya" from={S.priya[0]} to={S.priya[1]}>
      <Frame s="priya" surface="paper" ch={6} label="PRIYA · INSTAGRAM" wipeFrom="paper" />
      <Reveal from={S.priya[0]}>
        <ShopBG from={S.priya[0]} />
        <Phone at={S.priya[0] + 2} left={600} top={340} zeroAt={w(100, 35.53)} />
        <Person {...PRIYA} x={290} feet={1400} h={500} pose="hold" mouth="sad" worried at={S.priya[0]} out={w(103, 36.38) - 4} />
        <Person {...PRIYA} x={290} feet={1400} h={500} pose="cheer" mouth="grin" at={w(103, 36.38)} />
        <Sticker at={w(89, 32.59)} text="REPORTS: MUSHKIL" top={360} left={70} rotate={-4} tone="ink" size={50} />
        <Slam at={w(103, 36.38)} text="20K" sub="FOLLOWERS" top={470} size={110} left={70} width={460} />
        <Deal at={w(107, 38.2)} top={940} priceAt={w(111, 39.41)} />
      </Reveal>
    </SceneBlock>

    {/* 7. Month: 4 deals -> ₹30K–₹2 lakh, without 10 lakh views */}
    <SceneBlock name="month" from={S.month[0]} to={S.month[1]}>
      <Frame s="month" surface="ink" ch={7} label="EK MAHINA" wipeFrom="paper" />
      <Reveal from={S.month[0]}>
        <StageBG from={S.month[0]} />
        <Headline surface="ink" size={110} top={330} lines={[[{ t: "4 deal", at: w(116, 41.47), accent: true }, { t: "/ mahina", at: w(117, 41.88) }]]} />
        <Month top={520} />
        <Slam at={w(118, 42.45)} text="₹30K – ₹2 L" sub="ESTIMATE / MAHINA" top={820} size={110} left={90} width={840} />
        <Sticker at={w(123, 43.81)} text="BINA 10 LAKH VIEWS!" top={1100} left={170} rotate={-3} tone="lime" size={60} />
      </Reveal>
    </SceneBlock>

    {/* 8. Lesson */}
    <SceneBlock name="lesson" from={S.lesson[0]} to={S.lesson[1]}>
      <Frame s="lesson" surface="paper" ch={8} label="ASLI BAAT" wipeFrom="ink" />
      <Reveal from={S.lesson[0]}>
        <Headline surface="paper" size={130} top={380} lines={[[{ t: "Views", at: S.lesson[0] + 2 }, { t: "≠ paisa", at: w(130, 45.95), accent: false }], [{ t: "Audience", at: w(133, 46.88), accent: true }, { t: "= paisa", at: w(134, 47.28) }]]} />
        <Person {...ROHIT} x={260} feet={1400} h={400} pose="cheer" mouth="grin" at={w(133, 46.88)} />
        <Person {...PRIYA} x={800} feet={1400} h={400} pose="cheer" mouth="grin" at={w(133, 46.88)} flip />
      </Reveal>
    </SceneBlock>

    {/* 9. Ask */}
    <SceneBlock name="ask" from={S.ask[0]} to={S.ask[1]}>
      <Frame s="ask" surface="paper" ch={9} label="TUMHARI BAARI" wipeFrom="paper" />
      <Reveal from={S.ask[0]}>
        <RoomBG from={S.ask[0]} />
        <CommentBox at={S.ask[0] + 2} top={400} />
        <Sticker at={w(146, 51.41)} text="SAVE KARO 📌" top={830} left={560} rotate={4} tone="lime" size={60} />
        <Person {...PRIYA} x={250} feet={1400} h={400} pose="point" mouth="smile" at={S.ask[0] + 4} />
      </Reveal>
    </SceneBlock>

    {/* 10. Follow */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="ink" ch={10} label="PAISA PLOT" wipeFrom="paper" />
      <Headline surface="ink" size={130} top={340} lines={[[{ t: "Roz shaam", at: w(150, 52.51) }], [{ t: "7 baje.", at: w(151, 52.77), accent: true }]]} />
      <Ask at={S.cta[0] + 2} on={w(157, 54.98)} left={330} emoji="bell" word="Follow" sub="Paisa Plot" done="Following" />
      <Person {...ROHIT} x={190} feet={1400} h={380} pose="wave" mouth="grin" at={S.cta[0] + 4} />
      <div style={{ position: "absolute", top: 1210, left: 260, width: 720, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 21, letterSpacing: 1, color: PAPER, opacity: 0.55 }}>
        Estimates · rates: upGrowth (Nov 2026), IdentityKit (2026) · rule: YouTube Help
      </div>
    </SceneBlock>

    {/* 11. End */}
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
      <AbsoluteFill style={{ background: INK }} />
      <NextUp at={S.end[0]} ep="PAISA PLOT" line="Kal shaam 7 baje: agla asli math." />
    </SceneBlock>
  </>
);

const ChipUntilEnd: React.FC = () => (useCurrentFrame() >= S.end[0] ? null : <Chip words={words} keys={KEYS} top={1430} />);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <ChipUntilEnd />
    <MusicBed src="music/plotbeat.wav" volume={0.14} total={END} />
    <SoundTrack id="pp-views" volume={0.85} />
  </ReelFrame>
);
