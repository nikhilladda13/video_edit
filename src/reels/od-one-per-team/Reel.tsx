// Reel "od-one-per-team" (@odds._.decoded): playing XI with one player from each IPL team, picked only by IPL 2026 numbers.
// Template: blue page, lowercase headline, a timeline with round headshots and team chips (format idea from ball.larp; our own picks and words).
// Stats: Cricsheet IPL 2026 ball-by-ball. Photos: IPL official headshots (iplt20.com).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { oddsDecodedBlue } from "../../presets";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, Sfx } from "../../motion";
import words from "../../../public/reels/od-one-per-team/captions.words.json";

const FONT = loadFont("normal", { weights: ["500", "700", "800", "900"] }).fontFamily;
export const AUDIO = "reels/od-one-per-team/vo.wav";
const W = words as { word: string; start: number; end: number }[];
const LAST = W[W.length - 1].end;
export const durationInFrames = Math.round((LAST + 1.8) * 30);
const END = durationInFrames;
const F = (s: number) => Math.round(s * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BG = "#1E5DAA", YEL = "#FFD43B", WHITE = "#FFFFFF", DIM = "rgba(255,255,255,0.55)", LINE = "rgba(255,255,255,0.85)", RED = "#FF4D5A";
const ease = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const pop = (f: number, a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
const pic = (k: string) => staticFile(`players/opt/${k}.png`);

const TEAMS: Record<string, [string, string]> = {
  RR: ["#EA1A85", WHITE], RCB: ["#D8141B", WHITE], PBKS: ["#C9C9C9", "#1B1B1B"], CSK: ["#F9CD05", "#1B1B1B"], SRH: ["#F26522", WHITE],
  MI: ["#0A2A6B", WHITE], GT: ["#C9A54A", "#1B2133"], KKR: ["#6A3FA0", WHITE], DC: ["#2F6FD6", WHITE], LSG: ["#20B8E8", WHITE], ANY: ["#2B2B2B", YEL],
};
const ORDER = ["RR", "RCB", "PBKS", "CSK", "SRH", "MI", "GT", "KKR", "DC", "LSG"];

// ---------- building blocks ----------
const Chip: React.FC<{ t: string; s?: number }> = ({ t, s = 1 }) => (
  <div style={{ minWidth: 92 * s, height: 46 * s, borderRadius: 23 * s, background: TEAMS[t][0], color: TEAMS[t][1], fontFamily: FONT, fontWeight: 800, fontSize: 22 * s, display: "flex", alignItems: "center", justifyContent: "center", padding: `0 ${12 * s}px`, boxShadow: "0 4px 12px rgba(0,0,0,0.25)" }}>{t}</div>
);
const Face: React.FC<{ k: string; t: string; size: number; gray?: boolean }> = ({ k, t, size, gray }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, border: `${Math.max(4, size / 18)}px solid ${TEAMS[t][0]}`, background: "#0E3B78", overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.3)", filter: gray ? "grayscale(1) brightness(0.7)" : "none" }}>
    <div style={{ width: "100%", height: "100%", backgroundImage: `url(${pic(k)})`, backgroundSize: "190%", backgroundPosition: "50% 6%", backgroundRepeat: "no-repeat" }} />
  </div>
);
const Head: React.FC<{ at: number; lines: string[]; kicker?: string; kAt?: number }> = ({ at, lines, kicker, kAt }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 70, top: 250, width: 880 }}>
      {kicker && <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: YEL, marginBottom: 6, opacity: ease(f, F(kAt ?? at)) }}>{kicker} ——</div>}
      {lines.map((l, i) => (
        <div key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: 132, lineHeight: 0.92, letterSpacing: -6, color: WHITE, opacity: ease(f, F(at) + i * 4, 6), transform: `translateY(${(1 - ease(f, F(at) + i * 4, 8)) * 40}px)` }}>{l}</div>
      ))}
    </div>
  );
};
const Big: React.FC<{ k: string; at: number; gray?: number; right?: boolean }> = ({ k, at, gray, right = true }) => {
  const f = useCurrentFrame();
  const g = gray !== undefined && f >= F(gray);
  return (
    <Img src={pic(k)} style={{ position: "absolute", [right ? "right" : "left"]: -60, top: 640, width: 760, height: 760, objectFit: "cover", opacity: ease(f, F(at), 8), transform: `translateX(${(1 - ease(f, F(at), 10)) * (right ? 120 : -120)}px)`, filter: g ? "grayscale(1) brightness(0.6)" : "drop-shadow(0 20px 30px rgba(0,0,0,0.35))" }} />
  );
};
// strike-through "bahar" stamp across a big cutout
const Out: React.FC<{ at: number; top?: number; label?: string }> = ({ at, top = 980, label = "BAHAR" }) => {
  const f = useCurrentFrame();
  if (f < F(at)) return null;
  return (
    <div style={{ position: "absolute", right: 90, top, fontFamily: FONT, fontWeight: 900, fontSize: 110, color: RED, border: `10px solid ${RED}`, borderRadius: 18, padding: "0 26px", background: "rgba(10,10,20,0.35)", transform: `rotate(-12deg) scale(${interpolate(f, [F(at), F(at) + 6], [2, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})` }}>{label}</div>
  );
};

