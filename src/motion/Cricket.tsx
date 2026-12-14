// Cricket-broadcast graphics: fixture card, player badges and stat cards, score compare,
// collapse strip, pitch card and a 100-dot record grid. No player photos (rights):
// players are shown as team-coloured initial badges.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { useBrand } from "../brand-context";
import { Shake, useSpringAt } from "./Punch";

export type Team = "IND" | "SL";
const TEAM = {
  IND: { a: "#1E88E5", b: "#0D47A1", ring: "#FF9933" },
  SL: { a: "#1A237E", b: "#0B1340", ring: "#FFC94A" },
};

/** dim -> bright reveal used everywhere (like a spotlight turning on). */
const useLit = (at: number) => {
  const f = useCurrentFrame();
  return interpolate(f - at, [0, 8], [0.18, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

export const CricketBackground: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #03101D 0%, #072640 45%, #0E4A75 80%, #1667A0 100%)", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: "linear-gradient(115deg, transparent 40%, rgba(120,200,255,0.10) 50%, transparent 60%)",
          transform: `translateX(${((f * 6) % 2600) - 1300}px)`,
        }}
      />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2.5px)", backgroundSize: "60px 60px", backgroundPosition: `0 ${(f * 0.4) % 60}px` }} />
      <div style={{ position: "absolute", left: -300, right: -300, bottom: -900, height: 1400, borderRadius: "50%", border: "3px solid rgba(255,255,255,0.06)" }} />
    </AbsoluteFill>
  );
};

export const PlayerBadge: React.FC<{ initials: string; team: Team; size?: number; at: number; label?: string }> = ({ initials, team, size = 220, at, label }) => {
  const b = useBrand();
  const lit = useLit(at);
  const p = useSpringAt(at, 200, 13);
  const t = TEAM[team];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, fontFamily: b.fontFamily, opacity: lit, transform: `scale(${Math.min(1, 0.85 + 0.15 * p)})` }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          boxSizing: "border-box",
          background: `radial-gradient(circle at 35% 30%, ${t.a}, ${t.b})`,
          border: `${Math.round(size / 28)}px solid ${t.ring}`,
          boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 ${40 * lit}px ${t.ring}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontWeight: 900,
          fontSize: size * 0.36,
          letterSpacing: -2,
          filter: `grayscale(${1 - lit})`,
        }}
      >
        {initials}
      </div>
      {label ? <div style={{ fontSize: Math.max(26, size * 0.14), fontWeight: 800, color: b.colors.text, textTransform: "uppercase" }}>{label}</div> : null}
    </div>
  );
};

/** Big player stat card: FIRST name small, LAST name big, badge, main stat, sub stats, tag. */
export const PlayerStatCard: React.FC<{
  first: string;
  last: string;
  initials: string;
  team: Team;
  at: number;
  stat: string;
  statSub?: string;
  statLabel: string;
  facts: { label: string; value: string; at: number }[];
  tag: string;
  tagAt: number;
}> = ({ first, last, initials, team, at, stat, statSub, statLabel, facts, tag, tagAt }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const nameLit = useLit(at);
  const statP = useSpringAt(at + 6, 230, 11);
  const tagP = useSpringAt(tagAt, 220, 12);
  return (
    <div data-el="card" data-kind="content" style={{ fontFamily: b.fontFamily, color: b.colors.text }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, paddingRight: 6 }}>
        <div style={{ opacity: nameLit, minWidth: 0 }}>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 2, color: b.colors.accent }}>{first.toUpperCase()}</div>
          <div style={{ fontSize: last.length > 9 ? 70 : last.length > 7 ? 80 : 104, fontWeight: 900, lineHeight: 0.95, letterSpacing: -2 }}>{last.toUpperCase()}</div>
          <div style={{ marginTop: 14, display: "inline-block", fontSize: 28, fontWeight: 800, padding: "6px 18px", borderRadius: 10, background: team === "IND" ? "#1E88E5" : "#1A237E", border: `2px solid ${TEAM[team].ring}` }}>
            {team === "IND" ? "INDIA" : "SRI LANKA"}
          </div>
        </div>
        <PlayerBadge initials={initials} team={team} size={200} at={at} />
      </div>
      <div style={{ display: "inline-block", paddingRight: 20 }}>
      <Shake at={at + 14} strength={10}>
        <div style={{ marginTop: 40, display: "inline-flex", alignItems: "baseline", gap: 18, opacity: f < at + 6 ? 0 : 1, transform: `scale(${Math.min(1, 0.6 + 0.4 * statP)})`, transformOrigin: "left bottom" }}>
          <div style={{ fontSize: 170, fontWeight: 900, lineHeight: 0.9, letterSpacing: -6, color: b.colors.accent2, textShadow: `0 0 50px ${b.colors.accent2}55` }}>{stat}</div>
          {statSub ? <div style={{ fontSize: 56, fontWeight: 800, opacity: 0.85 }}>{statSub}</div> : null}
        </div>
      </Shake>
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: 3, opacity: 0.7, marginTop: 10 }}>{statLabel.toUpperCase()}</div>
      <div style={{ display: "flex", gap: 22, marginTop: 30, width: "100%" }}>
        {facts.map((x, i) => {
          const lit = interpolate(f - x.at, [0, 8], [0.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ flex: 1, minWidth: 0, opacity: lit, background: "rgba(255,255,255,0.07)", border: "2px solid rgba(255,255,255,0.12)", borderRadius: 18, padding: "18px 22px" }}>
              <div style={{ fontSize: 56, fontWeight: 900 }}>{x.value}</div>
              <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1, opacity: 0.7, whiteSpace: "normal" }}>{x.label.toUpperCase()}</div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 30,
          display: "inline-block",
          opacity: f < tagAt ? 0 : 1,
          transform: `scale(${0.5 + 0.5 * tagP})`,
          transformOrigin: "left center",
          background: "#fff",
          color: "#051A2C",
          fontSize: 36,
          fontWeight: 900,
          letterSpacing: 2,
          padding: "12px 30px",
          borderRadius: 999,
        }}
      >
        {tag}
      </div>
    </div>
  );
};

