// Reel "od-no1-tie" (@odds._.decoded): ICC T20I batting ranking, 30 Dec 2026. Abhishek 883 = Farhan 883, Kishan 882.
// New format: "live broadcast ranking board" (stadium night, jersey-coloured player cards, rating ladder, leaderboard).
// Facts: SportsTiger + Express Tribune, 30 Dec 2026 (projects/od-no1-tie/sources.md). Photos: Cricbuzz headshots (India / Pakistan kit).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { CountUp, MusicBed, Roll, Sfx, type SfxName } from "../../motion";
import words from "../../../public/reels/od-no1-tie/captions.words.json";

const FONT = loadFont("normal", { weights: ["600", "800", "900"] }).fontFamily;
const DISP = loadAnton().fontFamily;
export const AUDIO = "reels/od-no1-tie/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const VO_END = 46.08;
export const durationInFrames = Math.round((VO_END + 1.6) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 9) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });

// Spoken moments (seconds, after the 1.06 tempo), from voice.words.json.
const T = {
  n1: 0, vs: 1.2, n2: 2.3, pak: 3.6, eq: 5.6, asli: 6.6, teesre: 7.9,
  abhi: 9.3, r893: 10.7, sl: 12.4, i48: 13.4, i2: 14.8, i6: 16.0,
  drop: 16.5, farhan: 18.3, barabar: 18.85, m16: 20.0, r697: 20.8, sr: 22.8,
  naam: 24.2, r862: 26.3, r882: 28.0, kishan: 29.3, onept: 30.7,
  top3: 31.9, andar: 34.6, indian: 36.1, agli: 37.0, aage: 39.0,
  kursi: 39.9, comment: 43.0, cA: 43.7, cF: 44.4, cK: 45.2,
};
const SC = [0, 6.45, 9.2, 16.45, 24.15, 31.85, 39.85, END / 30];

const BLUE = "#1C5BD6", BLUE2 = "#0B2F86", SAFFRON = "#FF9933", GREEN = "#0F8A3C", GREEN2 = "#064D22";
const GOLD = "#FFC93C", WHITE = "#FFFFFF", RED = "#FF4B4B", INK = "#060B1E";
type Who = "abhishek" | "farhan" | "kishan";
const P: Record<Who, { name: string; first: string; team: "IND" | "PAK"; c1: string; c2: string; flag: string }> = {
  abhishek: { name: "ABHISHEK SHARMA", first: "ABHISHEK", team: "IND", c1: BLUE, c2: BLUE2, flag: "emoji/flag-in.png" },
  farhan: { name: "SAHIBZADA FARHAN", first: "FARHAN", team: "PAK", c1: GREEN, c2: GREEN2, flag: "emoji/flag-pk.png" },
  kishan: { name: "ISHAN KISHAN", first: "KISHAN", team: "IND", c1: BLUE, c2: BLUE2, flag: "emoji/flag-in.png" },
};
const pic = (w: Who) => staticFile(`reels/od-no1-tie/players/${w}.png`);

