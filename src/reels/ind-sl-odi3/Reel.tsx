// Reel "ind-sl-odi3" (@odds._.decoded): IND vs SL 3rd ODI decider preview (open loop: India's weakness).
// ODI template (deep-blue gradient, Montserrat 900, white pills). Facts: projects/ind-sl-odi3/script.md (Cricbuzz reports, stats, previews).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { LogoMark } from "../../motion/Cricket";
import { timing } from "../../timing";
import words from "../../../public/reels/ind-sl-odi3/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ind-sl-odi3/vo.wav";
export const durationInFrames = t.duration(1.3);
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
  hook: [0, w(12, 5.26)],
  stakes: [w(12, 5.26), w(31, 12.62)],
  n1: [w(31, 12.62), w(48, 19.86)],
  n2: [w(48, 19.86), w(62, 27.36)],
  n3: [w(62, 27.36), w(77, 34.46)],
  reveal: [w(77, 34.46), w(97, 43.99)],
  hope: [w(97, 43.99), w(111, 51.18)],
  call: [w(111, 51.18), w(118, 54.64)],
  cta: [w(118, 54.64), durationInFrames],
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

/* ---------------------------------------------------------------- odi3 pieces */

const GOLD = "#FFBE29";
const pop = (f: number, at: number) => (f >= at ? interpolate(f, [at, at + 5, at + 9], [1.25, 0.96, 1], clamp) : 1);

/** Pinned open-loop chip: "1 KAMZORI · END MEIN", top-left under the label row, from `from` to `to`. */
const LoopChip: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [from, from + 8, to - 6, to], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 90, top: 150, opacity: k, transform: `translateY(${(1 - k) * -20}px)` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 20px", borderRadius: 999, background: RED, fontFamily: FONT, fontWeight: 900, fontSize: 26, color: WHITE,
        boxShadow: `0 0 ${18 + 10 * Math.sin(f / 4)}px ${RED}` }}>
        <Emoji name="eyes" size={34} /> 1 KAMZORI · END MEIN
      </div>
    </div>
  );
};

const NumTag: React.FC<{ at: number; n: string; title: string; color?: string }> = ({ at, n, title, color = ACC }) => {
  const f = useCurrentFrame();
  const k = useK(at, 8);
  return (
    <div style={{ position: "absolute", left: 90, top: 250, display: "flex", alignItems: "center", gap: 22, opacity: k }}>
      <div style={{ width: 120, height: 120, borderRadius: 28, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 76, color: NAVY,
        transform: `rotate(-6deg) scale(${pop(f, at)})` }}>{n}</div>
      <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color: WHITE, lineHeight: 1, letterSpacing: -1 }}>{title}</div>
    </div>
  );
};

/* ---------------------------------------------------------------- scenes */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const zero = w(7, 3.22);
  const kz = useK(zero, 8);
  return (
    <>
      <Label at={-10}>IND vs SL · ODI SERIES</Label>
      <T at={-10} size={96} color={GOLD} style={{ position: "absolute", left: 90, top: 290, letterSpacing: -2, transform: `scale(${interpolate(f, [0, 6, 10], [1.15, 0.98, 1], clamp)})`, transformOrigin: "0 50%" }}>SRI LANKA</T>
      <T at={w(1, 1.29)} size={60} style={{ position: "absolute", left: 90, top: 395 }}>INDIA MEIN...</T>
      <Head id="players/kmendis.png" team={SL} at={-8} size={400} left={340} top={500} />
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top: 960, boxSizing: "border-box", padding: "20px 28px", borderRadius: 26, display: "flex", alignItems: "center", gap: 26,
        background: "rgba(255,255,255,0.10)", border: `3px solid ${kz > 0.5 ? GOLD : "rgba(255,255,255,0.1)"}`, opacity: 0.25 + 0.75 * kz }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 170, color: GOLD, lineHeight: 0.9, letterSpacing: -6, transform: `scale(${pop(f, zero)})` }}>0</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: WHITE, lineHeight: 1.15 }}>
          BILATERAL SERIES<br />JEETI · AAJ TAK
          <div style={{ fontSize: 24, color: "rgba(255,255,255,0.7)", marginTop: 6 }}>KISI BHI FORMAT MEIN</div>
        </div>
      </div>
    </>
  );
};

