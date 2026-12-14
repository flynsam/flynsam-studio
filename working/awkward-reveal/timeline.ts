/**
 * Every timing in The Awkward Reveal, in seconds. Direction and cue sheet:
 * working/awkward-reveal/production.md.
 *
 * Runs on SCRIPT timings (scripts/awkward-reveal.md, Tenglish lines). Sam hasn't
 * recorded yet: once the voice is in, set VOICE and re-time `lines`, SHOTS and MOMENTS.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 16.3;

/**
 * text = what is said (Tenglish), en = the English subtitle.
 * FRIEND's line is a speech bubble drawn in the picture (no voice), so it is
 * left out of the subtitle layer.
 */
export type Line = { from: number; to: number; who: "SAM" | "FRIEND"; text: string; en: string };

/** Sam's recording under public/assets/audio/, or null until it exists. */
export const VOICE: string | null = null;

export const lines: Line[] = [
  { from: 0.45, to: 3.3, who: "SAM", text: "HAHAHA! Brooo! Nuvvu IDI vaaduthunnava? Entha cringe ra!", en: "Bro. You use THIS app?? So embarrassing!" },
  { from: 4.15, to: 5.3, who: "FRIEND", text: "Idi nee phone.", en: "It's your phone." },
  { from: 7.1, to: 8.1, who: "SAM", text: "Hehe...", en: "hehe..." },
  { from: 9.75, to: 10.95, who: "SAM", text: "Sare... anyway...", en: "Anyway..." },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 3.5, 6.0, 9.0, 12.5] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  /** shot 01: the friend's hand slides the phone in, Sam leans in, bursts out laughing */
  phoneIn: 0.0,
  laugh: 0.42,
  punchIn: 1.55,
  /** shot 02: insert. The hand turns the phone round, taps the side button, lock screen lights up */
  flip: 3.62,
  wake: 4.02,
  /** shot 02: cut back to Sam, frozen */
  frozen: 5.25,
  /** shot 04 */
  snatch: 9.3,
  turn: 9.45,
  steps: [10.0, 10.55],
  zip: 11.55,
  /** shot 05: the panda's verdict */
  shake: 13.25,
  uhOh: 14.35,
  lookBack: 15.0,
  fall: 15.2,
  bonk: 15.62,
  black: 16.05,
};

/** Sound effects from the shared library: [time, id, volume, max seconds]. */
export const sfx: [number, SfxId, number, number?][] = [
  [0.0, "meme/funny-whoosh", 0.45],
  [0.45, "meme/cartoon-laugh", 0.22, 1.6],
  [3.5, "meme/record-scratch-stop", 0.6],
  [3.62, "special/swoosh-4", 0.3],
  [4.02, "special/pop", 0.4],
  [5.25, "meme/crickets", 0.3, 3.6],
  [6.9, "special/awkward-realise", 0.4],
  [9.3, "special/swoosh-4", 0.5],
  [9.45, "meme/cartoon-pop", 0.35],
  [11.55, "meme/cartoon-run", 0.5, 0.9],
  [11.55, "special/hard-whoosh", 0.45],
  [14.35, "special/awkward-realise", 0.3],
  [15.2, "meme/funny-fall", 0.5],
  [15.62, "meme/funny-bonk", 0.7],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Bouncy under the roast, killed dead by the record scratch; a cheeky pluck under
 * the "casual" walk-away, cut by the zip. Silence everywhere else. Sam may swap it.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 3.5, "bouncy-happy-groove-118bpm-2m40s.mp3", 0, 0.08, 0.1, 0],
  [9.4, 11.55, "playful-pluck-intro-83bpm-14s.mp3", 0, 0.12, 0.15, 0.05],
];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
