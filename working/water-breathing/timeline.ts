/**
 * Every timing in the Water Breathing reel, in seconds.
 * Direction: scripts/water-breathing.md. Re-time to the real voice-over by
 * editing `lines`; captions and the talking mouth follow it.
 */
export const WATER_SECONDS = 24.55;

export type Line = { from: number; to: number; who: "SAM" | "PANDA"; text: string };

// Synced to Sam's voice-over (public/assets/audio/voice/water-breathing/sam-vo.wav,
// starts at 0 s). Line times come from the pauses in the recording; the English
// wording of lines 4 to 6 is a best guess, edit it here (and re-run make_srt.py) if it differs.
export const VOICE = "voice/water-breathing/sam-vo.wav";
// Sam's panda voice pitched up 1.25x for comedy (tools/pitch_up.py on panda-vo.wav);
// words run 0.09 to 1.69 s into the file.
export const PANDA_VOICE: [number, string] = [21.64, "voice/water-breathing/panda-vo-high.wav"];

export const lines: Line[] = [
  { from: 2.46, to: 3.76, who: "SAM", text: "Mizu no kokyū…" },
  { from: 5.04, to: 6.34, who: "SAM", text: "San no kata…" },
  { from: 7.32, to: 8.37, who: "SAM", text: "Ryūryū Mai!" },
  { from: 10.19, to: 10.82, who: "SAM", text: "Water Breathing…" },
  { from: 11.73, to: 12.35, who: "SAM", text: "Third Form…" },
  { from: 13.15, to: 15.36, who: "SAM", text: "Flowing Sword Dance!" },
  { from: 21.73, to: 23.45, who: "PANDA", text: "Evdra eme ki ee katana ichindi." },
];

/** Shot boundaries (start times). Shot n runs until shot n+1 starts. */
export const SHOTS = {
  bladeECU: 0,
  eyesECU: 2.4,
  faceCU: 5.0, // continues into the pull back to the stance at 7.0
  sweep: 9.0,
  flourish: 12.6,
  hit: 15.45,
  wide: 15.5, // right after "Sword Dance": cut out wide to the room, fan wobbles, dust pours off it
  dust: 16.85, // Sam's face goes deadpan as the dust lands
  chibi: 19.25, // chibi gag to the end; the panda's line plays over it
} as const;

// Key moments inside the action
export const MOMENTS = {
  pullBack: 7.0,
  punchIn: 10.0, // quick zoom in on Sam's face for "Water Breathing", then back out wide
  whip1: 9.25, // ready -> sweep
  whip2: 12.6, // sweep -> raised
  tiltStop: 14.9,
  hit: 15.5,
  dustPour: 15.7, // dust starts falling off the fan blades
  zoomIn: 17.15, // camera pushes back in on Sam
  fadeOut: 23.95,
};

export const sfx: [number, string, number?][] = [
  [0.5, "water-plip", 0.8],
  [1.6, "glint", 0.5],
  [2.4, "taiko"],
  [3.4, "glint", 0.6],
  [5.0, "taiko"],
  [7.0, "water-rush", 0.7],
  [9.2, "water-swoosh"],
  [12.55, "water-swoosh", 0.8],
  [13.0, "glint", 0.5],
  [15.5, "plastic-tonk"],
  [15.55, "fan-wobble", 0.8],
  [15.75, "dust-fall", 0.9],
  [16.85, "dust-puff", 0.8],
  [18.0, "cricket", 0.8],
  [21.15, "dust-puff"],
];

/** Background music: [from, to, file]. Cuts dead on the fan hit. */
export const music: [number, number, string][] = [[0, 15.5, "water-battle"]];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
