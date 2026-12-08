// Builds episode.json from the shot list below. Times in each shot list are seconds into that section's
// voiceover file (sentence starts from silencedetect). Run: node episodes/ep001-the-small-yes/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const pub = path.join(here, "../../public");
const FPS = 30;
const f = (s) => Math.round(s * FPS);

// Shot helpers ---------------------------------------------------------------
const img = (name, move = "push-in", focusX = 0.5, focusY = 0.45, extra = {}) => ({ kind: "img", name, move, focusX, focusY, ...extra });
const fig = (name, motion, move = "push-in", focusX = 0.5, focusY = 0.45) => img(name, move, focusX, focusY, { figureMotion: motion });
const card = (title, subtitle) => ({ kind: "card", title, subtitle });
const stat = (props) => ({ kind: "stat", props });

const sections = [
  {
    id: "cold-open", vo: "ep001-00-cold-open", tail: 4.5,
    shots: [
      [0, img("ep001-eo-01-yes-no-shadow", "push-in", 0.45, 0.45)],
      [5.64, img("ep001-eo-02-arms-full", "pan-right", 0.45, 0.45)],
      [12.75, img("ep001-eo-03-awake-bed", "push-in", 0.5, 0.4)],
      [17.8, img("ep001-eo-04-tiny-steps", "pull-out", 0.4, 0.4)],
      [25.14, img("fitd-02-signature", "push-in", 0.55, 0.55)],
      [32.35, fig("fitd-01-shadow-offer", "parallax", "push-in", 0.4, 0.45)],
      [38.38, card("The Small Yes", "Why you keep agreeing to things you don't want")],
    ],
  },
  {
    id: "ch1", vo: "ep001-01-cover-me", chapter: [1, "“Can you cover me\nfor ten minutes?”"],
    shots: [
      [0, img("ep001-c1-01-coworker-leans", "push-in", 0.55, 0.45)],
      [12.06, img("ep001-c1-01-coworker-leans", "pan-left", 0.35, 0.5)],
      [18.39, img("ep001-c1-03-report-stack", "push-in", 0.6, 0.45)],
      [26.26, img("ep001-c1-04-meeting", "pull-out", 0.5, 0.4)],
      [31.64, img("ep001-c1-05-late-office", "push-in", 0.55, 0.5)],
      [37.15, img("ep001-c1-06-reflection-window", "push-in", 0.6, 0.4)],
      [42.98, img("ep001-c1-07-many-hands", "pull-out", 0.5, 0.4)],
      [50.99, img("ep001-c1-06-reflection-window", "pan-right", 0.45, 0.45)],
    ],
  },
  {
    // Call to action 1: comment question, right after the coworker story.
    id: "ch1-cta", vo: "ep001-01b-cta-comment", tail: 1.2,
    shots: [[0, img("ep001-c1-07-many-hands", "push-in", 0.5, 0.35)]],
  },
  {
    id: "ch2", vo: "ep001-02-why-it-works", chapter: [2, "Why this\nworks on you"],
    shots: [
      [0, fig("fitd-03-researcher-door", "approach", "push-in", 0.5, 0.45)],
      [10.1, fig("fitd-04-small-sign", "breathe", "push-in", 0.5, 0.45)],
      [13.67, img("fitd-05-big-sign", "push-in", 0.5, 0.5)],
      [19.53, stat({
        heading: "Said yes to the giant lawn sign",
        items: [
          { label: "Asked cold", value: 17, atSec: 1.0 },
          { label: "Said yes to the\ntiny sign first", value: 76, atSec: 3.2, highlight: true },
        ],
        source: "Freedman & Fraser (1966)",
      })],
      [27.37, img("ep001-c2-05-self-portrait", "push-in", 0.6, 0.4)],
      [35.67, img("ep001-c2-06-handshake", "pan-left", 0.5, 0.45)],
      [42.66, fig("fitd-06-puppet-shadow", "parallax", "push-in", 0.5, 0.45)],
    ],
  },
  {
    id: "ch3", vo: "ep001-03-twenty-dollars", chapter: [3, "“Just twenty dollars\nuntil Friday”"],
    shots: [
      [0, img("ep001-c3-01-twenty-bill", "push-in", 0.45, 0.55)],
      [7.08, img("ep001-c3-02-phone-glow", "push-in", 0.45, 0.4)],
      [11.96, img("ep001-c3-03-wallet-open", "push-in", 0.5, 0.5)],
      [18.44, img("ep001-c3-04-bills-pile", "pull-out", 0.5, 0.5)],
      [23.93, img("ep001-c3-05-digging", "push-in", 0.4, 0.55)],
      [33.96, img("ep001-c3-01-twenty-bill", "pan-right", 0.65, 0.5)],
    ],
  },
  {
    id: "ch4", vo: "ep001-04-love", chapter: [4, "When love asks\nfor a little more"],
    shots: [
      [0, img("ep001-c4-01-couple-sofa", "push-in", 0.4, 0.4)],
      [5.35, img("ep001-c4-02-two-phones", "push-in", 0.5, 0.4)],
      [14.06, img("ep001-c4-03-leaving-door", "pan-left", 0.55, 0.45)],
      [21.16, img("ep001-c4-04-window-alone", "push-in", 0.4, 0.45)],
      [27.31, img("ep001-c4-05-gentle-chain", "push-in", 0.5, 0.4)],
      [35.14, img("ep001-c4-01-couple-sofa", "pull-out", 0.5, 0.45)],
      [39.05, img("ep001-c4-07-permission", "push-in", 0.45, 0.55)],
    ],
  },
  {
    id: "ch5", vo: "ep001-05-price-changes", chapter: [5, "The price that changes\nafter you say yes"],
    shots: [
      [0, img("ep001-c5-01-concert-phone", "push-in", 0.4, 0.5)],
      [8.83, img("ep001-c5-02-card-shock", "push-in", 0.55, 0.4)],
      [16.35, img("ep001-c5-03-small-print", "pan-right", 0.5, 0.5)],
      [24.79, img("ep001-c5-04-dealership", "push-in", 0.6, 0.45)],
      [31.86, img("ep001-c5-01-concert-phone", "pan-right", 0.7, 0.3)],
      [36.5, img("ep001-c5-05-daydream-driveway", "pull-out", 0.55, 0.5)],
      [43.05, card("The Low-Ball", "Get the yes first. Reveal the real cost later.")],
      [46.79, img("ep001-c5-04-dealership", "pull-out", 0.45, 0.5)],
    ],
  },
  {
    id: "ch6", vo: "ep001-06-giant-ask", chapter: [6, "The giant ask"], tail: 1.5,
    shots: [
      [0, img("ep001-c6-01-moving-ask", "push-in", 0.45, 0.45)],
      [5.6, img("ep001-c6-02-stairs", "push-in", 0.5, 0.35)],
      [10.99, img("ep001-c6-03-couch", "pull-out", 0.5, 0.5)],
      [19.22, img("ep001-c6-01-moving-ask", "pan-left", 0.35, 0.45)],
      [28.13, img("ep001-c2-06-handshake", "push-in", 0.5, 0.45)],
      [31.51, img("ep001-c6-04-kid-puppy", "push-in", 0.5, 0.45)],
    ],
  },
  {
    id: "ch7", vo: "ep001-07-how-far", chapter: [7, "How far a small\nstep can go"], tail: 1.5,
    shots: [
      [0, img("ep001-eo-04-tiny-steps", "push-in", 0.45, 0.55)],
      [4.03, img("fitd-07-milgram-lab", "push-in", 0.5, 0.45, { flicker: true })],
      [13.88, img("fitd-08-switches", "pan-right", 0.5, 0.5)],
      [22.39, img("ep001-eo-04-tiny-steps", "pull-out", 0.4, 0.4)],
      [28.2, img("fitd-01-shadow-offer", "push-in", 0.5, 0.45)],
      [35.85, img("ep001-c7-02-scam-text", "push-in", 0.5, 0.45)],
      [40.59, img("ep001-c7-03-cult-dinner", "push-in", 0.5, 0.35)],
      [45.71, img("ep001-c4-05-gentle-chain", "push-in", 0.5, 0.45)],
      [48.93, img("ep001-eo-01-yes-no-shadow", "pull-out", 0.5, 0.45)],
    ],
  },
  {
    id: "ch8", vo: "ep001-08-take-it-back", chapter: [8, "Taking your\nyes back"], tail: 1.5,
    shots: [
      [0, img("ep001-c8-01-dawn-window", "push-in", 0.5, 0.45)],
      [2.81, card("1. The fresh-start test", "If this were the first thing they asked, would I say yes?")],
      [8.72, img("ep001-c8-02-blank-page", "push-in", 0.5, 0.5)],
      [13.22, img("ep001-c8-03-stack-down", "pull-out", 0.45, 0.45)],
      [18.28, card("2. Buy yourself time", "“Let me think about it” is a full sentence.")],
      [23.87, img("ep001-c8-04-breath", "push-in", 0.5, 0.4)],
      [26.75, card("3. New terms,\nnew decision")],
      [31.97, img("ep001-c8-05-scale", "push-in", 0.45, 0.45)],
      [35.75, card("4. “This time it’s a no.”")],
      [39.76, img("ep001-c8-06-warm-no", "pan-left", 0.5, 0.45)],
      [45.95, card("5. Permission\nto change")],
      [49.43, img("ep001-c8-07-path-fork", "pull-out", 0.5, 0.45)],
    ],
  },
  {
    id: "close", vo: "ep001-09-close", tail: 3.5,
    shots: [
      [0, img("ep001-c9-01-kindness", "push-in", 0.45, 0.4)],
      [6.32, img("ep001-c9-02-lantern", "push-in", 0.5, 0.45)],
      [13.55, img("ep001-c9-03-doorway", "push-in", 0.4, 0.4)],
      [20.75, card("What did I already\nsay yes to?")],
    ],
  },
  {
    // Call to action 2: like, share, subscribe, then the end card.
    id: "outro", vo: "ep001-10-outro-cta", tail: 5,
    shots: [
      [0, img("ep001-c9-01-kindness", "pull-out", 0.5, 0.45)],
      [8.8, card("The Human Shadow", "Subscribe for the next episode")],
    ],
  },
];

