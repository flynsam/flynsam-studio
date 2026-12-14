import React from "react";

/**
 * Chibi farm animals (goat, cow, horse), side-on, drawn in code in the studio's
 * flat style: big round heads, dot eyes, warm-brown outlines, pastel colours.
 * Put inside a 1080x1920 <svg>. (x, y) is the point on the ground between the feet.
 *
 * - face: 1 faces right, -1 faces left.
 * - eat: 0..1 lowers the head (grazing).
 * - chew: 0..1 jaw open (drive with `chewOpen(t)`).
 * - look: when > 0.5 the head turns to the camera (front face).
 * - dy, squash: for hops (squash > 1 is wider and shorter).
 */
const LINE = "#3A221C";
const SW = 6;

export type AnimalKind = "goat" | "cow" | "horse";

type Spec = {
  rx: number;
  ry: number;
  legH: number;
  headR: number;
  body: string;
  shade: string;
  muzzle: string;
  hoof: string;
};

const SPECS: Record<AnimalKind, Spec> = {
  goat: { rx: 100, ry: 68, legH: 52, headR: 64, body: "#F7F1E8", shade: "#E6DCCD", muzzle: "#F3D5CC", hoof: "#8A7B70" },
  cow: { rx: 138, ry: 88, legH: 56, headR: 74, body: "#FFFFFF", shade: "#E9E4E1", muzzle: "#F5B8B0", hoof: "#6B4A3A" },
  horse: { rx: 128, ry: 80, legH: 78, headR: 66, body: "#D99A64", shade: "#C3824F", muzzle: "#F0C49A", hoof: "#5A3624" },
};

/** Chewing rhythm: quick open-close, about 3 chews a second. */
export const chewOpen = (t: number) => Math.max(0, Math.sin(t * Math.PI * 2 * 3));

const Eye: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r * 0.8} ry={r} fill={LINE} />
    <circle cx={x + r * 0.25} cy={y - r * 0.35} r={r * 0.32} fill="#FFFFFF" />
  </g>
);

