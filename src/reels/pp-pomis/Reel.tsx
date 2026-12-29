// Reel "pp-pomis" (Paisa Plot): Post Office Monthly Income Scheme. Remake of the user's reference reel, two errors fixed
// (interest is taxable; minimum is ₹1,000). Template "Post office": motion graphics with postage stamps, postmarks,
// envelopes, a red post box and a passbook. Page header, captions and fonts stay Paisa Plot. No India Post logo.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx, Shake, Roll } from "../../motion";
import { Chip, DISPLAY, INK, LIME, MONO, MUTED, PAPER, PlotFrame, type Surface } from "../../paisaplot/Plot";
import words from "../../../public/reels/pp-pomis/captions.words.json";

export const AUDIO = "reels/pp-pomis/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.0) * 30);
export const durationInFrames = END;
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const ease = (f: number, at: number, d = 12) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const thump = (f: number, at: number) => interpolate(f, [at, at + 5], [2.2, 1], { ...clamp, easing: Easing.in(Easing.quad) });
const RED = "#D7262E", RED2 = "#A51920", CREAM = "#FFF8E8", WHITE = "#FFFFFF";
const KEYS = /^(₹9,250!?|5|saal|sarkari|post|office|monthly|income|scheme|₹1,000|₹9|₹15|lakh|joint|7\.4%|₹3|₹1,850|₹5,550|tax-free|nahi|slab|tax|lock|mummy-papa|bhejo|follow)[.,!?:…]*$/i;

const S = {
  hook: [0, W(13)], name: [W(13), W(18)], where: [W(18), W(25)], limits: [W(25), W(47)], rate: [W(47), W(56)],
  math: [W(56), W(81)], warn: [W(81), W(103)], cta: [W(103), END],
} as const;
const CH = 8;
const Frame: React.FC<{ s: keyof typeof S; surface: Surface; ch: number; label: string }> = ({ s, surface, ch, label }) => (
  <PlotFrame surface={surface} chapter={ch} chapters={CH} label={label} from={S[s][0]} total={S[s][1] - S[s][0]} />
);
const E: React.FC<{ n: string; s: number; style?: React.CSSProperties }> = ({ n, s, style }) => (
  <Img src={staticFile(`emoji/${n}.png`)} style={{ width: s, height: s, display: "inline-block", verticalAlign: "middle", ...style }} />
);

