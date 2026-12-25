// Reel "pp-1000hustle" (Paisa Plot): ₹24,000 sirf ₹1,000 se. Priya (example character) starts mehndi with ₹1,000.
// Pure example math, said as an example on screen and in voice: ₹2,000/mahina x 12 = ₹24,000; June = ₹12,000.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx, Shake } from "../../motion";
import { ALERT, Chip, DISPLAY, Headline, INK, LIME, MONO, MUTED, PAPER, PlotFrame, Sticker, type Surface } from "../../paisaplot/Plot";
import { Person, RoomBG, StageBG, StreetBG } from "../../paisaplot/People";
import words from "../../../public/reels/pp-1000hustle/captions.words.json";

export const AUDIO = "reels/pp-1000hustle/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.2) * 30);
export const durationInFrames = END;
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const rnd = (s: number) => { const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const WHITE = "#FFFFFF";
const KEYS = /^(₹24,000[.!]*|₹1,000\??|₹2,000[.]*|₹12,000\.?|kaise|priya|bank|mehndi|wapas|plot|june|december|guarantee|example|screenshot|comment|follow|paisa)[.,!?:]*$/i;

const S = {
  hook: [0, W(8)], opts: [W(8), W(35)], save: [W(35), W(44)], bank: [W(44), W(54)], idea: [W(54), W(64)], kit: [W(64), W(73)],
  first: [W(73), W(80)], back: [W(80), W(88)], chart: [W(88), W(104)], cmp: [W(104), W(116)], warn: [W(116), W(129)],
  shot: [W(129), W(135)], cta: [W(135), W(149)], loop: [W(149), END],
} as const;
const CH = 14;
const PRIYA = { shirt: "#E8564A", pants: "#2C3E66", hair: "long" as const };
const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string }> = ({ s, surface, ch, label }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} />
);
const Slam: React.FC<{ at: number; text: string; top: number; size?: number; sub?: string; bg?: string; c?: string }> = ({ at, text, top, size = 170, sub, bg = LIME, c = INK }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", top, left: 90, width: 760, textAlign: "center", transform: `scale(${pop(f, at)}) rotate(-2deg)` }}>
      <span style={{ display: "inline-block", background: bg, color: c, fontFamily: DISPLAY, fontSize: size, lineHeight: 1.05, padding: "0 28px", border: `6px solid ${INK}`, borderRadius: 18, boxShadow: `12px 12px 0 ${INK}` }}>{text}</span>
      {sub && <div style={{ marginTop: 18, fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: INK }}><span style={{ background: WHITE, padding: "4px 14px", borderRadius: 8, border: `3px solid ${INK}` }}>{sub}</span></div>}
    </div>
  );
};
const Emo: React.FC<{ at: number; name: string; x: number; y: number; size?: number; label?: string }> = ({ at, name, x, y, size = 150, label }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const bob = Math.sin((f - at) / 8) * 6;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: x, top: y + bob, width: size + 60, textAlign: "center", transform: `scale(${pop(f, at)})` }}>
      <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size }} />
      {label && <div style={{ marginTop: 6, fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK }}><span style={{ background: WHITE, border: `3px solid ${INK}`, borderRadius: 8, padding: "2px 10px" }}>{label}</span></div>}
    </div>
  );
};
const NOTE = staticFile("notes/100-front.png");
const NoteRain: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => {
        const t0 = at + Math.floor(rnd(i) * 30), y = (f - t0) * (22 + rnd(i + 4) * 14) - 250;
        if (f < t0 || y > 2000) return null;
        return <Img key={i} src={NOTE} style={{ position: "absolute", left: rnd(i + 7) * 900 - 60, top: y, width: 220, transform: `rotate(${(f - t0) * (rnd(i + 2) - 0.5) * 9}deg)`, opacity: 0.95 }} />;
      })}
    </>
  );
};
const Counter: React.FC<{ at: number; from: number; to: number; dur: number; top: number; label: string }> = ({ at, from, to, dur, top, label }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const n = interpolate(f, [at, at + dur], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 760, top, textAlign: "center", transform: `scale(${pop(f, at)})` }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 170, color: INK, lineHeight: 1 }}><span style={{ background: LIME, padding: "0 24px", border: `6px solid ${INK}`, borderRadius: 18, boxShadow: `10px 10px 0 ${INK}` }}>{fmt(n)}</span></div>
    </div>
  );
};

