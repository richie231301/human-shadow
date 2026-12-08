// Global finishing layers: film grain and vignette. Rendered once over the whole episode.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { effects } from "../theme";

export const FilmGrain: React.FC = () => {
  // New noise pattern every 2 frames gives a filmic flicker.
  const seed = Math.floor(useCurrentFrame() / 2) % 100;
  return (
    <AbsoluteFill style={{ opacity: effects.grainOpacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ background: effects.vignette, pointerEvents: "none" }} />
);
