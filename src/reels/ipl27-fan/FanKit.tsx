// Fan-banter kit for the IPL 2027 rating reels (Odds Decoded), v2 scripts of 27 Dec 2026.
// Every team gets its own look (theme): background, fonts, photo frame, XI layout, rating style and
// captions all change with the theme, so no two reels look the same. All timings come from cue words.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { timing, type Word } from "../../timing";

export type Cue = [string, number?];
export type Shape = "circle" | "card" | "polaroid" | "hex" | "led" | "raw";
export type Theme = {
  part: number; short: string; logo: string; tiles: string;
  ink: string; accent: string; accent2: string; dark: string; paper: string;
  display: string; displayWeight?: number; displayItalic?: boolean; body: string; hand?: string;
  shape: Shape; photoBg: string;
  caption: "chat" | "news" | "film" | "hazard" | "led";
  header: "chat" | "news" | "film" | "hazard" | "led";
};
export type P = { name: string; role: string; n: number; cue: Cue; c?: boolean; wk?: boolean; imp?: boolean; hold?: boolean };

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
export const emoji = (n: string) => staticFile(`emoji/${n}.png`);

export const fan = (words: Word[], T: Theme) => {
  const t = timing(words);
  const W = (c: Cue) => t.atText(c[0], 0, c[1] ?? 0);
  const durationInFrames = t.duration(1.0);
  const tile = (n: number) => staticFile(`${T.tiles}/${String(n).padStart(2, "0")}.png`);

  const k = (f: number, at: number, len = 8) => interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: ease });
  const pop = (f: number, at: number) => (f >= at ? interpolate(f, [at, at + 5, at + 10], [1.25, 0.94, 1], clamp) : 0);

  type InProps = { at: number; x: number; y: number; w?: number; from?: "up" | "down" | "left" | "right" | "zoom" | "stamp" | "fade"; rot?: number; style?: React.CSSProperties; children: React.ReactNode; center?: boolean; out?: number };
  /** Absolutely placed block with an entrance. */
  const In: React.FC<InProps> = ({ at, x, y, w, from = "up", rot = 0, style, children, center = true, out }) => {
    const f = useCurrentFrame();
    const v = at <= 0 ? 1 : k(f, at, from === "stamp" ? 6 : 9);
    const gone = out !== undefined ? 1 - k(f, out, 6) : 1;
    let tr = "";
    if (from === "up") tr = `translateY(${(1 - v) * 80}px)`;
    if (from === "down") tr = `translateY(${(v - 1) * 80}px)`;
    if (from === "left") tr = `translateX(${(v - 1) * 300}px)`;
    if (from === "right") tr = `translateX(${(1 - v) * 300}px)`;
    if (from === "zoom") tr = `scale(${at <= 0 ? 1 : pop(f, at)})`;
    if (from === "stamp") tr = `scale(${at <= 0 ? 1 : f >= at ? interpolate(f, [at, at + 6], [2.4, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) }) : 0})`;
    return (
      <div data-el={`in-${at}-${y}`} data-kind="content" style={{ position: "absolute", left: center && w ? x - w / 2 : x, top: y, width: w, opacity: v * gone, transform: `${tr} rotate(${rot}deg)`, transformOrigin: "center", ...style }}>
        {children}
      </div>
    );
  };

  const Txt: React.FC<{ s: number; c?: string; style?: React.CSSProperties; children: React.ReactNode; font?: string }> = ({ s, c = T.ink, style, children, font }) => (
    <div style={{ fontFamily: font ?? T.display, fontWeight: T.displayWeight ?? 900, fontStyle: T.displayItalic ? "italic" : "normal", fontSize: s, color: c, lineHeight: 1.0, textAlign: "center", ...style }}>{children}</div>
  );

  const Emo: React.FC<{ n: string; s: number; style?: React.CSSProperties }> = ({ n, s, style }) => <Img src={emoji(n)} style={{ width: s, height: s, verticalAlign: "middle", ...style }} />;

  /** A player photo in the theme's frame. */
  const Photo: React.FC<{ n: number; s: number; shape?: Shape; q?: boolean; ring?: string; dim?: boolean }> = ({ n, s, shape = T.shape, q, ring = T.accent, dim }) => {
    const img = q ? (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.display, fontWeight: 900, fontSize: s * 0.5, color: T.accent }}>?</div>
    ) : (
      <Img src={tile(n)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", filter: dim ? "grayscale(1) brightness(0.6)" : "none" }} />
    );
    if (shape === "raw")
      return <div style={{ width: s * 0.865, height: s, borderRadius: 14, overflow: "hidden", boxShadow: "0 10px 26px rgba(0,0,0,0.45)", background: T.photoBg }}>{q ? img : <Img src={tile(n)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: dim ? "grayscale(1) brightness(0.6)" : "none" }} />}</div>;
    if (shape === "circle")
      return <div style={{ width: s, height: s, borderRadius: "50%", overflow: "hidden", border: `${Math.max(4, s * 0.035)}px solid ${ring}`, background: T.photoBg, boxShadow: "0 10px 28px rgba(0,0,0,0.5)" }}>{img}</div>;
    if (shape === "hex")
      return (
        <div style={{ width: s, height: s * 1.0, clipPath: "polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%)", background: ring, padding: 6 }}>
          <div style={{ width: "100%", height: "100%", clipPath: "polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%)", background: T.photoBg }}>{img}</div>
        </div>
      );
    if (shape === "polaroid")
      return (
        <div style={{ width: s, background: "#FBF6EA", padding: `${s * 0.06}px ${s * 0.06}px ${s * 0.2}px`, boxShadow: "0 12px 26px rgba(0,0,0,0.45)" }}>
          <div style={{ width: "100%", height: s * 0.95, background: T.photoBg, overflow: "hidden" }}>{img}</div>
        </div>
      );
    if (shape === "led")
      return <div style={{ width: s, height: s, background: T.photoBg, border: `3px solid ${ring}`, borderRadius: 10, overflow: "hidden", boxShadow: `0 0 18px ${ring}88` }}>{img}</div>;
    return <div style={{ width: s, height: s * 1.08, background: T.photoBg, overflow: "hidden", border: `5px solid ${T.dark}`, boxShadow: "0 8px 20px rgba(0,0,0,0.35)" }}>{img}</div>;
  };

  /** Header band with part number, team logo and the Odds Decoded mark. */
  const Header: React.FC = () => {
    const style: Record<Theme["header"], React.CSSProperties> = {
      chat: { background: "rgba(0,0,0,0.35)", borderRadius: 999, border: `2px solid ${T.accent}66` },
      news: { background: T.dark, borderRadius: 0 },
      film: { background: "rgba(20,10,0,0.55)", borderRadius: 8, border: `2px dashed ${T.accent2}` },
      hazard: { background: "repeating-linear-gradient(135deg, #111 0 26px, " + T.accent + " 26px 52px)", borderRadius: 6 },
      led: { background: "#050505", borderRadius: 10, border: `3px solid ${T.accent}`, boxShadow: `0 0 16px ${T.accent}66` },
    };
    const txtBg = T.header === "hazard" ? { background: "#111", padding: "2px 14px", borderRadius: 4 } : {};
    return (
      <div style={{ position: "absolute", left: 60, right: 120, top: 118, height: 92, display: "flex", alignItems: "center", gap: 18, padding: "0 22px", ...style[T.header] }}>
        <Img src={staticFile(T.logo)} style={{ height: 66, width: 66, objectFit: "contain" }} />
        <div style={{ flex: 1, fontFamily: T.header === "led" ? T.display : T.body, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: T.header === "news" ? T.paper : "#fff", ...txtBg }}>
          IPL 2027 RATING · PART {T.part}/10
        </div>
        <Img src={staticFile("brand/od-mark.png")} style={{ height: 62, width: 62, objectFit: "contain", borderRadius: 12 }} />
      </div>
    );
  };

  const FooterTag: React.FC = () => (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1468, display: "flex", justifyContent: "center", alignItems: "center", gap: 12, opacity: 0.85 }}>
      <Img src={staticFile("brand/od-mark.png")} style={{ height: 44, width: 44, borderRadius: 10 }} />
      <span style={{ fontFamily: T.body, fontWeight: 800, fontSize: 30, color: T.header === "news" ? T.dark : "#fff", letterSpacing: 1 }}>@odds._.decoded</span>
    </div>
  );

  /** Word captions, 3-5 words at a time, current word highlighted. */
  const Captions: React.FC<{ hideFrom?: number[][] }> = ({ hideFrom = [] }) => {
    const f = useCurrentFrame();
    const s = f / 30;
    if (hideFrom.some(([a, b]) => f >= a && f < b)) return null;
    const ws = t.words;
    let i = ws.findIndex((w) => w.start > s) - 1;
    if (i < -1) i = ws.length - 1;
    if (i < 0) return null;
    if (s > ws[i].end + 0.6) return null;
    const start = Math.floor(i / 4) * 4;
    const chunk = ws.slice(start, start + 4);
    const box: Record<Theme["caption"], React.CSSProperties> = {
      chat: { background: "rgba(255,255,255,0.96)", borderRadius: 30, padding: "14px 26px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)" },
      news: { background: T.paper, border: `4px solid ${T.dark}`, padding: "12px 24px" },
      film: { background: "rgba(25,12,0,0.72)", padding: "12px 26px", borderRadius: 6 },
      hazard: { background: "#0B0B0B", border: `4px solid ${T.accent}`, padding: "12px 24px", borderRadius: 4 },
      led: { background: "#000", border: `3px solid ${T.accent}66`, padding: "10px 24px", borderRadius: 10 },
    };
    const base = T.caption === "chat" || T.caption === "news" ? T.dark : "#fff";
    return (
      <div style={{ position: "absolute", left: 66, right: 126, top: 1300, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 14px", ...box[T.caption] }}>
          {chunk.map((w, j) => {
            const on = s >= w.start && (start + j + 1 >= ws.length || s < ws[start + j + 1].start);
            const said = s >= w.start;
            return (
              <span key={j} style={{ fontFamily: T.caption === "led" ? T.display : T.body, fontWeight: 900, fontSize: T.caption === "led" ? 58 : 48, textTransform: "uppercase",
                color: on ? (T.caption === "chat" || T.caption === "news" ? T.accent : T.accent) : base, opacity: said ? 1 : 0.4,
                transform: on ? "scale(1.08)" : "none", textShadow: T.caption === "led" && on ? `0 0 14px ${T.accent}` : "none" }}>
                {w.word.replace(/[,!?:.]+$/, "")}
              </span>
            );
          })}
        </div>
      </div>
    );
  };

  /** The XII board, five layouts. Held players show "?" until their reveal cue. */
  const Board: React.FC<{ xi: P[]; layout: "grid" | "news" | "polaroid" | "lineup" | "led"; sections?: { label: string; cue: Cue; y: number }[]; reveal?: Record<number, Cue> }> = ({ xi, layout, reveal = {} }) => {
    const f = useCurrentFrame();
    const items = xi.map((p) => ({ ...p, at: p.hold ? W(reveal[p.n] ?? p.cue) : W(p.cue) }));
    const tag = (p: P) => (p.c ? " (C)" : p.wk ? " (WK)" : p.imp ? " (IMP)" : "");
    if (layout === "lineup") {
      return (
        <div data-el="board" data-kind="content" style={{ position: "absolute", left: 70, right: 70, top: 250, display: "flex", flexDirection: "column", gap: 8 }}>
          {items.map((p, i) => {
            const v = k(f, p.at - 3, 7);
            const q = p.hold && f < p.at;
            return (
              <div key={i} style={{ height: 78, display: "flex", alignItems: "center", gap: 18, background: i < 7 ? "rgba(255,138,30,0.16)" : "rgba(255,255,255,0.07)", borderLeft: `10px solid ${i < 7 ? T.accent : "#666"}`,
                opacity: q ? 0.55 : 0.25 + 0.75 * v, transform: `translateX(${(1 - v) * 60}px)` }}>
                <div style={{ width: 70, textAlign: "center", fontFamily: T.display, fontSize: 44, color: T.accent }}>{i + 1}</div>
                <div style={{ width: 70, height: 70 }}><Photo n={p.n} s={70} q={q} shape="circle" /></div>
                <div style={{ flex: 1, fontFamily: T.body, fontWeight: 900, fontSize: 34, color: "#fff", textTransform: "uppercase" }}>{q ? "? ? ?" : p.name + tag(p)}</div>
                <div style={{ fontFamily: T.body, fontWeight: 700, fontSize: 24, color: T.accent2, paddingRight: 18 }}>{p.role}</div>
              </div>
            );
          })}
        </div>
      );
    }
    if (layout === "led") {
      return (
        <div data-el="board" data-kind="content" style={{ position: "absolute", left: 60, right: 60, top: 250, background: "#030303", border: `4px solid ${T.accent}`, borderRadius: 16, padding: 18, boxShadow: `0 0 30px ${T.accent}55`,
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {items.map((p, i) => {
            const on = f >= p.at - 2;
            const q = p.hold && f < p.at;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, height: 150, background: "#0D0D0D", borderRadius: 10, padding: 8, opacity: on || q ? 1 : 0.25 }}>
                <Photo n={p.n} s={130} q={q} shape="led" ring={on ? T.accent : "#333"} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: T.display, fontSize: 30, color: on ? T.accent : "#444", textShadow: on ? `0 0 10px ${T.accent}` : "none" }}>{String(i + 1).padStart(2, "0")}</div>
                  <div style={{ fontFamily: T.display, fontSize: 40, color: on ? "#FFE9C0" : "#444", lineHeight: 0.95, textTransform: "uppercase" }}>{q ? "???" : p.name + tag(p)}</div>
                </div>
              </div>
            );
          })}
        </div>
      );
    }
    const cols = layout === "polaroid" ? 3 : 4;
    const cell = layout === "news" ? 222 : layout === "polaroid" ? 236 : 228;
    return (
      <div data-el="board" data-kind="content" style={{ position: "absolute", left: 40, right: 40, top: layout === "news" ? 395 : layout === "grid" ? 340 : 250, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: layout === "polaroid" ? "10px 34px" : "14px 16px", padding: 0 }}>
        {items.map((p, i) => {
          const q = p.hold && f < p.at;
          const v = q ? 1 : k(f, p.at - 3, 7);
          const rot = layout === "polaroid" ? ((i * 37) % 9) - 4 : 0;
          return (
            <div key={i} style={{ width: cell * (cols === 4 ? 1.02 : 1), display: "flex", flexDirection: "column", alignItems: "center", opacity: 0.18 + 0.82 * v, transform: `scale(${0.85 + 0.15 * v}) rotate(${rot}deg)` }}>
              <Photo n={p.n} s={layout === "polaroid" ? 184 : layout === "news" ? 200 : 190} q={q} dim={layout === "news" && !q && f < p.at} />
              <div style={{ marginTop: layout === "polaroid" ? -38 : 8, fontFamily: layout === "polaroid" ? T.hand ?? T.body : T.body, fontWeight: 800, fontSize: layout === "polaroid" ? 30 : 26,
                color: layout === "news" || layout === "polaroid" ? T.dark : "#fff", textTransform: layout === "polaroid" ? "none" : "uppercase", textAlign: "center", lineHeight: 1.05, height: layout === "polaroid" ? 40 : 56 }}>
                {q ? "?" : p.name + tag(p)}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  /** Rating block, five styles. */
  const Rating: React.FC<{ rows: [string, number, Cue][]; overall: number; pre: Cue; hit: Cue; style: "poll" | "stamp" | "stars" | "hazard" | "led"; dy?: number; at0?: number }> = ({ rows, overall, pre, hit, style, dy = 0, at0 }) => {
    const f = useCurrentFrame();
    const hitAt = W(hit), preAt = W(pre);
    const label = style === "stamp" || style === "stars" ? T.dark : "#fff";
    return (
      <>
        <In at={at0 ?? W(rows[0][2]) - 20} x={540} y={250 + dy} w={960} from="down">
          <Txt s={92} c={style === "stamp" || style === "stars" ? T.dark : T.accent}>HUMARI RATING</Txt>
          <div style={{ fontFamily: T.body, fontWeight: 700, fontSize: 28, color: label, opacity: 0.7, textAlign: "center", marginTop: 8 }}>(humari raay)</div>
        </In>
        {rows.map(([lab, v, cue], i) => {
          const at = W(cue);
          const g = k(f, at - 4, 10);
          const y = 440 + dy + i * (dy ? 150 : 170);
          return (
            <div key={i} data-el={`rate-${i}`} data-kind="content" style={{ position: "absolute", left: 90, right: 90, top: y, opacity: k(f, at - 14, 6) }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div style={{ fontFamily: T.body, fontWeight: 900, fontSize: 44, color: label, textTransform: "uppercase" }}>{lab}</div>
                <div style={{ fontFamily: T.display, fontSize: 72, color: v <= 6 ? "#FF4D5E" : T.accent, transform: `scale(${pop(f, at) || 0.001})`, textShadow: style === "led" ? `0 0 14px ${T.accent}` : "none" }}>{v}/10</div>
              </div>
              {style === "stars" ? (
                <div style={{ display: "flex", gap: 6 }}>{Array.from({ length: 10 }).map((_, j) => <span key={j} style={{ fontSize: 56, color: j < v * g ? T.accent : "rgba(0,0,0,0.15)" }}>★</span>)}</div>
              ) : style === "led" ? (
                <div style={{ display: "flex", gap: 8 }}>{Array.from({ length: 10 }).map((_, j) => <div key={j} style={{ flex: 1, height: 38, borderRadius: 6, background: j < v * g ? T.accent : "#222", boxShadow: j < v * g ? `0 0 12px ${T.accent}` : "none" }} />)}</div>
              ) : (
                <div style={{ height: 40, background: style === "stamp" ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.14)", borderRadius: style === "hazard" ? 4 : 999, overflow: "hidden", border: style === "stamp" ? `3px solid ${T.dark}` : "none" }}>
                  <div style={{ width: `${v * 10 * g}%`, height: "100%", borderRadius: style === "hazard" ? 0 : 999,
                    background: style === "hazard" ? `repeating-linear-gradient(135deg, ${T.accent} 0 22px, #111 22px 44px)` : v <= 6 ? "#FF4D5E" : `linear-gradient(90deg, ${T.accent2}, ${T.accent})` }} />
                </div>
              )}
            </div>
          );
        })}
        <In at={preAt} x={540} y={960 + (dy ? 56 : 0)} w={900} from="fade">
          <Txt s={60} c={label}>AUR OVERALL...</Txt>
        </In>
        <In at={hitAt} x={540} y={1040 + (dy ? 30 : 0)} w={700} from="stamp" rot={style === "stamp" ? -6 : 0}>
          <div style={{ background: style === "stamp" ? "transparent" : T.accent, border: style === "stamp" ? `10px solid #D7262E` : "none", borderRadius: style === "led" ? 14 : 20, padding: "6px 0", boxShadow: style === "led" ? `0 0 40px ${T.accent}` : "0 16px 40px rgba(0,0,0,0.45)" }}>
            <Txt s={170} c={style === "stamp" ? "#D7262E" : T.dark}>{overall}/10</Txt>
          </div>
        </In>
      </>
    );
  };

  /** Comment pill + follow pill. */
  const Asks: React.FC<{ pill: Cue; follow: Cue; followText: string; top?: number }> = ({ pill, follow, followText, top = 960 }) => (
    <>
      <In at={W(pill)} x={540} y={top} w={960} from="zoom">
        <div style={{ background: "#fff", borderRadius: 999, padding: "20px 30px", display: "flex", alignItems: "center", justifyContent: "center", gap: 16, boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>
          <Emo n="speech-balloon" s={64} />
          <span style={{ fontFamily: T.body, fontWeight: 900, fontSize: 46, color: "#111" }}>COMMENT: APNI PLAYING 11</span>
        </div>
      </In>
      <In at={W(follow)} x={540} y={top + 140} w={960} from="zoom">
        <div style={{ background: "linear-gradient(180deg, #FFE08A, #F2B705)", borderRadius: 999, padding: "18px 30px", display: "flex", alignItems: "center", justifyContent: "center", gap: 16, boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>
          <Emo n="bell" s={60} />
          <span style={{ fontFamily: T.body, fontWeight: 900, fontSize: 40, color: "#111" }}>{followText}</span>
        </div>
      </In>
    </>
  );

  return { t, W, durationInFrames, tile, k, pop, In, Txt, Emo, Photo, Header, FooterTag, Captions, Board, Rating, Asks };
};

/** A scene shown between two frames. */
export const Seg: React.FC<{ from: number; to: number; children: React.ReactNode; name?: string }> = ({ from, to, children, name }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return <AbsoluteFill data-scene={name ?? `seg-${from}`}>{children}</AbsoluteFill>;
};

/** A white flash on a cut. */
export const Flash: React.FC<{ at: number; color?: string }> = ({ at, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 1, at + 6], [0, 0.55, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} /> : null;
};

/** A slow camera push on the whole scene. */
export const Push: React.FC<{ from: number; children: React.ReactNode }> = ({ from, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: `scale(${1 + Math.min(0.04, (f - from) * 0.0006)})` }}>{children}</AbsoluteFill>;
};

/** Fits all scene content inside the Instagram safe box (x 60-960): scale 0.88 around the top centre, shifted left. */
export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ transform: "translateX(-30px) scale(0.88)", transformOrigin: "540px 240px" }}>{children}</AbsoluteFill>
);
