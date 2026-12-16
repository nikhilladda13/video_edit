// Reel "ind-sl-odi2-verdict" (@odds._.decoded): IND vs SL 2nd ODI result vs our preview calls.
// ODI template (deep-blue gradient, Montserrat 900, white pills). Facts: projects/ind-sl-odi2-verdict/script.md (Cricbuzz scorecard).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ind-sl-odi2-verdict/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ind-sl-odi2-verdict/vo.wav";
export const durationInFrames = t.duration(1.6);
const w = (i: number, fb: number) => t.at(i, fb);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

const FONT = "Montserrat";
const WHITE = "#FFFFFF";
const ACC = "#5BC0F2"; // ODI sky blue
const RED = "#E31C3D";
const GREEN = "#2BD46F";
const DIM = "rgba(255,255,255,0.22)";
const NAVY = "#0A2350";
type Team = { logo: string; name: string; c1: string; c2: string; bb?: string };
const IND: Team = { logo: "emoji/flag-in.png", name: "INDIA", c1: "#1B4F9E", c2: "#FF9933" };
const SL: Team = { logo: "emoji/flag-lk.png", name: "SRI LANKA", c1: "#0B2A6B", c2: "#FFBE29" };

const S = {
  hook: [0, w(17, 6.67)],
  rohit: [w(17, 6.67), w(27, 11.48)],
  calls: [w(27, 11.48), w(44, 17.51)],
  miss: [w(44, 17.51), w(63, 22.6)],
  sl: [w(63, 22.6), w(86, 27.76)],
  cta: [w(86, 27.76), durationInFrames],
} as const;

const useK = (at: number, len = 8) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
};
const useCount = (at: number, until: number, to: number, from = 0) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, until], [from, to], { ...clamp, easing: Easing.out(Easing.quad) });
};

/* ---------------------------------------------------------------- building blocks */

const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #040D20 0%, #0A2350 35%, #123C80 70%, #1B4F9E 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(120deg, transparent 42%, rgba(255,255,255,0.05) 50%, transparent 58%)", transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
    </AbsoluteFill>
  );
};

/** Soft team-colour glow behind the headshot; fades in with the scene. */
const TeamGlow: React.FC<{ team: Team; at: number }> = ({ team, at }) => {
  const k = useK(at, 12);
  return (
    <AbsoluteFill style={{ opacity: k, background: `radial-gradient(ellipse 70% 42% at 50% 46%, ${team.c1}AA, transparent 70%), radial-gradient(ellipse 90% 30% at 50% 100%, ${team.c2}40, transparent 70%)` }} />
  );
};

const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>
    <span style={{ marginRight: 14 }}>ⓕ ◎ 𝕏</span>@odds._.decoded
  </div>
);

const T: React.FC<{ at: number; size: number; color?: string; weight?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, size, color = WHITE, weight = 900, style, children }) => {
  const k = useK(at);
  return (
    <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.05, color, opacity: 0.22 + 0.78 * k, letterSpacing: -0.5, ...style }}>
      {children}
    </div>
  );
};

/** Round headshot, team-coloured ring, team logo badge. Dark until `at`, then lights up. */
const Head: React.FC<{ id: string; team?: Team; at: number; size: number; left: number; top: number; badge?: boolean; mystery?: boolean }> = ({ id, team, at, size, left, top, badge = true, mystery }) => {
  const k = useK(at, 10);
  const ring = team ? team.c2 : WHITE;
  return (
    <div style={{ position: "absolute", left, top, width: size, height: size, transform: `scale(${0.94 + 0.06 * k})` }}>
      <div data-el="avatar" style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", boxSizing: "border-box", border: `${Math.max(4, size / 34)}px solid ${k > 0.5 ? WHITE : DIM}`,
        boxShadow: `0 0 0 ${Math.max(3, size / 60)}px ${ring}, 0 20px 50px rgba(0,0,0,0.5)`,
        background: team ? `radial-gradient(circle at 50% 35%, ${team.c1}, #061430 85%)` : "radial-gradient(circle at 50% 35%, #1B4F9E, #061430)" }}>
        <Img src={staticFile(id)} style={{ display: "block", width: "100%", height: "100%", filter: mystery ? "brightness(0) opacity(0.85)" : `brightness(${0.16 + 0.84 * k}) saturate(${k})` }} />
      </div>
      {badge && team ? (
        <div style={{ position: "absolute", right: -size * 0.04, bottom: -size * 0.02, width: size * 0.34, height: size * 0.34, borderRadius: "50%", background: team.bb ?? WHITE, boxShadow: "0 10px 26px rgba(0,0,0,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center", opacity: k, transform: `scale(${0.6 + 0.4 * k})` }}>
          <Img src={staticFile(team.logo)} style={{ width: "78%", height: "78%", objectFit: "contain" }} />
        </div>
      ) : null}
    </div>
  );
};

