// Page themes for the Depth-Layered Kinetic Captions template. Same mascot identity, only colours/props change.
export type DepthTheme = {
  page: string;          // small brand label
  bg: string;            // base background
  glow: string;          // radial glow behind the character
  accent: string;        // neon keyword / ribbon colour
  accent2: string;       // secondary highlight
  ink: string;           // dark text on accent
  text: string;          // caption base colour
  outfit: string;        // hoodie / jersey colour
  outfitSheen: string;
  trim: string;          // drawstrings, chest logo
  chest: string;         // chest logo glyph
  backdrop: "money" | "stadium";
};

export const PAISA_PLOT: DepthTheme = {
  page: "paisa plot.", bg: "#050705", glow: "rgba(170,255,40,0.30)", accent: "#C6FF3D", accent2: "#7CFFB2", ink: "#0A0D06", text: "#FFFFFF",
  outfit: "#15171A", outfitSheen: "#3A4A22", trim: "#C6FF3D", chest: "₹", backdrop: "money",
};

export const ODDS_DECODED: DepthTheme = {
  page: "odds decoded", bg: "#050B1F", glow: "rgba(60,130,255,0.35)", accent: "#FFC93C", accent2: "#3DA5FF", ink: "#0B1A3F", text: "#FFFFFF",
  outfit: "#1E4FD8", outfitSheen: "#7FB0FF", trim: "#FFC93C", chest: "OD", backdrop: "stadium",
};
