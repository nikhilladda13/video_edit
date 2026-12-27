// Reel "ipl27-xi-pbks" (@odds._.decoded): IPL 2027 Rating series, Part 10 (finale). v2 (27 Dec 2026): stadium LED scoreboard + heartbreak look.
// XI from the page owner. Facts and sources: projects/ipl27-xi-pbks/script.md (2025 final lost to RCB by 6 runs: Wikipedia). Photos: public/players27/pbks (punjabkingsipl.in, PBKS jersey).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont as loadVT } from "@remotion/google-fonts/VT323";
import { loadFont as loadOrb } from "@remotion/google-fonts/Orbitron";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { fan, Seg, Flash, Stage, type Theme, type P } from "../ipl27-fan/FanKit";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-pbks/captions.words.json";

const DISPLAY = loadVT().fontFamily;
const BODY = loadOrb("normal", { weights: ["700", "900"], subsets: ["latin"] }).fontFamily;
export const AUDIO = "reels/ipl27-xi-pbks/vo.wav";
const AMBER = "#FFB21E", RED = "#E8202C", RCB = "#C8102E";
const T: Theme = {
  part: 10, short: "PBKS", logo: "logos/pbks.svg", tiles: "players27/pbks",
  ink: "#FFE9C0", accent: AMBER, accent2: "#FFD27A", dark: "#000", paper: "#fff",
  display: DISPLAY, displayWeight: 400, body: BODY, shape: "led",
  photoBg: "linear-gradient(180deg, #B5141E 0%, #4A0509 100%)", caption: "led", header: "led",
};
const K = fan(words, T);
const { W, In, Txt, Emo, Photo, Header, Captions, Board, Rating, Asks, durationInFrames } = K;

const XI: P[] = [
  { name: "Priyansh Arya", role: "BAT", n: 1, cue: ["Priyansh"] },
  { name: "Prabhsimran", role: "WK", n: 2, cue: ["Prabhsimran"], wk: true },
  { name: "C. Connolly", role: "BAT", n: 3, cue: ["Cooper"] },
  { name: "Shreyas Iyer", role: "BAT", n: 4, cue: ["Shreyas"], c: true },
  { name: "Hardik Pandya", role: "ALL-ROUND", n: 5, cue: ["Hardik", 1] },
  { name: "M. Stoinis", role: "ALL-ROUND", n: 6, cue: ["Marcus"] },
  { name: "Shashank S.", role: "FINISHER", n: 7, cue: ["Shashank"] },
  { name: "A. Omarzai", role: "ALL-ROUND", n: 8, cue: ["Azmatullah"] },
  { name: "Harpreet Brar", role: "SPIN", n: 9, cue: ["Harpreet"], hold: true },
  { name: "Gurnoor Brar", role: "PACE", n: 10, cue: ["Gurnoor"], hold: true },
  { name: "Trent Boult", role: "PACE", n: 11, cue: ["Trent", 1] },
  { name: "Y. Chahal", role: "SPIN", n: 12, cue: ["Yuzvendra"], imp: true },
];

const S = { a: 0, b: W(["2014"]), c: W(["RCB", 1]), d: W(["Par"]), xi: W(["Ab"]), weak: W(["Bas"]), rate: W(["Toh"]), cta: W(["Sadda"]), end: durationInFrames };

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #02030A 0%, #0A0E1E 55%, #1A0508 100%)" }}>
      {[180, 900].map((x, i) => (
        <AbsoluteFill key={i} style={{ background: `radial-gradient(circle at ${x}px 140px, rgba(255,240,200,${0.16 + 0.04 * Math.sin(f / 12 + i)}) 0%, transparent 34%)` }} />
      ))}
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,178,30,0.10) 2px, transparent 2.5px)", backgroundSize: "14px 14px" }} />
    </AbsoluteFill>
  );
};

const Led: React.FC<{ s: number; c?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ s, c = AMBER, children, style }) => (
  <Txt s={s} c={c} style={{ textShadow: `0 0 18px ${c}, 0 0 4px ${c}`, letterSpacing: 4, ...style }}>{children}</Txt>
);

