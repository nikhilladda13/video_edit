// Reel "od-xi-no-indian" (@odds._.decoded): World Test XI 2026 by Vaughan & Waugh, not one Indian.
// Remake of reference DhmoOA2uPIz with the user's own script (reel-v2). Footage = the user's reel-v2 clips
// (their burned text is covered by our header, name band and caption bar). Photos: frames in Test whites
// (footage), Dinusha from srilankacricket.lk. Fact source: technosports.co.in/world-test-xi-2026.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Roll, Sfx, type SfxName } from "../../motion";
import words from "../../../public/reels/od-xi-no-indian/captions.words.json";

const FONT = loadFont("normal", { weights: ["600", "800", "900"] }).fontFamily;
const DISP = loadAnton().fontFamily;
export const AUDIO = "reels/od-xi-no-indian/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const VO_END = 46.4;
export const durationInFrames = Math.round((VO_END + 1.4) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 9) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });

const CREAM = "#F3EFE6", NAVY = "#14244C", RED = "#D7263D", GOLD = "#F2B705", BLUE = "#1F6FE0", GREY = "#9AA1AE";
const ph = (n: string) => staticFile(`reels/od-xi-no-indian/ph/${n}.jpg`);
const w = (i: number) => W[i].start;

// Spoken moments (s) from captions.words.json (after atempo 1.04).
const T = {
  lost: w(2), y26: w(7), xi: w(10), notone: w(17), indian: w(19), vaughan: w(22), waugh: w(26),
  names: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 41].map(w), almost: w(42), wanted: w(46), rahul: w(49),
  but: w(52), head: w(57), two: w(59), padikkal: w(67), avg: w(69), more: w(70), suthar: w(77), june: w(84),
  w23: w(85), t3: w(89), jansen: w(91), w24: w(96), in7: w(97), fair: w(99), five: w(105), butif: w(109),
  who: w(119), cR: w(122), cP: w(123), cS: w(125), leaving: w(126), comment: w(132),
};
// Scene starts (s). Footage scenes use the reel-v2 clip times in `src`.
const SC = [0, 1.95, 3.05, 7.3, 9.5, 14.7, 15.85, 19.45, 20.1, 21.9, 27.0, 30.0, 32.65, 33.45, 36.0, 39.05, 42.4, 43.1, 43.75, 44.3, END / 30];

const Grid: React.FC = () => (
  <AbsoluteFill style={{ background: CREAM, backgroundImage: "linear-gradient(rgba(20,36,76,.06) 2px,transparent 2px),linear-gradient(90deg,rgba(20,36,76,.06) 2px,transparent 2px)", backgroundSize: "60px 60px" }} />
);

// One scene window; fades in over a few frames (content already there, no empty frame).
const Scene: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => {
  const f = useCurrentFrame();
  const a = F(SC[i]), b = F(SC[i + 1]);
  if (f < a || f >= b) return null;
  const s = interpolate(f, [a, a + 6], [1.04, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

const Foot: React.FC<{ i: number; src: number; rate?: number; tag: string; sub?: string; zoom?: number }> = ({ i, src, rate = 1, tag, sub, zoom = 1.0 }) => {
  const f = useCurrentFrame();
  const a = F(SC[i]);
  const p = pop(f, a + 2, 10);
  return (
    <Scene i={i}>
      <AbsoluteFill style={{ background: "#000" }}>
        <Sequence from={a} layout="none">
          <OffthreadVideo src={staticFile("reels/od-xi-no-indian/foot.mp4")} startFrom={F(src)} playbackRate={rate} muted
            style={{ width: 1080, height: 1920, objectFit: "cover", transform: `scale(${zoom + (f - a) * 0.0015})` }} />
        </Sequence>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1225, height: 210, display: "flex", alignItems: "center", justifyContent: "center", background: NAVY, borderTop: `6px solid ${GOLD}` }}>
        <div style={{ transform: `scale(${0.6 + 0.4 * p})`, opacity: p, textAlign: "center" }}>
          <div style={{ fontFamily: DISP, fontSize: 78, color: GOLD, letterSpacing: 2, lineHeight: 1 }}>{tag}</div>
          {sub ? <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#fff", marginTop: 6 }}>{sub}</div> : null}
        </div>
      </div>
    </Scene>
  );
};

const Header: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const title = t < SC[3] ? "INDIA · TEST CRICKET 2026" : t < SC[9] ? "WORLD TEST XI 2026" : t < SC[14] ? "DIDN'T EVEN COME UP" : t < SC[15] ? "TO BE FAIR..." : "ONE INDIAN IN. WHO?";
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 290, background: NAVY, display: "flex", alignItems: "flex-end", padding: "0 60px 26px", justifyContent: "space-between", boxShadow: "0 8px 30px rgba(0,0,0,.25)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Img src={staticFile("brand/od-mark.png")} style={{ width: 70, height: 70, borderRadius: 35 }} />
        <div style={{ fontFamily: DISP, fontSize: 56, color: "#fff", letterSpacing: 1 }}>{title}</div>
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 26, color: "#fff", background: RED, padding: "8px 16px", borderRadius: 10, marginRight: 150 }}>TEST XI</div>
    </div>
  );
};

