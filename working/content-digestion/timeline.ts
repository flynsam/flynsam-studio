/**
 * Every timing in the Content Digestion reel, in seconds. Direction and cue sheet:
 * working/content-digestion/production.md.
 *
 * Re-timed (rev 3) to Sam's recording: public/assets/audio/voice/content-digestion/
 * voice-cut-v1.wav, cut from raw.mp3 by working/content-digestion/voice/cut.py
 * (cleaned, two long silences tightened). Sam's wording changed a little from the
 * script; `lines` follows what was actually said.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 36.0;

/** text = what Sam says (Tenglish); en = the English subtitle. Long lines are split for the subtitles. */
export type Line = { from: number; to: number; who: "SAM"; text: string; en: string };

/** Sam's recording under public/assets/audio/. */
export const VOICE: string | null = "voice/content-digestion/voice-cut-v1.wav";

export const lines: Line[] = [
  { from: 0.45, to: 2.15, who: "SAM", text: "Ree, ni kosam.", en: "Hey, this one's for you." },
  { from: 2.55, to: 6.6, who: "SAM", text: "Oka goat, oka cow, oka horse... moodu same grass tintayi.", en: "A goat, a cow, a horse... all three eat the same grass." },
  { from: 6.88, to: 9.5, who: "SAM", text: "Kaani goat emo pellets chestadi,", en: "But the goat makes pellets," },
  { from: 9.5, to: 10.95, who: "SAM", text: "cow emo patties chestadi,", en: "the cow makes patties," },
  { from: 10.95, to: 12.9, who: "SAM", text: "horse emo muffins chestadi.", en: "and the horse... muffins." },
  { from: 13.66, to: 15.7, who: "SAM", text: "Enduku? Grass okate kada?", en: "Why? It's the same grass, right?" },
  { from: 16.28, to: 17.76, who: "SAM", text: "Inko example ivvana?", en: "Want another example?" },
  { from: 18.18, to: 20.7, who: "SAM", text: "Chala mandi rojantha koochuni podcasts vintaru,", en: "Lots of people listen to podcasts all day," },
  { from: 20.7, to: 23.9, who: "SAM", text: "books chaduvutaru, motivational reels choostaru.", en: "read books, watch motivational reels." },
  { from: 24.45, to: 27.55, who: "SAM", text: "Kaani chala takkuva mandi life maarutundi.", en: "But very few people's lives actually change." },
  { from: 28.06, to: 28.6, who: "SAM", text: "Yup.", en: "Yup." },
  { from: 28.95, to: 30.7, who: "SAM", text: "Content problem kaadu...", en: "It's not the grass..." },
  { from: 30.85, to: 32.3, who: "SAM", text: "...ni digestion e problem.", en: "...it's your digestion." },
  // rev 2 (Sam): "and yes you are all cows". Not in the recording, so it plays as on-screen text only.
  { from: 32.75, to: 35.2, who: "SAM", text: "And yes, you are all cows.", en: "And yes, you are all cows." },
];

/** Shot start times: 01, 02, 03, 03b, 04, 05, 06. Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 6.75, 13.45, 16.05, 17.95, 24.3, 28.75] as const;
export const SHOT_NAMES = ["01", "02", "03", "03b", "04", "05", "06"] as const;

/** Sync points used by the picture (on the recording). */
export const MOMENTS = {
  /** shot 01: "Ree, ni kosam" over the empty meadow, then each animal hops in on its name */
  forYouTag: 0.55,
  goatIn: 2.62,
  cowIn: 3.18,
  horseIn: 3.78,
  graze: 5.1,
  sameTag: 5.35,
  /** shot 02: the camera visits each animal; outputs drop on their words */
  toGoat: 6.75,
  pellets: 8.55,
  toCow: 9.3,
  patty: 10.15,
  toHorse: 10.8,
  horseLook: 11.05,
  muffin: 11.95,
  wide: 12.6,
  /** shot 03 */
  sum: 13.7,
  question: 15.1,
  /** shot 04: content icons land */
  podcasts: 19.6,
  books: 21.35,
  reels: 23.15,
  /** shot 05: life meter on "life maarutundi"; deadpan "Yup." */
  lifeMeter: 26.3,
  yup: 28.08,
  /** shot 06 */
  digestion: 31.2,
  animalsPop: 32.85,
};

/**
 * Sound effects from the shared library: [time, id, volume, max seconds].
 * Cue IDs in production.md section E (rev 3, on the recording).
 */
export const sfx: [number, SfxId, number, number?][] = [
  [MOMENTS.forYouTag, "special/pop", 0.25, 0.5],
  [MOMENTS.goatIn, "meme/cartoon-pop", 0.35],
  [MOMENTS.cowIn, "meme/cartoon-pop", 0.35],
  [MOMENTS.horseIn, "meme/cartoon-pop", 0.35],
  [5.1, "meme/cartoon-chomp", 0.3],
  [5.4, "meme/cartoon-chomp", 0.3],
  [5.7, "meme/cartoon-chomp", 0.3],
  [MOMENTS.sameTag, "special/pop", 0.3, 0.5],
  [6.7, "meme/camera-whoosh-01", 0.25],
  [MOMENTS.pellets, "special/j-pop", 0.35],
  [MOMENTS.patty, "meme/icky-squish", 0.3],
  [MOMENTS.muffin, "special/drop-impact", 0.35],
  [MOMENTS.muffin + 0.05, "special/anime-shine-2", 0.3, 1.2],
  [13.4, "meme/camera-whoosh-01", 0.25],
  [MOMENTS.question, "meme/comical-question-mark", 0.4],
  [MOMENTS.podcasts, "special/plus-point", 0.3],
  [MOMENTS.books, "special/plus-point-3", 0.3],
  [MOMENTS.reels, "special/plus-point-2", 0.3],
  [MOMENTS.lifeMeter, "special/plus-point-3", 0.15],
  [26.9, "meme/crickets", 0.22, 1.9],
  [MOMENTS.digestion, "meme/vine-boom", 0.55, 1.5],
  [MOMENTS.animalsPop, "meme/cartoon-pop", 0.3],
  [MOMENTS.animalsPop + 0.08, "meme/cartoon-pop", 0.25],
  [MOMENTS.animalsPop + 0.16, "meme/cartoon-pop", 0.25],
  [33.9, "meme/cartoon-chomp", 0.25],
  [34.2, "meme/cartoon-chomp", 0.25],
];

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Low bed under the voice, out before "Kaani chala takkuva mandi" so the turn and
 * the punchline land dry, back for the cows tag.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 24.3, "bouncy-happy-groove-118bpm-2m40s.mp3", 0, 0.05, 0.3, 0.5],
  [32.5, 36.0, "bouncy-happy-groove-118bpm-2m40s.mp3", 32.5, 0.06, 0.3, 0.6],
];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
