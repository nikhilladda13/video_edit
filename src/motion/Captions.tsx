// Creator-style captions: 1-3 big words at a time, the spoken word pops and lights up,
// keywords get a coloured pill. Sits low in the safe box.
import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useBrand } from "../brand-context";
import type { Word } from "../timing";

const clean = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export const BigCaptions: React.FC<{ words: Word[]; perChunk?: number; keywords?: string[]; size?: number; holdSec?: number; lowercase?: boolean; pill?: "accent" | "accent2" }> = ({
  words,
  perChunk = 3,
  keywords = [],
  size = 76,
  holdSec = 0.3,
  lowercase = false,
  pill = "accent2",
}) => {
  const b = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (!words.length) return null;

  // Chunks break on sentence punctuation too, so a chunk never spans two sentences.
  const chunks: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => {
    cur.push(i);
    if (cur.length >= perChunk || /[.?!,:]$/.test(w.word)) {
      chunks.push(cur);
      cur = [];
    }
  });
  if (cur.length) chunks.push(cur);

  let current = -1;
  for (let i = 0; i < words.length; i++) {
    if (words[i].start <= t) current = i;
    else break;
  }
  if (current < 0) return null;
  const chunk = chunks.find((c) => c.includes(current))!;
  const last = words[chunk[chunk.length - 1]];
  const next = words[chunk[chunk.length - 1] + 1];
  if (!next && t > last.end + holdSec) return null;

  const keys = new Set(keywords.map(clean));
  return (
    <div data-el="captions" data-kind="caption" style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "6px 34px", fontFamily: b.fontFamily }}>
      {chunk.map((idx) => {
        const w = words[idx];
        const spoken = idx <= current;
        const active = idx === current;
        const isKey = keys.has(clean(w.word));
        const p = spring({ frame: frame - Math.round(w.start * fps), fps, config: { damping: 12, stiffness: 260, mass: 0.6 } });
        const word = w.word.replace(/[.,!?:]+$/, "");
        return (
          <span
            key={idx}
            style={{
              display: "inline-block",
              fontSize: size,
              fontWeight: 900,
              lineHeight: 1.15,
              textTransform: lowercase ? "lowercase" : "uppercase",
              letterSpacing: lowercase ? -2 : -1,
              color: isKey ? "#0A0A12" : b.colors.text,
              background: isKey ? b.colors[pill] : "transparent",
              borderRadius: 16,
              padding: isKey ? "0 16px" : 0,
              opacity: spoken ? 1 : 0.32,
              transform: `scale(${spoken ? (active ? 1 + 0.08 * p : 1) : 0.6}) translateY(${spoken ? (1 - p) * 18 : 18}px)`,
              textShadow: isKey ? "none" : "0 4px 0 rgba(0,0,0,0.55), 0 0 24px rgba(0,0,0,0.6)",
              WebkitTextStroke: isKey ? undefined : "2px rgba(0,0,0,0.35)",
            }}
          >
            {active && !isKey ? <span style={{ color: b.colors.accent }}>{word}</span> : word}
          </span>
        );
      })}
    </div>
  );
};
