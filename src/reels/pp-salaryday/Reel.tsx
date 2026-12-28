// Reel "pp-salaryday": Salary day rule (script by the user, 28 Dec 2026).
// Look remade from the viral "Do this when you get paid" reel (@michael.rusli, 2.1M views): light kitchen,
// cabinets on top, white counter, labelled glass jars, cash moving from the salary stack into each jar.
// Faceless: the jars and the notes do the acting. Apple emoji only. No green.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadLilita } from "@remotion/google-fonts/LilitaOne";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx } from "../../motion";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-salaryday/captions.words.json";

const HEAD = loadLilita("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const BODY = loadOutfit("normal", { weights: ["600", "800", "900"], subsets: ["latin"] }).fontFamily;
const MARK = loadMarker("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const NUM = HEAD, DISPLAY = HEAD;
const FONTS = { Inter: BODY };
export const t = timing(words);
export const AUDIO = "reels/pp-salaryday/vo.wav";
const w = (i: number) => t.at(i, 0);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 0.8) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = "#16171A", RED = "#E8384F", ORANGE = "#2E5BFF", NOTE = "#C9BFA8", NOTE2 = "#A89D84";
const ease = (f: number, a: number, d = 14) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 12) => (a <= 0 ? 1 : interpolate(f, [a - 2, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) }));
const slam = (f: number, a: number) => interpolate(f, [a - 1, a + 6], [1.8, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

const E: React.FC<{ n: string; s: number; style?: React.CSSProperties }> = ({ n, s: size, style }) => (
  <Img src={staticFile(`emoji/${n}.png`)} style={{ width: size, height: size, display: "inline-block", verticalAlign: "middle", ...style }} />
);

/* ---------------- timeline ---------------- */
const S = { hook: [0, w(15)], three: [w(15), w(26)], jars: [w(26), w(96)], rule: [w(96), w(110)], cta: [w(110), END] } as const;
const T = [w(28), w(42), w(70)]; // the moment each jar receives its notes
const JX = [95, 365, 635]; // jar left x, width 230
const JY = 820, JW = 230, JH = 360;
const APPEAR = [w(26), w(38), w(68)]; // each jar comes on screen only when its transfer is named
const LABEL = ["RENT + EMI", "BACHAT 20%", "SAARE BILL"];

/* ---------------- kitchen ---------------- */
const Kitchen: React.FC<{ dim?: number }> = ({ dim = 0 }) => (
  <AbsoluteFill style={{ background: "#E7E4DF" }}>
    {/* upper cabinets */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 230, background: "#3E4147", display: "flex", gap: 10, padding: "0 10px" }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ flex: 1, marginTop: 0, height: 215, background: "linear-gradient(#4A4E55,#3A3D43)", borderRadius: "0 0 8px 8px", position: "relative" }}>
          <div style={{ position: "absolute", bottom: 30, left: i % 2 ? 24 : undefined, right: i % 2 ? undefined : 24, width: 60, height: 8, borderRadius: 4, background: "#8B9098" }} />
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, height: 930, background: "linear-gradient(#F1EFEB,#DAD6CF)" }} />
    {/* counter */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1160, bottom: 0, background: "linear-gradient(#FAFAF8,#ECEAE6)" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.35, background: "repeating-linear-gradient(115deg, transparent 0 140px, rgba(170,170,175,0.25) 140px 142px, transparent 142px 300px)" }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1150, height: 14, background: "#D6D2CB" }} />
    <div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim }} />
  </AbsoluteFill>
);

const Tag: React.FC<{ text: string; f: number; at: number; top?: number; size?: number; dark?: boolean; el?: string }> = ({ text, f, at, top = 250, size = 54, dark, el }) => (
  <div data-el={el} data-kind={el ? "content" : undefined} style={{ position: "absolute", left: 60, right: 140, top, display: "flex", justifyContent: "center", opacity: f < at - 2 ? 0 : 1, transform: `scale(${pop(f, at)}) rotate(-1.5deg)` }}>
    <div style={{ position: "relative", background: dark ? INK : "#FFE45C", color: dark ? "#FFE45C" : INK, fontFamily: HEAD, fontSize: size, padding: "12px 34px 8px", borderRadius: 4, boxShadow: "0 8px 18px rgba(0,0,0,0.18)", textAlign: "center", lineHeight: 1.1, letterSpacing: 1,
      clipPath: "polygon(0 6%, 3% 0, 97% 4%, 100% 0, 99% 94%, 96% 100%, 4% 96%, 0 100%)" }}>{text}</div>
  </div>
);

