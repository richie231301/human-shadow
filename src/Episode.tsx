import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { components } from "./components";
import { secondsToFrames } from "./config";
import type { Episode as EpisodeData } from "./types/episode";

// Renders any episode.json: one <Series.Sequence> per scene.
export const Episode: React.FC<{ episode: EpisodeData }> = ({ episode }) => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Series>
      {episode.scenes.map((scene) => {
        const Component = components[scene.component];
        return (
          <Series.Sequence
            key={scene.id}
            durationInFrames={secondsToFrames(scene.durationSec)}
          >
            {Component ? (
              <Component {...scene.props} />
            ) : (
              <AbsoluteFill
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#888",
                  fontSize: 40,
                  fontFamily: "sans-serif",
                }}
              >
                Missing component: {scene.component}
              </AbsoluteFill>
            )}
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
