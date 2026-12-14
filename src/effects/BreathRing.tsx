import React from "react";

/**
 * A soft breathing ring: grows on the inhale, shrinks on the exhale, with an
 * optional count in a bubble. `level` 0..1 is how full the breath is.
 * Drawn in SVG user units around (cx, cy). Put inside a 1080x1920 <svg>.
 */
const LINE = "#3A221C";

export const BreathRing: React.FC<{
  cx: number;
  cy: number;
  level: number;
  count?: number;
  word?: string;
  minR?: number;
  maxR?: number;
  opacity?: number;
}> = ({ cx, cy, level, count, word, minR = 330, maxR = 520, opacity = 1 }) => {
  const r = minR + (maxR - minR) * level;
  return (
    <g opacity={opacity}>
      <circle cx={cx} cy={cy} r={r + 40} fill="#D9C6F2" opacity={0.18 + 0.12 * level} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#B79BE6" strokeWidth={14} opacity={0.75} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="6 26" strokeLinecap="round" opacity={0.9} />
      {count !== undefined && (
        <g transform={`translate(${cx + r * 0.72},${cy - r * 0.72})`}>
          <circle r={70} fill="#FFF7F2" stroke={LINE} strokeWidth={6} />
          <text textAnchor="middle" dominantBaseline="central" y={4} fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={900} fontSize={84} fill="#8E6CC9">
            {count}
          </text>
        </g>
      )}
      {word && (
        <text
          x={cx}
          y={cy + r + 92}
          textAnchor="middle"
          fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
          fontWeight={900}
          fontSize={64}
          letterSpacing={6}
          fill="#FFF7F2"
          stroke={LINE}
          strokeWidth={6}
          paintOrder="stroke"
        >
          {word}
        </text>
      )}
    </g>
  );
};
