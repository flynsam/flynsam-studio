import React from "react";

/**
 * Sam's anxiety as a character: a small lilac scribble-cloud with big worried
 * eyes, tiny legs, a suitcase in one hand and a plane ticket in the other.
 * Cute and round, warm-brown outline, to sit next to Sam's art.
 *
 * Drawn in SVG user units with its feet at (x, y); about 300 px tall at s = 1.
 * `run` > 0 animates the legs and a bounce (cycles per second); `face` 1 = heading
 * right, -1 = heading left. Put inside a 1080x1920 <svg>.
 */
const LINE = "#3A221C";
const BODY = "#C9B3EC";
const BODY_DARK = "#A88DD8";

/** Bumpy cloud outline around (0, 0), radius r, with `n` bumps. */
const cloud = (r: number, n: number, wob: number) => {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const x0 = Math.cos(a0) * r;
    const y0 = Math.sin(a0) * r * 0.9;
    if (i === 0) {
      d += `M${x0},${y0}`;
      continue;
    }
    const a1 = ((i - 0.5) / n) * Math.PI * 2;
    const rr = r * (1.25 + 0.05 * Math.sin(wob + i * 1.7));
    d += ` Q${Math.cos(a1) * rr},${Math.sin(a1) * rr * 0.9} ${x0},${y0}`;
  }
  return d + " Z";
};

export const Suitcase: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-22,-86 v-22 a14,14 0 0 1 14,-14 h16 a14,14 0 0 1 14,14 v22" fill="none" stroke={LINE} strokeWidth={8} strokeLinecap="round" />
    <rect x={-62} y={-88} width={124} height={92} rx={20} fill="#FF9FB5" stroke={LINE} strokeWidth={6} />
    <rect x={-62} y={-52} width={124} height={14} fill="#F07C98" />
    <circle cx={-34} cy={10} r={9} fill="#FFF7F2" stroke={LINE} strokeWidth={4} />
    <circle cx={34} cy={10} r={9} fill="#FFF7F2" stroke={LINE} strokeWidth={4} />
    <rect x={14} y={-80} width={34} height={22} rx={6} fill="#FFE08A" stroke={LINE} strokeWidth={3} transform="rotate(8 31 -69)" />
  </g>
);

const Ticket: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-46} y={-26} width={92} height={52} rx={8} fill="#FFF7F2" stroke={LINE} strokeWidth={4} />
    <line x1={14} y1={-24} x2={14} y2={24} stroke={LINE} strokeWidth={3} strokeDasharray="5 5" />
    <text x={-16} y={8} textAnchor="middle" fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={900} fontSize={22} fill="#5A84C8">
      ✈
    </text>
    <rect x={22} y={-12} width={16} height={6} rx={3} fill="#A9D4F5" />
    <rect x={22} y={2} width={12} height={6} rx={3} fill="#A9D4F5" />
  </g>
);

export const WorryBlob: React.FC<{
  x: number;
  y: number;
  t: number;
  s?: number;
  run?: number;
  face?: 1 | -1;
  /** 0..1 how panicked the face is (bigger eyes, sweat) */
  panic?: number;
  luggage?: boolean;
}> = ({ x, y, t, s = 1, run = 0, face = 1, panic = 1, luggage = true }) => {
  const phase = t * run * Math.PI * 2;
  const hop = run > 0 ? Math.abs(Math.sin(phase)) * 22 : Math.sin(t * 5) * 3;
  const legA = run > 0 ? Math.sin(phase) * 26 : 0;
  const lean = run > 0 ? 8 : 0;
  const wob = t * 6;
  const shiver = Math.sin(t * 47) * 2.2 * panic;
  const body = cloud(108, 9, wob);
  return (
    <g transform={`translate(${x + shiver},${y - hop}) scale(${s * face},${s})`}>
      <g transform={`rotate(${lean})`}>
        {/* legs */}
        <path d={`M-34,-40 q${-legA * 0.3},28 ${-legA * 0.6},44`} stroke={LINE} strokeWidth={12} strokeLinecap="round" fill="none" />
        <path d={`M34,-40 q${legA * 0.3},28 ${legA * 0.6},44`} stroke={LINE} strokeWidth={12} strokeLinecap="round" fill="none" />
        <ellipse cx={-34 - legA * 0.6} cy={4} rx={18} ry={9} fill={LINE} />
        <ellipse cx={34 + legA * 0.6} cy={4} rx={18} ry={9} fill={LINE} />
        <g transform="translate(0,-160)">
          {/* back arm + ticket */}
          {luggage && (
            <>
              <path d="M-96,-6 q-40,-30 -54,-74" stroke={LINE} strokeWidth={11} strokeLinecap="round" fill="none" />
              <Ticket x={-152} y={-96} rot={-18 + Math.sin(t * 9) * 8} />
            </>
          )}
          <path d={body} fill={BODY} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-70,56 q70,34 140,0" stroke={BODY_DARK} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.7} />
          {/* scribble on the head */}
          <path d="M-30,-118 q12,-26 26,-4 q12,-26 26,0" stroke={LINE} strokeWidth={6} strokeLinecap="round" fill="none" />
          {/* worried brows */}
          <path d="M-62,-52 l38,14" stroke={LINE} strokeWidth={8} strokeLinecap="round" />
          <path d="M62,-52 l-38,14" stroke={LINE} strokeWidth={8} strokeLinecap="round" />
          {/* eyes */}
          {[-40, 40].map((ex) => (
            <g key={ex}>
              <ellipse cx={ex} cy={-6} rx={26 + 6 * panic} ry={32 + 6 * panic} fill="#FFFFFF" stroke={LINE} strokeWidth={6} />
              <circle cx={ex + 6} cy={-2} r={10} fill={LINE} />
              <circle cx={ex + 10} cy={-8} r={4} fill="#FFFFFF" />
            </g>
          ))}
          {/* wobbly mouth */}
          <path d="M-26,48 q9,-10 17,0 q9,10 17,0 q9,-10 17,0" stroke={LINE} strokeWidth={6} strokeLinecap="round" fill="none" />
          {/* sweat drop */}
          {panic > 0.3 && <path d="M98,-70 q14,22 0,32 q-14,-10 0,-32 z" fill="#9FD8FF" stroke={LINE} strokeWidth={4} />}
          {/* front arm + suitcase */}
          {luggage && (
            <>
              <path d="M90,30 q30,30 40,70" stroke={LINE} strokeWidth={11} strokeLinecap="round" fill="none" />
              <Suitcase x={140} y={200} s={0.95} rot={run > 0 ? Math.sin(phase) * 6 : 0} />
            </>
          )}
        </g>
      </g>
    </g>
  );
};
