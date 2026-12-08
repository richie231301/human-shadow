---
name: human-shadow-production
description: Produce a Human Shadow episode or sample end to end - script, ElevenLabs voiceover/images/music/SFX, Remotion animation from episode.json, preview and render. Use for any new episode, sample, scene or asset for the channel.
---

# Human Shadow production

Read `CLAUDE.md` first. Reference build: `episodes/sample-foot-in-the-door/` (script.md + episode.json).

## Pipeline
1. **Script** → `episodes/<slug>/script.md`. Hook in the first 5 s (warning, contradiction or personal stake), real study with numbers, why it works, name of the concept, closing question to the viewer. Cite sources. ~150 words per minute.
2. **Voiceover** (ElevenLabs `creative_generate_speech`): Victor `U1nBX3lzKSM937PaYYfk`, `eleven_v4`, `generations_count: 1`. Light tags only: `[calm, low]`, `[pause]`, `[slower]`, `[softly]`. Re-record only the changed lines, never the whole script. Download to `public/assets/audio/voiceover/<slug>-<part>.mp3`.
3. **Timing**: get sentence boundaries for free with
   `npx remotion ffmpeg -i <vo.mp3> -af silencedetect=noise=-35dB:d=0.35 -f null -` and cut scenes on pauses.
4. **Illustrations** (`creative_generate_image`, `gpt-image-2.5-sunburst`, `generations_count: 1`, ~190 credits). Prompt pattern:
   `Wide 16:9 landscape. Flat vintage poster illustration. <scene>. Dark brown and near-black background, burnt orange and rust tones, cream highlights, warm backlight glow, bold silhouettes, subtle film grain, heavy vignette. No text, no lettering.`
   One image per 5–10 s of narration; reuse an image with a different camera focus when the narration revisits it.
5. **Moving figures** (optional, ~270 credits per image) need TWO files, or the figure shows twice:
   - cut-out: `creative_generate_in_flow` node_type `image-generation`, model `birefnet-v2-bg-removal`, `connect_from` the image's node → `<image>-figure.png` (~30).
   - clean plate (image with the figure erased): model `flux-1-kontext`, `connect_from` the image's node, prompt "Remove <figure>. Keep everything else exactly the same: <list key elements>, colors, style and framing." (~242). Output is 1392x752: fit with `sips -s format png -z 720 1280 <in> --out <image>-plate.png`.
   Never move a figure without a plate. Several people in one cut-out move as one unit, so use `parallax`, not `lean`.
6. **Music**: reuse `public/assets/audio/music/` tracks first (check the asset index). New track only if nothing fits (~900 credits per 80 s, `eleven_music_v2_5`, say "instrumental only").
7. **SFX**: reuse `public/assets/audio/sfx/`; new ones ~17 credits (`eleven_text_to_sound_v3`).
8. **Assets**: `npm run assets:index`, then fill description/tags/usedIn in `public/assets/index.json`.
9. **episode.json** → point `src/Root.tsx` at it → `npm run typecheck`.
10. **Review**: render 6–10 stills (`npx remotion still Episode <out> --frame=N --scale=0.5`), shrink with `sips -Z 640`, look at each. Then `npm run preview`, then full render to `out/<slug>.mp4`.

Download ElevenLabs files with the exact signed `full_res_url`/`preview_url` (do not strip query params).

## Components (`src/components`, registered in `index.ts`)
- `ImageScene`: `image`, `figure?` + `plate?` (figure only moves when both are set), `move` (push-in | pull-out | pan-left | pan-right | none), `focusX/focusY` (0–1), `figureMotion` (parallax | lean | breathe | approach), `flicker`, `dim` (0–1, use ≥0.5 under centered text), `texts[]`.
- `TitleCard`: `title`, `subtitle?`, `atSec?`. Use when the concept is named.
- `StatCompare`: `heading`, `items[{label, value, atSec, highlight}]`, `source`. Use for study results; `atSec` = when the narrator says the number.
- **No text over illustrations** (channel owner's preference). Text appears only on `TitleCard` and `StatCompare` screens. `ImageScene.texts` exists but leave it empty.
- Every scene fades through black; grain + vignette are global. All colors/fonts from `src/theme.ts`.

## Audio timeline (`episode.audio[]`)
`{src, atSec, trimStartSec?, durationSec?, volume?, fadeInSec?, fadeOutSec?}`. Music bed volume ~0.16 with 2 s fade in / 3 s fade out. SFX 0.35–0.6: boom on reveals and key numbers, whoosh into title cards, diegetic sounds (knock, pen) at their moment.

## Pacing
Shots 4–10 s. Push-in for tension, pull-out for reveals. Key names and numbers go on their own TitleCard/StatCompare screens, never over images. Leave ~0.5 s before the first line and ~2.5 s after the last.