// ---------- the timeline ----------
type Node = { n: string; t: string; k: string; name: string; at: number; detail?: string; dAt?: number; cut?: number; tag?: string };
const Timeline: React.FC<{ nodes: Node[]; slots: string[]; top?: number; step?: number }> = ({ nodes, slots, top = 640, step = 150 }) => {
  const f = useCurrentFrame();
  const X = 230;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: X - 2, top: top - 60, width: 4, height: step * (slots.length - 1) + 120, background: LINE, borderRadius: 2 }} />
      {slots.map((s, i) => {
        const nd = nodes.find((x) => x.n === s);
        const y = top + i * step;
        const on = nd && f >= F(nd.at);
        const cut = nd?.cut !== undefined && f >= F(nd.cut);
        return (
          <div key={s} style={{ position: "absolute", left: 0, top: y - 56, width: 1080, height: 112 }}>
            {!on && <div style={{ position: "absolute", left: X - 38, top: 18, width: 76, height: 76, borderRadius: 38, border: `3px dashed ${DIM}`, background: BG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 700, fontSize: 24, color: DIM }}>{s}</div>}
            {on && nd && (
              <div data-el="card" data-kind="content" style={{ position: "absolute", left: 40, top: 0, width: 960, height: 112, opacity: ease(f, F(nd.at), 6), transform: `translateX(${(1 - ease(f, F(nd.at), 8)) * 60}px)` }}>
                <div style={{ position: "absolute", left: 0, top: 33 }}><Chip t={nd.t} /></div>
                <div style={{ position: "absolute", left: X - 40 - 56, top: 0, transform: `scale(${pop(f, F(nd.at), 8)})` }}><Face k={nd.k} t={nd.t} size={112} gray={cut} /></div>
                <div style={{ position: "absolute", left: X - 40 + 76, top: 12, whiteSpace: "nowrap" }}>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: -1.5, color: cut ? DIM : WHITE, position: "relative", display: "inline-block" }}>
                    {nd.name}
                    {cut && <div style={{ position: "absolute", left: -6, right: -6, top: "54%", height: 6, background: RED, transform: `scaleX(${ease(f, F(nd.cut!), 6)})`, transformOrigin: "0 50%" }} />}
                    {nd.tag && <span style={{ marginLeft: 14, fontSize: 22, fontWeight: 800, color: "#1B1B1B", background: YEL, borderRadius: 8, padding: "3px 10px", verticalAlign: "middle" }}>{nd.tag}</span>}
                  </div>
                  {nd.detail && <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 28, color: cut ? RED : YEL, marginTop: 2, opacity: ease(f, F(nd.dAt ?? nd.at), 6) }}>{nd.detail}</div>}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ---------- scenes (times = spoken words in captions.words.json) ----------
const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  const s = f / 30;
  if (s < from || s >= to) return null;
  return <AbsoluteFill style={{ opacity: Math.min(from === 0 ? 1 : ease(f, F(from), 5), 1 - ease(f, F(to) - 4, 4)) }}>{children}</AbsoluteFill>;
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const bum = F(4.34);
  return (
    <Scene from={0} to={5.35}>
      <div data-el="headline" data-kind="content" style={{ position: "absolute", left: 70, top: 250 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 0.9, letterSpacing: -7, color: WHITE }}>meri<br />playing xi</div>
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 40, color: WHITE, marginTop: 18, opacity: ease(f, F(1.2)) }}>har ipl team se <span style={{ color: YEL }}>sirf ek</span> khiladi</div>
      </div>
      <Img src={pic("shreyas-iyer")} style={{ position: "absolute", left: -120, top: 760, width: 620, height: 620, objectFit: "cover" }} />
      <Img src={pic("jasprit-bumrah")} style={{ position: "absolute", right: -120, top: 760, width: 620, height: 620, objectFit: "cover", filter: f >= bum ? "grayscale(1) brightness(0.6)" : "none" }} />
      <Img src={pic("virat-kohli")} style={{ position: "absolute", left: 170, top: 700, width: 740, height: 740, objectFit: "cover", transform: `scale(${interpolate(f, [0, 10], [1.08, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})` }} />
      {f >= bum && <div style={{ position: "absolute", right: 40, top: 900, fontFamily: FONT, fontWeight: 900, fontSize: 72, color: RED, border: `8px solid ${RED}`, borderRadius: 14, padding: "0 18px", background: "rgba(10,10,20,0.4)", transform: `rotate(-12deg) scale(${interpolate(f, [bum, bum + 6], [2, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})` }}>bumrah bahar</div>}
    </Scene>
  );
};

