/**
 * Every timing in the Content Digestion reel, in seconds. Direction and cue sheet:
 * working/content-digestion/production.md.
 *
 * Runs on the SCRIPT's target timings (scripts/content-digestion.md, option B):
 * Sam hasn't recorded yet. Once the voice is in, set VOICE and re-time `lines`,
 * SHOTS and MOMENTS to the recording.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 24.5;

/** text = what Sam says (Tenglish); en = the English subtitle. Long lines are split for the subtitles. */
export type Line = { from: number; to: number; who: "SAM"; text: string; en: string };

/** Sam's recording under public/assets/audio/, or null until it exists. */
export const VOICE: string | null = null;

export const lines: Line[] = [
  { from: 0.3, to: 2.9, who: "SAM", text: "Goat, cow, horse... moodu same grass e tintayi.", en: "Goat, cow, horse... all three eat the same grass." },
  { from: 3.3, to: 5.5, who: "SAM", text: "Kaani goat pellets vesthundi. Cow patties vesthundi.", en: "But the goat drops pellets. The cow, patties." },
  { from: 5.6, to: 7.5, who: "SAM", text: "Horse... muffins vesthundi.", en: "And the horse... muffins." },
  { from: 7.8, to: 9.6, who: "SAM", text: "Enduku? Grass okate kada?", en: "Why? It's the same grass!" },
  { from: 10.0, to: 13.6, who: "SAM", text: "Mari nuvvu rojantha podcasts vintunnav, books chaduvuthunnav, motivational reels choosthunnav...", en: "You: podcasts all day, books, motivational reels..." },
  { from: 13.8, to: 15.4, who: "SAM", text: "...ippudu ee reel kooda choostunnav.", en: "...you're watching one right now." },
  { from: 15.8, to: 18.0, who: "SAM", text: "Inka life lo emi maaraledu ante...", en: "And still nothing in your life has changed?" },
  { from: 18.6, to: 19.6, who: "SAM", text: "Content problem kaadu...", en: "It's not the grass..." },
  { from: 20.2, to: 21.2, who: "SAM", text: "...ni digestion ye problem.", en: "...it's your digestion." },
  // rev 2 (Sam): a tag line after the punchline
  { from: 21.7, to: 23.4, who: "SAM", text: "And yes, you are all cows.", en: "And yes, you are all cows." },
];

/** Shot start times: 01, 02, 03, 04a, 04b, 05, 06. Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 3.0, 7.6, 9.8, 13.8, 15.5, 18.2] as const;
export const SHOT_NAMES = ["01", "02", "03", "04a", "04b", "05", "06"] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  /** shot 01: each animal hops in on its name, then all graze */
  goatIn: 0.35,
  cowIn: 0.85,
  horseIn: 1.35,
  graze: 2.3,
  sameTag: 2.45,
  /** shot 02: the camera visits each animal; outputs drop */
  toGoat: 3.0,
  pellets: 3.9,
  toCow: 4.6,
  patty: 5.1,
  toHorse: 5.55,
  horseLook: 6.0,
  muffin: 6.7,
  wide: 7.05,
  /** shot 03 */
  sum: 7.9,
  question: 9.2,
  /** shot 04a: content icons land */
  podcasts: 10.9,
  books: 11.9,
  reels: 13.0,
  /** shot 04b */
  hearts: 14.3,
  /** shot 05 */
  lifeMeter: 16.6,
  /** shot 06 */
  digestion: 20.55,
  /** rev 2: three cows pop up on "you are all cows" */
  animalsPop: 22.45,
};

/**
 * Sound effects from the shared library: [time, id, volume, max seconds].
 * Cue IDs S01 to S24 in production.md section E.
 */
export const sfx: [number, SfxId, number, number?][] = [
  [0.35, "meme/cartoon-pop", 0.35],
  [0.85, "meme/cartoon-pop", 0.35],
  [1.35, "meme/cartoon-pop", 0.35],
  [2.3, "meme/cartoon-chomp", 0.3],
  [2.6, "meme/cartoon-chomp", 0.3],
  [2.9, "meme/cartoon-chomp", 0.3],
  [2.45, "special/pop", 0.3, 0.5],
  [3.0, "meme/camera-whoosh-01", 0.25],
  [3.9, "special/j-pop", 0.35],
  [5.1, "meme/icky-squish", 0.3],
  [6.7, "special/drop-impact", 0.35],
  [6.75, "special/anime-shine-2", 0.3, 1.2],
  [7.55, "meme/camera-whoosh-01", 0.25],
  [9.2, "meme/comical-question-mark", 0.4],
  [10.9, "special/plus-point", 0.3],
  [11.9, "special/plus-point-3", 0.3],
  [13.0, "special/plus-point-2", 0.3],
  [13.8, "meme/record-scratch-stop", 0.4],
  [14.3, "special/game-menu-select", 0.25, 0.6],
  [15.6, "meme/crickets", 0.25, 2.6],
  [16.6, "special/plus-point-3", 0.15],
  [20.55, "meme/vine-boom", 0.55, 1.5],
  [22.45, "meme/cartoon-pop", 0.3],
  [22.53, "meme/cartoon-pop", 0.25],
  [22.61, "meme/cartoon-pop", 0.25],
  [23.5, "meme/cartoon-chomp", 0.25],
  [23.8, "meme/cartoon-chomp", 0.25],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Bouncy bed, ducked under lines 2 to 4, out for "emi maaraledu" and the punchline,
 * back for the loop tail. The dip on "Horse..." is drawn as its own segment.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 3.2, "bouncy-happy-groove-118bpm-2m40s.mp3", 0, 0.08, 0.3, 0],
  [3.2, 5.95, "bouncy-happy-groove-118bpm-2m40s.mp3", 3.2, 0.05, 0.2, 0.15],
  [5.95, 6.65, "bouncy-happy-groove-118bpm-2m40s.mp3", 5.95, 0.03, 0.1, 0.1],
  [6.65, 15.5, "bouncy-happy-groove-118bpm-2m40s.mp3", 6.65, 0.05, 0.1, 0.4],
  [21.4, 24.5, "bouncy-happy-groove-118bpm-2m40s.mp3", 21.4, 0.06, 0.3, 0.5],
];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
