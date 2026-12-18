// Reel "mi-polly" (@odds._.decoded): MI x POLLY nostalgia tribute. Every visual is tied to its spoken line.
// Facts + photo credits: projects/mi-polly/script.md. Photos: mumbaiindians.com, Cricbuzz, Wikimedia Commons.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/mi-polly/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/mi-polly/vo.wav";
export const durationInFrames = t.duration(1.4);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const FONT = "Montserrat";
const WHITE = "#FFFFFF";
const GOLD = "#E8C15A";
const MIBLUE = "#0A4DA8";
const NAVY = "#061A3F";
const RED = "#E31C3D";
const DIM = "rgba(255,255,255,0.25)";
const P = (n: string) => `players/polly/${n}`;

const S = {
  hook: [0, w(25, 7.61)],
  origin: [w(25, 7.61), w(41, 12.12)],
  clt: [w(41, 12.12), w(53, 17.52)],
  auction: [w(53, 17.52), w(67, 24.71)],
  semi: [w(67, 24.71), w(82, 29.92)],
  s13: [w(82, 29.92), w(101, 36.8)],
  catch: [w(101, 36.8), w(111, 40.82)],
  final: [w(111, 40.82), w(125, 46.05)],
  y15: [w(125, 46.05), w(144, 53.53)],
  y19: [w(144, 53.53), w(158, 59.66)],
  y20: [w(158, 59.66), w(171, 65.34)],
  y21: [w(171, 65.34), w(183, 70.61)],
  nums: [w(183, 70.61), w(195, 76.16)],
  loyal: [w(195, 76.16), w(208, 81.77)],
  coach: [w(208, 81.77), w(220, 85.03)],
  gayle: [w(220, 85.03), w(238, 90.6)],
  twist: [w(238, 90.6), w(260, 96.53)],
  hc: [w(260, 96.53), w(266, 99.66)],
  quote: [w(266, 99.66), w(275, 103.37)],
  end: [w(275, 103.37), durationInFrames],
} as const;

const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};
const useCount = (at: number, until: number, to: number) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, until], [0, to], { ...clamp, easing: Easing.out(Easing.quad) });
};
const pop = (f: number, at: number) => (f >= at ? interpolate(f, [at, at + 5, at + 9], [1.2, 0.96, 1], clamp) : 0.9);

/* ---------------------------------------------------------------- building blocks */

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #030B1E 0%, ${NAVY} 38%, #0B3478 75%, ${MIBLUE} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 30% at 50% 0%, rgba(232,193,90,0.18), transparent 70%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(120deg, transparent 42%, rgba(255,255,255,0.05) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
    </AbsoluteFill>
  );
};

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>
    <span style={{ marginRight: 14 }}>ⓕ ◎ 𝕏</span>@odds._.decoded
  </div>
);

const Emoji: React.FC<{ name: string; size: number }> = ({ name, size }) => <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, verticalAlign: "middle" }} />;

/** Polaroid-style photo: white frame, slight tilt, slow zoom, optional sepia (old memories). */
const Photo: React.FC<{ src: string; at: number; top: number; width: number; height: number; tilt?: number; pos?: string; sepia?: boolean; caption?: string; left?: number }> = ({ src, at, top, width, height, tilt = -2, pos = "50% 30%", sepia, caption, left }) => {
  const f = useCurrentFrame();
  const k = useK(at, 10);
  const z = 1 + Math.min(0.03, Math.max(0, f - at) * 0.0004);
  const x = left ?? (1080 - width) / 2 - 30;
  return (
    <div style={{ position: "absolute", left: x, top, width, transform: `rotate(${tilt * k}deg) translateY(${(1 - k) * 60}px) scale(${(0.92 + 0.08 * k) * z})`, opacity: k }}>
      <div data-el="photo" data-kind="content" style={{ background: "#FBF8F0", padding: 14, paddingBottom: caption ? 70 : 14, borderRadius: 8, boxShadow: "0 30px 70px rgba(0,0,0,0.6)", position: "relative" }}>
        <div style={{ width: width - 28, height, overflow: "hidden", borderRadius: 3, background: "#000" }}>
          <Img src={staticFile(P(src))} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: sepia ? "sepia(0.55) contrast(1.05) brightness(0.95)" : "none" }} />
        </div>
        {caption ? (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontFamily: "Caveat, 'Segoe Script', cursive", fontWeight: 700, fontSize: 40, color: "#1D2B4A" }}>{caption}</div>
        ) : null}
      </div>
    </div>
  );
};