const CHAPTER_CARD = 3.5; // seconds
const LEAD = 0.4; // gap between a chapter card and the voice

// Helpers --------------------------------------------------------------------
const exists = (rel) => fs.existsSync(path.join(pub, rel));
const voDur = (name) => {
  const meta = JSON.parse(fs.readFileSync(path.join(here, "vo-durations.json"), "utf8"));
  if (!(name in meta)) throw new Error(`No duration for ${name}`);
  return meta[name];
};

const scenes = [];
const audio = [];
const sfx = (name, atSec, durationSec, volume = 0.4, fadeOutSec = 1) =>
  audio.push({ src: `assets/audio/sfx/${name}.mp3`, atSec: +atSec.toFixed(2), durationSec, volume, fadeOutSec });

let cursorF = 0; // timeline position in frames
const sectionStarts = {};

const pushScene = (id, section, frames, component, props, assets = []) => {
  scenes.push({ id, section, durationSec: +(frames / FPS).toFixed(4), narration: "", component, props, assets });
  cursorF += frames;
};

for (const sec of sections) {
  sectionStarts[sec.id] = cursorF / FPS;
  if (sec.chapter) {
    const [n, title] = sec.chapter;
    sfx("whoosh-dark", cursorF / FPS, 1, 0.35, 0.3);
    pushScene(`${sec.id}-card`, sec.id, f(CHAPTER_CARD), "TitleCard", { title, subtitle: `Chapter ${n}`, atSec: 0.2 });
  }
  const lead = sec.id === "cold-open" ? 0.5 : LEAD;
  const voStartF = cursorF + f(lead);
  const dur = voDur(sec.vo);
  audio.push({ src: `assets/audio/voiceover/${sec.vo}.mp3`, atSec: +(voStartF / FPS).toFixed(4) });
  const endF = voStartF + f(dur + (sec.tail ?? 1.0));

  sec.shots.forEach(([t, shot], i) => {
    const startF = i === 0 ? cursorF : voStartF + f(t);
    const nextF = i + 1 < sec.shots.length ? voStartF + f(sec.shots[i + 1][0]) : endF;
    const frames = nextF - startF;
    if (frames < f(2)) throw new Error(`${sec.id} shot ${i} too short (${frames}f)`);
    const id = `${sec.id}-${String(i + 1).padStart(2, "0")}`;
    if (shot.kind === "card") {
      pushScene(id, sec.id, frames, "TitleCard", { title: shot.title, ...(shot.subtitle ? { subtitle: shot.subtitle } : {}), atSec: 0.15 });
    } else if (shot.kind === "stat") {
      pushScene(id, sec.id, frames, "StatCompare", shot.props);
    } else {
      const base = `assets/images/${shot.name}`;
      if (!exists(`${base}.png`)) throw new Error(`Missing image ${base}.png`);
      const props = { image: `${base}.png`, move: shot.move, focusX: shot.focusX, focusY: shot.focusY };
      const assets = [shot.name];
      if (shot.figureMotion && exists(`${base}-figure.png`) && exists(`${base}-plate.png`)) {
        Object.assign(props, { figure: `${base}-figure.png`, plate: `${base}-plate.png`, figureMotion: shot.figureMotion });
        assets.push(`${shot.name}-figure`, `${shot.name}-plate`);
      }
      if (shot.flicker) props.flicker = true;
      pushScene(id, sec.id, frames, "ImageScene", props, assets);
    }
  });
}
const totalSec = cursorF / FPS;
const at = (id, t) => sectionStarts[id] + (id === "cold-open" ? 0.5 : CHAPTER_CARD + LEAD) + t;

