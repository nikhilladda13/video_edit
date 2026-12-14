// ONE place to make the kit yours. Change these values and every component
// (title, card, number, sticker, captions, end card, mascot) re-skins itself.
import type { FontName } from "./fonts";

export type Brand = {
  colors: {
    bg: string; // video background
    surface: string; // cards and caption strip
    text: string; // main text
    accent: string; // highlights, big numbers, active caption word, mascot body
    accent2: string; // stickers and small details
    warn?: string; // bad numbers, "don't do this" (optional)
  };
  font: FontName; // see src/fonts.ts
  radius: number; // corner roundness in px (0 = sharp)
  shadow: boolean; // soft drop shadow under cards
  handle: string; // shown above the title and on the end card
};

// House look: "neonPulse" (dark, violet + mint, Poppins). Older light look: PRESETS.cleanLight.
export const brand: Brand = {
  colors: {
    bg: "#07070F",
    surface: "#151528",
    text: "#F6F5FF",
    accent: "#9B7BFF",
    accent2: "#2EE6A8",
    warn: "#FF4D6D",
  },
  font: "Poppins",
  radius: 28,
  shadow: true,
  handle: "@odds._.decoded",
};
