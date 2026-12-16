// Reel "ipl27-xi-rcb" (@odds._.decoded): IPL 2027 Rating series, Part 1, RCB.
// XI given by the user. Facts: Wikipedia "2026 Indian Premier League final" + "2026 Royal Challengers Bengaluru season".
// Photos: 2027-kit squad tiles (public/squads27tile/rcb, order = src/reels/ipl27-squads/data.ts).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { DISPLAY, FONTS } from "../../fonts";
import { timing } from "../../timing";
import words from "../../../public/reels/ipl27-xi-rcb/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ipl27-xi-rcb/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const MONT = FONTS.Montserrat;
const WHITE = "#FFFFFF";
const GOLD = "#E6C27A";
const GOLD2 = "#FFE3A3";
const RED = "#E0262E";
const GREEN = "#2BD46F";
const DIM = "rgba(255,255,255,0.18)";
const DARK = "#14030A";
const LOGO = "logos/rcb.svg";
const tile = (n: number) => `squads27tile/rcb/${String(n).padStart(2, "0")}.jpg`;

const S = {
  hook: [0, w(21, 8.23)],
  facts: [w(21, 8.23), w(53, 20.67)],
  home: [w(53, 20.67), w(59, 23.73)],
  xi: [w(59, 23.73), w(104, 41.66)],
  verdict: [w(104, 41.66), w(119, 47.05)],
  rating: [w(119, 47.05), w(125, 49.45)],
  cta: [w(125, 49.45), durationInFrames],
} as const;

// Probable XI (user's list). n = tile number in the squad data, at = the word where the name is spoken.
type P = { name: string; role: string; n: number; at: number; o?: boolean; c?: boolean; wk?: boolean; imp?: boolean };
const XI: P[] = [
  { name: "Virat Kohli", role: "BAT", n: 2, at: w(60, 24.19) },
  { name: "Phil Salt", role: "BAT", n: 3, at: w(63, 25.21), o: true },
  { name: "Devdutt Padikkal", role: "BAT", n: 4, at: w(68, 26.76) },
  { name: "Rajat Patidar", role: "BAT", n: 1, at: w(74, 29.1), c: true },
  { name: "Tim David", role: "BAT", n: 6, at: w(77, 30.94), o: true },
  { name: "Jitesh Sharma", role: "WK", n: 5, at: w(81, 32.27), wk: true },
  { name: "Krunal Pandya", role: "ALL-ROUND", n: 7, at: w(84, 33.31) },
  { name: "Romario Shepherd", role: "ALL-ROUND", n: 8, at: w(87, 34.38), o: true },
  { name: "Bhuvneshwar Kumar", role: "PACE", n: 10, at: w(90, 35.95) },
  { name: "Josh Hazlewood", role: "PACE", n: 9, at: w(92, 36.87), o: true },
  { name: "Rasikh Salam", role: "PACE", n: 13, at: w(95, 38.31) },
  { name: "Suyash Sharma", role: "SPIN", n: 11, at: w(100, 40.24), imp: true },
];

const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};
const pop = (f: number, at: number) => (f >= at ? interpolate(f, [at, at + 5, at + 10], [1.25, 0.95, 1], clamp) : 1);

/* ---------------------------------------------------------------- building blocks */

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${DARK} 0%, #4A0609 40%, #9E0F16 80%, #B3141B 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 8px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 8px)" }} />
      <Img src={staticFile(LOGO)} style={{ position: "absolute", left: 140, top: 560, width: 800, height: 800, objectFit: "contain", opacity: 0.05 }} />
      <AbsoluteFill style={{ background: "linear-gradient(115deg, transparent 42%, rgba(255,227,163,0.08) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 60% at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)" }} />
    </AbsoluteFill>
  );
};

