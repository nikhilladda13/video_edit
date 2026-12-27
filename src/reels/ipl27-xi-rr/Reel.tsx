// Reel "ipl27-xi-rr" (@odds._.decoded): IPL 2027 Rating series, Part 8. v2 (27 Dec 2026): "2008 se 2027" scrapbook + polaroid look.
// XI from the page owner. Facts and sources: projects/ipl27-xi-rr/script.md (Vaibhav born 27 Mar 2011: Wikipedia). Photos: public/players27/rr (rajasthanroyals.com, RR jersey).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont as loadRye } from "@remotion/google-fonts/Rye";
import { loadFont as loadStaat } from "@remotion/google-fonts/Staatliches";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { fan, Seg, Flash, Stage, clamp, type Theme, type P } from "../ipl27-fan/FanKit";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-rr/captions.words.json";

const DISPLAY = loadRye().fontFamily;
const BODY = loadStaat().fontFamily;
const HAND = loadMarker().fontFamily;
export const AUDIO = "reels/ipl27-xi-rr/vo.wav";
const PINK = "#E0458E", NAVY = "#14093A", BLUE = "#2A3FA8", KRAFT = "#EFE3CC";
const T: Theme = {
  part: 8, short: "RR", logo: "logos/rr.svg", tiles: "players27/rr",
  ink: NAVY, accent: PINK, accent2: BLUE, dark: NAVY, paper: KRAFT,
  display: DISPLAY, displayWeight: 400, body: BODY, hand: HAND, shape: "polaroid",
  photoBg: "linear-gradient(180deg, #3B2AA8 0%, #14093A 100%)", caption: "film", header: "film",
};
const K = fan(words, T);
const { W, In, Txt, Emo, Photo, Header, Captions, Board, Rating, Asks, durationInFrames } = K;

const XI: P[] = [
  { name: "Vaibhav S.", role: "BAT", n: 1, cue: ["Vaibhav", 1] },
  { name: "Y. Jaiswal", role: "BAT", n: 2, cue: ["Yashasvi"] },
  { name: "Dhruv Jurel", role: "WK", n: 3, cue: ["Dhruv"], wk: true },
  { name: "Riyan Parag", role: "BAT", n: 4, cue: ["Riyan"], c: true },
  { name: "D. Ferreira", role: "BAT", n: 5, cue: ["Donovan"], hold: true },
  { name: "James Coles", role: "ALL-ROUND", n: 6, cue: ["James"], hold: true },
  { name: "R. Jadeja", role: "ALL-ROUND", n: 7, cue: ["Ravindra"] },
  { name: "Jofra Archer", role: "PACE", n: 8, cue: ["Jofra"] },
  { name: "Md. Shami", role: "PACE", n: 9, cue: ["Mohammad"] },
  { name: "Yash Punja", role: "SPIN", n: 10, cue: ["Yash"] },
  { name: "Nahid Rana", role: "PACE", n: 11, cue: ["Nahid"] },
  { name: "Brijesh S.", role: "PACE", n: 12, cue: ["Brijesh"], imp: true },
];

const S = { a: 0, b: W(["Aur", 0]), c: W(["18", 0]), xi: W(["Ab"]), mid: W(["Upar"]), rate: W(["Toh"]), cta: W(["Halla", 1]), end: durationInFrames };

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const sepia = interpolate(f, [S.b - 10, S.b + 10], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: KRAFT }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(90,60,20,0.10) 1.5px, transparent 1.5px)", backgroundSize: "18px 18px" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(224,69,142,0.10), transparent 30%, transparent 70%, rgba(42,63,168,0.12))" }} />
      {/* 2008 opening is an old film frame */}
      <AbsoluteFill style={{ opacity: sepia, background: "#3A2A16" }}>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 60% at 50% 45%, #A8875A 0%, #5A4224 70%, #24180A 100%)" }} />
        {[0, 1].map((side) => (
          <div key={side} style={{ position: "absolute", top: 0, bottom: 0, [side ? "right" : "left"]: 18, width: 46, backgroundImage: "repeating-linear-gradient(180deg, #111 0 40px, transparent 40px 70px)", backgroundPositionY: `${(f * 6) % 70}px`, opacity: 0.85 }} />
        ))}
        <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 160px)", transform: `translateX(${(f * 37) % 160}px)` }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Tape: React.FC<{ c?: string; rot?: number; style?: React.CSSProperties }> = ({ c = PINK, rot = -6, style }) => (
  <div style={{ position: "absolute", width: 170, height: 46, background: c, opacity: 0.8, transform: `rotate(${rot}deg)`, ...style }} />
);

