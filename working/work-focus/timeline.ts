/**
 * Every timing in the Work Focus reel, in seconds (reel time = time in voice-cut-v1.wav,
 * which is raw.mp3 cut at 28.3 s). Direction and cue sheet: working/work-focus/production.md.
 * Syllable times come from an onset map of the recording.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 30.3;

/** Spoken in English. text = what Sam says; en = the subtitle (same language here). */
export type Line = { from: number; to: number; who: "SAM"; text: string; en: string };

export const VOICE = "voice/work-focus/voice-cut-v1.wav";

export const lines: Line[] = [
  { from: 0.3, to: 3.65, who: "SAM", text: "All right, let's sit down and work for some time.", en: "All right. Let's sit down and work for a bit." },
  { from: 4.1, to: 6.4, who: "SAM", text: "Work, work, work, work...", en: "Work, work, work, work..." },
  { from: 6.4, to: 8.95, who: "SAM", text: "Na na na na na... da da da da", en: "♪ Na na na na na... da da da da ♪" },
  { from: 9.1, to: 11.3, who: "SAM", text: "No, no, no, no.", en: "No. No no no." },
  { from: 11.4, to: 13.25, who: "SAM", text: "Let's focus.", en: "Let's focus." },
  { from: 13.3, to: 15.45, who: "SAM", text: "Focus, focus.", en: "Focus. Focus." },
  { from: 15.5, to: 19.0, who: "SAM", text: "Focus... focus.", en: "Focus... FOCUS." },
  { from: 19.5, to: 22.0, who: "SAM", text: "(dozing off)", en: "Mmm... mmm..." },
  { from: 22.05, to: 22.95, who: "SAM", text: "No, no.", en: "No. No." },
  { from: 23.0, to: 26.4, who: "SAM", text: "Focus... focus...", en: "focus... focus..." },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
// Rev 4 (Sam): the dance runs on through "no no no" until the first "focus", so shot 03 has no length.
export const SHOTS = [0, 3.9, 11.86, 11.86, 19.0, 22.9, 26.45, 28.3] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  shine: 2.55, // "work": shine sweeps the laptop
  /** Sung syllables (bounces and note spawns) */
  beats: [4.14, 4.56, 4.9, 5.24, 5.56, 5.88, 6.21, 6.48, 6.81, 7.14, 7.47, 7.8, 8.13, 8.46, 8.79, 9.12, 9.45, 9.78, 10.11, 10.44, 10.77, 11.1, 11.43, 11.76],
  noes: [9.16, 9.84, 10.4, 10.98],
  notesPop: 11.88,
  focus: [11.9, 13.36, 15.52, 17.64],
  /** shot 05: Sam nods off, one head-jerk, sleeps, jolts awake on "no, no" */
  dozeStart: 19.2,
  nodJerk: 20.7,
  wake: 22.06,
  noNo: [22.08, 22.62],
  zoneOut: 22.9,
  quietFocus: [23.0, 24.92, 26.02],
  meterDies: 25.9,
  /** shot 07: snap back to the wide shot, Sam faceplants behind the laptop */
  pullBack: 26.45,
  faceplant: 26.78,
  /** shot 08 (rev 5): cut to the panda, centred and whole, slow push in */
  pandaShot: 28.3,
};

/** FOCUS meter level keyframes: [time, level 0..1]. */
export const METER: [number, number][] = [
  [0, 1],
  [4.4, 1],
  [11.5, 0.08],
  [11.85, 0.08],
  [11.95, 0.25],
  [13.3, 0.25],
  [13.42, 0.4],
  [15.45, 0.4],
  [15.58, 0.55],
  [17.6, 0.55],
  [17.7, 0.7],
  [19.5, 0.7],
  [22.0, 0.32],
  [23.0, 0.32],
  [25.9, 0],
];

/** Sound effects from the shared library: [time, id, volume, max seconds]. */
export const sfx: [number, SfxId, number, number?][] = [
  [0.35, "meme/epic-twinkle", 0.35],
  [2.55, "special/anime-shine", 0.3, 1.2],
  [3.95, "meme/funny-whoosh", 0.45],
  [4.56, "meme/cartoon-pop", 0.3],
  [5.24, "meme/cartoon-pop", 0.3],
  [5.88, "meme/cartoon-pop", 0.3],
  [6.48, "meme/cartoon-pop", 0.3],
  [7.47, "meme/cartoon-pop", 0.25],
  [7.6, "special/flash-item-light-power-zap-down-small", 0.35],
  [8.6, "meme/cartoon-pop", 0.25],
  [9.78, "meme/cartoon-pop", 0.25],
  [10.77, "meme/cartoon-pop", 0.25],
  [11.8, "meme/record-scratch-stop", 0.75],
  [11.9, "meme/surprise-pop", 0.5],
  [11.88, "special/hit-impact", 0.4],
  [13.34, "special/hit-impact", 0.5],
  [15.5, "special/hit-impact", 0.6],
  [17.62, "special/hit-impact", 0.7],
  [19.5, "meme/dream-bubble", 0.3],
  [20.7, "meme/cartoon-boing", 0.3],
  [22.04, "special/hard-whoosh", 0.55],
  [22.06, "meme/comical-vein-popping-1", 0.7],
  [22.9, "meme/camera-whoosh-02", 0.3],
  [25.9, "special/energy-electric-pulse-power-down", 0.5],
  [26.42, "meme/funny-whoosh", 0.5],
  [26.78, "meme/funny-bonk", 0.8],
  [27.3, "meme/dream-bubble", 0.25],
  [28.26, "meme/camera-whoosh-01", 0.45],
  [28.55, "meme/crickets", 0.35, 1.7],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Sam swaps these in the edit, so they only ever play on the BGM layer.
 */
export const music: [number, number, string, number, number, number, number][] = [
  // hopeful, then grooves with the dance; record-scratch stop right before the first "focus"
  [0, 11.84, "playful-pluck-intro-83bpm-14s.mp3", 0, 0.14, 0.3, 0.03],
];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