const Header: React.FC = () => (
  <div style={{ position: "absolute", top: 230, left: 60, right: 120, display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 64, height: 64, borderRadius: 32, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", border: `3px solid ${GOLD}` }}>
      <Img src={staticFile(LOGO)} style={{ width: 46, height: 46, objectFit: "contain" }} />
    </div>
    <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 26, color: GOLD, letterSpacing: 3 }}>IPL 2027 RATING · PART 1</div>
  </div>
);

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: MONT, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>
    @odds._.decoded
  </div>
);

const Emoji: React.FC<{ name: string; size: number }> = ({ name, size }) => <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, verticalAlign: "middle" }} />;

const Big: React.FC<{ at: number; size: number; color?: string; children: React.ReactNode; top: number }> = ({ at, size, color = WHITE, children, top }) => {
  const k = useK(at, 9);
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, right: 120, textAlign: "center", fontFamily: DISPLAY, fontSize: size, lineHeight: 1, color,
      opacity: k, transform: `translateY(${(1 - k) * 40}px)`, textShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>{children}</div>
  );
};

const Chip: React.FC<{ at: number; text: React.ReactNode; win?: boolean }> = ({ at, text, win }) => {
  const k = useK(at, 7);
  const f = useCurrentFrame();
  return (
    <div style={{ width: 160, height: 150, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
      background: k > 0.5 ? (win ? `linear-gradient(180deg, ${GOLD2}, ${GOLD})` : "rgba(255,255,255,0.08)") : "rgba(255,255,255,0.03)",
      border: `3px solid ${k > 0.5 ? (win ? GOLD2 : "rgba(255,255,255,0.35)") : "rgba(255,255,255,0.06)"}`, opacity: 0.25 + 0.75 * k, transform: `scale(${pop(f, at)})`,
      boxShadow: win && k > 0.5 ? `0 0 40px ${GOLD}88` : "none" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 50, color: win ? DARK : WHITE }}>{text}</div>
      <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 22, color: win ? DARK : "#FF9AA2" }}>{win ? "🏆 CHAMPS" : "✗ RUNNER-UP"}</div>
    </div>
  );
};

const FactCard: React.FC<{ at: number; top: number; emoji: string; title: string; sub: string }> = ({ at, top, emoji, title, sub }) => {
  const k = useK(at, 9);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top, boxSizing: "border-box", borderRadius: 26, padding: "24px 30px", display: "flex", alignItems: "center", gap: 24,
      background: "rgba(20,3,10,0.55)", border: `3px solid ${k > 0.5 ? GOLD : "rgba(255,255,255,0.08)"}`, opacity: k, transform: `translateX(${(1 - k) * -40}px)` }}>
      <Emoji name={emoji} size={86} />
      <div>
        <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 42, color: WHITE, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontFamily: MONT, fontWeight: 700, fontSize: 28, color: GOLD2, marginTop: 6 }}>{sub}</div>
      </div>
    </div>
  );
};

