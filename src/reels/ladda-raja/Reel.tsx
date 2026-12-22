// Ladda's Alphonso Mangoes, reel 1: "Sirf aam nahi, RAJA". Uses only Ladda's brand colours.
import React from "react";
import { AbsoluteFill, getInputProps, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadElsie } from "@remotion/google-fonts/ElsieSwashCaps";
import { loadFont as loadJost } from "@remotion/google-fonts/Jost";
import { brand as myBrand } from "../../brand";
import { ReelFrame, type ReelProps } from "../../components";
import { MusicBed, SoundTrack } from "../../motion";
import { timing } from "../../timing";
import words from "../../../public/reels/ladda-raja/captions.words.json";

const ELSIE = loadElsie("normal", { weights: ["900"] }).fontFamily;
const JOST = loadJost("normal", { weights: ["600", "700"] }).fontFamily;
const RED = "#C4161C", CREAM = "#FFFBEE", GOLD = "#E8A91F", GREEN = "#2E5A1E";
const A = (f: string) => staticFile(`reels/ladda-raja/${f}`);
const W = words as { word?: string; text?: string; start: number; end: number }[];

export const t = timing(words);
export const AUDIO = "reels/ladda-raja/vo.wav";
export const durationInFrames = t.duration() + 45;
const at = (i: number) => Math.max(0, Math.round(W[i].start * 30) - 2);

