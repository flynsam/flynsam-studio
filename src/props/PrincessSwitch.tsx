import React from "react";

/**
 * A cute chibi toggle switch for "<something> mode: OFF" gags. Pastel, rounded, warm-brown
 * outline to match Sam's line art, a little crown on the knob. Drawn inside an <svg>.
 * Added for the intro remake (2026-12-10); reusable by any reel.
 *
 * - `on`: 1 = ON (knob up, pink, glowing), 0 = OFF (knob down, grey). In between animates the flip.
 * - `pop`: 0..1 scale-in when it appears.
 * - `smoke`: 0..1 progress of the puff of smoke after it flips off (0 = none).
 */
const LINE = "#3A221C";

export const PrincessSwitch: React.FC<{
  x: number;
  y: number;
  size?: number;
  on: number;
  pop?: number;
  smoke?: number;
  rot?: number;
}> = ({ x, y, size = 260, on, pop = 1, smoke = 0, rot = 0 }) => {
  const s = size / 260;
  const plate = mix("#BDB3B8", "#FFC9D6", on);
  const track = mix("#8E8489", "#F27C9B", on);
  const knobY = -62 + (1 - on) * 124; // up = ON, down = OFF
  const glow = on;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * pop})`}>
      {glow > 0.01 && <circle r={190} fill="#FFE3EC" opacity={0.55 * glow} />}
      {/* plate */}
      <rect x={-110} y={-160} width={220} height={320} rx={70} fill={plate} stroke={LINE} strokeWidth={9} />
      <rect x={-86} y={-138} width={70} height={36} rx={18} fill="#FFFFFF" opacity={0.45} />
      {/* screws */}
      <circle cy={-128} r={9} fill="#FFFFFF" stroke={LINE} strokeWidth={4} opacity={0.9} />
      <circle cy={128} r={9} fill="#FFFFFF" stroke={LINE} strokeWidth={4} opacity={0.9} />
      {/* track */}
      <rect x={-46} y={-100} width={92} height={200} rx={46} fill={track} stroke={LINE} strokeWidth={8} />
      {/* ON / OFF */}
      <text x={78} y={-52} fontSize={30} fontWeight={900} textAnchor="middle" fill={LINE} opacity={0.35 + 0.65 * on}
        fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" transform="rotate(90 78 -52)">ON</text>
      <text x={78} y={62} fontSize={30} fontWeight={900} textAnchor="middle" fill={LINE} opacity={1 - 0.65 * on}
        fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" transform="rotate(90 78 62)">OFF</text>
      {/* knob */}
      <g transform={`translate(0 ${knobY})`}>
        <circle r={44} fill="#FFF7F2" stroke={LINE} strokeWidth={8} />
        <circle cx={-12} cy={-14} r={11} fill="#FFFFFF" />
        {/* tiny crown */}
        <g transform={`translate(0 -8) scale(${0.55 + 0.45 * on}) rotate(${(1 - on) * -18})`} opacity={0.4 + 0.6 * on}>
          <path d="M-26,10 L-26,-12 L-13,0 L0,-18 L13,0 L26,-12 L26,10 Z" fill="#F4C542" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={0} cy={-2} r={5} fill="#F27C9B" />
        </g>
      </g>
      {smoke > 0 && smoke < 1 && <Smoke p={smoke} />}
    </g>
  );
};

const Smoke: React.FC<{ p: number }> = ({ p }) => {
  const puffs = [
    [-60, -40, 50],
    [10, -80, 62],
    [70, -30, 46],
    [-20, -140, 40],
    [50, -150, 34],
  ];
  return (
    <g opacity={1 - p}>
      {puffs.map(([px, py, r], i) => (
        <circle
          key={i}
          cx={px * (0.6 + p)}
          cy={py * (0.4 + p * 1.4) - 40}
          r={r * (0.5 + p)}
          fill="#E9E2E6"
          stroke={LINE}
          strokeWidth={6}
        />
      ))}
    </g>
  );
};

const mix = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.max(0, Math.min(1, k))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};