const Teams: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  const row = (ts: string[], y: number, d0: number) => ts.map((t, i) => (
    <div key={t} style={{ position: "absolute", left: 100 + i * 180, top: y, transform: `scale(${pop(f, F(5.35) + d0 + i * 2, 7)})` }}>
      <Chip t={t} s={1.35} />
      <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 20, color: DIM, marginTop: 8 }}>{String(ORDER.indexOf(t) + 1).padStart(2, "0")}</div>
    </div>
  ));
  return (
    <Scene from={5.35} to={12.1}>
      {s < 8.05 ? <Head at={5.35} lines={["10 team.", "10 khiladi."]} /> : <Head at={8.05} kicker="sach bataun" lines={["aasaan", "nahi hai."]} />}
      {s < 8.05 && (
        <>
          <div style={{ position: "absolute", left: 140, top: 780, width: 800, height: 260, border: `4px solid ${LINE}`, borderLeft: "none", borderRadius: "0 130px 130px 0" }} />
          <div style={{ position: "absolute", left: 140, top: 780, width: 800, height: 4, background: LINE }} />
          {row(ORDER.slice(0, 5), 750, 0)}
          {row(ORDER.slice(5), 1010, 10)}
          {s >= 6.84 && (
            <div style={{ position: "absolute", left: 420, top: 1150, textAlign: "center", width: 240, transform: `scale(${pop(f, F(6.84))})` }}>
              <div style={{ width: 120, height: 120, margin: "0 auto", borderRadius: 60, background: YEL, color: "#1B1B1B", fontFamily: FONT, fontWeight: 900, fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>?</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: YEL, marginTop: 12, whiteSpace: "nowrap" }}>11th: kahin se bhi</div>
            </div>
          )}
        </>
      )}
      {s >= 8.05 && (
        <div data-el="card" data-kind="content" style={{ position: "absolute", left: 70, top: 640, width: 880 }}>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 40, color: WHITE, opacity: ease(f, F(8.05)) }}>har team ka top scorer uthao:</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>{ORDER.map((t, i) => <div key={t} style={{ transform: `scale(${pop(f, F(8.6) + i * 2, 6)})` }}><Chip t={t} s={1.15} /></div>)}</div>
          {s >= 9.83 && <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 96, letterSpacing: -4, color: WHITE, marginTop: 50, transform: `scale(${pop(f, F(9.83))})`, transformOrigin: "0 50%" }}>10 batsman.</div>}
          {s >= 10.93 && <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 96, letterSpacing: -4, color: YEL, transform: `scale(${pop(f, F(10.93))})`, transformOrigin: "0 50%" }}>0 bowler.</div>}
        </div>
      )}
    </Scene>
  );
};

