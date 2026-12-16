// IPL 2027 squad post v2 (1080x1350): fabric background, arch tiles with heads popping out, ornate badge, ribbons.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS } from "../../fonts";
import { TEAMS } from "./data";

const MONT = FONTS.Montserrat;
const COLS = 7, TW = 118, TH = 132, GAP = 20, HEAD = 30, ROW = 212, LEFT = 66, TOP = 262;
const LAYOUT = [7, 7, 5, 4, 2];
// cut-outs are the 117x128 source tile plus 8 px each side and 30 px above, at 3x.
const S = TW / 117;
const IW = 133 * S, IH = 158 * S, IX = -8 * S, IY = -30 * S;

/** Dodecagon badge with a dotted ring, like a wax seal. */
const Seal: React.FC<{ size: number; fill: string; ring: string; logo: string; logoBg: string }> = ({ size, fill, ring, logo, logoBg }) => {
  const n = 12, r = size / 2;
  const pts = (rad: number) => Array.from({ length: n }, (_, i) => {
    const a = (Math.PI * 2 * i) / n + Math.PI / n;
    return `${r + rad * Math.cos(a)},${r + rad * Math.sin(a)}`;
  }).join(" ");
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.45))" }}>
        <polygon points={pts(r - 2)} fill={ring} />
        <polygon points={pts(r - 12)} fill={fill} />
        {Array.from({ length: 72 }, (_, i) => {
          const a = (Math.PI * 2 * i) / 72;
          return <circle key={i} cx={r + (r - 22) * Math.cos(a)} cy={r + (r - 22) * Math.sin(a)} r={2.2} fill={ring} opacity={0.9} />;
        })}
        <circle cx={r} cy={r} r={r - 34} fill={logoBg} stroke={ring} strokeWidth={3} />
      </svg>
      <Img src={staticFile(logo)} style={{ position: "absolute", left: size * 0.22, top: size * 0.22, width: size * 0.56, height: size * 0.56, objectFit: "contain" }} />
    </div>
  );
};

const Ribbon: React.FC<{ text: string; bg: string; ink: string; corner: "tr" | "bl" }> = ({ text, bg, ink, corner }) => (
  <div style={{ position: "absolute", width: 420, height: 50, background: bg, color: ink, display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: DISPLAY, fontSize: 26, letterSpacing: 5, whiteSpace: "nowrap", overflow: "hidden", boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
    ...(corner === "tr" ? { right: -118, top: 62, transform: "rotate(45deg)" } : { left: -175, bottom: 70, transform: "rotate(45deg)" }) }}>
    {text}
  </div>
);

const Mark: React.FC<{ src?: string; text?: string; bg: string; style: React.CSSProperties }> = ({ src, text, bg, style }) => (
  <div style={{ position: "absolute", width: 34, height: 34, borderRadius: 17, background: bg, display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "0 3px 8px rgba(0,0,0,0.45)", border: "2px solid rgba(255,255,255,0.9)", zIndex: 3, ...style }}>
    {src ? <Img src={staticFile(src)} style={{ width: 20, height: 20 }} /> : <span style={{ fontFamily: MONT, fontWeight: 900, fontSize: 17, color: "#111" }}>{text}</span>}
  </div>
);

