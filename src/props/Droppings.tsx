import React from "react";

/**
 * Animal droppings, kept small and cute (never gross): goat `Pellets`, cow `Patty`,
 * horse `Muffin`. Put inside a 1080x1920 <svg>; (x, y) is where it rests on the ground.
 * `drop` 0..1 runs the fall-and-squash landing (0 = not there yet, 1 = settled).
 */
const LINE = "#3A221C";
const BROWN = "#8A5A3C";
const DARK = "#6B4A3A";
const HI = "#B9805A";

/** Fall from above, squash on landing, settle. */
const landing = (drop: number) => {
  if (drop <= 0) return null;
  const fall = Math.min(1, drop / 0.45);
  const dy = -140 * (1 - fall * fall);
  const after = Math.max(0, (drop - 0.45) / 0.55);
  const squash = fall < 1 ? 1 : 1 + Math.sin(after * Math.PI) * 0.35 * (1 - after);
  return { dy, sx: squash, sy: 1 / squash };
};

export const Pellets: React.FC<{ x: number; y: number; drop: number; s?: number }> = ({ x, y, drop, s = 1 }) => {
  const l = landing(drop);
  if (!l) return null;
  const beads = [
    [-26, -12],
    [0, -14],
    [26, -12],
    [-13, -34],
    [13, -34],
  ];
  return (
    <g transform={`translate(${x},${y + l.dy}) scale(${s * l.sx}, ${s * l.sy})`}>
      <ellipse cx={0} cy={2} rx={46} ry={8} fill={LINE} opacity={0.15} />
      {beads.map(([bx, by], i) => (
        <g key={i}>
          <circle cx={bx} cy={by} r={13} fill={DARK} stroke={LINE} strokeWidth={4} />
          <circle cx={bx - 4} cy={by - 5} r={4} fill={HI} />
        </g>
      ))}
    </g>
  );
};

export const Patty: React.FC<{ x: number; y: number; drop: number; s?: number }> = ({ x, y, drop, s = 1 }) => {
  const l = landing(drop);
  if (!l) return null;
  return (
    <g transform={`translate(${x},${y + l.dy}) scale(${s * l.sx}, ${s * l.sy})`}>
      <ellipse cx={0} cy={2} rx={84} ry={12} fill={LINE} opacity={0.15} />
      <path d="M-78,-6 Q-80,-34 -40,-38 Q0,-50 40,-38 Q80,-34 78,-6 Q60,4 0,4 Q-60,4 -78,-6 Z" fill={BROWN} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-40,-18 Q-10,-34 20,-24 Q40,-16 18,-12 Q-6,-10 0,-20" fill="none" stroke={DARK} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={-34} cy={-30} rx={14} ry={5} fill={HI} />
    </g>
  );
};

export const Muffin: React.FC<{ x: number; y: number; drop: number; s?: number }> = ({ x, y, drop, s = 1 }) => {
  const l = landing(drop);
  if (!l) return null;
  const lumps = [
    [-30, -20, 28],
    [28, -20, 28],
    [0, -24, 30],
    [-14, -58, 24],
    [16, -58, 24],
    [0, -86, 20],
  ];
  return (
    <g transform={`translate(${x},${y + l.dy}) scale(${s * l.sx}, ${s * l.sy})`}>
      <ellipse cx={0} cy={2} rx={66} ry={10} fill={LINE} opacity={0.15} />
      {lumps.map(([lx, ly, r], i) => (
        <g key={i}>
          <circle cx={lx} cy={ly} r={r} fill={i % 2 ? BROWN : "#9A6644"} stroke={LINE} strokeWidth={5} />
          <circle cx={lx - r * 0.35} cy={ly - r * 0.35} r={r * 0.28} fill={HI} />
        </g>
      ))}
    </g>
  );
};
