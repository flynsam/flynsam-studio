import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";

/** Reusable 2D cartoon effects. All take the local frame `f` of their Sequence. */

const LINE = "#3A221C";

export const Star4: React.FC<{ x: number; y: number; r: number; color?: string; rot?: number }> = ({
  x,
  y,
  r,
  color = "#FFE58A",
  rot = 0,
}) => (
  <path
    transform={`translate(${x},${y}) rotate(${rot}) scale(${r / 10})`}
    d="M0,-10 Q1.5,-1.5 10,0 Q1.5,1.5 0,10 Q-1.5,1.5 -10,0 Q-1.5,-1.5 0,-10 Z"
    fill={color}
    stroke={LINE}
    strokeWidth={0.8}
  />
);

export const Sparkles: React.FC<{ f: number; points: [number, number][]; size?: number }> = ({
  f,
  points,
  size = 34,
}) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {points.map(([x, y], i) => {
      const s = Math.max(0, Math.sin(f / 7 + i * 1.9));
      return <Star4 key={i} x={x} y={y} r={size * (0.3 + 0.7 * s)} rot={f * 2 + i * 30} />;
    })}
  </svg>
);

export const Heart: React.FC<{ f: number; x: number; y: number }> = ({ f, x, y }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 7 } });
  const rise = interpolate(f, [0, 40], [0, -60], { extrapolateRight: "clamp" });
  const op = interpolate(f, [30, 50], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: op }}>
      <path
        transform={`translate(${x},${y + rise}) scale(${s * 3.2})`}
        d="M0,6 C-12,-4 -10,-16 0,-10 C10,-16 12,-4 0,6 Z"
        fill="#FF6F8E"
        stroke={LINE}
        strokeWidth={1.2}
      />
    </svg>
  );
};

/** Anime cross-shaped anger vein. */
export const AngerMark: React.FC<{ f: number; x: number; y: number; size?: number }> = ({
  f,
  x,
  y,
  size = 90,
}) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 6, stiffness: 200 } });
  const pulse = 1 + 0.08 * Math.sin(f / 2.5);
  const arc = "M-14,-4 Q-6,-6 -4,-14";
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${x},${y}) scale(${(size / 34) * s * pulse})`} fill="none" stroke="#E0353B" strokeWidth={4.5} strokeLinecap="round">
        {[0, 90, 180, 270].map((r) => (
          <path key={r} d={arc} transform={`rotate(${r})`} />
        ))}
      </g>
    </svg>
  );
};

/** Radial speed lines around the frame edge. */
export const SpeedLines: React.FC<{ f: number; cx?: number; cy?: number; opacity?: number }> = ({
  f,
  cx = 540,
  cy = 1000,
  opacity = 1,
}) => {
  const lines = Array.from({ length: 48 }, (_, i) => {
    const seed = Math.sin(i * 91.7 + Math.floor(f / 2) * 13.3) * 43758.5;
    const r = seed - Math.floor(seed);
    const a = (i / 48) * Math.PI * 2 + r * 0.1;
    const inner = 560 + r * 220;
    return { a, inner, w: 4 + r * 10 };
  });
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity }}>
      {lines.map((l, i) => (
        <line
          key={i}
          x1={cx + Math.cos(l.a) * l.inner}
          y1={cy + Math.sin(l.a) * l.inner}
          x2={cx + Math.cos(l.a) * 1600}
          y2={cy + Math.sin(l.a) * 1600}
          stroke="#FFFFFF"
          strokeWidth={l.w}
          opacity={0.85}
        />
      ))}
    </svg>
  );
};

/** Comic impact burst with optional word. */
export const Impact: React.FC<{ f: number; x: number; y: number; word?: string; color?: string; rot?: number }> = ({
  f,
  x,
  y,
  word,
  color = "#FFD84D",
  rot = 0,
}) => {
  const s = interpolate(f, [0, 3, 10], [0.2, 1.15, 1], { extrapolateRight: "clamp" });
  const op = interpolate(f, [10, 16], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r = i % 2 ? 60 : 120;
    return `${Math.cos(a) * r},${Math.sin(a) * r}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: op }}>
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
        <polygon points={pts} fill={color} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
        {word && (
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="'Arial Black', Impact, sans-serif"
            fontWeight={900}
            fontSize={58}
            fill="#E0353B"
            stroke={LINE}
            strokeWidth={3}
          >
            {word}
          </text>
        )}
      </g>
    </svg>
  );
};