/** Gold year stamp. */
const Year: React.FC<{ at: number; y: string; top?: number }> = ({ at, y, top = 248 }) => {
  const f = useCurrentFrame();
  const k = useK(at, 6);
  return (
    <div style={{ position: "absolute", left: 70, top, transform: `scale(${pop(f, at)}) rotate(-2deg)`, opacity: k, transformOrigin: "left center" }}>
      <div data-el="year" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 54, color: NAVY, background: `linear-gradient(180deg, #FFE08A, ${GOLD})`, padding: "6px 26px", borderRadius: 14, boxShadow: "0 10px 30px rgba(0,0,0,0.45)" }}>{y}</div>
    </div>
  );
};

const T: React.FC<{ at: number; size: number; top: number; color?: string; children: React.ReactNode; left?: number; right?: number; align?: "left" | "center" }> = ({ at, size, top, color = WHITE, children, left = 70, right = 130, align = "center" }) => {
  const f = useCurrentFrame();
  const k = useK(at, 6);
  return (
    <div style={{ position: "absolute", top, left, right, textAlign: align, opacity: k }}>
      <div data-el="title" data-kind="content" style={{ display: "inline-block", transform: `scale(${f >= at ? pop(f, at) : 0.9})`, fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.05, color, letterSpacing: -0.5, textShadow: "0 6px 0 #020817, 0 10px 30px rgba(0,0,0,0.6)" }}>{children}</div>
    </div>
  );
};