// ---------- stage ----------
const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  // colour wash: blue vs green face-off, darker for the whisper beats
  const dark = t >= SC[1] && t < SC[2] ? 0.55 : t >= T.naam && t < T.kishan ? 0.4 : 0;
  const darkA = dark ? Math.min(1, ease(f, F(t >= SC[4] ? T.naam : SC[1]), 10)) * dark : 0;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(70% 55% at 18% 40%, ${BLUE}55 0%, transparent 70%), radial-gradient(70% 55% at 82% 40%, ${GREEN}55 0%, transparent 70%)` }} />
      {/* floodlight beams */}
      {[-1, 1].map((s) => (
        <div key={s} style={{ position: "absolute", top: -200, left: s < 0 ? -260 : 640, width: 700, height: 2000, transformOrigin: "50% 0%", transform: `rotate(${s * (22 + Math.sin(t * 0.7 + s) * 4)}deg)`, background: "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 70%)", filter: "blur(18px)" }} />
      ))}
      {/* LED dot grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1.6px, transparent 1.8px)", backgroundSize: "22px 22px", opacity: 0.6 }} />
      {/* crowd lights */}
      {Array.from({ length: 46 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 233) % 1080, top: 1560 + ((i * 97) % 220), width: 5, height: 5, borderRadius: 3, background: i % 3 ? "#fff" : GOLD, opacity: 0.15 + 0.6 * Math.abs(Math.sin((f + i * 17) / 18)) }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "#000", opacity: darkA }} />
    </AbsoluteFill>
  );
};

const Header: React.FC = () => (
  <div style={{ position: "absolute", top: 236, left: 0, width: 1080, display: "flex", justifyContent: "center", zIndex: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.08)", border: "2px solid rgba(255,255,255,0.18)", borderRadius: 40, padding: "10px 26px" }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, background: RED, boxShadow: `0 0 12px ${RED}` }} />
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, letterSpacing: 3, color: WHITE }}>ICC T20I BATTING RANKING</div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: GOLD }}>· 30 DEC</div>
    </div>
  </div>
);

// ---------- building blocks ----------
const Scene: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => {
  const f = useCurrentFrame();
  const a = SC[i], b = SC[i + 1];
  if (f < F(a) || f >= F(b)) return null;
  const inA = i === 0 ? 1 : ease(f, F(a), 5);
  const outA = i === SC.length - 2 ? 1 : 1 - ease(f, F(b) - 4, 4);
  return <AbsoluteFill style={{ opacity: Math.min(inA, outA), transform: `scale(${0.96 + 0.04 * inA})` }}>{children}</AbsoluteFill>;
};

/** Player card in national-team colours. */
const Card: React.FC<{ who: Who; x: number; y: number; w: number; at: number; from?: "l" | "r" | "b"; dim?: number; ring?: boolean }> = ({ who, x, y, w, at, from = "b", dim = 0, ring }) => {
  const f = useCurrentFrame();
  const p = P[who];
  const k = at <= 0 ? 1 : pop(f, F(at), 12);
  const dx = from === "l" ? -500 * (1 - k) : from === "r" ? 500 * (1 - k) : 0;
  const dy = from === "b" ? 300 * (1 - k) : 0;
  const h = w * 1.18;
  return (
    <div style={{ position: "absolute", left: x - w / 2 + dx, top: y + dy, width: w, height: h, opacity: Math.min(1, k * 1.4), filter: dim ? `grayscale(${dim}) brightness(${1 - dim * 0.5})` : undefined }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 34, background: `linear-gradient(160deg, ${p.c1} 0%, ${p.c2} 100%)`, border: `5px solid ${ring ? GOLD : "rgba(255,255,255,0.35)"}`, boxShadow: `0 20px 60px ${p.c1}88${ring ? `, 0 0 40px ${GOLD}aa` : ""}`, overflow: "hidden" }}>
        {/* kit stripe */}
        <div style={{ position: "absolute", left: -40, right: -40, top: h * 0.16, height: 26, transform: "rotate(-8deg)", background: p.team === "IND" ? `linear-gradient(90deg, ${SAFFRON}, #fff, #138808)` : "linear-gradient(90deg, #fff 0 25%, #01411C 25%)", opacity: 0.55 }} />
        <Img src={pic(who)} style={{ position: "absolute", left: "50%", bottom: w * 0.2, width: w * 1.05, transform: "translateX(-50%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: w * 0.24, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <Img src={staticFile(p.flag)} style={{ width: w * 0.11, height: w * 0.11 }} />
          <div style={{ fontFamily: DISP, fontSize: w * 0.105, color: WHITE, letterSpacing: 1 }}>{p.name}</div>
        </div>
      </div>
    </div>
  );
};

const Big: React.FC<{ x: number; y: number; at: number; text: string; size?: number; color?: string }> = ({ x, y, at, text, size = 150, color = WHITE }) => {
  const f = useCurrentFrame();
  const k = at <= 0 ? 1 : ease(f, F(at) - 1, 4);
  return (
    <div style={{ position: "absolute", left: x - 300, top: y, width: 600, textAlign: "center", fontFamily: DISP, fontSize: size, lineHeight: 1, color, opacity: k, textShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>
      <Roll text={text} at={F(at)} dur={16} />
    </div>
  );
};

const Chip: React.FC<{ x: number; y: number; at: number; label: string; value: string; color?: string; w?: number }> = ({ x, y, at, label, value, color = WHITE, w = 250 }) => {
  const f = useCurrentFrame();
  const k = pop(f, F(at), 10);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, padding: "16px 0 14px", borderRadius: 26, background: "rgba(255,255,255,0.1)", border: `3px solid ${color}`, textAlign: "center", opacity: k, transform: `scale(${0.5 + 0.5 * k})` }}>
      <div style={{ fontFamily: DISP, fontSize: 84, lineHeight: 1, color }}><Roll text={value} at={F(at)} dur={12} /></div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: "rgba(255,255,255,0.8)", marginTop: 6 }}>{label}</div>
    </div>
  );
};

