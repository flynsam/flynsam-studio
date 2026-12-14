import React from "react";

/**
 * A round pile of fresh grass for animals to share. Blades sway; `amount` 0..1
 * shrinks it as it gets eaten. Put inside a 1080x1920 <svg>; (x, y) is its base centre.
 */
const LINE = "#3A221C";

export const GrassPile: React.FC<{ x: number; y: number; s?: number; t?: number; amount?: number }> = ({
  x,
  y,
  s = 1,
  t = 0,
  amount = 1,
}) => {
  const k = 0.75 + amount * 0.25;
  const blades = Array.from({ length: 15 }, (_, i) => {
    const bx = -130 + i * 18.5;
    const h = 70 + ((i * 37) % 5) * 14 - Math.abs(bx) * 0.3;
    const sway = Math.sin(t * 2.4 + i * 0.9) * 7;
    const color = ["#6FBF5A", "#86CC6B", "#5DAA4C"][i % 3];
    return (
      <path
        key={i}
        d={`M${bx - 11},-40 Q${bx + sway * 0.5},${-40 - h * 0.6} ${bx + sway},${-40 - h} Q${bx + 4 + sway * 0.5},${-40 - h * 0.55} ${bx + 11},-40 Z`}
        fill={color}
        stroke={LINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    );
  });
  return (
    <g transform={`translate(${x},${y}) scale(${s * k})`}>
      <ellipse cx={0} cy={4} rx={170} ry={20} fill={LINE} opacity={0.15} />
      {blades}
      <path d="M-160,0 Q-150,-75 -60,-80 Q0,-110 60,-80 Q150,-75 160,0 Z" fill="#7DC765" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-100,-30 q15,-25 30,0 M-20,-50 q15,-25 30,0 M60,-30 q15,-25 30,0" fill="none" stroke="#5DAA4C" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