const Pill: React.FC<{ at: number; text: React.ReactNode; top: number; bg?: string; color?: string; size?: number }> = ({ at, text, top, bg = WHITE, color = NAVY, size = 34 }) => {
  const k = useK(at);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center" }}>
      <div data-el="pill" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, padding: "12px 34px", borderRadius: 999, background: k > 0.5 ? bg : "rgba(255,255,255,0.08)", color: k > 0.5 ? color : DIM, border: `3px solid ${k > 0.5 ? bg : DIM}`, letterSpacing: 1, display: "inline-flex", alignItems: "center", gap: 12 }}>
        {text}
      </div>
    </div>
  );
};

const Emoji: React.FC<{ name: string; size: number }> = ({ name, size }) => <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, verticalAlign: "middle" }} />;

type Stat = { v: string; l: string; hot?: boolean };

/** A stat card: small title, then tiles (big value, small label). Lights up on `at`. */
const StatCard: React.FC<{ title: string; at: number; items: Stat[]; top: number; cols?: number }> = ({ title, at, items, top, cols }) => {
  const f = useCurrentFrame();
  const k = useK(at, 8);
  const n = cols ?? items.length;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top, boxSizing: "border-box", padding: "18px 20px 20px", borderRadius: 24,
      background: k > 0.3 ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.04)", border: `2px solid ${k > 0.3 ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.08)"}`,
      opacity: 0.35 + 0.65 * k, transform: `translateY(${(1 - k) * 16}px)` }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: ACC, letterSpacing: 2, marginBottom: 12 }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${n}, 1fr)`, rowGap: 14, columnGap: 10 }}>
        {items.map((it, i) => {
          const ki = interpolate(f, [at + i * 2, at + i * 2 + 8], [0, 1], { ...clamp, easing: ease });
          return (
            <div key={it.l} style={{ textAlign: "center", opacity: 0.3 + 0.7 * ki }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: n > 4 ? 46 : 52, color: it.hot ? RED : WHITE, lineHeight: 1.05, letterSpacing: -1 }}>{it.v}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 20, color: "rgba(255,255,255,0.7)", letterSpacing: 1, marginTop: 4 }}>{it.l}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** White record pill with a trophy, left-aligned under the cards. */
const Record: React.FC<{ at: number; text: string; top: number; emoji?: string }> = ({ at, text, top, emoji = "trophy" }) => {
  const k = useK(at, 8);
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 90, width: 870, top, display: "flex", justifyContent: "center" }}>
      <div data-el="pill" data-kind="content" style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "12px 28px", borderRadius: 999, fontFamily: FONT, fontWeight: 900, fontSize: 30,
        background: k > 0.5 ? WHITE : "rgba(255,255,255,0.08)", color: k > 0.5 ? NAVY : DIM, border: `3px solid ${k > 0.5 ? WHITE : DIM}`,
        transform: `scale(${f >= at ? interpolate(f, [at, at + 5, at + 9], [1.12, 0.97, 1], clamp) : 1})` }}>
        <Emoji name={emoji} size={42} /> {text}
      </div>
    </div>
  );
};


const Label: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <T at={at} size={30} color={ACC} weight={800} style={{ position: "absolute", left: 90, top: 240 }}>{children}</T>
);

