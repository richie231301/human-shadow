import React from "react";
import { Composition } from "remotion";
import { Episode } from "./Episode";
import { VIDEO, secondsToFrames } from "./config";
import type { Episode as EpisodeData } from "./types/episode";
// Point this at the episode in production.
import current from "../episodes/ep001-the-small-yes/episode.json";

const episode = current as EpisodeData;

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Episode"
    component={Episode}
    width={VIDEO.width}
    height={VIDEO.height}
    fps={VIDEO.fps}
    durationInFrames={Math.max(
      1,
      episode.scenes.reduce((sum, s) => sum + secondsToFrames(s.durationSec), 0),
    )}
    defaultProps={{ episode }}
  />
);