const Stamp: React.FC<{ y: number; at: number; text: string; color?: string; size?: number; bg?: string }> = ({ y, at, text, color = INK, size = 76, bg = GOLD }) => {
  const f = useCurrentFrame();
  const k = pop(f, F(at), 10);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center", opacity: k, transform: `scale(${1.6 - 0.6 * k}) rotate(-3deg)` }}>
      <div style={{ background: bg, color, fontFamily: DISP, fontSize: size, padding: "8px 34px", borderRadius: 18, letterSpacing: 2, boxShadow: "0 12px 40px rgba(0,0,0,0.45)" }}>{text}</div>
    </div>
  );
};

// ---------- scenes ----------
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const vs = pop(f, F(T.vs), 10);
  const eq = ease(f, F(T.eq), 6);
  return (
    <Scene i={0}>
      <Card who="abhishek" x={300} y={360} w={400} at={0} from="l" />
      <Card who="farhan" x={780} y={360} w={400} at={0} from="r" />
      <Big x={300} y={880} at={T.n1} text="883" />
      <Big x={780} y={880} at={T.n2} text="883" />
      <div style={{ position: "absolute", left: 440, top: 600, width: 200, textAlign: "center", fontFamily: DISP, fontSize: 120, color: GOLD, opacity: vs * (1 - eq), transform: `scale(${0.4 + 0.6 * vs})`, textShadow: `0 0 30px ${GOLD}` }}>VS</div>
      <div style={{ position: "absolute", left: 440, top: 890, width: 200, textAlign: "center", fontFamily: DISP, fontSize: 160, lineHeight: 1, color: GOLD, opacity: eq, transform: `scale(${1.5 - 0.5 * eq})` }}>=</div>
      <Stamp y={1080} at={T.pak} text="INDIA vs PAKISTAN" bg={WHITE} />
      <Stamp y={1200} at={T.eq} text="JOINT No.1" />
    </Scene>
  );
};

