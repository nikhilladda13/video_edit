// Shared builder for the "IPL 2027 Rating" reels (Odds Decoded), made from the GT reel (Part 4).
// Every team reel passes a config; all timings come from the caption words (cue word + occurrence),
// so a new voice take needs no hand-typed seconds.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
import { timing, type Word } from "../../timing";

const DISPLAY = loadBarlowC("italic", { weights: ["800", "900"], subsets: ["latin"] }).fontFamily;
const MONT = loadKanit("italic", { weights: ["600", "800", "900"], subsets: ["latin"] }).fontFamily;
loadKanit("normal", { weights: ["600", "800", "900"], subsets: ["latin"] });
const HEAD: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", letterSpacing: 1 };
const WHITE = "#FFFFFF";
const RED = "#E0262E";
const DIM = "rgba(255,255,255,0.18)";
const OD_LOGO = "brand/od-mark.png";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);

/** A cue: [caption word, occurrence (0 = first)]. */
export type Cue = [string, number?];
export type Player = { name: string; role: string; n: number; cue: Cue; o?: boolean; c?: boolean; wk?: boolean; imp?: boolean; hold?: boolean };
export type Cfg = {
  logoDark?: boolean;
  id: string; part: number; short: string; logo: string; tiles: string;
  colors: { bg: [string, string, string, string]; gold: string; gold2: string; dark: string; panel: string; shade: string; photoBg: string };
  /** scene starts */
  scenes: { facts: Cue; home: Cue; xi: Cue; weak: Cue; rating: Cue; cta: Cue };
  hook: { label: string; big: string; bigCue: Cue; sub: string; photo?: number; line2: string; line2Cue: Cue; a: string; aEmoji: string; aCue: Cue; b: string; bEmoji: string; bCue: Cue; loopCue: Cue; loop2Cue: Cue; join?: string; loopTitle?: string; loopSub?: string; loopEmoji?: string; bigEmoji?: string; duo?: { a: { n: number; name: string; tag: string; emoji: string }; b: { n: number; name: string; tag: string; emoji: string }; zero: string } };
  facts: { title: string; chips: { text: string; label: string; lost?: boolean; cue: Cue }[]; tagline: string; taglineCue: Cue; wins: string; winsCue: Cue; badge: string; badgeCue: Cue; bad?: { top: string; big: string; cue: Cue } };
  home: { lines: [string, string]; cues: [Cue, Cue] };
  xi: Player[];
  sections: { label: string; cue: Cue }[];
  weak: { title: string; titleCue: Cue; people: { n: number; name: string; cue: Cue }[]; doom: string; doomCue: Cue };
  rating: { rows: [string, number, Cue, string][]; overall: number; preCue: Cue; hitCue: Cue };
  cta: { top: string; big: string; emoji: string; askCue: Cue; a: string; aEmoji: string; b: string; bEmoji: string; pillCue: Cue; follow1: string; followCue: Cue; baakiCue: Cue };
  keywords: RegExp;
};

