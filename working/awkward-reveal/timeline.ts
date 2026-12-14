/**
 * Every timing in The Awkward Reveal, in seconds. Direction and cue sheet:
 * working/awkward-reveal/production.md.
 *
 * Runs on SCRIPT timings (scripts/awkward-reveal.md, Tenglish lines). Sam hasn't
 * recorded yet: once the voice is in, set VOICE and re-time `lines`, SHOTS and MOMENTS.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 17.8;

/**
 * text = what is said (Tenglish), en = the English subtitle.
 * FRIEND's lines are speech bubbles drawn in the picture (no voice), so it is
 * left out of the subtitle layer.
 */
export type Line = { from: number; to: number; who: "SAM" | "FRIEND"; text: string; en: string };

/** Sam's recording under public/assets/audio/, or null until it exists. */
export const VOICE: string | null = null;

// Rev 1 (Sam, 2026-12-14): a wait before the laugh, with the friend's "Here." bubble.
export const lines: Line[] = [
  { from: 0.35, to: 1.45, who: "FRIEND", text: "Here.", en: "Here." },
  { from: 1.95, to: 4.8, who: "SAM", text: "HAHAHA! Brooo! Nuvvu IDI vaaduthunnava? Entha cringe ra!", en: "Bro. You use THIS app?? So embarrassing!" },
  { from: 5.65, to: 6.8, who: "FRIEND", text: "Idi nee phone.", en: "It's your phone." },
  { from: 8.6, to: 9.6, who: "SAM", text: "Hehe...", en: "hehe..." },
  { from: 11.25, to: 12.45, who: "SAM", text: "Sare... anyway...", en: "Anyway..." },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 5.0, 7.5, 10.5, 14.0] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  /** shot 01: the friend's hand slides the phone in, Sam leans in, bursts out laughing */
  phoneIn: 0.0,
  laugh: 1.92,
  punchIn: 3.05,
  /** shot 02: insert. The hand turns the phone round, taps the side button, lock screen lights up */
  flip: 5.12,
  wake: 5.52,
  /** shot 02: cut back to Sam, frozen */
  frozen: 6.75,
  /** shot 04 */
  snatch: 10.8,
  turn: 10.95,
  steps: [11.5, 12.05],
  zip: 13.05,
  /** shot 05: the panda's verdict */
  shake: 14.75,
  uhOh: 15.85,
  lookBack: 16.5,
  fall: 16.7,
  bonk: 17.12,
  black: 17.55,
};

/** Sound effects from the shared library: [time, id, volume, max seconds]. */
export const sfx: [number, SfxId, number, number?][] = [
  [0.0, "meme/funny-whoosh", 0.45],
  [0.35, "special/pop", 0.25],
  [1.95, "meme/cartoon-laugh", 0.22, 1.6],
  [5, "meme/record-scratch-stop", 0.6],
  [5.12, "special/swoosh-4", 0.3],
  [5.52, "special/pop", 0.4],
  [6.75, "meme/crickets", 0.3, 3.6],
  [8.4, "special/awkward-realise", 0.4],
  [10.8, "special/swoosh-4", 0.5],
  [10.95, "meme/cartoon-pop", 0.35],
  [13.05, "meme/cartoon-run", 0.5, 0.9],
  [13.05, "special/hard-whoosh", 0.45],
  [15.85, "special/awkward-realise", 0.3],
  [16.7, "meme/funny-fall", 0.5],
  [17.12, "meme/funny-bonk", 0.7],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Bouncy under the roast, killed dead by the record scratch; a cheeky pluck under
 * the "casual" walk-away, cut by the zip. Silence everywhere else. Sam may swap it.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 5.0, "bouncy-happy-groove-118bpm-2m40s.mp3", 0, 0.08, 0.1, 0],
  [10.9, 13.05, "playful-pluck-intro-83bpm-14s.mp3", 0, 0.12, 0.15, 0.05],
];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
