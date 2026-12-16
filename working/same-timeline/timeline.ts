/**
 * Every timing in the Same Timeline reel, in seconds. Direction and cue sheet:
 * working/same-timeline/production.md.
 *
 * Synced to Sam's recording (2026-12-16): reel time = recording time. Lines, shots
 * and sync points were pinned with Whisper word timings and a 0.25 s loudness map.
 */
import type { SfxId } from "../../src/lib/sfx-library";

export const REEL_SECONDS = 41.0;

/** text = what Sam says (Tenglish); en = the English subtitle (the only subtitles, rev 1). */
export type Line = { from: number; to: number; who: "SAM"; text: string; en: string };

/**
 * Sam's recording (2026-12-16), cleaned (voice/clean.sh): reel time = recording time.
 * Sam reworded the lines while recording; `lines` follow what is actually said
 * (Whisper large-v3 + a loudness map; lines 4, 5 and 12 are my best hearing, checked with Sam).
 */
export const VOICE: string | null = "voice/same-timeline/voice-clean-v1.wav";

export const lines: Line[] = [
  { from: 0.75, to: 2.45, who: "SAM", text: "Body emo present lo undi.", en: "My body is in the present." },
  { from: 3.25, to: 6.3, who: "SAM", text: "Mind emo past lo jarigina regrets lo edustundi.", en: "My mind is crying over regrets from the past." },
  { from: 7.75, to: 11.95, who: "SAM", text: "Anxiety emo future lo jaragani vaati gurinchi bhayapadtundi.", en: "And my anxiety is scared of future things that haven't even happened." },
  { from: 13.25, to: 15.25, who: "SAM", text: "Anni okka timeline lo unte entha baguntundi kada?", en: "Wouldn't it be nice if everything was on one timeline?" },
  { from: 16.25, to: 17.2, who: "SAM", text: "Try cheddama?", en: "Shall we try?" },
  { from: 18.5, to: 19.7, who: "SAM", text: "Breathe in with me...", en: "Breathe in with me..." },
  { from: 23.5, to: 24.5, who: "SAM", text: "...and breathe out.", en: "...and breathe out." },
  { from: 29.0, to: 30.45, who: "SAM", text: "Anni present timeline ki vachaya?", en: "Is everyone in the present timeline now?" },
  { from: 31.5, to: 32.45, who: "SAM", text: "Ayyo, raleda?", en: "Oh no... they didn't come?" },
  { from: 33.25, to: 34.45, who: "SAM", text: "Ayithe okkate solution.", en: "Then there's only one solution." },
  { from: 35.5, to: 36.7, who: "SAM", text: "Laagi okkati ichukondi...", en: "Give yourself one good slap..." },
  { from: 37.75, to: 38.8, who: "SAM", text: "...dabbuna anni vachestayi!", en: "...and everything snaps right back!" },
];

/** Shot start times (production.md shot list). Shot n runs until shot n+1 starts. */
export const SHOTS = [0, 3.0, 7.5, 12.5, 18.2, 28.6, 33.0, 37.6] as const;

/** Sync points used by the picture, pinned to the recording. */
export const MOMENTS = {
  /** shot 01: the mind (ghost) peels off left, the anxiety (worry blob) scurries off right */
  ghost: 1.0,
  anxietyLeaves: 1.3,
  nowTag: 1.45,
  /** shot 02: VHS rewind-and-replay on "regrets" */
  cringe: [4.9, 5.55],
  /** shot 03: the FUTURE tag pops once the line starts */
  futureTag: 7.9,
  /** shot 04: the NOW window bounces as Sam starts talking to everyone */
  hello: 13.3,
  /** shot 05: Sam's one real breath on the recording: [inhale starts, exhale starts, exhale ends] */
  breaths: [[19.8, 23.5, 27.4]] as [number, number, number][],
  /** shot 06: deadpan punch-in on "Ayyo, raleda?" */
  didntWork: 31.5,
  /** shot 07: the paw appears, winds up, and slaps in the pause after "ichukondi" */
  pawUp: 34.0,
  slap: 37.05,
  /** shot 08: on "dabbuna anni vachestayi" PAST and FUTURE snap into Sam, then the stamp */
  snapPast: 37.9,
  snapFuture: 38.2,
  stamp: 38.75,
};

/**
 * Sound effects from the shared library: [time, id, volume, max seconds].
 * Rev 1 (Sam): serious until the slap, so no comedy sounds before it; only soft
 * whooshes on the whip-pans and a riser into the slap.
 */
export const sfx: [number, SfxId, number, number?][] = [
  [1.0, "special/g-whoosh", 0.2],
  [2.9, "special/large-whoosh", 0.35],
  [7.4, "special/large-whoosh-2", 0.35],
  [36.32, "special/riser-whoosh", 0.4],
  [37.05, "special/hit-impact", 0.75],
  [37.05, "special/low-impact", 0.55],
  [37.3, "special/star-point", 0.3],
  [37.6, "special/star-point", 0.25],
  [37.9, "special/drop-impact", 0.45],
  [38.2, "special/drop-impact", 0.45],
  [38.75, "meme/done-bell", 0.4, 1.4],
]

/**
 * Background music (Sam's tracks, public/assets/audio/music, see its catalog.json):
 * [from, to, file, start offset in the track, volume, fade in, fade out].
 * Calm bed under lines 1 to 5, softer under the breaths, then out for the silent
 * "didn't work" hold. Sam may swap it in the edit.
 */
export const music: [number, number, string, number, number, number, number][] = [
  [0, 18.2, "chill-warm-mellow-118bpm-50s.mp3", 0, 0.07, 0.6, 0.3],
  [18.2, 28.6, "chill-warm-mellow-118bpm-50s.mp3", 18.2, 0.05, 0.3, 0.8],
]

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