const Rule: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={12.1} to={14.67}>
      <Head at={12.1} kicker="toh rule" lines={["sirf 2026", "ke numbers."]} />
      <div style={{ position: "absolute", left: 70, top: 640, fontFamily: FONT, fontWeight: 700, fontSize: 36, color: WHITE, opacity: ease(f, F(12.8)), lineHeight: 1.5 }}>
        batsman: <span style={{ color: YEL }}>run</span><br />bowler: <span style={{ color: YEL }}>wicket aur economy</span><br /><span style={{ color: DIM, fontSize: 28 }}>data: cricsheet, ipl 2026 ball-by-ball</span>
      </div>
    </Scene>
  );
};

const TOP: Node[] = [
  { n: "01", t: "RR", k: "vaibhav-sooryavanshi", name: "vaibhav sooryavanshi", at: 15.38, detail: "776 run · strike rate 237", dAt: 16.29 },
  { n: "02", t: "GT", k: "shubman-gill", name: "shubman gill", at: 19.12, detail: "732 run", dAt: 19.89 },
  { n: "03", t: "RCB", k: "virat-kohli", name: "virat kohli", at: 21.82, detail: "675 run", dAt: 23.18 },
  { n: "04", t: "DC", k: "kl-rahul", name: "kl rahul", at: 24.62, detail: "593 run · gloves bhi", dAt: 25.62, tag: "WK" },
];
const TopFour: React.FC = () => (
  <Scene from={14.67} to={28.56}>
    <Head at={14.67} lines={["top", "four."]} />
    <Timeline nodes={TOP} slots={["01", "02", "03", "04"]} top={720} step={170} />
  </Scene>
);

const Cut: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  return (
    <Scene from={28.56} to={39.09}>
      <Head at={28.56} kicker="sabse mushkil" lines={["cut."]} />
      {s < 34.13 ? (
        <>
          <Big k="bhuvneshwar-kumar" at={31.31} gray={33.45} />
          <Out at={33.45} />
          <Timeline nodes={[{ n: "03", t: "RCB", k: "virat-kohli", name: "kohli", at: 28.9, detail: "675 run · liya" }, { n: "x", t: "RCB", k: "bhuvneshwar-kumar", name: "bhuvi", at: 31.31, detail: "28 wicket", dAt: 32.44, cut: 33.45 }]} slots={["03", "x"]} top={600} step={170} />
        </>
      ) : (
        <>
          <Big k="abhishek-sharma" at={37.08} gray={38.29} />
          <Out at={38.29} />
          <Timeline nodes={[{ n: "05", t: "SRH", k: "heinrich-klaasen", name: "klaasen", at: 34.8, detail: "624 run", dAt: 36.01 }, { n: "x", t: "SRH", k: "abhishek-sharma", name: "abhishek", at: 37.08, detail: "strike rate 205", cut: 38.29 }]} slots={["05", "x"]} top={600} step={170} />
        </>
      )}
      <div style={{ position: "absolute", left: 70, top: 1250, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: WHITE, opacity: ease(f, F(s < 34.13 ? 31.04 : 37.08)) }}>{s < 34.13 ? "ek team, ek khiladi." : "same team. same rule."}</div>
    </Scene>
  );
};

const Captain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={39.09} to={42.24}>
      <Head at={39.09} kicker="number 6" lines={["shreyas", "iyer."]} />
      <Big k="shreyas-iyer" at={39.3} />
      <div style={{ position: "absolute", left: 70, top: 640, display: "flex", gap: 14, alignItems: "center", opacity: ease(f, F(40.45)) }}>
        <Chip t="PBKS" s={1.2} />
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: "#1B1B1B", background: YEL, borderRadius: 10, padding: "6px 16px", transform: `scale(${pop(f, F(39.86))})` }}>CAPTAIN</div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 730, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: WHITE, opacity: ease(f, F(40.97)), lineHeight: 1.4 }}>498 run<br /><span style={{ color: YEL }}>strike rate 169</span></div>
    </Scene>
  );
};

