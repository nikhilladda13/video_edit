// Ladda's Alphonso Mangoes, reel 1: "Sirf aam nahi, RAJA". Owner's own footage (public/reels/ladda-raja/u*, not committed).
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

const Card: React.FC<{ from: number; top: number; size: number; bg?: string; color?: string; font?: string; children: React.ReactNode }> = ({ from, top, size, bg = CREAM, color = RED, font = ELSIE, children }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  const p = pop(f, from);
  return (
    <div style={{ position: "absolute", left: 60, width: 900, top, display: "flex", justifyContent: "center" }}>
      <div data-el="content" data-kind="content" style={{ background: bg, border: `5px solid ${GOLD}`, borderRadius: 30, padding: "8px 34px 14px", textAlign: "center", fontFamily: font, fontWeight: font === ELSIE ? 900 : 700, fontSize: size, lineHeight: 1.1, color, opacity: fade(f, from, 4), transform: `scale(${0.75 + 0.25 * p})`, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>{children}</div>
    </div>
  );
};

/** The owner's own footage or photo, full screen, with a slow push-in. */
const Shot: React.FC<{ file: string; from: number; to: number; skip?: number; zoom?: number }> = ({ file, from, to, skip = 0, zoom = 0.0008 }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const style: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.02 + (f - from) * zoom + 0.05 * (1 - fade(f, from, 7))})` };
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {file.endsWith(".jpg") ? <Img src={A(file)} style={style} /> : (
        <Sequence from={from}>
          <OffthreadVideo muted src={A(file)} startFrom={Math.round(skip * 30)} style={style} />
        </Sequence>
      )}
    </AbsoluteFill>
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

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const now = f / 30;
  const cover = Boolean((getInputProps() as { cover?: boolean }).cover);
  // one chunk per spoken phrase: word index ranges
  const chunks = [[0, 0], [1, 5], [6, 8], [9, 11], [12, 14], [15, 16], [17, 20], [21, 25], [26, 28], [29, 31], [32, 36], [37, 38], [39, 42], [43, 45], [46, 49], [50, 55], [56, 57]];
  const c = chunks.find(([a], i) => now >= W[a].start - 0.08 && (i === chunks.length - 1 || now < W[chunks[i + 1][0]].start - 0.08));
  if (cover) return <div data-el="content" style={{ position: "absolute", left: 60, width: 900, top: 1360, textAlign: "center", fontFamily: ELSIE, fontWeight: 900, fontSize: 80, color: CREAM, textShadow: "0 5px 18px rgba(0,0,0,0.85)" }}>Ladda’s Alphonso</div>;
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
  const raja = at(6);
  const shake = f >= raja && f < raja + 10 ? Math.sin(f * 3) * (raja + 10 - f) * 1.4 : 0;
  const between = (a: number, b: number) => f >= a && f < b;
  return (
    <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
      <MusicBed src="music/plotbeat.wav" volume={0.05} total={durationInFrames} />
      <SoundTrack id="ladda-raja" volume={0.3} />
      <AbsoluteFill style={{ background: "#000", transform: `translateX(${shake}px) scale(${shake ? 1.03 : 1})` }}>
        <Shot file="u9.mp4" from={S[0]} to={raja} />
        <Shot file="uhold.jpg" from={raja} to={S[1]} zoom={0.0022} />
        <Shot file="ubox1.jpg" from={S[1]} to={S[2]} zoom={0.0014} />
        <Shot file="umango.jpg" from={S[2]} to={S[3]} zoom={0.0014} />
        <Shot file="uclose.mp4" from={S[3]} to={S[4]} skip={5.3} />
        <Shot file="u12.mp4" from={S[4]} to={S[5]} skip={11.6} />
        <Shot file="ubox2.jpg" from={S[5]} to={at(46)} zoom={0.0018} />
        <Shot file="ubox.jpg" from={at(46)} to={S[6]} zoom={0.0018} />
        <Shot file="u13.mp4" from={S[6]} to={S[7]} skip={9.6} zoom={0.0006} />
      </AbsoluteFill>

      {between(0, raja) ? (
        <>
          <Card from={-12} top={240} size={130} bg={RED} color={CREAM}>RUKIYE!</Card>
          <Card from={at(1)} top={430} size={52} color={GREEN} font={JOST}>Yeh sirf aam nahi hai…</Card>
        </>
      ) : null}
      {between(raja, S[1]) ? <Card from={raja} top={250} size={140}>RAJA hai!</Card> : null}
      {between(raja, raja + 40) ? <Sparks from={raja} cx={540} cy={960} r={520} /> : null}

      {between(S[1], S[2]) ? (
        <>
          <Card from={S[1]} top={240} size={64} bg={RED} color={CREAM} font={JOST}>RATNAGIRI</Card>
          <Card from={at(11)} top={370} size={64} bg={GREEN} color={CREAM} font={JOST}>DEVGAD</Card>
          <Card from={at(13)} top={500} size={62}>ka asli Alphonso</Card>
        </>
      ) : null}

      {between(S[2], S[3]) ? <Card from={S[2]} top={250} size={88}>Woh khushboo…</Card> : null}

      {between(S[3], S[4]) ? (
        <>
          <Card from={S[3]} top={240} size={100}>Ek cut…</Card>
          <Card from={at(31)} top={420} size={120} bg={RED} color={CREAM}>SONA!</Card>
          <Sparks from={at(31)} cx={540} cy={960} r={520} />
        </>
      ) : null}

      {between(S[4], S[5]) ? (
        <>
          <Card from={S[4]} top={240} size={60} color={GREEN}>Har kisi ke liye nahi…</Card>
          <Card from={at(37)} top={380} size={80}>Unke liye,</Card>
        </>
      ) : null}

      {between(S[5], S[6]) ? (
        <>
          <Card from={S[5]} top={250} size={130} bg={RED} color={CREAM}>Ladda’s</Card>
          <Card from={S[5] + 6} top={450} size={60} color={GREEN}>Alphonso Mangoes</Card>
        </>
      ) : null}
      {between(S[5], S[6]) ? <Card from={at(46)} top={1180} size={50} color={GREEN} font={JOST}>Seedha aapke ghar tak</Card> : null}

      {f >= S[6] ? (
        <>
          <Card from={S[6]} top={260} size={60}>Season jald aa raha hai</Card>
          <Card from={at(56)} top={420} size={72} bg={RED} color={CREAM} font={JOST}>FOLLOW KIJIYE</Card>
          <Card from={S[6] + 6} top={1140} size={70} color={GREEN}>Ladda’s Alphonso Mangoes</Card>
        </>
      ) : null}

      <Captions />
    </ReelFrame>
  );
};