const Stakes: React.FC = () => {
  const a = S.stakes[0];
  const f = useCurrentFrame();
  const pb = w(16, 7.83);
  const kw = w(22, 9.29);
  const k = useK(kw, 10);
  return (
    <>
      <Label at={a - 4}>SERIES DECIDER</Label>
      <div style={{ position: "absolute", left: 90, width: 870, top: 290, display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
        <Img src={staticFile("emoji/flag-in.png")} style={{ width: 130, height: 130 }} />
        <T at={w(13, 5.77)} size={180} style={{ letterSpacing: -6 }}>1–1</T>
        <Img src={staticFile("emoji/flag-lk.png")} style={{ width: 130, height: 130 }} />
      </div>
      <Pill at={w(15, 7.03)} top={510} text={<><Emoji name="stadium" size={40} /> KAL FINAL · AHMEDABAD · 2 PM</>} />
      <div data-el="title" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top: 620, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 120, color: f >= pb ? GOLD : DIM, letterSpacing: -3, lineHeight: 1,
        transform: `rotate(-2deg) scale(${pop(f, pb)})` }}>PEHLI BAAR?</div>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 140, width: 770, top: 810, height: 340, boxSizing: "border-box", borderRadius: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12,
        background: "rgba(4,13,32,0.75)", border: `4px dashed ${k > 0.5 ? RED : DIM}`, opacity: 0.2 + 0.8 * k, transform: `scale(${0.9 + 0.1 * k})` }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 130, color: RED, lineHeight: 1, transform: `rotate(${Math.sin(f / 5) * 4}deg)` }}>?</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: WHITE }}>INDIA KI 1 KAMZORI</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#FF8A9A", opacity: useK(w(28, 11.43), 6) }}>END TAK RUKNA 👀</div>
      </div>
    </>
  );
};

/** Vizag collapse: wickets-in-hand line falling through the scoreboard stops. */
const Collapse: React.FC = () => {
  const f = useCurrentFrame();
  const stops = [
    { s: "276/2", left: 8, at: w(33, 13.75), note: "39TH OVER" },
    { s: "302/3", left: 7, at: w(33, 13.75) + 14, note: "44TH OVER" },
    { s: "323/6", left: 4, at: w(37, 15.54) - 8, note: "" },
    { s: "340", left: 0, at: w(37, 15.54), note: "ALL OUT" },
  ];
  const X = (i: number) => 90 + i * 228;
  const Y = (left: number) => 70 + (8 - left) * 30;
  const prog = interpolate(f, [stops[0].at, stops[3].at + 6], [0, 3], clamp);
  const pts = stops.map((p, i) => `${X(i)},${Y(p.left)}`).join(" ");
  const len = 3 * 260;
  return (
    <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top: 770, height: 450, boxSizing: "border-box", overflow: "hidden", borderRadius: 26, background: "rgba(255,255,255,0.08)", border: "2px solid rgba(255,255,255,0.2)" }}>
      <div style={{ position: "absolute", left: 24, top: 14, fontFamily: FONT, fontWeight: 800, fontSize: 22, color: ACC, letterSpacing: 2 }}>VIZAG · INDIA KE WICKETS IN HAND</div>
      <svg width={866} height={446} style={{ position: "absolute", left: 0, top: 0 }}>
        <polyline points={pts} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - prog / 3)} />
      </svg>
      {stops.map((p, i) => {
        const k = interpolate(f, [p.at, p.at + 6], [0, 1], clamp);
        return (
          <div key={p.s} style={{ position: "absolute", left: X(i) - 80, top: Y(p.left) + 38, width: 160, textAlign: "center", opacity: k, transform: `scale(${pop(f, p.at)})` }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: i === 3 ? RED : WHITE, margin: "-58px auto 18px", border: `5px solid ${NAVY}` }} />
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: i === 3 ? RED : WHITE, lineHeight: 1 }}>{p.s}</div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 18, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>{p.note || `${p.left} WKTS LEFT`}</div>
          </div>
        );
      })}
    </div>
  );
};

