// Illustration with a slow camera move, optional cut-out figure layer that moves on its own,
// optional flickering light, and timed text. The workhorse scene of the channel.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { colors, effects } from "../theme";
import { TextOverlay, type TextCue } from "./TextOverlay";

export type ImageSceneProps = {
  /** Path under public/, e.g. "assets/images/x.png". */
  image: string;
  /** Same-size PNG with only the figure (background removed). */
  figure?: string;
  /** The image with the figure erased. Required for the figure to move: without it the
   *  figure would show twice (once in the image, once in the moving layer). */
  plate?: string;
  /** Camera move across the whole scene. */
  move?: "push-in" | "pull-out" | "pan-left" | "pan-right" | "none";
  /** Point the camera pushes toward, 0–1. */
  focusX?: number;
  focusY?: number;
  /** How the figure layer moves relative to the background. */
  figureMotion?: "parallax" | "lean" | "breathe" | "approach";
  /** Flickering warm light, like a lamp or candle. */
  flicker?: boolean;
  /** Darken the image (0–1) so text reads clearly. */
  dim?: number;
  texts?: TextCue[];
  sceneFrames: number;
};

const ease = Easing.inOut(Easing.cubic);

export const ImageScene: React.FC<ImageSceneProps> = ({
  image, figure, plate, move = "push-in", focusX = 0.5, focusY = 0.5, figureMotion = "parallax", flicker, dim = 0, texts = [], sceneFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = interpolate(frame, [0, sceneFrames], [0, 1], { extrapolateRight: "clamp", easing: ease });

  const zoomFrom = move === "pull-out" ? 1.12 : move === "push-in" ? 1.0 : 1.08;
  const zoomTo = move === "pull-out" ? 1.0 : move === "push-in" ? 1.1 : 1.08;
  const scale = zoomFrom + (zoomTo - zoomFrom) * t;
  const panX = move === "pan-left" ? 3 - 6 * t : move === "pan-right" ? -3 + 6 * t : 0; // % of width

  const cam: React.CSSProperties = {
    transform: `translateX(${panX}%) scale(${scale})`,
    transformOrigin: `${focusX * 100}% ${focusY * 100}%`,
  };

  // Figure moves a little more than the background (parallax), plus its own motion.
  const sec = frame / fps;
  let fig = `scale(${1 + 0.025 * t})`;
  if (figureMotion === "lean") fig += ` rotate(${Math.sin(sec * 0.9) * 0.8}deg) translateX(${Math.sin(sec * 0.6) * 6}px)`;
  if (figureMotion === "breathe") fig += ` scaleY(${1 + Math.sin(sec * 1.6) * 0.008})`;
  if (figureMotion === "approach") fig = `scale(${1 + 0.06 * t}) translateY(${-8 * t}px)`;

  const flickerAmt = flicker ? 0.06 * (Math.sin(sec * 13) * 0.5 + Math.sin(sec * 7.3) * 0.5) : 0;

  const imgStyle: React.CSSProperties = { position: "absolute", width: "100%", height: "100%", objectFit: "cover" };

  return (
    <AbsoluteFill style={{ backgroundColor: colors.black, overflow: "hidden" }}>
      <AbsoluteFill style={cam}>
        <Img src={staticFile(figure && plate ? plate : image)} style={imgStyle} />
        {figure && plate ? (
          <AbsoluteFill style={{ transform: fig, transformOrigin: `${focusX * 100}% 100%` }}>
            <Img src={staticFile(figure)} style={imgStyle} />
          </AbsoluteFill>
        ) : null}
      </AbsoluteFill>
      {flicker ? <AbsoluteFill style={{ background: effects.backlight, opacity: 0.35 + flickerAmt, mixBlendMode: "screen" }} /> : null}
      {dim > 0 ? <AbsoluteFill style={{ backgroundColor: colors.black, opacity: dim }} /> : null}
      {texts.map((cue, i) => <TextOverlay key={i} cue={cue} sceneFrames={sceneFrames} />)}
    </AbsoluteFill>
  );
};