const Pill: React.FC<{ at: number; top: number; children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ at, top, children, bg = WHITE, color = NAVY, size = 36 }) => {
  const f = useCurrentFrame();
  const k = useK(at, 6);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${f >= at ? pop(f, at) : 0.9})` }}>
      <div data-el="pill" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, padding: "12px 32px", borderRadius: 999, background: bg, color, letterSpacing: 1, display: "inline-flex", alignItems: "center", gap: 12, boxShadow: "0 12px 30px rgba(0,0,0,0.45)" }}>{children}</div>
    </div>
  );
};

/** Big score line like 66* (27). */
const Score: React.FC<{ at: number; top: number; runs: number; balls: number; notOut?: boolean; color?: string }> = ({ at, top, runs, balls, notOut, color = GOLD }) => {
  const r = useCount(at, at + 18, runs);
  const k = useK(at, 6);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 120, textAlign: "center", opacity: k }}>
      <span data-el="score" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, color, textShadow: "0 8px 0 #020817, 0 14px 40px rgba(0,0,0,0.6)" }}>
        {Math.round(r)}{notOut ? "*" : ""}
        <span style={{ fontSize: 64, color: WHITE, marginLeft: 16 }}>({balls})</span>
      </span>
    </div>
  );
};

const Trophies: React.FC<{ at: number; n: number; top: number; lit: number; size?: number }> = ({ at, n, top, lit, size = 84 }) => {
  const f = useCurrentFrame();
  const k = useK(at, 6);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 14, opacity: k }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{ filter: i < lit ? "none" : "grayscale(1) brightness(0.35)", transform: `scale(${i === lit - 1 ? pop(f, at) : 1})` }}>
          <Emoji name="trophy" size={size} />
        </div>
      ))}
    </div>
  );
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [w(5, 2.0), w(5, 2.0) + 6], [1, 0.35], clamp);
  return (
    <>
      <Photo src="farewell.jpg" at={-12} top={340} width={600} height={520} tilt={-2} pos="50% 20%" left={210} />
      <Photo src="trophy2013.jpg" at={w(5, 2.0)} top={910} width={400} height={220} tilt={-5} pos="50% 40%" left={84} />
      <Photo src="catch.jpg" at={w(9, 3.12)} top={930} width={400} height={220} tilt={4} pos="50% 50%" left={510} />
      <div style={{ position: "absolute", top: 236, left: 60, right: 120, textAlign: "center", opacity: out, zIndex: 5 }}>
        <T at={0} size={84} top={0} left={0} right={0}>16 SAAL · <span style={{ color: GOLD }}>1 JERSEY</span></T>
      </div>
      <Pill at={w(13, 4.07)} top={1205} bg={RED} color={WHITE} size={44}>ALVIDA, POLLY <Emoji name="heart" size={46} /></Pill>
      <Pill at={w(20, 6.49)} top={1310} bg={GOLD} color={NAVY} size={36}><Emoji name="eyes" size={44} /> END MEIN TWIST</Pill>
    </>
  );
};

const Origin: React.FC = () => (
  <>
    <Photo src="young.jpg" at={S.origin[0]} top={330} width={600} height={720} tilt={3} pos="50% 25%" sepia caption="Young Polly" />
    <T at={w(29, 9.01)} size={60} top={1175}>MAA NE <span style={{ color: GOLD }}>AKELE</span> PAALA</T>
    <Pill at={w(34, 10.44)} top={1280} size={34}><Emoji name="money" size={40} /> PAISE GIN KE AATE THE</Pill>
  </>
);

const Clt: React.FC = () => (
  <>
    <Year at={S.clt[0]} y="2009" />
    <Photo src="clt2009.jpg" at={S.clt[0]} top={370} width={830} height={540} tilt={-2} pos="45% 50%" caption="Champions League T20" />
    <Score at={w(45, 14.53)} top={1010} runs={54} balls={18} />
    <Pill at={w(49, 16.32)} top={1230} size={36}><Emoji name="eyes" size={42} /> DUNIYA KI NAZAR PADI</Pill>
  </>
);

const Auction: React.FC = () => {
  const f = useCurrentFrame();
  const teams = ["csk", "kkr", "rcb", "mi"];
  const kill = w(62, 21.73);
  const win = w(65, 23.29);
  return (
    <>
      <Year at={S.auction[0]} y="2010 AUCTION" />
      <T at={w(57, 19.45)} size={50} top={370}>4 TEAMS · SABKI <span style={{ color: GOLD }}>MAX BOLI</span></T>
      <div style={{ position: "absolute", top: 470, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 14 }}>
        {teams.map((tm, i) => {
          const k = interpolate(f, [S.auction[0] + 4 + i * 5, S.auction[0] + 10 + i * 5], [0, 1], clamp);
          const dead = tm !== "mi" && f >= kill;
          const isWin = tm === "mi" && f >= win;
          return (
            <div key={tm} data-el="logo" data-kind="content" style={{ width: 200, textAlign: "center", opacity: k * (dead ? 0.25 : 1), transform: `scale(${isWin ? pop(f, win) * 1.15 : 1})`, filter: dead ? "grayscale(1)" : "none" }}>
              <div style={{ width: 170, height: 170, margin: "0 auto", borderRadius: "50%", background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: isWin ? `0 0 0 8px ${GOLD}, 0 0 60px ${GOLD}` : "0 12px 30px rgba(0,0,0,0.5)" }}>
                <Img src={staticFile(`logos/${tm}.svg`)} style={{ width: "74%", height: "74%", objectFit: "contain" }} />
              </div>
              <div style={{ marginTop: 14, fontFamily: FONT, fontWeight: 900, fontSize: 26, color: isWin ? GOLD : WHITE }}>MAX BID</div>
            </div>
          );
        })}
      </div>
      <Pill at={kill} top={760} bg={WHITE} size={36}><Emoji name="locked" size={42} /> SILENT TIE-BREAKER</Pill>
      <Photo src="join2010.jpg" at={win} top={880} width={780} height={430} tilt={2} pos="50% 35%" caption="Polly joins MI" />
    </>
  );
};

const Semi: React.FC = () => (
  <>
    <Year at={S.semi[0]} y="2010 SEMI-FINAL" />
    <Photo src="helmet.jpg" at={S.semi[0]} top={360} width={430} height={540} tilt={-3} pos="50% 25%" left={84} />
    <Photo src="join2010.jpg" at={S.semi[0] + 8} top={420} width={370} height={420} tilt={3} pos="40% 40%" left={550} />
    <Score at={w(72, 26.31)} top={975} runs={33} balls={13} notOut />
    <T at={w(78, 28.13)} size={64} top={1170}>+ <span style={{ color: GOLD }}>3 WICKETS</span></T>
    <Pill at={w(80, 28.93)} top={1265} bg={RED} color={WHITE} size={40}>KOHLI BHI OUT</Pill>
  </>
);

const S13: React.FC = () => (
  <>
    <Year at={S.s13[0]} y="2013" />
    <Photo src="wankhede.jpg" at={S.s13[0]} top={370} width={830} height={500} tilt={-2} pos="50% 30%" caption="Wankhede" />
    <Pill at={w(87, 32.17)} top={995} bg="rgba(255,255,255,0.15)" color={WHITE} size={36}><Emoji name="stadium" size={40} /> WANKHEDE CHUP · 4 OVER · 62 CHAHIYE</Pill>
    <Score at={w(96, 34.85)} top={1110} runs={66} balls={27} notOut />
  </>
);

const Catch: React.FC = () => (
  <>
    <Year at={S.catch[0]} y="vs CSK · 2013" />
    <Photo src="catch.jpg" at={S.catch[0]} top={370} width={840} height={500} tilt={2} pos="50% 50%" caption="The boundary catch" />
    <T at={w(108, 39.73)} size={78} top={995}>DHONI <span style={{ color: RED }}>OUT!</span></T>
    <Pill at={w(110, 40.22)} top={1120} size={36}><Emoji name="gloves" size={42} /> BOUNDARY PE CATCH</Pill>
  </>
);

const Final: React.FC = () => {
  const f = useCurrentFrame();
  const flip = w(117, 43.27);
  return (
    <>
      <Year at={S.final[0]} y="2013 FINAL" />
      <div style={{ opacity: f < flip ? 1 : 0 }}>
        <T at={S.final[0] + 2} size={160} top={490} left={160} right={220} color={RED}>52/4</T>
        <T at={w(113, 41.62)} size={44} top={720}>MI MUSHKIL MEIN...</T>
      </div>
      <div style={{ opacity: f >= flip ? 1 : 0 }}>
        <Score at={flip} top={340} runs={60} balls={32} notOut />
        <Photo src="trophy2013.jpg" at={w(123, 45.19)} top={570} width={820} height={460} tilt={-2} pos="50% 40%" caption="Title #1" />
        <Trophies at={w(123, 45.19)} n={5} lit={1} top={1150} />
      </div>
    </>
  );
};

const Y15: React.FC = () => {
  const f = useCurrentFrame();
  const flip = w(139, 51.48);
  return (
    <>
      <Year at={S.y15[0]} y="2015" />
      <div style={{ opacity: f < flip ? 1 : 0 }}>
        <T at={S.y15[0] + 2} size={60} top={420}>AAKHRI OVER</T>
        <T at={w(128, 47.98)} size={170} top={520} color={GOLD}>12</T>
        <T at={w(128, 47.98)} size={48} top={720}>RUN BACHAANE THE</T>
        <Pill at={w(136, 50.16)} top={880} bg={RED} color={WHITE} size={42}>BALL 1 · YUSUF PATHAN OUT!</Pill>
      </div>
      <div style={{ opacity: f >= flip ? 1 : 0 }}>
        <Photo src="trophy2015.jpg" at={flip} top={390} width={820} height={470} tilt={2} pos="50% 50%" caption="Title #2" />
        <Trophies at={w(142, 52.48)} n={5} lit={2} top={1000} />
      </div>
    </>
  );
};

const Y19: React.FC = () => {
  const sixes = useCount(w(156, 58.84), w(156, 58.84) + 14, 10);
  return (
    <>
      <Year at={S.y19[0]} y="2019" />
      <Pill at={w(145, 54.48)} top={370} bg={GOLD} color={NAVY} size={36}><Emoji name="crown" size={42} /> CAPTAINCY KA PEHLA MATCH</Pill>
      <Photo src="celebrate.jpg" at={S.y19[0]} top={480} width={400} height={440} tilt={-3} pos="50% 20%" left={84} />
      <Photo src="hardik.jpg" at={S.y19[0] + 8} top={500} width={400} height={420} tilt={3} pos="65% 20%" left={515} />
      <Score at={w(152, 57.46)} top={985} runs={83} balls={31} />
      <T at={w(149, 55.86)} size={50} top={1180}>CHASE <span style={{ color: GOLD }}>198</span> · <Emoji name="fire" size={50} /> {Math.round(sixes)} CHHAKKE</T>
    </>
  );
};

const Y20: React.FC = () => {
  const f = useCurrentFrame();
  const flip = w(168, 63.81);
  return (
    <>
      <Year at={S.y20[0]} y="2020" />
      <div style={{ opacity: f < flip ? 1 : 0 }}>
        <Photo src="m150.jpg" at={S.y20[0]} top={380} width={820} height={470} tilt={-2} pos="50% 30%" caption="150 matches for MI" />
        <Pill at={w(166, 62.73)} top={960} bg={GOLD} color={NAVY} size={38}>MI KE LIYE 150 · PEHLA KHILADI</Pill>
      </div>
      <div style={{ opacity: f >= flip ? 1 : 0 }}>
        <Photo src="trophy2020.jpg" at={flip} top={380} width={820} height={470} tilt={2} pos="50% 50%" caption="Title #5" />
        <Trophies at={w(169, 64.11)} n={5} lit={5} top={960} />
      </div>
    </>
  );
};

const Y21: React.FC = () => (
  <>
    <Year at={S.y21[0]} y="2021" />
    <Photo src="y2021.jpg" at={S.y21[0]} top={370} width={540} height={600} tilt={-3} pos="50% 15%" left={96} />
    <div style={{ position: "absolute", top: 420, left: 664, width: 290, textAlign: "center" }}>
      <Img src={staticFile("logos/csk.svg")} style={{ width: 150, height: 150, background: WHITE, borderRadius: "50%", padding: 14 }} />
      <T at={w(175, 67.22)} size={100} top={190} left={0} right={0}>218</T>
      <T at={w(175, 67.22)} size={30} top={310} left={0} right={0}>CSK NE BANAYE</T>
    </div>
    <Score at={w(178, 68.7)} top={1010} runs={87} balls={34} notOut />
  </>
);

const Nums: React.FC = () => {
  const m = useCount(w(185, 71.26), w(185, 71.26) + 16, 189);
  const s = useCount(w(187, 72.49), w(187, 72.49) + 16, 223);
  const wk = useCount(w(189, 73.66), w(189, 73.66) + 14, 69);
  const Box: React.FC<{ at: number; v: number; l: string }> = ({ at, v, l }) => {
    const k = useK(at, 6);
    return (
      <div style={{ width: 290, padding: "24px 0", borderRadius: 26, background: "rgba(255,255,255,0.08)", border: `3px solid ${k > 0.5 ? GOLD : DIM}`, textAlign: "center", opacity: 0.3 + 0.7 * k }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 92, color: WHITE }}>{Math.round(v)}</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: GOLD, letterSpacing: 2 }}>{l}</div>
      </div>
    );
  };
  return (
    <>
      <T at={S.nums[0]} size={64} top={330}>MI x POLLY</T>
      <div style={{ position: "absolute", top: 450, left: 30, right: 90, display: "flex", justifyContent: "center", gap: 20 }}>
        <Box at={w(185, 71.26)} v={m} l="MATCH" />
        <Box at={w(187, 72.49)} v={s} l="CHHAKKE" />
        <Box at={w(189, 73.66)} v={wk} l="WICKET" />
      </div>
      <Photo src="trophies.jpg" at={w(191, 74.68)} top={680} width={780} height={400} tilt={-1} pos="50% 50%" />
      <T at={w(192, 74.85)} size={58} top={1150} color={GOLD}><Emoji name="trophy" size={56} /> 5 IPL TROPHY</T>
    </>
  );
};

const Loyal: React.FC = () => (
  <>
    <Year at={S.loyal[0]} y="2022" />
    <Photo src="wave.jpg" at={S.loyal[0]} top={370} width={720} height={620} tilt={2} pos="40% 25%" />
    <Pill at={w(197, 77.54)} top={1095} bg="rgba(255,255,255,0.15)" color={WHITE} size={38}>IPL CHHOD DIYA</Pill>
    <T at={w(205, 80.85)} size={46} top={1195}>MI KE KHILAF? <span style={{ color: RED }}>MANZOOR NAHI</span></T>
  </>
);

const Coach: React.FC = () => (
  <>
    <Photo src="coach.jpg" at={S.coach[0]} top={350} width={400} height={560} tilt={-3} pos="50% 15%" left={84} caption="Batting coach" />
    <Photo src="hardik.jpg" at={S.coach[0] + 6} top={400} width={400} height={500} tilt={3} pos="40% 20%" left={515} />
    <div style={{ position: "absolute", top: 1080, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
      {["MI EMIRATES", "MI NEW YORK", "MI CAPE TOWN"].map((x, i) => {
        const k = interpolate(useCurrentFrame(), [S.coach[0] + 10 + i * 6, S.coach[0] + 16 + i * 6], [0, 1], clamp);
        return <div key={x} style={{ opacity: k, fontFamily: FONT, fontWeight: 900, fontSize: 30, color: NAVY, background: WHITE, borderRadius: 999, padding: "10px 22px" }}>{x}</div>;
      })}
    </div>
  </>
);

const Gayle: React.FC = () => (
  <>
    <Year at={S.gayle[0]} y="2026" />
    <Photo src="miny.jpg" at={S.gayle[0]} top={370} width={820} height={540} tilt={2} pos="65% 30%" caption="MI New York" />
    <Pill at={w(227, 86.59)} top={1030} bg={GOLD} color={NAVY} size={40}><Emoji name="fire" size={44} /> CENTURY</Pill>
    <T at={w(229, 87.47)} size={52} top={1135}>GAYLE KO PEECHE CHHODA</T>
    <T at={w(233, 88.99)} size={60} top={1215} color={GOLD}>T20 KA #1 RUN-SCORER</T>
  </>
);

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const no = w(253, 94.29);
  const strike = interpolate(f, [no, no + 8], [0, 100], clamp);
  return (
    <>
      <Pill at={S.twist[0]} top={330} bg={GOLD} color={NAVY} size={40}><Emoji name="eyes" size={46} /> THE TWIST</Pill>
      <div style={{ position: "absolute", top: 450, left: 100, right: 160, padding: "40px 30px", borderRadius: 30, background: "linear-gradient(180deg, #FFD21F, #F2A900)", textAlign: "center", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", opacity: useK(w(242, 91.71), 6) }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: "#1A1A1A", position: "relative", display: "inline-block" }}>
          JOBURG SUPER KINGS
          <div style={{ position: "absolute", left: 0, top: "50%", height: 10, width: `${strike}%`, background: RED, transform: "rotate(-4deg)" }} />
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: "#1A1A1A", marginTop: 12 }}>NE KHAREED LIYA THA...</div>
      </div>
      <T at={no} size={120} top={820} color={RED}>NAHI!</T>
      <Pill at={w(256, 95.25)} top={1020} bg={MIBLUE} color={WHITE} size={42}><Emoji name="telephone-receiver" size={44} /> MUMBAI NE BULAAYA</Pill>
    </>
  );
};

const HeadCoach: React.FC = () => {
  const f = useCurrentFrame();
  const at = w(262, 98.05);
  return (
    <>
      <Photo src="smile.jpg" at={S.hc[0]} top={330} width={680} height={740} tilt={-2} pos="50% 20%" />
      <div style={{ position: "absolute", top: 1135, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, at)}) rotate(-5deg)`, opacity: useK(at, 5) }}>
        <div data-el="stamp" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 56, color: GOLD, border: `8px solid ${GOLD}`, borderRadius: 16, padding: "10px 30px", background: "rgba(6,26,63,0.85)", textAlign: "center" }}>
          MI HEAD COACH
          <div style={{ fontSize: 34, color: WHITE }}>IPL 2027</div>
        </div>
      </div>
    </>
  );
};

