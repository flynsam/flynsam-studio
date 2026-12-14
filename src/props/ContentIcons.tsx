import React from "react";

/**
 * Chibi "content" icons for self-help binge gags: podcast `Headphones` (with a little
 * waveform), a `BookStack`, and a `PhoneReel` playing a reel. Put inside a 1080x1920
 * <svg>; (x, y) is the icon's centre. `pop` 0..1 runs an overshoot pop-in.
 */
const LINE = "#3A221C";

const back = (p: number) => {
  const c = 1.9;
  const q = Math.min(1, p) - 1;
  return 1 + (c + 1) * q * q * q + c * q * q;
};

type IconProps = { x: number; y: number; s?: number; pop?: number; rot?: number; t?: number };

const wrap = ({ x, y, s = 1, pop = 1, rot = 0 }: IconProps, child: React.ReactNode) =>
  pop <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * back(pop)})`}>{child}</g>;

export const Headphones: React.FC<IconProps> = (p) => {
  const t = p.t ?? 0;
  return wrap(
    p,
    <>
      <path d="M-70,10 Q-70,-80 0,-80 Q70,-80 70,10" fill="none" stroke={LINE} strokeWidth={26} strokeLinecap="round" />
      <path d="M-70,10 Q-70,-80 0,-80 Q70,-80 70,10" fill="none" stroke="#FFB3C7" strokeWidth={14} strokeLinecap="round" />
      <rect x={-96} y={-10} width={46} height={74} rx={20} fill="#FFB3C7" stroke={LINE} strokeWidth={6} />
      <rect x={50} y={-10} width={46} height={74} rx={20} fill="#FFB3C7" stroke={LINE} strokeWidth={6} />
      {/* waveform */}
      {[-30, -15, 0, 15, 30].map((wx, i) => {
        const h = 14 + Math.abs(Math.sin(t * 9 + i * 1.3)) * 30;
        return <rect key={i} x={wx - 4} y={26 - h / 2} width={8} height={h} rx={4} fill="#C0393B" />;
      })}
    </>,
  );
};

export const BookStack: React.FC<IconProps> = (p) =>
  wrap(
    p,
    <>
      {[
        [0, 40, "#A9D4F5", -2],
        [6, 0, "#FFD27A", 3],
        [-4, -40, "#A8E2A4", -4],
      ].map(([bx, by, c, r], i) => (
        <g key={i} transform={`translate(${bx},${by}) rotate(${r})`}>
          <rect x={-90} y={-20} width={180} height={40} rx={8} fill={c as string} stroke={LINE} strokeWidth={6} />
          <rect x={60} y={-14} width={22} height={28} rx={3} fill="#FFF7F2" stroke={LINE} strokeWidth={3} />
          <path d="M-70,-4 L20,-4 M-70,6 L0,6" stroke={LINE} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
        </g>
      ))}
    </>,
  );

export const PhoneReel: React.FC<IconProps> = (p) => {
  const t = p.t ?? 0;
  return wrap(
    p,
    <>
      <rect x={-58} y={-100} width={116} height={200} rx={24} fill="#3A221C" stroke={LINE} strokeWidth={6} />
      <rect x={-48} y={-86} width={96} height={170} rx={14} fill="#FCEFF3" />
      <circle cx={0} cy={-6} r={26} fill="#FFB3C7" stroke={LINE} strokeWidth={4} />
      <path d="M-8,-20 L14,-6 L-8,8 Z" fill="#FFF7F2" />
      {/* reel progress bar */}
      <rect x={-40} y={68} width={80} height={6} rx={3} fill="#E3B9AC" />
      <rect x={-40} y={68} width={80 * ((t * 0.6) % 1)} height={6} rx={3} fill="#C0393B" />
      {/* tiny heart */}
      <path d="M30,-60 c-6,-10 -20,-4 -14,6 l14,12 l14,-12 c6,-10 -8,-16 -14,-6 z" fill="#FF7A7A" stroke={LINE} strokeWidth={2} transform="translate(-6,4) scale(0.7)" />
    </>,
  );
};
