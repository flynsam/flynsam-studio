/**
 * Every timing in the Same Timeline reel, in seconds. Direction and cue sheet:
 * working/same-timeline/production.md.
 *
 * Runs on the SCRIPT's target timings (scripts/same-timeline.md, option C):
 * Sam hasn't recorded yet. Once the voice is in, set VOICE and re-time `lines`,
 * SHOTS and MOMENTS to the recording.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 47.9;

/** text = what Sam says (English, then Tenglish for lines 6 and 7); en = the English subtitle. */
export type Line = { from: number; to: number; who: "SAM"; text: string; en: string };

/** Sam's recording under public/assets/audio/, or null until it exists. */
export const VOICE: string | null = null;

// Rev 1 (Sam, 2026-12-14): lines 1 to 5 rewritten in English by Sam; lines 6 and 7 unchanged.
export const lines: Line[] = [
  { from: 0.4, to: 2.2, who: "SAM", text: "My body is in the present.", en: "My body is in the present." },
  { from: 2.6, to: 4.8, who: "SAM", text: "My mind is in the regrets of the past.", en: "My mind is in the regrets of the past." },
  { from: 5.2, to: 7.8, who: "SAM", text: "And my anxiety is fearing the future.", en: "And my anxiety is fearing the future." },
  { from: 8.8, to: 11.6, who: "SAM", text: "Hello? Please, can we all just stay in the present?", en: "Hello? Please, can we all just stay in the present?" },
  { from: 12.2, to: 14.2, who: "SAM", text: "Come on, take deep breaths with me.", en: "Come on, take deep breaths with me." },
  { from: 39.9, to: 40.8, who: "SAM", text: "Work avvaleda?", en: "Didn't work?" },
  { from: 41.2, to: 44.9, who: "SAM", text: "Ninnu nuvvu okka saari laagi gattiga okati ichuko, full present aypothav!", en: "Give yourself one good slap. Fully present, instantly." },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 2.4, 5.0, 8.6, 12.0, 38.8, 41.0, 45.7] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  /** shot 01: the mind (ghost) peels off left, the anxiety (worry blob) scurries off right */
  ghost: 0.7,
  anxietyLeaves: 1.0,
  nowTag: 1.6,
  /** shot 02: VHS rewind-and-replay on "regrets" */
  cringe: [3.7, 4.3],
  /** shot 03 (rev 2): the FUTURE tag pops once the line starts */
  futureTag: 5.65,
  /** shot 04 */
  hello: 8.85,
  /** shot 05: start of each deep breath (BREATH s: half in, half out) */
  breaths: [14.6, 22.6, 30.6],
  /** shot 06 */
  didntWork: 39.9,
  /** shot 07: the paw appears, winds up, slaps */
  pawUp: 42.6,
  slap: 45.1,
  /** shot 08: PAST and FUTURE fly into Sam, then the stamp */
  snapPast: 45.95,
  snapFuture: 46.2,
  stamp: 46.45,
};
/** Rev 1 (Sam): a real deep breath, 4 s in and 4 s out. */
export const BREATH = 8;

/**
 * Sound effects from the shared library: [time, id, volume, max seconds].
 * Rev 1 (Sam): serious until the slap, so no comedy sounds before it; only soft
 * whooshes on the whip-pans and a riser into the slap.
 */
export const sfx: [number, SfxId, number, number?][] = [
  [0.7, "special/g-whoosh", 0.2],
  [2.3, "special/large-whoosh", 0.35],
  [4.9, "special/large-whoosh-2", 0.35],
  [44.37, "special/riser-whoosh", 0.4],
  [45.1, "special/hit-impact", 0.75],
  [45.1, "special/low-impact", 0.55],
  [45.35, "special/star-point", 0.3],
  [45.7, "special/star-point", 0.25],
  [45.95, "special/drop-impact", 0.45],
  [46.2, "special/drop-impact", 0.45],
  [46.45, "meme/done-bell", 0.4, 1.4],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Calm bed under lines 1 to 5, softer under the breaths, then out for the silent
 * "didn't work" hold. Sam may swap it in the edit.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 12.0, "chill-warm-mellow-118bpm-50s.mp3", 0, 0.07, 0.6, 0.3],
  [12.0, 38.8, "chill-warm-mellow-118bpm-50s.mp3", 12.0, 0.05, 0.3, 0.6],
];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
