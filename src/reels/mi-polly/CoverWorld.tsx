// Grid cover v2 for mi-polly: Pollard with MI's trophy cabinet + the MI family around the world.
// Photo: mumbaiindians.com. Logos: mumbaiindians.com history page (MI London has no logo there, so a text badge).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const FONT = "Montserrat";
const GOLD = "#E8C15A";
const NAVY = "#061A3F";

const TEAMS = [
  { logo: "logos/mi.svg", city: "MUMBAI" },
  { logo: "logos/mi-world/emirates.png", city: "UAE" },
  { logo: "logos/mi-world/capetown.png", city: "CAPE TOWN" },
  { logo: "logos/mi-world/newyork.png", city: "NEW YORK" },
  { logo: "", city: "LONDON" },
];

const Globe: React.FC = () => (
  <svg width={1080} height={1080} viewBox="-540 -540 1080 1080" style={{ position: "absolute", left: 0, top: 620, opacity: 0.18 }}>
    <circle r={520} fill="none" stroke={GOLD} strokeWidth={3} />
    {[-360, -180, 0, 180, 360].map((y) => (
      <ellipse key={y} cx={0} cy={y} rx={Math.sqrt(520 * 520 - y * y)} ry={Math.sqrt(520 * 520 - y * y) * 0.18} fill="none" stroke={GOLD} strokeWidth={2} />
    ))}
    {[120, 260, 400, 520].map((rx) => (
      <ellipse key={rx} cx={0} cy={0} rx={rx} ry={520} fill="none" stroke={GOLD} strokeWidth={2} />
    ))}
  </svg>
);

export const CoverMiPollyWorld: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 60% at 50% 45%, #0B3478 0%, ${NAVY} 60%, #020817 100%)`, overflow: "hidden" }}>
    <Globe />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 30% at 50% 34%, rgba(232,193,90,0.28), transparent 70%)" }} />

    <div style={{ position: "absolute", top: 268, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#fff", letterSpacing: 6 }}>
      MI <span style={{ color: GOLD }}>x</span> POLLY
    </div>
    <div style={{ position: "absolute", top: 325, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 94, color: GOLD, textShadow: "0 8px 0 #020817, 0 14px 40px rgba(0,0,0,0.6)" }}>
      16 SAAL · 1 FAMILY
    </div>

    <div style={{ position: "absolute", left: 90, top: 480, width: 900, transform: "rotate(-1.5deg)" }}>
      <div style={{ background: "#FBF8F0", padding: 14, borderRadius: 8, boxShadow: "0 30px 80px rgba(0,0,0,0.65)" }}>
        <Img src={staticFile("players/polly/trophies.jpg")} style={{ display: "block", width: 872, height: 470, objectFit: "cover", objectPosition: "50% 45%" }} />
      </div>
    </div>

    <svg width={1080} height={200} style={{ position: "absolute", left: 0, top: 1010 }}>
      <path d="M 108 150 Q 540 -60 972 150" fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" opacity={0.9} />
    </svg>
    <div style={{ position: "absolute", top: 1060, left: 20, right: 20, display: "flex", justifyContent: "space-between" }}>
      {TEAMS.map((tm, i) => (
        <div key={tm.city} style={{ width: 200, textAlign: "center", transform: `translateY(${[60, 10, -10, 10, 60][i]}px)` }}>
          <div style={{ width: 176, height: 176, margin: "0 auto", borderRadius: "50%", background: i === 0 ? "#fff" : "radial-gradient(circle at 50% 35%, #1E3B7D, #0A1E4A)", border: `5px solid ${GOLD}`, boxShadow: "0 14px 36px rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {tm.logo ? (
              <Img src={staticFile(tm.logo)} style={{ width: i === 0 ? "78%" : "82%", height: "78%", objectFit: "contain" }} />
            ) : (
              <div style={{ fontFamily: FONT, fontWeight: 900, color: GOLD, lineHeight: 0.9, textAlign: "center" }}>
                <div style={{ fontSize: 70, fontStyle: "italic" }}>MI</div>
                <div style={{ fontSize: 24, letterSpacing: 1, color: "#fff" }}>LONDON</div>
              </div>
            )}
          </div>
          <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: 900, fontSize: 25, color: "#fff", letterSpacing: 1 }}>{tm.city}</div>
        </div>
      ))}
    </div>

    <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 88, color: "#fff", textShadow: "0 8px 0 #020817" }}>
      ALVIDA... <span style={{ color: GOLD }}>YA NAHI?</span>
    </div>
    <div style={{ position: "absolute", top: 1520, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 38, color: NAVY, background: GOLD, padding: "12px 34px", borderRadius: 999 }}>5 IPL TROPHY · 223 CHHAKKE · 1 TWIST</div>
    </div>
    <Img src={staticFile("brand/odds-decoded-logo.png")} style={{ position: "absolute", right: 50, top: 1620, width: 84, height: 84, objectFit: "contain" }} />
  </AbsoluteFill>
);
