// Channel visual style, from public/assets/images/style-reference.png.
// Flat vintage-poster illustration: dark brown/black, burnt orange, cream text,
// silhouettes, warm rim light, film grain, heavy vignette. All components use these tokens.
import { loadFont as loadBarlow } from "@remotion/google-fonts/Barlow";
import { loadFont as loadSpecialElite } from "@remotion/google-fonts/SpecialElite";

export const colors = {
  black: "#120A07", // deepest shadows, silhouettes
  bg: "#24140F", // default background
  bgWarm: "#3A1D14", // lifted background / panels
  rust: "#8E3A1C", // mid-tone shapes, chess squares
  orange: "#C95A2A", // main illustration color (shirts, heart)
  glow: "#E8894A", // highlights, light sources
  cream: "#F1C9A0", // titles
  paper: "#F6DFC6", // subtitles, body text
} as const;

// Only the weights we use are loaded, to keep renders fast.
// Title font chosen by the channel owner: Special Elite (typewriter, "case file" feel). One weight only.
const specialElite = loadSpecialElite("normal", { weights: ["400"], subsets: ["latin"] });
const barlow = loadBarlow("normal", { weights: ["500"], subsets: ["latin"] });

export const fonts = {
  title: `${specialElite.fontFamily}, 'Courier New', monospace`, // uppercase typewriter titles
  body: `${barlow.fontFamily}, 'Helvetica Neue', Arial, sans-serif`, // subtitles, captions
} as const;

export const type = {
  titleSize: 104,
  titleWeight: 400,
  titleTracking: "0.02em",
  subtitleSize: 44,
  subtitleWeight: 500,
  lineHeight: 1.1,
} as const;

export const effects = {
  // Radial vignette: bright warm center, near-black edges.
  vignette: `radial-gradient(ellipse at center, transparent 35%, ${colors.black} 100%)`,
  // Warm light source behind a subject.
  backlight: `radial-gradient(circle at 50% 40%, ${colors.glow}55 0%, transparent 60%)`,
  grainOpacity: 0.12,
  textShadow: `0 4px 18px ${colors.black}`,
} as const;

export const motion = {
  // Slow, deliberate, ominous. Prefer fades, slow pushes and parallax over bouncy springs.
  fadeSec: 0.8,
  kenBurnsScale: 1.08, // slow push-in across a scene
  spring: { damping: 200 }, // smooth, no overshoot
} as const;