const Quote: React.FC = () => (
  <>
    <Photo src="interview.jpg" at={S.quote[0]} top={330} width={640} height={420} tilt={-2} pos="50% 25%" />
    <div style={{ position: "absolute", top: 830, left: 90, right: 150, padding: "40px 40px", borderRadius: 30, background: "rgba(255,255,255,0.08)", border: `3px solid ${GOLD}`, textAlign: "center", opacity: useK(w(268, 100.4), 8) }}>
      <div data-el="quote" data-kind="content" style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 64, color: WHITE, lineHeight: 1.15 }}>
        “The blue and gold will always be <span style={{ color: GOLD }}>home</span>.”
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: GOLD, marginTop: 20, letterSpacing: 2 }}>— KIERON POLLARD</div>
    </div>
  </>
);

const End: React.FC = () => (
  <>
    <Photo src="trophy2013.jpg" at={S.end[0]} top={340} width={410} height={240} tilt={-4} pos="50% 40%" left={84} />
    <Photo src="trophy2015.jpg" at={S.end[0] + 5} top={355} width={410} height={240} tilt={4} pos="50% 50%" left={510} />
    <Photo src="trophy2020.jpg" at={S.end[0] + 10} top={650} width={520} height={290} tilt={-1} pos="50% 50%" left={260} />
    <T at={w(275, 103.37)} size={72} top={1010}>THANK YOU, <span style={{ color: GOLD }}>POLLY</span> <Emoji name="heart" size={68} /></T>
    <Pill at={w(278, 104.15)} top={1195} bg={GOLD} color={NAVY} size={40}>FOLLOW @odds._.decoded</Pill>
    <Pill at={w(281, 104.86)} top={1295} size={36}><Emoji name="speech-balloon" size={44} /> TUMHARA BEST POLLY MOMENT?</Pill>
  </>
);

