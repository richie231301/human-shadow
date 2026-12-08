# The Human Shadow — Video Production System

YouTube channel on psychology: human behavior, manipulation, relationships, power, cognitive biases and psychological experiments. Output: original 8–12 minute animated educational episodes.

## Stack
- Remotion 4 + React + TypeScript. Long-form output: **1920x1080, 30 FPS** (set in `src/config.ts`).
- `npm run studio` (preview), `npm run preview` (first 10 s to `out/preview.mp4`), `npm run render -- out/<slug>.mp4`, `npm run typecheck`, `npm run assets:index`.

## Layout
- `src/Root.tsx`: registers the `Episode` composition and imports the current episode's JSON.
- `src/Episode.tsx`: renders any episode JSON, one scene after another.
- `src/components/`: reusable scene components, registered by name in `src/components/index.ts`.
- `src/types/episode.ts`: episode JSON types.
- `src/theme.ts`: channel style (colors, fonts, effects, motion). All visuals use it; don't hardcode colors.
- `episodes/<slug>/episode.json`: one folder per episode. Copy `episodes/_template/`.
- `public/assets/`: images, audio (music/sfx/voiceover), fonts, video. **`public/assets/index.json` is the asset index.**
- `out/`: renders (generated; never read).

## Token rules
- Do not scan the whole project unless required. Read only files relevant to the current task.
- Find assets through `public/assets/index.json`, not by listing folders.
- Never read rendered videos, `out/`, `build/`, `node_modules/` or large logs into context. Use `tail` on logs.
- Keep responses concise.

## Code rules
- Reuse existing components and assets before creating new ones.
- Do not rewrite working code unnecessarily; make minimal, targeted edits.
- New reusable component: add it to `src/components/` and register it in `src/components/index.ts`.
- New asset: add the file under `public/assets/<category>/`, run `npm run assets:index`, then fill in its description and tags.
- Ask for approval before major architectural changes (new dependencies, changing the episode schema, render settings or folder layout).

## Production rules
- Follow the `human-shadow-production` skill (`.claude/skills/human-shadow-production/SKILL.md`) for the step-by-step pipeline, components and ElevenLabs settings.
- Narrator: ElevenLabs voice **Victor** (`U1nBX3lzKSM937PaYYfk`), model `eleven_v4`, one take per generation. Voiceovers cost credits: estimate first for full episodes.
- Every episode is defined in structured JSON (`episode.json`): metadata, sources, scenes (narration, component, props, asset ids).
- Render a short preview (`npm run preview`) and get approval before rendering a full episode.
- Content must be original and researched: cite real studies and sources in `sources`, avoid pop-psych myths, explain rather than diagnose.
- Never recycle an entire episode with minor changes. Each episode needs a new topic, script and structure; reuse components, not episodes.
