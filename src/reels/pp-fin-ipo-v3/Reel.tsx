// Reel "pp-fin-ipo-v3" (Paisa Plot), v2 re-cut (30 Dec): winner first, IRDAI/crude cut to one line. IPO trap, 2026 finance IPOs, prices of 29 Dec 2026 (script approved 29 Dec).
// Template: Square Explainer kit (src/sqkit) — black 9:16, centred square stage, real Groww pages with marker highlights,
// glitch cuts, a different list design per list, centre words; our lime brand, rolling numbers and PPEndGraphic.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll } from "../../motion";
import { ALERT, Chip, DISPLAY, INK, LIME } from "../../paisaplot/Plot";
import { PPEndGraphic, END_GRAPHIC_FRAMES } from "../../paisaplot/EndGraphic";
import { SqShot, SqUIInsert, SqCenterWord, SqDocInsert, SqTree } from "../../sqkit/Shot";
import words from "../../../public/reels/pp-fin-ipo-v3/captions.words.json";

export const AUDIO = "reels/pp-fin-ipo-v3/vo.wav";
const W = (i: number) => words[i].start;
const F = (s: number) => Math.round(s * 30);
const END_AT = W(105) + 0.05;                     // end graphic lands on "bhejo"
export const durationInFrames = F(END_AT) + END_GRAPHIC_FRAMES;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const TOP = 420; // square top (kit)
const KEYS = /^(₹10,000|₹15,180|₹4,059|₹8,166|₹8,293|trap|15|5|10|sbi|moneyview|turtlemint|kissht!?|wajah|alag-alag|daam|1\.4|bheed|apply|ruko|comment|dost)[.,!?:…]*$/i;
const G = { sbi: "reels/pp-fin-ipo-v3/stills/groww_sbi.png", mv: "reels/pp-fin-ipo-v3/stills/groww_mv.png", tm: "reels/pp-fin-ipo-v3/stills/groww_turtle.png", ki: "reels/pp-fin-ipo-v3/stills/groww_kissht.png" };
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
  const ch = [W(14), W(33), W(57), W(73), W(76), W(92)].filter((x) => f >= F(x)).length + 1;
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
  const upAt = F(W(48)), downAt = F(W(54));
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

/** hook: frame 1 = "15 IPO · sirf 5 upar" + ₹10,000 → ₹15,180 (rolling), then "ya ₹4,059", then TRAP? */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const lo = io(f, F(W(7)), 8);
  const tr = io(f, F(W(11)), 6);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: TOP + 30, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#FFFFFF", color: INK, fontFamily: DISPLAY, fontSize: 66, padding: "8px 30px", borderRadius: 16 }}>
          <Roll text="15" at={0} dur={12} /> IPO · SIRF <Roll text="5" at={0} dur={12} /> UPAR
        </span>
      </div>
      <div style={{ position: "absolute", top: TOP + 170, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 140, color: "#FFFFFF", lineHeight: 1 }}>
        <Roll text="₹10,000" at={0} dur={14} /> →
      </div>
      <div style={{ position: "absolute", top: TOP + 330, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ display: "inline-block", background: LIME, color: INK, fontFamily: DISPLAY, fontSize: 230, lineHeight: 1, padding: "16px 44px", borderRadius: 30, transform: "rotate(-2deg)" }}>
          <Roll text="₹15,180" at={0} dur={18} />
        </span>
      </div>
      <div style={{ position: "absolute", top: TOP + 640, left: 0, right: 0, textAlign: "center", opacity: lo, transform: `translateY(${(1 - lo) * 40}px)` }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 64, color: "#FFFFFF" }}>YA </span>
        <span style={{ background: ALERT, color: "#FFFFFF", fontFamily: DISPLAY, fontSize: 110, padding: "6px 28px", borderRadius: 20 }}><Roll text="₹4,059" at={F(W(8))} dur={16} /></span>
      </div>
      <div style={{ position: "absolute", top: TOP + 810, left: 0, right: 0, textAlign: "center", opacity: tr, transform: `scale(${0.7 + 0.3 * tr})` }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 120, color: "#FFFFFF", borderBottom: `10px solid ${ALERT}` }}>TRAP?</span>
      </div>
    </AbsoluteFill>
  );
};

