// Reel "ipl27-xi-kkr" (@odds._.decoded): IPL 2027 Rating series, Part 6. v2 (27 Dec 2026): "Hater vs Fan" chat look.
// XI from the page owner. Facts and sources: projects/ipl27-xi-kkr/script.md. Photos: public/players27/kkr (official IPL headshots, KKR jersey).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { fan, Seg, Flash, Stage, type Theme, type P } from "../ipl27-fan/FanKit";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-kkr/captions.words.json";

const DISPLAY = loadBebas().fontFamily;
const BODY = loadKanit("normal", { weights: ["700", "800", "900"], subsets: ["latin"] }).fontFamily;
export const AUDIO = "reels/ipl27-xi-kkr/vo.wav";
const HATE = "#FF3B4E";
const T: Theme = {
  part: 6, short: "KKR", logo: "logos/kkr.svg", tiles: "players27/kkr",
  ink: "#fff", accent: "#F2C14E", accent2: "#FBE3A1", dark: "#1A0B33", paper: "#fff",
  display: DISPLAY, displayWeight: 400, body: BODY, shape: "circle",
  photoBg: "radial-gradient(circle at 50% 38%, #7A4FC4 0%, #4A2588 55%, #1F0E40 100%)", caption: "chat", header: "chat",
};
const K = fan(words, T);
const { W, In, Txt, Emo, Photo, Header, Captions, Board, Rating, Asks, durationInFrames, k } = K;

const XI: P[] = [
  { name: "Ben Stokes", role: "ALL-ROUND", n: 1, cue: ["Ben", 1], c: true },
  { name: "Finn Allen", role: "BAT", n: 2, cue: ["Finn"] },
  { name: "A. Raghuvanshi", role: "WK", n: 3, cue: ["Angkrish"], wk: true },
  { name: "Cameron Green", role: "ALL-ROUND", n: 4, cue: ["Cameron"] },
  { name: "Nehal Wadhera", role: "BAT", n: 5, cue: ["Nehal"] },
  { name: "Rinku Singh", role: "FINISHER", n: 6, cue: ["Rinku"] },
  { name: "Ramandeep S.", role: "FINISHER", n: 7, cue: ["Ramandeep"] },
  { name: "Sunil Narine", role: "SPIN", n: 8, cue: ["Sunil"] },
  { name: "Anukul Roy", role: "SPIN", n: 9, cue: ["Anukul"] },
  { name: "Harshit Rana", role: "PACE", n: 10, cue: ["Harshit"], hold: true },
  { name: "Varun C.", role: "SPIN", n: 11, cue: ["Varun"] },
  { name: "Kartik Tyagi", role: "PACE", n: 12, cue: ["Kartik"], imp: true, hold: true },
];

const S = {
  a: 0, b: W(["KKR", 1]), c: W(["Hater", 0]), d: W(["Fan", 1]), xi: W(["Ab"]), weak: W(["Par"]), rate: W(["Toh"]), cta: W(["Korbo"]), end: durationInFrames,
};

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #12062A 0%, #2A1258 50%, #3B1A78 100%)" }}>
      <AbsoluteFill style={{ background: `linear-gradient(90deg, ${HATE}22 0%, transparent 45%, transparent 55%, #F2C14E22 100%)` }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2px)", backgroundSize: "36px 36px", transform: `translateY(${(f * 0.6) % 36}px)` }} />
    </AbsoluteFill>
  );
};

/** A chat bubble: hater on the left (red), fan on the right (gold). */
const Bubble: React.FC<{ side: "hater" | "fan"; at: number; y: number; children: React.ReactNode; w?: number }> = ({ side, at, y, children, w = 760 }) => {
  const hater = side === "hater";
  return (
    <In at={at} x={hater ? 60 : 1020 - w} y={y} w={w} center={false} from={hater ? "left" : "right"}>
      <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 30, color: hater ? HATE : T.accent, textAlign: hater ? "left" : "right", marginBottom: 6, letterSpacing: 2 }}>
        {hater ? "😤 HATER" : "💜 KKR FAN"}
      </div>
      <div style={{ background: hater ? HATE : "linear-gradient(180deg, #FBE3A1, #F2C14E)", color: hater ? "#fff" : "#1A0B33", borderRadius: 40, borderTopLeftRadius: hater ? 6 : 40, borderTopRightRadius: hater ? 40 : 6,
        padding: "22px 32px", fontFamily: BODY, fontWeight: 900, fontSize: 60, lineHeight: 1.08, boxShadow: "0 14px 34px rgba(0,0,0,0.45)" }}>
        {children}
      </div>
    </In>
  );
};

