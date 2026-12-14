/**
 * Every timing in the Same Timeline reel, in seconds. Direction and cue sheet:
 * working/same-timeline/production.md.
 *
 * v1 runs on the SCRIPT's target timings (scripts/same-timeline.md, option C):
 * Sam hasn't recorded yet. Once the voice is in, set VOICE and re-time `lines`,
 * SHOTS and MOMENTS to the recording.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 28.5;

/** Spoken in Tenglish. text = what Sam says; en = the English subtitle. */
export type Line = { from: number; to: number; who: "SAM"; text: string; en: string };

/** Sam's recording under public/assets/audio/, or null until it exists. */
export const VOICE: string | null = null;

export const lines: Line[] = [
  { from: 0.5, to: 2.5, who: "SAM", text: "Nee body... present lo undi.", en: "Your body is in the present." },
  { from: 2.8, to: 6.0, who: "SAM", text: "Nee mind? Inka 2015 lo, aa cringe moment daggare undi.", en: "Your mind? Stuck in 2015, replaying that one cringe moment." },
  { from: 6.3, to: 10.0, who: "SAM", text: "Inka nee anxiety? Future ki flight ticket book chesi, boarding lo undi.", en: "Your anxiety? Already boarding a flight to the future." },
  { from: 10.4, to: 13.0, who: "SAM", text: "Hello! Andaru okka timeline ki raandi, please!", en: "Hello! Everyone, same timeline, please!" },
  { from: 13.4, to: 14.8, who: "SAM", text: "Three deep breaths. Come on.", en: "Three deep breaths. Come on." },
  { from: 14.9, to: 19.3, who: "SAM", text: "Inhale... exhale...", en: "Inhale... exhale..." },
  { from: 20.5, to: 21.4, who: "SAM", text: "Work avvaleda?", en: "Didn't work?" },
  { from: 21.8, to: 25.5, who: "SAM", text: "Ninnu nuvvu okka saari laagi gattiga okati ichuko, full present aypothav!", en: "Give yourself one good slap. Fully present, instantly." },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 2.6, 6.2, 10.2, 13.2, 19.4, 21.6, 26.3] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  /** shot 01: the mind (ghost) peels off left, the anxiety (suitcase) rolls off right */
  ghost: 0.9,
  suitcase: 1.2,
  nowTag: 1.9,
  /** shot 02: VHS rewind-and-replay on "cringe moment" */
  cringe: [4.6, 5.25],
  /** shot 03 */
  boardFlip: 6.45,
  blobRun: [7.0, 9.2] as [number, number],
  plane: 9.0,
  /** shot 04 */
  hello: 10.45,
  /** shot 05: start of each inhale; each breath lasts BREATH seconds */
  breaths: [14.9, 16.4, 17.9],
  /** shot 06 */
  didntWork: 20.5,
  /** shot 07: the paw appears, winds up, slaps */
  pawUp: 23.6,
  slap: 25.7,
  /** shot 08: PAST and FUTURE fly into Sam, then the stamp */
  snapPast: 26.55,
  snapFuture: 26.8,
  stamp: 27.05,
};
export const BREATH = 1.5;

/** Sound effects from the shared library: [time, id, volume, max seconds]. */
export const sfx: [number, SfxId, number, number?][] = [
  [0.95, "special/g-whoosh", 0.3],
  [1.25, "meme/cartoon-run", 0.28, 1.2],
  [1.9, "special/pop", 0.45, 0.6],
  [2.5, "special/large-whoosh", 0.55],
  [2.75, "special/pop", 0.35, 0.6],
  [4.6, "meme/record-cratch-rewind", 0.45],
  [6.1, "special/large-whoosh-2", 0.55],
  [6.45, "meme/cartoon-clock", 0.35],
  [6.9, "special/pop", 0.35, 0.6],
  [7.0, "meme/cartoon-run", 0.4, 2.2],
  [9.0, "special/spaceship", 0.35],
  [10.2, "special/game-menu-select", 0.4, 1.0],
  [10.45, "meme/cartoon-boing", 0.3],
  [13.2, "special/anime-shine-2", 0.25, 1.5],
  [14.9, "special/plus-point", 0.25],
  [16.4, "special/plus-point", 0.25],
  [17.9, "special/plus-point", 0.25],
  [19.4, "meme/crickets", 0.35, 1.1],
  [20.45, "meme/vine-boom", 0.55, 1.6],
  [23.6, "special/swoosh-4", 0.35],
  [24.95, "special/riser-whoosh", 0.4],
  [25.7, "special/hit-impact", 0.9],
  [25.7, "special/low-impact", 0.7],
  [25.95, "special/star-point", 0.3],
  [26.3, "special/star-point", 0.25],
  [26.55, "special/drop-impact", 0.45],
  [26.8, "special/drop-impact", 0.45],
  [27.05, "meme/done-bell", 0.4, 1.4],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Calm "wellness" bed under lines 1 to 5, softer under the breaths, then hard out
 * for the silent "didn't work" hold. Sam may swap it in the edit.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 13.3, "chill-warm-mellow-118bpm-50s.mp3", 0, 0.07, 0.6, 0.3],
  [13.3, 19.4, "chill-warm-mellow-118bpm-50s.mp3", 13.3, 0.045, 0.3, 0.05],
];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