/** one line instead of the IRDAI / crude section */
const Nateeja: React.FC<{ s0: number }> = ({ s0 }) => {
  const f = useCurrentFrame() + F(s0);
  const k = io(f, F(W(75)) + 6, 8);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: TOP + 160, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 110, color: "#FFFFFF", opacity: io(f, F(s0), 5) }}>WAJAH ALAG-ALAG</div>
      <div style={{ position: "absolute", top: TOP + 360, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 70, color: "#9A9A9A", opacity: k }}>NATEEJA EK:</div>
      <div style={{ position: "absolute", top: TOP + 460, left: 0, right: 0, textAlign: "center", opacity: k, transform: `scale(${0.6 + 0.4 * k}) rotate(-2deg)` }}>
        <span style={{ display: "inline-block", background: ALERT, color: "#FFFFFF", fontFamily: DISPLAY, fontSize: 170, lineHeight: 1, padding: "18px 44px", borderRadius: 28 }}>PAISA DOOBA</span>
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
        <span style={{ fontFamily: DISPLAY, fontSize: 88, color: ALERT }}><Roll text="10" at={F(W(55)) - F(s0)} dur={10} /> NEECHE</span>
      </div>
      <div style={{ position: "absolute", top: TOP + 920, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 30, color: "#9A9A9A" }}>LISTING-DAY CLOSE SE · MONEYCONTROL, 21 DEC 2026</div>
    </AbsoluteFill>
  );
};

/** CTA: apply ya ruko */
const Cta: React.FC = () => {
  const f = useCurrentFrame() + F(W(92));
  const box = (at: number, t: string, bg: string, c: string, left: number) => {
    const k = io(f, F(at), 8);
    return <div style={{ position: "absolute", top: TOP + 300, left, width: 400, height: 300, borderRadius: 30, background: bg, color: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 120, transform: `scale(${0.6 + 0.4 * k}) rotate(${left < 400 ? -3 : 3}deg)`, opacity: k }}>{t}</div>;
  };
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: TOP + 110, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 96, color: "#FFFFFF", opacity: io(f, F(W(92)), 8) }}>AGLA IPO AAYE TOH?</div>
      {box(W(96), "APPLY", LIME, INK, 120)}
      {box(W(99), "RUKO", ALERT, "#FFFFFF", 560)}
      <div style={{ position: "absolute", top: TOP + 720, left: 0, right: 0, textAlign: "center", opacity: io(f, F(W(100)), 8) }}>
        <span style={{ background: "#FFFFFF", color: INK, fontFamily: DISPLAY, fontSize: 72, padding: "12px 34px", borderRadius: 50 }}>COMMENT KARO ↓</span>
      </div>
    </AbsoluteFill>
  );
};

