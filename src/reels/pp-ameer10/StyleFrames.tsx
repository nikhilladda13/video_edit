// Three sample frames (same moment: point #2, PM Suraksha Bima) so the user can pick a look by eye.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTS, MONO, SERIF, DISPLAY } from "../../fonts";
import { INK, LIME } from "../../paisaplot/Plot";

const POP = FONTS.Poppins, IN = FONTS.Inter;
const GOLD = "linear-gradient(180deg, #F7E7B0 0%, #D9B566 45%, #A97B2C 70%, #F1D98F 100%)";
const goldText: React.CSSProperties = { background: GOLD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };

/** A: Luxury Art Deco — black lacquer, gold line work, centre axis */
export const FrameDeco: React.FC = () => {
  const rays = Array.from({ length: 23 }, (_, i) => -66 + i * 6);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #1B1710 0%, #0A0907 60%, #050404 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7E7B0" /><stop offset="0.5" stopColor="#C9A04F" /><stop offset="1" stopColor="#8C6420" /></linearGradient>
        </defs>
        {rays.map((a) => (
          <line key={a} x1={540} y1={1260} x2={540 + Math.sin((a * Math.PI) / 180) * 1400} y2={1260 - Math.cos((a * Math.PI) / 180) * 1400} stroke="url(#g)" strokeWidth={1.4} opacity={0.18} />
        ))}
        {/* stepped deco frame */}
        <path d="M150 380 H930 V420 H970 V1300 H930 V1340 H150 V1300 H110 V420 H150 Z" fill="#0B0A08" stroke="url(#g)" strokeWidth={3} />
        <path d="M172 402 H908 V442 H948 V1278 H908 V1318 H172 V1278 H132 V442 H172 Z" fill="none" stroke="url(#g)" strokeWidth={1.2} opacity={0.7} />
        {/* fan at top of frame */}
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M540 560 L${540 + Math.cos(Math.PI + (i * Math.PI) / 8) * 150} ${560 + Math.sin(Math.PI + (i * Math.PI) / 8) * 150}`} stroke="url(#g)" strokeWidth={2} />
        ))}
        <path d="M390 560 A150 150 0 0 1 690 560" fill="none" stroke="url(#g)" strokeWidth={3} />
        <path d="M430 560 A110 110 0 0 1 650 560" fill="none" stroke="url(#g)" strokeWidth={1.5} />
        {/* divider with diamond */}
        <line x1={250} y1={985} x2={500} y2={985} stroke="url(#g)" strokeWidth={2} />
        <line x1={580} y1={985} x2={830} y2={985} stroke="url(#g)" strokeWidth={2} />
        <path d="M540 965 L560 985 L540 1005 L520 985 Z" fill="url(#g)" />
      </svg>
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: SERIF, fontStyle: "normal", fontWeight: 700, fontSize: 40, letterSpacing: 10, ...goldText }}>THE RICH LIST · II / X</div>
      <div style={{ position: "absolute", top: 600, left: 0, right: 0, textAlign: "center", fontFamily: SERIF, fontWeight: 800, fontSize: 64, letterSpacing: 16, ...goldText }}>№ II</div>
      <div style={{ position: "absolute", top: 700, left: 140, right: 140, textAlign: "center", fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 92, lineHeight: 1.05, letterSpacing: 4, ...goldText }}>PM SURAKSHA BIMA</div>
      <div style={{ position: "absolute", top: 1040, left: 0, right: 0, textAlign: "center", fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 150, lineHeight: 1, ...goldText }}>₹2,00,000</div>
      <div style={{ position: "absolute", top: 1215, left: 0, right: 0, textAlign: "center", fontFamily: IN, fontWeight: 600, fontSize: 40, letterSpacing: 6, color: "#CDB98A" }}>COVER FOR ₹20 A YEAR</div>
      <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: IN, fontWeight: 800, fontSize: 58, color: "#FFFFFF" }}>saal ka <span style={{ color: "#E2C376" }}>₹20</span></div>
    </AbsoluteFill>
  );
};

/** B: Apple Keynote — near-black gradient, hairline grid, soft light, one lime accent, UI card */
export const FrameKeynote: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 20%, #24262B 0%, #111214 45%, #050506 100%)" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "120px 120px",
      maskImage: "radial-gradient(ellipse at 50% 40%, black 0%, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 0%, transparent 70%)" }} />
    <div style={{ position: "absolute", top: 250, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: IN, fontWeight: 600, fontSize: 32, color: "rgba(255,255,255,0.55)" }}>
      <span>10 things the rich pay for</span><span style={{ color: "#FFFFFF" }}>02 <span style={{ opacity: 0.4 }}>/ 10</span></span>
    </div>
    <div style={{ position: "absolute", top: 310, left: 90, right: 90, display: "flex", gap: 8 }}>
      {Array.from({ length: 10 }, (_, i) => <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < 2 ? LIME : "rgba(255,255,255,0.14)" }} />)}
    </div>
    <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", fontFamily: IN, fontWeight: 600, fontSize: 40, color: LIME, letterSpacing: 1 }}>PM Suraksha Bima</div>
    <div style={{ position: "absolute", top: 540, left: 0, right: 0, textAlign: "center", fontFamily: IN, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: "-0.06em",
      background: "linear-gradient(180deg, #FFFFFF 0%, #B9BCC4 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>₹2 lakh</div>
    <div style={{ position: "absolute", top: 800, left: 0, right: 0, textAlign: "center", fontFamily: IN, fontWeight: 500, fontSize: 48, color: "rgba(255,255,255,0.6)" }}>accident cover, for just</div>
    {/* UI card */}
    <div style={{ position: "absolute", top: 900, left: 170, right: 170, height: 300, borderRadius: 48, background: "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))",
      border: "1px solid rgba(255,255,255,0.14)", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", padding: "0 50px", gap: 36 }}>
      <svg width={150} height={150} viewBox="0 0 100 100">
        <circle cx={50} cy={50} r={42} stroke="rgba(255,255,255,0.12)" strokeWidth={8} fill="none" />
        <circle cx={50} cy={50} r={42} stroke={LIME} strokeWidth={8} fill="none" strokeDasharray={264} strokeDashoffset={238} strokeLinecap="round" transform="rotate(-90 50 50)" />
        <text x={50} y={58} textAnchor="middle" fontFamily={IN} fontWeight={800} fontSize={24} fill="#fff">₹20</text>
      </svg>
      <div>
        <div style={{ fontFamily: IN, fontWeight: 800, fontSize: 84, color: "#FFFFFF", letterSpacing: "-0.03em", lineHeight: 1 }}>₹20<span style={{ fontSize: 40, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}> / year</span></div>
        <div style={{ fontFamily: IN, fontWeight: 500, fontSize: 32, color: "rgba(255,255,255,0.5)", marginTop: 10 }}>auto-debit from bank · PIB</div>
      </div>
    </div>
    <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: IN, fontWeight: 800, fontSize: 58, color: "#FFFFFF" }}>saal ka <span style={{ color: LIME }}>₹20</span></div>
  </AbsoluteFill>
);

/** C: Reference look, polished — black, cream icon tile + green tick, #02/10 counter, presenter beside */
const UmbrellaIcon: React.FC = () => (
  <svg width={210} height={210} viewBox="0 0 100 100">
    <path d="M12 50 Q50 8 88 50 Q78 44 69 50 Q60 44 50 50 Q40 44 31 50 Q22 44 12 50 Z" fill="#F15A3A" />
    <path d="M50 14 V50" stroke="#C7402A" strokeWidth={2} />
    <circle cx={34} cy={66} r={7} fill="#F2B24C" /><path d="M24 90 Q34 74 44 90 Z" fill="#3E7BD9" />
    <circle cx={50} cy={62} r={8} fill="#E8955B" /><path d="M38 90 Q50 70 62 90 Z" fill="#2F9E6E" />
    <circle cx={66} cy={66} r={7} fill="#F2B24C" /><path d="M56 90 Q66 74 76 90 Z" fill="#7A5BD9" />
  </svg>
);
export const FrameRef: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #2A1712 0%, #120B09 45%, #060404 100%)" }}>
    <div style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center" }}>
      <span style={{ fontFamily: DISPLAY, fontSize: 96, color: "#F2B33D" }}>#02</span><span style={{ fontFamily: DISPLAY, fontSize: 50, color: "#8A7F72" }}> / 10</span>
      <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 14 }}>
        {Array.from({ length: 10 }, (_, i) => <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: i < 2 ? "#F2B33D" : "#3A322C" }} />)}
      </div>
    </div>
    <div style={{ position: "absolute", top: 560, left: 150, width: 420, height: 420, borderRadius: 72, background: "#F4EEDF", boxShadow: "0 30px 80px rgba(0,0,0,0.6), inset 0 -10px 0 rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: "scale(1.5)" }}><UmbrellaIcon /></div>
      <div style={{ position: "absolute", right: -30, bottom: -30, width: 120, height: 120, borderRadius: 60, background: "#2FB36B", border: "10px solid #120B09", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={60} height={60} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </div>
    <div style={{ position: "absolute", top: 540, left: 600, width: 400, height: 460, overflow: "hidden", maskImage: "linear-gradient(black 80%, transparent)", WebkitMaskImage: "linear-gradient(black 80%, transparent)" }}><Img src={staticFile("presenter/host-3d.png")} style={{ width: 400 }} /></div>
    <div style={{ position: "absolute", top: 1060, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY, fontSize: 120, color: "#FFFFFF", letterSpacing: 1 }}>PM SURAKSHA BIMA</div>
    <div style={{ position: "absolute", top: 1210, left: 0, right: 0, textAlign: "center", fontFamily: POP, fontWeight: 600, fontSize: 48, color: "#E9E2D6" }}>₹20 saal ka → <span style={{ color: "#F2B33D", fontWeight: 800 }}>₹2 lakh</span> ka cover</div>
    <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: IN, fontWeight: 800, fontSize: 58, color: "#FFFFFF" }}>saal ka <span style={{ color: "#F2B33D" }}>₹20</span></div>
  </AbsoluteFill>
);
