// Reel "ipl27-xi-lsg" (@odds._.decoded): IPL 2027 Rating series, Part 7. v2 (27 Dec 2026): "Roast" tabloid newspaper look.
// XI from the page owner. Facts and sources: projects/ipl27-xi-lsg/script.md. Photos: public/players27/lsg (lucknowsupergiants.in, LSG jersey; Pant from delhicapitals.in).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadAlfa } from "@remotion/google-fonts/AlfaSlabOne";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { fan, Seg, Flash, Stage, type Theme, type P } from "../ipl27-fan/FanKit";
import { RatingCover } from "../ipl27-kit/Cover";
import words from "../../../public/reels/ipl27-xi-lsg/captions.words.json";

const DISPLAY = loadAlfa().fontFamily;
const BODY = loadOswald("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily;
const SERIF = loadPlayfair("italic", { weights: ["700"], subsets: ["latin"] }).fontFamily;
export const AUDIO = "reels/ipl27-xi-lsg/vo.wav";
const RED = "#D7262E", INK = "#141414", PAPER = "#F3EBDD", NAVY = "#123072";
const T: Theme = {
  part: 7, short: "LSG", logo: "logos/lsg.svg", tiles: "players27/lsg",
  ink: INK, accent: RED, accent2: NAVY, dark: INK, paper: PAPER,
  display: DISPLAY, displayWeight: 400, body: BODY, shape: "card",
  photoBg: "linear-gradient(180deg, #2C5AA8 0%, #0E2A66 100%)", caption: "news", header: "news",
};
const K = fan(words, T);
const { W, In, Txt, Emo, Photo, Header, Captions, Board, Rating, Asks, durationInFrames } = K;

const XI: P[] = [
  { name: "Aiden Markram", role: "BAT", n: 1, cue: ["Aiden"] },
  { name: "Siddharth Joon", role: "BAT", n: 2, cue: ["Siddharth", 1], hold: true },
  { name: "Josh Inglis", role: "WK", n: 3, cue: ["Josh"], wk: true },
  { name: "Uday Saharan", role: "BAT", n: 4, cue: ["Uday"], hold: true },
  { name: "N. Pooran", role: "BAT", n: 5, cue: ["Nicholas"], c: true },
  { name: "Ayush Badoni", role: "BAT", n: 6, cue: ["Ayush"] },
  { name: "Abdul Samad", role: "BAT", n: 7, cue: ["Abdul"] },
  { name: "Sam Curran", role: "ALL-ROUND", n: 8, cue: ["Sam"] },
  { name: "Kuldeep Yadav", role: "SPIN", n: 9, cue: ["Kuldeep"] },
  { name: "Prince Yadav", role: "PACE", n: 10, cue: ["Prince"] },
  { name: "Mayank Yadav", role: "PACE", n: 11, cue: ["Mayank"] },
  { name: "Mohsin Khan", role: "PACE", n: 12, cue: ["Mohsin"], imp: true },
];

const S = { a: 0, b: W(["Pichhle"]), c: W(["Rishabh"]), d: W(["auction"]), xi: W(["Ab"]), yadav: W(["Teen"]), weak: W(["Par"]), rate: W(["Toh"]), cta: W(["Us"]), end: durationInFrames };

const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: PAPER }}>
    <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.045) 0 2px, transparent 2px 22px)", opacity: 0.8 }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 45%, transparent 60%, rgba(120,90,40,0.25) 100%)" }} />
  </AbsoluteFill>
);

const Masthead: React.FC = () => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 226, borderBottom: `6px double ${INK}`, paddingBottom: 6, textAlign: "center" }}>
    <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 70, color: INK, lineHeight: 1 }}>The Roast Times</div>
    <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 24, color: INK, letterSpacing: 4, display: "flex", justifyContent: "space-between" }}>
      <span>LUCKNOW EDITION</span><span>IPL 2027 SPECIAL</span><span>₹19.75 CR</span>
    </div>
  </div>
);

const Head: React.FC<{ at: number; y: number; s?: number; c?: string; children: React.ReactNode }> = ({ at, y, s = 120, c = INK, children }) => (
  <In at={at} x={540} y={y} w={980} from="down"><Txt s={s} c={c} style={{ lineHeight: 1.02 }}>{children}</Txt></In>
);

const Stamp: React.FC<{ at: number; y: number; x?: number; rot?: number; s?: number; children: React.ReactNode }> = ({ at, y, x = 540, rot = -8, s = 96, children }) => (
  <In at={at} x={x} y={y} w={900} from="stamp" rot={rot}>
    <div style={{ border: `10px solid ${RED}`, borderRadius: 18, padding: "8px 18px", color: RED, fontFamily: DISPLAY, fontSize: s, textAlign: "center", lineHeight: 1.05, background: "rgba(243,235,221,0.6)" }}>{children}</div>
  </In>
);

