/**
 * Every timing in the Cheek Retirement reel, in seconds (reel time = time in
 * voice-cut-v4.wav). Direction and cue sheet: working/cheek-retirement/production.md.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 47.49;

/** text: what Sam says (Tenglish, Telugu in Roman script). en: the English subtitle. */
export type Line = { from: number; to: number; who: "SAM"; text: string; en: string };

/** Sam's recording, cut and with comedy pauses (relative to public/assets/audio). */
export const VOICE = "voice/cheek-retirement/voice-cut-v4.wav";

export const lines: Line[] = [
  { from: 0.2, to: 4.8, who: "SAM", text: "Ray, mee manchi kosame cheptunna, naa buggalu gilladam aapandi.", en: "I'm saying this for your own good: stop pinching my cheeks." },
  { from: 6.2, to: 7.1, who: "SAM", text: "Eppudu aaptar ra?", en: "When will you ever stop?" },
  { from: 7.14, to: 8.72, who: "SAM", text: "Puttinappudu gillaru,", en: "You pinched them when I was born," },
  { from: 8.75, to: 10.42, who: "SAM", text: "perugutunnappudu gillaru,", en: "when I was growing up," },
  { from: 10.45, to: 11.95, who: "SAM", text: "chaduvukuntunnappudu gillaru.", en: "when I was studying." },
  { from: 12.4, to: 15.45, who: "SAM", text: "Pedda gaynaka aaptaru anukunna, assalu aapatledu!", en: "I thought you'd stop once I grew up. Not even close!" },
  { from: 16.5, to: 18.45, who: "SAM", text: "Eppudu ra naa buggalaku retirement?", en: "When do my cheeks get to retire?" },
  { from: 19.55, to: 23.1, who: "SAM", text: "Telusu, naaku telusu, mee andarikante kooda nene cute ga untanani.", en: "I know, I know. I'm cuter than all of you." },
  { from: 23.12, to: 25.0, who: "SAM", text: "I know, I know. But still...", en: "I know, I know. But still..." },
  { from: 25.57, to: 27.2, who: "SAM", text: "buggalu gilladam aapandra!", en: "stop pinching my cheeks!" },
  { from: 28.6, to: 31.97, who: "SAM", text: "Padukunte naa buggalu kindiki jaaripotunnay, gravity valla. Anta peddagunnay.", en: "When I lie down, my cheeks slide right off. Gravity. That's how big they are." },
  { from: 32.95, to: 35.37, who: "SAM", text: "...cute ga unnanantu buggalu gilli cheppalane kaavala?", en: "You have to pinch my cheeks to tell me I'm cute?" },
  { from: 35.39, to: 36.64, who: "SAM", text: "Ante oka hug ista, randi.", en: "Fine, I'll give you a hug. Come here." },
  { from: 36.79, to: 38.14, who: "SAM", text: "Buggalu matram gilladam aapeyyandi.", en: "Just stop pinching my cheeks." },
  { from: 39.44, to: 41.67, who: "SAM", text: "Kaadu, gaadu, buggale gillutanu annara?", en: "No? You'll only pinch cheeks, you say?" },
  { from: 41.69, to: 44.69, who: "SAM", text: "Randi... chooskuntam.", en: "Come on then. Let's see you try." },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
// Shot 09 ("Artham ayyindi?") was cut at Sam's request: it now has no length.
export const SHOTS = [0, 4.85, 7.1, 12.0, 16.19, 19.34, 23.1, 27.35, 32.79, 32.79, 38.19, 41.69, 45.49] as const;

/** Sync points used by the picture. */
export const MOMENTS = {
  handCreep: 2.2, // shot 01: hand starts creeping in from screen left
  glare: 4.1, // "aapandi": Sam glares, anger mark, hand freezes
  handRetreat: 4.35,
  polaroids: [7.1, 8.75, 10.45],
  pinches: [8.05, 9.9, 11.4],
  doublePinch: 14.45,
  sign: 17.8,
  butStill: 24.0,
  crashZoom: 26.3,
  aapandra: 26.6,
  sag: 29.2,
  puff: 31.2,
  hug: 35.39,
  annoyedAgain: 36.69,
  turnHands: 38.49,
  randi: 41.69,
  chooskuntam: 43.44,
  pawStart: 45.49,
  pawPinch: 46.29,
};

/** Sound effects from the shared library: [time, id, volume, max seconds]. */
export const sfx: [number, SfxId, number, number?][] = [
  [2.2, "meme/tense-moment", 0.35],
  [4.1, "special/anger", 0.7],
  [4.8, "meme/camera-whoosh-01", 0.6],
  [7.1, "special/take-photo-designed-flash-shutter-click", 0.6],
  [8.75, "special/take-photo-designed-flash-shutter-click", 0.6],
  [10.45, "special/take-photo-designed-flash-shutter-click", 0.6],
  [8.05, "meme/rubber-duck-squeak", 0.7],
  [9.9, "meme/rubber-duck-squeak", 0.7],
  [11.4, "meme/rubber-duck-squeak", 0.7],
  [12.05, "meme/epic-twinkle", 0.5],
  [14.45, "special/bonk-2", 0.8],
  [14.45, "meme/rubber-duck-squeak", 0.7],
  [17.8, "special/drop-impact", 0.6],
  [19.4, "special/anime-shine", 0.55],
  [23.95, "meme/camera-whoosh-02", 0.5],
  [26.3, "special/hard-whoosh", 0.7],
  [26.6, "special/hit-impact", 0.8],
  [27.3, "meme/funny-whoosh", 0.5],
  [29.2, "special/charge-down-power-off-descend", 0.5, 1.4],
  [31.2, "meme/cartoon-boing", 0.8],
  [31.5, "meme/cartoon-boing", 0.5],
  [35.39, "meme/cute-appearance-1", 0.5],
  [38.19, "meme/suspense-2", 0.55],
  [39.69, "special/trembling", 0.35],
  [41.69, "special/dark-impact", 0.9],
  [43.44, "special/hit-impact", 0.9],
  [43.59, "meme/funny-whoosh", 0.6],
  [46.29, "meme/rubber-duck-squeak", 0.8],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Sam swaps these in the edit, so they only ever play on the BGM layer.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 31.99, "chill-warm-mellow-118bpm-50s.mp3", 0, 0.13, 0.4, 0.25],
  [32.95, 38.19, "chill-warm-mellow-118bpm-50s.mp3", 32.0, 0.13, 0.2, 0.3],
  [38.19, 41.69, "dark-bass-epic-build-152bpm-2m56s.mp3", 1.0, 0.35, 0.3, 0.1],
  [41.69, 45.49, "bright-bouncy-game-160bpm-37s.mp3", 10.0, 0.2, 0, 0.05],
];

/** The music dips further under the title line. */
export const MUSIC_DIP: [number, number, number] = [16.1, 19.34, 0.6];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
export const shotAt = (t: number) => {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++;
  return i + 1; // 1-based shot number
};
