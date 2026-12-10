/**
 * Every timing in the intro remake, in seconds. Script: scripts/intro-remake.md.
 * Direction and cue sheet: ./production.md. These are the script's target timings;
 * once Sam records the voice, re-time `lines`, SHOTS and MOMENTS to the recording.
 */
import type { SfxId } from "../../src/lib/sfx-library";
import type { LeadEmotion } from "../../src/characters/lead";
import type { SpiderExpression } from "../../src/characters/Spider";

export const REEL_SECONDS = 42;

/** text = Tenglish as spoken; en = the English subtitle. */
export type Line = { from: number; to: number; who: "SAM" | "SPIDER"; text: string; en: string };

/**
 * Sam's recording (raw.mp3, 2026-12-11), cleaned and cut by working/intro-remake/voice/cut.py
 * (noise reduction, EQ, gate, gentle compression, breaths and dead air removed, -16 LUFS).
 * Sam recorded their own wording (close to the original intro), so the lines below follow
 * the recording, not script v1.
 */
export const VOICE: string | null = "voice/intro-remake/voice-cut-v1.wav";

export const lines: Line[] = [
  { from: 0.55, to: 3.15, who: "SAM", text: "Hello! I am Disney princess.", en: "Hello! I'm a Disney princess." },
  { from: 3.15, to: 4.9, who: "SAM", text: "Proof kavala?", en: "Want proof?" },
  { from: 5.21, to: 8.15, who: "SAM", text: "Naa daggara sidekick cute animal kooda undi, choodandi!", en: "I even have a cute sidekick. Look!" },
  { from: 8.86, to: 11.4, who: "SPIDER", text: "Abbo! Adi bomma panda ne kadaa?", en: "Pfft! That's just a stuffed panda." },
  { from: 11.68, to: 13.35, who: "SPIDER", text: "Disney princess anta!", en: "\"Disney princess,\" she says!" },
  { from: 13.65, to: 16.85, who: "SAM", text: "Ore! Ninnu evaru rammannaru ikkadiki? Po ikkadi nunchi!", en: "Hey! Who asked you here? Get lost!" },
  { from: 17.55, to: 21.98, who: "SAM", text: "Anyways, yeah... I am cute little Disney princess.", en: "Anyway, yeah... I'm a cute little Disney princess." },
  { from: 22.44, to: 24.68, who: "SPIDER", text: "Cute little Disney pinsess~", en: "Cute wittle Disney pwincess~" },
  { from: 25.69, to: 28.6, who: "SAM", text: "Ore, nenu alaa annaanaa? Nee baadha enti asalu?", en: "Hey, did I say it like that? What's your problem?" },
  { from: 28.95, to: 32.24, who: "SPIDER", text: "Aww... pinsess ki kopam vachindi!", en: "Aww... the pwincess is angry!" },
  { from: 33.14, to: 35.65, who: "SAM", text: "Ra ra... chooskundaam!", en: "Come here... let's settle this!" },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 3.15, 8.25, 13.55, 17.35, 22.1, 25.6, 28.7, 32.25, 35.75, 38.35] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  popUp: 0.1, // Sam springs up into frame
  princessBob: 2.46, // "princess" in line 1
  idigo: 7.5, // "choodandi!": punch-in on the panda, heart
  scratch: 8.25, // record scratch, Spider drops
  rollEyes: 11.7, // "Disney princess anta": punch-in, eye roll
  poRa: 16.1, // "Po ikkadi nunchi": shoo flick
  swingOut: 16.3,
  ahem: 17.55, // "Anyways"
  princessBob2: 20.25, // "Disney princess" again
  swingIn: 22.1,
  teary: 24.8,
  snap: 25.6,
  taunt: 28.7,
  switchUp: 32.4, // the switch pops up after the taunt
  off: 33.14, // first "Ra": the switch flips OFF
  lunge: 35.75,
  cloud: 36.55,
  lensHit: 38.35,
  landed: 38.9,
  fadeOut: 41.3,
};

/** Sam's pose from each time onward (the fight flurry alternates on top of this). */
export const samPoses: [number, LeadEmotion][] = [
  [0, "smug"],
  [3.15, "pointSmile"],
  [8.25, "surprised"],
  [13.55, "annoyed"],
  [17.35, "smug"],
  [24.8, "teary"],
  [25.6, "annoyed"],
  [32.25, "determined"],
  [35.75, "boxing"],
];

