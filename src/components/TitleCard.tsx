// Full-screen title on a dark, backlit background. For concept names and chapter titles.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, effects, fonts, type } from "../theme";

export const TitleCard: React.FC<{ title: string; subtitle?: string; atSec?: number; sceneFrames: number }> = ({ title, subtitle, atSec = 0.2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = Math.round(atSec * fps);
  const appear = interpolate(frame, [start, start + fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subAppear = interpolate(frame, [start + fps * 0.6, start + fps * 1.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Title settles from slightly large and blurred. Never animate letter-spacing or font size:
  // that re-wraps the lines mid-animation and the words jump.
  const settle = interpolate(appear, [0, 1], [1.06, 1]);
  const blur = interpolate(appear, [0, 1], [8, 0]);
  const glow = interpolate(frame, [start, start + fps * 3], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      <AbsoluteFill style={{ background: effects.backlight, opacity: glow }} />
      <div style={{ fontFamily: fonts.title, fontWeight: type.titleWeight, fontSize: type.titleSize, color: colors.cream, textTransform: "uppercase", letterSpacing: type.titleTracking, lineHeight: type.lineHeight, opacity: appear, transform: `scale(${settle})`, filter: `blur(${blur}px)`, textShadow: effects.textShadow, maxWidth: 1600, textWrap: "balance", whiteSpace: "pre-line" }}>
        {title}
      </div>
      {subtitle ? (
        <div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: type.subtitleSize, color: colors.paper, marginTop: 28, opacity: subAppear }}>{subtitle}</div>
      ) : null}
    </AbsoluteFill>
  );
};
