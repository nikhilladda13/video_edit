// Reel "pp-jan1rules": ₹25,000 tumhare bach sakte hain! 1 January se pehle ye 8 cheezein check karo.
// Look: "checklist clipboard". Dark desk, a paper checklist that fills one rule at a time, a tracker of
// 8 boxes on top (the 8th stays locked until the end), bold Playfair numbers, Anton heads, Apple emoji only.
// Palette black / paper / gold / red (no green, no glass). Source: Moneycontrol, 28 Dec 2026.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { Sfx } from "../../motion";
import { FONTS, DISPLAY } from "../../fonts";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-jan1rules/captions.words.json";

const NUM = loadPlayfair("normal", { weights: ["900"], subsets: ["latin"] }).fontFamily;
export const t = timing(words);
export const AUDIO = "reels/pp-jan1rules/vo.wav";
const w = (i: number) => t.at(i, 0);
const LAST = words[words.length - 1].end;
const END = Math.round((LAST + 0.8) * 30);
export const durationInFrames = END;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GOLD = "#FFC93C", RED = "#FF4D5E", INK = "#0C0D10", PAPER = "#F3EFE6", PEN = "#15161A";
const ease = (f: number, a: number, d = 14) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 12) => (a <= 0 ? 1 : interpolate(f, [a - 2, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) }));
const slam = (f: number, a: number) => interpolate(f, [a - 1, a + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

const E: React.FC<{ n: string; s: number; style?: React.CSSProperties }> = ({ n, s: size, style }) => (
  <Img src={staticFile(`emoji/${n}.png`)} style={{ width: size, height: size, display: "inline-block", verticalAlign: "middle", ...style }} />
);

/* ---------------- rules ---------------- */
type Rule = { from: number; emoji: string; head: [string, string]; stat: string; statAt: number; label: string; check: string; checkAt: number; warn?: boolean };
const R: Rule[] = [
  { from: 16, emoji: "bell", head: ["BANK APP KI", "NOTIFICATION ON?"], stat: "₹500", statAt: 24, label: "tak ke transaction ka SMS band ho sakta hai", check: "Bank app alerts ON karo", checkAt: 30 },
  { from: 35, emoji: "money-wings", head: ["ONLINE", "DHOKHA HUA?"], stat: "₹25,000", statAt: 42, label: "tak wapas (85% ya max)", check: "Turant bank ko batao", checkAt: 48 },
  { from: 52, emoji: "telephone-receiver", head: ["RECOVERY AGENT", "RAAT KO CALL?"], stat: "8 AM – 7 PM", statAt: 62, label: "sirf itne time tak allowed", check: "Iske baad call = complaint", checkAt: 66 },
  { from: 69, emoji: "bank", head: ["BANK POLICY", "BECH RAHA HAI?"], stat: "CONSENT", statAt: 78, label: "bina tumhari haan ke nahi", check: "Bina samjhe sign mat karo", checkAt: 80 },
  { from: 83, emoji: "shopping-bags", head: ["ONLINE SHOPPING", "COMPLAINT?"], stat: "48 GHANTE", statAt: 87, label: "mein jawab · 1 mahine mein hal", check: "Ticket number sambhal ke rakho", checkAt: 91 },
  { from: 95, emoji: "zap", head: ["NETWORK", "24 GHANTE GAYA?"], stat: "REBATE", statAt: 102, label: "operator se maango", check: "Rebate maango", checkAt: 102 },
  { from: 104, emoji: "car", head: ["PURANI GAADI", "DEALER KO DI?"], stat: "10 DIN", statAt: 110, label: "sochne ka time milega", check: "Likhit receipt lo", checkAt: 113 },
];
const R8 = 116, CTA = 138;
const ruleStart = (i: number) => w(R[i].from) - 4;
const ruleEnd = (i: number) => (i < R.length - 1 ? ruleStart(i + 1) : w(R8) - 4);

/* ---------------- shared ---------------- */
const Desk: React.FC<{ red?: number }> = ({ red = 0 }) => {
  const f = useCurrentFrame();
  const sweep = ((f * 11) % 2600) - 700;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
      <div style={{ position: "absolute", top: -500, left: sweep, width: 160, height: 3200, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)", transform: "rotate(22deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(70% 55% at 50% 45%, transparent, rgba(0,0,0,0.6))" }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(60% 50% at 50% 50%, rgba(255,77,94,${0.35 * red}), transparent 75%)` }} />
    </AbsoluteFill>
  );
};

/** 8 boxes; done = boxes ticked, cur = box being filled, lock8 = 8th box locked. */
const Tracker: React.FC<{ done: number; cur: number; lock8: boolean; at?: number }> = ({ done, cur, lock8, at = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="tracker" data-kind="content" style={{ position: "absolute", left: 90, width: 760, top: 250, display: "flex", gap: 14, justifyContent: "center", opacity: ease(f, at, 8) }}>
      {Array.from({ length: 8 }).map((_, i) => {
        const isDone = i < done, isCur = i === cur;
        const last = i === 7 && lock8;
        const pulse = isCur ? 1 + 0.06 * Math.sin(f / 4) : 1;
        return (
          <div key={i} style={{ width: 80, height: 80, borderRadius: 18, transform: `scale(${pulse})`, display: "flex", alignItems: "center", justifyContent: "center",
            background: isDone ? GOLD : last ? "rgba(255,77,94,0.16)" : "rgba(255,255,255,0.06)",
            border: `3px solid ${isDone ? GOLD : isCur ? "#fff" : last ? RED : "rgba(255,255,255,0.16)"}`,
            fontFamily: NUM, fontWeight: 900, fontSize: 40, color: isDone ? PEN : "#fff" }}>
            {isDone ? <E n="check" s={44} /> : last ? <E n="locked" s={42} /> : i + 1}
          </div>
        );
      })}
    </div>
  );
};

const Clip: React.FC = () => (
  <div style={{ position: "absolute", top: -34, left: "50%", marginLeft: -110, width: 220, height: 66, borderRadius: 16, background: "linear-gradient(#5A5D66,#2C2E34)", boxShadow: "0 6px 14px rgba(0,0,0,0.5)" }}>
    <div style={{ position: "absolute", top: 14, left: 80, width: 60, height: 20, borderRadius: 10, background: INK }} />
  </div>
);

/* ---------------- scenes ---------------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 18], [9870, 25000], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const shake = f >= 18 && f < 26 ? Math.sin(f * 3) * 10 : 0;
  const cal = w(5), boxes = w(10), q = w(14);
  return (
    <AbsoluteFill>
      <Desk />
      <div data-el="hooknum" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 380, textAlign: "center", transform: `translateX(${shake}px)` }}>
        <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 210, letterSpacing: -6, color: f >= 18 ? GOLD : "#fff", lineHeight: 1 }}>₹{n.toLocaleString("en-IN")}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 84, color: "#fff", marginTop: 10, opacity: ease(f, w(1), 8) }}>TUMHARE BACH SAKTE HAIN!</div>
      </div>
      {/* calendar page */}
      <div data-el="cal" data-kind="content" style={{ position: "absolute", left: 300, top: 760, width: 340, height: 300, borderRadius: 30, overflow: "hidden", background: PAPER, boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
        transform: `scale(${pop(f, cal)}) rotate(${-4 * pop(f, cal)}deg)`, opacity: f < cal - 2 ? 0 : 1 }}>
        <div style={{ height: 90, background: RED, color: "#fff", fontFamily: DISPLAY, fontSize: 58, display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: 4 }}>JANUARY</div>
        <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 180, color: PEN, textAlign: "center", lineHeight: 1.1 }}>1</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 140, top: 1090, textAlign: "center", fontFamily: DISPLAY, fontSize: 70, color: "#fff", opacity: ease(f, w(8), 8) }}>
        SE <span style={{ color: GOLD }}>PEHLE</span> YE CHECK KARO
      </div>
      {f >= boxes - 2 ? <Tracker done={0} cur={-1} lock8={f >= q} at={boxes} /> : null}
      {f >= q - 2 ? (
        <div data-el="hookq" data-kind="content" style={{ position: "absolute", left: 120, right: 200, top: 1220, padding: "22px 0", borderRadius: 24, background: "rgba(255,77,94,0.15)", border: `3px solid ${RED}`, textAlign: "center",
          transform: `scale(${pop(f, q)})`, fontFamily: DISPLAY, fontSize: 66, color: "#fff" }}>
          <E n="locked" s={60} style={{ marginRight: 14, marginTop: -8 }} /> AATHVI KAUNSI?
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const RuleScene: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const r = R[i];
  const a = ruleStart(i);
  const k = ease(f, a, 10);
  const st = w(r.statAt), ck = w(r.checkAt);
  const ticked = f >= ck;
  return (
    <AbsoluteFill>
      <Desk />
      <Tracker done={i + (ticked ? 1 : 0)} cur={ticked ? -1 : i} lock8 />
      {/* paper checklist */}
      <div data-el={`paper${i}`} data-kind="content" style={{ position: "absolute", left: 70, width: 800, top: 400, height: 1010, borderRadius: 34, background: PAPER, boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
        transform: `translateY(${(1 - k) * 260}px) rotate(${(1 - k) * 5 + (i % 2 ? 0.8 : -0.8)}deg)`, opacity: k }}>
        <Clip />
        <div style={{ position: "absolute", inset: 0, borderRadius: 34, backgroundImage: "repeating-linear-gradient(transparent 0 66px, rgba(21,22,26,0.07) 66px 68px)", backgroundPosition: "0 40px" }} />
        <div style={{ position: "absolute", left: 92, top: 0, bottom: 0, width: 3, background: "rgba(255,77,94,0.35)" }} />
        <div style={{ position: "absolute", left: 130, right: 40, top: 70, display: "flex", alignItems: "flex-end", gap: 16 }}>
          <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 170, lineHeight: 0.85, color: PEN, transform: `scale(${slam(f, a + 2)})`, transformOrigin: "left bottom" }}>0{i + 1}</div>
          <div style={{ fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 34, color: "rgba(21,22,26,0.45)", marginBottom: 10 }}>/08</div>
          <div style={{ flex: 1 }} />
          <E n={r.emoji} s={160} style={{ transform: `scale(${pop(f, a + 6)}) rotate(${Math.sin(f / 9) * 5}deg)` }} />
        </div>
        <div style={{ position: "absolute", left: 130, right: 40, top: 290, fontFamily: DISPLAY, fontSize: 86, lineHeight: 1.02, color: PEN }}>
          <div style={{ opacity: ease(f, a + 4, 8) }}>{r.head[0]}</div>
          <div style={{ color: RED, opacity: ease(f, a + 9, 8) }}>{r.head[1]}</div>
        </div>
        {/* stat */}
        <div style={{ position: "absolute", left: 130, right: 40, top: 510, opacity: f < st - 2 ? 0 : 1 }}>
          <div style={{ display: "inline-block", background: PEN, color: GOLD, borderRadius: 22, padding: "10px 30px", fontFamily: NUM, fontWeight: 900, fontSize: /^[A-Z ]+$/.test(r.stat) ? 84 : r.stat.length > 8 ? 92 : 118, lineHeight: 1.1, transform: `scale(${interpolate(f, [st - 1, st + 6], [1.35, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})`, transformOrigin: "left center" }}>{r.stat}</div>
          <div style={{ fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 38, color: "rgba(21,22,26,0.75)", marginTop: 18, lineHeight: 1.25, opacity: ease(f, st + 4, 8) }}>{r.label}</div>
        </div>
        {/* check row */}
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 50, height: 130, borderRadius: 26, background: ticked ? PEN : "rgba(21,22,26,0.06)", display: "flex", alignItems: "center", gap: 24, padding: "0 30px", border: `3px dashed ${ticked ? PEN : "rgba(21,22,26,0.25)"}` }}>
          <div style={{ width: 76, height: 76, borderRadius: 18, background: ticked ? GOLD : "transparent", border: `4px solid ${ticked ? GOLD : PEN}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {ticked ? <E n="check" s={58} style={{ transform: `scale(${pop(f, ck)})` }} /> : null}
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: 52, color: ticked ? "#fff" : "rgba(21,22,26,0.5)", lineHeight: 1.05 }}>{r.check.toUpperCase()}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Rule8: React.FC = () => {
  const f = useCurrentFrame();
  const a = w(R8) - 4, sim = w(121), wa = w(123), no = w(130), band = w(134);
  const unlock = ease(f, w(118), 10);
  const redOn = f >= no ? 0.6 + 0.4 * Math.abs(Math.sin(f / 5)) : 0;
  const shake = f >= band && f < band + 12 ? Math.sin(f * 3) * 12 : 0;
  return (
    <AbsoluteFill>
      <Desk red={redOn} />
      <Tracker done={7} cur={7} lock8={f < w(118)} />
      <div data-el="r8head" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 380, textAlign: "center", opacity: ease(f, a, 8) }}>
        <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 150, color: GOLD, lineHeight: 1, transform: `scale(${slam(f, a + 2)})` }}>08</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 92, color: "#fff", opacity: unlock, transform: `scale(${0.8 + 0.2 * unlock})` }}>SABSE <span style={{ color: RED }}>ZAROORI</span></div>
      </div>
      {f < w(121) - 6 ? (
        <div style={{ position: "absolute", left: 0, right: 80, top: 760, textAlign: "center", transform: `scale(${pop(f, w(118))}) rotate(${Math.sin(f / 3) * 6}deg)` }}>
          <E n="locked" s={300} />
        </div>
      ) : null}
      {/* phone */}
      <div data-el="phone" data-kind="content" style={{ position: "absolute", left: 250, top: 640, width: 440, height: 660, borderRadius: 64, background: "#1B1C21", border: "6px solid #3A3C44", boxShadow: "0 40px 80px rgba(0,0,0,0.7)",
        transform: `translateX(${shake}px) scale(${pop(f, sim - 6)})`, opacity: f < sim - 8 ? 0 : 1, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 18, left: 160, width: 110, height: 28, borderRadius: 14, background: "#000" }} />
        {/* WhatsApp screen */}
        <div style={{ position: "absolute", inset: "70px 26px 40px", borderRadius: 30, background: f >= band ? "#2A1215" : "#101114", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 52, color: "#fff", opacity: ease(f, wa, 8) }}>WHATSAPP</div>
          <E n={f >= band ? "prohibited" : "speech-balloon"} s={170} style={{ transform: `scale(${f >= band ? pop(f, band) : pop(f, wa)})` }} />
          <div style={{ fontFamily: DISPLAY, fontSize: 56, color: f >= band ? RED : GOLD, textAlign: "center", lineHeight: 1.05, whiteSpace: "pre-line", opacity: f >= no ? 1 : 0 }}>
            {f >= band ? "BAND HO\nSAKTA HAI" : "SIM?"}
          </div>
        </div>
      </div>
      {/* SIM card */}
      <div data-el="sim" data-kind="content" style={{ position: "absolute", left: 660, top: 760, width: 150, height: 190, borderRadius: "22px 60px 22px 22px", background: GOLD, boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
        transform: `translate(${interpolate(f, [no, no + 14], [0, 40], clamp)}px, 0) rotate(${interpolate(f, [no, no + 14], [8, 26], clamp)}deg) scale(${pop(f, sim)})`,
        opacity: f < sim - 2 ? 0 : interpolate(f, [no, no + 14], [1, 0.4], clamp), display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 80, height: 64, borderRadius: 10, background: "#C99A1E", border: "3px solid #A87E12" }} />
      </div>
      {f >= no ? (
        <div style={{ position: "absolute", left: 60, right: 140, top: 1340, textAlign: "center", fontFamily: DISPLAY, fontSize: 58, color: "#fff", opacity: ease(f, no, 6) }}>
          SIM PHONE MEIN <span style={{ color: RED }}>NAHI?</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const a = w(CTA) - 4, fam = w(140), chk = w(144);
  return (
    <AbsoluteFill>
      <Desk />
      <Tracker done={8} cur={-1} lock8={false} />
      <div style={{ position: "absolute", left: 60, right: 140, top: 400, textAlign: "center", transform: `scale(${slam(f, a)})` }}>
        <E n="send" s={150} />
        <div style={{ fontFamily: DISPLAY, fontSize: 104, color: "#fff", lineHeight: 1.02, marginTop: 20 }}>FAMILY GROUP<br /><span style={{ color: GOLD }}>MEIN BHEJO</span></div>
      </div>
      {/* chat bubble */}
      <div data-el="chat" data-kind="content" style={{ position: "absolute", left: 110, width: 720, top: 830, borderRadius: 30, background: "#1B1C21", border: "2px solid rgba(255,255,255,0.12)", padding: 30, transform: `scale(${pop(f, fam)})`, opacity: f < fam - 2 ? 0 : 1 }}>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 700, fontSize: 30, color: GOLD }}>Family <E n="house" s={34} /></div>
        <div style={{ fontFamily: FONTS.Inter, fontWeight: 600, fontSize: 38, color: "#fff", marginTop: 12, lineHeight: 1.3 }}>1 January se pehle ye 8 cheezein check karo sab <E n="point-down" s={40} /></div>
        <div style={{ marginTop: 18, height: 150, borderRadius: 20, background: INK, display: "flex", alignItems: "center", gap: 20, padding: "0 24px" }}>
          <div style={{ fontFamily: NUM, fontWeight: 900, fontSize: 80, color: GOLD }}>8</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 44, color: "#fff" }}>NAYE RULE · paisa plot.</div>
        </div>
      </div>
      <div data-el="ctachk" data-kind="content" style={{ position: "absolute", left: 60, right: 140, top: 1290, textAlign: "center", fontFamily: DISPLAY, fontSize: 64, color: "#fff", opacity: ease(f, chk, 8) }}>
        SABKE PHONE <span style={{ color: GOLD }}>CHECK KARWAO</span> <E n="check" s={56} style={{ marginTop: -10 }} />
      </div>
    </AbsoluteFill>
  );
};

const Visuals: React.FC = () => (
  <>
    <SceneBlock name="hook" from={0} to={ruleStart(0)}><Hook /></SceneBlock>
    {R.map((_, i) => (
      <SceneBlock key={i} name={`r${i + 1}`} from={ruleStart(i)} to={ruleEnd(i)}><RuleScene i={i} /></SceneBlock>
    ))}
    <SceneBlock name="r8" from={w(R8) - 4} to={w(CTA) - 4}><Rule8 /></SceneBlock>
    <SceneBlock name="cta" from={w(CTA) - 4} to={END}><Cta /></SceneBlock>
  </>
);

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  let i = words.findIndex((x) => x.start <= s && s < x.end + 0.15);
  if (i < 0) { i = words.findIndex((x) => x.start > s) - 1; if (i < 0) return null; }
  if (words[i].end + 0.5 < s) return null;
  const g = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 140, top: 1460, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
      {words.slice(g, g + 4).map((x, j) => (
        <span key={j} style={{ fontFamily: DISPLAY, fontSize: 56, color: g + j === i ? GOLD : "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>{x.word.replace(/[.,!?…]+$/g, "")}</span>
      ))}
    </div>
  );
};

const Sounds: React.FC = () => (
  <>
    <Audio src={staticFile("music/tension.wav")} loop volume={(f) => (f > w(CTA) ? 0.05 : f > w(R8) ? 0.11 : 0.08) * Math.min(1, f / 8) * Math.min(1, Math.max(0, (END - f) / 30))} />
    <Sfx at={0} name="tick" volume={0.3} />
    <Sfx at={18} name="impact" volume={0.55} />
    <Sfx at={w(5)} name="whoosh" volume={0.35} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Sfx key={`b${i}`} at={w(10) + i * 2} name="click" volume={0.2} />)}
    <Sfx at={w(14)} name="heartbeat" volume={0.4} />
    {R.map((r, i) => (
      <React.Fragment key={i}>
        <Sfx at={ruleStart(i)} name="whoosh" volume={0.3} />
        <Sfx at={w(r.statAt)} name="impact" volume={0.4} />
        <Sfx at={w(r.checkAt)} name="ding" volume={0.35} />
      </React.Fragment>
    ))}
    <Sfx at={w(R8) - 4} name="riser" volume={0.35} />
    <Sfx at={w(118)} name="impact" volume={0.5} />
    <Sfx at={w(121)} name="pop" volume={0.35} />
    <Sfx at={w(130)} name="heartbeat" volume={0.5} />
    <Sfx at={w(134)} name="boom" volume={0.5} />
    <Sfx at={w(CTA) - 4} name="whoosh" volume={0.35} />
    <Sfx at={w(140)} name="pop" volume={0.4} />
    <Sfx at={w(144)} name="ding" volume={0.4} />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Visuals />
    <Captions />
    <Sounds />
  </ReelFrame>
);
