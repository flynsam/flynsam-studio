/**
 * Every timing in The Awkward Reveal, in seconds. Direction and cue sheet:
 * working/awkward-reveal/production.md.
 *
 * Rev 4 (2026-12-16): synced to Sam's recording. Sam voiced every line, the friend's
 * too. The clean track (working/awkward-reveal/voice/clean.sh) starts at raw 1.9 s,
 * so reel time = raw time - 1.9 s. Line times below are measured from the take.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 21.8;

/**
 * text = what is said, en = the English subtitle. FRIEND's lines are also drawn as
 * English speech bubbles in the picture, so they are left out of the subtitle layer.
 * A FRIEND line's from/to is how long its bubble stays up (a little longer than the
 * spoken words).
 */
export type Line = { from: number; to: number; who: "SAM" | "FRIEND"; text: string; en: string };

/** Sam's recording under public/assets/audio/, or null until it exists. */
export const VOICE: string | null = "voice/awkward-reveal/voice-clean-v1.wav";

export const lines: Line[] = [
  { from: 0.35, to: 1.45, who: "FRIEND", text: "Idigo.", en: "Here." },
  { from: 1.8, to: 4.95, who: "SAM", text: "Bro, asli app evaranna use chestara?", en: "Bro, does anyone actually use this app?" },
  { from: 5.45, to: 7.7, who: "SAM", text: "That's so embarrassing!", en: "That's so embarrassing!" },
  { from: 9.85, to: 10.95, who: "FRIEND", text: "Idi nee phone.", en: "It's your phone." },
  { from: 12.1, to: 13.9, who: "SAM", text: "Hehe...", en: "hehe..." },
  { from: 15.3, to: 16.35, who: "SAM", text: "Anyways.", en: "Anyway..." },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 8.6, 11.6, 14.1, 18.0] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  /** shot 01: the hand slides the phone in, "Here.", Sam leans in, then laughs on "Bro" */
  phoneIn: 0.0,
  laugh: 1.75,
  punchIn: 3.5,
  /** shot 02: insert, after the laugh dies. The hand turns the phone round and wakes it */
  flip: 8.72,
  wake: 9.12,
  /** shot 02: cut back to Sam, frozen */
  frozen: 10.95,
  /** shot 04 */
  snatch: 14.4,
  turn: 14.55,
  steps: [15.5, 16.05],
  zip: 16.95,
  /** shot 05: the panda's verdict */
  shake: 18.75,
  uhOh: 19.85,
  lookBack: 20.5,
  fall: 20.7,
  bonk: 21.12,
  black: 21.55,
};

/**
 * Sound effects from the shared library: [time, id, volume, max seconds].
 * Rev 4: Sam's own laugh replaces the cartoon laugh; crickets sit low under "Hehe".
 */
export const sfx: [number, SfxId, number, number?][] = [
  [0.0, "meme/funny-whoosh", 0.45],
  [0.35, "special/pop", 0.25],
  [8.6, "meme/record-scratch-stop", 0.6],
  [8.72, "special/swoosh-4", 0.3],
  [9.12, "special/pop", 0.4],
  [10.95, "meme/crickets", 0.18, 3.1],
  [11.6, "special/awkward-realise", 0.35],
  [14.4, "special/swoosh-4", 0.5],
  [14.55, "meme/cartoon-pop", 0.35],
  [16.95, "meme/cartoon-run", 0.5, 0.9],
  [16.95, "special/hard-whoosh", 0.45],
  [19.85, "special/awkward-realise", 0.3],
  [20.7, "meme/funny-fall", 0.5],
  [21.12, "meme/funny-bonk", 0.7],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Bouncy under the roast, killed dead by the record scratch; a cheeky pluck under
 * the "casual" walk-away, cut by the zip. Silence everywhere else. Sam may swap it.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 8.6, "bouncy-happy-groove-118bpm-2m40s.mp3", 0, 0.06, 0.1, 0],
  [14.5, 16.95, "playful-pluck-intro-83bpm-14s.mp3", 0, 0.1, 0.15, 0.05],
];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
