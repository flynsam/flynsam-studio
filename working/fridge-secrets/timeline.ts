/**
 * Every timing in the Fridge Secrets reel ("Secret Vault"), in seconds.
 * Direction: scripts/fridge-secrets.md, option 1. Re-time to the real voice-over
 * by editing `lines`; captions and the talking mouth follow it.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const FRIDGE_SECONDS = 25.5;

/** text: what Sam says (Tenglish, Telugu in Roman script). en: the English subtitle. */
export type Line = { from: number; to: number; who: "SAM"; text: string; en: string };

/**
 * Sam's lines. No recording yet: these are guide timings, and the voice layer is
 * silent until Sam's voice-over is dropped in as VOICE below.
 */
export const VOICE: string | null = null; // e.g. "voice/fridge-secrets/sam-vo.wav"

export const lines: Line[] = [
  { from: 4.5, to: 7.3, who: "SAM", text: "Nee secret naa brain lo vault lo lock ayipoyindi.", en: "Relax. Your secret is locked in the vault in my brain." },
  { from: 16.4, to: 18.9, who: "SAM", text: "…Nenu ikkadiki enduku vacchanu?", en: "…Wait. Why did I come here?" },
  { from: 23.2, to: 24.0, who: "SAM", text: "Ae secret?", en: "What secret?" },
];

/** The friend's whispers: speech bubbles in the picture, no voice. English big, Tenglish small. */
export const bubbles: { from: number; to: number; text: string; en: string }[] = [
  { from: 0.5, to: 3.9, text: "Evvariki cheppaku…", en: "Don't tell anyone…" },
  { from: 20.6, to: 23.0, text: "Naa secret evvariki cheppaledhu kada?", en: "You didn't tell anyone my secret, right?" },
];

/** Shot boundaries (start times). Shot n runs until shot n+1 starts. */
export const SHOTS = {
  listen: 0, // Sam and the panda lean in to the whisper
  smug: 3.9, // smug head tap, then crash zoom into the head
  vault: 8.0, // inside the head: vault door, lasers, guard panda
  empty: 11.9, // the vault is empty; music dies
  fridge: 14.0, // kitchen, blank stare into the open fridge
} as const;

export const MOMENTS = {
  tap: 4.2, // finger taps the temple
  crashZoom: 7.45, // zoom into the head
  salute: 8.5,
  wheelSpin: 8.9, // door wheel spins
  doorOpen: 10.2, // door swings open
  recordStop: 11.85,
  tumbleweed: 12.3,
  questionMark: 19.2,
  turn: 22.6, // Sam slowly turns to camera
  badumtss: 24.1,
};

/** Sound effects from the shared library: [time, id, volume]. */
export const sfx: [number, SfxId, number?][] = [
  [0.45, "meme/tense-moment", 0.7],
  [3.95, "meme/dark-gleam", 0.8],
  [4.2, "meme/cartoony-point", 0.8],
  [7.4, "special/hard-whoosh", 0.9],
  [7.95, "special/dark-impact", 0.9],
  [8.5, "special/game-menu-select", 0.6],
  [8.9, "special/metallic-scrape-riser", 0.8],
  [10.15, "special/big-lever-spotlight-long-reverb", 0.9],
  [11.85, "meme/record-scratch-stop", 1],
  [12.2, "meme/crickets", 0.8],
  [14.4, "meme/awkward-pause", 0.6],
  [19.2, "meme/comical-question-mark", 0.9],
  [22.6, "meme/tense-moment", 0.5],
  [24.1, "meme/ba-dum-tss", 1],
];

/** Background music: [from, to, file]. Dies on the record stop. */
export const music: [number, number, string][] = [[0, MOMENTS.recordStop, "spy-vault"]];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
export const bubbleAt = (t: number) => bubbles.find((b) => t >= b.from && t < b.to);