export const FixtureCard: React.FC<{ at: number; month: string; day: string; vs: string; match: string; venue: string; ground: string }> = ({ at, month, day, vs, match, venue, ground }) => {
  const b = useBrand();
  const cal = useSpringAt(at, 200, 12);
  const vsLit = useLit(at + 6);
  const pin = useSpringAt(at + 12, 220, 10);
  const venueLit = useLit(at + 14);
  return (
    <div data-el="card" data-kind="content" style={{ fontFamily: b.fontFamily, color: b.colors.text }}>
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <div style={{ width: 250, borderRadius: 26, overflow: "hidden", background: "#fff", boxShadow: "0 24px 70px rgba(0,0,0,0.5)", transform: `scale(${0.4 + 0.6 * cal}) rotate(${(1 - cal) * -12}deg)` }}>
          <div style={{ background: "#1E88E5", color: "#fff", textAlign: "center", fontSize: 48, fontWeight: 900, padding: "10px 0", letterSpacing: 4 }}>{month}</div>
          <div style={{ color: "#051A2C", textAlign: "center", fontSize: 140, fontWeight: 900, lineHeight: 1, height: 170, display: "flex", alignItems: "center", justifyContent: "center" }}>{day}</div>
        </div>
        <div style={{ opacity: vsLit }}>
          <div style={{ fontSize: 32, fontWeight: 700, opacity: 0.7 }}>VS</div>
          <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1 }}>{vs}</div>
          <div style={{ marginTop: 16, display: "inline-block", fontSize: 34, fontWeight: 800, padding: "8px 24px", borderRadius: 999, background: b.colors.accent, color: "#051A2C" }}>{match}</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 30, alignItems: "center", marginTop: 56 }}>
        <svg width={96} height={128} viewBox="0 0 24 32" style={{ transform: `translateY(${(1 - pin) * -80}px)`, opacity: Math.min(1, pin * 2) }}>
          <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill="#fff" />
          <circle cx="12" cy="12" r="5" fill="#1E88E5" />
        </svg>
        <div style={{ opacity: venueLit }}>
          <div style={{ fontSize: 30, fontWeight: 700, opacity: 0.7, letterSpacing: 3 }}>VENUE</div>
          <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 1 }}>{venue}</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: b.colors.accent, marginTop: 6 }}>{ground}</div>
        </div>
      </div>
    </div>
  );
};

export const ScoreCompare: React.FC<{ rows: { team: Team; name: string; score: string; overs: string; at: number; win?: boolean }[]; result: string; resultAt: number }> = ({ rows, result, resultAt }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const rp = useSpringAt(resultAt, 230, 11);
  return (
    <div data-el="card" data-kind="content" style={{ fontFamily: b.fontFamily, color: b.colors.text }}>
      {rows.map((r, i) => {
        const p = useSpringAt(r.at, 200, 14);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: i ? 20 : 0,
              padding: "26px 34px",
              borderRadius: 24,
              background: r.team === "IND" ? "linear-gradient(90deg, #1E88E5, #0D47A1)" : "linear-gradient(90deg, #283593, #0B1340)",
              border: r.win ? `4px solid ${b.colors.accent2}` : "4px solid transparent",
              opacity: f < r.at ? 0 : 1,
              transform: `scale(${0.85 + 0.15 * p})`,
            }}
          >
            <div style={{ fontSize: 50, fontWeight: 900 }}>{r.name}</div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 84, fontWeight: 900, lineHeight: 1 }}>{r.score}</div>
              <div style={{ fontSize: 28, fontWeight: 700, opacity: 0.75 }}>{r.overs}</div>
            </div>
          </div>
        );
      })}
      <div style={{ textAlign: "center", marginTop: 30 }}>
        <span style={{ display: "inline-block", opacity: f < resultAt ? 0 : 1, transform: `scale(${0.4 + 0.6 * rp})`, background: b.colors.accent2, color: "#051A2C", fontSize: 40, fontWeight: 900, padding: "14px 34px", borderRadius: 999 }}>{result}</span>
      </div>
    </div>
  );
};