const Head: React.FC<{ kind: AnimalKind; s: Spec; chew: number; look: number }> = ({ kind, s, chew, look }) => {
  const r = s.headR;
  const front = look > 0.5;
  const jaw = chew * 8;
  // ears and horns sit behind the head
  const ears =
    kind === "goat" ? (
      <>
        <path d={`M${-r * 0.1},${-r * 0.75} Q${-r * 0.2},${-r * 1.5} ${-r * 0.7},${-r * 1.35}`} fill="none" stroke="#C9A27A" strokeWidth={16} strokeLinecap="round" />
        <ellipse cx={-r * 0.85} cy={-r * 0.15} rx={r * 0.5} ry={r * 0.2} fill={s.shade} stroke={LINE} strokeWidth={SW} transform={`rotate(25 ${-r * 0.85} ${-r * 0.15})`} />
      </>
    ) : kind === "cow" ? (
      <>
        <path d={`M${-r * 0.3},${-r * 0.85} Q${-r * 0.35},${-r * 1.25} ${-r * 0.05},${-r * 1.3}`} fill="none" stroke="#F6E3CF" strokeWidth={18} strokeLinecap="round" />
        <ellipse cx={-r * 0.95} cy={-r * 0.35} rx={r * 0.45} ry={r * 0.22} fill={s.shade} stroke={LINE} strokeWidth={SW} transform={`rotate(-15 ${-r * 0.95} ${-r * 0.35})`} />
      </>
    ) : (
      <>
        <path d={`M${-r * 0.35},${-r * 0.7} L${-r * 0.2},${-r * 1.35} L${r * 0.1},${-r * 0.8} Z`} fill={s.body} stroke={LINE} strokeWidth={SW} strokeLinejoin="round" />
      </>
    );
  if (front) {
    return (
      <g>
        {ears}
        <circle cx={0} cy={0} r={r} fill={s.body} stroke={LINE} strokeWidth={SW} />
        {kind === "cow" && <ellipse cx={-r * 0.45} cy={-r * 0.45} rx={r * 0.32} ry={r * 0.24} fill="#6B4A3A" opacity={0.85} />}
        {kind === "horse" && <path d={`M${-r * 0.5},${-r * 0.85} Q0,${-r * 1.25} ${r * 0.45},${-r * 0.85} Q${r * 0.1},${-r * 0.55} ${-r * 0.5},${-r * 0.85} Z`} fill="#6B3E26" stroke={LINE} strokeWidth={4} />}
        <Eye x={-r * 0.36} y={-r * 0.12} r={r * 0.13} />
        <Eye x={r * 0.36} y={-r * 0.12} r={r * 0.13} />
        <ellipse cx={0} cy={r * 0.45 + jaw * 0.3} rx={r * 0.55} ry={r * 0.36 + jaw * 0.3} fill={s.muzzle} stroke={LINE} strokeWidth={SW} />
        <circle cx={-r * 0.2} cy={r * 0.42} r={r * 0.06} fill={LINE} />
        <circle cx={r * 0.2} cy={r * 0.42} r={r * 0.06} fill={LINE} />
        <circle cx={-r * 0.68} cy={r * 0.18} r={r * 0.13} fill="#F2A3A0" opacity={0.7} />
        <circle cx={r * 0.68} cy={r * 0.18} r={r * 0.13} fill="#F2A3A0" opacity={0.7} />
        {kind === "goat" && <path d={`M${-r * 0.12},${r * 0.8} Q0,${r * 1.25} ${r * 0.12},${r * 0.8} Z`} fill={s.shade} stroke={LINE} strokeWidth={4} />}
      </g>
    );
  }
  return (
    <g>
      {ears}
      {kind === "horse" ? (
        <>
          {/* long face: head plus a muzzle box */}
          <ellipse cx={0} cy={0} rx={r} ry={r * 0.92} fill={s.body} stroke={LINE} strokeWidth={SW} />
          <ellipse cx={r * 0.85} cy={r * 0.35 + jaw * 0.4} rx={r * 0.6} ry={r * 0.48 + jaw * 0.3} fill={s.muzzle} stroke={LINE} strokeWidth={SW} />
          <circle cx={r * 1.2} cy={r * 0.2} r={r * 0.07} fill={LINE} />
        </>
      ) : (
        <>
          <circle cx={0} cy={0} r={r} fill={s.body} stroke={LINE} strokeWidth={SW} />
          {kind === "cow" && <ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.3} ry={r * 0.22} fill="#6B4A3A" opacity={0.85} />}
          <ellipse cx={r * 0.62} cy={r * 0.38 + jaw * 0.4} rx={r * (kind === "cow" ? 0.55 : 0.45)} ry={r * 0.36 + jaw * 0.3} fill={s.muzzle} stroke={LINE} strokeWidth={SW} />
          <circle cx={r * 0.92} cy={r * 0.28} r={r * 0.06} fill={LINE} />
        </>
      )}
      <Eye x={r * 0.28} y={-r * 0.18} r={r * 0.14} />
      <circle cx={r * 0.05} cy={r * 0.2} r={r * 0.13} fill="#F2A3A0" opacity={0.7} />
      {kind === "goat" && <path d={`M${r * 0.45},${r * 0.75} Q${r * 0.55},${r * 1.2} ${r * 0.7},${r * 0.72} Z`} fill={s.shade} stroke={LINE} strokeWidth={4} />}
    </g>
  );
};