// Sound effects on key moments.
sfx("boom-low", 0.2, 4, 0.35, 1.5);
sfx("pen-signature", at("cold-open", 25.6), 2, 0.45, 0.5);
sfx("boom-low", at("cold-open", 38.38), 5, 0.45, 2);
sfx("door-knock", at("ch2", 0.3), 3, 0.3, 1);
sfx("boom-low", at("ch2", 19.53 + 3.2), 4, 0.4, 1.5);
sfx("boom-low", at("ch5", 43.05), 4, 0.35, 1.5);
sfx("boom-low", at("ch7", 0), 4, 0.4, 1.5);
sfx("switch-click-hum", at("ch7", 14.2), 3, 0.35, 1);
sfx("boom-low", at("close", 20.75), 5, 0.4, 2);

// Music: dark beds until chapter 8, warm bed from chapter 8 to the end.
const warmStart = sectionStarts.ch8;
const music = (src, atSec, durationSec, trimStartSec = 0, fadeInSec = 3, fadeOutSec = 4, volume = 0.14) =>
  audio.unshift({ src: `assets/audio/music/${src}.mp3`, atSec: +atSec.toFixed(2), ...(trimStartSec ? { trimStartSec } : {}), durationSec: +durationSec.toFixed(2), volume, fadeInSec, fadeOutSec });
music("dark-underscore-02", 0, 180, 0, 2, 4);
music("dark-underscore-01", 176, 80, 0, 4, 4);
music("dark-underscore-02", 252, warmStart + 2 - 252, 1, 4, 4); // starts 1 s in so it fits the 180 s track
music("warm-resolve-01", warmStart - 1, Math.min(120, totalSec - (warmStart - 1)), 0, 3, 5, 0.15);

const template = JSON.parse(fs.readFileSync(path.join(here, "episode.meta.json"), "utf8"));
const episode = { ...template, audio, scenes };
fs.writeFileSync(path.join(here, "episode.json"), JSON.stringify(episode, null, 2) + "\n");
console.log(`scenes: ${scenes.length}, total ${Math.floor(totalSec / 60)}:${String(Math.round(totalSec % 60)).padStart(2, "0")} (${totalSec.toFixed(1)}s)`);
console.log("section starts:", Object.fromEntries(Object.entries(sectionStarts).map(([k, v]) => [k, +v.toFixed(1)])));
