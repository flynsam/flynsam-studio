import React from "react";
import { interpolate } from "remotion";

/**
 * Cartoon dust puff left behind by a zip-out exit: round pastel puffs that burst,
 * trail away from the direction of travel and fade. Put inside a 1080x1920 <svg>.
 * `f` = frames since the exit; `dir` = 1 if the character left to the right.
 */
const LINE = "#3A221C";

export const DustPuff: React.FC<{ f: number; cx: number; cy: number; dir?: 1 | -1; s?: number }> = ({
  f,
  cx,
  cy,
  dir = 1,
  s = 1,
}) => {
  if (f < 0 || f > 34) return null;
  const grow = interpolate(f, [0, 5], [0.35, 1], { extrapolateRight: "clamp" });
  const fade = interpolate(f, [16, 34], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const drift = f * 3.2;
  const puffs: [number, number, number][] = [
    [-150, 30, 95],
    [-40, -50, 120],
    [90, 20, 110],
    [-80, 120, 90],
    [70, 140, 85],
    [190, 90, 70],
    [-220, 120, 60],
  ];
  return (
    <g opacity={fade} transform={`translate(${cx},${cy}) scale(${s * grow})`}>
      {puffs.map(([px, py, r], i) => (
        <circle key={`o${i}`} cx={px - dir * drift * (0.6 + i * 0.12)} cy={py - f * 0.8} r={r * (1 + f * 0.012) + 6} fill={LINE} />
      ))}
      {puffs.map(([px, py, r], i) => (
        <circle key={i} cx={px - dir * drift * (0.6 + i * 0.12)} cy={py - f * 0.8} r={r * (1 + f * 0.012)} fill={i % 2 ? "#EFE4DA" : "#FBF4EE"} />
      ))}
      {/* speed dashes trailing the exit */}
      {[-60, 10, 80].map((dy, i) => (
        <line key={`d${i}`} x1={-dir * (260 + drift * 2)} y1={dy} x2={-dir * (420 + drift * 2.6)} y2={dy} stroke={LINE} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      ))}
    </g>
  );
};