const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const i = W.findIndex((x) => x.start <= t && t < x.end + 0.25);
  let k = i;
  if (k < 0) { for (let j = W.length - 1; j >= 0; j--) if (W[j].start <= t) { k = j; break; } }
  if (k < 0 || t > VO_END + 0.3) return <div style={{ position: "absolute", left: 0, right: 0, top: 1660, height: 260, background: NAVY }} />;
  const s = Math.floor(k / 4) * 4;
  const grp = W.slice(s, s + 4);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1660, height: 260, background: NAVY, borderTop: `8px solid ${GOLD}`, display: "flex", justifyContent: "center", paddingTop: 34 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 18px", maxWidth: 820, fontFamily: FONT, fontWeight: 900, fontSize: 60, lineHeight: 1.15 }}>
        {grp.map((x, j) => <span key={j} style={{ color: s + j === k ? GOLD : "#fff", opacity: x.start <= t ? 1 : 0.35 }}>{x.word}</span>)}
      </div>
    </div>
  );
};

const Stat: React.FC<{ n: string; l: string; at: number; red?: boolean }> = ({ n, l, at, red }) => {
  const f = useCurrentFrame();
  const p = pop(f, F(at));
  return (
    <div style={{ width: 330, height: 330, background: "#fff", borderRadius: 28, boxShadow: "0 14px 40px rgba(20,36,76,.15)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${0.5 + 0.5 * p})`, opacity: p }}>
      <div style={{ fontFamily: DISP, fontSize: 190, color: red ? RED : NAVY, lineHeight: 1 }}><Roll text={n} at={F(at)} /></div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: GREY, letterSpacing: 3 }}>{l}</div>
    </div>
  );
};

const S1b: React.FC = () => (
  <Scene i={1}><Grid />
    <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontFamily: DISP, fontSize: 130, color: NAVY }}>INDIA</div>
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 48, color: RED, letterSpacing: 4 }}>UNBEATEN IN 2026</div>
    <div style={{ position: "absolute", top: 720, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 60 }}>
      <Stat n="5" l="TESTS" at={SC[1]} /><Stat n="0" l="LOST" at={SC[1] + 0.3} red />
    </div>
  </Scene>
);

// XI data in batting order of the script.
const XI = [
  ["head", "HEAD", "AUS", "#F2B705"], ["ackerman", "ACKERMAN", "SA", "#1B8A4B"], ["nicholls", "NICHOLLS", "NZ", "#111"], ["root", "ROOT", "ENG", "#C8102E"],
  ["dinusha", "DINUSHA", "SL", "#1F4FA8"], ["phillips", "PHILLIPS", "NZ", "#111"], ["blundell", "BLUNDELL", "NZ", "#111"], ["jansen", "JANSEN", "SA", "#1B8A4B"],
  ["robinson", "ROBINSON", "ENG", "#C8102E"], ["starc", "STARC", "AUS", "#F2B705"], ["abbas", "ABBAS", "PAK", "#0B6E3A"],
] as const;