/* ---------- post office kit ---------- */
/** Postage stamp with a scalloped (perforated) edge. `edge` = background colour behind the stamp. */
const Stamp: React.FC<{ at: number; top: number; left: number; w: number; h: number; rot?: number; bg?: string; edge?: string; children: React.ReactNode; el?: string }> = ({ at, top, left, w, h, rot = -3, bg = CREAM, edge = PAPER, children, el = "stamp" }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  const k = at <= 0 ? 1 : thump(f, at);
  return (
    <div data-el={el} data-kind="content" style={{ position: "absolute", top, left, width: w, height: h, transform: `rotate(${rot}deg) scale(${k})`, opacity: at <= 0 ? 1 : ease(f, at, 3), filter: "drop-shadow(8px 10px 0 rgba(18,18,18,0.9))" }}>
      <div style={{ position: "absolute", inset: 0, background: WHITE }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle, ${edge} 7px, transparent 7.5px)`, backgroundSize: "22px 22px", backgroundPosition: "-11px -11px" }} />
      <div style={{ position: "absolute", inset: 9, background: WHITE }} />
      <div style={{ position: "absolute", inset: 20, background: bg, border: `4px solid ${INK}`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>{children}</div>
    </div>
  );
};
/** Round postmark that thumps down. */
const Postmark: React.FC<{ at: number; top: number; left: number; size?: number; top1: string; mid: React.ReactNode; color?: string; rot?: number }> = ({ at, top, left, size = 260, top1, mid, color = RED, rot = -14 }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  return (
    <div data-el="postmark" data-kind="content" style={{ position: "absolute", top, left, width: size, height: size, borderRadius: "50%", border: `8px solid ${color}`, boxShadow: `inset 0 0 0 10px transparent, inset 0 0 0 14px ${color}`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color, transform: `rotate(${rot}deg) scale(${thump(f, at)})`, opacity: 0.92 * ease(f, at, 3) }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: size * 0.1, letterSpacing: 3 }}>{top1}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: size * 0.26, lineHeight: 1 }}>{mid}</div>
      <div style={{ width: "70%", height: 6, background: color, marginTop: 6 }} />
    </div>
  );
};
/** Envelope. */
const Envelope: React.FC<{ x: number; y: number; w?: number; rot?: number; label?: string; open?: number }> = ({ x, y, w = 260, rot = 0, label }) => {
  const h = w * 0.62;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, filter: "drop-shadow(6px 8px 0 rgba(18,18,18,0.85))" }}>
      <div style={{ position: "absolute", inset: 0, background: CREAM, border: `4px solid ${INK}`, borderRadius: 6 }} />
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}><polyline points={`4,4 ${w / 2},${h * 0.58} ${w - 4},4`} fill="none" stroke={INK} strokeWidth={4} /></svg>
      <div style={{ position: "absolute", right: 12, top: 10, width: w * 0.16, height: w * 0.19, background: RED, border: `3px solid ${INK}` }} />
      {label && <div style={{ position: "absolute", left: 0, right: 0, bottom: h * 0.12, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: w * 0.09, color: INK }}>{label}</div>}
    </div>
  );
};
/** Envelopes flying across the frame from `at`. */
const Mail: React.FC<{ at: number; n?: number; toX?: number; toY?: number }> = ({ at, n = 6, toX, toY }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const t0 = at + i * 5, k = interpolate(f, [t0, t0 + 22], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
        if (f < t0 || (toX !== undefined && k >= 1)) return null;
        const x0 = -300, y0 = 700 + ((i * 137) % 500);
        const x = toX !== undefined ? x0 + (toX - x0) * k : -300 + k * 1500, y = toY !== undefined ? y0 + (toY - y0) * k - Math.sin(k * Math.PI) * 200 : y0 - Math.sin(k * Math.PI) * 160;
        const sc = toX !== undefined ? interpolate(k, [0.7, 1], [1, 0], clamp) : 1;
        return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `scale(${sc})`, transformOrigin: `${x + 95}px ${y + 60}px` }}><Envelope x={x} y={y} w={190} rot={-15 + k * 30 + i * 4} /></div>;
      })}
    </>
  );
};
/** Red post box. */
const PostBox: React.FC<{ at: number; x: number; base: number; h?: number }> = ({ at, x, base, h = 520 }) => {
  const f = useCurrentFrame();
  const k = at <= 0 ? 1 : ease(f, at, 14);
  const w = h * 0.5;
  return (
    <div data-el="postbox" data-kind="content" style={{ position: "absolute", left: x, top: base - h, width: w, height: h, transform: `translateY(${(1 - k) * 700}px)` }}>
      <div style={{ position: "absolute", left: -12, right: -12, top: 0, height: w * 0.55, background: RED2, border: `5px solid ${INK}`, borderRadius: `${w}px ${w}px 10px 10px` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.5, bottom: 30, background: RED, border: `5px solid ${INK}`, borderTop: "none" }}>
        <div style={{ position: "absolute", left: "18%", right: "18%", top: 40, height: 22, background: INK, borderRadius: 11 }} />
        <div style={{ position: "absolute", left: "15%", right: "15%", top: 110, background: CREAM, border: `4px solid ${INK}`, padding: "8px 0", textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: w * 0.11, color: INK }}>POST</div>
      </div>
      <div style={{ position: "absolute", left: -20, right: -20, bottom: 0, height: 34, background: INK, borderRadius: 6 }} />
    </div>
  );
};
/** Passbook row: deposit → monthly. */
const BookRow: React.FC<{ at: number; payAt: number; dep: string; pay: string; top: number; hot?: boolean }> = ({ at, payAt, dep, pay, top, hot }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  return (
    <div data-el="row" data-kind="content" style={{ position: "absolute", left: 90, width: 760, top, height: 150, display: "flex", alignItems: "center", background: hot && f >= payAt ? LIME : WHITE, border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, borderRadius: 16, transform: `scale(${pop(f, at)})` }}>
      <div style={{ flex: 1, textAlign: "center", fontFamily: DISPLAY, fontSize: 78, color: INK }}><Roll text={dep} at={at} dur={14} /></div>
      <div style={{ fontFamily: DISPLAY, fontSize: 60, color: MUTED }}>→</div>
      <div style={{ flex: 1.25, textAlign: "center", fontFamily: DISPLAY, fontSize: 84, color: hot ? INK : RED, opacity: f >= payAt ? 1 : 0.15 }}>
        {f >= payAt ? <Roll text={pay} at={payAt} dur={20} /> : "₹ ?"}
        <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK, marginLeft: 6 }}>{f >= payAt ? "/MAHINA" : ""}</span>
      </div>
    </div>
  );
};
const STARTS = new Set<number>(Object.values(S).map((x) => x[0]));
const Big: React.FC<{ at: number; top: number; size?: number; children: React.ReactNode; color?: string; el?: string }> = ({ at, top, size = 120, children, color = INK, el = "headline" }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  if (STARTS.has(at)) return <div data-el={el} data-kind="content" style={{ position: "absolute", left: 60, width: 820, top, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 1.02, color }}>{children}</div>;
  return <div data-el={el} data-kind="content" style={{ position: "absolute", left: 60, width: 820, top, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 1.02, color, opacity: ease(f, at, 6), transform: `translateY(${(1 - ease(f, at, 8)) * 30}px)` }}>{children}</div>;
};
/** Paper texture lines (passbook ruled page). */
const Ruled: React.FC = () => (
  <AbsoluteFill style={{ opacity: 0.35, backgroundImage: `repeating-linear-gradient(transparent 0 58px, #B9B2A2 58px 60px)` }} />
);

/* ---------- scenes ---------- */
const Visuals: React.FC = () => (
  <>
    {/* 1 hook: ₹9,250 stamp */}
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Frame s="hook" surface="paper" ch={1} label="SARKARI SCHEME" />
      <Mail at={4} n={8} />
      <Stamp at={-10} top={340} left={110} w={720} h={460} rot={-3} bg={LIME}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 4 }}>HAR MAHINE</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 210, lineHeight: 1, color: INK }}><Roll text="₹9,250" at={0} dur={22} /></div>
      </Stamp>
      <Postmark at={W(4)} top={640} left={620} size={250} top1="TAK" mid={<Roll text="5 SAAL" at={W(4)} dur={10} />} />
      <MonthMail at={6} />
      <Big at={W(7)} top={1180} size={80}>KAUNSI <span style={{ background: RED, color: WHITE, padding: "0 14px" }}>SARKARI</span> SCHEME?</Big>
    </SceneBlock>

    {/* 2 name: post box */}
    <SceneBlock name="name" from={S.name[0]} to={S.name[1]}>
      <Frame s="name" surface="paper" ch={2} label="SCHEME KA NAAM" />
      <Big at={S.name[0]} top={330} size={96}>POST OFFICE</Big>
      <Big at={W(15)} top={440} size={118} color={RED}>MONTHLY INCOME</Big>
      <Big at={W(17)} top={570} size={96}>SCHEME</Big>
      <PostBox at={S.name[0]} x={330} base={1380} h={560} />
      <Mail at={W(15)} n={3} toX={400} toY={1020} />
    </SceneBlock>

    {/* 3 where */}
    <SceneBlock name="where" from={S.where[0]} to={S.where[1]}>
      <Frame s="where" surface="paper" ch={3} label="KAHAN KHULEGA" />
      <Big at={S.where[0]} top={330} size={110}>ACCOUNT KAHAN?</Big>
      <PostOfficeShop at={W(21)} />
    </SceneBlock>

    {/* 4 limits: three stamps on the passbook */}
    <SceneBlock name="limits" from={S.limits[0]} to={S.limits[1]}>
      <Frame s="limits" surface="paper" ch={4} label="KITNA DAAL SAKTE HO" />
      <Ruled />
      <Big at={S.limits[0]} top={330} size={100}>KITNA DAALOGE?</Big>
      <Stamp at={W(32)} top={480} left={90} w={380} h={300} rot={-4} el="s1">
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 3 }}>MINIMUM</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 110, lineHeight: 1 }}><Roll text="₹1,000" at={W(32)} dur={16} /></div>
      </Stamp>
      <Stamp at={W(38)} top={520} left={500} w={360} h={300} rot={3} el="s2">
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>AKELE · MAX</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 100, lineHeight: 1 }}><Roll text="₹9 LAKH" at={W(38)} dur={12} /></div>
      </Stamp>
      <Stamp at={W(44)} top={870} left={170} w={600} h={330} rot={-2} bg={LIME} el="s3">
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>JOINT ACCOUNT · MAX</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 150, lineHeight: 1 }}><Roll text="₹15 LAKH" at={W(44)} dur={14} /></div>
      </Stamp>
    </SceneBlock>

    {/* 5 rate */}
    <SceneBlock name="rate" from={S.rate[0]} to={S.rate[1]}>
      <Frame s="rate" surface="ink" ch={5} label="BYAAJ" />
      <RateScene />
    </SceneBlock>

    {/* 6 the math */}
    <SceneBlock name="math" from={S.math[0]} to={S.math[1]}>
      <Frame s="math" surface="paper" ch={6} label="HISAAB DEKHO" />
      <Ruled />
      <Big at={S.math[0]} top={330} size={96}>JAMA <span style={{ color: MUTED }}>→</span> <span style={{ color: RED }}>HAR MAHINE</span></Big>
      <BookRow at={W(59)} payAt={W(65)} dep="₹3 LAKH" pay="₹1,850" top={500} />
      <BookRow at={W(66)} payAt={W(71)} dep="₹9 LAKH" pay="₹5,550" top={700} />
      <BookRow at={W(72)} payAt={W(80)} dep="₹15 LAKH" pay="₹9,250" top={900} hot />
      <Postmark at={W(80) + 4} top={1060} left={600} size={230} top1="JOINT" mid={<Roll text="₹9,250" at={W(80) + 4} dur={16} />} />
      <Mail at={W(80)} n={6} />
    </SceneBlock>

    {/* 7 the catch */}
    <SceneBlock name="warn" from={S.warn[0]} to={S.warn[1]}>
      <Frame s="warn" surface="paper" ch={7} label="PAR DHYAAN DO" />
      <WarnScene />
    </SceneBlock>

    {/* 8 share */}
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Frame s="cta" surface="paper" ch={8} label="BHEJO" />
      <CtaScene />
    </SceneBlock>
  </>
);