const N1: React.FC = () => {
  const a = S.n1[0];
  return (
    <>
      <NumTag at={a - 2} n="1" title="VIZAG COLLAPSE" color={RED} />
      <div style={{ position: "absolute", left: 90, width: 870, top: 430, display: "flex", alignItems: "baseline", justifyContent: "center", gap: 24 }}>
        <T at={w(42, 17.46)} size={150} color={RED} style={{ letterSpacing: -5 }}>4 WKTS</T>
        <T at={w(45, 18.74)} size={90}>· 1 RUN</T>
      </div>
      <Collapse />
      <Pill at={w(41, 17.13)} top={1260} bg={RED} color={WHITE} text={<>AAKHRI 4 WICKET · SIRF 1 RUN</>} />
    </>
  );
};

const N2: React.FC = () => {
  const a = S.n2[0];
  const f = useCurrentFrame();
  const v = useCount(w(52, 21.76), w(52, 21.76) + 18, 243);
  const on = f >= w(52, 21.76);
  const ch = w(55, 23.61);
  const kc = useK(ch, 10);
  return (
    <>
      <NumTag at={a - 2} n="2" title="SL KI PARTNERSHIP" color={GOLD} />
      <Head id="players/kmendis.png" team={SL} at={w(49, 20.31)} size={280} left={110} top={440} />
      <Head id="players/rathnayake.png" team={SL} at={w(51, 21.02)} size={280} left={660} top={440} />
      <div style={{ position: "absolute", left: 90, width: 870, top: 450, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 80, color: GOLD, paddingTop: 90 }}>+</div>
      <div style={{ position: "absolute", left: 90, width: 870, top: 740, display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 800, fontSize: 30, color: WHITE }}>
        <span style={{ width: 400, textAlign: "center", opacity: useK(w(49, 20.31), 6) }}>KUSAL MENDIS · 123</span>
        <span style={{ width: 400, textAlign: "center", opacity: useK(w(51, 21.02), 6) }}>RATHNAYAKE · 119</span>
      </div>
      <div style={{ position: "absolute", left: 90, width: 870, top: 800, textAlign: "center" }}>
        <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 190, color: on ? GOLD : DIM, letterSpacing: -6, lineHeight: 1 }}>{on ? Math.round(v) : "??"}</div>
        <T at={w(54, 22.81)} size={40} style={{ marginTop: 6 }}>RUN KI PARTNERSHIP</T>
      </div>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top: 1100, boxSizing: "border-box", padding: "16px 24px", borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", gap: 20,
        background: "rgba(255,255,255,0.10)", border: `3px solid ${kc > 0.5 ? GOLD : "rgba(255,255,255,0.1)"}`, opacity: 0.25 + 0.75 * kc }}>
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 56, color: WHITE }}>341 CHASE</span>
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: GOLD, opacity: useK(w(58, 25.48), 6) }}>· 47 BALLS PEHLE ✓</span>
      </div>
    </>
  );
};

const N3: React.FC = () => {
  const a = S.n3[0];
  const f = useCurrentFrame();
  const hit = w(76, 32.81);
  const v = useCount(w(73, 31.89), hit + 4, 142);
  const started = f >= w(73, 31.89);
  return (
    <>
      <NumTag at={a - 2} n="3" title="FIGHT-BACK" color={ACC} />
      <Pill at={w(63, 28.01)} top={420} text={<>BENGALURU · 2ND ODI</>} />
      <div style={{ position: "absolute", left: 90, width: 870, top: 540, textAlign: "center" }}>
        <T at={w(65, 28.52)} size={110} color={RED}>140/6</T>
      </div>
      <Head id="players/wellalage.png" team={SL} at={w(70, 30.34)} size={250} left={170} top={740} />
      <Head id="players/hasaranga.png" team={SL} at={w(72, 31.05)} size={250} left={660} top={740} />
      <div style={{ position: "absolute", left: 90, width: 870, top: 790, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 70, color: GOLD, paddingTop: 50 }}>+</div>
      <T at={w(70, 30.34)} size={36} style={{ position: "absolute", left: 90, width: 870, top: 1010, textAlign: "center" }}>WELLALAGE + HASARANGA</T>
      <div style={{ position: "absolute", left: 90, width: 870, top: 1070, display: "flex", alignItems: "baseline", justifyContent: "center", gap: 20 }}>
        <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, color: started ? GOLD : DIM, letterSpacing: -5, lineHeight: 1, transform: `scale(${pop(f, hit)})` }}>{started ? Math.round(v) : "??"}</div>
        <T at={w(73, 31.89)} size={48}>RUNS · 80 BALLS</T>
      </div>
    </>
  );
};

