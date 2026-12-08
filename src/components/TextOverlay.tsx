// Timed on-screen text in the channel style. Used inside scenes.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, effects, fonts, type } from "../theme";

export type TextCue = {
  text: string;
  /** Seconds from scene start. */
  atSec: number;
  /** Seconds visible; default: until scene end. */
  forSec?: number;
  style?: "title" | "caption" | "quote";
  position?: "top" | "center" | "bottom";
};

const styleFor = (s: TextCue["style"]): React.CSSProperties => {
  if (s === "caption")
    return { fontFamily: fonts.body, fontWeight: 500, fontSize: type.subtitleSize, color: colors.paper, letterSpacing: "0.04em", textTransform: "uppercase" };
  if (s === "quote")
    return { fontFamily: fonts.body, fontWeight: 500, fontSize: 60, color: colors.cream, fontStyle: "italic" };
  return { fontFamily: fonts.title, fontWeight: type.titleWeight, fontSize: type.titleSize, color: colors.cream, textTransform: "uppercase", letterSpacing: type.titleTracking, lineHeight: type.lineHeight };
};

export const TextOverlay: React.FC<{ cue: TextCue; sceneFrames: number }> = ({ cue, sceneFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = Math.round(cue.atSec * fps);
  const end = cue.forSec ? start + Math.round(cue.forSec * fps) : sceneFrames;
  if (frame < start || frame > end) return null;
  const fade = Math.round(0.5 * fps);
  const opacity = interpolate(frame, [start, start + fade, end - fade, end], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rise = interpolate(frame, [start, start + fps], [24, 0], { extrapolateRight: "clamp" });
  const pos = cue.position ?? "bottom";
  return (
    <AbsoluteFill
      style={{
        justifyContent: pos === "top" ? "flex-start" : pos === "center" ? "center" : "flex-end",
        alignItems: "center",
        padding: "110px 160px",
        textAlign: "center",
      }}
    >
      <div style={{ ...styleFor(cue.style), opacity, transform: `translateY(${rise}px)`, textShadow: effects.textShadow, maxWidth: 1700, textWrap: "balance" }}>
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