const VsBar: React.FC = () => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 240, display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}>
    <Txt s={110} c={HATE}>HATER</Txt>
    <Txt s={70} c="#fff">VS</Txt>
    <Txt s={110} c={T.accent}>FAN</Txt>
  </div>
);

const Hook: React.FC = () => (
  <>
    <VsBar />
    <Bubble side="hater" at={0} y={390}>KKR ne videshi kaptaan le liya! <Emo n="flushed" s={60} /></Bubble>
    <In at={0} x={540} y={625} w={1000} from="stamp" rot={-3}>
      <Txt s={260} c="#fff" style={{ textShadow: `0 12px 0 ${HATE}` }}>₹14 CR</Txt>
    </In>
    <In at={W(["Ben"])} x={540} y={880} w={900} from="zoom">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
        <Photo n={1} s={300} ring={HATE} />
        <Txt s={110} style={{ textAlign: "left" }}>BEN<br />STOKES</Txt>
      </div>
    </In>
  </>
);

const FanReply: React.FC = () => (
  <>
    <VsBar />
    <Bubble side="fan" at={S.b} y={400}>2022 T20 WORLD CUP FINAL... kisne jitaya tha? <Emo n="trophy" s={60} /></Bubble>
    <In at={W(["Yahi"])} x={540} y={770} w={760} from="zoom">
      <div style={{ display: "flex", alignItems: "center", gap: 26, justifyContent: "center" }}>
        <Photo n={1} s={300} />
        <div>
          <Txt s={120} c={T.accent} style={{ textAlign: "left" }}>YAHI</Txt>
          <Txt s={120} style={{ textAlign: "left" }}>STOKES!</Txt>
        </div>
      </div>
    </In>
  </>
);

const Round2: React.FC = () => (
  <>
    <VsBar />
    <Bubble side="hater" at={S.c} y={390}>Pichhle saal 14 mein sirf <span style={{ fontSize: 80 }}>6 JEET</span>... 7TH! <Emo n="chart-decreasing" s={56} /></Bubble>
    <Bubble side="fan" at={S.d} y={720} w={820}>
      <span style={{ fontSize: 80 }}>3</span> TROPHY <Emo n="trophy" s={64} />
      <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
        {[["2012", "2012"], ["2014", "2014"], ["2024", "2024"]].map(([y, c]) => {
          const at = W([c]);
          return <Chip key={y} at={at} txt={y} />;
        })}
      </div>
    </Bubble>
    <In at={W(["Tumhari"])} x={540} y={1080} w={900} from="stamp" rot={-3}>
      <Txt s={84} c="#fff" style={{ background: "#1A0B33", border: `5px solid ${T.accent}`, borderRadius: 24, padding: "14px 10px" }}>TUMHARI TEAM KI KITNI? <Emo n="eyes" s={70} /></Txt>
    </In>
  </>
);

const Chip: React.FC<{ at: number; txt: string }> = ({ at, txt }) => {
  const f = useCurrentFrame();
  const v = k(f, at, 6);
  return <div style={{ background: "#1A0B33", color: T.accent, borderRadius: 18, padding: "6px 18px", fontSize: 46, opacity: 0.25 + 0.75 * v, transform: `scale(${0.8 + 0.2 * v})` }}>{txt}</div>;
};