const Big: React.FC<{ at: number; to: number; top: number; suffix?: React.ReactNode; color?: string; size?: number; left?: number }> = ({ at, to, top, suffix, color = WHITE, size = 190, left = 90 }) => {
  const f = useCurrentFrame();
  const v = useCount(at, at + 16, to);
  return (
    <div data-el="title" data-kind="content" style={{ position: "absolute", left, top, fontFamily: FONT, fontWeight: 900, fontSize: size, color: f >= at ? color : DIM, letterSpacing: -6, lineHeight: 1,
      transform: `scale(${interpolate(f, [at, at + 5, at + 10], [1, 1.06, 1], clamp)})`, transformOrigin: "0% 50%" }}>
      {f >= at ? Math.round(v) : "??"}{suffix}
    </div>
  );
};

const Check: React.FC<{ at: number; ok: boolean; title: string; sub: string; top: number; img?: string }> = ({ at, ok, title, sub, top, img }) => {
  const k = useK(at, 8);
  const f = useCurrentFrame();
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top, height: 150, boxSizing: "border-box", borderRadius: 24, display: "flex", alignItems: "center", gap: 24, padding: "0 26px",
      background: k > 0.5 ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.04)", border: `3px solid ${k > 0.5 ? (ok ? GREEN : RED) : "rgba(255,255,255,0.08)"}`, opacity: 0.3 + 0.7 * k, transform: `translateX(${(1 - k) * -30}px)` }}>
      <div style={{ width: 84, height: 84, borderRadius: 20, background: k > 0.5 ? (ok ? GREEN : RED) : DIM, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 56, color: WHITE,
        transform: `scale(${f >= at ? interpolate(f, [at, at + 5, at + 9], [1.4, 0.9, 1], clamp) : 1})` }}>{ok ? "✓" : "✗"}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: WHITE, lineHeight: 1.05 }}>{title}</div>
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: ok ? GREEN : "#FF8A9A", marginTop: 6 }}>{sub}</div>
      </div>
      {img ? <Img src={staticFile(img)} style={{ width: 110, height: 110, borderRadius: "50%", objectFit: "cover", border: `4px solid ${WHITE}` }} /> : null}
    </div>
  );
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const res = w(9, 2.86);
  const won = w(13, 5.21);
  const row = (tm: Team, score: string, ov: string, at: number, hi: boolean) => {
    const k = useK(at, 8);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 26px", borderRadius: 22, background: hi && k > 0.5 ? "rgba(91,192,242,0.18)" : "rgba(255,255,255,0.06)", border: `3px solid ${hi && k > 0.5 ? ACC : "rgba(255,255,255,0.12)"}`, opacity: 0.3 + 0.7 * k }}>
        <Img src={staticFile(tm.logo)} style={{ width: 70, height: 70 }} />
        <div style={{ flex: 1, fontFamily: FONT, fontWeight: 900, fontSize: 46, color: WHITE }}>{tm.name}</div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: hi ? ACC : WHITE, lineHeight: 1 }}>{score}</div>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,0.65)" }}>{ov}</div>
        </div>
      </div>
    );
  };
  return (
    <>
      <Label at={-10}>IND vs SL · 2ND ODI · BENGALURU</Label>
      <T at={-10} size={110} style={{ position: "absolute", left: 90, top: 280, letterSpacing: -3 }}>WE CALLED IT</T>
      <div style={{ position: "absolute", left: 90, top: 410, display: "flex", gap: 14 }}>
        {[{ at: w(3, 0.76), t: "OUR CALL: INDIA 55%" }, { at: w(6, 1.65), t: "300+ LIKELY" }].map((c) => {
          const k = useK(c.at);
          return <div key={c.t} style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, padding: "10px 22px", borderRadius: 999, background: k > 0.5 ? WHITE : "rgba(255,255,255,0.08)", color: k > 0.5 ? NAVY : DIM }}>{c.t}</div>;
        })}
      </div>
      <Head id="players/RS.png" team={IND} at={-6} size={380} left={350} top={520} badge={false} />
      <div style={{ position: "absolute", left: 90, width: 870, top: 940, display: "flex", flexDirection: "column", gap: 18 }}>
        {row(IND, "397/8", "50 OVERS", w(10, 3.29), true)}
        {row(SL, "301", "ALL OUT · 39.4 OVERS", w(11, 3.63), false)}
      </div>
      {f >= won ? (
        <div style={{ position: "absolute", left: 90, width: 870, top: 1300, display: "flex", justifyContent: "center" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: WHITE, background: GREEN, padding: "14px 34px", borderRadius: 18, boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
            transform: `rotate(-3deg) scale(${interpolate(f, [won, won + 5, won + 9], [1.8, 0.94, 1], clamp)})` }}>INDIA WON BY 96 RUNS ✓</div>
        </div>
      ) : null}
      {f < res ? null : null}
    </>
  );
};

