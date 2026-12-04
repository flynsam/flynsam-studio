import type { LeadEmotion } from "../../src/characters/lead";
import type { SpiderExpression } from "../../src/characters/Spider";

/**
 * Every timing in the intro, in seconds. Re-time to the real voice-over by
 * editing the `lines` table; poses, captions and talking motion follow it.
 */
export const INTRO_SECONDS = 42;

export type Line = { from: number; to: number; who: "SAM" | "SPIDER"; text: string };

export const lines: Line[] = [
  { from: 1.0, to: 3.6, who: "SAM", text: "Hello! Nenu oka Disney princess ni." },
  { from: 4.0, to: 5.6, who: "SAM", text: "Nijanga! Proof kavala?" },
  { from: 6.0, to: 8.6, who: "SAM", text: "Naa daggara side-kick cute animal undi, choodu!" },
  { from: 10.0, to: 12.1, who: "SPIDER", text: "Abbo! Adi bomma panda ne kadaa." },
  { from: 12.4, to: 14.6, who: "SPIDER", text: "Edo real pet unnattu maatladthav." },
  { from: 15.0, to: 18.0, who: "SAM", text: "Rey! Evadra ninnu raanichindi ikkadiki? Po ra, po!" },
  { from: 19.8, to: 22.5, who: "SAM", text: "So yeah... I am a cute little princess." },
  { from: 23.3, to: 24.9, who: "SPIDER", text: "Cute lill pinsess~" },
  { from: 26.3, to: 29.3, who: "SAM", text: "Rey, nenu ala annana? Nee baadha enti? Po ikkadi nunchi!" },
  { from: 29.7, to: 32.8, who: "SPIDER", text: "Lill pinswess... aww, kopam vasthundaa? Em chesthav?" },
  { from: 33.4, to: 35.9, who: "SAM", text: "Em chesthana? Ra ra, chooskundam da!" },
];

/** Sam's pose from each time onward. */
export const samPoses: [number, LeadEmotion][] = [
  [0, "smug"],
  [6, "pointSmile"],
  [9, "surprised"],
  [15, "annoyed"],
  [19.5, "smug"],
  [25, "teary"],
  [26.2, "annoyed"],
  [33, "determined"],
  [36, "boxing"],
];

export const spiderExpressions: [number, SpiderExpression][] = [
  [9, "shocked"],
  [9.8, "smirk"],
  [15, "shocked"],
  [23, "mock"],
  [25, "laugh"],
  [26.2, "smirk"],
  [29.5, "laugh"],
  [33, "shocked"],
  [36.2, "dizzy"],
];

export const sfx: [number, string, number?][] = [
  [0.0, "sparkle"],
  [6.3, "boing"],
  [9.0, "record-scratch"],
  [9.05, "zip-drop"],
  [15.0, "pop"],
  [18.3, "whoosh"],
  [19.6, "sparkle"],
  [23.0, "whoosh"],
  [23.4, "squeak", 0.7],
  [25.0, "sad-trombone"],
  [26.2, "rumble"],
  [29.7, "giggle"],
  [31.6, "giggle"],
  [33.0, "knuckle-crack"],
  [36.0, "punch"],
  [36.25, "punch"],
  [36.5, "punch"],
  [36.75, "punch"],
  [37.0, "punch"],
  [37.4, "punch", 0.7],
  [37.7, "squeak", 0.5],
  [38.0, "punch", 0.7],
  [38.3, "punch", 0.7],
  [38.5, "whoosh"],
  [39.0, "thud"],
  [39.05, "glass-crack"],
  [40.0, "punch", 0.3],
  [40.4, "punch", 0.3],
];

/** Background music segments: [from, to, file]. */
export const music: [number, number, string][] = [
  [0, 9, "playful-loop"],
  [19.5, 33, "playful-loop"],
  [33, 38.6, "fight-loop"],
];

export const at = <T,>(table: [number, T][], t: number): T => {
  let cur = table[0][1];
  for (const [from, v] of table) if (t >= from) cur = v;
  return cur;
};

/** Seconds since the current entry of `table` started. */
export const since = <T,>(table: [number, T][], t: number): number => {
  let start = table[0][0];
  for (const [from] of table) if (t >= from) start = from;
  return t - start;
};

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