const Weak: React.FC = () => (
  <>
    <Bubble side="hater" at={S.weak} y={260} w={900}>Hater ka aakhri vaar... <Emo n="swords" s={60} /></Bubble>
    <In at={W(["Pace", 0])} x={540} y={470} w={900} from="stamp" rot={-4}>
      <Txt s={230} c={HATE} style={{ textShadow: "0 10px 0 #12062A" }}>PACE!</Txt>
    </In>
    <div style={{ position: "absolute", left: 0, right: 0, top: 740, display: "flex", justifyContent: "center", gap: 60 }}>
      {[{ n: 10, nm: "HARSHIT RANA", c: "Harshit" }, { n: 12, nm: "KARTIK TYAGI", c: "Kartik" }].map((p) => (
        <In key={p.n} at={W([p.c])} x={0} y={0} from="zoom" center={false} style={{ position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Photo n={p.n} s={270} ring={HATE} />
            <div style={{ fontFamily: BODY, fontWeight: 900, fontSize: 38, color: "#fff", marginTop: 10 }}>{p.nm}</div>
          </div>
        </In>
      ))}
    </div>
    <In at={W(["Ek"])} x={540} y={1110} w={980} from="up">
      <Txt s={64} c="#fff" style={{ background: HATE, borderRadius: 20, padding: "12px 8px" }}>1 BHI VIDESHI SPECIALIST FAST BOWLER NAHI!</Txt>
    </In>
  </>
);

const Cta: React.FC = () => (
  <>
    <In at={S.cta} x={540} y={250} w={980} from="zoom">
      <Txt s={120} c={T.accent}>KORBO · LORBO · JEETBO</Txt>
    </In>
    <In at={W(["saatva"])} x={540} y={400} w={900} from="up"><Txt s={70}>...YA PHIR SAATVA NUMBER? <Emo n="think" s={64} /></Txt></In>
    <div style={{ position: "absolute", left: 60, right: 60, top: 560, display: "flex", gap: 30, justifyContent: "center" }}>
      <In at={W(["hater", 2])} x={0} y={0} from="left" center={false} style={{ position: "relative" }}>
        <div style={{ width: 440, background: HATE, borderRadius: 30, padding: "26px 0" }}><Txt s={90}>😤 HATER</Txt></div>
      </In>
      <In at={W(["fan", 2])} x={0} y={0} from="right" center={false} style={{ position: "relative" }}>
        <div style={{ width: 440, background: T.accent, borderRadius: 30, padding: "26px 0" }}><Txt s={90} c="#1A0B33">💜 FAN</Txt></div>
      </In>
    </div>
    <In at={W(["Tum"])} x={540} y={760} w={900} from="fade"><Txt s={60} c="#fff">TUM KIS SIDE HO?</Txt></In>
    <Asks pill={["Comment"]} follow={["follow"]} followText="BAAKI 4 TEAMS: FOLLOW ODDS DECODED" top={900} />
  </>
);

const Sounds: React.FC = () => (
  <>
    <Sfx at={0} name="impact" />
    <Sfx at={W(["14"])} name="boom" />
    <Sfx at={W(["Ben"])} name="pop" />
    <Sfx at={S.b} name="whoosh" />
    <Sfx at={W(["Yahi"])} name="impact" />
    <Sfx at={S.c} name="whoosh" />
    <Sfx at={S.d} name="whoosh" />
    {["2012", "2014", "2024"].map((c) => <Sfx key={c} at={W([c])} name="ding" />)}
    <Sfx at={S.xi} name="rise" />
    {XI.filter((p) => !p.hold).map((p) => <Sfx key={p.n} at={W(p.cue)} name="click" volume={0.5} />)}
    <Sfx at={S.weak} name="glitch" />
    <Sfx at={W(["Pace", 0])} name="boom" />
    <Sfx at={W(["Harshit"])} name="pop" />
    <Sfx at={W(["Kartik"])} name="pop" />
    <Sfx at={S.rate} name="whoosh" />
    {(["10", "8", "5"] as const).map((c) => <Sfx key={c} at={W([c])} name="click" />)}
    <Sfx at={W(["7"])} name="boom" />
    <Sfx at={S.cta} name="impact" />
    <Sfx at={W(["Comment"])} name="ding" />
    <Sfx at={W(["follow"])} name="ding" />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Bg />
    <Header />
    <MusicBed src="music/anthem-rcb.wav" volume={0.16} total={durationInFrames} />
    <Stage>
    <Seg from={S.a} to={S.b}><Hook /></Seg>
    <Seg from={S.b} to={S.c}><FanReply /></Seg>
    <Seg from={S.c} to={S.xi}><Round2 /></Seg>
    <Seg from={S.xi} to={S.weak}>
      <In at={S.xi} x={540} y={250} w={960} from="down"><Txt s={74} c={T.accent}>KKR PLAYING XII · 2027</Txt></In>
      <Board xi={XI} layout="grid" />
    </Seg>
    <Seg from={S.weak} to={S.rate}><Weak /></Seg>
    <Seg from={S.rate} to={S.cta}><Rating at0={S.rate} rows={[["SPIN", 10, ["10"]], ["BATTING", 8, ["8"]], ["PACE", 5, ["5"]]]} overall={7} pre={["overall"]} hit={["7"]} style="poll" /></Seg>
    <Seg from={S.cta} to={S.end}><Cta /></Seg>
    </Stage>
    {[S.b, S.c, S.xi, S.weak, S.rate, S.cta].map((a) => <Flash key={a} at={a} />)}
    <Sounds />
    <Captions />
  </ReelFrame>
);

export { durationInFrames };

export const CoverIpl27XiKkr: React.FC = () => (
  <RatingCover c={{ part: 6, logo: "logos/kkr.svg", bg: ["#12062A", "#2A1258", "#3B1A78"], gold: T.accent, gold2: T.accent2, photoBg: T.photoBg,
    photos: ["players27/kkr/04.png", "players27/kkr/01.png", "players27/kkr/06.png"], title: "HATER vs FAN", sub: <>₹14 CR KA <span style={{ color: "#FF8A9A" }}>VIDESHI KAPTAAN?</span></> }} />
);

