import React from "react";

/**
 * Chunky, round pastel music notes (single ♪ and beamed ♫), drawn in SVG user units.
 * Put inside a 1080x1920 <svg>. `pop` 0..1 plays a little burst-and-vanish.
 */
export const NOTE_COLORS = ["#FF9FB5", "#9FD8FF", "#FFD27A", "#B9E8B0", "#D9C6F2"];
const LINE = "#3A221C";

export const MusicNote: React.FC<{
  x: number;
  y: number;
  size?: number;
  color?: string;
  rot?: number;
  double?: boolean;
  pop?: number;
  opacity?: number;
}> = ({ x, y, size = 80, color = NOTE_COLORS[0], rot = 0, double = false, pop = 0, opacity = 1 }) => {
  if (pop >= 1) return null;
  const s = (size / 80) * (1 + pop * 0.6);
  const fade = opacity * (1 - pop);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={fade}>
      {double ? (
        <>
          <path d="M-14,20 L-14,-40 L30,-52 L30,8" fill="none" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-14,-40 L30,-52 L30,-36 L-14,-24 Z" fill={LINE} />
          <ellipse cx={-26} cy={22} rx={17} ry={13} transform="rotate(-20 -26 22)" fill={color} stroke={LINE} strokeWidth={6} />
          <ellipse cx={18} cy={10} rx={17} ry={13} transform="rotate(-20 18 10)" fill={color} stroke={LINE} strokeWidth={6} />
        </>
      ) : (
        <>
          <path d="M8,18 L8,-46 Q30,-36 32,-14" fill="none" stroke={LINE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx={-6} cy={20} rx={19} ry={14} transform="rotate(-20 -6 20)" fill={color} stroke={LINE} strokeWidth={6} />
        </>
      )}
      {/* tiny highlight */}
      <circle cx={double ? -30 : -10} cy={16} r={4} fill="#FFFFFF" opacity={0.8} />
      {pop > 0 &&
        [0, 60, 120, 180, 240, 300].map((a) => {
          const r = 30 + pop * 50;
          const rad = (a * Math.PI) / 180;
          return (
            <line
              key={a}
              x1={Math.cos(rad) * r * 0.6}
              y1={Math.sin(rad) * r * 0.6}
              x2={Math.cos(rad) * r}
              y2={Math.sin(rad) * r}
              stroke={color}
              strokeWidth={7}
              strokeLinecap="round"
            />
          );
        })}
    </g>
  );
};
