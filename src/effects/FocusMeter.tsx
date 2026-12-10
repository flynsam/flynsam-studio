import React from "react";

/**
 * A cute battery-style meter with a label (default "FOCUS"), for screen-space HUD gags.
 * `level` 0..1 fills five rounded blocks; below 25% it blinks red. Drawn in SVG user
 * units with its top-left corner at (x, y). Put inside a 1080x1920 <svg>.
 */
const LINE = "#3A221C";

export const FocusMeter: React.FC<{
  x: number;
  y: number;
  level: number;
  t: number;
  label?: string;
  scale?: number;
  /** 0..1 extra flicker (e.g. when it dies) */
  flicker?: number;
}> = ({ x, y, level, t, label = "FOCUS", scale = 1, flicker = 0 }) => {
  const lv = Math.max(0, Math.min(1, level));
  const low = lv < 0.25;
  const blink = low ? 0.55 + 0.45 * Math.sign(Math.sin(t * 14)) : 1;
  const color = lv > 0.6 ? "#8FD694" : lv > 0.3 ? "#FFD27A" : "#FF7A7A";
  const flick = flicker > 0 ? 1 - flicker * (0.5 + 0.5 * Math.sign(Math.sin(t * 31))) : 1;
  const blocks = 5;
  const bw = 52;
  const gap = 10;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={flick}>
      <rect x={0} y={0} width={360} height={150} rx={34} fill="#FFF7F2" stroke={LINE} strokeWidth={6} opacity={0.95} />
      <text
        x={180}
        y={46}
        textAnchor="middle"
        fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
        fontWeight={800}
        fontSize={36}
        letterSpacing={4}
        fill={LINE}
      >
        {label}
      </text>
      {/* battery body and nub */}
      <rect x={22} y={64} width={300} height={66} rx={16} fill="#FFFFFF" stroke={LINE} strokeWidth={6} />
      <rect x={322} y={84} width={16} height={26} rx={5} fill={LINE} />
      {Array.from({ length: blocks }, (_, i) => {
        const fill = Math.max(0, Math.min(1, lv * blocks - i));
        if (fill <= 0) return null;
        return (
          <rect
            key={i}
            x={32 + i * (bw + gap)}
            y={73}
            width={bw * fill}
            height={48}
            rx={9}
            fill={color}
            opacity={blink}
          />
        );
      })}
      {lv <= 0.001 && (
        <text x={172} y={112} textAnchor="middle" fontSize={40} fontWeight={800} fill="#FF7A7A" opacity={blink} fontFamily="sans-serif">
          !
        </text>
      )}
    </g>
  );
};
