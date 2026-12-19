// CueProbe: used by `npm run sound -- <id>` (tools/sound/cues.mjs). After each frame is drawn it
// lists every visible "atom" of the reel (images, SVGs, text) with its box, opacity and text, and logs
// one line "REEL_CUE {...}". tools/sound/score.py turns those lines into a cue sheet: the exact frame
// where each thing appears, moves, lands or counts, and places a generated sound on it.
// Captions (data-kind="caption") are ignored: they change on every word.
import React, { useLayoutEffect } from "react";
import { useCurrentFrame } from "remotion";

const opacityOf = (el: Element): number => {
  let o = 1;
  for (let e: Element | null = el; e; e = e.parentElement) {
    const s = getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden") return 0;
    o *= parseFloat(s.opacity || "1");
  }
  return o;
};

const keyOf = (el: Element, root: Element): string => {
  const parts: string[] = [];
  for (let e: Element | null = el; e && e !== root; e = e.parentElement) {
    const p: Element | null = e.parentElement;
    const i = p ? Array.prototype.indexOf.call(p.children, e) : 0;
    parts.push(`${e.tagName[0]}${i}`);
  }
  return parts.reverse().join("/");
};

const snapshot = (frame: number) => {
  const root = document.querySelector("[data-reel-root]") ?? document.body;
  const scene = document.querySelector<HTMLElement>("[data-scene]")?.dataset.scene ?? "";
  const out: (string | number)[][] = [];
  const all = Array.from(root.querySelectorAll<HTMLElement | SVGElement>("img, svg, div, span, p, h1, h2, h3"));
  for (const el of all) {
    if (el.closest("[data-kind='caption']") || el.closest("[data-cue-skip]")) continue;
    const tag = el.tagName.toLowerCase();
    let kind = "";
    let text = "";
    if (tag === "img") kind = "img";
    else if (tag === "svg") {
      if (el.parentElement?.closest("svg")) continue;
      kind = "svg";
    } else {
      const own = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => (n.textContent || "").trim()).join(" ").trim();
      if (!own) continue;
      kind = "text";
      text = own.slice(0, 24);
    }
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    if (r.right < 0 || r.bottom < 0 || r.left > 1080 || r.top > 1920) continue;
    const op = opacityOf(el);
    if (op < 0.05) continue;
    out.push([keyOf(el, root), kind, Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height), Math.round(op * 100) / 100, text]);
  }
  return { frame, scene, els: out };
};

export const CueProbe: React.FC = () => {
  const frame = useCurrentFrame();
  // Layout effects run after the whole frame's DOM is committed, so the boxes are this frame's boxes.
  useLayoutEffect(() => {
    // eslint-disable-next-line no-console
    console.log("REEL_CUE " + JSON.stringify(snapshot(frame)));
  }, [frame]);
  return null;
};
