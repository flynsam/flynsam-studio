import React from "react";
import { PinchHand } from "./PinchHand";

/**
 * The red panda's little front leg reaching from its far paw (resting on Sam's
 * shoulder) up to a target (Sam's cheek), ending in a small version of the same chibi
 * pinching hand the relatives use, in the panda's dark fur. `reach` 0 = tucked,
 * 1 = hand on the target. `pinch` closes the fingers.
 */
export const PANDA = { leg: "#5A372D", legShine: "#7A4E40", pad: "#F2A3A0", line: "#3A221C" };

export const PandaPaw: React.FC<{
  from: { x: number; y: number };
  to: { x: number; y: number };
  reach: number;
  pinch?: number;
  /** leg thickness in px */
  size?: number;
  /** optional bend point for the leg (so it can curve under the panda's chin) */
  via?: { x: number; y: number };
  /** size of the hand relative to the relatives' hands */
  handScale?: number;
}> = ({ from, to, reach, pinch = 0, size = 34, via, handScale = 0.5 }) => {
  if (reach <= 0.01) return null;
  const k = Math.min(1, reach * 1.4);
  const mx = via ? from.x + (via.x - from.x) * k : (from.x + to.x) / 2;
  const my = via ? from.y + (via.y - from.y) * k : (from.y + to.y) / 2;
  // the leg ends at the wrist, just behind the pinch point
  const ex = from.x + (to.x - from.x) * reach;
  const ey = from.y + (to.y - from.y) * reach;
  const ang = Math.atan2(ey - my, ex - mx);
  const back = 92 * handScale; // wrist sits behind the fingertips
  const wx = ex - Math.cos(ang) * back;
  const wy = ey - Math.sin(ang) * back;
  const d = `M${from.x},${from.y} Q${mx},${my} ${wx},${wy}`;
  return (
    <g>
      <path d={d} fill="none" stroke={PANDA.line} strokeWidth={size + 12} strokeLinecap="round" />
      <path d={d} fill="none" stroke={PANDA.leg} strokeWidth={size} strokeLinecap="round" />
      <path d={d} fill="none" stroke={PANDA.legShine} strokeWidth={size * 0.25} strokeLinecap="round" opacity={0.6} />
      <PinchHand
        x={ex + Math.cos(ang) * 20 * handScale}
        y={ey + Math.sin(ang) * 20 * handScale}
        angle={(ang * 180) / Math.PI}
        flipY={Math.cos(ang) < 0}
        pinch={pinch}
        scale={handScale}
        skin={PANDA.leg}
        blush={PANDA.pad}
        bare
      />
    </g>
  );
};