const Hook: React.FC = () => (
  <>
    <Head at={0} y={420} s={124}>LUCKNOW FANS...</Head>
    <Head at={W(["dil"])} y={690} s={84} c={NAVY}>DIL PE MAT LENA <Emo n="folded-hands" s={84} /></Head>
    <Stamp at={W(["roast"])} y={880} s={110}>AAJ ROAST<br />HOGA <Emo n="fire" s={110} /></Stamp>
  </>
);

const Season: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 60, top: 400, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: RED, letterSpacing: 3 }}>BREAKING · IPL 2026</div>
    <Head at={S.b} y={460} s={110}>14 MEIN SIRF</Head>
    <In at={W(["4"])} x={540} y={590} w={900} from="stamp"><Txt s={250} c={RED}>4 JEET</Txt></In>
    <Stamp at={W(["10th"])} y={1090} rot={6} s={80}>10TH · SABSE NEECHE <Emo n="chart-decreasing" s={90} /></Stamp>
  </>
);

const Pant: React.FC = () => (
  <>
    <Head at={S.c} y={420} s={110}>PANT BHI<br />CHHOD GAYE!</Head>
    <In at={S.c + 6} x={540} y={680} w={420} from="zoom" rot={-3}>
      <div style={{ width: 400, height: 430, border: `8px solid ${INK}`, background: "linear-gradient(180deg, #2C5AA8, #0E2A66)", overflow: "hidden", boxShadow: "0 12px 26px rgba(0,0,0,0.35)" }}>
        <Img src={staticFile("players/dc/04.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%" }} />
      </div>
      <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 30, color: INK, textAlign: "center", marginTop: 6 }}>Rishabh Pant · ab Delhi Capitals mein</div>
    </In>
    <Stamp at={W(["Delhi"])} y={1200} rot={-5} s={74}>LUCKNOW ➜ DELHI</Stamp>
  </>
);

const Auction: React.FC = () => (
  <>
    <Head at={S.d} y={420} s={80} c={NAVY}>AUR AUCTION MEIN...</Head>
    <In at={W(["1975"])} x={540} y={520} w={1000} from="stamp"><Txt s={176} c={RED}>₹19.75 CR</Txt></In>
    <Head at={W(["uncapped"])} y={740} s={70}>EK UNCAPPED PLAYER PE!</Head>
    <In at={W(["Siddharth"])} x={540} y={900} w={700} from="zoom">
      <div style={{ display: "flex", alignItems: "center", gap: 22, justifyContent: "center" }}>
        <Photo n={2} s={250} />
        <Txt s={84} style={{ textAlign: "left" }}>SIDDHARTH<br />JOON</Txt>
      </div>
    </In>
  </>
);

const Yadav: React.FC = () => (
  <>
    <Head at={S.yadav} y={420} s={120} c={RED}>TEEN YADAV!</Head>
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 26 }}>
      {[{ n: 9, nm: "KULDEEP", tag: "SPIN", c: ["Kuldeep", 1] as [string, number] }, { n: 10, nm: "PRINCE", tag: "SPEED", c: ["Prince", 1] as [string, number] }, { n: 11, nm: "MAYANK", tag: "SPEED", c: ["Mayank", 1] as [string, number] }].map((p) => (
        <In key={p.n} at={W(p.c)} x={0} y={0} center={false} from="up" style={{ position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Photo n={p.n} s={290} />
            <div style={{ fontFamily: DISPLAY, fontSize: 44, color: INK, marginTop: 8 }}>{p.nm}</div>
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 34, color: "#fff", background: p.tag === "SPIN" ? NAVY : RED, padding: "2px 18px", marginTop: 4 }}>{p.tag}</div>
          </div>
        </In>
      ))}
    </div>
    <In at={W(["combo"])} x={540} y={1130} w={980} from="up"><Txt s={58} c={NAVY}>YE COMBO KISI AUR TEAM KE PAAS NAHI <Emo n="fire" s={56} /></Txt></In>
  </>
);

