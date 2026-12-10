/**
 * Every timing in the intro remake, in seconds. Script: scripts/intro-remake.md.
 * Direction and cue sheet: ./production.md. These are the script's target timings;
 * once Sam records the voice, re-time `lines`, SHOTS and MOMENTS to the recording.
 */
import type { SfxId } from "../../src/lib/sfx-library";
import type { LeadEmotion } from "../../src/characters/lead";
import type { SpiderExpression } from "../../src/characters/Spider";

export const REEL_SECONDS = 34;

/** text = Tenglish as spoken; en = the English subtitle. */
export type Line = { from: number; to: number; who: "SAM" | "SPIDER"; text: string; en: string };

/** Sam's recording, once it exists (path under public/assets/audio/). null = no voice yet. */
export const VOICE: string | null = null;

export const lines: Line[] = [
  { from: 0.8, to: 3.0, who: "SAM", text: "Hello! Nenu oka Disney princess ni.", en: "Hi! I'm a Disney princess." },
  { from: 3.4, to: 6.4, who: "SAM", text: "Proof? Princess ki cute sidekick undaali kada... idigo!", en: "Proof? Every princess needs a cute sidekick... ta-da!" },
  { from: 7.4, to: 9.2, who: "SPIDER", text: "Abbo! Adi bomma panda ra.", en: "Pfft. That's a stuffed toy." },
  { from: 9.5, to: 11.5, who: "SPIDER", text: "Bomma ni pettukoni princess anta!", en: "Carries a toy around and calls herself a princess!" },
  { from: 11.9, to: 13.9, who: "SAM", text: "Rey! Ninnu evadu pilichaadu? Po ra!", en: "Who even invited you? Get lost!" },
  { from: 14.8, to: 17.2, who: "SAM", text: "Ahem... anyway. I am a cute little princess.", en: "Ahem... anyway. I'm a cute little princess." },
  { from: 17.7, to: 19.1, who: "SPIDER", text: "Cute lill pinsess~", en: "Cute wittle pwincess~" },
  { from: 20.4, to: 22.0, who: "SAM", text: "Nenu alaa annaanaa?!", en: "I did NOT say it like that!" },
  { from: 22.3, to: 25.0, who: "SPIDER", text: "Aww, kopam vachindaa? Em chestav, pinsess?", en: "Aww, is the pwincess mad? What'cha gonna do?" },
  { from: 25.4, to: 27.6, who: "SAM", text: "Em chestaanaa? Princess mode... OFF.", en: "What am I gonna do? Princess mode... OFF." },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 3.2, 6.8, 11.7, 14.6, 17.6, 20.3, 22.2, 25.2, 27.8, 30.4] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  popUp: 0.1, // Sam springs up into frame
  princessBob: 2.2, // "princess" in line 1
  idigo: 5.9, // punch-in on the panda, heart
  scratch: 6.8, // record scratch, Spider drops
  rollEyes: 10.4, // "princess anta" punch-in, eye roll
  poRa: 13.3, // shoo flick
  swingOut: 13.5,
  ahem: 14.8,
  swingIn: 17.6,
  teary: 19.2,
  snap: 20.3,
  taunt: 22.2,
  switchUp: 26.4, // "Princess mode..."
  off: 27.2, // "OFF"
  lunge: 27.8,
  cloud: 28.6,
  lensHit: 30.4,
  landed: 30.95,
  fadeOut: 33.4,
};

/** Sam's pose from each time onward (the fight flurry alternates on top of this). */
export const samPoses: [number, LeadEmotion][] = [
  [0, "smug"],
  [3.2, "pointSmile"],
  [6.8, "surprised"],
  [11.7, "annoyed"],
  [14.6, "smug"],
  [19.2, "teary"],
  [20.3, "annoyed"],
  [25.2, "determined"],
  [27.8, "boxing"],
];

