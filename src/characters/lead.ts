import { staticFile } from "remotion";

/**
 * Emotion-to-asset map for the main character.
 * Every reel should pick poses from here instead of hard-coding file paths,
 * so swapping a reference for a finalised asset updates all reels at once.
 */
export const LEAD_EMOTIONS = {
  determined: "half-determined.png",
  teary: "half-teary.png",
  surprised: "half-surprised-shrug.png",
  smug: "half-smug.png",
} as const;

export type LeadEmotion = keyof typeof LEAD_EMOTIONS;

// Flip to "finalised" once the final art is dropped into the finalised/ folder
// with the same file names.
const SOURCE: "reference" | "finalised" = "reference";

export const leadPose = (emotion: LeadEmotion) =>
  staticFile(`assets/characters/lead/${SOURCE}/${LEAD_EMOTIONS[emotion]}`);

export const leadFullBody = () =>
  staticFile("assets/characters/lead/reference/fullbody-front.png");