const KEY = /^(\d[\d.,/*+-]*|POLLY|MUMBAI|TROPHY|DHONI|KOHLI|CHHAKKE|TWIST|COACH|WANKHEDE|GAYLE|POLLARD)$/i;
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  let cur = -1;
  for (let i = 0; i < words.length; i++) { if (words[i].start <= s) cur = i; else break; }
  if (cur < 0 || s > words[words.length - 1].end + 0.4) return null;
  const s0 = Math.floor(cur / 3) * 3;
  const chunk = words.slice(s0, s0 + 3);
  const len = chunk.reduce((n, x) => n + x.word.length, 0);
  const fs = len > 22 ? 40 : len > 17 ? 44 : 50;
  return (
    <div style={{ position: "absolute", top: 1420, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 10, whiteSpace: "nowrap", zIndex: 50 }}>
      {chunk.map((x, i) => {
        const on = s0 + i === cur;
        const said = s0 + i <= cur;
        const key = KEY.test(x.word.replace(/[^\w.\/*-]/g, "").replace(/\.+$/, ""));
        const st = Math.round(words[s0 + i].start * 30);
        const sc = on ? interpolate(f, [st, st + 3, st + 6], [0.85, 1.12, 1.04], clamp) : 1;
        return (
          <span key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: fs, textTransform: "uppercase", padding: "2px 14px", borderRadius: 12,
            color: on ? NAVY : key ? GOLD : WHITE, background: on ? "linear-gradient(180deg, #FFFFFF, #FFE7A8)" : "transparent", opacity: said ? 1 : 0.45,
            transform: `scale(${sc}) rotate(${on ? -2 : 0}deg)`, textShadow: on ? "none" : "0 4px 0 #020817, 0 8px 18px rgba(0,0,0,0.6)", boxShadow: on ? "0 8px 20px rgba(0,0,0,0.45)" : "none" }}>
            {x.word.replace(/[,!?:"]+/g, "").replace(/\.+$/, "")}
          </span>
        );
      })}
    </div>
  );
};

const SCENES: [keyof typeof S, React.FC, string][] = [
  ["hook", Hook, "impact"], ["origin", Origin, "whoosh"], ["clt", Clt, "whoosh"], ["auction", Auction, "rise"], ["semi", Semi, "whoosh"],
  ["s13", S13, "whoosh"], ["catch", Catch, "impact"], ["final", Final, "whoosh"], ["y15", Y15, "whoosh"], ["y19", Y19, "whoosh"],
  ["y20", Y20, "whoosh"], ["y21", Y21, "whoosh"], ["nums", Nums, "rise"], ["loyal", Loyal, "whoosh"], ["coach", Coach, "whoosh"],
  ["gayle", Gayle, "whoosh"], ["twist", Twist, "glitch"], ["hc", HeadCoach, "boom"], ["quote", Quote, "rise"], ["end", End, "whoosh"],
];

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <div style={{ position: "absolute", right: 48, top: 40, zIndex: 40 }}>
      <LogoMark at={-30} size={110} />
    </div>
    <Footer />
    <MusicBed src="music/anthem-polly.wav" volume={0.17} total={durationInFrames} />
    {SCENES.map(([k, C, sfx]) => (
      <SceneBlock key={k} name={k} from={S[k][0]} to={S[k][1]}>
        <C />
        <Sfx at={S[k][0]} name={sfx as "whoosh"} />
      </SceneBlock>
    ))}
    <Sfx at={w(66, 23.91)} name="ding" />
    <Sfx at={w(108, 39.73)} name="boom" />
    <Sfx at={w(123, 45.19)} name="ding" />
    <Sfx at={w(136, 50.16)} name="impact" />
    <Sfx at={w(169, 64.11)} name="ding" />
    <Sfx at={w(253, 94.29)} name="impact" />
    <Caption />
  </ReelFrame>
);