const Reveal: React.FC = () => {
  const a = S.reveal[0];
  const f = useCurrentFrame();
  const sp = w(80, 35.92);
  const rank = w(91, 41.49) - 6;
  const avgAt = w(90, 39.73) - 6;
  const avg = useCount(avgAt, avgAt + 16, 41.98, 20);
  return (
    <>
      <Label at={a - 4}>WOH KAMZORI...</Label>
      <div style={{ position: "absolute", left: 90, width: 870, top: 290, textAlign: "center" }}>
        <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 130, color: f >= sp ? RED : DIM, letterSpacing: -3, lineHeight: 1, transform: `scale(${pop(f, sp)})` }}>
          <Emoji name="cyclone" size={110} /> SPIN
        </div>
      </div>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top: 480, boxSizing: "border-box", padding: "22px 28px 26px", borderRadius: 26, background: "rgba(255,255,255,0.10)", border: `3px solid ${RED}`, opacity: useK(w(81, 36.69), 8) }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: ACC, letterSpacing: 2 }}>INDIA SPINNERS · AVERAGE · CHAMPIONS TROPHY 2025 SE</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 6 }}>
          <div data-el="title" data-kind="content" style={{ fontFamily: FONT, fontWeight: 900, fontSize: 170, color: f >= avgAt ? RED : DIM, letterSpacing: -6, lineHeight: 1, transform: `scale(${pop(f, avgAt + 16)})`, transformOrigin: "0 50%" }}>
            {f >= avgAt ? avg.toFixed(2) : "??"}
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.75)", lineHeight: 1.2 }}>RUNS<br />PER WICKET</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 90, width: 870, top: 820 }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: WHITE, letterSpacing: 1, marginBottom: 12, opacity: useK(rank, 8) }}>12 FULL MEMBERS · BEST → WORST</div>
        <div style={{ display: "flex", gap: 8 }}>
          {Array.from({ length: 12 }).map((_, i) => {
            const at = rank + i * 2;
            const k = interpolate(f, [at, at + 5], [0, 1], clamp);
            const ind = i === 10;
            const zim = i === 11;
            return (
              <div key={i} style={{ flex: 1, height: 120, borderRadius: 12, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 8, boxSizing: "border-box",
                background: ind ? RED : zim ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)", opacity: 0.15 + 0.85 * k, transform: `scaleY(${0.4 + 0.6 * k})`, transformOrigin: "50% 100%",
                fontFamily: FONT, fontWeight: 900, fontSize: 18, color: WHITE }}>{ind ? "IND" : zim ? "ZIM" : i + 1}</div>
            );
          })}
        </div>
        <T at={w(95, 42.85)} size={46} color={RED} style={{ marginTop: 20, textAlign: "center" }}>ZIMBABWE KO CHHOD KE<br />SABSE BURA</T>
      </div>
    </>
  );
};

