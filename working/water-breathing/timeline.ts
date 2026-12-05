/**
 * Every timing in the Water Breathing reel, in seconds.
 * Direction: scripts/water-breathing.md. Re-time to the real voice-over by
 * editing `lines`; captions and the talking mouth follow it.
 */
export const WATER_SECONDS = 26.5;

export type Line = { from: number; to: number; who: "SAM" | "PANDA"; text: string };

// Text in brackets is the English meaning, shown smaller in the captions.
export const lines: Line[] = [
  { from: 0.4, to: 2.3, who: "SAM", text: "Mizu no kokyū… (Water Breathing)" },
  { from: 2.8, to: 4.7, who: "SAM", text: "San no kata… (Third Form)" },
  { from: 5.2, to: 6.9, who: "SAM", text: "Ryūryū Mai! (Flowing Dance)" },
  { from: 23.7, to: 25.7, who: "PANDA", text: "Evdra eme ki ee katana ichindi." },
];

/** Shot boundaries (start times). Shot n runs until shot n+1 starts. */
export const SHOTS = {
  bladeECU: 0,
  eyesECU: 2.5,
  faceCU: 5.0, // continues into the pull back to the stance at 7.0
  sweep: 9.0,
  flourish: 12.0,
  hit: 14.5,
  wide: 14.55, // cut to a wide room shot on the impact: fan wobbles, dust pours off it
  dust: 15.9, // Sam's face goes deadpan as the dust lands
  chibi: 17.3,
  panda: 20.5,
} as const;

// Key moments inside the action
export const MOMENTS = {
  pullBack: 7.0,
  whip1: 9.25, // ready -> sweep
  whip2: 12.0, // sweep -> raised
  tiltStop: 14.0,
  dustPour: 14.75, // dust starts falling off the fan blades
  zoomIn: 16.2, // camera pushes back in on Sam
  hit: 14.55,
  dustBunny: 19.2,
  chibiBlink: 18.4,
  sideEye: 21.4,
  sigh: 22.6, // panda closes its eyes and exhales 😮💨
  fadeOut: 25.9,
};

export const sfx: [number, string, number?][] = [
  [0.5, "water-plip", 0.8],
  [1.6, "glint", 0.5],
  [2.5, "taiko"],
  [3.4, "glint", 0.6],
  [5.0, "taiko"],
  [7.0, "water-rush", 0.7],
  [9.2, "water-swoosh"],
  [11.95, "water-swoosh", 0.8],
  [12.4, "glint", 0.5],
  [14.55, "plastic-tonk"],
  [14.6, "fan-wobble", 0.8],
  [14.8, "dust-fall", 0.9],
  [15.9, "dust-puff", 0.8],
  [17.0, "cricket", 0.8],
  [19.2, "dust-puff"],
  [21.4, "cricket", 0.6],
  [22.7, "sigh"],
];

/** Background music: [from, to, file]. Cuts dead on the fan hit. */
export const music: [number, number, string][] = [[0, 14.55, "water-battle"]];

export const lineAt = (t: number) => lines.find((l) => t >= l.from && t < l.to);
