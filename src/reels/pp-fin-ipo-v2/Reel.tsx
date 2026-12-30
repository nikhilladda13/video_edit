// Reel "pp-fin-ipo-v2" (Paisa Plot): IPO trap, 2026 finance IPOs, prices of 29 Dec 2026 (script approved 29 Dec).
// Template: Square Explainer kit (src/sqkit) — black 9:16, centred square stage, real Groww pages with marker highlights,
// glitch cuts, a different list design per list, centre words; our lime brand, rolling numbers and PPEndGraphic.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll } from "../../motion";
import { ALERT, Chip, DISPLAY, INK, LIME } from "../../paisaplot/Plot";
import { PPEndGraphic, END_GRAPHIC_FRAMES } from "../../paisaplot/EndGraphic";
import { SqShot, SqUIInsert, SqCenterWord, SqDocInsert, SqChecklist, SqTree } from "../../sqkit/Shot";
import words from "../../../public/reels/pp-fin-ipo-v2/captions.words.json";

export const AUDIO = "reels/pp-fin-ipo-v2/vo.wav";
const W = (i: number) => words[i].start;
const F = (s: number) => Math.round(s * 30);
const END_AT = W(136) + 0.05;                     // end graphic lands on "bhejo"
export const durationInFrames = F(END_AT) + END_GRAPHIC_FRAMES;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const TOP = 420; // square top (kit)
const KEYS = /^(₹10,000|₹15,180|₹4,059|₹8,166|₹8,293|trap|15|5|10|sbi|moneyview|turtlemint|kissht!?|irdai|commission|crude|daam|1\.4|bheed|apply|ruko|comment|dost)[.,!?:…]*$/i;
const G = { sbi: "reels/pp-fin-ipo-v2/stills/groww_sbi.png", mv: "reels/pp-fin-ipo-v2/stills/groww_mv.png", tm: "reels/pp-fin-ipo-v2/stills/groww_turtle.png", ki: "reels/pp-fin-ipo-v2/stills/groww_kissht.png" };
const CROP: [number, number, number, number] = [60, 420, 760, 370];
const PRICE = (w: number): [number, number, number, number] => [84, 672, w, 92];

/** one shot from a to b (seconds, absolute); children get shot-local seconds */
const Shot: React.FC<{ a: number; b: number; glitch?: boolean; children: React.ReactNode }> = ({ a, b, glitch, children }) => (
  <Sequence from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} layout="none">
    <AbsoluteFill><SqShot dur={b - a} offset={a} stage="#000000" cam="none" glitch={glitch}>{children}</SqShot></AbsoluteFill>
  </Sequence>
);

/** header above the square: series chip + chapter */
const Header: React.FC = () => {
  const f = useCurrentFrame();
  const ch = [W(14), W(41), W(57), W(87), W(107), W(123)].filter((x) => f >= F(x)).length + 1;
  return (
    <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18, alignItems: "center" }}>
      <div style={{ background: LIME, color: INK, fontFamily: DISPLAY, fontSize: 54, padding: "8px 26px", borderRadius: 14, letterSpacing: "0.02em" }}>IPO TRAP 2026</div>
      <div style={{ color: "#FFFFFF", fontFamily: DISPLAY, fontSize: 44, opacity: 0.8 }}>{ch}/7</div>
    </div>
  );
};