/** One player card in the XI grid: dim slot until named, then the photo lights up. */
const PlayerCard: React.FC<{ p: P; i: number; left: number; top: number; next?: number }> = ({ p, i, left, top, next }) => {
  const f = useCurrentFrame();
  const k = useK(p.at, 8);
  const live = f >= p.at && (next === undefined || f < next + 6);
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left, top, width: 210, transform: `scale(${f >= p.at ? interpolate(f, [p.at, p.at + 6, p.at + 11], [1.12, 0.97, 1], clamp) : 1})` }}>
      <div style={{ position: "relative", width: 210, height: 230, borderRadius: 20, overflow: "hidden", boxSizing: "border-box",
        border: `4px solid ${k > 0.5 ? (live ? GOLD2 : GOLD) : "rgba(255,255,255,0.12)"}`, background: "rgba(255,255,255,0.05)",
        boxShadow: live ? `0 0 36px ${GOLD}AA` : "0 12px 26px rgba(0,0,0,0.45)" }}>
        <Img src={staticFile(tile(p.n))} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: k, filter: `saturate(${0.3 + 0.7 * k})` }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(255,255,255,0.18), transparent 35%)" }} />
        <div style={{ position: "absolute", left: 8, top: 8, minWidth: 40, height: 40, padding: "0 8px", boxSizing: "border-box", borderRadius: 20, background: p.imp ? RED : DARK,
          border: `2px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 900, fontSize: p.imp ? 16 : 22, color: WHITE }}>
          {p.imp ? "IMPACT" : i + 1}
        </div>
        {p.o ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="plane" size={26} /></div> : null}
        {p.c ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 900, fontSize: 22, color: DARK, opacity: k }}>C</div> : null}
      </div>
      <div style={{ marginTop: 8, textAlign: "center", opacity: 0.25 + 0.75 * k }}>
        <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 21, color: WHITE, lineHeight: 1.05, textTransform: "uppercase", whiteSpace: "nowrap" }}>{p.name}</div>
        <div style={{ display: "inline-block", marginTop: 5, padding: "3px 12px", borderRadius: 12, background: p.wk ? GOLD : "rgba(255,255,255,0.14)", fontFamily: MONT, fontWeight: 800, fontSize: 16,
          color: p.wk ? DARK : GOLD2, letterSpacing: 1 }}>{p.role}{p.c ? " · CAPTAIN" : ""}</div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div data-el="title" data-kind="content" style={{ position: "absolute", top: 330, left: 0, right: 60, display: "flex", justifyContent: "center", gap: 18, transform: `scale(${pop(f, w(2, 1.03))})` }}>
        <Emoji name="trophy" size={130} /><Emoji name="trophy" size={130} />
      </div>
      <Big at={0} size={150} color={GOLD2} top={490}>BACK-TO-BACK</Big>
      <Big at={w(4, 1.84)} size={120} top={640}>CHAMPIONS</Big>
      <div style={{ position: "absolute", top: 790, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 20 }}>
        {["IPL 2025", "IPL 2026"].map((y, i) => (
          <div key={y} style={{ padding: "10px 30px", borderRadius: 40, background: GOLD, fontFamily: MONT, fontWeight: 900, fontSize: 34, color: DARK, opacity: useK(w(5, 2.4) + i * 5, 7) }}>{y}</div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 900, left: 350, width: 280, height: 306, borderRadius: 26, overflow: "hidden", border: `5px solid ${GOLD}`, boxShadow: `0 0 50px ${GOLD}66`,
        opacity: useK(w(7, 3.66), 10) }}>
        <Img src={staticFile(tile(2))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", top: 1250, left: 60, right: 120, display: "flex", justifyContent: "center" }}>
        <div data-el="pill" data-kind="content" style={{ padding: "14px 34px", borderRadius: 999, background: f >= w(13, 5.39) ? RED : "rgba(255,255,255,0.08)", fontFamily: MONT, fontWeight: 900, fontSize: 40, color: WHITE,
          transform: `scale(${pop(f, w(13, 5.39))})`, border: `3px solid ${GOLD}`, opacity: useK(w(13, 5.39), 6) }}>TEESRI TROPHY? 🏆</div>
      </div>
      <div style={{ position: "absolute", top: 1370, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontWeight: 900, fontSize: 32, color: GOLD2, opacity: useK(w(18, 7.01), 6) }}>RATING END MEIN 👀</div>
    </>
  );
};

const Facts: React.FC = () => (
  <>
    <Big at={S.facts[0]} size={86} color={GOLD2} top={330}>RCB KA SAFAR</Big>
    <div style={{ position: "absolute", top: 470, left: 60, width: 900, display: "flex", justifyContent: "space-between" }}>
      <Chip at={w(21, 8.23)} text="2009" />
      <Chip at={w(21, 8.23) + 4} text="2011" />
      <Chip at={w(21, 8.23) + 8} text="2016" />
      <Chip at={w(26, 9.75)} text="2025" win />
      <Chip at={w(28, 10.87)} text="2026" win />
    </div>
    <div style={{ position: "absolute", top: 640, left: 60, width: 900, textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 28, color: "rgba(255,255,255,0.8)" }}>5 IPL FINALS</div>
    <FactCard at={w(33, 13.46)} top={730} emoji="trophy" title="Only the 3rd team ever" sub="to win back-to-back IPL titles" />
    <FactCard at={w(42, 16.65)} top={930} emoji="fire" title="IPL + WPL, same year" sub="First team ever to win both (2026)" />
  </>
);

const Home: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", top: 560, left: 0, right: 60, display: "flex", justifyContent: "center", transform: `scale(${pop(f, S.home[0])})` }}><Emoji name="pin" size={120} /></div>
      <Big at={S.home[0]} size={44} color={GOLD2} top={720}>HOME GROUND</Big>
      <Big at={w(55, 21.37)} size={116} top={790}>M. CHINNASWAMY</Big>
      <Big at={w(57, 22.28)} size={116} top={910}>STADIUM</Big>
      <Big at={w(58, 22.95)} size={52} color={GOLD2} top={1050}>BENGALURU</Big>
    </>
  );
};

const XIScene: React.FC = () => {
  const f = useCurrentFrame();
  const overseas = XI.filter((p) => p.o && f >= p.at).length;
  const section = f >= w(89, 35.8) ? "BOWLING" : f >= w(76, 30.34) ? "FINISHERS" : "TOP ORDER";
  return (
    <>
      <div style={{ position: "absolute", top: 320, left: 60, width: 900, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: DISPLAY, fontSize: 64, color: WHITE, lineHeight: 1 }}>PROBABLE XI</div>
          <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 26, color: GOLD2, letterSpacing: 3, marginTop: 6 }}>{section}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 40, background: "rgba(20,3,10,0.6)", border: `3px solid ${GOLD}` }}>
          <Emoji name="plane" size={34} />
          <span style={{ fontFamily: DISPLAY, fontSize: 46, color: WHITE }}>{overseas}/4</span>
        </div>
      </div>
      {XI.map((p, i) => (
        <PlayerCard key={p.name} p={p} i={i} left={60 + (i % 4) * 230} top={440 + Math.floor(i / 4) * 340} next={XI[i + 1]?.at} />
      ))}
    </>
  );
};

const Verdict: React.FC = () => {
  const sk = useK(w(104, 41.66), 8);
  const wk = useK(w(110, 43.68), 8);
  const card = (k: number, ok: boolean, title: string, sub: string, top: number, imgs: number[]) => (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top, boxSizing: "border-box", borderRadius: 26, padding: "26px 28px",
      background: "rgba(20,3,10,0.55)", border: `4px solid ${ok ? GREEN : RED}`, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 70, height: 70, borderRadius: 18, background: ok ? GREEN : RED, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 900, fontSize: 46, color: WHITE }}>{ok ? "✓" : "✗"}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 60, color: ok ? GREEN : "#FF8A9A" }}>{ok ? "STRENGTH" : "WEAKNESS"}</div>
      </div>
      <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 44, color: WHITE, marginTop: 14, lineHeight: 1.1 }}>{title}</div>
      <div style={{ fontFamily: MONT, fontWeight: 700, fontSize: 28, color: GOLD2, marginTop: 6 }}>{sub}</div>
      <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
        {imgs.map((n) => <Img key={n} src={staticFile(tile(n))} style={{ width: 120, height: 131, objectFit: "cover", borderRadius: 16, border: `3px solid ${GOLD}` }} />)}
      </div>
    </div>
  );
  return (
    <>
      {card(sk, true, "Champion core intact", "Same match-winners, only backups added", 330, [2, 1, 9, 10])}
      {card(wk, false, "Thin spin attack", "Only Krunal + Suyash", 830, [7, 11])}
    </>
  );
};

const Rating: React.FC = () => {
  const f = useCurrentFrame();
  const at = w(121, 48.49);
  const n = f >= at ? 9 : Math.floor(interpolate(f, [S.rating[0], at], [0, 8.9], clamp));
  return (
    <>
      <Big at={S.rating[0]} size={64} color={GOLD2} top={420}>HUMARI RATING</Big>
      <div style={{ position: "absolute", top: 560, left: 0, right: 60, textAlign: "center", transform: `scale(${pop(f, at)}) rotate(${f >= at ? -4 : 0}deg)` }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 420, color: f >= at ? GOLD2 : WHITE, lineHeight: 1, textShadow: `0 0 80px ${GOLD}99` }}>{n}</span>
        <span style={{ fontFamily: DISPLAY, fontSize: 160, color: WHITE }}>/10</span>
      </div>
      <div style={{ position: "absolute", top: 1080, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: useK(at, 8) }}>
        <div style={{ padding: "10px 30px", borderRadius: 40, border: `3px solid ${GOLD}`, fontFamily: MONT, fontWeight: 900, fontSize: 28, color: GOLD2 }}>OUR RATING · OPINION</div>
      </div>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", top: 380, left: 350, width: 320, height: 320, borderRadius: 160, background: WHITE, border: `8px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${pop(f, S.cta[0])})` }}>
        <Img src={staticFile(LOGO)} style={{ width: 240, height: 240, objectFit: "contain" }} />
      </div>
      <Big at={S.cta[0]} size={92} top={760}>AAP RCB KO</Big>
      <Big at={w(128, 50.08)} size={110} color={GOLD2} top={870}>KITNE DOGE?</Big>
      <div style={{ position: "absolute", top: 1040, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, w(130, 50.79))})`, opacity: useK(w(130, 50.79), 5) }}>
        <div data-el="pill" data-kind="content" style={{ padding: "16px 40px", borderRadius: 999, background: WHITE, fontFamily: MONT, fontWeight: 900, fontSize: 44, color: DARK, display: "flex", alignItems: "center", gap: 12 }}>
          COMMENT KARO <Emoji name="point-down" size={48} />
        </div>
      </div>
    </>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <Header />
    <Footer />
    <MusicBed src="music/sport-rcb.wav" volume={0.15} total={durationInFrames} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={w(2, 1.03)} name="boom" />
      <Sfx at={w(13, 5.39)} name="click" />
    </SceneBlock>
    <SceneBlock name="facts" from={S.facts[0]} to={S.facts[1]}>
      <Facts />
      <Sfx at={S.facts[0]} name="whoosh" />
      <Sfx at={w(26, 9.75)} name="ding" />
      <Sfx at={w(28, 10.87)} name="ding" />
      <Sfx at={w(33, 13.46)} name="pop" />
      <Sfx at={w(42, 16.65)} name="pop" />
    </SceneBlock>
    <SceneBlock name="home" from={S.home[0]} to={S.home[1]}>
      <Home />
      <Sfx at={S.home[0]} name="whoosh" />
    </SceneBlock>
    <SceneBlock name="xi" from={S.xi[0]} to={S.xi[1]}>
      <XIScene />
      <Sfx at={S.xi[0]} name="whoosh" />
      {XI.map((p) => <Sfx key={p.name} at={p.at} name="click" />)}
    </SceneBlock>
    <SceneBlock name="verdict" from={S.verdict[0]} to={S.verdict[1]}>
      <Verdict />
      <Sfx at={w(104, 41.66)} name="ding" />
      <Sfx at={w(110, 43.68)} name="glitch" />
    </SceneBlock>
    <SceneBlock name="rating" from={S.rating[0]} to={S.rating[1]}>
      <Rating />
      <Sfx at={S.rating[0]} name="riser" />
      <Sfx at={w(121, 48.49)} name="boom" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={w(130, 50.79)} name="ding" />
    </SceneBlock>
  </ReelFrame>
);
