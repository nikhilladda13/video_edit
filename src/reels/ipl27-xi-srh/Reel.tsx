// Reel "ipl27-xi-srh" (@odds._.decoded): IPL 2027 Rating series, Part 9. v2 (27 Dec 2026): "Warning" hazard-alert look.
// XI from the page owner. Facts and sources: projects/ipl27-xi-srh/script.md. Photos: public/players27/srh (official IPL headshots, SRH jersey).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont as loadOps } from "@remotion/google-fonts/BlackOpsOne";
import { loadFont as loadTeko } from "@remotion/google-fonts/Teko";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { fan, Seg, Flash, Stage, clamp, type Theme, type P } from "../ipl27-fan/FanKit";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-srh/captions.words.json";

const DISPLAY = loadOps().fontFamily;
const BODY = loadTeko("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily;
export const AUDIO = "reels/ipl27-xi-srh/vo.wav";
const OR = "#FF8A1E", BLK = "#0B0B0B";
const T: Theme = {
  part: 9, short: "SRH", logo: "logos/srh.svg", tiles: "players27/srh",
  ink: "#fff", accent: OR, accent2: "#FFD3A3", dark: BLK, paper: "#fff",
  display: DISPLAY, displayWeight: 400, body: BODY, shape: "circle",
  photoBg: "radial-gradient(circle at 50% 38%, #E25A0C 0%, #6A2406 60%, #1A0A02 100%)", caption: "hazard", header: "hazard",
};
const K = fan(words, T);
const { W, In, Txt, Emo, Photo, Header, Captions, Board, Rating, Asks, durationInFrames } = K;

const XI: P[] = [
  { name: "Abhishek Sharma", role: "OPENER", n: 1, cue: ["Abhishek"] },
  { name: "Shai Hope", role: "BAT", n: 2, cue: ["Shai"] },
  { name: "Ishan Kishan", role: "WK", n: 3, cue: ["Ishan"], wk: true },
  { name: "H. Klaasen", role: "BAT", n: 4, cue: ["Heinrich"] },
  { name: "Salil Arora", role: "BAT", n: 5, cue: ["Salil"] },
  { name: "Nitish K. Reddy", role: "ALL-ROUND", n: 6, cue: ["Nitish"] },
  { name: "Aniket Verma", role: "FINISHER", n: 7, cue: ["Aniket"] },
  { name: "Pat Cummins", role: "PACE", n: 8, cue: ["Pat"], c: true },
  { name: "Harsh Dubey", role: "SPIN", n: 9, cue: ["Harsh"], hold: true },
  { name: "Nathan Ellis", role: "PACE", n: 10, cue: ["Nathan"] },
  { name: "Khaleel Ahmed", role: "PACE", n: 11, cue: ["Khaleel"] },
  { name: "B. Yeswanth", role: "SPIN", n: 12, cue: ["Yeswanth", 1], imp: true, hold: true },
];

const S = { a: 0, b: W(["Kyunki", 0]), xi: W(["Top"]), stats: W(["Itni"]), twist: W(["twist"]), weak: W(["Kyunki", 1]), rate: W(["Toh"]), cta: W(["Us"]), end: durationInFrames };

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const alarm = f < S.b ? 0.18 + 0.18 * Math.max(0, Math.sin(f / 4)) : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #050505 0%, #1A0A02 60%, #2A1004 100%)" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 6px)" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 50% at 50% 45%, rgba(255,60,20,${alarm}) 0%, transparent 70%)` }} />
      {[0, 1].map((b) => (
        <div key={b} style={{ position: "absolute", left: -40, right: -40, [b ? "bottom" : "top"]: b ? 300 : 222, height: 26, background: `repeating-linear-gradient(135deg, ${BLK} 0 26px, ${OR} 26px 52px)`, backgroundPositionX: `${(f * 3) % 74}px`, opacity: 0.9 }} />
      ))}
    </AbsoluteFill>
  );
};