/** big rupee tag inside the square, rolls in on the spoken word */
const Tag: React.FC<{ at: number; text: string; top: number; c?: string; bg?: string; size?: number; label?: string; pct?: string }> = ({ at, text, top, c = INK, bg = LIME, size = 150, label, pct }) => {
  const f = useCurrentFrame();
  const k = io(f, F(at), 7);
  const kp = io(f, F(at) + 10, 7);
  const up = pct?.startsWith("+");
  return (
    <div style={{ position: "absolute", top: TOP + top, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(-2deg)` }}>
      {label ? <div style={{ fontFamily: DISPLAY, fontSize: 46, color: "#FFFFFF", marginBottom: 6 }}>{label}</div> : null}
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ background: bg, color: c, fontFamily: DISPLAY, fontSize: size, lineHeight: 1, padding: "14px 36px", borderRadius: 22 }}>
          <Roll text={text} at={F(at)} dur={16} />
        </div>
        {pct ? (
          <div style={{ border: `6px solid ${up ? LIME : ALERT}`, color: up ? LIME : ALERT, fontFamily: DISPLAY, fontSize: size * 0.55, lineHeight: 1, padding: "12px 20px", borderRadius: 18, opacity: kp, transform: `scale(${0.7 + 0.3 * kp})` }}>
            {up ? "▲" : "▼"} <Roll text={pct} at={F(at) + 10} dur={14} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** every 2026 finance IPO we could price: % from listing-day close to 29 Dec 2026 close */
const ROWS: [string, number][] = [
  ["Kissht", 51.8], ["NSE", 41.5], ["EAAA Alts", 13.0], ["Fibe", 5.5], ["InCred", 1.5],
  ["Veritas", -4.2], ["Augmont", -6.0], ["Aye Finance", -14.5], ["ARCIL", -15.1], ["Moneyview", -17.1],
  ["SBI Funds", -18.3], ["Shah Investor's", -21.2], ["Manipal Payment", -21.6], ["Gaja", -30.8], ["Turtlemint", -59.4],
];
const Bars: React.FC<{ s0: number }> = ({ s0 }) => {
  const f = useCurrentFrame() + F(s0);
  const upAt = F(W(32)), downAt = F(W(38));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: TOP + 30, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 64, color: "#FFFFFF" }}>LISTING DIN SE AAJ TAK</div>
      <div style={{ position: "absolute", top: TOP + 100, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 28, color: "#9A9A9A" }}>
        15 FINANCE IPO (1 JAN–18 DEC) · LISTING DIN KA CLOSE → 29 DEC CLOSE
      </div>
      {ROWS.map(([name, pct], i) => {
        const up = pct > 0;
        const nUp = ROWS.filter((r) => r[1] > 0).length;
        const at = up ? upAt + i * 4 : downAt + (i - nUp) * 3;
        const k = io(f, at, 9);
        const w = (Math.abs(pct) / 60) * 400 * k;
        const y = TOP + 150 + i * 50 + (up ? 0 : 14);
        return (
          <div key={name} style={{ position: "absolute", top: y, left: 110, width: 860, height: 44, display: "flex", alignItems: "center", opacity: Math.min(1, k * 1.5) }}>
            <div style={{ width: 300, fontFamily: DISPLAY, fontSize: 34, color: "#FFFFFF", textAlign: "right", paddingRight: 16, whiteSpace: "nowrap" }}>{name}</div>
            <div style={{ width: Math.max(6, w), height: 34, background: up ? LIME : ALERT, borderRadius: 8 }} />
            <div style={{ marginLeft: 12, fontFamily: DISPLAY, fontSize: 34, color: up ? LIME : ALERT, whiteSpace: "nowrap" }}>
              {up ? "+" : "−"}{(Math.abs(pct) * k).toFixed(1)}%
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** hook: ₹10,000 splits into ₹15,180 (lime) or ₹4,059 (red) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const split = io(f, F(W(2)), 10);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: TOP + 120, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 210, color: "#FFFFFF", lineHeight: 1 }}>
        <Roll text="₹10,000" at={0} dur={14} />
      </div>
      <div style={{ position: "absolute", top: TOP + 420, left: 40, width: 480, textAlign: "center", opacity: split, transform: `translateX(${(1 - split) * 200}px)` }}>
        <div style={{ background: LIME, color: INK, fontFamily: DISPLAY, fontSize: 130, borderRadius: 22, padding: "10px 0" }}><Roll text="₹15,180" at={F(W(2))} dur={16} /></div>
        <div style={{ fontFamily: DISPLAY, fontSize: 52, color: LIME, marginTop: 14 }}>BAN SAKTE THE</div>
      </div>
      <div style={{ position: "absolute", top: TOP + 420, left: 560, width: 480, textAlign: "center", opacity: io(f, F(W(7)), 8), transform: `translateX(${(1 - io(f, F(W(7)), 8)) * -200}px)` }}>
        <div style={{ background: ALERT, color: "#FFFFFF", fontFamily: DISPLAY, fontSize: 130, borderRadius: 22, padding: "10px 0" }}><Roll text="₹4,059" at={F(W(8))} dur={16} /></div>
        <div style={{ fontFamily: DISPLAY, fontSize: 52, color: ALERT, marginTop: 14 }}>YA BAS ITNE</div>
      </div>
      <div style={{ position: "absolute", top: TOP + 760, left: 0, right: 0, textAlign: "center", opacity: io(f, F(W(11)), 6), transform: `scale(${0.7 + 0.3 * io(f, F(W(11)), 6)})` }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 150, color: "#FFFFFF", borderBottom: `12px solid ${ALERT}` }}>TRAP?</span>
      </div>
    </AbsoluteFill>
  );
};

/** 15 IPO dots; at `splitAt` 5 turn lime, 10 turn red */
const Dots: React.FC<{ splitAt: number; a: number; s0: number }> = ({ splitAt, a, s0 }) => {
  const f = useCurrentFrame() + F(s0);
  const s = io(f, F(splitAt), 10);
  const winners = [1, 6, 9, 11, 13];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: TOP + 90, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 120, color: "#FFFFFF" }}>
        <Roll text="15" at={F(a) - F(s0)} dur={14} /> FINANCE IPO
      </div>
      <div style={{ position: "absolute", top: TOP + 300, left: 120, width: 840, display: "flex", flexWrap: "wrap", gap: 30, justifyContent: "center" }}>
        {Array.from({ length: 15 }, (_, i) => {
          const k = io(f, F(a) + i * 2, 6);
          const win = winners.includes(i);
          const col = s > 0.5 ? (win ? LIME : ALERT) : "#FFFFFF";
          return <div key={i} style={{ width: 132, height: 132, borderRadius: 66, background: col, opacity: (win || s < 0.5 ? 1 : 1 - 0.35 * s) * k, transform: `scale(${k * (win ? 1 + 0.12 * s : 1 - 0.1 * s)})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 50, color: INK }}>{s > 0.5 ? (win ? "▲" : "▼") : "IPO"}</div>;
        })}
      </div>
      <div style={{ position: "absolute", top: TOP + 790, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40, opacity: s }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 88, color: LIME }}><Roll text="5" at={F(splitAt) - F(s0)} dur={10} /> UPAR</span>
        <span style={{ fontFamily: DISPLAY, fontSize: 88, color: ALERT }}><Roll text="10" at={F(W(39)) - F(s0)} dur={10} /> NEECHE</span>
      </div>
      <div style={{ position: "absolute", top: TOP + 920, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 30, color: "#9A9A9A" }}>LISTING-DAY CLOSE SE · MONEYCONTROL, 21 DEC 2026</div>
    </AbsoluteFill>
  );
};

