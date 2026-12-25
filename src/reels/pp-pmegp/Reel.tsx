// Reel "pp-pmegp" (Paisa Plot): ₹10 lakh PMEGP loan, step by step on an animated phone (remake of the user's reference).
// New look: animated phone UI + guide character "Raju" (not a real person). Facts: bank PMEGP pages (see projects/pp-pmegp/script.md).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx, Shake } from "../../motion";
import { ALERT, Chip, DISPLAY, INK, LIME, MONO, MUTED, PAPER, Sticker } from "../../paisaplot/Plot";
import words from "../../../public/reels/pp-pmegp/captions.words.json";

export const AUDIO = "reels/pp-pmegp/vo.wav";
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 1.4) * 30);
export const durationInFrames = END;
const F = (s: number) => Math.round(s * 30);
const W = (i: number) => F(words[i].start);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (f: number, at: number) => interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const WHITE = "#FFFFFF";
const KEYS = /^(₹10|lakh|loan|sarkar|₹6\.5|wapas|aasaan|guarantee|eligibility|google|jansamarth|portal|check|other|business|new|yes|edp|zaroori|dhyaan|individual|project|₹2|khud|₹8|login|form|documents|submit|approval|paise|account|pdf|dm)[.,!?:"…]*$/i;

const S = {
  hook: [0, W(16)], easy: [W(16), W(26)], s1: [W(26), W(36)], s2: [W(36), W(48)], edp: [W(48), W(59)],
  s3: [W(59), W(82)], s4: [W(82), W(98)], ok: [W(98), W(109)], cta: [W(109), END],
} as const;

/** Soft paper background with drifting rupee dots. */
const BG: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAPER} 0%, #E9F7C9 100%)` }}>
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 137) % 1000, top: ((i * 271 + f * (0.6 + (i % 3) * 0.3)) % 2100) - 100, fontFamily: DISPLAY, fontSize: 40 + (i % 4) * 14, color: "rgba(18,18,18,0.06)" }}>₹</div>
      ))}
    </AbsoluteFill>
  );
};
const Pill: React.FC<{ at: number; text: string; tone?: "ink" | "lime" | "alert" }> = ({ at, text, tone = "ink" }) => {
  const f = useCurrentFrame();
  const k = pop(f, at);
  const bg = tone === "lime" ? LIME : tone === "alert" ? ALERT : INK;
  return <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 250, left: 60, right: 120, textAlign: "center", transform: `scale(${k})` }}>
    <span style={{ background: bg, color: tone === "ink" ? LIME : INK, fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 3, padding: "10px 26px", borderRadius: 999, border: `4px solid ${INK}` }}>{text}</span>
  </div>;
};
const Title: React.FC<{ at: number; text: string; accent?: string; top?: number; size?: number }> = ({ at, text, accent, top = 330, size = 92 }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, at + 8);
  return <div data-el="headline" data-kind="content" style={{ position: "absolute", top, left: 60, right: 120, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color: INK, opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
    {text} {accent && <span style={{ background: LIME, padding: "0 12px", border: `4px solid ${INK}`, borderRadius: 10 }}>{accent}</span>}
  </div>;
};

// ---------- the phone ----------
const PX = 340, PY = 500, PW = 480, PH = 860;
const Phone: React.FC<{ from: number; children: React.ReactNode; title?: string }> = ({ from, children, title }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [from, from + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.2)) });
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, transform: `translateY(${(1 - k) * 400}px) rotate(${(1 - k) * 6}deg)`, background: INK, borderRadius: 64, padding: 16, boxShadow: `14px 14px 0 rgba(18,18,18,0.25)` }}>
      <div style={{ position: "relative", width: "100%", height: "100%", background: WHITE, borderRadius: 50, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 14, left: "50%", marginLeft: -60, width: 120, height: 30, borderRadius: 20, background: INK }} />
        <div style={{ position: "absolute", top: 18, left: 34, fontFamily: MONO, fontWeight: 800, fontSize: 20, color: INK }}>9:41</div>
        {title && <div style={{ position: "absolute", top: 70, left: 28, right: 28, fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK }}>{title}</div>}
        <div style={{ position: "absolute", top: 120, left: 28, right: 28, bottom: 28 }}>{children}</div>
      </div>
    </div>
  );
};
/** Typed text: reveals characters between a and b. */
const typed = (f: number, s: string, a: number, b: number) => s.slice(0, Math.round(interpolate(f, [a, b], [0, s.length], clamp)));
const Field: React.FC<{ label: string; value: string; a: number; b?: number; top: number; check?: boolean }> = ({ label, value, a, b, top, check }) => {
  const f = useCurrentFrame();
  const on = f >= a;
  const v = typed(f, value, a, b ?? a + 8);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0 }}>
      <div style={{ fontFamily: MONO, fontSize: 18, color: MUTED, marginBottom: 6 }}>{label}</div>
      <div style={{ height: 58, borderRadius: 12, border: `3px solid ${on ? INK : "#D9D5CC"}`, background: on ? "#F7FFE0" : WHITE, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK }}>
        <span>{v}{on && v.length < value.length ? "|" : ""}</span>
        {check && on && f >= (b ?? a + 8) && <span style={{ width: 34, height: 34, borderRadius: 17, background: INK, color: LIME, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, transform: `scale(${pop(f, b ?? a + 8)})` }}>✓</span>}
      </div>
    </div>
  );
};
const Button: React.FC<{ text: string; top: number; tap: number }> = ({ text, top, tap }) => {
  const f = useCurrentFrame();
  const pressed = f >= tap && f < tap + 6;
  return <div style={{ position: "absolute", top, left: 0, right: 0, height: 70, borderRadius: 16, background: f >= tap ? LIME : INK, color: f >= tap ? INK : LIME, border: `3px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 28, transform: `scale(${pressed ? 0.94 : 1})` }}>{text}</div>;
};
/** A finger cursor that glides to (x,y) (phone-content coordinates) and taps at `tap`. */
const Tap: React.FC<{ from: number; tap: number; x: number; y: number }> = ({ from, tap, x, y }) => {
  const f = useCurrentFrame();
  if (f < from || f > tap + 12) return null;
  const k = ease(f, from, tap - 2);
  const r = f >= tap ? interpolate(f, [tap, tap + 12], [0, 70], clamp) : 0;
  return <>
    {r > 0 && <div style={{ position: "absolute", left: x - r / 2, top: y - r / 2, width: r, height: r, borderRadius: r, border: `4px solid ${ALERT}`, opacity: 1 - r / 70 }} />}
    <Img src={staticFile("emoji/point.png")} style={{ position: "absolute", left: x - 10 + (1 - k) * 60, top: y - 6 + (1 - k) * 90, width: 72, height: 72, transform: "rotate(-30deg)" }} />
  </>;
};

// ---------- hook money bar ----------
const MoneyBar: React.FC = () => {
  const f = useCurrentFrame();
  const a = W(9), b = W(11);
  const split = ease(f, a, b);
  const full = 780;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, top: 790, width: full }}>
      <div style={{ position: "relative", height: 150 }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: full * 0.65, height: 150, background: INK, color: LIME, borderRadius: "22px 0 0 22px", border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 64 }}>
          {f >= b ? "₹6.5 L WAPAS" : "₹10 LAKH"}
        </div>
        <div style={{ position: "absolute", left: full * 0.65, top: 0, width: full * 0.35, height: 150, background: LIME, borderRadius: "0 22px 22px 0", border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 46, color: INK, transform: `translate(${split * -140}px, ${split * 190}px) rotate(${split * -6}deg)` }}>
          {split > 0.3 ? "₹3.5 L" : ""}
        </div>
        {split > 0.6 && <div style={{ position: "absolute", left: full * 0.1, top: 230, fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK, transform: `scale(${pop(f, b)})` }}>SARKAR BHAREGI →</div>}
      </div>
    </div>
  );
};
const Stamp: React.FC<{ at: number; text: string; top: number; left: number; rot?: number; c?: string }> = ({ at, text, top, left, rot = -12, c = ALERT }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  return <div data-el="sticker" data-kind="content" data-overlap-ok="card" style={{ position: "absolute", top, left, transform: `rotate(${rot}deg) scale(${k})`, border: `7px solid ${c}`, color: c, fontFamily: DISPLAY, fontSize: 60, padding: "4px 24px", borderRadius: 14, background: "rgba(255,255,255,0.85)", opacity: interpolate(f, [at, at + 3], [0, 1], clamp) }}>{text}</div>;
};
const Counter: React.FC<{ a: number; b: number; to: number }> = ({ a, b, to }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [a, b], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <>{"₹" + v.toLocaleString("en-IN")}</>;
};

/** The user's own cartoon character (public/reels/pp-pmegp/char.png): pops in, bobs while the voice runs. */
const Neta: React.FC<{ x: number; feet: number; h: number; at?: number; flip?: boolean }> = ({ x, feet, h, at = 0, flip }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const w = h * (449 / 611);
  const bob = Math.sin((f - at) / 4) * 6;
  const tilt = Math.sin((f - at) / 9) * 3;
  return <Img src={staticFile("reels/pp-pmegp/char.png")} data-el="person" style={{ position: "absolute", left: x - w / 2, top: feet - h + bob, width: w, height: h, transformOrigin: "50% 100%", transform: `scale(${k}) rotate(${tilt}deg) scaleX(${flip ? -1 : 1})` }} />;
};

const Visuals: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {/* 1 hook: ₹10 lakh, sarkar */}
      <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
        <Pill at={-12} text="SARKARI SCHEME · PMEGP" tone="alert" />
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 320, textAlign: "center", fontFamily: DISPLAY, fontSize: 180, lineHeight: 0.95, color: INK, transform: `scale(${pop(f, -12)})`, right: 120, left: 60 }}>₹10 LAKH<br /><span style={{ fontSize: 120, background: LIME, padding: "0 20px", border: `6px solid ${INK}`, borderRadius: 16 }}>LOAN</span></div>
        <MoneyBar />
        <Stamp at={W(4)} text="SARKAR DE RAHI HAI" top={1220} left={90} rot={-4} c={INK} />
        <Neta x={850} feet={1330} h={290} at={W(4)} />
      </SceneBlock>

      {/* 2 easy kist, no guarantee */}
      <SceneBlock name="easy" from={S.easy[0]} to={S.easy[1]}>
        <Title at={S.easy[0]} text="AASAAN" accent="KISTEIN" top={260} size={110} />
        <Stamp at={W(22)} text="BINA GUARANTEE" top={560} left={140} rot={-8} />
        <Neta x={510} feet={1310} h={520} at={S.easy[0]} />
        <div data-el="footnote" data-kind="content" style={{ position: "absolute", top: 1330, left: 60, right: 120, textAlign: "center", fontFamily: MONO, fontSize: 20, color: MUTED }}>35% subsidy: special category, gaon. Baaki 15–25%. ₹10 L tak bina collateral.</div>
      </SceneBlock>

      {/* 3 step 1: google JanSamarth */}
      <SceneBlock name="s1" from={S.s1[0]} to={S.s1[1]}>
        <Pill at={S.s1[0]} text="STEP 1 · JANSAMARTH KHOLO" />
        <Phone from={S.s1[0]} title="Google">
          <Field label="Search" value="JanSamarth Portal" a={W(31)} b={W(35)} top={10} />
          {f >= W(35) && <div style={{ position: "absolute", top: 140, left: 0, right: 0, fontFamily: MONO, fontSize: 22, color: "#1A4DD8", fontWeight: 800 }}>JanSamarth: National Portal for<br />Govt Sponsored Schemes</div>}
        </Phone>
        <Neta x={200} feet={1400} h={380} at={S.s1[0]} />
      </SceneBlock>

      {/* 4 step 2: check eligibility */}
      <SceneBlock name="s2" from={S.s2[0]} to={S.s2[1]}>
        <Pill at={S.s2[0]} text="STEP 2 · ELIGIBILITY CHECK" />
        <Phone from={S.s2[0] - 4} title="Business Activity Loan">
          {f < W(43) ? <><Button text="Check Eligibility" top={260} tap={W(41)} /><Tap from={S.s2[0]} tap={W(41)} x={250} y={300} /></> : <>
            <Field label="Loan type" value="Other Business" a={W(43)} b={W(44)} top={0} check />
            <Field label="Business activity" value="New" a={W(45)} top={120} check />
            <Field label="Class 8 pass?" value="Yes" a={W(46)} top={240} check />
            <Field label="EDP training?" value="Yes" a={W(47)} top={360} check />
          </>}
        </Phone>
      </SceneBlock>

      {/* 5 EDP warning */}
      <SceneBlock name="edp" from={S.edp[0]} to={S.edp[1]}>
        <Shake at={S.edp[0] + 2} strength={10}>
          <div data-el="card" data-kind="content" style={{ position: "absolute", top: 300, left: 60, width: 880, background: ALERT, border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `12px 12px 0 ${INK}`, padding: "30px 40px", transform: `scale(${pop(f, S.edp[0] - 5)})` }}>
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 32, color: INK }}>⚠ DHYAAN RAKHNA</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 104, color: WHITE, lineHeight: 1 }}>EDP TRAINING<br />= YES</div>
          </div>
        </Shake>
        <Sticker at={W(54)} text="BAHUT ZAROORI" top={780} left={560} rotate={4} tone="lime" size={46} />
        <Neta x={330} feet={1400} h={520} at={S.edp[0] - 15} />
      </SceneBlock>

      {/* 6 step 3: details */}
      <SceneBlock name="s3" from={S.s3[0]} to={S.s3[1]}>
        <Pill at={S.s3[0]} text="STEP 3 · DETAILS BHARO" />
        <Phone from={S.s3[0] - 4} title="Eligibility Form">
          <Field label="Type of applicant" value="Individual" a={W(63)} b={W(64)} top={0} check />
          <Field label="Estimated project cost" value="₹10,00,000" a={W(70)} b={W(72)} top={120} check />
          <Field label="Own investment" value="₹2,00,000" a={W(72)} b={W(76)} top={240} check />
          <Field label="Required loan amount" value="₹8,00,000" a={W(78)} b={W(81)} top={360} check />
          {f >= W(81) && <div style={{ position: "absolute", top: 500, left: 0, right: 0, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 22, color: INK }}>₹10 L = ₹2 L aapka + ₹8 L loan</div>}
        </Phone>
        <Neta x={200} feet={1400} h={380} at={S.s3[0]} />
      </SceneBlock>

      {/* 7 step 4: login, documents, submit */}
      <SceneBlock name="s4" from={S.s4[0]} to={S.s4[1]}>
        <Pill at={S.s4[0]} text={f < W(91) ? "STEP 4 · LOGIN KARO" : "STEP 5 · DOCUMENTS LAGAO"} />
        <Phone from={S.s4[0] - 4} title={f < W(91) ? "Loan Application" : "Application Form"}>
          {f < W(91) ? <><Field label="Scheme" value="PMEGP" a={S.s4[0]} top={0} /><Button text="Login to apply" top={200} tap={W(89)} /><Tap from={W(85)} tap={W(89)} x={250} y={240} /></> : <>
            <Field label="Aadhaar card" value="Uploaded" a={W(93)} top={0} check />
            <Field label="PAN card" value="Uploaded" a={W(94)} top={110} check />
            <Field label="Project report" value="Uploaded" a={W(95)} top={220} check />
            <Field label="EDP certificate" value="Uploaded" a={W(96)} top={330} check />
            <Button text="Submit" top={470} tap={W(97)} />
          </>}
        </Phone>
      </SceneBlock>

      {/* 8 approval: money in account */}
      <SceneBlock name="ok" from={S.ok[0]} to={S.ok[1]}>
        <Pill at={S.ok[0]} text="APPROVAL KE BAAD" tone="lime" />
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 420, left: 140, width: 800, background: WHITE, border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, padding: "40px 30px", textAlign: "center", transform: `scale(${pop(f, S.ok[0])})` }}>
          <div style={{ margin: "0 auto", width: 170, height: 170, borderRadius: 85, background: LIME, border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 110, transform: `scale(${pop(f, W(101))})` }}>✓</div>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: MUTED, marginTop: 24 }}>ACCOUNT BALANCE</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 130, color: INK, lineHeight: 1 }}><Counter a={W(103)} b={W(108)} to={800000} /></div>
          <div style={{ fontFamily: MONO, fontSize: 20, color: MUTED, marginTop: 10 }}>approval bank deta hai</div>
        </div>
        <Neta x={540} feet={1400} h={360} at={S.ok[0]} />
      </SceneBlock>

      {/* 9 CTA: comment PDF */}
      <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
        <Title at={S.cta[0]} text="COMMENT MEIN" accent="“PDF”" top={260} size={96} />
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 560, left: 120, width: 840, background: WHITE, border: `5px solid ${INK}`, borderRadius: 26, boxShadow: `10px 10px 0 ${INK}`, padding: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: LIME, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 32 }}>PP</div>
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK }}>@the.paisa.plot</div>
          </div>
          <div style={{ marginTop: 24, height: 86, borderRadius: 18, border: `3px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", fontFamily: MONO, fontWeight: 800, fontSize: 40, color: INK }}>
            <span>{typed(f, "PDF", W(114), W(115))}{f < W(115) ? "|" : ""}</span>
            <Img src={staticFile("emoji/send.png")} style={{ width: 56, height: 56, transform: `scale(${f >= W(116) ? 1.2 : 1})` }} />
          </div>
        </div>
        <Sticker at={W(116)} text="DM MEIN GUIDE" top={920} left={140} rotate={-3} tone="lime" size={46} />
        <Sticker at={W(117)} text="FOLLOW @the.paisa.plot" top={1040} left={300} rotate={2} tone="alert" size={34} />
        <Neta x={815} feet={1400} h={380} at={S.cta[0]} flip />
      </SceneBlock>
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/plotbeat.wav" volume={0.1} total={END} />
    <Sfx at={F(0.05)} name="impact" volume={0.5} />
    <Sfx at={W(4)} name="boom" volume={0.45} />
    <Sfx at={W(9)} name="whoosh" volume={0.5} />
    <Sfx at={W(11)} name="ding" volume={0.5} />
    <Sfx at={W(22)} name="impact" volume={0.45} />
    {[S.easy, S.s1, S.s2, S.edp, S.s3, S.s4, S.ok, S.cta].map((x, i) => <Sfx key={"w" + i} at={x[0]} name="whoosh" />)}
    {[41, 43, 45, 46, 47, 63, 71, 76, 81, 89, 93, 94, 95, 96, 97].map((i) => <Sfx key={"c" + i} at={W(i)} name="click" volume={0.4} />)}
    <Sfx at={S.edp[0] + 2} name="glitch" volume={0.35} />
    <Sfx at={W(101)} name="ding" volume={0.55} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Sfx key={"t" + i} at={W(103) + i * 6} name="tick" volume={0.3} />)}
    <Sfx at={W(114)} name="pop" volume={0.4} />
    <Sfx at={W(116)} name="click" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <BG />
    <Visuals />
    <Chip words={words} keys={KEYS} top={1440} />
    <Sounds />
  </ReelFrame>
);