const Card: React.FC<{ k: string; name: string; c: string; at: number; size?: number; hi?: boolean; dim?: boolean }> = ({ k, name, c, at, size = 210, hi, dim }) => {
  const f = useCurrentFrame();
  const p = pop(f, F(at));
  return (
    <div style={{ width: size, background: "#fff", borderRadius: 22, overflow: "hidden", boxShadow: hi ? `0 0 0 8px ${GOLD}, 0 18px 40px rgba(20,36,76,.3)` : "0 10px 26px rgba(20,36,76,.15)", transform: `scale(${(0.4 + 0.6 * p) * (hi ? 1.08 : 1)})`, opacity: p * (dim ? 0.45 : 1) }}>
      <div style={{ height: 12, background: c }} />
      <Img src={ph(k)} style={{ width: size, height: size, objectFit: "cover", display: "block" }} />
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size * 0.13, color: NAVY, textAlign: "center", padding: "10px 0 12px" }}>{name}</div>
    </div>
  );
};

const S2: React.FC = () => {
  const f = useCurrentFrame();
  const st = pop(f, F(T.notone), 10);
  return (
    <Scene i={2}><Grid />
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: DISP, fontSize: 110, color: NAVY }}>WORLD TEST XI</div>
      <div style={{ position: "absolute", top: 455, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, color: RED, letterSpacing: 3 }}>OF THE YEAR · 2026</div>
      <div style={{ position: "absolute", top: 580, left: 90, right: 90, display: "flex", flexWrap: "wrap", gap: 26, justifyContent: "center" }}>
        {Array.from({ length: 11 }).map((_, i) => {
          const p = pop(f, F(SC[2] + 0.06 * i));
          return <div key={i} style={{ width: 150, height: 180, borderRadius: 18, background: "#fff", border: `4px dashed ${GREY}`, opacity: p, transform: `scale(${p})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISP, fontSize: 80, color: "#D8DCE3" }}>?</div>;
        })}
      </div>
      <div style={{ position: "absolute", top: 1180, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: st, transform: `rotate(-6deg) scale(${2 - st})` }}>
        <div style={{ border: `10px solid ${RED}`, borderRadius: 20, padding: "14px 40px", fontFamily: DISP, fontSize: 104, color: RED, background: "rgba(255,255,255,.92)", lineHeight: 1.05, textAlign: "center" }}>NOT ONE<br />INDIAN</div>
      </div>
    </Scene>
  );
};

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const cur = T.names.reduce((acc, x, i) => (x <= t ? i : acc), -1);
  return (
    <Scene i={4}><Grid />
      <div style={{ position: "absolute", top: 315, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, color: RED, letterSpacing: 3 }}>PICKED BY VAUGHAN &amp; WAUGH</div>
      <div style={{ position: "absolute", top: 385, left: 40, right: 40, display: "flex", flexWrap: "wrap", gap: "22px 22px", justifyContent: "center" }}>
        {XI.map(([k, n, , c], i) => <Card key={k} k={k} name={n} c={c} at={T.names[i]} size={220} hi={i === cur} />)}
      </div>
    </Scene>
  );
};

const S6: React.FC = () => {
  const f = useCurrentFrame();
  const sw = ease(f, F(T.but), 12);
  return (
    <Scene i={6}><Grid />
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: DISP, fontSize: 112, color: NAVY }}>THE OPENER SPOT</div>
      <div style={{ position: "absolute", top: 460, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, color: GREY, letterSpacing: 3 }}>ONE SPOT. TWO NAMES.</div>
      <div style={{ position: "absolute", top: 560, left: 290, width: 500, height: 960, borderRadius: 40, background: NAVY, padding: 26 }}>
        <div style={{ fontFamily: DISP, fontSize: 60, color: GOLD, textAlign: "center" }}>OPENER</div>
        <div style={{ position: "absolute", left: 60, top: 160, transform: `translateX(${-640 * sw}px) rotate(${-12 * sw}deg)`, opacity: 1 - sw * 0.7 }}>
          <Card k="rahul" name="KL RAHUL" c={BLUE} at={SC[6] + 0.1} size={380} hi={f >= F(T.rahul) && sw === 0} />
        </div>
        <div style={{ position: "absolute", left: 60, top: 160, transform: `translateX(${640 * (1 - sw)}px)` }}>
          {sw > 0 ? <Card k="head" name="TRAVIS HEAD" c={GOLD} at={T.but} size={380} hi /> : null}
        </div>
      </div>
    </Scene>
  );
};

const S9: React.FC = () => {
  const f = useCurrentFrame();
  const rise = ease(f, F(T.padikkal), 40);
  const others = ["head", "ackerman", "nicholls", "root", "dinusha", "phillips", "blundell"];
  const more = pop(f, F(T.more));
  return (
    <Scene i={9}><Grid />
      <div style={{ position: "absolute", top: 760, left: 60, right: 60, borderTop: `5px dashed ${RED}` }} />
      <div style={{ position: "absolute", top: 715, left: 70, fontFamily: FONT, fontWeight: 900, fontSize: 28, color: RED, letterSpacing: 2 }}>XI BATTERS</div>
      {others.map((k, i) => {
        const x = 70 + i * 132, y = 830 + (i % 2) * 90;
        const bob = Math.sin((f + i * 9) / 14) * 8;
        return (
          <div key={k} style={{ position: "absolute", left: x, top: y + bob, width: 118, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Img src={ph(k)} style={{ width: 118, height: 118, borderRadius: 59, objectFit: "cover", border: `6px solid ${GREY}`, filter: "grayscale(.8)" }} />
            <div style={{ width: 3, height: 90, background: GREY }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 300, top: 1080 - 640 * rise, width: 480, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 400, height: 400, borderRadius: 200, overflow: "hidden", border: `14px solid ${BLUE}`, boxShadow: "0 20px 50px rgba(31,111,224,.45)", position: "relative" }}>
          <Img src={ph("padikkal")} style={{ width: 400, height: 400, objectFit: "cover" }} />
        </div>
        <div style={{ marginTop: -60, background: BLUE, color: "#fff", borderRadius: 24, padding: "6px 30px", fontFamily: DISP, fontSize: 110, lineHeight: 1.05, opacity: f >= F(T.avg) ? 1 : 0 }}><Roll text="97.60" at={F(T.avg)} /></div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: NAVY, marginTop: 6 }}>PADIKKAL · AVERAGE</div>
      </div>
      <div style={{ position: "absolute", top: 1470, left: 0, right: 0, textAlign: "center", fontFamily: DISP, fontSize: 92, color: NAVY, opacity: more, transform: `scale(${0.6 + 0.4 * more})` }}>ABOVE THEM ALL</div>
    </Scene>
  );
};

const Bar: React.FC<{ k: string; name: string; n: string; tests: string; at: number; h: number; c: string }> = ({ k, name, n, tests, at, h, c }) => {
  const f = useCurrentFrame();
  const g = ease(f, F(at), 18);
  return (
    <div style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: 1150 }}>
      <div style={{ fontFamily: DISP, fontSize: 130, color: c, lineHeight: 1, opacity: g > 0 ? 1 : 0 }}><Roll text={n} at={F(at)} /></div>
      <div style={{ width: 220, height: h * g, background: c, borderRadius: "18px 18px 0 0", marginTop: 10 }} />
      <Img src={ph(k)} style={{ width: 170, height: 170, borderRadius: 85, objectFit: "cover", border: `8px solid ${c}`, marginTop: -60, background: "#fff" }} />
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: NAVY, marginTop: 8 }}>{name}</div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color: "#fff", background: c, borderRadius: 10, padding: "4px 14px", opacity: g }}>{tests}</div>
    </div>
  );
};

const Bars: React.FC<{ i: number; showJ: boolean }> = ({ i, showJ }) => {
  const f = useCurrentFrame();
  const per = pop(f, F(T.in7 + 0.3));
  return (
    <Scene i={i}><Grid />
      <div style={{ position: "absolute", top: 320, left: 0, right: 0, textAlign: "center", fontFamily: DISP, fontSize: 100, color: NAVY }}>SUTHAR vs JANSEN</div>
      <div style={{ position: "absolute", top: 435, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 38, color: RED, letterSpacing: 3 }}>TEST WICKETS IN 2026</div>
      <div style={{ position: "absolute", top: 330, left: 140, right: 140, display: "flex", justifyContent: "space-between" }}>
        <Bar k="suthar" name="SUTHAR" n="23" tests="3 TESTS" at={T.w23} h={600} c={RED} />
        {showJ ? <Bar k="jansen" name="JANSEN" n="24" tests="7 TESTS" at={T.w24} h={626} c={NAVY} /> : <div style={{ width: 300 }} />}
      </div>
      {showJ ? <div style={{ position: "absolute", top: 1530, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: per }}>
        <div style={{ border: `5px solid ${RED}`, borderRadius: 16, padding: "8px 26px", fontFamily: FONT, fontWeight: 900, fontSize: 40, color: RED, background: "#fff" }}>7.7 WICKETS PER TEST vs 3.4</div>
      </div> : null}
    </Scene>
  );
};

const S14: React.FC = () => {
  const f = useCurrentFrame();
  const jf = pop(f, F(T.five));
  return (
    <Scene i={14}><Grid />
      <div style={{ position: "absolute", top: 420, left: 240, width: 600, height: 700, borderRadius: 30, background: "#C9A26B", boxShadow: "inset 0 0 0 14px #A87F45, 0 20px 50px rgba(0,0,0,.2)", display: "flex", justifyContent: "center", gap: 46, paddingTop: 70 }}>
        {Array.from({ length: 5 }).map((_, i) => {
          const p = pop(f, F(T.fair + 0.25 * i));
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `translateY(${(1 - p) * -300}px)`, opacity: p }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: RED }} />
              <div style={{ width: 22, height: 360, background: "#F4E2C0", borderRadius: 8 }} />
            </div>
          );
        })}
        <div style={{ position: "absolute", bottom: 50, left: 60, right: 60, background: NAVY, borderRadius: 18, padding: "18px 0", textAlign: "center" }}>
          <div style={{ fontFamily: DISP, fontSize: 80, color: "#fff", lineHeight: 1 }}>INDIA</div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color: GOLD }}>TEST MATCHES 2026</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1230, left: 0, right: 0, textAlign: "center", fontFamily: DISP, fontSize: 170, color: RED, opacity: jf, transform: `scale(${0.5 + 0.5 * jf})` }}>JUST FIVE.</div>
    </Scene>
  );
};

const S19: React.FC = () => {
  const f = useCurrentFrame();
  const lo = pop(f, F(T.leaving));
  const cm = pop(f, F(T.comment));
  return (
    <Scene i={19}><Grid />
      <div style={{ position: "absolute", top: 320, left: 0, right: 0, textAlign: "center", fontFamily: DISP, fontSize: 104, color: NAVY }}>ONE INDIAN IN.</div>
      <div style={{ position: "absolute", top: 435, left: 0, right: 0, textAlign: "center", fontFamily: DISP, fontSize: 84, color: RED }}>WHO IS IT?</div>
      <div style={{ position: "absolute", top: 560, left: 60, right: 60, display: "flex", justifyContent: "center", gap: 30 }}>
        <Card k="rahul" name="RAHUL" c={BLUE} at={SC[19]} size={290} />
        <Card k="padikkal" name="PADIKKAL" c={BLUE} at={SC[19] + 0.1} size={290} />
        <Card k="suthar" name="SUTHAR" c={RED} at={SC[19] + 0.2} size={290} />
      </div>
      <div style={{ position: "absolute", top: 1045, left: 60, right: 60, display: "flex", justifyContent: "center", gap: 30, fontFamily: FONT, fontWeight: 900, fontSize: 30, color: NAVY }}>
        <div style={{ width: 290, textAlign: "center" }}>AVG 76.33</div><div style={{ width: 290, textAlign: "center" }}>AVG 97.60</div><div style={{ width: 290, textAlign: "center" }}>23 WKTS · 3 TESTS</div>
      </div>
      <div style={{ position: "absolute", top: 1170, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: lo, transform: `scale(${0.6 + 0.4 * lo})` }}>
        <div style={{ background: RED, color: "#fff", borderRadius: 20, padding: "14px 36px", fontFamily: DISP, fontSize: 76 }}>WHO ARE YOU LEAVING OUT?</div>
      </div>
      <div style={{ position: "absolute", top: 1330, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: cm, transform: `scale(${0.6 + 0.4 * cm})` }}>
        <div style={{ background: "#fff", color: NAVY, borderRadius: 50, padding: "14px 40px", fontFamily: FONT, fontWeight: 900, fontSize: 52, display: "flex", alignItems: "center", gap: 16, boxShadow: "0 10px 30px rgba(20,36,76,.2)" }}>
          <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 60, height: 60 }} />COMMENT BELOW
        </div>
      </div>
    </Scene>
  );
};

const Sounds: React.FC = () => {
  const cues: [number, SfxName, number?][] = [
    [0.05, "impact", 0.35], [SC[1], "whoosh"], [SC[1] + 0.05, "pop"], [SC[1] + 0.35, "pop"], [SC[2], "whoosh"], [T.notone, "boom", 0.45],
    [SC[3], "whoosh"], [SC[4], "whoosh"], ...T.names.map((t) => [t, "click", 0.3] as [number, SfxName, number]),
    [SC[5], "whoosh"], [SC[6], "whoosh"], [T.rahul, "pop"], [T.but, "rewind", 0.3], [SC[7], "impact", 0.35], [SC[8], "whoosh"],
    [SC[9], "whoosh"], [T.padikkal, "riser", 0.3], [T.avg, "ding", 0.4], [T.more, "impact", 0.35], [SC[10], "whoosh"], [SC[11], "whoosh"], [T.w23, "pop"],
    [SC[12], "whoosh"], [SC[13], "whoosh"], [T.w24, "pop"], [T.in7, "impact", 0.35], [SC[14], "whoosh"], [T.five, "boom", 0.4],
    [SC[15], "whoosh"], [SC[16], "whoosh"], [SC[17], "whoosh"], [SC[18], "whoosh"], [SC[19], "whoosh"], [T.leaving, "impact", 0.35], [T.comment, "ding", 0.35],
  ];
  return (
    <>
      <MusicBed src="music/sport-verdict.wav" volume={0.1} total={END} />
      {cues.map(([t, n, v], i) => <Sfx key={i} at={F(t)} name={n} volume={v ?? 0.26} />)}
    </>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: CREAM }} />
    <Foot i={0} src={0.0} rate={1} tag="INDIA · 2026" sub="NOT ONE TEST LOST" />
    <S1b />
    <S2 />
    <Foot i={3} src={6.5} rate={0.68} tag="VAUGHAN & WAUGH" sub="PICKED THE TEAM OF THE YEAR" />
    <S4 />
    <Foot i={5} src={15.05} rate={0.8} tag="KL RAHUL" sub="IT ALMOST HAD ONE" />
    <S6 />
    <Foot i={7} src={18.98} rate={0.4} tag="TRAVIS HEAD" sub="GOT THE SPOT" />
    <Foot i={8} src={20.3} rate={0.42} tag="DEVDUTT PADIKKAL" sub="DIDN'T EVEN COME UP" />
    <S9 />
    <Foot i={10} src={27.65} rate={0.55} tag="MANAV SUTHAR" sub="DEBUT: JUNE 2026" />
    <Bars i={11} showJ={false} />
    <Foot i={12} src={32.65} rate={0.9} tag="MARCO JANSEN" sub="SOUTH AFRICA" />
    <Bars i={13} showJ />
    <S14 />
    <Foot i={15} src={39.2} rate={0.4} tag="ONE INDIAN IN" sub="WHO IS IT?" />
    <Foot i={16} src={42.0} rate={1} tag="KL RAHUL" />
    <Foot i={17} src={42.5} rate={1} tag="DEVDUTT PADIKKAL" />
    <Foot i={18} src={43.0} rate={1} tag="MANAV SUTHAR" />
    <S19 />
    <Header />
    <Caption />
    <Sounds />
  </ReelFrame>
);