/** CTA: apply ya ruko */
const Cta: React.FC = () => {
  const f = useCurrentFrame() + F(W(123));
  const box = (at: number, t: string, bg: string, c: string, left: number) => {
    const k = io(f, F(at), 8);
    return <div style={{ position: "absolute", top: TOP + 300, left, width: 400, height: 300, borderRadius: 30, background: bg, color: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 120, transform: `scale(${0.6 + 0.4 * k}) rotate(${left < 400 ? -3 : 3}deg)`, opacity: k }}>{t}</div>;
  };
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: TOP + 110, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 96, color: "#FFFFFF", opacity: io(f, F(W(123)), 8) }}>AGLA IPO AAYE TOH?</div>
      {box(W(127), "APPLY", LIME, INK, 120)}
      {box(W(130), "RUKO", ALERT, "#FFFFFF", 560)}
      <div style={{ position: "absolute", top: TOP + 720, left: 0, right: 0, textAlign: "center", opacity: io(f, F(W(131)), 8) }}>
        <span style={{ background: "#FFFFFF", color: INK, fontFamily: DISPLAY, fontSize: 72, padding: "12px 34px", borderRadius: 50 }}>COMMENT KARO ↓</span>
      </div>
    </AbsoluteFill>
  );
};

const SQ_SFX: [number, string, number][] = [
  [0.02, "slam", 0.12], [W(2), "pop", 0.1], [W(8), "pop", 0.1], [W(11), "slam", 0.12],
  [W(14), "whoosh_fast", 0.1], [W(32), "rise", 0.08], [W(39), "slam", 0.1],
  [W(41), "glitch_burst", 0.1], [W(48), "marker", 0.1], [W(49), "whoosh_fast", 0.08], [W(50), "marker", 0.1],
  [W(51), "glitch_short", 0.1], [W(56), "marker", 0.1], [W(57), "slam", 0.1], [W(59), "whoosh_soft", 0.08], [W(63), "marker", 0.1],
  [W(74), "whoosh_fast", 0.08], [W(77), "pop", 0.08], [W(79), "pop", 0.08], [W(85), "pop", 0.08],
  [W(87), "rise", 0.1], [W(90), "slam", 0.13], [W(91), "glitch_burst", 0.1], [W(93), "marker", 0.1],
  [W(94), "whoosh_soft", 0.08], [W(105), "marker", 0.1], [W(107), "whoosh_fast", 0.08], [W(115), "pop", 0.08], [W(118), "pop", 0.08], [W(121), "pop", 0.08],
  [W(123), "whoosh_fast", 0.08], [W(127), "pop", 0.1], [W(130), "pop", 0.1], [W(131), "click", 0.1], [END_AT, "whoosh_deep", 0.1],
];
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.07} total={durationInFrames} />
    {SQ_SFX.map(([t, n, v], i) => (
      <Sequence key={i} from={Math.max(0, F(t))} layout="none"><Audio src={staticFile(`sfx/sq/${n}.wav`)} volume={v} /></Sequence>
    ))}
  </>
);