const SQ_SFX: [number, string, number][] = [
  [0.02, "slam", 0.12], [W(8), "pop", 0.1], [W(11), "slam", 0.12],
  [W(14), "rise", 0.1], [W(16), "slam", 0.13], [W(17), "glitch_burst", 0.1], [W(19), "marker", 0.1],
  [W(21), "whoosh_soft", 0.08], [W(31), "marker", 0.1],
  [W(33), "whoosh_fast", 0.1], [W(44), "whoosh_fast", 0.08], [W(48), "rise", 0.08], [W(55), "slam", 0.1],
  [W(57), "glitch_burst", 0.1], [W(64), "marker", 0.1], [W(65), "whoosh_fast", 0.08], [W(66), "marker", 0.1],
  [W(67), "glitch_short", 0.1], [W(72), "marker", 0.1], [W(73), "whoosh_fast", 0.08], [W(75) + 0.2, "slam", 0.12],
  [W(76), "whoosh_fast", 0.08], [W(84), "pop", 0.08], [W(88), "pop", 0.08], [W(90), "pop", 0.08],
  [W(92), "whoosh_fast", 0.08], [W(96), "pop", 0.1], [W(99), "pop", 0.1], [W(100), "click", 0.1], [END_AT, "whoosh_deep", 0.1],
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
    {/* 2 winner first: Kissht */}
    <Shot a={W(14)} b={W(17)}>
      <div style={{ position: "absolute", top: TOP + 260, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 110, color: LIME }}>JEETNE WALA...</div>
      <SqCenterWord durationSec={W(17) - W(14)} text="KISSHT" inAt={W(16) - W(14)} />
    </Shot>
    <Shot a={W(17)} b={W(21)} glitch>
      <SqUIInsert durationSec={W(21) - W(17)} src={G.ki} sourceSize={[1800, 2000]} crop={CROP} w={840} caption="groww.in · OnEMI (Kissht)" captionAt={0.1} captionTop
        marks={[{ in: W(19) - W(17) - 0.05, rect: PRICE(176) }]} />
      <Tag at={W(19) - W(17) - 0.3} text="₹15,180" top={800} size={130} pct="+51.8%" />
    </Shot>
    <Shot a={W(21)} b={W(33)}>
      <SqDocInsert durationSec={W(33) - W(21)} brand="DAAM SASTA THA" title="Kissht (OnEMI) IPO valuation" source="Moneycontrol, 22 Dec 2026"
        quote="…valued at around 1.4 times its FY25 price-to-book value." inAt={0.3} />
      <Tag at={W(31) - W(21)} text="1.4x BOOK" top={800} size={110} />
    </Shot>
    {/* 3 fifteen IPOs → 5 up / 10 down */}
    <Shot a={W(33)} b={W(44)}><Dots a={W(35)} splitAt={99} s0={W(33)} /></Shot>
    <Shot a={W(44)} b={W(57)}><Bars s0={W(44)} /></Shot>
    {/* 4 losers: real pages */}
    <Shot a={W(57)} b={W(65)} glitch>
      <SqUIInsert durationSec={W(65) - W(57)} src={G.sbi} sourceSize={[1800, 2000]} crop={CROP} w={840} caption="groww.in · 29 Dec 2026" captionAt={0.2} captionTop
        marks={[{ in: 0.2, rect: [84, 604, 470, 56], style: "underline" }, { in: W(64) - W(57) - 0.05, rect: PRICE(186) }]} />
      <Tag at={W(64) - W(57)} text="₹8,166" top={800} bg={ALERT} c="#FFFFFF" size={130} pct="−18.3%" />
    </Shot>
    <Shot a={W(65)} b={W(67)}>
      <SqUIInsert durationSec={W(67) - W(65)} src={G.mv} sourceSize={[1800, 2000]} crop={CROP} w={840} clipping tilt={1.4} caption="groww.in" captionAt={0.1} captionTop
        marks={[{ in: W(66) - W(65) - 0.05, rect: PRICE(160) }]} />
      <Tag at={W(66) - W(65)} text="₹8,293" top={800} bg={ALERT} c="#FFFFFF" size={130} pct="−17.1%" />
    </Shot>
    <Shot a={W(67)} b={W(73)} glitch>
      <SqUIInsert durationSec={W(73) - W(67)} src={G.tm} sourceSize={[1800, 2000]} crop={CROP} w={840} caption="groww.in · 29 Dec 2026" captionAt={0.2} captionTop
        marks={[{ in: 0.2, rect: [84, 604, 520, 56], style: "underline" }, { in: W(72) - W(67) - 0.05, rect: PRICE(160) }]} />
      <Tag at={W(72) - W(67)} text="₹4,059" top={800} bg={ALERT} c="#FFFFFF" size={130} pct="−59.4%" />
    </Shot>
    {/* 5 one line: wajah alag, nateeja ek */}
    <Shot a={W(73)} b={W(76)}><Nateeja s0={W(73)} /></Shot>
    {/* 6 how to catch the trap */}
    <Shot a={W(76)} b={W(92)}>
      <SqTree durationSec={W(92) - W(76)} root="TRAP KAISE PAKDO" items={["Bheed mein mat kudo", "Pehle daam dekho", "Phir apply karo"]}
        rootAt={0.1} firstAt={W(84) - W(76)} secondAt={W(88) - W(76)} thirdAt={W(90) - W(76)} />
    </Shot>
    {/* 7 CTA */}
    <Shot a={W(92)} b={END_AT + 0.35}><Cta /></Shot>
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
