// IPL 2027 squad feed post (1080x1350, 4:5) in the Odds Decoded style. One per team, data in ./data.ts.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { DISPLAY, FONTS } from "../../fonts";
import { TEAMS } from "./data";

const MONT = FONTS.Montserrat;

const Badge: React.FC<{ src?: string; text?: string; bg?: string; style: React.CSSProperties }> = ({ src, text, bg, style }) => (
  <div style={{ position: "absolute", width: 44, height: 44, borderRadius: 22, background: bg ?? "rgba(255,255,255,0.95)", display: "flex",
    alignItems: "center", justifyContent: "center", boxShadow: "0 3px 8px rgba(0,0,0,0.45)", ...style }}>
    {src ? <Img src={staticFile(src)} style={{ width: 28, height: 28 }} /> : (
      <span style={{ fontFamily: MONT, fontWeight: 900, fontSize: 24, color: "#111" }}>{text}</span>
    )}
  </div>
);

export const SquadPost: React.FC<{ team: string }> = ({ team }) => {
  const t = TEAMS.find((x) => x.id === team)!;
  const cells = [...t.players];
  while (cells.length < 25) cells.push("");
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${t.bg[0]} 0%, ${t.bg[1]} 55%, ${t.bg[0]} 100%)`, overflow: "hidden" }}>
      {/* texture: thin diagonal stripes + light beam + big faded logo */}
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 22px)" }} />
      <div style={{ position: "absolute", top: -300, left: 380, width: 520, height: 2000, transform: "rotate(24deg)",
        background: "linear-gradient(180deg, rgba(255,255,255,0.13), transparent 65%)", filter: "blur(20px)" }} />
      <Img src={staticFile(t.logo)} style={{ position: "absolute", right: -170, top: 330, width: 820, height: 820, objectFit: "contain", opacity: 0.07 }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 35% at 50% 0%, ${t.accent}33, transparent 70%)` }} />

      {/* header */}
      <div style={{ position: "absolute", top: 44, left: 52, right: 52, display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ width: 168, height: 168, borderRadius: 84, background: t.id === "rr" ? "#EA1A85" : "rgba(255,255,255,0.97)", border: `6px solid ${t.accent}`,
          display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${t.accent}55` }}>
          <Img src={staticFile(t.logo)} style={{ width: 128, height: 128, objectFit: "contain" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 118, lineHeight: 0.95, color: "#fff", letterSpacing: 1, textShadow: "0 6px 24px rgba(0,0,0,0.45)" }}>
            {t.short} <span style={{ color: t.accent }}>SQUAD</span>
          </div>
          <div style={{ display: "inline-flex", marginTop: 12, padding: "8px 20px", borderRadius: 30, background: t.accent,
            fontFamily: MONT, fontWeight: 900, fontSize: 24, color: "#111", letterSpacing: 2 }}>IPL 2027 · AFTER THE AUCTION</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[[t.slots, t.slotsLabel], [t.purse, "PURSE LEFT"]].map(([v, l]) => (
            <div key={l} style={{ width: 210, padding: "8px 0 10px", borderRadius: 18, background: "rgba(0,0,0,0.35)",
              border: "2px solid rgba(255,255,255,0.22)", textAlign: "center" }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 50, lineHeight: 1.05, color: "#fff" }}>{v}</div>
              <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 16, color: t.accent, letterSpacing: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 5 x 5 grid */}
      <div style={{ position: "absolute", top: 262, left: 40, width: 1000, display: "grid", gridTemplateColumns: "repeat(5, 200px)", rowGap: 6 }}>
        {cells.map((p, i) => {
          const [name, marks = ""] = p.split("|");
          const words = name.split(" ");
          const l1 = words.length > 1 ? words.slice(0, -1).join(" ") : name;
          const l2 = words.length > 1 ? words[words.length - 1] : "";
          return (
            <div key={i} style={{ height: 196, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ position: "relative", width: 136, height: 136 }}>
                {p ? (
                  <Img src={staticFile(`squads27/${t.id}/${String(i + 1).padStart(2, "0")}.png`)} style={{ width: 136, height: 136, borderRadius: 68,
                    border: `4px solid ${marks.includes("C") ? t.accent : "rgba(255,255,255,0.9)"}`, boxShadow: "0 8px 20px rgba(0,0,0,0.45)", background: "#222" }} />
                ) : (
                  <div style={{ width: 136, height: 136, borderRadius: 68, border: "4px dashed rgba(255,255,255,0.7)", display: "flex",
                    alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 70, color: "rgba(255,255,255,0.8)" }}>?</div>
                )}
                {marks.includes("O") && <Badge src="emoji/plane.png" style={{ right: -8, top: -4 }} />}
                {marks.includes("T") && <Badge src="emoji/repeat.png" style={{ left: -8, top: -4 }} />}
                {marks.includes("C") && <Badge text="C" bg={t.accent} style={{ left: -8, top: -4 }} />}
              </div>
              <div style={{ marginTop: 8, textAlign: "center", fontFamily: MONT, fontWeight: 800, fontSize: 20, lineHeight: 1.12, color: "#fff",
                textTransform: "uppercase", textShadow: "0 2px 6px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>
                {p ? (<>{l1}<br />{l2}</>) : (<span style={{ color: t.accent }}>SLOT<br />OPEN</span>)}
              </div>
            </div>
          );
        })}
      </div>

      {/* footer */}
      <div style={{ position: "absolute", bottom: 26, left: 52, right: 40, height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: MONT, fontWeight: 700, fontSize: 21, color: "rgba(255,255,255,0.88)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Img src={staticFile("emoji/plane.png")} style={{ width: 26 }} /> Overseas</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Img src={staticFile("emoji/repeat.png")} style={{ width: 26 }} /> Traded in</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 26, height: 26, borderRadius: 13, background: t.accent, color: "#111",
            fontWeight: 900, fontSize: 16, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>C</span> Captain</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Img src={staticFile("brand/odds-decoded-logo.png")} style={{ width: 84, height: 84, mixBlendMode: "screen",
            WebkitMaskImage: "radial-gradient(circle, #000 55%, transparent 72%)", maskImage: "radial-gradient(circle, #000 55%, transparent 72%)" }} />
          <span style={{ fontFamily: MONT, fontWeight: 900, fontSize: 26, color: "#fff" }}>@odds._.decoded</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
