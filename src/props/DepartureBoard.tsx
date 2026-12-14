import React from "react";

/**
 * An airport split-flap departures board. Each character flips through random
 * letters before it settles, left to right, starting at `flipAt` (seconds).
 * Drawn in SVG user units with its top-left corner at (x, y). Put inside a
 * 1080x1920 <svg>. Rows are [destination, status, gate].
 */
const LINE = "#3A221C";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const flap = (target: string, t: number, settle: number, seed: number) => {
  if (target === " ") return " ";
  if (t >= settle) return target;
  const k = Math.floor((t * 24 + seed * 7.3) % GLYPHS.length);
  return GLYPHS[Math.abs(k)];
};

export const DepartureBoard: React.FC<{
  x: number;
  y: number;
  t: number;
  flipAt: number;
  rows: [string, string, string][];
  w?: number;
  /** 0..1: the status cell of the first row blinks (e.g. BOARDING) */
  blink?: number;
  title?: string;
}> = ({ x, y, t, flipAt, rows, w = 960, blink = 1, title = "DEPARTURES" }) => {
  const rowH = 92;
  const cell = 40;
  const head = 84;
  const h = head + rows.length * rowH + 30;
  const cols = [26, w * 0.37, w * 0.82];
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={10} y={14} width={w} height={h} rx={34} fill={LINE} opacity={0.25} />
      <rect width={w} height={h} rx={34} fill="#2E3550" stroke={LINE} strokeWidth={7} />
      <text x={34} y={56} fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={900} fontSize={42} letterSpacing={6} fill="#FFD27A">
        ✈ {title}
      </text>
      <circle cx={w - 46} cy={42} r={14} fill="#8FD694" opacity={0.6 + 0.4 * Math.sign(Math.sin(t * 5))} />
      {rows.map((row, r) =>
        row.map((txt, c) => {
          const base = flipAt + r * 0.25 + c * 0.18;
          const isStatus = r === 0 && c === 1;
          const on = isStatus && t > base + 1.2 && Math.sin(t * 7) < 0 ? 1 - 0.55 * blink : 1;
          return (
            <g key={`${r}-${c}`} transform={`translate(${cols[c]},${head + r * rowH})`} opacity={on}>
              {txt.split("").map((ch, i) => {
                const settle = base + i * 0.06 + 0.3;
                const shown = t < base ? " " : flap(ch, t, settle, r * 31 + c * 7 + i);
                return (
                  <g key={i} transform={`translate(${i * (cell + 4)},0)`}>
                    <rect width={cell} height={rowH - 16} rx={8} fill="#1C2135" />
                    <line x1={0} y1={(rowH - 16) / 2} x2={cell} y2={(rowH - 16) / 2} stroke="#0E1120" strokeWidth={3} />
                    <text
                      x={cell / 2}
                      y={(rowH - 16) / 2 + 2}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontFamily="'Arial Rounded MT Bold', 'Consolas', monospace"
                      fontWeight={900}
                      fontSize={42}
                      fill={isStatus ? "#FFD27A" : "#F4F1E8"}
                    >
                      {shown}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        }),
      )}
    </g>
  );
};
