// Three neutral looks. Copy one into src/brand.ts as a starting point,
// or render a preset directly: npx remotion render Demo-BoldDark
import type { Brand } from "./brand";

export const cleanLight: Brand = {
  colors: { bg: "#F5F5F2", surface: "#FFFFFF", text: "#14161A", accent: "#2B6CF6", accent2: "#12B886" },
  font: "Inter",
  radius: 32,
  shadow: true,
  handle: "@yourhandle",
};

export const boldDark: Brand = {
  colors: { bg: "#0D0F14", surface: "#1B1F29", text: "#F4F5F7", accent: "#F5C518", accent2: "#38D6E8" },
  font: "SpaceGrotesk",
  radius: 12,
  shadow: false,
  handle: "@yourhandle",
};

export const softPastel: Brand = {
  colors: { bg: "#FBF3EC", surface: "#FFFFFF", text: "#2A2433", accent: "#E8590C", accent2: "#7C5CFC" },
  font: "Nunito",
  radius: 44,
  shadow: true,
  handle: "@yourhandle",
};

export const neonPulse: Brand = {
  colors: { bg: "#07070F", surface: "#151528", text: "#F6F5FF", accent: "#9B7BFF", accent2: "#2EE6A8", warn: "#FF4D6D" },
  font: "Poppins",
  radius: 28,
  shadow: true,
  handle: "@yourhandle",
};

/** Cricket broadcast look (deep blue, cyan, gold), for match previews. */
export const cricketBlue: Brand = {
  colors: { bg: "#051A2C", surface: "#0C3555", text: "#FFFFFF", accent: "#4FC3F7", accent2: "#FFC94A", warn: "#FF5A5F" },
  font: "Montserrat",
  radius: 22,
  shadow: true,
  handle: "@yourhandle",
};

/** Cricket gold: black + gold + silver, green "up" line, red ball. */
export const oddsDecoded: Brand = {
  colors: { bg: "#070605", surface: "#2A2112", text: "#F4EFE3", accent: "#E9B949", accent2: "#45D46F", warn: "#E5383B" },
  font: "Montserrat", radius: 20, shadow: true, handle: "@your.handle",
};

/** Cricket blue broadcast look (used by the IPL rating reels). */
export const oddsDecodedBlue: Brand = {
  colors: { bg: "#051A2C", surface: "#0C3555", text: "#FFFFFF", accent: "#4FC3F7", accent2: "#FFC94A", warn: "#FF5A5F" },
  font: "Montserrat", radius: 22, shadow: true, handle: "@your.handle",
};

export const PRESETS = { neonPulse, cricketBlue, oddsDecoded, oddsDecodedBlue, cleanLight, boldDark, softPastel };