export const makeRating = (cfg: Cfg, words: Word[], audio: string) => {
  const t = timing(words);
  const W = (c: Cue) => t.atText(c[0], 0, c[1] ?? 0);
  const durationInFrames = t.duration(1.2);
  const C = cfg.colors;
  const GOLD = C.gold, GOLD2 = C.gold2, DARK = C.dark, PANEL = C.panel, SHADE = C.shade;
  const tile = (n: number) => `${cfg.tiles}/${String(n).padStart(2, "0")}.png`;
  const S = {
    hook: [0, W(cfg.scenes.facts)],
    facts: [W(cfg.scenes.facts), W(cfg.scenes.home)],
    home: [W(cfg.scenes.home), W(cfg.scenes.xi)],
    xi: [W(cfg.scenes.xi), W(cfg.scenes.weak)],
    weak: [W(cfg.scenes.weak), W(cfg.scenes.rating)],
    rating: [W(cfg.scenes.rating), W(cfg.scenes.cta)],
    cta: [W(cfg.scenes.cta), durationInFrames],
  } as const;
  const XI = cfg.xi.map((p) => ({ ...p, at: W(p.cue) }));

  const useK = (at: number, len = 8) => {
    const f = useCurrentFrame();
    return interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
  };
  const pop = (f: number, at: number) => (f >= at ? interpolate(f, [at, at + 5, at + 10], [1.25, 0.95, 1], clamp) : 1);

  const Background: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.bg[0]} 0%, ${C.bg[1]} 42%, ${C.bg[2]} 82%, ${C.bg[3]} 100%)`, overflow: "hidden" }}>
        <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 8px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 8px)" }} />
        <Img src={staticFile(cfg.logo)} style={{ position: "absolute", left: 140, top: 560, width: 800, height: 800, objectFit: "contain", opacity: 0.07 }} />
        <AbsoluteFill style={{ background: `linear-gradient(115deg, transparent 42%, ${GOLD}1A 50%, transparent 58%)`, transform: `translateX(${((f * 4) % 2400) - 1200}px)` }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 60% at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)" }} />
      </AbsoluteFill>
    );
  };

  const Header: React.FC = () => (
    <div style={{ position: "absolute", top: 230, left: 60, right: 120, display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 64, height: 64, borderRadius: 32, background: cfg.logoDark ? "#1B1446" : WHITE, display: "flex", alignItems: "center", justifyContent: "center", border: `3px solid ${GOLD}` }}>
        <Img src={staticFile(cfg.logo)} style={{ width: 50, height: 50, objectFit: "contain" }} />
      </div>
      <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: GOLD2, letterSpacing: 3 }}>IPL 2027 RATING · PART {cfg.part}</div>
      <div style={{ marginLeft: "auto", height: 72, width: 98, borderRadius: 16, overflow: "hidden", border: `2px solid ${GOLD}`, background: "#000", boxShadow: "0 6px 16px rgba(0,0,0,0.5)" }}>
        <Img src={staticFile(OD_LOGO)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
  );

  const Footer: React.FC = () => (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 56, display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
      <div style={{ height: 44, width: 60, borderRadius: 10, overflow: "hidden", border: `2px solid ${GOLD}`, background: "#000" }}>
        <Img src={staticFile(OD_LOGO)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 600, fontSize: 26, color: "rgba(255,255,255,0.85)", letterSpacing: 1 }}>@odds._.decoded</span>
    </div>
  );

  const Emoji: React.FC<{ name: string; size: number; at?: number; still?: boolean }> = ({ name, size, at, still }) => {
    const f = useCurrentFrame();
    const a = at ?? 0;
    const k = at === undefined ? 1 : interpolate(f, [a, a + 5, a + 9], [0, 1.3, 1], clamp);
    const wob = still ? 0 : Math.sin((f + size) / 7) * 6;
    return <Img src={staticFile(`emoji/${name}.png`)} style={{ width: size, height: size, verticalAlign: "middle", display: "inline-block",
      transform: `scale(${k}) rotate(${wob}deg)`, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.45))" }} />;
  };

  const Big: React.FC<{ at: number; size: number; color?: string; children: React.ReactNode; top: number; emoji?: string }> = ({ at, size, color = WHITE, children, top, emoji }) => {
    const f = useCurrentFrame();
    const k = useK(at, 8);
    const sc = f >= at ? interpolate(f, [at, at + 5, at + 10], [1.18, 0.97, 1], clamp) : 1;
    const fill = color === WHITE ? `linear-gradient(180deg, #FFFFFF 30%, ${GOLD2} 100%)`
      : color === RED ? `linear-gradient(180deg, #FFB3B8 0%, ${RED} 60%)`
      : `linear-gradient(180deg, #FFFFFF 0%, ${GOLD2} 45%, ${GOLD} 100%)`;
    return (
      <div data-el="title" data-kind="content" style={{ position: "absolute", top, left: 60, right: 120, display: "flex", justifyContent: "center", alignItems: "center", gap: size * 0.12,
        opacity: k, transform: `translateX(${(1 - k) * -60}px) skewX(${(1 - k) * -12}deg) scale(${sc})` }}>
        <span style={{ ...HEAD, fontSize: size, lineHeight: 1.02, textTransform: "uppercase", background: fill, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          filter: `drop-shadow(0 4px 0 ${SHADE}) drop-shadow(0 10px 24px rgba(0,0,0,0.55))`, paddingRight: 8, whiteSpace: "nowrap" }}>{children}</span>
        {emoji ? <Emoji name={emoji} size={size * 0.9} at={at + 4} /> : null}
      </div>
    );
  };

  const Chip: React.FC<{ at: number; text: string; label: string; lost?: boolean }> = ({ at, text, label, lost }) => {
    const k = useK(at, 7);
    const f = useCurrentFrame();
    return (
      <div style={{ width: 170, height: 150, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
        background: k > 0.5 ? (lost ? "linear-gradient(180deg, #C9CED8, #8E96A6)" : `linear-gradient(180deg, ${GOLD2}, ${GOLD})`) : "rgba(255,255,255,0.03)",
        border: `3px solid ${k > 0.5 ? GOLD2 : "rgba(255,255,255,0.06)"}`, opacity: 0.25 + 0.75 * k, transform: `scale(${pop(f, at)})`,
        boxShadow: k > 0.5 ? `0 0 40px ${GOLD}88` : "none" }}>
        <div style={{ ...HEAD, fontSize: 50, color: DARK }}>{text}</div>
        <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 22, color: DARK }}><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Emoji name={lost ? "cross" : "trophy"} size={22} still />{label}</span></div>
      </div>
    );
  };

  type P = (typeof XI)[number];
  const PlayerCard: React.FC<{ p: P; i: number; left: number; top: number; live: boolean }> = ({ p, i, left, top, live }) => {
    const f = useCurrentFrame();
    const k = useK(p.at, 8);
    return (
      <div data-el="card" data-kind="content" style={{ position: "absolute", left, top, width: 210, transform: `scale(${f >= p.at ? interpolate(f, [p.at, p.at + 6, p.at + 11], [1.12, 0.97, 1], clamp) : 1})` }}>
        <div style={{ position: "relative", width: 210, height: 190, borderRadius: 20, overflow: "hidden", boxSizing: "border-box",
          border: `4px solid ${k > 0.5 ? (live ? GOLD2 : GOLD) : p.hold ? `${RED}99` : "rgba(255,255,255,0.12)"}`, background: "rgba(255,255,255,0.05)",
          boxShadow: live ? `0 0 36px ${GOLD}AA` : "0 12px 26px rgba(0,0,0,0.45)" }}>
          <Img src={staticFile(tile(p.n))} style={{ background: C.photoBg, objectPosition: "50% 0%", width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: k, filter: `saturate(${0.3 + 0.7 * k})` }} />
          {k < 0.5 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...HEAD, fontSize: p.hold ? 96 : 64,
            color: p.hold ? "rgba(255,120,130,0.75)" : "rgba(255,255,255,0.22)" }}>{p.hold ? "?" : p.imp ? "#12" : `#${i + 1}`}</div> : null}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(255,255,255,0.18), transparent 35%)" }} />
          <div style={{ position: "absolute", left: 8, top: 8, minWidth: 40, height: 40, padding: "0 8px", boxSizing: "border-box", borderRadius: 20, background: p.imp ? RED : DARK,
            border: `2px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: p.imp ? 16 : 22, color: WHITE }}>
            {p.imp ? "IMPACT" : i + 1}
          </div>
          {p.o && !p.c ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="plane" size={26} /></div> : null}
          {p.c ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: GOLD, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="crown" size={28} still /></div> : null}
          {p.c && p.o ? <div style={{ position: "absolute", right: 52, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="plane" size={26} /></div> : null}
          {p.wk && !p.c && !p.o ? <div style={{ position: "absolute", right: 8, top: 8, width: 40, height: 40, borderRadius: 20, background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", opacity: k }}><Emoji name="gloves" size={28} still /></div> : null}
        </div>
        <div style={{ marginTop: 8, textAlign: "center", opacity: 0.25 + 0.75 * k }}>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 19, color: WHITE, lineHeight: 1.05, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: -0.3 }}>{k > 0.5 ? p.name : "\u00a0"}</div>
          <div style={{ display: "inline-block", marginTop: 5, padding: "3px 12px", borderRadius: 12, background: p.wk ? GOLD : "rgba(255,255,255,0.14)", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 16,
            color: p.wk ? DARK : GOLD2, letterSpacing: 1, opacity: k, whiteSpace: "nowrap" }}>{p.role}{p.c ? " · CAPTAIN" : ""}</div>
        </div>
      </div>
    );
  };

  /* ---------------------------------------------------------------- scenes */
  const H = cfg.hook;
  const Hook: React.FC = () => {
    const f = useCurrentFrame();
    const kc = useK(-6, 8);
    const kn = useK(Math.max(W(H.bigCue) - 4, -4), 6);
    const k2 = useK(W(H.line2Cue), 8);
    const aAt = W(H.aCue), bAt = W(H.bCue), loopAt = W(H.loopCue);
    const loop1 = useK(aAt - 4, 7);
    const loop2 = useK(loopAt, 8);
    const loopSub = useK(W(H.loop2Cue), 6);
    const up = interpolate(f, [aAt - 4, aAt + 6], [0, 1], { ...clamp, easing: ease });
    const choice = (at: number, emoji: string, label: string, tilt: number) => {
      const k = interpolate(f, [at, at + 5, at + 9], [0, 1.15, 1], clamp);
      return (
        <div data-el="card" data-kind="content" style={{ width: 400, height: 210, borderRadius: 28, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
          background: PANEL, border: `4px solid ${GOLD}`, transform: `scale(${k}) rotate(${tilt}deg)`, boxShadow: `0 0 40px ${GOLD}55` }}>
          <Emoji name={emoji} size={88} />
          <div style={{ ...HEAD, fontSize: 38, color: WHITE, lineHeight: 1, whiteSpace: "nowrap" }}>{label}</div>
        </div>
      );
    };
    return (
      <>
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 330, left: 60, width: 900, boxSizing: "border-box", borderRadius: 30, padding: "22px 26px", background: PANEL,
          border: `4px solid ${GOLD}`, opacity: kc, transform: `translateY(${(1 - kc) * 40}px) scale(${1 - 0.12 * up})`, transformOrigin: "50% 0%", display: "flex", gap: 22, alignItems: "center" }}>
          {H.photo ? (
            <div style={{ width: 230, height: 250, borderRadius: 22, overflow: "hidden", border: `4px solid ${GOLD2}`, flexShrink: 0, opacity: kn, transform: `scale(${pop(f, W(H.bigCue))})` }}>
              <Img src={staticFile(tile(H.photo))} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", background: C.photoBg, display: "block" }} />
            </div>
          ) : null}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: GOLD2, letterSpacing: 1, whiteSpace: "nowrap" }}>{H.label}</div>
              <Emoji name={H.bigEmoji ?? "money-wings"} size={54} still />
            </div>
            <div style={{ ...HEAD, fontSize: H.photo ? 118 : 132, color: GOLD2, lineHeight: 1, textShadow: `0 0 34px ${GOLD}88`, opacity: kn, transform: `translateY(${(1 - kn) * 24}px)`, whiteSpace: "nowrap" }}>{H.big}</div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, opacity: kn, whiteSpace: "nowrap" }}>{H.sub}</div>
            <div style={{ marginTop: 6, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: "#FF8A9A", opacity: k2, transform: `translateX(${(1 - k2) * -30}px)`, whiteSpace: "nowrap" }}>{H.line2}</div>
          </div>
        </div>
        <div style={{ position: "absolute", top: 760, left: 60, width: 900, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: loop1 }}>
          {choice(aAt, H.aEmoji, H.a, -3)}
          <div style={{ ...HEAD, fontSize: 56, color: GOLD2 }}>{H.join ?? "YA"}</div>
          {choice(bAt, H.bEmoji, H.b, 3)}
        </div>
        <div style={{ position: "absolute", top: 1060, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: loop2, transform: `translateY(${(1 - loop2) * 30}px)` }}>
          <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 34px", borderRadius: 26, background: SHADE, border: `3px solid ${RED}`,
            boxShadow: `0 0 ${30 + 20 * Math.sin(f / 4)}px ${RED}AA` }}>
            <Emoji name={H.loopEmoji ?? "eyes"} size={64} />
            <div>
              <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, lineHeight: 1.05 }}>{H.loopTitle ?? "END TAK RUKNA..."}</div>
              <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 30, color: "#FF8A9A", opacity: loopSub }}>{H.loopSub ?? "1 KAMZORI jo sabko nahi dikh rahi"}</div>
            </div>
          </div>
        </div>
      </>
    );
  };


  /** Alternative first slide: team logo, giant number, two player photos side by side. */
  const DuoHook: React.FC = () => {
    const f = useCurrentFrame();
    const D = H.duo!;
    const kl = useK(-6, 8);
    const bigAt = W(H.bigCue), l2At = W(H.line2Cue), aAt = W(H.aCue), bAt = W(H.bCue), loopAt = W(H.loopCue);
    const kz = useK(bigAt + 8, 6), k2 = useK(l2At, 8), kp = useK(loopAt, 8), kps = useK(W(H.loop2Cue), 6);
    const card = (p: typeof D.a, at: number, left: number, tilt: number) => {
      if (f < at - 2) return null;
      const k = interpolate(f, [at - 2, at + 4, at + 9], [0, 1.12, 1], clamp);
      return (
        <div data-el="card" data-kind="content" style={{ position: "absolute", top: 830, left, width: 390, height: 420, borderRadius: 28, overflow: "hidden", border: `5px solid ${GOLD2}`,
          background: C.photoBg, transform: `scale(${k}) rotate(${tilt}deg)`, boxShadow: `0 0 50px ${GOLD}88` }}>
          <Img src={staticFile(tile(p.n))} style={{ position: "absolute", left: 0, top: 30, width: "100%", height: 330, objectFit: "cover", objectPosition: "50% 0%" }} />
          <div style={{ position: "absolute", top: 12, left: 12, right: 12, display: "flex", justifyContent: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 16, background: GOLD, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: WHITE, whiteSpace: "nowrap" }}>
              <Emoji name={p.emoji} size={34} still />{p.tag}
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 80, background: SHADE, display: "flex", alignItems: "center", justifyContent: "center", ...HEAD, fontSize: 44, color: WHITE, whiteSpace: "nowrap" }}>{p.name}</div>
        </div>
      );
    };
    return (
      <>
        <div style={{ position: "absolute", top: 305, left: 60, width: 900, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: kl, transform: `translateY(${(1 - kl) * -30}px)` }}>
          <div style={{ width: 130, height: 130, borderRadius: 65, background: cfg.logoDark ? "#1B1446" : WHITE, border: `5px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${GOLD}AA` }}>
            <Img src={staticFile(cfg.logo)} style={{ width: 100, height: 100, objectFit: "contain" }} />
          </div>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2, lineHeight: 1.1 }}>{H.label.split(" · ").map((x, i) => <div key={i}>{x}</div>)}</div>
        </div>
        <div data-el="headline" data-kind="content" style={{ position: "absolute", top: 450, left: 60, width: 900, textAlign: "center", ...HEAD, fontSize: 200, lineHeight: 1, color: GOLD2, textShadow: `0 0 50px ${GOLD}, 0 10px 0 #000`,
          opacity: f >= bigAt - 3 ? 1 : 0, transform: `scale(${pop(f, bigAt)})` }}>{H.big}</div>
        <div style={{ position: "absolute", top: 655, left: 60, width: 900, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: kz, transform: `scale(${pop(f, bigAt + 8)})` }}>
          <Emoji name={H.bigEmoji ?? "trophy"} size={78} still />
          <span style={{ ...HEAD, fontSize: 80, color: RED, textShadow: "0 6px 0 #000" }}>{D.zero}</span>
        </div>
        <div style={{ position: "absolute", top: 750, left: 60, width: 900, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: WHITE, opacity: k2 * (f >= aAt - 2 ? 0 : 1), transform: `translateY(${(1 - k2) * 20}px)` }}>{H.line2}</div>
        {card(D.a, aAt, 60, -3)}
        {f >= bAt - 2 ? <div style={{ position: "absolute", top: 980, left: 445, width: 110, textAlign: "center", ...HEAD, fontSize: 110, color: GOLD2, textShadow: `0 0 30px ${GOLD}` }}>+</div> : null}
        {card(D.b, bAt, 550, 3)}
        <div style={{ position: "absolute", top: 1275, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: kp, transform: `translateY(${(1 - kp) * 30}px)` }}>
          <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 28px", borderRadius: 24, background: SHADE, border: `3px solid ${RED}`, boxShadow: `0 0 ${30 + 20 * Math.sin(f / 4)}px ${RED}AA` }}>
            <Emoji name={H.loopEmoji ?? "fire"} size={56} />
            <div>
              <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: WHITE, lineHeight: 1.05 }}>{H.loopTitle}</div>
              <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 28, color: "#FF8A9A", opacity: kps }}>{H.loopSub}</div>
            </div>
          </div>
        </div>
      </>
    );
  };

  const F = cfg.facts;
  const Facts: React.FC = () => {
    const f = useCurrentFrame();
    const winsAt = W(F.winsCue), badgeAt = W(F.badgeCue);
    const kw = useK(winsAt - 10, 9);
    const kb = useK(F.bad ? W(F.bad.cue) : 99999, 8);
    return (
      <>
        <Big at={S.facts[0]} size={86} color={GOLD} top={320}>{F.title}</Big>
        <div style={{ position: "absolute", top: 450, left: 60, width: 900, display: "flex", justifyContent: "center", gap: 30 }}>
          {F.chips.map((c) => <Chip key={c.text + c.label} at={W(c.cue)} text={c.text} label={c.label} lost={c.lost} />)}
        </div>
        <div style={{ position: "absolute", top: 625, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2,
          opacity: useK(W(F.taglineCue), 8) }}>{F.tagline}</div>
        <div style={{ position: "absolute", top: 720, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: kw, transform: `translateY(${(1 - kw) * 30}px)` }}>
          <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 26, padding: "20px 36px", borderRadius: 26, background: PANEL, border: `3px solid ${GOLD}` }}>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 36, color: GOLD2 }}>IPL 2026</div>
            <div style={{ ...HEAD, fontSize: 70, color: WHITE, transform: `scale(${pop(f, winsAt)})` }}>{f >= winsAt ? F.wins : "?"}<span style={{ fontSize: 40, color: "rgba(255,255,255,0.7)" }}>/14 JEET</span></div>
            <div style={{ padding: "6px 16px", borderRadius: 14, background: GOLD, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: DARK, transform: `scale(${pop(f, badgeAt)})`, opacity: useK(badgeAt, 5), whiteSpace: "nowrap" }}>{F.badge}</div>
          </div>
        </div>
        {F.bad ? (
          <div style={{ position: "absolute", top: 900, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: kb, transform: `scale(${pop(f, W(F.bad.cue))})` }}>
            <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 36px", borderRadius: 30, background: RED, boxShadow: `0 0 50px ${RED}88` }}>
              <Emoji name="cross" size={90} />
              <div>
                <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: WHITE, letterSpacing: 1 }}>{F.bad.top}</div>
                <div style={{ ...HEAD, fontSize: 72, color: WHITE, lineHeight: 0.95, whiteSpace: "nowrap" }}>{F.bad.big}</div>
              </div>
            </div>
          </div>
        ) : null}
      </>
    );
  };

  const Home: React.FC = () => {
    const long = Math.max(cfg.home.lines[0].length, cfg.home.lines[1].length);
    const size = long > 12 ? (long > 16 ? 92 : 110) : 130;
    return (
      <>
        <div style={{ position: "absolute", top: 560, left: 0, right: 60, display: "flex", justifyContent: "center" }}><Emoji name="stadium" size={150} at={S.home[0]} /></div>
        <Big at={S.home[0]} size={46} color={GOLD} top={750}>GHAR</Big>
        <Big at={W(cfg.home.cues[0])} size={size} top={810}>{cfg.home.lines[0]}</Big>
        <Big at={W(cfg.home.cues[1])} size={size} color={GOLD} top={810 + size * 1.08}>{cfg.home.lines[1]}</Big>
      </>
    );
  };

  const secAt = cfg.sections.map((s) => ({ label: s.label, at: W(s.cue) }));
  const XIScene: React.FC = () => {
    const f = useCurrentFrame();
    const overseas = XI.filter((p) => p.o && f >= p.at).length;
    const section = [...secAt].reverse().find((s) => f >= s.at)?.label ?? secAt[0].label;
    const lastNamed = XI.filter((p) => f >= p.at).sort((a, b) => b.at - a.at)[0];
    return (
      <>
        <div style={{ position: "absolute", top: 320, left: 60, width: 900, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ ...HEAD, fontSize: 64, color: WHITE, lineHeight: 1 }}>PLAYING XII</div>
            <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 28, color: GOLD2, letterSpacing: 3, marginTop: 6 }}>{section}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 40, background: PANEL, border: `3px solid ${GOLD}` }}>
            <Emoji name="plane" size={34} still />
            <span style={{ ...HEAD, fontSize: 46, color: WHITE }}>{overseas}/4</span>
          </div>
        </div>
        {XI.map((p, i) => (
          <PlayerCard key={p.name} p={p} i={i} left={60 + (i % 4) * 230} top={430 + Math.floor(i / 4) * 290} live={lastNamed === p && f < p.at + 30} />
        ))}
      </>
    );
  };

  const Wk = cfg.weak;
  const Weak: React.FC = () => {
    const f = useCurrentFrame();
    const mid = W(Wk.titleCue);
    const doomAt = W(Wk.doomCue);
    const doom = useK(doomAt, 8);
    const ppl = Wk.people.map((p) => ({ ...p, at: W(p.cue) }));
    const k0 = useK(ppl[0].at, 6), k1 = useK(ppl[1].at, 6);
    const ks = [k0, k1];
    return (
      <>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.35), rgba(0,0,0,0.85))", opacity: useK(S.weak[0], 10) }} />
        <Big at={S.weak[0]} size={70} color={RED} top={320}>LEKIN... WO KAMZORI?</Big>
        <div style={{ position: "absolute", top: 430, left: 0, right: 60, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: useK(mid, 5),
          transform: `scale(${pop(f, mid)}) rotate(${f >= mid ? Math.sin(f / 3) * 1.5 : 0}deg)` }}>
          <Emoji name="bandage" size={100} />
          <span style={{ ...HEAD, fontSize: Wk.title.length > 10 ? 112 : 124, lineHeight: 1, color: RED, textShadow: `0 0 50px ${RED}, 0 8px 0 #000`, whiteSpace: "nowrap" }}>{Wk.title}</span>
        </div>
        <div style={{ position: "absolute", top: 640, left: 60, width: 900, display: "flex", justifyContent: "center", gap: 60 }}>
          {ppl.map((p, j) => (
            <div key={p.name} data-el="card" data-kind="content" style={{ textAlign: "center", width: 320, opacity: ks[j], transform: `scale(${pop(f, p.at)})` }}>
              <Img src={staticFile(tile(p.n))} style={{ background: C.photoBg, objectPosition: "50% 0%", width: 280, height: 300, objectFit: "cover", borderRadius: 24, border: `5px solid ${RED}`, display: "block", margin: "0 auto",
                filter: f >= doomAt ? "grayscale(0.5) brightness(0.85)" : "none" }} />
              <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 30, color: WHITE, marginTop: 8, whiteSpace: "nowrap" }}>{p.name}</div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", top: 1110, left: 60, right: 120, display: "flex", justifyContent: "center", opacity: doom, transform: `translateY(${(1 - doom) * 30}px)` }}>
          <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 28px", borderRadius: 22, background: RED, boxShadow: `0 0 40px ${RED}` }}>
            <Emoji name="think" size={54} />
            <span style={{ ...HEAD, fontSize: Wk.doom.length > 32 ? 36 : 42, color: WHITE, whiteSpace: "nowrap" }}>{Wk.doom}</span>
          </div>
        </div>
      </>
    );
  };

  const R = cfg.rating;
  const rows = R.rows.map(([lab, v, cue, em]) => ({ lab, v, at: W(cue), em }));
  const Row: React.FC<{ lab: string; v: number; at: number; em: string }> = ({ lab, v, at, em }) => {
    const f = useCurrentFrame();
    const k = useK(at - 6, 12);
    const kk = useK(at - 8, 6);
    const red = v < 8;
    return (
      <div data-el="card" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 16, opacity: 0.25 + 0.75 * kk }}>
        <Emoji name={em} size={54} still />
        <div style={{ width: 250, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: WHITE, whiteSpace: "nowrap" }}>{lab}</div>
        <div style={{ flex: 1, height: 44, borderRadius: 22, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
          <div style={{ width: `${k * v * 10}%`, height: "100%", borderRadius: 22, background: red ? `linear-gradient(90deg, #7A0B1B, ${RED})` : `linear-gradient(90deg, ${GOLD}, ${GOLD2})` }} />
        </div>
        <div style={{ width: 86, textAlign: "right", ...HEAD, fontSize: 60, color: red ? "#FF8A9A" : GOLD2, transform: `scale(${pop(f, at)})`, transformOrigin: "100% 50%" }}>{f >= at ? v : ""}</div>
      </div>
    );
  };
  const Rating: React.FC = () => {
    const f = useCurrentFrame();
    const hit = W(R.hitCue);
    const pre = useK(W(R.preCue), 6);
    const k8 = f >= hit ? interpolate(f, [hit, hit + 5, hit + 11], [2.2, 0.92, 1], clamp) : 0;
    const ko = useK(hit, 8);
    return (
      <>
        <Big at={S.rating[0]} size={66} color={GOLD} top={320}>HUMARI RATING</Big>
        <div style={{ position: "absolute", top: 430, left: 60, width: 900, display: "flex", flexDirection: "column", gap: 22 }}>
          {rows.map((r) => <Row key={r.lab} {...r} />)}
        </div>
        <div style={{ position: "absolute", top: 790, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: WHITE, opacity: pre, letterSpacing: 2 }}>OVERALL...</div>
        <div style={{ position: "absolute", top: 830, left: 0, right: 60, textAlign: "center", transform: `scale(${k8}) rotate(-4deg)`, opacity: f >= hit ? 1 : 0 }}>
          <span style={{ ...HEAD, fontSize: 330, lineHeight: 1, background: `linear-gradient(180deg, #FFFFFF, ${GOLD2} 45%, ${GOLD})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
            filter: `drop-shadow(0 0 40px ${GOLD}) drop-shadow(0 6px 0 ${SHADE})` }}>{R.overall}</span>
          <span style={{ ...HEAD, fontSize: 130, color: WHITE }}>/10</span>
        </div>
        <div style={{ position: "absolute", top: 1240, left: 60, right: 120, textAlign: "center", fontFamily: MONT, fontStyle: "italic", fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.7)", letterSpacing: 2, opacity: ko }}>OUR RATING · OPINION</div>
      </>
    );
  };

  const Q = cfg.cta;
  const Cta: React.FC = () => {
    const f = useCurrentFrame();
    const q1 = useK(S.cta[0] - 7, 8);
    const ask = W(Q.askCue), pill = W(Q.pillCue), baaki = W(Q.baakiCue), follow = W(Q.followCue);
    const kp = useK(pill, 5), kf = useK(baaki, 6);
    const opt = (at: number, tag: string, emoji: string, label: string) => (
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 30px", borderRadius: 22, background: f >= at ? `${GOLD}29` : "rgba(255,255,255,0.05)",
        border: `4px solid ${f >= at ? GOLD : DIM}`, transform: `scale(${pop(f, at)})` }}>
        <Emoji name={tag} size={44} still />
        <span style={{ ...HEAD, fontSize: 62, color: WHITE }}>{label}</span>
        <Emoji name={emoji} size={56} />
      </div>
    );
    return (
      <>
        <Big at={S.cta[0] - 7} size={92} top={330} emoji="speech">AB TUM BATAO</Big>
        <div data-el="card" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top: 470, boxSizing: "border-box", borderRadius: 26, padding: "26px 26px", background: PANEL,
          border: `4px solid ${GOLD}`, opacity: q1, transform: `translateY(${(1 - q1) * 30}px)`, textAlign: "center" }}>
          <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: GOLD2 }}>{Q.top}</div>
          <div style={{ ...HEAD, fontSize: Q.big.length > 14 ? 72 : 88, color: WHITE, lineHeight: 1.05, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, whiteSpace: "nowrap" }}>{Q.big} <Emoji name={Q.emoji} size={80} /></div>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 22 }}>
            {opt(ask, "btn-a", Q.aEmoji, Q.a)}
            {opt(ask + 8, "btn-b", Q.bEmoji, Q.b)}
          </div>
        </div>
        <div style={{ position: "absolute", top: 1000, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, pill)})`, opacity: kp }}>
          <div data-el="pill" data-kind="content" style={{ padding: "16px 30px", borderRadius: 999, background: WHITE, fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 34, color: DARK, display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap" }}>
            COMMENT MEIN APNI PLAYING 11 LIKHO <Emoji name="write" size={44} />
          </div>
        </div>
        <div style={{ position: "absolute", top: 1130, left: 60, right: 120, display: "flex", justifyContent: "center", transform: `scale(${pop(f, follow)})`, opacity: kf }}>
          <div data-el="pill" data-kind="content" style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 26px", borderRadius: 24, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`,
            boxShadow: f >= follow ? `0 0 ${36 + 18 * Math.sin(f / 4)}px ${GOLD}` : "none" }}>
            <Emoji name="bell" size={56} />
            <div style={{ textAlign: "left" }}>
              <div style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 26, color: DARK, letterSpacing: 1, whiteSpace: "nowrap" }}>{Q.follow1}</div>
              <div style={{ ...HEAD, fontSize: 52, color: DARK, lineHeight: 1, whiteSpace: "nowrap" }}>FOLLOW @ODDS._.DECODED</div>
            </div>
          </div>
        </div>
      </>
    );
  };

  const Caption: React.FC = () => {
    const f = useCurrentFrame();
    const s = f / 30;
    let cur = -1;
    for (let i = 0; i < words.length; i++) { if (words[i].start <= s) cur = i; else break; }
    if (cur < 0 || s > words[words.length - 1].end + 0.4) return null;
    const s0 = Math.floor(cur / 3) * 3;
    const chunk = words.slice(s0, s0 + 3);
    return (
      <div data-kind="caption" style={{ position: "absolute", top: 1440, left: 60, right: 120, display: "flex", justifyContent: "center", gap: 10, whiteSpace: "nowrap", zIndex: 50 }}>
        {chunk.map((x, i) => {
          const on = s0 + i === cur;
          const said = s0 + i <= cur;
          const key = cfg.keywords.test(x.word.replace(/[^\w.-]/g, "").replace(/\.+$/, ""));
          const st = Math.round(words[s0 + i].start * 30);
          const sc = on ? interpolate(f, [st, st + 3, st + 6], [0.85, 1.12, 1.04], clamp) : 1;
          return (
            <span key={i} style={{ fontFamily: MONT, fontStyle: "italic", fontWeight: 900, fontSize: 46, textTransform: "uppercase", padding: "2px 12px", borderRadius: 12,
              color: on ? DARK : key ? GOLD2 : WHITE, background: on ? `linear-gradient(180deg, ${GOLD2}, ${GOLD})` : "transparent", opacity: said ? 1 : 0.45,
              transform: `scale(${sc}) rotate(${on ? -2 : 0}deg)`, WebkitTextStroke: on ? "0px" : `2px ${SHADE}`,
              textShadow: on ? "none" : `0 4px 0 ${SHADE}, 0 8px 18px rgba(0,0,0,0.6)`, boxShadow: on ? "0 8px 20px rgba(0,0,0,0.45)" : "none" }}>
              {x.word.replace(/[,!?:]+$/, "").replace(/\.+$/, "")}
            </span>
          );
        })}
      </div>
    );
  };

  const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
    <ReelFrame brand={brand} audio={audio} debugSafeZones={debugSafeZones} probe={probe}>
      <Background />
      <Header />
      <Footer />
      <MusicBed src="music/anthem-rcb.wav" volume={0.19} total={durationInFrames} />
      <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
        {H.duo ? <DuoHook /> : <Hook />}
        <Sfx at={0} name="impact" />
        <Sfx at={W(H.bigCue)} name="boom" />
        <Sfx at={W(H.line2Cue)} name="whoosh" />
        <Sfx at={W(H.aCue)} name="pop" />
        <Sfx at={W(H.bCue)} name="pop" />
        <Sfx at={W(H.loopCue)} name="glitch" />
      </SceneBlock>
      <SceneBlock name="facts" from={S.facts[0]} to={S.facts[1]}>
        <Facts />
        <Sfx at={S.facts[0]} name="whoosh" />
        {cfg.facts.chips.map((c, i) => <Sfx key={i} at={W(c.cue)} name="ding" />)}
        <Sfx at={W(F.winsCue)} name="click" />
        {F.bad ? <Sfx at={W(F.bad.cue)} name="boom" /> : null}
      </SceneBlock>
      <SceneBlock name="home" from={S.home[0]} to={S.home[1]}>
        <Home />
        <Sfx at={S.home[0]} name="whoosh" />
      </SceneBlock>
      <SceneBlock name="xi" from={S.xi[0]} to={S.xi[1]}>
        <XIScene />
        {XI.filter((p) => !p.hold).map((p) => <Sfx key={p.name} at={p.at} name="click" />)}
      </SceneBlock>
      <SceneBlock name="weak" from={S.weak[0]} to={S.weak[1]}>
        <Weak />
        <Sfx at={S.weak[0]} name="glitch" />
        <Sfx at={W(Wk.titleCue)} name="impact" />
        {Wk.people.map((p, i) => <Sfx key={i} at={W(p.cue)} name="click" />)}
        <Sfx at={W(Wk.doomCue)} name="glitch" />
      </SceneBlock>
      <SceneBlock name="rating" from={S.rating[0]} to={S.rating[1]}>
        <Rating />
        {rows.map((r) => <Sfx key={r.lab} at={r.at} name="click" />)}
        <Sfx at={W(R.hitCue)} name="boom" />
      </SceneBlock>
      <SceneBlock name="cta" from={S.cta[0]} to={S.cta[1]}>
        <Cta />
        <Sfx at={S.cta[0]} name="pop" />
        <Sfx at={W(Q.askCue)} name="pop" />
        <Sfx at={W(Q.pillCue)} name="ding" />
        <Sfx at={W(Q.followCue)} name="ding" />
      </SceneBlock>
      <Caption />
    </ReelFrame>
  );
  return { Reel, durationInFrames, t };
};