export const spiderExpressions: [number, SpiderExpression][] = [
  [8.25, "shocked"],
  [8.75, "smirk"],
  [11.5, "mock"],
  [13.55, "shocked"],
  [22.1, "mock"],
  [25.6, "shocked"],
  [26.2, "laugh"],
  [32.25, "smirk"],
  [33.14, "shocked"],
  [36.55, "dizzy"],
];

/** Sound effects from the shared library: [time, id, volume, max seconds]. */
export const sfx: [number, SfxId, number, number?][] = [
  // 01 hook
  [0.1, "meme/high-sprung", 0.4],
  [0.2, "special/anime-shine-2", 0.3],
  // 02 sidekick
  [3.17, "meme/funny-whoosh", 0.3],
  [7.5, "meme/cute-appearance-1", 0.45, 1.5],
  // 03 the drop
  [8.25, "meme/record-scratch-stop", 0.75],
  [8.35, "special/g-whoosh", 0.45],
  [8.6, "meme/cartoon-boing", 0.3],
  [11.7, "special/swoosh-4", 0.25],
  // 04 shoo
  [13.55, "special/anger", 0.4, 1.5],
  [13.6, "meme/comical-vein-popping-1", 0.55],
  [16.3, "special/large-whoosh", 0.5],
  // 05 princess again
  [17.4, "meme/epic-twinkle", 0.3],
  // 06 mimic
  [22.1, "special/swoosh-01-01", 0.4],
  [22.12, "meme/rubber-duck-squeak", 0.25],
  [24.8, "meme/wimpy-trumpet", 0.5, 0.85],
  // 07 snap
  [25.6, "special/dark-impact", 0.6],
  [25.62, "special/flare-burn", 0.35, 1.8],
  // 08 taunt
  [28.7, "meme/cartoon-laugh", 0.28, 0.6],
  // 09 princess mode off
  [32.25, "special/riser-flange", 0.3, 0.9],
  [32.4, "special/game-menu-select", 0.5],
  [33.14, "special/charge-down-power-off-descend", 0.6, 1.2],
  [33.18, "meme/bone-crack", 0.55],
  [33.24, "special/bass-boom-sub-very-low-long-revererbant-tail", 0.45, 1.5],
  // 10 the fight
  [35.75, "special/hard-whoosh", 0.5],
  [36.0, "special/hit-impact", 0.55],
  [36.25, "meme/bamboo-hit", 0.5],
  [36.55, "special/large-whoosh-2", 0.4],
  [36.7, "special/low-hit", 0.55],
  [36.95, "meme/funny-bonk", 0.45],
  [37.15, "meme/rubber-duck-squeak", 0.3],
  [37.3, "special/hit-impact", 0.5],
  [37.55, "meme/bamboo-hit", 0.5],
  [37.8, "special/low-hit", 0.5],
  [38.05, "meme/rubber-duck-squeak", 0.3],
  // 11 the camera falls
  [38.35, "special/low-impact", 0.9],
  [38.37, "special/bottle-smash-x3", 0.55, 0.7],
  [38.9, "special/drop-impact", 0.7],
  [39.45, "special/low-hit", 0.18],
  [39.9, "meme/funny-bonk", 0.12],
  [40.35, "special/low-hit", 0.16],
  [40.9, "meme/bamboo-hit", 0.12],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Sam swaps these in the edit, so they only ever play on the BGM layer.
 */
export const music: [number, number, string, number, number, number, number][] = [
  // princess set-up; hard stop under the record scratch
  [0, 8.27, "playful-pluck-intro-83bpm-14s.mp3", 0, 0.12, 0, 0.04],
  // princess mode again (the track's fuller groove); dies with the mimic
  [17.35, 24.8, "playful-pluck-intro-83bpm-14s.mp3", 6.0, 0.12, 0.25, 0.08],
  // tension under the snap and the taunt, into the switch
  [25.6, 33.14, "driving-minor-groove-123bpm-2m55s.mp3", 0, 0.09, 0.3, 0.05],
  // the fight; hard stop when the fist hits the lens
  [33.14, 38.37, "bright-bouncy-game-160bpm-37s.mp3", 0, 0.16, 0, 0.03],
];

export const at = <T,>(table: [number, T][], t: number): T => {
  let cur = table[0][1];
  for (const [from, v] of table) if (t >= from) cur = v;
  return cur;
};

export const since = <T,>(table: [number, T][], t: number): number => {
  let start = table[0][0];
  for (const [from] of table) if (t >= from) start = from;
  return t - start;
};

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