const S2: React.FC = () => {
  const f = useCurrentFrame();
  const q = 0.85 + 0.15 * Math.sin(f / 5);
  return (
    <Scene i={1}>
      <Card who="abhishek" x={250} y={420} w={260} at={0} dim={0.6} />
      <Card who="farhan" x={830} y={420} w={260} at={0} dim={0.6} />
      <div style={{ position: "absolute", left: 540 - 170, top: 640, width: 340, height: 400, borderRadius: 34, border: `5px dashed ${GOLD}`, background: "rgba(255,201,60,0.06)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, F(SC[1]), 12)})` }}>
        <div style={{ fontFamily: DISP, fontSize: 230, lineHeight: 1, color: GOLD, opacity: q, textShadow: `0 0 40px ${GOLD}` }}>?</div>
      </div>
      <Stamp y={1100} at={T.teesre} text="No.3 = ASLI DHAMAKA" />
    </Scene>
  );
};

const S3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene i={2}>
      <Card who="abhishek" x={540} y={340} w={420} at={SC[2]} from="l" />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 860, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: "rgba(255,255,255,0.75)", opacity: ease(f, F(T.r893) - 2, 5) }}>RATING</div>
      <Big x={540} y={895} at={T.r893} text="893" size={130} color={GOLD} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1050, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 2, color: WHITE, opacity: ease(f, F(T.sl), 6) }}>
        <Img src={staticFile("emoji/flag-lk.png")} style={{ width: 38, height: 38, verticalAlign: "middle", marginRight: 10 }} />vs SRI LANKA · 3 T20I
      </div>
      <Chip x={250} y={1110} at={T.i48} label="RAJKOT" value="48" />
      <Chip x={540} y={1110} at={T.i2} label="CUTTACK" value="2" color={RED} />
      <Chip x={830} y={1110} at={T.i6} label="PUNE" value="6" color={RED} />
    </Scene>
  );
};

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const moved = ease(f, F(T.farhan) - 6, 10);
  const minus = pop(f, F(T.drop) + 4, 10);
  return (
    <Scene i={3}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-240 * moved}px)` }}>
        <Card who="abhishek" x={540} y={340} w={360 - 40 * moved} at={0} />
        <div style={{ position: "absolute", left: 240, width: 600, top: 790, textAlign: "center", fontFamily: DISP, fontSize: 130, color: WHITE }}>
          <CountUp from={893} to={883} at={F(T.drop)} dur={26} format={(n) => String(n)} />
        </div>
        <div style={{ position: "absolute", left: 700, width: 220, top: 840, textAlign: "center", fontFamily: DISP, fontSize: 64, color: RED, opacity: minus * (1 - moved), transform: `scale(${minus})` }}>▼ -10</div>
      </div>
      <Card who="farhan" x={780} y={340} w={320} at={T.farhan} from="r" />
      <Big x={780} y={790} at={T.farhan + 0.2} text="883" size={130} />
      <Stamp y={950} at={T.barabar} text="BARABAR" />
      <Chip x={250} y={1110} at={T.m16} label="MATCH 2026" value="16" color="#6EE7A0" />
      <Chip x={540} y={1110} at={T.r697} label="RUN" value="697" color="#6EE7A0" />
      <Chip x={830} y={1110} at={T.sr} label="STRIKE RATE" value="156" color="#6EE7A0" />
    </Scene>
  );
};

/** Rating ladder 860..895: a mystery marker climbs 862 -> 882, then turns into Kishan. */
const LADDER = { x: 250, top: 380, bot: 1260, lo: 858, hi: 892 };
const ly = (r: number) => LADDER.bot - ((r - LADDER.lo) / (LADDER.hi - LADDER.lo)) * (LADDER.bot - LADDER.top);
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const climb = interpolate(f, [F(T.r862), F(T.r882) + 6], [862, 882], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const show = ease(f, F(T.r862) - 4, 6);
  const rev = ease(f, F(T.kishan) - 2, 5);
  const flash = interpolate(f, [F(T.kishan) - 2, F(T.kishan) + 2, F(T.kishan) + 10], [0, 0.7, 0], clamp);
  const br = pop(f, F(T.onept), 10);
  const my = ly(climb);
  return (
    <Scene i={4}>
      {/* scale */}
      <div style={{ position: "absolute", left: LADDER.x - 6, top: LADDER.top, width: 12, height: LADDER.bot - LADDER.top, borderRadius: 6, background: "linear-gradient(180deg, #FFC93C, #2F6BFF)" }} />
      {[860, 865, 870, 875, 880, 885, 890].map((r) => (
        <div key={r} style={{ position: "absolute", left: LADDER.x - 150, top: ly(r) - 18, width: 120, textAlign: "right", fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.55)" }}>{r}</div>
      ))}
      {/* the two leaders at 883 */}
      {(["abhishek", "farhan"] as Who[]).map((w, i) => (
        <div key={w} style={{ position: "absolute", left: LADDER.x + 40 + i * 170, top: ly(883) - 140, width: 150, height: 150, borderRadius: 75, overflow: "hidden", border: `5px solid ${P[w].c1}`, background: P[w].c2 }}>
          <Img src={pic(w)} style={{ width: 180, marginLeft: -15, marginTop: -6 }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: LADDER.x + 30, top: ly(883) - 4, width: 360, height: 6, background: GOLD, borderRadius: 3 }} />
      <div style={{ position: "absolute", left: LADDER.x + 400, top: ly(883) - 130, fontFamily: DISP, fontSize: 90, color: GOLD }}>883</div>
      {/* climber */}
      <div style={{ position: "absolute", left: LADDER.x + 40, top: my - 100, width: 200, height: 200, opacity: show }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 100, overflow: "hidden", border: `6px solid ${rev > 0.5 ? BLUE : GOLD}`, background: rev > 0.5 ? BLUE2 : "#1A1F33", boxShadow: `0 0 40px ${rev > 0.5 ? BLUE : GOLD}88` }}>
          <Img src={pic("kishan")} style={{ width: 240, marginLeft: -20, marginTop: -8, filter: `brightness(${rev}) contrast(${1 + (1 - rev) * 2})` }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISP, fontSize: 130, color: GOLD, opacity: 1 - rev }}>?</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: LADDER.x + 260, top: my - 50, fontFamily: DISP, fontSize: 96, color: WHITE, opacity: show }}>
        <CountUp from={862} to={882} at={F(T.r862) + 2} dur={F(T.r882) - F(T.r862) + 4} format={(n) => String(n)} />
      </div>
      <div style={{ position: "absolute", left: LADDER.x + 40, top: ly(882) + 120, width: 760, fontFamily: DISP, fontSize: 92, color: WHITE, opacity: rev, transform: `scale(${0.6 + 0.4 * pop(f, F(T.kishan), 10)})`, transformOrigin: "left center" }}>
        <Img src={staticFile("emoji/flag-in.png")} style={{ width: 70, height: 70, marginRight: 14, verticalAlign: "middle" }} />ISHAN KISHAN
      </div>
      {/* 1 point bracket */}
      <div style={{ position: "absolute", left: 850, top: ly(883) - 10, width: 30, height: ly(882) - ly(883) + 20, borderRight: `6px solid ${RED}`, borderTop: `6px solid ${RED}`, borderBottom: `6px solid ${RED}`, opacity: br }} />
      <div style={{ position: "absolute", left: 700, top: ly(882) + 260, width: 340, textAlign: "center", opacity: br, transform: `scale(${br})` }}>
        <div style={{ display: "inline-block", background: RED, color: WHITE, fontFamily: DISP, fontSize: 66, padding: "6px 24px", borderRadius: 16 }}>-1 POINT</div>
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </Scene>
  );
};

const ROWS: { who: Who; rank: string; pts: string }[] = [
  { who: "abhishek", rank: "1", pts: "883" },
  { who: "farhan", rank: "1", pts: "883" },
  { who: "kishan", rank: "3", pts: "882" },
];
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const rowH = 190, top0 = 380;
  const up = ease(f, F(T.agli), 16);
  const br = pop(f, F(T.andar) - 4, 10);
  const ind = ease(f, F(T.indian) - 2, 6);
  const aage = pop(f, F(T.aage), 10);
  return (
    <Scene i={5}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 300, textAlign: "center", fontFamily: DISP, fontSize: 64, color: WHITE, opacity: ease(f, F(SC[5]), 6) }}>DUNIYA KE TOP 3</div>
      {ROWS.map((r, i) => {
        const k = pop(f, F(T.top3) + i * 5, 10);
        const p = P[r.who];
        const isK = r.who === "kishan";
        const y = top0 + 100 + i * rowH - (isK ? up * rowH * 2 : 0) + (!isK ? up * rowH : 0);
        const hl = p.team === "IND" ? ind : 0;
        return (
          <div key={r.who} style={{ position: "absolute", left: 80, top: y, width: 860, height: rowH - 24, borderRadius: 30, background: `linear-gradient(90deg, ${p.c1} 0%, ${p.c2} 100%)`, border: `5px solid ${isK && up > 0.5 ? GOLD : hl > 0.5 ? "#fff" : "rgba(255,255,255,0.25)"}`, boxShadow: hl > 0.5 ? `0 0 34px ${p.c1}` : "none", display: "flex", alignItems: "center", opacity: k, transform: `translateX(${(1 - k) * 600}px) scale(${1 + 0.03 * hl})`, overflow: "hidden" }}>
            <div style={{ width: 120, textAlign: "center", fontFamily: DISP, fontSize: 96, color: GOLD }}>{isK && up > 0.5 ? "?" : r.rank}</div>
            <div style={{ width: 150, height: 166, overflow: "hidden", position: "relative" }}>
              <Img src={pic(r.who)} style={{ position: "absolute", width: 190, left: -20, top: 4 }} />
            </div>
            <div style={{ flex: 1, paddingLeft: 20 }}>
              <div style={{ fontFamily: DISP, fontSize: 52, color: WHITE, lineHeight: 1 }}>{p.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                <Img src={staticFile(p.flag)} style={{ width: 40, height: 40 }} />
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: "rgba(255,255,255,0.85)", letterSpacing: 2 }}>{p.team === "IND" ? "INDIA" : "PAKISTAN"}</span>
              </div>
            </div>
            <div style={{ width: 200, textAlign: "center", fontFamily: DISP, fontSize: 92, color: WHITE, whiteSpace: "nowrap", position: "relative" }}>
              <Roll text={r.pts} at={F(T.top3) + i * 5} dur={14} />{isK && up > 0.3 ? <span style={{ position: "absolute", left: -18, top: 10, color: GOLD, fontSize: 50 }}>▲</span> : null}
            </div>
          </div>
        );
      })}
      {/* 1 point bracket */}
      <div style={{ position: "absolute", left: 948, top: top0 + 100, width: 20, height: rowH * 3 - 24, borderRight: `6px solid ${GOLD}`, borderTop: `6px solid ${GOLD}`, borderBottom: `6px solid ${GOLD}`, opacity: br * (1 - up) }} />
      <Stamp y={1080} at={T.andar - 0.1} text="SIRF 1 POINT KA FARAK" />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1200, textAlign: "center", opacity: ind * (1 - up) }}>
        <span style={{ fontFamily: DISP, fontSize: 70, color: WHITE }}>
          <Img src={staticFile("emoji/flag-in.png")} style={{ width: 64, height: 64, verticalAlign: "middle", marginRight: 12 }} />2 INDIAN
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1200, textAlign: "center", opacity: aage }}>
        <span style={{ fontFamily: DISP, fontSize: 70, color: GOLD }}>▲ DONO SE AAGE?</span>
      </div>
    </Scene>
  );
};

const S7: React.FC = () => {
  const f = useCurrentFrame();
  const crown = pop(f, F(T.kursi), 12);
  const opts: { who: Who; at: number }[] = [
    { who: "abhishek", at: T.cA },
    { who: "farhan", at: T.cF },
    { who: "kishan", at: T.cK },
  ];
  return (
    <Scene i={6}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 330, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${crown})` }}>
        <Img src={staticFile("emoji/crown.png")} style={{ width: 170, height: 170, filter: `drop-shadow(0 0 30px ${GOLD})` }} />
        <div style={{ fontFamily: DISP, fontSize: 108, color: GOLD, lineHeight: 1, marginTop: 6 }}><Roll text="883" at={F(T.kursi) + 2} dur={14} /></div>
        <div style={{ fontFamily: DISP, fontSize: 60, color: WHITE, marginTop: 6 }}>AKELA KAUN BAITHEGA?</div>
      </div>
      {opts.map((o, i) => {
        const k = pop(f, F(T.kursi) + 8 + i * 4, 10);
        const lit = ease(f, F(o.at) - 2, 4);
        const p = P[o.who];
        return (
          <div key={o.who} style={{ position: "absolute", left: 95 + i * 300, top: 780, width: 270, height: 340, borderRadius: 30, overflow: "hidden", background: `linear-gradient(160deg, ${p.c1}, ${p.c2})`, border: `6px solid ${lit > 0.5 ? GOLD : "rgba(255,255,255,0.3)"}`, boxShadow: lit > 0.5 ? `0 0 44px ${GOLD}` : "none", opacity: k, transform: `translateY(${(1 - k) * 200}px) scale(${1 + 0.06 * lit})` }}>
            <Img src={pic(o.who)} style={{ position: "absolute", width: 290, left: -10, bottom: 70 }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 74, background: lit > 0.5 ? GOLD : "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISP, fontSize: 46, color: lit > 0.5 ? INK : WHITE }}>{p.first}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1190, display: "flex", justifyContent: "center", opacity: pop(f, F(T.comment), 10) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, background: WHITE, borderRadius: 50, padding: "14px 34px", transform: `scale(${0.6 + 0.4 * pop(f, F(T.comment), 10)})` }}>
          <Img src={staticFile("emoji/speech-balloon.png")} style={{ width: 54, height: 54 }} />
          <span style={{ fontFamily: DISP, fontSize: 52, color: INK }}>COMMENT KARO</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1310, display: "flex", justifyContent: "center", opacity: ease(f, F(VO_END) - 6, 8) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, background: GOLD, borderRadius: 50, padding: "10px 30px" }}>
          <Img src={staticFile("brand/od-mark.png")} style={{ width: 50, height: 50, borderRadius: 25 }} />
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: INK }}>Follow @odds._.decoded</span>
        </div>
      </div>
    </Scene>
  );
};

