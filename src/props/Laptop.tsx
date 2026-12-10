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
 * To turn the laptop toward a character, wrap it in an HTML layer with a CSS
 * `perspective(...) rotateY(...)` about (x, y): see LaptopTurned in working/work-focus/Reel.tsx.
 */
export const Laptop: React.FC<{ x: number; y: number; w?: number; glow?: number; shine?: number }> = ({
  x,
  y,
  w = 560,
  glow = 0.6,
  shine = 0,
}) => {
  const h = w * 0.66;
  const r = w * 0.07;
  const l = x - w / 2;
  const top = y - h;
  return (
    <g>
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

/**
 * The same chibi laptop seen in three-quarter view from behind and to the left, so its
 * screen faces RIGHT (toward a character standing right of it). Lid back, lid edge and the
 * keyboard deck are all drawn, so it reads clearly as a laptop. (x, y) is the near bottom
 * corner of the lid, on the desk; `s` scales it. Put inside a 1080x1920 <svg>.
 */
export const LaptopSide: React.FC<{ x: number; y: number; s?: number; glow?: number; shine?: number }> = ({
  x,
  y,
  s = 1,
  glow = 0.6,
  shine = 0,
}) => {
  const P = (px: number, py: number) => `${x + px * s},${y + py * s}`;
  // lid back: near (left) edge taller than the far edge, leaning back a little
  const A = [0, 0];
  const B = [250, -34];
  const C = [222, -300];
  const D = [-44, -340];
  // keyboard deck lying on the desk, reaching right toward the character
  const v = [235, 30];
  const F = [A[0] + v[0], A[1] + v[1]];
  const E = [B[0] + v[0], B[1] + v[1]];
  const line = LAPTOP.line;
  const lid = `M${P(A[0], A[1])} L${P(B[0], B[1])} L${P(C[0], C[1])} L${P(D[0], D[1])} Z`;
  // local frame on the lid for stickers: u along the bottom edge, w up the near edge
  const ux = (B[0] - A[0]) / 250;
  const uy = (B[1] - A[1]) / 250;
  const wx = (D[0] - A[0]) / 340;
  const wy = (D[1] - A[1]) / 340;
  const onLid = (u: number, w: number) => [A[0] + ux * u + wx * w, A[1] + uy * u + wy * w];
  const m = `matrix(${ux * s},${uy * s},${wx * s},${wy * s},${x},${y})`;
  const keys = [0.2, 0.4, 0.6, 0.8];
  const deckIn = (a: number, b: number) => {
    // point on the deck: a along the hinge (0..1), b toward the front edge (0..1)
    const hx = A[0] + (B[0] - A[0]) * a;
    const hy = A[1] + (B[1] - A[1]) * a;
    return [hx + v[0] * b, hy + v[1] * b];
  };
  const kb = [deckIn(0.12, 0.12), deckIn(0.88, 0.12), deckIn(0.88, 0.58), deckIn(0.12, 0.58)];
  const pad = [deckIn(0.36, 0.7), deckIn(0.64, 0.7), deckIn(0.64, 0.9), deckIn(0.36, 0.9)];
  const poly = (pts: number[][]) => pts.map((p) => P(p[0], p[1])).join(" ");
  const sh = Math.min(1, Math.max(0, shine));
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* screen light falling on the deck and toward the character */}
      <ellipse cx={x + 330 * s} cy={y - 40 * s} rx={170 * s} ry={70 * s} fill={LAPTOP.glow} opacity={0.4 * glow} />
      {/* keyboard deck: thickness, then top */}
      <polygon points={poly([A, F, [F[0], F[1] + 14], [A[0], A[1] + 14]])} fill={LAPTOP.lidShade} stroke={line} strokeWidth={6} />
      <polygon points={poly([F, E, [E[0], E[1] + 14], [F[0], F[1] + 14]])} fill={LAPTOP.lidShade} stroke={line} strokeWidth={6} />
      <polygon points={poly([A, B, E, F])} fill={LAPTOP.base} stroke={line} strokeWidth={6} />
      <polygon points={poly(kb)} fill="#A991D6" stroke={line} strokeWidth={3} opacity={0.9} />
      {keys.map((k) => {
        const p1 = deckIn(0.12 + 0.76 * k, 0.12);
        const p2 = deckIn(0.12 + 0.76 * k, 0.58);
        return <line key={k} x1={x + p1[0] * s} y1={y + p1[1] * s} x2={x + p2[0] * s} y2={y + p2[1] * s} stroke={line} strokeWidth={2} opacity={0.5} />;
      })}
      {[0.35].map((k) => {
        const p1 = deckIn(0.12, 0.12 + 0.46 * k);
        const p2 = deckIn(0.88, 0.12 + 0.46 * k);
        return <line key={k} x1={x + p1[0] * s} y1={y + p1[1] * s} x2={x + p2[0] * s} y2={y + p2[1] * s} stroke={line} strokeWidth={2} opacity={0.5} />;
      })}
      <polygon points={poly(pad)} fill="#CDB8EE" stroke={line} strokeWidth={3} />
      {/* lid edge (thickness on the far side) with a sliver of glowing screen */}
      <polygon points={poly([B, [B[0] + 14, B[1] + 2], [C[0] + 14, C[1] + 2], C])} fill={LAPTOP.lidShade} stroke={line} strokeWidth={6} />
      <polygon points={poly([[B[0] + 14, B[1] + 2], [B[0] + 22, B[1] + 4], [C[0] + 22, C[1] + 4], [C[0] + 14, C[1] + 2]])} fill={LAPTOP.glow} opacity={0.5 + 0.5 * glow} />
      {/* lid back */}
      <path d={lid} fill={LAPTOP.lid} stroke={line} strokeWidth={7} />
      <polygon points={poly([onLid(10, 30), onLid(240, 30), onLid(240, 110), onLid(10, 110)])} fill={LAPTOP.lidShade} opacity={0.55} />
      {/* stickers, drawn in the lid's own frame */}
      <g transform={m}>
        <g transform="translate(70,190) rotate(-12) scale(0.9)">
          <path d="M0,18 C-30,-4 -22,-30 0,-16 C22,-30 30,-4 0,18 Z" fill="#FF9FB5" stroke={line} strokeWidth={5} transform="scale(1,-1)" />
        </g>
        <g transform="translate(170,200) scale(0.75,-0.75)">
          <circle r={44} fill="#FFF7EE" stroke={line} strokeWidth={5} />
          <path d="M-30,-20 L-36,-44 L-14,-32 Z" fill="#E07A4F" stroke={line} strokeWidth={4} />
          <path d="M30,-20 L36,-44 L14,-32 Z" fill="#E07A4F" stroke={line} strokeWidth={4} />
          <ellipse cx={0} cy={4} rx={30} ry={24} fill="#E07A4F" />
          <ellipse cx={0} cy={12} rx={16} ry={11} fill="#FFF7EE" />
          <circle cx={-12} cy={-2} r={4} fill={line} />
          <circle cx={12} cy={-2} r={4} fill={line} />
          <circle cx={0} cy={9} r={3.5} fill={line} />
        </g>
        {sh > 0 && (
          <polygon
            points={`${-60 + sh * 360},10 ${-20 + sh * 360},10 ${-80 + sh * 360},330 ${-120 + sh * 360},330`}
            fill="#FFFFFF"
            opacity={0.5 * Math.sin(sh * Math.PI)}
            transform="scale(1,-1) translate(0,-340)"
          />
        )}
      </g>
    </g>
  );
};