const Opening: React.FC = () => (
  <>
    <In at={0} x={540} y={360} w={1000} from="stamp"><Txt s={330} c="#F4E2B8" style={{ textShadow: "0 10px 0 #24180A" }}>2008</Txt></In>
    <In at={W(["Pehla"])} x={540} y={720} w={900} from="up"><Txt s={96} c="#F4E2B8" font={BODY}>PEHLA IPL</Txt></In>
    <In at={W(["champion", 0])} x={540} y={860} w={980} from="stamp" rot={-4}>
      <div style={{ border: "10px solid #F2C14E", borderRadius: 20, padding: "10px 14px", background: "rgba(36,24,10,0.6)" }}>
        <Txt s={100} c="#F2C14E" font={BODY}>RAJASTHAN CHAMPION <Emo n="trophy" s={96} /></Txt>
      </div>
    </In>
  </>
);

const Kid: React.FC = () => (
  <>
    <In at={S.b} x={540} y={260} w={980} from="down"><Txt s={78} font={BODY} c={NAVY}>AUR AAJ KA OPENER...</Txt></In>
    <In at={W(["paida"])} x={540} y={370} w={980} from="up"><Txt s={64} font={BODY} c={PINK}>2008 MEIN PAIDA BHI NAHI HUA THA!</Txt></In>
    <In at={W(["Vaibhav", 0])} x={300} y={500} w={460} from="zoom" rot={-5}>
      <div style={{ position: "relative" }}>
        <Photo n={1} s={420} />
        <Tape style={{ top: -18, left: 130 }} />
        <div style={{ position: "absolute", bottom: 14, left: 0, right: 0, fontFamily: HAND, fontSize: 44, color: NAVY, textAlign: "center" }}>Vaibhav Sooryavanshi</div>
      </div>
    </In>
    <In at={W(["15", 0])} x={790} y={640} w={440} from="stamp" rot={8}>
      <div style={{ border: `10px solid ${PINK}`, borderRadius: 24, padding: "10px 0", background: "rgba(239,227,204,0.8)" }}>
        <Txt s={64} c={PINK} font={BODY}>SIRF</Txt>
        <Txt s={190} c={PINK} font={BODY}>15</Txt>
        <Txt s={70} c={PINK} font={BODY}>SAAL!</Txt>
      </div>
    </In>
    <In at={W(["15", 0]) + 10} x={790} y={1050} w={420} from="fade"><div style={{ fontFamily: HAND, fontSize: 40, color: NAVY, textAlign: "center" }}>janam: 27 March 2011</div></In>
  </>
);

const Wait: React.FC = () => {
  const f = useCurrentFrame();
  const yr = Math.round(interpolate(f, [S.c, S.c + 40], [2008, 2026], clamp));
  return (
    <>
      <In at={S.c} x={540} y={300} w={1000} from="stamp"><Txt s={240} c={PINK} font={BODY}>18 SAAL</Txt></In>
      <In at={S.c + 4} x={540} y={540} w={900} from="up"><Txt s={70} font={BODY}>DOOSRI TROPHY KA INTEZAAR <Emo n="alarm-clock" s={66} /></Txt></In>
      <In at={S.c + 6} x={540} y={660} w={600} from="fade">
        <div style={{ background: "#fff", border: `6px solid ${NAVY}`, borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 24px rgba(0,0,0,0.25)" }}>
          <div style={{ background: PINK, height: 70 }} />
          <Txt s={170} c={NAVY} font={BODY} style={{ padding: "10px 0" }}>{yr}</Txt>
        </div>
      </In>
      <In at={W(["Halla", 0])} x={540} y={1020} w={980} from="stamp" rot={-3}><Txt s={84} c="#fff" font={BODY} style={{ background: BLUE, padding: "10px 0", borderRadius: 16 }}>HALLA BOL FANS... AUR KITNA?</Txt></In>
    </>
  );
};

const Middle: React.FC = () => (
  <>
    <In at={S.mid} x={540} y={260} w={980} from="left"><Txt s={96} font={BODY}>UPAR TOOFAN <Emo n="cyclone" s={90} /></Txt></In>
    <In at={W(["neeche"])} x={540} y={370} w={980} from="right"><Txt s={96} font={BODY}>NEECHE AAG <Emo n="fire" s={90} /></Txt></In>
    <In at={W(["beech"])} x={540} y={490} w={980} from="up"><Txt s={76} font={BODY} c={PINK}>PAR BEECH MEIN?</Txt></In>
    <In at={W(["Middle", 0])} x={540} y={590} w={860} from="stamp" rot={-5}>
      <div style={{ border: `12px solid ${PINK}`, borderRadius: 20, padding: "4px 0" }}><Txt s={130} c={PINK} font={BODY}>MIDDLE ORDER!</Txt></div>
    </In>
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", gap: 60 }}>
      {[{ n: 5, nm: "Donovan Ferreira", c: "Donovan", r: -5 }, { n: 6, nm: "James Coles", c: "James", r: 5 }].map((p) => (
        <In key={p.n} at={W([p.c])} x={0} y={0} center={false} from="zoom" rot={p.r} style={{ position: "relative" }}>
          <div style={{ position: "relative" }}>
            <Photo n={p.n} s={300} />
            <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, fontFamily: HAND, fontSize: 36, color: NAVY, textAlign: "center" }}>{p.nm}</div>
          </div>
        </In>
      ))}
    </div>
    <In at={W(["chaar"])} x={540} y={1190} w={960} from="up"><Txt s={62} c="#fff" font={BODY} style={{ background: NAVY, borderRadius: 14, padding: "8px 0" }}>TOP 4 GIRE TOH MATCH KAUN BACHAYEGA?</Txt></In>
  </>
);

