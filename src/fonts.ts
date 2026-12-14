// Google fonts, loaded once. Remotion waits for them before it renders a frame
// (needs internet the first time). Want another font? Import it the same way from
// "@remotion/google-fonts/<FontName>" (list: https://www.remotion.dev/docs/google-fonts)
// and add it to FONTS.
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";

export const FONTS = {
  Inter: loadInter("normal", { weights: ["400", "600", "800"], subsets: ["latin"] }).fontFamily,
  SpaceGrotesk: loadSpaceGrotesk("normal", { weights: ["400", "600", "700"], subsets: ["latin"] }).fontFamily,
  Poppins: loadPoppins("normal", { weights: ["500", "700", "800", "900"], subsets: ["latin"] }).fontFamily,
  Montserrat: loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin"] }).fontFamily,
  Nunito: loadNunito("normal", { weights: ["400", "600", "800"], subsets: ["latin"] }).fontFamily,
  Bricolage: loadBricolage("normal", { weights: ["500", "700", "800"], subsets: ["latin"] }).fontFamily,
  DMSans: loadDMSans("normal", { weights: ["400", "500", "700", "900"], subsets: ["latin"] }).fontFamily,
};

/** Serif for story titles and subtitles (Paisa Plot). Not a brand body font. */
export const SERIF = loadPlayfair("italic", { weights: ["600", "700", "800"], subsets: ["latin"] }).fontFamily;
loadPlayfair("normal", { weights: ["700", "800"], subsets: ["latin"] });

export type FontName = keyof typeof FONTS;