const Rohit: React.FC = () => {
  const a = S.rohit[0];
  return (
    <>
      <Label at={a - 4}>STAR OF THE NIGHT</Label>
      <div style={{ position: "absolute", left: 90, top: 280, fontFamily: FONT }}>
        <T at={a - 4} size={34} color={ACC} weight={700}>ROHIT</T>
        <T at={a - 4} size={110}>SHARMA</T>
      </div>
      <Head id="players/RS.png" team={IND} at={a - 4} size={500} left={70} top={500} badge={false} />
      <div style={{ position: "absolute", left: 600, top: 600 }}>
        <Big at={w(22, 8.82)} to={179} top={0} left={0} size={200} color={ACC} />
        <T at={w(19, 7.25)} size={44} style={{ position: "absolute", left: 6, top: 210, whiteSpace: "nowrap" }}>(122 BALLS)</T>
      </div>
      <StatCard title="ROHIT'S INNINGS" at={w(23, 9.32)} top={1110} items={[{ v: "16", l: "FOURS" }, { v: "11", l: "SIXES" }, { v: "146.72", l: "STRIKE RATE" }]} />
      <T at={w(25, 10.65)} size={26} weight={700} color={ACC} style={{ position: "absolute", left: 90, width: 870, top: 1340, textAlign: "center" }}>OUT TO CHAMEERA, BUT ONLY AFTER 179</T>
    </>
  );
};

const Calls: React.FC = () => {
  const a = S.calls[0];
  return (
    <>
      <Label at={a - 4}>OUR PREVIEW vs RESULT</Label>
      <T at={a - 4} size={100} style={{ position: "absolute", left: 90, top: 280 }}>HUMARI CALLS</T>
      <Check at={w(32, 13.48)} ok title="INDIA WIN" sub="Won by 96 runs" top={500} />
      <Check at={w(35, 14.62)} ok title="300+ SCORE" sub="India made 397" top={720} />
      <Check at={w(41, 16.38)} ok title="SIRAJ IN" sub="3 wickets" top={940} img="players/MS.png" />
      <Pill at={w(42, 16.82)} top={1190} text={<>3 BIG CALLS CORRECT <Emoji name="target" size={40} /></>} />
    </>
  );
};

const Miss: React.FC = () => {
  const a = S.miss[0];
  return (
    <>
      <Label at={a - 4}>WHAT WE GOT WRONG</Label>
      <T at={a - 4} size={100} style={{ position: "absolute", left: 90, top: 280 }}>GALTI BHI</T>
      <Check at={w(49, 18.95)} ok={false} title="KISHAN FITNESS DOUBT" sub="He played. And smashed it." top={480} />
      <Head id="players/IK.png" team={IND} at={w(49, 18.95)} size={460} left={70} top={700} badge={false} />
      <div style={{ position: "absolute", left: 580, top: 800 }}>
        <Big at={w(60, 21.69)} to={64} top={0} left={0} size={200} color={ACC} />
        <T at={w(57, 20.85)} size={44} style={{ position: "absolute", left: 6, top: 210, whiteSpace: "nowrap" }}>(46 BALLS)</T>
      </div>
      <T at={w(60, 21.69)} size={26} weight={700} color={ACC} style={{ position: "absolute", left: 90, width: 870, top: 1230, textAlign: "center" }}>STRIKE RATE 139.13 · 8 FOURS · 2 SIXES</T>
    </>
  );
};

