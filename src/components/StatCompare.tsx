// Animated comparison of percentages, e.g. study results. Each bar grows when the narrator says it.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, effects, fonts, motion, type } from "../theme";

export type StatItem = { label: string; value: number; atSec: number; highlight?: boolean };

export const StatCompare: React.FC<{ heading?: string; items: StatItem[]; source?: string; sceneFrames: number }> = ({ heading, items, source }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maxH = 520;
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{ background: effects.backlight, opacity: 0.6 }} />
      {heading ? (
        <div style={{ position: "absolute", top: 110, fontFamily: fonts.title, fontWeight: type.titleWeight, fontSize: 64, color: colors.cream, textTransform: "uppercase", opacity: interpolate(frame, [0, fps * 0.6], [0, 1], { extrapolateRight: "clamp" }) }}>
          {heading}
        </div>
      ) : null}
      <div style={{ display: "flex", gap: 160, alignItems: "flex-end", height: maxH + 160, marginTop: 80 }}>
        {items.map((it) => {
          const start = Math.round(it.atSec * fps);
          const p = spring({ frame: frame - start, fps, config: motion.spring, durationInFrames: Math.round(fps * 1.4) });
          const shown = Math.round(it.value * p);
          const color = it.highlight ? colors.glow : colors.rust;
          return (
            <div key={it.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 460, opacity: frame >= start ? 1 : 0 }}>
              <div style={{ fontFamily: fonts.title, fontWeight: type.titleWeight, fontSize: 130, color: it.highlight ? colors.cream : colors.paper, textShadow: effects.textShadow }}>{shown}%</div>
              <div style={{ width: 200, height: (maxH * it.value * p) / 100, backgroundColor: color, boxShadow: it.highlight ? `0 0 60px ${colors.glow}66` : "none" }} />
              <div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: 34, color: colors.paper, marginTop: 24, textAlign: "center", lineHeight: 1.25, whiteSpace: "pre-line" }}>{it.label}</div>
            </div>
          );
        })}
      </div>
      {source ? (
        <div style={{ position: "absolute", bottom: 60, right: 90, fontFamily: fonts.body, fontSize: 24, color: colors.paper, opacity: 0.6 }}>{source}</div>
      ) : null}
    </AbsoluteFill>
  );
};