const Mumbai: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  return (
    <Scene from={42.24} to={49.21}>
      <Head at={42.24} lines={["aur", "mumbai?"]} />
      {s < 45.88 ? (
        <>
          <Big k="jasprit-bumrah" at={42.5} gray={45.17} />
          <div style={{ position: "absolute", left: 70, top: 660, fontFamily: FONT, fontWeight: 700, fontSize: 36, color: WHITE, opacity: ease(f, F(43.04)) }}>bumrah, ipl 2026:</div>
          {s >= 44.57 && <div style={{ position: "absolute", left: 70, top: 720, fontFamily: FONT, fontWeight: 900, fontSize: 120, letterSpacing: -5, color: YEL, transform: `scale(${pop(f, F(44.57))})`, transformOrigin: "0 50%" }}>4 wicket</div>}
          <Out at={45.17} top={1020} />
        </>
      ) : (
        <Timeline nodes={[{ n: "07", t: "MI", k: "ryan-rickelton", name: "ryan rickelton", at: 45.88, detail: "448 run · mi ka top scorer", dAt: 47.67 }]} slots={["07"]} top={720} />
      )}
    </Scene>
  );
};

const ENGINE: Node[] = [
  { n: "08", t: "KKR", k: "sunil-narine", name: "sunil narine", at: 49.74, detail: "economy 6.6", dAt: 51.2 },
  { n: "09", t: "CSK", k: "anshul-kamboj", name: "anshul kamboj", at: 53.06, detail: "21 wicket", dAt: 54.53 },
  { n: "10", t: "LSG", k: "prince-yadav", name: "prince yadav", at: 56.05, detail: "16 wicket", dAt: 57.31 },
];
const Engine: React.FC = () => (
  <Scene from={49.21} to={58.36}>
    <Head at={49.21} lines={["bowling", "attack."]} />
    <Timeline nodes={ENGINE} slots={["08", "09", "10"]} top={720} step={170} />
  </Scene>
);

const Eleventh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene from={58.36} to={62.99}>
      <Head at={58.36} kicker="kahin se bhi" lines={["the 11th."]} />
      <Big k="kagiso-rabada" at={59.6} />
      <div style={{ position: "absolute", left: 70, top: 640, display: "flex", gap: 14, alignItems: "center", opacity: ease(f, F(59.63)) }}><Chip t="GT" s={1.2} /><Chip t="ANY" s={1.2} /></div>
      <div style={{ position: "absolute", left: 70, top: 730, fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: -2, color: WHITE, opacity: ease(f, F(59.95)) }}>kagiso rabada</div>
      <div style={{ position: "absolute", left: 70, top: 820, fontFamily: FONT, fontWeight: 700, fontSize: 36, color: YEL, opacity: ease(f, F(60.68)), lineHeight: 1.35 }}>29 wicket<br />season mein sabse zyada</div>
    </Scene>
  );
};