/** 276/2 -> 340 all out: score ticks up while wicket stumps turn red one by one. */
export const CollapseStrip: React.FC<{ at: number; from: { runs: number; wkts: number }; to: { runs: number; wkts: number }; endAt: number }> = ({ at, from, to, endAt }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const k = interpolate(f, [at, endAt], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const runs = Math.round(from.runs + (to.runs - from.runs) * k);
  const wk = Math.round(from.wkts + (to.wkts - from.wkts) * k);
  const lit = useLit(at);
  return (
    <div data-el="card" data-kind="content" style={{ fontFamily: b.fontFamily, color: b.colors.text, opacity: lit }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 10 }}>
        <span style={{ fontSize: 200, fontWeight: 900, letterSpacing: -6, color: wk >= 10 ? b.colors.warn : b.colors.text }}>{runs}</span>
        <span style={{ fontSize: 120, fontWeight: 900, opacity: 0.8 }}>/{wk}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 20 }}>
        {Array.from({ length: 10 }).map((_, i) => {
          const down = i < wk;
          return (
            <div key={i} style={{ display: "flex", gap: 5, transform: down && i >= from.wkts ? "rotate(-14deg)" : "none" }}>
              {[0, 1, 2].map((s) => (
                <div key={s} style={{ width: 11, height: 110, borderRadius: 4, background: down ? (i < from.wkts ? "rgba(255,255,255,0.45)" : b.colors.warn) : "rgba(255,255,255,0.15)" }} />
              ))}
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", marginTop: 26, fontSize: 38, fontWeight: 800, opacity: k > 0.98 ? 1 : 0.25 }}>
        {to.wkts - from.wkts} WICKETS · {to.runs - from.runs} RUNS
      </div>
    </div>
  );
};

export const PitchCard: React.FC<{ rows: { icon: string; title: string; detail: string; at: number }[]; title: string; at: number }> = ({ rows, title, at }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const tl = useLit(at);
  return (
    <div data-el="card" data-kind="content" style={{ fontFamily: b.fontFamily, color: b.colors.text }}>
      <div style={{ opacity: tl }}>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 3, color: b.colors.accent }}>PITCH REPORT</div>
        <div style={{ fontSize: 88, fontWeight: 900, lineHeight: 1 }}>{title}</div>
      </div>
      {rows.map((r, i) => {
        const lit = interpolate(f - r.at, [0, 8], [0.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const x = interpolate(f - r.at, [0, 8], [-40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <div key={i} style={{ display: "flex", gap: 26, alignItems: "center", marginTop: 26, opacity: lit, transform: `translateX(${x}px)`, background: "rgba(255,255,255,0.07)", border: "2px solid rgba(255,255,255,0.12)", borderRadius: 22, padding: "22px 28px" }}>
            <div style={{ fontSize: 72 }}>{r.icon}</div>
            <div>
              <div style={{ fontSize: 46, fontWeight: 900 }}>{r.title}</div>
              <div style={{ fontSize: 28, fontWeight: 600, opacity: 0.75 }}>{r.detail}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** 10x10 grid: dots fill up to `fill` by frame `fillEnd`; the last dot pulses as "?" until `finalAt`. */
export const RecordGrid: React.FC<{ at: number; fillEnd: number; fill: number; finalAt?: number; size?: number }> = ({ at, fillEnd, fill, finalAt, size = 66 }) => {
  const b = useBrand();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at, fillEnd], [0, fill], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) }));
  const done = finalAt !== undefined && f >= finalAt;
  const pulse = 1 + 0.15 * Math.sin(f / 3);
  return (
    <div data-el="grid" data-kind="content" style={{ display: "grid", gridTemplateColumns: `repeat(10, ${size}px)`, gap: 12, justifyContent: "center", fontFamily: b.fontFamily }}>
      {Array.from({ length: 100 }).map((_, i) => {
        const on = i < n;
        const last = i === 99;
        return (
          <div
            key={i}
            style={{
              width: size,
              height: size,
              borderRadius: "50%",
              background: last ? (done ? b.colors.accent2 : "transparent") : on ? b.colors.accent : "rgba(255,255,255,0.1)",
              border: last ? `4px dashed ${b.colors.accent2}` : "none",
              boxShadow: on ? `0 0 14px ${b.colors.accent}88` : last && done ? `0 0 40px ${b.colors.accent2}` : "none",
              transform: last && n >= fill ? `scale(${done ? 1.25 : pulse})` : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: size * 0.5,
              color: done ? "#051A2C" : b.colors.accent2,
            }}
          >
            {last ? (done ? "100" : "?") : ""}
          </div>
        );
      })}
    </div>
  );
};