export const SquadPostV2: React.FC<{ team: string }> = ({ team }) => {
  const t = TEAMS.find((x) => x.id === team)!;
  const tile = t.tile ?? [t.bg[1], t.bg[0]];
  const nameC = t.nameC ?? "#fff";
  let idx = 0;
  const cells: { r: number; c: number; p: string; i: number }[] = [];
  LAYOUT.forEach((cnt, r) => { for (let c = 0; c < cnt; c++) { cells.push({ r, c, p: t.players[idx] ?? "", i: idx }); idx++; } });
  return (
    <AbsoluteFill style={{ background: t.bg[1], overflow: "hidden" }}>
      {/* fabric folds */}
      <AbsoluteFill style={{ background: `linear-gradient(160deg, ${t.bg[0]} 0%, ${t.bg[1]} 45%, ${t.bg[0]} 100%)` }} />
      {[[-30, 200, 0.16], [-30, 700, -0.22], [-30, 1150, 0.12], [25, -100, -0.18], [25, 520, 0.14]].map(([rot, y, a], i) => (
        <div key={i} style={{ position: "absolute", left: -400, top: y as number, width: 1900, height: 260, transform: `rotate(${rot}deg)`,
          background: (a as number) > 0 ? `linear-gradient(180deg, transparent, rgba(255,255,255,${a}), transparent)` : `linear-gradient(180deg, transparent, rgba(0,0,0,${-(a as number)}), transparent)`,
          filter: "blur(28px)" }} />
      ))}
      {/* weave texture */}
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 7px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.05) 0 1px, transparent 1px 7px)" }} />
      {/* faint chakra rings behind the grid */}
      <svg width={1080} height={1350} style={{ position: "absolute", inset: 0, opacity: 0.1 }}>
        {[180, 250, 330, 420, 520, 640].map((rad, i) => (
          <circle key={rad} cx={540} cy={760} r={rad} fill="none" stroke="#fff" strokeWidth={i % 2 ? 2 : 10} strokeDasharray={i % 2 ? "4 14" : "60 26"} />
        ))}
      </svg>
      <Img src={staticFile(t.logo)} style={{ position: "absolute", left: 140, top: 340, width: 800, height: 800, objectFit: "contain", opacity: 0.06, filter: "grayscale(1) brightness(3)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 60% at 50% 55%, transparent 50%, rgba(0,0,0,0.45) 100%)" }} />

      <Ribbon text="AUCTION 2027" bg={t.accent} ink={t.bg[0]} corner="tr" />

      {/* header */}
      <div style={{ position: "absolute", top: 40, left: 66, display: "flex", alignItems: "center", gap: 26 }}>
        <Seal size={200} fill={t.bg[0]} ring={t.accent} logo={t.logo} logoBg={t.id === "rr" ? "#EA1A85" : "#fff"} />
        <div>
          <div style={{ fontFamily: DISPLAY, fontSize: 118, lineHeight: 0.92, color: "#fff", letterSpacing: 1, textShadow: "0 8px 0 rgba(0,0,0,0.25), 0 10px 30px rgba(0,0,0,0.35)" }}>
            {t.short}<span style={{ color: t.accent }}>'S SQUAD</span>
          </div>
          <div style={{ display: "inline-flex", marginTop: 14, padding: "8px 34px", borderRadius: 40, background: t.accent, fontFamily: MONT, fontWeight: 900,
            fontSize: 30, color: t.bg[0], letterSpacing: 2, boxShadow: "0 6px 16px rgba(0,0,0,0.35)" }}>IPL 2027</div>
        </div>
      </div>

      {/* tiles */}
      {cells.map(({ r, c, p, i }) => {
        const x = LEFT + c * (TW + GAP), y = TOP + r * ROW;
        const [name, marks = ""] = p.split("|");
        const words = name.split(" ");
        const l1 = words.length > 1 ? words.slice(0, -1).join(" ") : name;
        const l2 = words.length > 1 ? words[words.length - 1] : "";
        const raw = t.id === "mi";
        const src = staticFile(`squads27cut/${t.id}${raw ? "-raw" : ""}/${String(i + 1).padStart(2, "0")}.png`);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: TW, height: HEAD + TH + 52 }}>
            {/* arch */}
            <div style={{ position: "absolute", left: 0, top: HEAD, width: TW, height: TH, borderRadius: `${TW / 2}px ${TW / 2}px 20px 20px`, overflow: "hidden",
              background: `linear-gradient(180deg, ${tile[0]} 0%, ${tile[1]} 100%)`, boxShadow: `0 10px 22px rgba(0,0,0,0.45), inset 0 0 0 2px ${t.accent}88` }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(255,255,255,0.35), transparent 70%)" }} />
              {p && <Img src={src} style={{ position: "absolute", left: IX, top: IY - HEAD + HEAD - 0, width: IW, height: IH, transform: `translateY(${0}px)` }} />}
              {!p && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 64, color: t.bg[0], opacity: 0.6 }}>?</div>}
            </div>
            {/* the head again, only the part above the arch, so it pops out */}
            {p && !raw && <Img src={src} style={{ position: "absolute", left: IX, top: HEAD + IY, width: IW, height: IH,
              WebkitMaskImage: `linear-gradient(180deg, #000 ${-IY + 16}px, transparent ${-IY + 17}px)`, maskImage: `linear-gradient(180deg, #000 ${-IY + 16}px, transparent ${-IY + 17}px)`,
              clipPath: `ellipse(${TW / 2 + 4}px 400px at 50% 100%)`, filter: "drop-shadow(0 -2px 4px rgba(0,0,0,0.25))" }} />}
            {marks.includes("O") && <Mark src="emoji/plane.png" bg="#fff" style={{ right: -10, top: HEAD - 6 }} />}
            {marks.includes("T") && <Mark src="emoji/repeat.png" bg="#fff" style={{ left: -10, top: HEAD - 6 }} />}
            {marks.includes("C") && <Mark text="C" bg={t.accent} style={{ left: -10, top: HEAD - 6 }} />}
            <div style={{ position: "absolute", top: HEAD + TH + 8, left: -14, right: -14, textAlign: "center", fontFamily: MONT, fontWeight: 900, fontSize: 17,
              lineHeight: 1.08, color: nameC, textTransform: "uppercase", textShadow: "0 2px 6px rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>
              {p ? (<>{l1}<br />{l2}</>) : (<>SLOT<br />OPEN</>)}
            </div>
          </div>
        );
      })}

      {/* stats in the open corner */}
      <div style={{ position: "absolute", left: LEFT + 5 * (TW + GAP) - 6, top: TOP + 2 * ROW + 20, width: 2 * TW + GAP + 12, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Img src={staticFile("emoji/cricket.png")} style={{ width: 56 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 96, lineHeight: 1, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,0.4)" }}>{t.slots}</div>
        <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 22, color: t.accent, letterSpacing: 2 }}>{t.slotsLabel}</div>
      </div>
      <div style={{ position: "absolute", left: LEFT + 4 * (TW + GAP) - 20, top: TOP + 3 * ROW + 40, width: 3 * TW + 2 * GAP + 40, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Img src={staticFile("emoji/money.png")} style={{ width: 56 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 96, lineHeight: 1, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,0.4)" }}>{t.purse}</div>
        <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 22, color: t.accent, letterSpacing: 2 }}>PURSE LEFT</div>
      </div>
      <div style={{ position: "absolute", left: LEFT + 2 * (TW + GAP), top: TOP + 4 * ROW + 70, width: 5 * TW + 4 * GAP, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <Img src={staticFile("brand/odds-decoded-logo.png")} style={{ width: 92, height: 92, mixBlendMode: "screen",
          WebkitMaskImage: "radial-gradient(circle, #000 55%, transparent 72%)", maskImage: "radial-gradient(circle, #000 55%, transparent 72%)" }} />
        <div>
          <div style={{ fontFamily: MONT, fontWeight: 900, fontSize: 30, color: "#fff" }}>@odds._.decoded</div>
          <div style={{ display: "flex", gap: 14, marginTop: 4, fontFamily: MONT, fontWeight: 700, fontSize: 16, color: "rgba(255,255,255,0.85)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Img src={staticFile("emoji/plane.png")} style={{ width: 18 }} /> Overseas</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Img src={staticFile("emoji/repeat.png")} style={{ width: 18 }} /> Traded</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 18, height: 18, borderRadius: 9, background: t.accent, color: "#111", fontWeight: 900, fontSize: 11,
              display: "inline-flex", alignItems: "center", justifyContent: "center" }}>C</span> Captain</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