const pop = (f: number, from: number, damping = 13) => spring({ frame: f - from, fps: 30, config: { damping, mass: 0.7 } });
const fade = (f: number, from: number, d = 6) => interpolate(f, [from, from + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Text: React.FC<{ from: number; top: number; size: number; color?: string; font?: string; children: React.ReactNode }> = ({ from, top, size, color = RED, font = ELSIE, children }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  const p = pop(f, from);
  return (
    <div data-el="content" data-kind="content" style={{ position: "absolute", left: 60, width: 900, top, textAlign: "center", fontFamily: font, fontWeight: font === ELSIE ? 900 : 700, fontSize: size, lineHeight: 1.08, color, opacity: fade(f, from, 4), transform: `scale(${0.7 + 0.3 * p})`, textShadow: "0 4px 0 rgba(255,255,255,0.9)" }}>{children}</div>
  );
};

const Pill: React.FC<{ from: number; top: number; bg: string; children: React.ReactNode }> = ({ from, top, bg, children }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return (
    <div data-el="content" data-kind="content" style={{ position: "absolute", left: 200, width: 680, top, height: 104, borderRadius: 60, background: bg, color: CREAM, border: `5px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: JOST, fontWeight: 700, fontSize: 56, letterSpacing: 4, transform: `translateX(${(1 - pop(f, from)) * 900}px)` }}>{children}</div>
  );
};

const Sparks: React.FC<{ from: number; cx: number; cy: number; r: number }> = ({ from, cx, cy, r }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  return (
    <>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2 + i, k = ((f - from) / 40 + i / 16) % 1;
        const s = 14 + (i % 4) * 7;
        return <div key={i} data-cue-skip style={{ position: "absolute", left: cx + Math.cos(a) * r * (0.55 + 0.6 * k), top: cy + Math.sin(a) * r * (0.55 + 0.6 * k), width: s, height: s, background: GOLD, transform: "rotate(45deg)", borderRadius: 3, opacity: (1 - k) * 0.85 }} />;
      })}
    </>
  );
};

/** Real footage in a gold-framed window. */
const Clip: React.FC<{ file: string; from: number; skip?: number; pos?: string; children?: React.ReactNode }> = ({ file, from, skip = 0, pos = "50% 50%", children }) => {
  const f = useCurrentFrame();
  return (
    <div data-el="content" data-kind="content" style={{ position: "absolute", left: 60, top: 610, width: 900, height: 740, transform: `scale(${0.94 + 0.06 * pop(f, from)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 40, overflow: "hidden", background: "#000" }}>
        <Sequence from={from}>
          <OffthreadVideo muted src={A(file)} startFrom={skip} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1 + Math.max(0, f - from) * 0.0009})` }} />
        </Sequence>
      </div>
      <div style={{ position: "absolute", inset: 0, borderRadius: 40, border: `8px solid ${GOLD}` }} />
      {children}
    </div>
  );
};

/** The hook reveal: a whole mango on black, then the crown drops onto it. */
const Raja: React.FC<{ from: number; crownAt: number }> = ({ from, crownAt }) => {
  const f = useCurrentFrame();
  const d = pop(f, crownAt, 11);
  return (
    <div data-el="content" data-kind="content" style={{ position: "absolute", left: 60, top: 610, width: 900, height: 740 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 40, overflow: "hidden", background: "#000", border: `8px solid ${GOLD}` }}>
        <Sequence from={from}>
          <OffthreadVideo muted src={A("c11782.mp4")} style={{ position: "absolute", left: 110, top: 110, width: 1216, height: 684, maxWidth: "none" }} />
        </Sequence>
        <div style={{ position: "absolute", left: 108, top: 0, width: 150, height: "100%", background: "linear-gradient(90deg, #000, rgba(0,0,0,0))" }} />
      </div>
      {f >= crownAt ? <Img src={A("crown-raw.png")} style={{ position: "absolute", left: 300, top: -40, width: 330, transform: `translateY(${(1 - d) * -600}px) rotate(8deg)`, opacity: fade(f, crownAt, 3) }} /> : null}
    </div>
  );
};

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const now = f / 30;
  const cover = Boolean((getInputProps() as { cover?: boolean }).cover);
  // one chunk per spoken phrase: word index ranges
  const chunks = [[0, 0], [1, 5], [6, 8], [9, 11], [12, 14], [15, 16], [17, 20], [21, 25], [26, 28], [29, 31], [32, 36], [37, 38], [39, 42], [43, 45], [46, 49], [50, 55], [56, 59]];
  const c = chunks.find(([a], i) => now >= W[a].start - 0.08 && (i === chunks.length - 1 || now < W[chunks[i + 1][0]].start - 0.08));
  if (cover) return <div data-el="content" style={{ position: "absolute", left: 60, width: 900, top: 1385, textAlign: "center", fontFamily: ELSIE, fontWeight: 900, fontSize: 76, color: GREEN }}>Ladda’s Alphonso</div>;
  if (!c) return null;
  return (
    <div data-kind="caption" style={{ position: "absolute", left: 60, width: 900, top: 1380, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(255,255,255,0.94)", border: `4px solid ${GOLD}`, borderRadius: 26, padding: "12px 28px", textAlign: "center", fontFamily: JOST, fontWeight: 700, fontSize: 48, lineHeight: 1.2 }}>
        {W.slice(c[0], c[1] + 1).map((w, i) => <span key={i} style={{ color: now >= w.start - 0.05 ? RED : GREEN, marginRight: 14, display: "inline-block" }}>{w.word ?? w.text}</span>)}
      </div>
    </div>
  );
};

export const Reel: React.FC<ReelProps> = ({ brand = myBrand, debugSafeZones, probe }) => {
  const f = useCurrentFrame();
  const S = [0, at(9), at(15), at(26), at(32), at(43), at(50), durationInFrames];
  const scene = S.findIndex((s, i) => f >= s && f < S[i + 1]);
  const local = f - S[scene];
  const raja = at(7);
  const shake = f >= raja && f < raja + 10 ? Math.sin(f * 3) * (raja + 10 - f) * 1.6 : 0;
  return (
    <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
      <MusicBed src="music/plotbeat.wav" volume={0.09} total={durationInFrames} />
      <SoundTrack id="ladda-raja" volume={0.55} />
      <AbsoluteFill style={{ background: `radial-gradient(900px 900px at 50% 48%, #FFE9A8 0%, ${CREAM} 70%)` }} />
      <div data-cue-skip style={{ position: "absolute", inset: 28, border: `6px solid ${GOLD}`, borderRadius: 40 }} />

      {scene === 0 ? (
        <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
          {f < at(6) ? (
            <>
              <Text from={-12} top={250} size={150}>RUKIYE!</Text>
              <Text from={at(1)} top={450} size={62} color={GREEN} font={JOST}>Yeh sirf aam nahi hai…</Text>
              <Clip file="c9316.mp4" from={0} skip={20} pos="45% 50%" />
            </>
          ) : (
            <>
              <Text from={raja} top={260} size={160}>RAJA hai!</Text>
              <Raja from={at(6)} crownAt={raja} />
              <Sparks from={raja} cx={540} cy={900} r={520} />
            </>
          )}
        </AbsoluteFill>
      ) : null}

      {scene === 1 ? (
        <>
          <Pill from={S[1]} top={240} bg={RED}>RATNAGIRI</Pill>
          <Pill from={at(11)} top={366} bg={GREEN}>DEVGAD</Pill>
          <Text from={at(13)} top={496} size={70}>ka asli Alphonso</Text>
          <Clip file="c11782.mp4" from={S[1]} skip={420} pos="12% 50%" />
        </>
      ) : null}

      {scene === 2 ? (
        <>
          <Text from={S[2]} top={270} size={104}>Woh khushboo…</Text>
          <Text from={at(19)} top={440} size={48} color={GREEN} font={JOST}>dabba khulte hi, poore ghar mein</Text>
          <Clip file="c43917.mp4" from={S[2]} skip={180} pos="55% 50%" />
        </>
      ) : null}

      {scene === 3 ? (
        <>
          <Text from={S[3]} top={270} size={130}>Ek cut…</Text>
          <Text from={at(31)} top={430} size={140} color={GOLD}>SONA!</Text>
          <Clip file="c9315.mp4" from={S[3]} skip={90} />
          <Sparks from={at(31)} cx={540} cy={960} r={520} />
        </>
      ) : null}

      {scene === 4 ? (
        <>
          <Text from={S[4]} top={260} size={68} color={GREEN}>Har kisi ke liye nahi…</Text>
          <Text from={at(37)} top={385} size={96}>Unke liye,</Text>
          <Text from={at(39)} top={505} size={56} color={GREEN} font={JOST}>jinhe sabse accha chahiye</Text>
          <Clip file="c9316.mp4" from={S[4]} skip={300} />
        </>
      ) : null}

      {scene >= 5 ? (
        <>
          <Img data-el="content" data-kind="content" src={A("logo.png")} style={{ position: "absolute", left: scene === 5 ? 90 : 180, top: scene === 5 ? 330 : 230, width: scene === 5 ? 840 : 720, transform: `scale(${scene === 5 ? 0.75 + 0.25 * pop(f, S[5]) : 1})` }} />
          {scene === 5 ? <Text from={at(46)} top={1280} size={54} color={GREEN} font={JOST}>Seedha aapke ghar tak</Text> : null}
          {scene === 6 ? (
            <>
              <Text from={S[6]} top={965} size={56} color={GREEN} font={JOST}>Is season ka dabba chahiye?</Text>
              <Pill from={at(56)} top={1060} bg={RED}>COMMENT: AAM</Pill>
              <Text from={at(56) + 8} top={1200} size={44} color={GREEN} font={JOST}>80731 20480 · 81239 93206</Text>
              <Text from={at(56) + 12} top={1270} size={34} color={RED} font={JOST}>Home delivery · Kalaburagi</Text>
            </>
          ) : null}
        </>
      ) : null}

      <Captions />
    </ReelFrame>
  );
};
