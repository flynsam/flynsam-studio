import React from "react";

/**
 * A relative's pinching hand: sleeve, cuff, palm, thumb and index finger.
 * Drawn in SVG user space (place it inside a 1080x1920 svg). The fingertips sit at
 * (x, y); the arm runs back along -x before rotation, so with angle 0 the hand comes
 * in from screen left. `pinch` 0 = fingers open, 1 = closed on the cheek.
 * One drawing for every relative: only the sleeve colour changes, so the hands stay
 * consistent across shots and reels.
 */

export const PINCH_HAND = {
  // same skin and blush as Sam's palette (character.json), so the hands belong to her world
  skin: "#FCD3BC",
  blush: "#F2A3A0",
  line: "#3A221C",
  cuff: "#FFF6EE",
  /** pastel knit sleeves, one per relative */
  sleeves: ["#A9C8EE", "#B8E0B0", "#F6D38E", "#CDB8EE", "#F4AEB2"],
};

/** A round-capped stubby finger: outline stroke behind, skin stroke on top. */
const Stub: React.FC<{ d: string; w: number; skin: string }> = ({ d, w, skin }) => (
  <>
    <path d={d} fill="none" stroke={PINCH_HAND.line} strokeWidth={w + 14} strokeLinecap="round" />
    <path d={d} fill="none" stroke={skin} strokeWidth={w} strokeLinecap="round" />
  </>
);

export const PinchHand: React.FC<{
  x: number;
  y: number;
  /** rotation in degrees; 180 brings the hand in from screen right (use flipY with it) */
  angle?: number;
  pinch?: number;
  sleeve?: string;
  scale?: number;
  /** mirror vertically so a hand from the right still has the thumb below */
  flipY?: boolean;
  /** recolour the hand (e.g. the red panda's dark fur) */
  skin?: string;
  blush?: string;
  /** hand only, no sleeve or cuff (the caller draws its own arm) */
  bare?: boolean;
}> = ({
  x,
  y,
  angle = 0,
  pinch = 0,
  sleeve = PINCH_HAND.sleeves[0],
  scale = 1,
  flipY = false,
  skin = PINCH_HAND.skin,
  blush = PINCH_HAND.blush,
  bare = false,
}) => {
  const { line, cuff } = PINCH_HAND;
  // half-gap between the finger and thumb tips: wide open "C" to closed
  const g = 40 - 32 * Math.min(1, Math.max(0, pinch));
  const sw = { stroke: line, strokeWidth: 7, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x},${y}) rotate(${angle}) scale(${scale},${flipY ? -scale : scale})`}>
      {!bare && (
        <>
          {/* chunky knit sleeve */}
          <path d="M-900,-66 L-190,-62 Q-168,0 -190,62 L-900,66 Z" fill={sleeve} {...sw} />
          {[-380, -300, -260].map((kx) => (
            <path key={kx} d={`M${kx},-48 q10,12 0,24 q-10,12 0,24 q10,12 0,24`} fill="none" stroke={line} strokeWidth={4} strokeLinecap="round" opacity={0.25} />
          ))}
          {/* ribbed cuff */}
          <path d="M-215,-70 Q-150,-74 -140,-46 Q-130,0 -140,46 Q-150,74 -215,70 Q-200,0 -215,-70 Z" fill={cuff} {...sw} />
          {[-195, -178, -161].map((rx) => (
            <path key={rx} d={`M${rx},-56 Q${rx + 6},0 ${rx},56`} fill="none" stroke={line} strokeWidth={3.5} strokeLinecap="round" opacity={0.35} />
          ))}
        </>
      )}
      {/* thumb (behind the hand) */}
      <Stub d={`M-80,26 Q-46,${g + 14} -16,${g}`} w={34} skin={skin} />
      {/* round puffy hand */}
      <circle cx={-92} cy={-2} r={58} fill={skin} {...sw} />
      {/* curled fingers: two little bumps on the front edge */}
      <path d="M-46,-18 q16,6 10,22" fill="none" stroke={line} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      <path d="M-50,10 q14,6 8,20" fill="none" stroke={line} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      {/* index finger (in front) */}
      <Stub d={`M-70,-30 Q-42,${-g - 14} -14,${-g}`} w={32} skin={skin} />
      {/* blush on the back of the hand */}
      <ellipse cx={-110} cy={8} rx={20} ry={11} fill={blush} opacity={0.6} />
    </g>
  );
};

/** Squish marks drawn around a pinched spot (place at the fingertips). */
export const PinchSquish: React.FC<{ x: number; y: number; amount: number; angle?: number }> = ({
  x,
  y,
  amount,
  angle = 0,
}) => {
  if (amount <= 0.02) return null;
  const r = 70 + 20 * amount;
  return (
    <g transform={`translate(${x},${y}) rotate(${angle})`} opacity={amount} stroke={PINCH_HAND.line} strokeWidth={6} strokeLinecap="round" fill="none">
      {[-40, 0, 40].map((a) => (
        <path key={a} transform={`rotate(${a})`} d={`M${r},0 L${r + 30},0`} />
      ))}
    </g>
  );
};
