import React from "react";

/**
 * A cute chibi laptop seen from behind (lid facing the viewer), sitting on a desk.
 * Pastel lilac, soft rounded corners, warm-brown outline to match Sam's line art,
 * with a little heart sticker and a red-panda-face sticker. Drawn in SVG user units:
 * (x, y) is the bottom centre of the lid, `w` its width. Put it inside a 1080x1920 <svg>.
 */
export const LAPTOP = {
  lid: "#D9C6F2",
  lidShade: "#C4ADE6",
  base: "#BFA8E2",
  line: "#3A221C",
  glow: "#CFEFFF",
};

/**
 * `turn` (degrees) fakes the laptop being turned toward the character: the lid skews and
 * narrows a little, pivoting on its bottom centre. 0 = facing straight at the camera.
 */
export const Laptop: React.FC<{ x: number; y: number; w?: number; glow?: number; shine?: number; turn?: number }> = ({
  x,
  y,
  w = 560,
  glow = 0.6,
  shine = 0,
  turn = 0,
}) => {
  const h = w * 0.66;
  const r = w * 0.07;
  const l = x - w / 2;
  const top = y - h;
  const turnT =
    turn !== 0
      ? `translate(${x},${y}) skewY(${-turn * 0.8}) scale(${1 - Math.abs(turn) / 120},1) rotate(${-turn * 0.3}) translate(${-x},${-y})`
      : undefined;
  return (
    <g transform={turnT}>
      {/* screen light spilling over the top edge */}
      <ellipse cx={x} cy={top + 6} rx={w * 0.42} ry={26} fill={LAPTOP.glow} opacity={0.35 * glow} />
      {/* lid */}
      <rect x={l} y={top} width={w} height={h} rx={r} fill={LAPTOP.lid} stroke={LAPTOP.line} strokeWidth={7} />
      <rect x={l + 14} y={top + h * 0.62} width={w - 28} height={h * 0.3} rx={r * 0.7} fill={LAPTOP.lidShade} opacity={0.6} />
      {/* heart sticker */}
      <g transform={`translate(${l + w * 0.26},${top + h * 0.38}) rotate(-12)`}>
        <path
          d="M0,18 C-30,-4 -22,-30 0,-16 C22,-30 30,-4 0,18 Z"
          fill="#FF9FB5"
          stroke={LAPTOP.line}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      </g>
      {/* red panda sticker: round face, ears, mask */}
      <g transform={`translate(${l + w * 0.7},${top + h * 0.42}) rotate(8)`}>
        <circle r={44} fill="#FFF7EE" stroke={LAPTOP.line} strokeWidth={5} />
        <path d="M-30,-20 L-36,-44 L-14,-32 Z" fill="#E07A4F" stroke={LAPTOP.line} strokeWidth={4} strokeLinejoin="round" />
        <path d="M30,-20 L36,-44 L14,-32 Z" fill="#E07A4F" stroke={LAPTOP.line} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={0} cy={4} rx={30} ry={24} fill="#E07A4F" />
        <ellipse cx={0} cy={12} rx={16} ry={11} fill="#FFF7EE" />
        <circle cx={-12} cy={-2} r={4} fill={LAPTOP.line} />
        <circle cx={12} cy={-2} r={4} fill={LAPTOP.line} />
        <circle cx={0} cy={9} r={3.5} fill={LAPTOP.line} />
      </g>
      {/* soft shine sweep */}
      {shine > 0 && (
        <g opacity={Math.sin(Math.min(1, shine) * Math.PI)}>
          <path
            d={`M${l + w * (shine * 1.2 - 0.2)},${top + 10} l${w * 0.12},0 l${-w * 0.2},${h - 20} l${-w * 0.12},0 Z`}
            fill="#FFFFFF"
            opacity={0.55}
          />
        </g>
      )}
      {/* hinge and base lip */}
      <rect x={l - w * 0.04} y={y - 4} width={w * 1.08} height={26} rx={13} fill={LAPTOP.base} stroke={LAPTOP.line} strokeWidth={7} />
    </g>
  );
};

/** A simple light-wood desk top across the bottom of the frame. */
export const Desk: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-700} y={y} width={2500} height={600} fill="#E9C9A8" stroke={LAPTOP.line} strokeWidth={7} />
    <rect x={-700} y={y + 10} width={2500} height={14} fill="#F4DCC2" />
  </g>
);
