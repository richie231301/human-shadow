// Shape of episodes/<slug>/episode.json. Keep in sync with episodes/_template/episode.json.

export type Source = {
  title: string;
  author?: string;
  year?: number;
  url?: string;
};

export type Scene = {
  id: string;
  /** Section of the episode, e.g. "hook", "intro", "chapter-1", "outro". */
  section: string;
  durationSec: number;
  narration: string;
  /** Name of a component in src/components (see src/components/index.ts). */
  component: string;
  props?: Record<string, unknown>;
  /** Asset ids from public/assets/index.json. */
  assets?: string[];
};

export type Episode = {
  id: string;
  title: string;
  status: "research" | "script" | "production" | "preview" | "final";
  topic: string;
  targetMinutes: number;
  thesis: string;
  sources: Source[];
  voiceover?: string;
  music?: string;
  scenes: Scene[];
};