const Lanka: React.FC = () => {
  const a = S.sl[0];
  return (
    <>
      <Label at={a - 4}>SRI LANKA'S FIGHT</Label>
      <div style={{ position: "absolute", left: 90, top: 280, fontFamily: FONT }}>
        <T at={a - 4} size={34} color="#FFBE29" weight={700}>DUNITH</T>
        <T at={a - 4} size={110}>WELLALAGE</T>
      </div>
      <Head id="players/wellalage.png" team={SL} at={a - 4} size={460} left={70} top={500} badge={false} />
      <div style={{ position: "absolute", left: 580, top: 580 }}>
        <Big at={w(71, 24.51)} to={94} top={0} left={0} size={200} color="#FFBE29" />
        <T at={w(68, 23.76)} size={44} style={{ position: "absolute", left: 6, top: 210, whiteSpace: "nowrap" }}>(65 BALLS)</T>
      </div>
      <div style={{ position: "absolute", left: 90, width: 870, top: 1030, display: "flex", alignItems: "center", gap: 24 }}>
        <Head id="players/JB.png" team={IND} at={a - 4} size={190} left={0} top={0} badge={false} />
        <div style={{ marginLeft: 210 }}>
          <T at={w(74, 25.2)} size={34} color={ACC} weight={700}>BUMRAH</T>
          <T at={w(76, 25.58)} size={80}>2/37</T>
          <T at={w(76, 25.58)} size={24} weight={700} color="rgba(255,255,255,0.7)">8.4 OVERS · ECONOMY 4.30</T>
        </div>
      </div>
      <Pill at={w(82, 26.64)} top={1300} bg={RED} color={WHITE} text={<>SRI LANKA 301 ALL OUT</>} />
    </>
  );
};

const Cta: React.FC = () => {
  const a = S.cta[0];
  return (
    <>
      <Label at={a - 4}>IND vs SL · ODI SERIES</Label>
      <div style={{ position: "absolute", left: 90, width: 870, top: 420, display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
        <Img src={staticFile("emoji/flag-in.png")} style={{ width: 150, height: 150 }} />
        <T at={w(88, 28.94)} size={200} style={{ letterSpacing: -6 }}>1–1</T>
        <Img src={staticFile("emoji/flag-lk.png")} style={{ width: 150, height: 150 }} />
      </div>
      <T at={w(89, 29.14)} size={96} color={ACC} style={{ position: "absolute", left: 90, width: 870, top: 740, textAlign: "center", lineHeight: 1.05 }}>3RD ODI:<br />KAUN JEETEGA?</T>
      <Pill at={w(93, 30.63)} top={1080} text={<>COMMENT YOUR WINNER <Emoji name="point-down" size={44} /></>} />
    </>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <div style={{ position: "absolute", right: 48, top: 40 }}>
      <LogoMark at={-30} size={110} />
    </div>
    <Footer />
    <MusicBed src="music/sport-verdict.wav" volume={0.16} total={durationInFrames} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={w(10, 3.29)} name="click" />
      <Sfx at={w(13, 5.21)} name="boom" />
    </SceneBlock>
    <SceneBlock name="rohit" from={S.rohit[0]} to={S.rohit[1]}>
      <Rohit />
      <Sfx at={S.rohit[0]} name="whoosh" />
      <Sfx at={w(22, 8.82)} name="impact" />
      <Sfx at={w(23, 9.32)} name="click" />
    </SceneBlock>
    <SceneBlock name="calls" from={S.calls[0]} to={S.calls[1]}>
      <Calls />
      <Sfx at={S.calls[0]} name="whoosh" />
      <Sfx at={w(32, 13.48)} name="ding" />
      <Sfx at={w(35, 14.62)} name="ding" />
      <Sfx at={w(41, 16.38)} name="ding" />
    </SceneBlock>
    <SceneBlock name="miss" from={S.miss[0]} to={S.miss[1]}>
      <Miss />
      <Sfx at={S.miss[0]} name="whoosh" />
      <Sfx at={w(49, 18.95)} name="glitch" />
      <Sfx at={w(60, 21.69)} name="impact" />
    </SceneBlock>
    <SceneBlock name="sl" from={S.sl[0]} to={S.sl[1]}>
      <Lanka />
      <Sfx at={S.sl[0]} name="whoosh" />
      <Sfx at={w(71, 24.51)} name="impact" />
      <Sfx at={w(76, 25.58)} name="click" />
      <Sfx at={w(82, 26.64)} name="pop" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={S.cta[0]} name="rise" />
      <Sfx at={w(93, 30.63)} name="ding" />
    </SceneBlock>
  </ReelFrame>
);