const Note: React.FC<{ x: number; y: number; r?: number; s?: number; o?: number }> = ({ x, y, r = 0, s = 1, o = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 170, height: 78, borderRadius: 8, background: `linear-gradient(135deg, ${NOTE}, ${NOTE2})`, border: "2px solid #8E846D", transform: `rotate(${r}deg) scale(${s})`, opacity: o,
    display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", boxSizing: "border-box", boxShadow: "0 4px 8px rgba(0,0,0,0.18)" }}>
    <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 30, color: "#4D4535" }}>₹500</div>
    <div style={{ width: 40, height: 40, borderRadius: 20, border: "2px solid #6F6650", opacity: 0.6 }} />
  </div>
);

/** salary stack in front of the jars; shrinks as transfers happen */
const Stack: React.FC<{ f: number; count: number; glow?: number }> = ({ f, count, glow = 0 }) => (
  <div data-el="stack" data-kind="content" style={{ position: "absolute", left: 335, top: 1250, width: 290, height: 170 }}>
    <div style={{ position: "absolute", inset: -30, borderRadius: 40, background: `radial-gradient(closest-side, rgba(46,91,255,${0.45 * glow}), transparent)` }} />
    {Array.from({ length: Math.max(0, Math.round(count)) }).map((_, i) => (
      <Note key={i} x={60 + ((i * 7) % 11) - 5} y={90 - i * 9} r={((i * 13) % 9) - 4} />
    ))}
  </div>
);

const Jar: React.FC<{ i: number; f: number; fill: number; label: string; extra?: React.ReactNode; hot?: boolean; revealAt?: number }> = ({ i, f, fill, label, extra, hot, revealAt }) => {
  const shown = revealAt !== undefined && f >= revealAt;
  const rk = shown ? pop(f, revealAt!) : 1;
  const x = JX[i];
  return (
    <div data-el={`jar${i}`} data-kind="content" style={{ position: "absolute", left: x, top: JY, width: JW, height: JH }}>
      {/* fill: stacked notes inside */}
      <div style={{ position: "absolute", left: 18, right: 18, bottom: 16, height: (JH - 60) * fill, borderRadius: "0 0 26px 26px", overflow: "hidden" }}>
        {Array.from({ length: 12 }).map((_, k) => (
          <div key={k} style={{ position: "absolute", left: ((k * 17) % 30) - 20, bottom: k * 24, width: 230, height: 40, background: k % 2 ? NOTE : NOTE2, transform: `rotate(${((k * 11) % 14) - 7}deg)`, borderRadius: 6, border: "1px solid #8E846D" }} />
        ))}
      </div>
      {/* glass */}
      <div style={{ position: "absolute", inset: 0, borderRadius: "34px 34px 40px 40px", border: `5px solid ${hot ? ORANGE : "rgba(255,255,255,0.95)"}`, background: "linear-gradient(90deg, rgba(255,255,255,0.35), rgba(255,255,255,0.08) 40%, rgba(255,255,255,0.3))", boxShadow: "0 18px 30px rgba(0,0,0,0.18)" }} />
      <div style={{ position: "absolute", left: 30, top: 30, width: 18, height: JH - 90, borderRadius: 9, background: "rgba(255,255,255,0.55)" }} />
      {/* label: masking tape + marker, "?" until the voice names it */}
      <div style={{ position: "absolute", left: 6, right: 6, top: 110, background: "#F4EFE3", borderRadius: 4, padding: "10px 4px 6px", textAlign: "center", transform: `rotate(${i % 2 ? 2 : -2}deg) scale(${rk})`, boxShadow: "0 3px 6px rgba(0,0,0,0.15)" }}>
        <div style={{ fontFamily: HEAD, fontSize: 42, lineHeight: 1, color: ORANGE }}>{i + 1}</div>
        <div style={{ fontFamily: MARK, fontSize: shown ? 30 : 60, lineHeight: 1.1, color: shown ? INK : "#9A968C" }}>{shown ? label : "?"}</div>
      </div>
      {extra}
    </div>
  );
};