const Hope: React.FC = () => {
  const a = S.hope[0];
  const bm = w(105, 47.81);
  return (
    <>
      <Label at={a - 4}>INDIA KI UMMEED</Label>
      <Head id="players/rohit.png" team={IND} at={w(100, 44.93)} size={400} left={90} top={320} badge={false} />
      <div style={{ position: "absolute", left: 540, top: 340 }}>
        <T at={w(100, 44.93)} size={34} color={ACC} weight={800}>ROHIT SHARMA</T>
        <Big at={w(101, 45.24)} to={116} top={60} left={0} size={150} />
        <Big at={w(103, 46.29)} to={179} top={220} left={0} size={150} color={ACC} />
      </div>
      <div style={{ position: "absolute", left: 90, width: 870, top: 800, display: "flex", alignItems: "center", gap: 24 }}>
        <Head id="players/JB.png" team={IND} at={bm} size={240} left={0} top={0} badge={false} />
        <div style={{ marginLeft: 260 }}>
          <T at={bm} size={34} color={ACC} weight={800}>JASPRIT BUMRAH</T>
          <T at={w(106, 48.45)} size={84}>8.4 OVERS</T>
          <T at={w(109, 50.2)} size={56} color={GREEN}>SIRF 37 RUN</T>
        </div>
      </div>
    </>
  );
};

const Call: React.FC = () => {
  const a = S.call[0];
  const k = useK(w(114, 52.39) - 4, 18);
  const pct = 65 * k;
  return (
    <>
      <Label at={a - 4}>HUMARI CALL</Label>
      <T at={a} size={100} style={{ position: "absolute", left: 90, top: 300 }}>KAUN JEETEGA?</T>
      <div style={{ position: "absolute", left: 90, width: 870, top: 520, display: "flex", justifyContent: "space-between" }}>
        <Img src={staticFile("emoji/flag-in.png")} style={{ width: 120, height: 120 }} />
        <Img src={staticFile("emoji/flag-lk.png")} style={{ width: 120, height: 120 }} />
      </div>
      <div data-el="card" data-kind="content" style={{ position: "absolute", left: 90, width: 870, top: 680, height: 140, borderRadius: 30, overflow: "hidden", display: "flex", background: GOLD }}>
        <div style={{ width: `${pct + (1 - k) * 50}%`, background: `linear-gradient(90deg, #1B4F9E, ${ACC})`, display: "flex", alignItems: "center", paddingLeft: 30, boxSizing: "border-box" }}>
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 80, color: WHITE }}>{Math.round(pct)}%</span>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 30 }}>
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color: NAVY, opacity: useK(w(117, 53.66) - 4, 8) }}>35%</span>
        </div>
      </div>
      <T at={w(114, 52.39)} size={26} weight={700} color="rgba(255,255,255,0.7)" style={{ position: "absolute", left: 90, width: 870, top: 850, textAlign: "center" }}>OUR OPINION · NOT A GUARANTEE</T>
    </>
  );
};

const Cta: React.FC = () => {
  const a = S.cta[0];
  const f = useCurrentFrame();
  const btn = (at: number, flag: string, txt: string, tilt: number) => {
    const k = interpolate(f, [at, at + 5, at + 9], [0, 1.15, 1], clamp);
    return (
      <div data-el="card" data-kind="content" style={{ width: 400, height: 220, borderRadius: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
        background: "rgba(255,255,255,0.10)", border: `4px solid ${WHITE}`, transform: `scale(${k}) rotate(${tilt}deg)` }}>
        <Img src={staticFile(flag)} style={{ width: 100, height: 100 }} />
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 48, color: WHITE }}>{txt}</div>
      </div>
    );
  };
  return (
    <>
      <Label at={a - 4}>AB AAP BATAO</Label>
      <T at={a} size={96} style={{ position: "absolute", left: 90, top: 300, lineHeight: 1.05 }}>SERIES KAUN<br />JEETEGA?</T>
      <div style={{ position: "absolute", left: 90, width: 870, top: 560, display: "flex", justifyContent: "space-between" }}>
        {btn(w(123, 56.34), "emoji/flag-in.png", "INDIA", -3)}
        {btn(w(125, 57.02), "emoji/flag-lk.png", "SRI LANKA", 3)}
      </div>
      <Pill at={w(121, 55.68)} top={880} text={<>COMMENT KARO <Emoji name="point-down" size={44} /></>} />
    </>
  );
};

