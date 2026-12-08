// Registry of reusable scene components, looked up by name from episode.json.
// Every component receives its props from the JSON plus `sceneFrames` (the scene's length in frames).
// Add a component here once; reuse it across episodes.
import type React from "react";
import { ImageScene } from "./ImageScene";
import { StatCompare } from "./StatCompare";
import { TitleCard } from "./TitleCard";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const components: Record<string, React.FC<any>> = {
  ImageScene,
  TitleCard,
  StatCompare,
};