/* notes flying from the stack to jar i, starting at frame a */
const Fly: React.FC<{ f: number; a: number; i: number }> = ({ f, a, i }) => (
  <>
    {[0, 1, 2, 3, 4].map((k) => {
      const s = a + k * 3;
      const p = interpolate(f, [s, s + 14], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      if (p <= 0 || p >= 1) return null;
      const x0 = 395, y0 = 1260, x1 = JX[i] + 30, y1 = JY - 40;
      const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 260;
      return <Note key={k} x={x} y={y} r={p * 200 - 40 + k * 15} s={1 - 0.3 * p} />;
    })}
  </>
);

/* ---------------- scenes ---------------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const bal = Math.round(interpolate(f, [w(3), w(6) + 6], [50000, 0], { ...clamp, easing: Easing.in(Easing.quad) }));
  const zero = f >= w(6) + 6;
  const shake = zero && f < w(6) + 14 ? Math.sin(f * 3) * 12 : 0;
  return (
    <AbsoluteFill>
      <Kitchen />
      <Tag el="title" text="SALARY GAYAB KYUN HO JAATI HAI?" f={f} at={0} top={250} size={58} />
      {/* bank balance card */}
      <div data-el="bal" data-kind="content" style={{ position: "absolute", left: 140, width: 660, top: 560, borderRadius: 34, background: "#fff", boxShadow: "0 30px 60px rgba(0,0,0,0.25)", padding: "30px 40px", transform: `translateX(${shake}px)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 30, color: "#7A7F88" }}>
          <span><E n="bank" s={40} style={{ marginRight: 10, marginTop: -6 }} />Salary account</span>
          <span style={{ color: zero ? RED : "#7A7F88" }}>{f < w(3) ? "1 tareekh" : zero ? "10 tareekh" : "..."}</span>
        </div>
        <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 150, lineHeight: 1.05, color: zero ? RED : INK, letterSpacing: -4 }}>₹{bal.toLocaleString("en-IN")}</div>
      </div>
      {f >= w(6) ? <Tag text="10 DIN MEIN GAYAB" f={f} at={w(6)} top={900} size={56} dark /> : null}
      {f >= w(7) ? (
        <div style={{ position: "absolute", left: 60, right: 140, top: 1040, textAlign: "center", fontFamily: DISPLAY, fontSize: 82, color: INK, opacity: ease(f, w(7), 8) }}>
          GALTI <span style={{ textDecoration: "line-through", textDecorationColor: RED, textDecorationThickness: 10 }}>KHARCHE</span> KI NAHI...
        </div>
      ) : null}
      {f >= w(12) ? (
        <div data-el="order" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 1160, textAlign: "center", fontFamily: DISPLAY, fontSize: 150, color: ORANGE, transform: `scale(${slam(f, w(12))})`, textShadow: "0 6px 0 rgba(0,0,0,0.12)" }}>ORDER KI!</div>
      ) : null}
      {f < w(7) ? <Stack f={f} count={zero ? 0 : 8} /> : null}
    </AbsoluteFill>
  );
};

const Three: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kitchen />
      <Tag el="t3" text="SALARY WALE DIN" f={f} at={S.three[0]} top={250} size={52} />
      <div style={{ position: "absolute", left: 60, right: 140, top: 360, textAlign: "center", fontFamily: DISPLAY, fontSize: 120, color: INK, lineHeight: 1, transform: `scale(${slam(f, w(18))})`, opacity: f < w(18) - 2 ? 0 : 1 }}>
        SIRF <span style={{ color: ORANGE }}>3</span> TRANSFER
      </div>
      {f >= w(23) ? <Tag text="KHARCHA BAAD MEIN" f={f} at={w(23)} top={560} size={50} dark /> : null}
      <Stack f={f} count={8} />
    </AbsoluteFill>
  );
};

const Jars: React.FC = () => {
  const f = useCurrentFrame();
  const fill = (i: number) => ease(f, T[i] + 6, 18) * [0.55, 0.4, 0.3][i];
  const sent = [0, 1, 2].filter((i) => f >= T[i] + 10).length;
  const left = 8 - sent * 2;
  const hot = f < T[1] ? 0 : f < T[2] ? 1 : f < w(84) ? 2 : -1;
  const step = f < w(38) ? 0 : f < w(68) ? 1 : f < w(84) ? 2 : 3;
  const heads = ["PEHLA TRANSFER", "DUSRA TRANSFER", "TEESRA TRANSFER", "JO BACHA... TUMHARA"];
  const headAt = [S.jars[0], w(38), w(68), w(84)][step];
  const yearAt = w(62);
  return (
    <AbsoluteFill>
      <Kitchen />
      <Tag el={`head${step}`} key={step} text={heads[step]} f={f} at={headAt} top={250} size={54} dark={step === 3} />
      {/* step detail line */}
      <div style={{ position: "absolute", left: 60, right: 140, top: 370, textAlign: "center", fontFamily: DISPLAY, fontSize: 84, color: INK, lineHeight: 1.05 }}>
        {step === 0 ? (
          <>
            <div style={{ opacity: ease(f, w(28), 8) }}>RENT + EMI</div>
            {f >= w(31) ? <div style={{ fontSize: 56, color: RED, opacity: ease(f, w(31), 8) }}><E n="locked" s={56} style={{ marginTop: -10 }} /> FIXED. BHAAGNA NAHI.</div> : null}
          </>
        ) : step === 1 ? (
          f < w(47) ? (
            <div style={{ transform: `scale(${slam(f, w(42))})`, opacity: f < w(42) - 2 ? 0 : 1 }}>SALARY KA <span style={{ color: ORANGE }}>20%</span></div>
          ) : f < yearAt - 4 ? (
            <div>
              <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 90 }}>₹50,000</span> → <span style={{ fontFamily: NUM, fontWeight: 900, fontSize: 110, color: ORANGE, display: "inline-block", transform: `scale(${slam(f, w(51))})`, opacity: f < w(51) - 2 ? 0.15 : 1 }}>₹10,000</span>
              {f >= w(56) ? <div style={{ fontSize: 56, color: RED, opacity: ease(f, w(56), 8) }}>YE BACHAT HAI. CHHUNA NAHI! <E n="prohibited" s={56} style={{ marginTop: -10 }} /></div> : null}
            </div>
          ) : (
            <div data-el="year" data-kind="content" style={{ display: "inline-block", background: INK, color: "#fff", borderRadius: 28, padding: "18px 36px", transform: `scale(${pop(f, yearAt)})` }}>
              <div style={{ fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 32, color: "#BFC3CA" }}>SAAL BHAR MEIN</div>
              <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 120, color: ORANGE, lineHeight: 1 }}>₹{Math.round(interpolate(f, [yearAt, yearAt + 22], [10000, 120000], clamp)).toLocaleString("en-IN")}</div>
              {f >= w(66) ? <div style={{ fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 34 }}>bina soche <E n="sparkles" s={36} /></div> : null}
            </div>
          )
        ) : step === 2 ? (
          <>
            <div style={{ display: "flex", justifyContent: "center", gap: 30 }}>
              {[["zap", 70, "BIJLI"], ["mobile-phone", 71, "PHONE"], ["battery", 72, "RECHARGE"]].map(([n, at, l]) => (
                <div key={n as string} style={{ textAlign: "center", transform: `scale(${pop(f, w(at as number))})`, opacity: f < w(at as number) - 2 ? 0 : 1 }}>
                  <E n={n as string} s={110} />
                  <div style={{ fontSize: 44 }}>{l}</div>
                </div>
              ))}
            </div>
            {f >= w(81) ? <div style={{ fontSize: 56, color: RED, opacity: ease(f, w(81), 8), marginTop: 6 }}>BEECH MAHINE JHATKA NAHI <E n="zap" s={50} style={{ marginTop: -10 }} /></div> : null}
          </>
        ) : (
          <div style={{ transform: `scale(${slam(f, w(91))})`, opacity: f < w(91) - 2 ? 0 : 1 }}>
            BINA <span style={{ color: ORANGE }}>GUILT</span> KHARCH KARO <E n="party" s={90} style={{ marginTop: -16 }} />
          </div>
        )}
      </div>
      {[0, 1, 2].map((i) => (
        f < APPEAR[i] - 2 ? null : (
          <div key={i} style={{ transform: `translateY(${(1 - pop(f, APPEAR[i])) * 160}px)`, opacity: ease(f, APPEAR[i] - 2, 6) }}>
            <Jar i={i} f={f} fill={fill(i)} label={LABEL[i]} hot={hot === i} revealAt={[w(28), w(42), w(70)][i]}
              extra={f >= T[i] + 20 ? <div style={{ position: "absolute", top: -60, left: 0, right: 0, textAlign: "center", transform: `scale(${pop(f, T[i] + 20)})` }}><E n="check" s={70} /></div> : null} />
          </div>
        )
      ))}
      {T.map((a, i) => <Fly key={i} f={f} a={a} i={i} />)}
      <Stack f={f} count={left} glow={step === 3 ? 0.6 + 0.4 * Math.sin(f / 5) : 0} />
      {step === 3 ? <Tag text="TUMHARA" f={f} at={w(89)} top={1190} size={44} /> : null}
    </AbsoluteFill>
  );
};

const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const flip = f >= w(103);
  const k = ease(f, w(103), 12);
  const card = (n: string, text: string, sub: string, y: number, color: string) => (
    <div style={{ position: "absolute", left: 120, width: 700, top: y, height: 220, borderRadius: 34, background: "#fff", boxShadow: "0 24px 50px rgba(0,0,0,0.22)", display: "flex", alignItems: "center", gap: 30, padding: "0 36px", border: `5px solid ${color}` }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: color, color: "#fff", fontFamily: NUM, fontWeight: 900, fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
      <div>
        <div style={{ fontFamily: DISPLAY, fontSize: 84, color: INK, lineHeight: 1 }}>{text}</div>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 32, color: "#6B7079" }}>{sub}</div>
      </div>
    </div>
  );
  const y1 = interpolate(k, [0, 1], [560, 830]), y2 = interpolate(k, [0, 1], [830, 560]);
  return (
    <AbsoluteFill>
      <Kitchen dim={flip ? 0.25 * k : 0} />
      <Tag el="rule" text="RULE YAAD RAKHO" f={f} at={S.rule[0]} top={250} size={56} dark />
      <div style={{ opacity: ease(f, w(99), 8) }}>{card("1", "PEHLE TRANSFER", "salary wale din", y1, flip ? RED : INK)}</div>
      <div style={{ opacity: ease(f, w(101), 8) }}>{card("2", "PHIR KHARCHA", "jo bacha, wahi", y2, flip ? RED : ORANGE)}</div>
      {flip ? (
        <div data-el="ulta" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 1110, textAlign: "center", fontFamily: DISPLAY, fontSize: 92, color: RED, transform: `scale(${slam(f, w(106))})`, opacity: f < w(106) - 2 ? 0 : 1 }}>
          ULTA KIYA? SALARY GAYAB! <E n="money-wings" s={90} style={{ marginTop: -14 }} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const q = "Tumhari salary kitne din chalti hai?";
  const n = Math.floor(interpolate(f, [w(113), w(118) + 6], [0, q.length], clamp));
  return (
    <AbsoluteFill>
      <Kitchen />
      <Tag el="cta" text="COMMENT MEIN BATAO" f={f} at={S.cta[0]} top={250} size={56} dark />
      <div data-el="comment" data-kind="content" style={{ position: "absolute", left: 100, width: 740, top: 420, borderRadius: 30, background: "#fff", boxShadow: "0 24px 50px rgba(0,0,0,0.22)", padding: 34, transform: `scale(${pop(f, S.cta[0] + 4)})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 70, height: 70, borderRadius: 35, background: INK, color: "#fff", fontFamily: FONTS.Inter, fontWeight: 800, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>pp</div>
          <div style={{ fontFamily: FONTS.Inter, fontWeight: 800, fontSize: 32, color: INK }}>the.paisa.plot</div>
        </div>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 50, color: INK, marginTop: 20, minHeight: 130, lineHeight: 1.25 }}>{q.slice(0, n)}{n < q.length && f % 20 < 10 ? "|" : ""}</div>
        <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
          {["5 din", "10 din", "20 din", "poora mahina"].map((x, i) => (
            <div key={x} style={{ fontFamily: FONTS.Inter, fontWeight: 800, fontSize: 30, padding: "10px 18px", borderRadius: 999, background: i === 1 ? ORANGE : "#EEF0F3", color: i === 1 ? "#fff" : INK, transform: `scale(${pop(f, w(118) + i * 3)})`, opacity: f < w(118) + i * 3 - 2 ? 0 : 1 }}>{x}</div>
          ))}
        </div>
      </div>
      {f >= w(119) ? (
        <div data-el="send" data-kind="content" style={{ position: "absolute", left: 100, width: 740, top: 900, borderRadius: 30, background: INK, padding: "30px 34px", display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(f, w(119))})` }}>
          <E n="send" s={100} />
          <div style={{ fontFamily: DISPLAY, fontSize: 62, color: "#fff", lineHeight: 1.05 }}>US DOST KO BHEJO<br /><span style={{ color: ORANGE }}>JISKI SALARY 10 DIN MEIN KHATAM</span></div>
        </div>
      ) : null}
      <Stack f={f} count={2} />
    </AbsoluteFill>
  );
};

const Visuals: React.FC = () => (
  <>
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}><Hook /></SceneBlock>
    <SceneBlock name="three" from={S.three[0]} to={S.three[1]}><Three /></SceneBlock>
    <SceneBlock name="jars" from={S.jars[0]} to={S.jars[1]}><Jars /></SceneBlock>
    <SceneBlock name="rule" from={S.rule[0]} to={S.rule[1]}><Rule /></SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}><Cta /></SceneBlock>
  </>
);

/* captions: white bold with black outline, like the reference */
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  let i = words.findIndex((x) => x.start <= s && s < x.end + 0.15);
  if (i < 0) { i = words.findIndex((x) => x.start > s) - 1; if (i < 0) return null; }
  if (words[i].end + 0.5 < s) return null;
  const g = Math.floor(i / 3) * 3;
  return (
    <div style={{ position: "absolute", left: 60, right: 140, top: 1470, display: "flex", justifyContent: "center" }}>
      <div style={{ background: INK, borderRadius: 22, padding: "10px 24px", display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        {words.slice(g, g + 3).map((x, j) => (
          <span key={j} style={{ fontFamily: BODY, fontWeight: 900, fontSize: 54, color: g + j === i ? "#FFE45C" : "#fff" }}>{x.word.replace(/[.,!?:…]+$/g, "")}</span>
        ))}
      </div>
    </div>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/plotbeat.wav")} loop volume={(f) => 0.07 * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    <Sfx at={0} name="pop" volume={0.35} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Sfx key={`t${i}`} at={w(3) + i * 4} name="tick" volume={0.2} />)}
    <Sfx at={w(6) + 6} name="glitch" volume={0.35} />
    <Sfx at={w(12)} name="impact" volume={0.5} />
    <Sfx at={w(18)} name="impact" volume={0.4} />
    {[w(26), w(38), w(68)].map((a, i) => <Sfx key={`j${i}`} at={a} name="pop" volume={0.35} />)}
    {T.map((a, i) => (
      <React.Fragment key={i}>
        <Sfx at={a} name="whoosh" volume={0.35} />
        <Sfx at={a + 20} name="ding" volume={0.35} />
      </React.Fragment>
    ))}
    <Sfx at={w(31)} name="click" volume={0.4} />
    <Sfx at={w(51)} name="impact" volume={0.45} />
    <Sfx at={w(62)} name="riser" volume={0.3} />
    <Sfx at={w(62) + 22} name="ding" volume={0.45} />
    <Sfx at={w(91)} name="pop" volume={0.4} />
    <Sfx at={w(103)} name="rewind" volume={0.4} />
    <Sfx at={w(106)} name="boom" volume={0.4} />
    <Sfx at={w(110)} name="whoosh" volume={0.3} />
    <Sfx at={w(119)} name="pop" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Captions />
    <Sounds />
  </ReelFrame>
);
