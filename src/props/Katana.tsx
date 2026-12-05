import React from "react";

/**
 * Sam's black plastic katana (reference: public/assets/props/katana/reference.png).
 * One drawing used in every shot so the sword never changes shape or colour.
 * Proportions are fixed: blade length 1.32x Sam's head height, width 0.12x.
 */

export const KATANA = {
  bladeFill: ["#2E2E33", "#17171A", "#2A2A2F"],
  hamon: "#5C5C64",
  spineShine: "#7A7A84",
  outline: "#0D0D10",
  wrap: "#232327",
  wrapDiamond: "#3A3A40",
};

const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/**
 * Blade only, starting at the guard and running along +x for `length`.
 * The spine is on the -y side; the blade curves gently toward it.
 */
export const BladeShape: React.FC<{ length: number; width: number; id: string; sheen?: number }> = ({
  length: L,
  width: w,
  id,
  sheen = 0,
}) => {
  const curve = (x: number) => -0.02 * L * (x / L) ** 2;
  const n = 40;
  const spine: [number, number][] = [];
  const edge: [number, number][] = [];
  const tipStart = L - w * 1.4;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * L;
    spine.push([x, -w / 2 + curve(x)]);
  }
  for (let i = n; i >= 0; i--) {
    const x = (i / n) * tipStart;
    edge.push([x, w / 2 + curve(x)]);
  }
  // kissaki: the edge sweeps up to meet the spine at the tip
  const tip: [number, number][] = [];
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    const x = tipStart + Math.sin(a) * (L - tipStart);
    const y = w / 2 - (1 - Math.cos(a)) * w + curve(x);
    tip.push([x, y]);
  }
  const outline = [...spine, ...tip.reverse(), ...edge];
  const wave: [number, number][] = [];
  for (let x = 4; x <= tipStart; x += 3) {
    wave.push([x, w * 0.14 + Math.sin(x / (w * 0.32)) * w * 0.09 + curve(x)]);
  }
  const shine = sheen > 0 ? (
    <ellipse cx={sheen * L} cy={-w * 0.1} rx={w * 1.6} ry={w * 0.55} fill="white" opacity={0.55} />
  ) : null;
  return (
    <g>
      <defs>
        <linearGradient id={`blade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={KATANA.bladeFill[0]} />
          <stop offset="0.55" stopColor={KATANA.bladeFill[1]} />
          <stop offset="1" stopColor={KATANA.bladeFill[2]} />
        </linearGradient>
        <clipPath id={`bladeclip-${id}`}>
          <polygon points={pts(outline)} />
        </clipPath>
      </defs>
      <polygon points={pts(outline)} fill={`url(#blade-${id})`} stroke={KATANA.outline} strokeWidth={Math.max(2, w * 0.07)} strokeLinejoin="round" />
      <g clipPath={`url(#bladeclip-${id})`}>
        <polyline points={pts(wave)} fill="none" stroke={KATANA.hamon} strokeWidth={Math.max(1.5, w * 0.06)} />
        <polyline points={pts(spine.slice(0, -2).map(([x, y]) => [x, y + w * 0.12]))} fill="none" stroke={KATANA.spineShine} strokeWidth={Math.max(1, w * 0.04)} opacity={0.5} />
        {shine}
      </g>
    </g>
  );
};

/** Blade drawn at (x, y) pointing at `angle` degrees (0 = right, -90 = up), in the caller's units. */
export const Blade: React.FC<{
  x: number;
  y: number;
  angle: number;
  length: number;
  width: number;
  id: string;
  sheen?: number;
}> = ({ x, y, angle, length, width, id, sheen }) => (
  <g transform={`translate(${x},${y}) rotate(${angle})`}>
    <BladeShape length={length} width={width} id={id} sheen={sheen} />
  </g>
);

/** The whole katana (handle, guard, blade) for close-ups. Guard at (0,0), blade along +x. */
export const FullKatana: React.FC<{ length: number; id: string; sheen?: number }> = ({ length: L, id, sheen }) => {
  const w = L * 0.091; // same width-to-length ratio as in the poses
  const handle = L * 0.36;
  const diamonds = Array.from({ length: 7 }, (_, i) => -handle + w * 0.6 + (i + 0.5) * ((handle - w * 1.4) / 7));
  return (
    <g>
      {/* handle */}
      <rect x={-handle} y={-w * 0.62} width={handle} height={w * 1.24} rx={w * 0.25} fill={KATANA.wrap} stroke={KATANA.outline} strokeWidth={w * 0.08} />
      {diamonds.map((dx, i) => (
        <polygon
          key={i}
          points={pts([
            [dx - w * 0.38, 0],
            [dx, -w * 0.42],
            [dx + w * 0.38, 0],
            [dx, w * 0.42],
          ])}
          fill={KATANA.wrapDiamond}
          stroke={KATANA.outline}
          strokeWidth={w * 0.05}
        />
      ))}
      <rect x={-handle - w * 0.18} y={-w * 0.66} width={w * 0.4} height={w * 1.32} rx={w * 0.12} fill="#1B1B1F" stroke={KATANA.outline} strokeWidth={w * 0.07} />
      {/* guard (tsuba) */}
      <rect x={-w * 0.32} y={-w * 1.15} width={w * 0.32} height={w * 2.3} rx={w * 0.14} fill="#1F1F23" stroke={KATANA.outline} strokeWidth={w * 0.07} />
      <rect x={0} y={-w * 0.62} width={w * 0.35} height={w * 1.24} rx={w * 0.08} fill="#2B2B30" stroke={KATANA.outline} strokeWidth={w * 0.06} />
      <g transform={`translate(${w * 0.33},0)`}>
        <BladeShape length={L - w * 0.33} width={w} id={id} sheen={sheen} />
      </g>
    </g>
  );
};
