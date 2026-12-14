import { staticFile } from "remotion";
import metrics from "./lead-pose-metrics.json";

/**
 * Emotion-to-asset map for Sam (the lead).
 * Reels pick poses from here and never hard-code file paths, so swapping in
 * finalised art updates every reel at once.
 */
export const LEAD_EMOTIONS = {
  determined: "half-determined",
  teary: "half-teary",
  surprised: "half-surprised-shrug",
  smug: "half-smug",
  pointSmile: "half-point-smile",
  annoyed: "half-annoyed",
  boxing: "half-boxing",
  blank: "half-blank-stare",
  focusStrain: "half-focus-strain",
  singing: "half-singing",
  dozing: "half-dozing",
  breathing: "half-breathing",
  slapped: "half-slapped",
  laughPoint: "half-laugh-point",
  frozenLaugh: "half-frozen-laugh",
  awkwardSmile: "half-awkward-smile",
  sneakAway: "half-sneak-away",
} as const;

export type LeadEmotion = keyof typeof LEAD_EMOTIONS;

// Transparent cut-outs made with tools/cutout.py. Switch to "finalised" once
// final art with the same file names is in the finalised/ folder.
const SOURCE = "reference/cutout";

export const leadPose = (emotion: LeadEmotion) =>
  staticFile(`assets/characters/lead/${SOURCE}/${LEAD_EMOTIONS[emotion]}.png`);

/**
 * The red panda on its own (no Sam), for beats where it leaves her shoulder.
 * Front-facing, paws up as if still holding a shoulder, cream belly, tail hanging down.
 */
export const PANDA_POSES = {
  deadpan: "panda-deadpan",
  uhOh: "panda-uh-oh",
} as const;

export type PandaPose = keyof typeof PANDA_POSES;

export const pandaPose = (pose: PandaPose) =>
  staticFile(`assets/characters/lead/${SOURCE}/${PANDA_POSES[pose]}.png`);

export const leadFullBody = () =>
  staticFile(`assets/characters/lead/${SOURCE}/fullbody-front.png`);

type Metric = { w: number; h: number; cx: number; top: number; bandW: number };

/**
 * Where to draw a pose so the head lands in the same spot in every pose.
 * The headband is used as the anchor: its width becomes `headbandPx`, its centre
 * sits at `anchorX` and its top edge at `anchorY`.
 */
export const leadPoseBox = (
  emotion: LeadEmotion,
  anchorX: number,
  anchorY: number,
  headbandPx: number,
) => {
  const m = (metrics as Record<string, Metric>)[LEAD_EMOTIONS[emotion]];
  const width = headbandPx / m.bandW;
  const height = (width * m.h) / m.w;
  return {
    left: anchorX - m.cx * width,
    top: anchorY - m.top * height,
    width,
    height,
  };
};
