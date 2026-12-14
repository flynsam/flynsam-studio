import React from "react";

/**
 * A pastel label sticker (NOW, PAST, FUTURE, ALL PRESENT...) that pops on.
 * Drawn in SVG user units, centred on (x, y). Put inside a 1080x1920 <svg>.
 * `pop` 0..1 drives the overshoot pop-in (0 = hidden).
 */
const LINE = "#3A221C";

export const TAG_COLORS = {
  now: "#FFB3C7",
  past: "#E6C79C",
  future: "#A9D4F5",
  done: "#A8E2A4",
} as const;

const back = (p: number) => {
  // ease-out-back: overshoots a little, then settles
  const c = 1.9;
  const q = p - 1;
  return 1 + (c + 1) * q * q * q + c * q * q;
};

export const TimeTag: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  pop?: number;
  rot?: number;
  size?: number;
  opacity?: number;
}> = ({ x, y, text, color = TAG_COLORS.now, pop = 1, rot = -4, size = 64, opacity = 1 }) => {
  if (pop <= 0) return null;
  const s = back(Math.min(1, pop));
  const w = text.length * size * 0.7 + size * 1.3;
  const h = size * 1.55;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={h / 2} fill={LINE} opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={color} stroke={LINE} strokeWidth={6} />
      <circle cx={-w / 2 + h * 0.42} cy={0} r={size * 0.14} fill="#FFF7F2" stroke={LINE} strokeWidth={4} />
      <text
        x={h * 0.18}
        y={size * 0.04}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
        fontWeight={900}
        fontSize={size}
        letterSpacing={size * 0.06}
        fill={LINE}
      >
        {text}
      </text>
    </g>
  );
};