/** Monthly envelopes: one per month, each with ₹9,250. */
const MonthMail: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const M = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"];
  return (
    <>
      {M.map((m, i) => {
        const a = at + i * 4;
        if (f < a) return null;
        const x = 90 + (i % 3) * 250, y = 880 + Math.floor(i / 3) * 150;
        return (
          <div key={m} style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${(1 - pop(f, a)) * 80}px)`, opacity: ease(f, a, 4) }}>
            <Envelope x={x} y={y} w={210} rot={(i % 2 ? 3 : -3)} label={f < a + 12 ? `${m} · ₹${String(Math.round(interpolate(f, [a, a + 12], [0, 9250], clamp))).replace(/(\d)(\d{3})$/, "$1,$2")}` : `${m} · ₹9,250`} />
          </div>
        );
      })}
    </>
  );
};
const PostOfficeShop: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const k = ease(f, S.where[0], 14);
  return (
    <div style={{ position: "absolute", left: 120, top: 560, width: 700, height: 720, transform: `translateY(${(1 - k) * 400}px)`, opacity: k }}>
      <div style={{ position: "absolute", left: -30, right: -30, top: 0, height: 120, background: RED, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 84, color: WHITE, letterSpacing: 6 }}>POST OFFICE</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, bottom: 0, background: CREAM, border: `5px solid ${INK}`, borderTop: "none" }}>
        <div style={{ position: "absolute", left: 50, top: 60, width: 220, height: 200, background: "#BFD9E6", border: `5px solid ${INK}` }} />
        <div style={{ position: "absolute", right: 50, top: 60, width: 220, height: 200, background: "#BFD9E6", border: `5px solid ${INK}` }} />
        <div style={{ position: "absolute", left: 250, width: 200, bottom: 0, height: 320, background: RED2, border: `5px solid ${INK}`, borderBottom: "none" }} />
      </div>
      {f >= at && (
        <div data-el="pin" data-kind="content" style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", transform: `translateY(${(1 - pop(f, at)) * -200}px)` }}>
          <E n="pin" s={120} />
          <div style={{ display: "inline-block", marginLeft: 10, background: LIME, border: `5px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, borderRadius: 14, padding: "4px 22px", fontFamily: DISPLAY, fontSize: 64, color: INK, verticalAlign: "middle" }}>NAZDEEKI</div>
        </div>
      )}
    </div>
  );
};

const RateScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Big at={S.rate[0]} top={330} size={96} color={PAPER}>BYAAJ ABHI</Big>
      <Stamp at={W(49)} top={470} left={150} w={640} h={420} rot={-3} bg={LIME} edge={INK}>
        <div style={{ fontFamily: DISPLAY, fontSize: 230, lineHeight: 1 }}><Roll text="7.4%" at={W(49)} dur={18} /></div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 36, letterSpacing: 4 }}>SAALANA</div>
      </Stamp>
      {f >= W(51) && (
        <>
          <Mail at={W(51)} n={4} toX={700} toY={1120} />
          <div data-el="bank" data-kind="content" style={{ position: "absolute", left: 120, top: 1000, display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(f, W(51))})` }}>
            <E n="bank" s={150} />
            <div style={{ fontFamily: DISPLAY, fontSize: 70, color: PAPER, lineHeight: 1 }}>HAR MAHINE<br /><span style={{ color: LIME }}>SEEDHA ACCOUNT</span></div>
          </div>
        </>
      )}
    </>
  );
};

const WarnScene: React.FC = () => {
  const f = useCurrentFrame();
  const cross = interpolate(f, [W(87), W(87) + 8], [0, 1], clamp);
  return (
    <>
      <Big at={S.warn[0]} top={330} size={110}>PAR DHYAAN DO</Big>
      <Shake at={W(87)} strength={14}>
        <div style={{ position: "absolute", inset: 0 }}>
          <Stamp at={W(85)} top={490} left={140} w={660} h={300} rot={-2} el="taxfree">
            <div style={{ fontFamily: DISPLAY, fontSize: 150, lineHeight: 1 }}>TAX-FREE</div>
          </Stamp>
          {f >= W(87) && (
            <svg width={700} height={340} style={{ position: "absolute", left: 120, top: 470 }}>
              <line x1={30} y1={30} x2={30 + 640 * cross} y2={30 + 280 * cross} stroke={RED} strokeWidth={26} strokeLinecap="round" />
              <line x1={670} y1={30} x2={670 - 640 * cross} y2={30 + 280 * cross} stroke={RED} strokeWidth={26} strokeLinecap="round" />
            </svg>
          )}
        </div>
      </Shake>
      <Big at={W(90)} top={850} size={84}>TUMHARE <span style={{ background: LIME, padding: "0 12px" }}>SLAB SE TAX</span></Big>
      {f >= W(96) && (
        <div data-el="lock" data-kind="content" style={{ position: "absolute", left: 160, top: 990, display: "flex", alignItems: "center", gap: 22, background: INK, borderRadius: 20, padding: "18px 34px", transform: `scale(${pop(f, W(96))}) rotate(-2deg)` }}>
          <E n="locked" s={100} />
          <span style={{ fontFamily: DISPLAY, fontSize: 90, color: PAPER }}><Roll text="5" at={W(96)} dur={10} /> SAAL <span style={{ color: LIME }}>LOCK</span></span>
        </div>
      )}
    </>
  );
};

const CtaScene: React.FC = () => {
  const f = useCurrentFrame();
  const fly = interpolate(f, [W(105), W(105) + 20], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <>
      <Big at={S.cta[0]} top={330} size={110}>MUMMY-PAPA KO <span style={{ color: RED }}>BHEJO</span></Big>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${fly * 900}px, ${-fly * 500}px) rotate(${fly * 20}deg)`, opacity: 1 - fly * 0.8 }}>
        <div style={{ transform: `scale(${pop(f, S.cta[0] + 2)})`, transformOrigin: "480px 700px" }}>
          <Envelope x={180} y={640} w={600} rot={-3} label="TO: MUMMY-PAPA" />
        </div>
      </div>
      {f >= W(105) + 14 && <div style={{ position: "absolute", left: 0, right: 120, top: 560, textAlign: "center", transform: `scale(${pop(f, W(105) + 14)})` }}><E n="send" s={260} /></div>}
      <Big at={W(109)} top={920} size={74}>JINHE <span style={{ background: LIME, padding: "0 12px" }}>FIXED INCOME</span> CHAHIYE</Big>
      {f >= W(112) && (
        <div data-el="follow" data-kind="content" style={{ position: "absolute", left: 140, top: 1100, background: RED, border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, borderRadius: 16, padding: "12px 30px", fontFamily: DISPLAY, fontSize: 62, color: WHITE, transform: `scale(${pop(f, W(112))}) rotate(-2deg)` }}>
          FOLLOW @the.paisa.plot
        </div>
      )}
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={F(0.05)} name="impact" volume={0.5} />
    {Array.from({ length: 8 }, (_, i) => <Sfx key={"m" + i} at={4 + i * 5} name="whoosh" volume={0.12} />)}
    <Sfx at={W(4)} name="boom" volume={0.45} />
    <Sfx at={W(7)} name="pop" volume={0.35} />
    {[S.name, S.where, S.limits, S.rate, S.math, S.warn, S.cta].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    {[15, 17, 21].map((i) => <Sfx key={"p" + i} at={W(i)} name="pop" volume={0.35} />)}
    {[32, 38, 44, 49, 85].map((i) => <Sfx key={"s" + i} at={W(i) + 3} name="impact" volume={0.45} />)}
    <Sfx at={W(51)} name="ding" volume={0.4} />
    {[59, 66, 72].map((i) => <Sfx key={"r" + i} at={W(i)} name="click" volume={0.35} />)}
    {[65, 71].map((i) => <Sfx key={"y" + i} at={W(i)} name="ding" volume={0.35} />)}
    <Sfx at={W(80)} name="boom" volume={0.5} />
    <Sfx at={W(87)} name="glitch" volume={0.4} />
    <Sfx at={W(96)} name="click" volume={0.45} />
    <Sfx at={W(105)} name="whoosh" volume={0.45} />
    <Sfx at={W(112)} name="pop" volume={0.4} />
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