const Cta: React.FC = () => (
  <>
    <In at={S.cta} x={540} y={260} w={980} from="stamp"><Txt s={160} c={PINK} font={BODY}>HALLA BOL!</Txt></In>
    <div style={{ position: "absolute", left: 60, right: 60, top: 470, display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
      <In at={W(["15", 1])} x={0} y={0} center={false} from="left" style={{ position: "relative" }}>
        <div style={{ width: 400, background: "#fff", border: `6px solid ${PINK}`, borderRadius: 24, padding: "16px 0" }}><Txt s={70} font={BODY} c={PINK}>15 SAAL KA LADKA</Txt></div>
      </In>
      <In at={W(["18", 1])} x={0} y={0} center={false} from="fade" style={{ position: "relative" }}><Txt s={60} font={BODY}>VS</Txt></In>
      <In at={W(["18", 1])} x={0} y={0} center={false} from="right" style={{ position: "relative" }}>
        <div style={{ width: 400, background: NAVY, borderRadius: 24, padding: "16px 0" }}><Txt s={70} font={BODY} c="#fff">18 SAAL KA SOOKHA</Txt></div>
      </In>
    </div>
    <In at={W(["sookha"])} x={540} y={720} w={900} from="fade"><Txt s={64} font={BODY}>KHATAM KAREGA? <Emo n="think" s={60} /></Txt></In>
    <Asks pill={["Comment"]} follow={["follow"]} followText="BAAKI 2 TEAMS: FOLLOW ODDS DECODED" top={880} />
  </>
);

const Sounds: React.FC = () => (
  <>
    <Sfx at={0} name="rewind" />
    <Sfx at={W(["champion", 0])} name="boom" />
    <Sfx at={S.b} name="whoosh" />
    <Sfx at={W(["Vaibhav", 0])} name="pop" />
    <Sfx at={W(["15", 0])} name="impact" />
    <Sfx at={S.c} name="tick" />
    <Sfx at={W(["Halla", 0])} name="impact" />
    <Sfx at={S.xi} name="rise" />
    {XI.filter((p) => !p.hold).map((p) => <Sfx key={p.n} at={W(p.cue)} name="click" volume={0.5} />)}
    <Sfx at={S.mid} name="whoosh" />
    <Sfx at={W(["Middle", 0])} name="boom" />
    <Sfx at={W(["Donovan"])} name="pop" />
    <Sfx at={W(["James"])} name="pop" />
    <Sfx at={S.rate} name="whoosh" />
    <Sfx at={W(["10", 0])} name="click" /><Sfx at={W(["9"])} name="click" /><Sfx at={W(["6"])} name="click" />
    <Sfx at={W(["8"])} name="boom" />
    <Sfx at={S.cta} name="impact" />
    <Sfx at={W(["Comment"])} name="ding" />
    <Sfx at={W(["follow"])} name="ding" />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Bg />
    <Header />
    <MusicBed src="music/anthem-polly.wav" volume={0.15} total={durationInFrames} />
    <Stage>
    <Seg from={S.a} to={S.b}><Opening /></Seg>
    <Seg from={S.b} to={S.c}><Kid /></Seg>
    <Seg from={S.c} to={S.xi}><Wait /></Seg>
    <Seg from={S.xi} to={S.mid}><Board xi={XI} layout="polaroid" /></Seg>
    <Seg from={S.mid} to={S.rate}><Middle /></Seg>
    <Seg from={S.rate} to={S.cta}><Rating at0={S.rate} rows={[["TOP ORDER", 10, ["10", 0]], ["BOWLING", 9, ["9"]], ["MIDDLE ORDER", 6, ["6"]]]} overall={8} pre={["overall"]} hit={["8"]} style="stars" /></Seg>
    <Seg from={S.cta} to={S.end}><Cta /></Seg>
    </Stage>
    {[S.b, S.c, S.xi, S.mid, S.rate, S.cta].map((a) => <Flash key={a} at={a} />)}
    <Sounds />
    <Captions />
  </ReelFrame>
);

export { durationInFrames };

export const CoverIpl27XiRr: React.FC = () => (
  <RatingCover c={{ part: 8, logo: "logos/rr.svg", bg: ["#14093A", "#2A1A7A", "#3B2AA8"], gold: PINK, gold2: "#FFC4E0", photoBg: T.photoBg,
    photos: ["players27/rr/02.png", "players27/rr/01.png", "players27/rr/07.png"], title: "15 SAAL vs 18 SAAL", sub: <>2008 KE BAAD <span style={{ color: "#FFC4E0" }}>DOOSRI TROPHY?</span></> }} />
);