export const FarmAnimal: React.FC<{
  kind: AnimalKind;
  x: number;
  y: number;
  s?: number;
  face?: 1 | -1;
  eat?: number;
  chew?: number;
  look?: number;
  dy?: number;
  squash?: number;
  t?: number;
}> = ({ kind, x, y, s = 1, face = 1, eat = 0, chew = 0, look = 0, dy = 0, squash = 1, t = 0 }) => {
  const sp = SPECS[kind];
  const { rx, ry, legH } = sp;
  const bodyY = -legH - ry * 0.75;
  // head: up and forward, or down at the grass when eating; front-facing sits upright
  const upX = rx * 0.95;
  const upY = bodyY - ry * 0.85;
  const downX = rx * 1.15;
  const downY = bodyY + ry * 0.45;
  const e = look > 0.5 ? 0 : eat;
  const hx = upX + (downX - upX) * e;
  const hy = upY + (downY - upY) * e + (e > 0 ? Math.sin(t * 6) * 3 : 0);
  const headRot = e * 28;
  const tailSwish = Math.sin(t * 3.2) * 10;
  const legXs = [-0.62, -0.28, 0.28, 0.62].map((k) => k * rx);
  const sx = squash;
  const sy = 1 / squash;
  return (
    <g transform={`translate(${x},${y + dy}) scale(${face * s * sx}, ${s * sy})`}>
      {/* ground shadow */}
      <ellipse cx={0} cy={4} rx={rx * 1.05} ry={16} fill={LINE} opacity={0.15} />
      {/* tail */}
      {kind === "goat" && (
        <path d={`M${-rx * 0.92},${bodyY - ry * 0.35} L${-rx * 1.2},${bodyY - ry * 0.95 + tailSwish * 0.4} L${-rx * 0.8},${bodyY - ry * 0.65} Z`} fill={sp.body} stroke={LINE} strokeWidth={SW} strokeLinejoin="round" />
      )}
      {kind === "cow" && (
        <g transform={`rotate(${tailSwish} ${-rx * 0.95} ${bodyY - ry * 0.3})`}>
          <path d={`M${-rx * 0.95},${bodyY - ry * 0.3} Q${-rx * 1.2},${bodyY + ry * 0.3} ${-rx * 1.12},${bodyY + ry * 0.75}`} fill="none" stroke={LINE} strokeWidth={8} strokeLinecap="round" />
          <ellipse cx={-rx * 1.12} cy={bodyY + ry * 0.85} rx={12} ry={18} fill="#6B4A3A" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {kind === "horse" && (
        <path
          transform={`rotate(${tailSwish} ${-rx * 0.95} ${bodyY - ry * 0.4})`}
          d={`M${-rx * 0.95},${bodyY - ry * 0.4} Q${-rx * 1.45},${bodyY - ry * 0.2} ${-rx * 1.3},${bodyY + ry * 1.0} Q${-rx * 1.1},${bodyY + ry * 0.4} ${-rx * 0.9},${bodyY}`}
          fill="#6B3E26"
          stroke={LINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}
      {/* legs: back pair darker */}
      {legXs.map((lx, i) => (
        <g key={i}>
          <rect x={lx - 17} y={bodyY + ry * 0.4} width={34} height={-bodyY - ry * 0.4} rx={14} fill={i === 1 || i === 3 ? sp.shade : sp.body} stroke={LINE} strokeWidth={SW} />
          <rect x={lx - 18} y={-20} width={36} height={22} rx={8} fill={sp.hoof} stroke={LINE} strokeWidth={5} />
        </g>
      ))}
      {/* body */}
      <ellipse cx={0} cy={bodyY} rx={rx} ry={ry} fill={sp.body} stroke={LINE} strokeWidth={SW} />
      {kind === "cow" && (
        <>
          <path d={`M${-rx * 0.5},${bodyY - ry * 0.7} q40,-20 70,10 q20,40 -20,55 q-50,5 -60,-25 z`} fill="#6B4A3A" opacity={0.85} />
          <path d={`M${rx * 0.25},${bodyY + ry * 0.05} q35,-15 55,10 q10,35 -25,40 q-40,0 -30,-50 z`} fill="#6B4A3A" opacity={0.85} />
          <ellipse cx={rx * 0.1} cy={bodyY + ry * 0.85} rx={26} ry={14} fill="#F5B8B0" stroke={LINE} strokeWidth={4} />
        </>
      )}
      {kind === "goat" && (
        <path d={`M${-rx * 0.6},${bodyY - ry * 0.75} q20,-14 40,0 q20,-14 40,0 q20,-14 40,0`} fill="none" stroke={sp.shade} strokeWidth={6} strokeLinecap="round" />
      )}
      {/* neck to the head */}
      <path
        d={`M${rx * 0.55},${bodyY - ry * 0.55} L${hx - sp.headR * 0.35},${hy} L${hx - sp.headR * 0.1},${hy + sp.headR * 0.6} L${rx * 0.8},${bodyY + ry * 0.2} Z`}
        fill={sp.body}
        stroke={LINE}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      {kind === "horse" && (
        <path
          d={`M${rx * 0.45},${bodyY - ry * 0.75} Q${(rx * 0.5 + hx) / 2},${Math.min(bodyY - ry, hy) - 40} ${hx - sp.headR * 0.4},${hy - sp.headR * 0.7} L${hx - sp.headR * 0.6},${hy - sp.headR * 0.2} Q${(rx * 0.6 + hx) / 2},${(bodyY + hy) / 2 - 10} ${rx * 0.6},${bodyY - ry * 0.4} Z`}
          fill="#6B3E26"
          stroke={LINE}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      )}
      {/* head; front face stays unflipped so it reads the same either way */}
      <g transform={`translate(${hx},${hy}) rotate(${headRot}) scale(${look > 0.5 ? face : 1}, 1)`}>
        <Head kind={kind} s={sp} chew={chew} look={look} />
      </g>
    </g>
  );
};
