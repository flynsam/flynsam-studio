/**
 * Every reel is delivered as a clean video plus exactly four editing layers:
 * voice, BGM, SFX and subtitles (see tools/export_layers.py).
 *
 * A reel component takes these props so the exporter can render one layer at a time.
 */

/** Which audio plays: the full mix (previews), one layer for editing, or none (clean video). */
export type Stem = "mix" | "voice" | "sfx" | "music" | "none";

export type LayerProps = {
  /** Draw subtitles into the picture. Off for every delivered file. */
  showCaptions: boolean;
  stem?: Stem;
};

/** True when audio of this kind should play for the given stem. */
export const plays = (stem: Stem, kind: Exclude<Stem, "mix" | "none">) =>
  stem === "mix" || stem === kind;