const Visuals: React.FC = () => (
  <>
    {/* 1 hook */}
    <Shot a={0} b={W(14)}><Hook /></Shot>
    {/* 2 fifteen IPOs → 5 up / 10 down */}
    <Shot a={W(14)} b={W(25)}><Dots a={W(16)} splitAt={99} s0={W(14)} /></Shot>
    <Shot a={W(25)} b={W(41)}><Bars s0={W(25)} /></Shot>
    {/* 3 SBI Funds real page */}
    <Shot a={W(41)} b={W(49)} glitch>
      <SqUIInsert durationSec={W(49) - W(41)} src={G.sbi} sourceSize={[1800, 2000]} crop={CROP} w={840} caption="groww.in · 29 Dec 2026" captionAt={0.2} captionTop
        marks={[{ in: 0.2, rect: [84, 604, 470, 56], style: "underline" }, { in: W(48) - W(41) - 0.05, rect: PRICE(186) }]} />
      <Tag at={W(48) - W(41)} text="₹8,166" top={800} bg={ALERT} c="#FFFFFF" size={130} pct="−18.3%" />
    </Shot>
    {/* 4 Moneyview */}
    <Shot a={W(49)} b={W(51)}>
      <SqUIInsert durationSec={W(51) - W(49)} src={G.mv} sourceSize={[1800, 2000]} crop={CROP} w={840} clipping tilt={1.4} caption="groww.in" captionAt={0.1} captionTop
        marks={[{ in: W(50) - W(49) - 0.05, rect: PRICE(160) }]} />
      <Tag at={W(50) - W(49)} text="₹8,293" top={800} bg={ALERT} c="#FFFFFF" size={130} pct="−17.1%" />
    </Shot>
    {/* 5 Turtlemint */}
    <Shot a={W(51)} b={W(57)} glitch>
      <SqUIInsert durationSec={W(57) - W(51)} src={G.tm} sourceSize={[1800, 2000]} crop={CROP} w={840} caption="groww.in · 29 Dec 2026" captionAt={0.2} captionTop
        marks={[{ in: 0.2, rect: [84, 604, 520, 56], style: "underline" }, { in: W(56) - W(51) - 0.05, rect: PRICE(160) }]} />
      <Tag at={W(56) - W(51)} text="₹4,059" top={800} bg={ALERT} c="#FFFFFF" size={130} pct="−59.4%" />
    </Shot>
    {/* 6 why: centre word, then IRDAI rule */}
    <Shot a={W(57)} b={W(59)}><SqCenterWord durationSec={W(59) - W(57)} text="KYUN?" inAt={0} /></Shot>
    <Shot a={W(59)} b={W(74)}>
      <SqDocInsert durationSec={W(74) - W(59)} brand="1 · RULES" title="IRDAI consultation paper, Sept 2026" source="Moneycontrol, 22 Dec 2026"
        quote="…proposing changes to insurance distribution economics, including a recalibration of commission structures." inAt={0.3} />
      <Tag at={W(71) - W(59)} text="−59%" top={700} bg={ALERT} c="#FFFFFF" label="TURTLEMINT" size={110} />
    </Shot>
    {/* 7 mood: checklist */}
    <Shot a={W(74)} b={W(87)}>
      <SqChecklist durationSec={W(87) - W(74)} title="2 · MARKET KA MOOD" items={["Mehenga crude oil", "West Asia tension", "Market correction"]}
        titleAt={0.1} firstAt={W(77) - W(74)} secondAt={W(79) - W(74)} thirdAt={W(85) - W(74)} />
    </Shot>
    {/* 8 winner reveal */}
    <Shot a={W(87)} b={W(91)}><SqCenterWord durationSec={W(91) - W(87)} text="KISSHT" inAt={W(90) - W(87)} sub="jeetne wala" /></Shot>
    <Shot a={W(91)} b={W(96)} glitch>
      <SqUIInsert durationSec={W(96) - W(91)} src={G.ki} sourceSize={[1800, 2000]} crop={CROP} w={840} caption="groww.in · OnEMI (Kissht)" captionAt={0.1} captionTop
        marks={[{ in: W(93) - W(91) - 0.05, rect: PRICE(176) }]} />
      <Tag at={W(93) - W(91)} text="₹15,180" top={800} size={130} pct="+51.8%" />
    </Shot>
    {/* 9 why Kissht: price */}
    <Shot a={W(96)} b={W(107)}>
      <SqDocInsert durationSec={W(107) - W(96)} brand="DAAM SASTA THA" title="Kissht (OnEMI) IPO valuation" source="Moneycontrol, 22 Dec 2026"
        quote="…valued at around 1.4 times its FY25 price-to-book value." inAt={0.3} />
      <Tag at={W(105) - W(96)} text="1.4x BOOK" top={800} size={110} />
    </Shot>
    {/* 10 how to catch the trap: tree */}
    <Shot a={W(107)} b={W(123)}>
      <SqTree durationSec={W(123) - W(107)} root="TRAP KAISE PAKDO" items={["Bheed mein mat kudo", "Pehle daam dekho", "Phir apply karo"]}
        rootAt={0.1} firstAt={W(115) - W(107)} secondAt={W(118) - W(107)} thirdAt={W(121) - W(107)} />
    </Shot>
    {/* 11 CTA */}
    <Shot a={W(123)} b={END_AT + 0.35}><Cta /></Shot>
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: "#000000" }} />
    <Visuals />
    <Header />
    <Chip words={words} keys={KEYS} top={1395} />
    <div style={{ position: "absolute", top: 1505, left: 120, right: 120, textAlign: "center", fontFamily: DISPLAY, fontSize: 24, color: "#8A8A8A" }}>
      Listing-day close se, 29 Dec 2026 tak · Source: Moneycontrol, Groww · Advice nahi
    </div>
    <Sequence from={F(END_AT)} layout="none"><AbsoluteFill><PPEndGraphic /></AbsoluteFill></Sequence>
    <Sounds />
  </ReelFrame>
);