// ---------- captions ----------
type Chunk = { text: string[]; starts: number[]; s: number; e: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: Chunk | null = null;
  W.forEach((w, i) => {
    if (!cur) cur = { text: [], starts: [], s: w.start, e: w.end };
    cur.text.push(w.word);
    cur.starts.push(w.start);
    cur.e = w.end;
    const brk = /[.,!?:]$|\.\.\.$/.test(w.word) || cur.text.length >= 4 || i === W.length - 1;
    if (brk) { out.push(cur); cur = null; }
  });
  out.forEach((c, i) => { c.e = i < out.length - 1 ? out[i + 1].s : VO_END + 0.3; });
  return out;
})();
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const c = CHUNKS.find((x) => t >= x.s && t < x.e);
  if (!c) return null;
  const k = ease(f, F(c.s), 3);
  return (
    <div style={{ position: "absolute", left: 90, width: 900, top: 1395, display: "flex", justifyContent: "center", zIndex: 50, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
      <div style={{ background: "rgba(6,11,30,0.82)", border: "2px solid rgba(255,255,255,0.15)", borderRadius: 22, padding: "10px 24px", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: WHITE, textAlign: "center" }}>
        {c.text.map((w, i) => (
          <span key={i} style={{ color: t >= c.starts[i] ? (/\d/.test(w) ? GOLD : WHITE) : "rgba(255,255,255,0.45)", marginRight: 12 }}>{w.replace(/\.\.\.$|[.]$/, "")}</span>
        ))}
      </div>
    </div>
  );
};

const Credit: React.FC = () => (
  <div style={{ position: "absolute", top: 1500, left: 0, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 17, color: "rgba(255,255,255,0.6)", zIndex: 40 }}>source: ICC rankings 30 Dec 2026 via SportsTiger, Express Tribune · photos: Cricbuzz</div>
);

const Sounds: React.FC = () => {
  const cues: [number, SfxName, number?][] = [
    [0, "impact", 0.45], [T.vs, "boom", 0.35], [T.n2, "impact", 0.4], [T.eq, "ding", 0.4],
    [SC[1], "whoosh"], [T.teesre - 0.4, "heartbeat", 0.35],
    [SC[2], "whoosh"], [T.r893, "tick"], [T.i48, "pop"], [T.i2, "pop"], [T.i6, "pop"],
    [T.drop, "rewind", 0.3], [T.farhan, "whoosh"], [T.barabar, "impact", 0.4], [T.m16, "pop"], [T.r697, "pop"], [T.sr, "pop"],
    [SC[4], "whoosh"], [T.r862, "riser", 0.3], [T.kishan, "boom", 0.45], [T.onept, "ding", 0.4],
    [SC[5], "whoosh"], [T.top3, "pop"], [T.andar, "impact", 0.35], [T.indian, "ding", 0.3], [T.agli, "rise", 0.3], [T.aage, "impact", 0.35],
    [SC[6], "whoosh"], [T.kursi, "boom", 0.35], [T.comment, "pop"], [T.cA, "click"], [T.cF, "click"], [T.cK, "click"], [VO_END - 0.1, "ding", 0.35],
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
    <Stage />
    <Header />
    <S1 />
    <S2 />
    <S3 />
    <S4 />
    <S5 />
    <S6 />
    <S7 />
    <Caption />
    <Credit />
    <Sounds />
  </ReelFrame>
);