export const spiderExpressions: [number, SpiderExpression][] = [
  [6.8, "shocked"],
  [7.3, "smirk"],
  [10.2, "mock"],
  [11.7, "shocked"],
  [17.6, "mock"],
  [20.3, "shocked"],
  [20.9, "laugh"],
  [25.2, "smirk"],
  [27.2, "shocked"],
  [28.6, "dizzy"],
];

/** Sound effects from the shared library: [time, id, volume, max seconds]. */
export const sfx: [number, SfxId, number, number?][] = [
  // 01 hook
  [0.1, "meme/high-sprung", 0.4],
  [0.2, "special/anime-shine-2", 0.3],
  // 02 sidekick
  [3.22, "meme/funny-whoosh", 0.3],
  [5.9, "meme/cute-appearance-1", 0.45, 1.5],
  // 03 the drop
  [6.8, "meme/record-scratch-stop", 0.75],
  [6.9, "special/g-whoosh", 0.45],
  [7.15, "meme/cartoon-boing", 0.3],
  [10.4, "special/swoosh-4", 0.25],
  // 04 shoo
  [11.7, "special/anger", 0.4, 1.5],
  [11.75, "meme/comical-vein-popping-1", 0.55],
  [13.5, "special/large-whoosh", 0.5],
  // 05 princess again
  [14.65, "meme/epic-twinkle", 0.3],
  // 06 mimic
  [17.6, "special/swoosh-01-01", 0.4],
  [17.62, "meme/rubber-duck-squeak", 0.25],
  [19.2, "meme/wimpy-trumpet", 0.5, 1.4],
  // 07 snap
  [20.3, "special/dark-impact", 0.6],
  [20.32, "special/flare-burn", 0.35, 1.8],
  // 08 taunt
  [22.2, "meme/cartoon-laugh", 0.28, 0.9],
  // 09 princess mode off
  [25.2, "special/riser-flange", 0.3, 2.0],
  [26.4, "special/game-menu-select", 0.5],
  [27.2, "special/charge-down-power-off-descend", 0.6, 1.2],
  [27.24, "meme/bone-crack", 0.55],
  [27.3, "special/bass-boom-sub-very-low-long-revererbant-tail", 0.45, 1.5],
  // 10 the fight
  [27.8, "special/hard-whoosh", 0.5],
  [28.05, "special/hit-impact", 0.55],
  [28.3, "meme/bamboo-hit", 0.5],
  [28.6, "special/large-whoosh-2", 0.4],
  [28.75, "special/low-hit", 0.55],
  [29.0, "meme/funny-bonk", 0.45],
  [29.2, "meme/rubber-duck-squeak", 0.3],
  [29.35, "special/hit-impact", 0.5],
  [29.6, "meme/bamboo-hit", 0.5],
  [29.85, "special/low-hit", 0.5],
  [30.1, "meme/rubber-duck-squeak", 0.3],
  // 11 the camera falls
  [30.4, "special/low-impact", 0.9],
  [30.42, "special/bottle-smash-x3", 0.55, 0.7],
  [30.95, "special/drop-impact", 0.7],
  [31.5, "special/low-hit", 0.18],
  [31.95, "meme/funny-bonk", 0.12],
  [32.4, "special/low-hit", 0.16],
  [32.95, "meme/bamboo-hit", 0.12],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Sam swaps these in the edit, so they only ever play on the BGM layer.
 */
export const music: [number, number, string, number, number, number, number][] = [
  // princess set-up; hard stop under the record scratch
  [0, 6.82, "playful-pluck-intro-83bpm-14s.mp3", 0, 0.14, 0, 0.04],
  // princess mode again (picks the track up in its fuller groove); dies with the mimic
  [14.6, 19.2, "playful-pluck-intro-83bpm-14s.mp3", 6.0, 0.14, 0.25, 0.08],
  // tension under the snap and the taunt
  [20.3, 27.2, "driving-minor-groove-123bpm-2m55s.mp3", 0, 0.1, 0.3, 0.05],
  // the fight; hard stop when the fist hits the lens
  [27.2, 30.42, "bright-bouncy-game-160bpm-37s.mp3", 0, 0.2, 0, 0.03],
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