const Board2025: React.FC = () => (
  <>
    <In at={0} x={540} y={250} w={980} from="zoom">
      <div style={{ background: "#000", border: `5px solid ${AMBER}`, borderRadius: 18, padding: "18px 0", boxShadow: `0 0 34px ${AMBER}55` }}>
        <Led s={120}>IPL FINAL 2025</Led>
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", marginTop: 10 }}>
          <Led s={150} c={RCB}>RCB</Led><Led s={80} c="#888">vs</Led><Led s={150} c={RED}>PBKS</Led>
        </div>
      </div>
    </In>
    <In at={W(["sirf"])} x={540} y={680} w={1000} from="stamp">
      <Led s={240} c="#fff">-6 RUN</Led>
    </In>
    <In at={W(["haar"])} x={540} y={930} w={980} from="up">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}><Led s={110} c={RED}>PUNJAB HAAR GAYA</Led><Emo n="heart" s={100} style={{ filter: "grayscale(0.2)" }} /></div>
    </In>
  </>
);

const TwoFinals: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 70, right: 70, top: 280, display: "flex", flexDirection: "column", gap: 20 }}>
      {[{ y: "2014", c: "2014" }, { y: "2025", c: "2014" }].map((r, i) => (
        <In key={i} at={W([r.c]) + i * 12} x={0} y={0} center={false} from="left" style={{ position: "relative" }}>
          <div style={{ background: "#000", border: `4px solid ${AMBER}66`, borderRadius: 14, padding: "10px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Led s={110}>{r.y} FINAL</Led><Led s={110} c={RED}>LOST ✗</Led>
          </div>
        </In>
      ))}
    </div>
    <In at={W(["Do"])} x={540} y={700} w={1000} from="stamp">
      <div style={{ display: "flex", justifyContent: "center", gap: 40 }}>
        <div><Led s={260} c="#fff">2</Led><Led s={70}>FINAL</Led></div>
        <div><Led s={260} c={RED}>0</Led><Led s={70}>TROPHY</Led></div>
      </div>
    </In>
  </>
);

const Rival: React.FC = () => (
  <>
    <In at={S.c} x={540} y={300} w={1000} from="zoom"><div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}><Led s={150} c={RCB}>RCB FANS</Led><Emo n="face-with-tears-of-joy" s={130} /></div></In>
    <In at={W(["Punjab", 1])} x={540} y={520} w={980} from="up"><Txt s={58} font={BODY} c="#fff">YE REEL APNE PUNJAB WALE DOST KO</Txt></In>
    <In at={W(["zaroor", 0])} x={540} y={650} w={900} from="stamp" rot={-3}>
      <div style={{ background: RCB, borderRadius: 24, padding: "18px 0", display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}><Emo n="send" s={100} /><Txt s={84} font={BODY} c="#fff">ZAROOR BHEJNA</Txt></div>
    </In>
  </>
);

const Comeback: React.FC = () => (
  <>
    <In at={S.d} x={540} y={260} w={1000} from="down"><Led s={110}>IS BAAR CHUP NAHI!</Led></In>
    <div style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center", gap: 40 }}>
      {[{ n: 5, nm: "HARDIK PANDYA", tag: "AA GAYE!", c: ["Hardik", 0] as [string, number] }, { n: 11, nm: "TRENT BOULT", tag: "₹5.2 CR", c: ["Trent", 0] as [string, number] }].map((p) => (
        <In key={p.n} at={W(p.c)} x={0} y={0} center={false} from="zoom" style={{ position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <Photo n={p.n} s={380} />
            <Txt s={44} font={BODY} c="#fff">{p.nm}</Txt>
            <Led s={100}>{p.tag}</Led>
          </div>
        </In>
      ))}
    </div>
  </>
);

const Weak: React.FC = () => (
  <>
    <In at={S.weak} x={540} y={260} w={980} from="down"><Led s={110} c="#fff">BAS EK DAR...</Led></In>
    <In at={W(["Bowling", 1])} x={540} y={380} w={900} from="stamp" rot={-3}><Led s={220} c={RED}>BOWLING!</Led></In>
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 50 }}>
      {[{ n: 9, nm: "HARPREET BRAR", c: "Harpreet" }, { n: 10, nm: "GURNOOR BRAR", c: "Gurnoor" }].map((p) => (
        <In key={p.n} at={W([p.c])} x={0} y={0} center={false} from="zoom" style={{ position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <Photo n={p.n} s={300} ring={RED} />
            <Txt s={40} font={BODY} c="#fff">{p.nm}</Txt>
          </div>
        </In>
      ))}
    </div>
    <In at={W(["death"])} x={540} y={1110} w={980} from="up"><Led s={84} c="#fff" style={{ background: "#000", border: `4px solid ${RED}`, borderRadius: 14 }}>BOULT KE ALAWA DEATH OVER?</Led></In>
  </>
);

const Cta: React.FC = () => (
  <>
    <In at={S.cta} x={540} y={250} w={1000} from="zoom"><Led s={150}>SADDA PUNJAB</Led></In>
    <In at={W(["trophy", 1])} x={540} y={410} w={900} from="up"><div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}><Led s={100} c="#fff">IS BAAR TROPHY?</Led><Emo n="trophy" s={90} /></div></In>
    <In at={W(["RCB", 2])} x={540} y={560} w={980} from="stamp" rot={-3}><div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}><Led s={68} c="#FF4D5E">YA RCB FANS PHIR HASENGE?</Led><Emo n="laugh" s={80} /></div></In>
    <In at={W(["Saari"])} x={540} y={1070} w={1000} from="up"><Led s={60} c="#7CFF8A">✓ SAARI 10 TEAMS KI RATING POORI!</Led></In>
    <Asks pill={["Comment"]} follow={["follow"]} followText="POORI SERIES: FOLLOW KARO" top={760} />
  </>
);

const Sounds: React.FC = () => (
  <>
    <Sfx at={0} name="impact" />
    <Sfx at={W(["sirf"])} name="boom" />
    <Sfx at={W(["haar"])} name="heartbeat" />
    <Sfx at={S.b} name="whoosh" />
    <Sfx at={W(["Do"])} name="boom" />
    <Sfx at={S.c} name="pop" />
    <Sfx at={W(["zaroor", 0])} name="ding" />
    <Sfx at={S.d} name="whoosh" />
    <Sfx at={W(["Hardik", 0])} name="impact" />
    <Sfx at={W(["Trent", 0])} name="impact" />
    <Sfx at={S.xi} name="rise" />
    {XI.filter((p) => !p.hold).map((p) => <Sfx key={p.n} at={W(p.cue)} name="click" volume={0.5} />)}
    <Sfx at={S.weak} name="glitch" />
    <Sfx at={W(["Bowling", 1])} name="boom" />
    <Sfx at={S.rate} name="whoosh" />
    <Sfx at={W(["10", 0])} name="click" /><Sfx at={W(["9"])} name="click" /><Sfx at={W(["6", 1])} name="click" />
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
    <MusicBed src="music/sport-rcb.wav" volume={0.15} total={durationInFrames} />
    <Stage>
    <Seg from={S.a} to={S.b}><Board2025 /></Seg>
    <Seg from={S.b} to={S.c}><TwoFinals /></Seg>
    <Seg from={S.c} to={S.d}><Rival /></Seg>
    <Seg from={S.d} to={S.xi}><Comeback /></Seg>
    <Seg from={S.xi} to={S.weak}><Board xi={XI} layout="led" /></Seg>
    <Seg from={S.weak} to={S.rate}><Weak /></Seg>
    <Seg from={S.rate} to={S.cta}><Rating at0={S.rate} rows={[["BATTING", 10, ["10", 0]], ["ALL-ROUND", 9, ["9"]], ["BOWLING", 6, ["6", 1]]]} overall={7} pre={["overall"]} hit={["7"]} style="led" /></Seg>
    <Seg from={S.cta} to={S.end}><Cta /></Seg>
    </Stage>
    {[S.b, S.c, S.d, S.xi, S.weak, S.rate, S.cta].map((a) => <Flash key={a} at={a} color={AMBER} />)}
    <Sounds />
    <Captions />
  </ReelFrame>
);

export { durationInFrames };

export const CoverIpl27XiPbks: React.FC = () => (
  <RatingCover c={{ part: 10, logo: "logos/pbks.svg", bg: ["#2A0306", "#6E0B12", "#B5141E"], gold: "#E8C26A", gold2: "#FBE6B5", photoBg: T.photoBg,
    photos: ["players27/pbks/05.png", "players27/pbks/04.png", "players27/pbks/11.png"], title: "6 RUN SE HAAR!", sub: <>2 FINAL, <span style={{ color: "#FF8A9A" }}>0 TROPHY</span></> }} />
);