/** Cartoon fight cloud: churning puffs with stars and words popping out. */
export const DustCloud: React.FC<{ f: number; cx: number; cy: number; children?: React.ReactNode }> = ({
  f,
  cx,
  cy,
  children,
}) => {
  const grow = interpolate(f, [0, 8], [0.3, 1], { extrapolateRight: "clamp" });
  const puffs = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + f * 0.05;
    const wob = Math.sin(f / 2 + i * 2.1) * 18;
    return {
      x: cx + Math.cos(a) * (230 + wob),
      y: cy + Math.sin(a) * (170 + wob),
      r: 110 + Math.sin(f / 3 + i) * 20,
    };
  });
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${cx},${cy}) scale(${grow}) translate(${-cx},${-cy})`}>
        {puffs.map((p, i) => (
          <circle key={`o${i}`} cx={p.x} cy={p.y} r={p.r + 6} fill={LINE} />
        ))}
        {puffs.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i % 3 ? "#EDE3DA" : "#F8F1EA"} />
        ))}
        <ellipse cx={cx} cy={cy} rx={300} ry={220} fill="#F3EAE1" />
        {children}
      </g>
    </svg>
  );
};

/** Cracked-lens overlay radiating from an impact point. */
export const LensCrack: React.FC<{ f: number; x: number; y: number }> = ({ f, x, y }) => {
  const grow = interpolate(f, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  const cracks = Array.from({ length: 11 }, (_, i) => {
    const base = (i / 11) * Math.PI * 2 + 0.3;
    let px = x;
    let py = y;
    const segs: string[] = [`M${px},${py}`];
    for (let k = 0; k < 5; k++) {
      const seed = Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453;
      const r = seed - Math.floor(seed);
      const a = base + (r - 0.5) * 0.6;
      const len = (90 + r * 160) * grow;
      px += Math.cos(a) * len;
      py += Math.sin(a) * len;
      segs.push(`L${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return segs.join(" ");
  });
  const rings = [70, 150, 260].map((r) => r * grow);
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      {cracks.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={7} opacity={0.9} />
          <path d={d} fill="none" stroke="#3A3A44" strokeWidth={2.5} />
        </g>
      ))}
      {rings.map((r, i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="none" stroke="#FFFFFF" strokeWidth={3} strokeDasharray="40 30" opacity={0.7} />
      ))}
    </svg>
  );
};

/** Flickering red flames behind an angry character. */
export const Flames: React.FC<{ f: number; opacity?: number }> = ({ f, opacity = 1 }) => {
  const tongues = Array.from({ length: 9 }, (_, i) => {
    const x = i * 135;
    const h = 700 + Math.sin(f / 2 + i * 1.7) * 120 + Math.sin(f / 3.3 + i) * 60;
    return `M${x - 120},1920 Q${x - 60},${1920 - h * 0.5} ${x},${1920 - h} Q${x + 60},${1920 - h * 0.5} ${x + 120},1920 Z`;
  });
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity }}>
      <defs>
        <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#E0353B" />
          <stop offset="0.6" stopColor="#FF7A3D" />
          <stop offset="1" stopColor="#FFC24D" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="#5A1416" opacity={0.55} />
      {tongues.map((d, i) => (
        <path key={i} d={d} fill="url(#flame)" opacity={0.85} />
      ))}
    </svg>
  );
};