const KEY = /^(\d[\d.,/+-]*|INDIA|SRI|LANKA|ITIHAAS|KAMZORI|SPINNERS|ZIMBABWE|ROHIT|RATHNAYAKE|DECIDER|CENTURIES)$/i;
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
        const key = KEY.test(x.word.replace(/[^\w.\/-]/g, "").replace(/\.+$/, ""));
        const st = Math.round(words[s0 + i].start * 30);
        const sc = on ? interpolate(f, [st, st + 3, st + 6], [0.85, 1.12, 1.04], clamp) : 1;
        return (
          <span key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: fs, textTransform: "uppercase", padding: "2px 14px", borderRadius: 12,
            color: on ? NAVY : key ? GOLD : WHITE, background: on ? "linear-gradient(180deg, #FFFFFF, #BFE6FA)" : "transparent", opacity: said ? 1 : 0.45,
            transform: `scale(${sc}) rotate(${on ? -2 : 0}deg)`, textShadow: on ? "none" : "0 4px 0 #040D20, 0 8px 18px rgba(0,0,0,0.6)", boxShadow: on ? "0 8px 20px rgba(0,0,0,0.45)" : "none" }}>
            {x.word.replace(/[,!?:]+$/, "").replace(/\.+$/, "")}
          </span>
        );
      })}
    </div>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <Background />
    <div style={{ position: "absolute", right: 48, top: 40 }}>
      <LogoMark at={-30} size={110} />
    </div>
    <Footer />
    <MusicBed src="music/tension.wav" volume={0.16} total={durationInFrames} />
    <LoopChip from={w(28, 11.43)} to={S.reveal[0]} />
    <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
      <Hook />
      <Sfx at={0} name="impact" />
      <Sfx at={w(7, 3.22)} name="boom" />
    </SceneBlock>
    <SceneBlock name="stakes" from={S.stakes[0]} to={S.stakes[1]}>
      <Stakes />
      <Sfx at={S.stakes[0]} name="whoosh" />
      <Sfx at={w(16, 7.83)} name="impact" />
      <Sfx at={w(22, 9.29)} name="glitch" />
    </SceneBlock>
    <SceneBlock name="n1" from={S.n1[0]} to={S.n1[1]}>
      <N1 />
      <Sfx at={S.n1[0]} name="whoosh" />
      <Sfx at={w(37, 15.54)} name="boom" />
      <Sfx at={w(42, 17.46)} name="impact" />
    </SceneBlock>
    <SceneBlock name="n2" from={S.n2[0]} to={S.n2[1]}>
      <N2 />
      <Sfx at={S.n2[0]} name="whoosh" />
      <Sfx at={w(52, 21.76)} name="impact" />
      <Sfx at={w(58, 25.48)} name="ding" />
    </SceneBlock>
    <SceneBlock name="n3" from={S.n3[0]} to={S.n3[1]}>
      <N3 />
      <Sfx at={S.n3[0]} name="whoosh" />
      <Sfx at={w(76, 32.81)} name="impact" />
    </SceneBlock>
    <SceneBlock name="reveal" from={S.reveal[0]} to={S.reveal[1]}>
      <Reveal />
      <Sfx at={S.reveal[0]} name="rise" />
      <Sfx at={w(80, 35.92)} name="boom" />
      <Sfx at={w(91, 41.49)} name="click" />
    </SceneBlock>
    <SceneBlock name="hope" from={S.hope[0]} to={S.hope[1]}>
      <Hope />
      <Sfx at={S.hope[0]} name="whoosh" />
      <Sfx at={w(103, 46.29)} name="impact" />
      <Sfx at={w(105, 47.81)} name="click" />
    </SceneBlock>
    <SceneBlock name="call" from={S.call[0]} to={S.call[1]}>
      <Call />
      <Sfx at={S.call[0]} name="rise" />
      <Sfx at={w(114, 52.39)} name="ding" />
    </SceneBlock>
    <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
      <Cta />
      <Sfx at={S.cta[0]} name="whoosh" />
      <Sfx at={w(123, 56.34)} name="pop" />
    </SceneBlock>
    <Caption />
  </ReelFrame>
);