const Weak: React.FC = () => (
  <>
    <Head at={S.weak} y={400} s={60} c={NAVY}>ROAST KA AAKHRI POINT...</Head>
    <Stamp at={W(["top", 1])} y={540} rot={-4} s={104}>TOP ORDER</Stamp>
    <div style={{ position: "absolute", left: 0, right: 0, top: 780, display: "flex", justifyContent: "center", gap: 50 }}>
      {[{ n: 2, nm: "SIDDHARTH JOON", c: ["Siddharth", 1] as [string, number] }, { n: 4, nm: "UDAY SAHARAN", c: ["Uday", 0] as [string, number] }].map((p) => (
        <In key={p.n} at={W(p.c)} x={0} y={0} center={false} from="zoom" style={{ position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Photo n={p.n} s={280} />
            <div style={{ fontFamily: DISPLAY, fontSize: 36, color: INK, marginTop: 6 }}>{p.nm}</div>
          </div>
        </In>
      ))}
    </div>
    <In at={W(["Dono"])} x={540} y={1150} w={900} from="stamp" rot={3}><Txt s={72} c="#fff" style={{ background: RED, padding: "6px 0" }}>DONO UNCAPPED!</Txt></In>
  </>
);

const Cta: React.FC = () => (
  <>
    <Head at={S.cta} y={420} s={70}>US DOST KO BHEJO...</Head>
    <Head at={W(["LSG", 0])} y={560} s={74} c={RED}>JO LSG KA MAZAAK UDATA HAI <Emo n="face-with-tears-of-joy" s={70} /></Head>
    <In at={W(["LSG", 0]) + 8} x={540} y={720} w={600} from="zoom"><div style={{ display: "flex", justifyContent: "center" }}><Emo n="send" s={170} /></div></In>
    <Asks pill={["Comment"]} follow={["follow"]} followText="BAAKI 3 TEAMS: FOLLOW ODDS DECODED" top={950} />
  </>
);

const Sounds: React.FC = () => (
  <>
    <Sfx at={0} name="impact" />
    <Sfx at={W(["roast"])} name="boom" />
    <Sfx at={S.b} name="whoosh" />
    <Sfx at={W(["4"])} name="impact" />
    <Sfx at={W(["10th"])} name="boom" />
    <Sfx at={S.c} name="whoosh" />
    <Sfx at={W(["Delhi"])} name="impact" />
    <Sfx at={S.d} name="whoosh" />
    <Sfx at={W(["1975"])} name="boom" />
    <Sfx at={W(["Siddharth"])} name="pop" />
    <Sfx at={S.xi} name="rise" />
    {XI.filter((p) => !p.hold).map((p) => <Sfx key={p.n} at={W(p.cue)} name="click" volume={0.5} />)}
    <Sfx at={S.yadav} name="impact" />
    <Sfx at={S.weak} name="glitch" />
    <Sfx at={W(["top", 1])} name="boom" />
    <Sfx at={W(["Dono"])} name="impact" />
    <Sfx at={S.rate} name="whoosh" />
    <Sfx at={W(["8", 0])} name="click" /><Sfx at={W(["8", 1])} name="click" /><Sfx at={W(["6"])} name="click" />
    <Sfx at={W(["7"])} name="boom" />
    <Sfx at={S.cta} name="pop" />
    <Sfx at={W(["Comment"])} name="ding" />
    <Sfx at={W(["follow"])} name="ding" />
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Bg />
    <Header />
    <MusicBed src="music/sport-verdict.wav" volume={0.15} total={durationInFrames} />
    <Stage>
    <Masthead />
    <Seg from={S.a} to={S.b}><Hook /></Seg>
    <Seg from={S.b} to={S.c}><Season /></Seg>
    <Seg from={S.c} to={S.d}><Pant /></Seg>
    <Seg from={S.d} to={S.xi}><Auction /></Seg>
    <Seg from={S.xi} to={S.yadav}>
      <div style={{ position: "absolute", left: 60, top: 344, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: RED, letterSpacing: 3 }}>LSG PROBABLE PLAYING XII · 2027</div>
      <Board xi={XI} layout="news" />
    </Seg>
    <Seg from={S.yadav} to={S.weak}><Yadav /></Seg>
    <Seg from={S.weak} to={S.rate}><Weak /></Seg>
    <Seg from={S.rate} to={S.cta}><Rating at0={S.rate} rows={[["BOWLING", 8, ["8", 0]], ["MIDDLE ORDER", 8, ["8", 1]], ["TOP ORDER", 6, ["6"]]]} overall={7} pre={["overall"]} hit={["7"]} style="stamp" dy={110} /></Seg>
    <Seg from={S.cta} to={S.end}><Cta /></Seg>
    </Stage>
    {[S.b, S.c, S.d, S.xi, S.yadav, S.weak, S.rate, S.cta].map((a) => <Flash key={a} at={a} color={PAPER} />)}
    <Sounds />
    <Captions />
  </ReelFrame>
);

export { durationInFrames };

export const CoverIpl27XiLsg: React.FC = () => (
  <RatingCover c={{ part: 7, logo: "logos/lsg.svg", bg: ["#0A1432", "#123072", "#1C4FA8"], gold: "#E8C88E", gold2: "#F7E6C4", photoBg: T.photoBg,
    photos: ["players27/lsg/05.png", "players27/lsg/02.png", "players27/lsg/09.png"], title: "LSG KA ROAST", sub: <>DIL PE <span style={{ color: "#FF8A9A" }}>MAT LENA!</span></> }} />
);