const Warn: React.FC = () => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 6) % 2 === 0 ? 1 : 0.55;
  return (
    <>
      <In at={0} x={540} y={300} w={1000} from="stamp">
        <div style={{ opacity: blink, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
          <Emo n="police-car-light" s={150} /><Txt s={170} c={OR}>WARNING</Txt>
        </div>
      </In>
      <In at={W(["bowler"])} x={540} y={560} w={980} from="left"><Txt s={86} font={BODY}>AGAR TUM BOWLER HO...</Txt></In>
      <In at={W(["kisi"])} x={540} y={680} w={980} from="right"><Txt s={86} font={BODY}>YA KISI AUR TEAM KE FAN...</Txt></In>
      <In at={W(["mat"])} x={540} y={830} w={980} from="stamp" rot={-3}>
        <div style={{ background: "#D7262E", borderRadius: 18, padding: "14px 0", display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
          <Emo n="prohibited" s={110} /><Txt s={110}>REEL MAT DEKHNA!</Txt>
        </div>
      </In>
    </>
  );
};

const Toofan: React.FC = () => (
  <>
    <In at={S.b} x={540} y={330} w={980} from="down"><Txt s={96} font={BODY}>KYUNKI</Txt></In>
    <In at={W(["Orange"])} x={540} y={440} w={1000} from="zoom"><Txt s={104} c={OR}>ORANGE ARMY</Txt></In>
    <In at={W(["batting", 0])} x={540} y={600} w={980} from="up"><Txt s={86} font={BODY}>KI BATTING MEIN...</Txt></In>
    <In at={W(["toofan"])} x={540} y={760} w={1000} from="stamp" rot={-4}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}><Txt s={190}>TOOFAN</Txt><Emo n="cyclone" s={170} /></div>
    </In>
  </>
);

const Stats: React.FC = () => (
  <>
    <In at={S.stats} x={540} y={300} w={980} from="down"><Txt s={90} font={BODY}>ITNI BATTING... PHIR BHI?</Txt></In>
    <div style={{ position: "absolute", left: 70, right: 70, top: 460, display: "flex", gap: 24 }}>
      {[{ big: "9/14", lab: "JEET · 2026", c: "9" }, { big: "4TH", lab: "PLACE", c: "chautha" }].map((b) => (
        <In key={b.c} at={W([b.c])} x={0} y={0} center={false} from="zoom" style={{ position: "relative", flex: 1 }}>
          <div style={{ border: `6px solid ${OR}`, borderRadius: 16, padding: "18px 0", background: "rgba(255,138,30,0.08)" }}>
            <Txt s={150} c={OR}>{b.big}</Txt>
            <Txt s={52} font={BODY}>{b.lab}</Txt>
          </div>
        </In>
      ))}
    </div>
    <In at={W(["trophy"])} x={540} y={820} w={980} from="up"><Txt s={80} font={BODY}>AUR TROPHY? <Emo n="trophy" s={76} /></Txt></In>
    <In at={W(["Sirf"])} x={540} y={940} w={900} from="stamp" rot={-3}><Txt s={130} c={BLK} style={{ background: OR, borderRadius: 16, padding: "6px 0" }}>SIRF 1 · 2016</Txt></In>
  </>
);

const Twist: React.FC = () => (
  <>
    <In at={W(["twist"])} x={540} y={290} w={1000} from="stamp"><Txt s={150} c={OR}>⚠ TWIST ⚠</Txt></In>
    <In at={W(["1525"])} x={540} y={470} w={1000} from="zoom"><Txt s={170}>₹15.25 CR</Txt></In>
    <In at={W(["leg"])} x={540} y={650} w={980} from="up"><Txt s={74} font={BODY} c={OR}>KA LEG SPINNER</Txt></In>
    <In at={W(["Bailapudi"])} x={540} y={740} w={800} from="zoom">
      <div style={{ display: "flex", alignItems: "center", gap: 24, justifyContent: "center" }}>
        <Photo n={12} s={260} />
        <Txt s={70} style={{ textAlign: "left" }} font={BODY}>BAILAPUDI<br />YESWANTH</Txt>
      </div>
    </In>
    <In at={W(["impact", 0])} x={540} y={1050} w={980} from="stamp" rot={3}>
      <Txt s={64} c="#fff" style={{ background: "#D7262E", borderRadius: 14, padding: "10px 0" }}>PLAYING 11 MEIN NAHI · IMPACT PLAYER!</Txt>
    </In>
  </>
);

const Weak: React.FC = () => (
  <>
    <In at={W(["kamzori"])} x={540} y={290} w={980} from="down"><Txt s={86} font={BODY}>KAMZORI YAHI HAI...</Txt></In>
    <In at={W(["Spin", 0])} x={540} y={400} w={900} from="stamp" rot={-4}><Txt s={220} c={OR}>SPIN!</Txt></In>
    <div style={{ position: "absolute", left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", gap: 60 }}>
      {[{ n: 9, nm: "HARSH DUBEY", c: ["Harsh"] as [string] }, { n: 12, nm: "B. YESWANTH", c: ["Yeswanth", 1] as [string, number] }].map((p) => (
        <In key={p.n} at={W(p.c)} x={0} y={0} center={false} from="zoom" style={{ position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Photo n={p.n} s={260} />
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 50, color: "#fff", marginTop: 6 }}>{p.nm}</div>
          </div>
        </In>
      ))}
    </div>
    <In at={W(["Dheemi"])} x={540} y={1080} w={980} from="up"><Txt s={64} c={BLK} style={{ background: OR, borderRadius: 12, padding: "10px 0" }}>DHEEMI PITCH PE WICKET KAUN LEGA?</Txt></In>
  </>
);

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const shake = interpolate(f % 8, [0, 4, 8], [-3, 3, -3], clamp);
  return (
    <>
      <In at={S.cta} x={540} y={290} w={980} from="down"><Txt s={90} font={BODY}>US DOST KO BHEJO...</Txt></In>
      <In at={W(["bowlers"])} x={540} y={410} w={1000} from="stamp">
        <div style={{ transform: `translateX(${shake}px)` }}><Txt s={76} c={OR}>JISKE BOWLERS IS BATTING SE DARTE HAIN <Emo n="scream" s={80} /></Txt></div>
      </In>
      <Asks pill={["Comment"]} follow={["follow"]} followText="AAKHRI TEAM: FOLLOW ODDS DECODED" top={880} />
    </>
  );
};

const Sounds: React.FC = () => (
  <>
    <Sfx at={0} name="glitch" />
    <Sfx at={0} name="riser" volume={0.5} />
    <Sfx at={W(["mat"])} name="boom" />
    <Sfx at={S.b} name="whoosh" />
    <Sfx at={W(["toofan"])} name="impact" />
    <Sfx at={S.xi} name="rise" />
    {XI.filter((p) => !p.hold).map((p) => <Sfx key={p.n} at={W(p.cue)} name="click" volume={0.5} />)}
    <Sfx at={S.stats} name="whoosh" />
    <Sfx at={W(["Sirf"])} name="impact" />
    <Sfx at={W(["twist"])} name="glitch" />
    <Sfx at={W(["1525"])} name="boom" />
    <Sfx at={W(["impact", 0])} name="impact" />
    <Sfx at={S.weak} name="glitch" />
    <Sfx at={W(["Spin", 0])} name="boom" />
    <Sfx at={S.rate} name="whoosh" />
    <Sfx at={W(["10", 0])} name="click" /><Sfx at={W(["8", 0])} name="click" /><Sfx at={W(["6"])} name="click" />
    <Sfx at={W(["8", 1])} name="boom" />
    <Sfx at={S.cta} name="pop" />
    <Sfx at={W(["Comment"])} name="ding" />
    <Sfx at={W(["follow"])} name="ding" />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Bg />
    <Header />
    <MusicBed src="music/tension.wav" volume={0.16} total={durationInFrames} />
    <Stage>
    <Seg from={S.a} to={S.b}><Warn /></Seg>
    <Seg from={S.b} to={S.xi}><Toofan /></Seg>
    <Seg from={S.xi} to={S.stats}><Board xi={XI} layout="lineup" /></Seg>
    <Seg from={S.stats} to={S.twist}><Stats /></Seg>
    <Seg from={S.twist} to={S.weak}><Twist /></Seg>
    <Seg from={S.weak} to={S.rate}><Weak /></Seg>
    <Seg from={S.rate} to={S.cta}><Rating at0={S.rate} rows={[["BATTING", 10, ["10", 0]], ["PACE", 8, ["8", 0]], ["SPIN", 6, ["6"]]]} overall={8} pre={["overall"]} hit={["8", 1]} style="hazard" /></Seg>
    <Seg from={S.cta} to={S.end}><Cta /></Seg>
    </Stage>
    {[S.b, S.xi, S.stats, S.twist, S.weak, S.rate, S.cta].map((a) => <Flash key={a} at={a} color={OR} />)}
    <Sounds />
    <Captions />
  </ReelFrame>
);

export { durationInFrames };

export const CoverIpl27XiSrh: React.FC = () => (
  <RatingCover c={{ part: 9, logo: "logos/srh.svg", bg: ["#1A0A02", "#4A1C04", "#A23A06"], gold: OR, gold2: "#FFD3A3", photoBg: T.photoBg,
    photos: ["players27/srh/04.png", "players27/srh/01.png", "players27/srh/08.png"], title: "⚠ WARNING ⚠", sub: <>BOWLERS <span style={{ color: "#FFD3A3" }}>MAT DEKHNA!</span></> }} />
);