const XI: [string, string][] = [["vaibhav-sooryavanshi", "RR"], ["shubman-gill", "GT"], ["virat-kohli", "RCB"], ["kl-rahul", "DC"], ["heinrich-klaasen", "SRH"], ["shreyas-iyer", "PBKS"], ["ryan-rickelton", "MI"], ["sunil-narine", "KKR"], ["anshul-kamboj", "CSK"], ["prince-yadav", "LSG"]];
const Final: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  const a = F(62.99);
  return (
    <Scene from={62.99} to={END / 30 + 1}>
      <Head at={62.99} lines={["tumhara", "11th kaun?"]} />
      <div style={{ position: "absolute", left: 100, top: 680, width: 880, display: "flex", flexWrap: "wrap", gap: 26, justifyContent: "center" }}>
        {XI.map(([k, t], i) => <div key={k} style={{ transform: `scale(${pop(f, a + i * 2, 6)})` }}><Face k={k} t={t} size={150} /></div>)}
        <div style={{ width: 150, height: 150, borderRadius: 75, border: `5px dashed ${YEL}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 90, color: YEL, transform: `scale(${pop(f, a + 22, 8)})` }}>?</div>
      </div>
      {s >= 64.27 && <div data-el="card" data-kind="content" style={{ position: "absolute", left: 240, top: 1230, width: 600, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "#1B1B1B", background: YEL, borderRadius: 16, padding: "12px 0", transform: `scale(${pop(f, F(64.27))})` }}>comment karo 👇</div>}
      {s >= 65.32 && <div style={{ position: "absolute", left: 0, top: 1340, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 34, color: WHITE, opacity: ease(f, F(65.32)) }}>follow @odds._.decoded</div>}
    </Scene>
  );
};

const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  const groups: { a: number; b: number }[] = [];
  let i = 0;
  while (i < W.length) { let j = i; while (j < W.length - 1 && j - i < 3 && !/[.?!,:]$/.test(W[j].word)) j++; groups.push({ a: i, b: j }); i = j + 1; }
  const g = groups.find((x, n) => sec >= W[x.a].start - 0.05 && (n === groups.length - 1 || sec < W[groups[n + 1].a].start - 0.05));
  if (!g || sec > LAST + 0.5 || sec >= 62.99) return null;
  return (
    <div data-kind="caption" style={{ position: "absolute", top: 1465, left: 60, width: 960, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, whiteSpace: "nowrap", zIndex: 50, textShadow: "0 3px 10px rgba(0,0,0,0.45)" }}>
      {W.slice(g.a, g.b + 1).map((w, n) => {
        const c = w.word.replace(/\.\.\.$/, "").replace(/[,!?:]+$/, "").replace(/\.$/, "").toLowerCase();
        return <span key={n} style={{ color: sec >= w.start - 0.03 ? (/^\d/.test(c) ? YEL : WHITE) : "rgba(255,255,255,0.4)", marginRight: 12 }}>{c}</span>;
      })}
    </div>
  );
};

const Frame: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 1545, left: 0, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.75)" }}>@odds._.decoded</div>
    <div style={{ position: "absolute", top: 1585, left: 0, width: 1080, textAlign: "center", fontFamily: FONT, fontWeight: 500, fontSize: 18, color: DIM }}>data: cricsheet ipl 2026 · photos: iplt20.com</div>
  </>
);

const CUES = [0, 1.2, 4.34, 5.35, 6.84, 8.05, 9.83, 10.93, 12.1, 14.67, 15.38, 19.12, 21.82, 24.62, 28.56, 31.31, 33.45, 34.8, 37.08, 38.29, 39.09, 42.24, 44.57, 45.17, 45.88, 49.21, 49.74, 53.06, 56.05, 58.36, 59.95, 62.99, 64.27, 65.32];
const HITS = new Set([4.34, 33.45, 38.29, 45.17]);
const Sounds: React.FC = () => (
  <>
    <MusicBed src="music/sport-verdict.wav" volume={0.1} total={END} />
    {CUES.map((t) => <Sfx key={t} at={F(t)} name={HITS.has(t) ? "impact" : [0, 5.35, 14.67, 28.56, 39.09, 42.24, 49.21, 58.36, 62.99].includes(t) ? "whoosh" : "pop"} volume={HITS.has(t) ? 0.5 : 0.32} />)}
  </>
);

export const Reel: React.FC<ReelProps> = ({ brand = oddsDecodedBlue, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 30%, #2468BA 0%, ${BG} 55%, #184E92 100%)` }} />
    <Hook />
    <Teams />
    <Rule />
    <TopFour />
    <Cut />
    <Captain />
    <Mumbai />
    <Engine />
    <Eleventh />
    <Final />
    <Caption />
    <Frame />
    <Sounds />
  </ReelFrame>
);
