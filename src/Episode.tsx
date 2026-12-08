import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, Series, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { components } from "./components";
import { FilmGrain, Vignette } from "./components/effects";
import { secondsToFrames } from "./config";
import { colors } from "./theme";
import type { AudioCue, Episode as EpisodeData } from "./types/episode";

// Fades each scene in and out through black, so cuts feel deliberate.
const SceneFade: React.FC<{ frames: number; children: React.ReactNode }> = ({ frames, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.min(Math.round(0.35 * fps), Math.floor(frames / 4));
  const opacity = interpolate(frame, [0, f, frames - f, frames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const AudioTrack: React.FC<{ cue: AudioCue }> = ({ cue }) => {
  const { fps } = useVideoConfig();
  const len = cue.durationSec ? secondsToFrames(cue.durationSec) : undefined;
  const fadeIn = secondsToFrames(cue.fadeInSec ?? 0);
  const fadeOut = secondsToFrames(cue.fadeOutSec ?? 0);
  const vol = cue.volume ?? 1;
  return (
    <Sequence from={secondsToFrames(cue.atSec)} durationInFrames={len} layout="none">
      <Audio
        src={staticFile(cue.src)}
        trimBefore={cue.trimStartSec ? Math.round(cue.trimStartSec * fps) : undefined}
        volume={(f) => {
          let v = vol;
          if (fadeIn > 0) v *= Math.min(1, f / fadeIn);
          if (fadeOut > 0 && len) v *= Math.min(1, Math.max(0, (len - f) / fadeOut));
          return v;
        }}
      />
    </Sequence>
  );
};

// Renders any episode.json: scenes in order, audio cues on top, grain and vignette over everything.
export const Episode: React.FC<{ episode: EpisodeData }> = ({ episode }) => (
  <AbsoluteFill style={{ backgroundColor: colors.black }}>
    <Series>
      {episode.scenes.map((scene) => {
        const Component = components[scene.component];
        const frames = secondsToFrames(scene.durationSec);
        return (
          <Series.Sequence key={scene.id} durationInFrames={frames} name={scene.id}>
            <SceneFade frames={frames}>
              {Component ? (
                <Component {...scene.props} sceneFrames={frames} />
              ) : (
                <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "#888", fontSize: 40, fontFamily: "sans-serif" }}>
                  Missing component: {scene.component}
                </AbsoluteFill>
              )}
            </SceneFade>
          </Series.Sequence>
        );
      })}
    </Series>
    <Vignette />
    <FilmGrain />
    {(episode.audio ?? []).map((cue, i) => (
      <AudioTrack key={i} cue={cue} />
    ))}
  </AbsoluteFill>
);