const OptCard: React.FC<{ at: number; em: string; t: string; i: number; pick: number }> = ({ at, em, t, i, pick }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const chosen = i === 3 && f >= pick, dim = i !== 3 && f >= pick;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90 + (i % 2) * 380, top: 500 + Math.floor(i / 2) * 320, width: 350, height: 280, borderRadius: 22, background: chosen ? LIME : WHITE, border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, opacity: dim ? 0.35 : 1, transform: `scale(${pop(f, at) * (chosen ? 1.06 : 1)})` }}>
      <Img src={staticFile(`emoji/${em}.png`)} style={{ width: 120, height: 120 }} />
      <div style={{ fontFamily: DISPLAY, fontSize: 44, color: INK, textAlign: "center", lineHeight: 1, whiteSpace: "pre-line" }}>{t}</div>
    </div>
  );
};

// ---------- 12-month chart: ₹2,000 each ----------
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const COLS = 3, GX = 90, GY = 470, CW = 260, RH = 140;
const doneAt = (k: number) => {
  if (k <= 3) return W(93 + k); // January, February, March spoken
  if (k <= 6) return W(96) + Math.round(((k - 3) / 3) * (W(99) - W(96)));
  return W(100) + Math.round(((k - 6) / 6) * (W(103) - W(100)));
};
const Chart: React.FC<{ at: number; all?: boolean }> = ({ at, all }) => {
  const f = useCurrentFrame();
  const n = all ? 12 : MONTHS.filter((_, i) => f >= doneAt(i + 1)).length;
  return (
    <>
      {MONTHS.map((m, i) => {
        const x = GX + (i % COLS) * CW, y = GY + Math.floor(i / COLS) * RH;
        if (f < at + i * 2) return null;
        const done = all || f >= doneAt(i + 1);
        const fresh = !all && done && f < doneAt(i + 1) + 5;
        return (
          <div key={m} data-el="card" data-kind="content" style={{ position: "absolute", left: x + 8, top: y + 8, width: CW - 16, height: RH - 16, borderRadius: 14, background: done ? LIME : "#1E1E1E", border: `4px solid ${done ? INK : "#444"}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: done ? INK : WHITE, transform: `scale(${fresh ? 1.12 : 1})` }}>
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>{m}</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 52, lineHeight: 1 }}>₹2,000</div>
          </div>
        );
      })}
      {f >= at && <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 90, width: 780, top: GY + 4 * RH + 30, display: "flex", alignItems: "baseline", gap: 20 }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: MUTED }}>KAMAI</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 96, color: n === 12 ? LIME : WHITE, lineHeight: 1 }}>{fmt(n * 2000)}</div>
      </div>}
    </>
  );
};
const Bar: React.FC<{ at: number; label: string; value: string; h: number; x: number; color: string }> = ({ at, label, value, h, x, color }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const base = 1260;
  return (
    <>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: x, width: 260, top: base - h * k, height: h * k, background: color, border: `5px solid ${INK}`, borderRadius: "14px 14px 0 0", boxShadow: `8px 0 0 ${INK}` }} />
      <div style={{ position: "absolute", left: x - 20, width: 300, top: base - h * k - 90, textAlign: "center", fontFamily: DISPLAY, fontSize: 64, color: INK, opacity: k }}>{value}</div>
      <div style={{ position: "absolute", left: x - 20, width: 300, top: base + 16, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK }}>{label}</div>
    </>
  );
};

const Visuals: React.FC = () => (
  <>
    {/* 1 hook: big number first */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="ink" ch={1} label="₹1,000 KA PLOT" />
      <StageBG from={-10} />
      <Slam at={-12} text="₹24,000" top={330} size={210} />
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 640, left: 60, right: 120, textAlign: "center", fontFamily: DISPLAY, fontSize: 70, color: PAPER, lineHeight: 1.05 }}>SIRF <span style={{ background: LIME, color: INK, padding: "0 12px", border: `4px solid ${INK}`, borderRadius: 10 }}>₹1,000</span> SE</div>
      <Sticker at={W(4)} text="KAISE? END TAK DEKHO ↓" top={800} left={360} rotate={3} tone="alert" size={38} />
      <Person {...PRIYA} x={290} feet={1400} h={500} pose="point" mouth="grin" at={-12} />
    </SceneBlock>

    {/* 2 four options, then pick mehndi as the example */}
    <SceneBlock name="opts" from={S.opts[0]} to={S.opts[1]}>
      <Frame s="opts" surface="paper" ch={2} label="₹1,000 SE 4 KAAM" />
      <Headline surface="paper" size={100} top={330} align="center" lines={[[{ t: "₹1,000 SE", at: S.opts[0] + 2 }, { t: "4 KAAM", at: W(11), accent: true }]]} />
      <OptCard at={W(17)} em="write" t={"RESUME /\nBIODATA"} i={0} pick={W(26)} />
      <OptCard at={W(21)} em="mobile-phone" t={"WHATSAPP\nRESELLING"} i={1} pick={W(26)} />
      <OptCard at={W(23)} em="bookmark" t="TUITION" i={2} pick={W(26)} />
      <OptCard at={W(25)} em="sparkles" t="MEHNDI" i={3} pick={W(26)} />
      <Sticker at={W(26)} text="EXAMPLE: PRIYA" top={1170} left={330} rotate={-3} tone="alert" size={40} />
    </SceneBlock>

    {/* 2 Priya saved ₹1,000 */}
    <SceneBlock name="save" from={S.save[0]} to={S.save[1]}>
      <Frame s="save" surface="paper" ch={3} label="EK EXAMPLE" />
      <RoomBG from={S.save[0] - 15} night={false} />
      <Headline surface="paper" size={110} top={340} align="center" lines={[[{ t: "PRIYA:", at: S.save[0] + 2 }, { t: "₹1,000", at: W(37), accent: true }]]} />
      <Sticker at={S.save[0] + 4} text="EXAMPLE" top={250} left={700} rotate={4} tone="ink" size={26} />
      <Emo at={W(37)} name="money-bag" x={560} y={620} size={170} label="BACHAT" />
      <Sticker at={W(40)} text="BANK MEIN NAHI!" top={900} left={480} rotate={-3} tone="alert" size={42} />
      <Person {...PRIYA} x={280} feet={1400} h={500} pose="hold" mouth="smile" at={S.save[0] - 15} />
    </SceneBlock>

    {/* 3 bank pays little */}
    <SceneBlock name="bank" from={S.bank[0]} to={S.bank[1]}>
      <Frame s="bank" surface="paper" ch={4} label="BANK MEIN?" />
      <Emo at={S.bank[0] + 2} name="bank" x={330} y={400} size={240} />
      <Headline surface="paper" size={96} top={780} align="center" lines={[[{ t: "SAAL BHAR:", at: W(47) }, { t: "KUCH ₹", at: W(50), accent: true }]]} />
      <Emo at={W(51)} name="coin" x={420} y={950} size={90} label="BYAAJ" />
    </SceneBlock>

    {/* 4 the idea: mehndi */}
    <SceneBlock name="idea" from={S.idea[0]} to={S.idea[1]}>
      <Frame s="idea" surface="ink" ch={5} label="PRIYA KA PLAN" />
      <StageBG from={S.idea[0] - 15} />
      <Headline surface="ink" size={120} top={340} align="center" lines={[[{ t: "TOH KYA KIYA?", at: S.idea[0] + 2 }]]} />
      <Slam at={W(59)} text="MEHNDI ✋" sub="KA KAAM" top={560} size={160} />
      <Person {...PRIYA} x={540} feet={1400} h={440} pose="cheer" mouth="grin" at={W(59)} />
    </SceneBlock>

    {/* 5 the kit */}
    <SceneBlock name="kit" from={S.kit[0]} to={S.kit[1]}>
      <Frame s="kit" surface="paper" ch={6} label="₹1,000 KA SAAMAN" />
      <Headline surface="paper" size={104} top={340} align="center" lines={[[{ t: "₹1,000", at: S.kit[0] + 2, accent: true }, { t: "MEIN:", at: S.kit[0] + 4 }]]} />
      <Emo at={W(66)} name="write" x={130} y={560} size={190} label="MEHNDI CONES" />
      <Emo at={W(70)} name="bookmark" x={540} y={560} size={190} label="DESIGN BOOK" />
      <Sticker at={W(72)} text="BAS." top={900} left={380} rotate={-4} tone="lime" size={70} />
    </SceneBlock>

    {/* 6 first month: ₹2,000 */}
    <SceneBlock name="first" from={S.first[0]} to={S.first[1]}>
      <Frame s="first" surface="paper" ch={7} label="PEHLA MAHINA" />
      <StreetBG from={S.first[0] - 15} />
      <Emo at={W(75)} name="house" x={110} y={420} size={110} />
      <Emo at={W(75) + 4} name="house" x={360} y={400} size={110} />
      <Emo at={W(75) + 8} name="house" x={610} y={420} size={110} />
      <Sticker at={W(76)} text="ORDER! ORDER!" top={600} left={330} rotate={-2} tone="ink" size={34} />
      <Counter at={W(78)} from={0} to={2000} dur={14} top={720} label="KAMAI" />
      <Person {...PRIYA} x={790} feet={1400} h={420} pose="cheer" mouth="grin" at={S.first[0] - 15} flip />
    </SceneBlock>

    {/* 7 ₹1,000 back */}
    <SceneBlock name="back" from={S.back[0]} to={S.back[1]}>
      <Frame s="back" surface="ink" ch={8} label="LAGAYA PAISA?" />
      <StageBG from={S.back[0] - 15} />
      <Headline surface="ink" size={110} top={340} align="center" lines={[[{ t: "WOH ₹1,000?", at: S.back[0] + 2 }]]} />
      <Shake at={W(87)} strength={12}><Slam at={W(83)} text="WAPAS ✅" sub="PEHLE HI MAHINE MEIN" top={600} size={170} /></Shake>
    </SceneBlock>

    {/* 8 the plot: 12 months */}
    <SceneBlock name="chart" from={S.chart[0]} to={S.chart[1]}>
      <Frame s="chart" surface="ink" ch={9} label="AB PLOT DEKHO" />
      <Headline surface="ink" size={96} top={320} align="left" lines={[[{ t: "HAR MAHINE", at: S.chart[0] + 2 }, { t: "₹2,000", at: W(93), accent: true }]]} />
      <Chart at={S.chart[0] + 4} />
      <Sticker at={W(99)} text="JUNE: ₹12,000" top={GY + 2 * RH - 10} left={560} rotate={3} tone="lime" size={30} />
    </SceneBlock>

    {/* 9 bank vs mehndi */}
    <SceneBlock name="cmp" from={S.cmp[0]} to={S.cmp[1]}>
      <Frame s="cmp" surface="paper" ch={10} label="BANK VS PLOT" />
      <Headline surface="paper" size={96} top={330} align="center" lines={[[{ t: "BANK MEIN", at: S.cmp[0] + 2 }, { t: "HOTE TOH?", at: W(108), accent: true }]]} />
      <Bar at={W(105)} label="MEHNDI" value="₹24,000" h={560} x={150} color={LIME} />
      <Bar at={W(111)} label="BANK" value="₹1,000+" h={90} x={510} color={WHITE} />
    </SceneBlock>

    {/* 10 not a guarantee */}
    <SceneBlock name="warn" from={S.warn[0]} to={S.warn[1]}>
      <Frame s="warn" surface="paper" ch={11} label="DHYAAN RAKHO" />
      <RoomBG from={S.warn[0] - 15} night={false} />
      <Slam at={S.warn[0] + 3} text="GUARANTEE NAHI" sub="YE EXAMPLE HAI" top={380} size={110} bg={ALERT} c={WHITE} />
      <Sticker at={W(124)} text="CHHOTA SHURU KARO" top={720} left={360} rotate={-3} tone="lime" size={38} />
      <Sticker at={W(127)} text="PHIR BADHAO ↑" top={820} left={460} rotate={2} tone="ink" size={38} />
      <Person {...PRIYA} x={220} feet={1400} h={460} pose="think" mouth="smile" at={S.warn[0] - 15} />
    </SceneBlock>

    {/* 11 clean chart for the screenshot */}
    <SceneBlock name="shot" from={S.shot[0]} to={S.shot[1]}>
      <Frame s="shot" surface="ink" ch={12} label="SCREENSHOT LO" />
      <Headline surface="ink" size={90} top={320} align="left" lines={[[{ t: "₹1,000 SE", at: S.shot[0] + 1 }, { t: "₹24,000", at: S.shot[0] + 1, accent: true }]]} />
      <Chart at={S.shot[0]} all />
    </SceneBlock>

    {/* 12 comment + follow */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="paper" ch={13} label="TUMHARI BAARI" />
      <RoomBG from={S.cta[0] - 15} night={false} />
      <Headline surface="paper" size={96} top={330} align="center" lines={[[{ t: "AAP ₹1,000 SE", at: S.cta[0] + 2 }, { t: "KYA SHURU KAROGE?", at: W(138), accent: true }]]} />
      <Sticker at={W(141)} text="💬 COMMENT KARO ↓" top={720} left={140} rotate={-3} tone="alert" size={44} />
      <Sticker at={W(145)} text="🔔 FOLLOW @the.paisa.plot" top={860} left={200} rotate={2} tone="lime" size={36} />
      <Person {...PRIYA} x={790} feet={1400} h={420} pose="wave" mouth="grin" at={S.cta[0] - 15} flip />
    </SceneBlock>

    {/* 13 loop back to the hook */}
    <SceneBlock name="loop" from={S.loop[0]} to={S.loop[1]}>
      <Frame s="loop" surface="ink" ch={14} label="YAAD RAKHNA" />
      <StageBG from={S.loop[0] - 15} />
      <NoteRain at={W(157)} />
      <Slam at={W(157)} text="₹24,000" top={330} size={210} />
      <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 640, left: 60, right: 120, textAlign: "center", fontFamily: DISPLAY, fontSize: 66, color: PAPER, lineHeight: 1.05 }}>AGLI BAAR <span style={{ background: LIME, color: INK, padding: "0 12px", border: `4px solid ${INK}`, borderRadius: 10 }}>₹1,000</span> BACHEN...</div>
      <Person {...PRIYA} x={290} feet={1400} h={500} pose="point" mouth="grin" at={S.loop[0] - 10} />
    </SceneBlock>
  </>
);

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={F(0.05)} name="impact" volume={0.45} />
    <Sfx at={W(4)} name="glitch" volume={0.3} />
    {[17, 21, 23, 25].map((i) => <Sfx key={"o" + i} at={W(i)} name="pop" volume={0.35} />)}
    <Sfx at={W(26)} name="ding" volume={0.45} />
    {[S.opts, S.save, S.bank, S.idea, S.kit, S.first, S.back, S.chart, S.cmp, S.warn, S.shot, S.cta, S.loop].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    {[37, 40, 51, 59, 66, 70, 72, 75, 76].map((i) => <Sfx key={"p" + i} at={W(i)} name="pop" volume={0.35} />)}
    <Sfx at={W(78)} name="ding" volume={0.45} />
    <Sfx at={W(87)} name="boom" volume={0.5} />
    {[94, 95, 96, 97, 98, 99, 100, 101, 102].map((i) => <Sfx key={"t" + i} at={W(i)} name="tick" volume={0.3} />)}
    <Sfx at={W(103)} name="boom" volume={0.55} />
    <Sfx at={W(122)} name="impact" volume={0.45} />
    <Sfx at={W(132)} name="click" volume={0.45} />
    <Sfx at={W(145)} name="click" volume={0.4} />
    <Sfx at={W(157)} name="boom" volume={0.5} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: PAPER }} />
    <Visuals />
    <Chip words={words} keys={KEYS} top={1430} />
    <Sounds />
  </ReelFrame>
);
