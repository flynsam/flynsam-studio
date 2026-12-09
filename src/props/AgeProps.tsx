import React from "react";

/**
 * Overlays that "age" Sam for flashback photos without touching her face or hair art:
 * a baby bonnet, school-bag straps and a graduation cap. Drawn in the same 1080x1920
 * space as the half-body pose, placed from the headband anchor (`hx`, `hy` = headband
 * centre-top, `band` = headband width), so they fit any pose drawn with leadPoseBox.
 */

const LINE = "#3A221C";
const sw = { stroke: LINE, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

type Anchor = { hx: number; hy: number; band: number };

export const BabyBonnet: React.FC<Anchor> = ({ hx, hy, band }) => {
  const k = band / 520;
  return (
    <g transform={`translate(${hx},${hy}) scale(${k})`}>
      {/* hood: covers the top and sides of the hair, leaves the face open */}
      <path
        d="M-330,470 C-360,140 -200,-110 0,-110 C200,-110 360,140 330,470 L250,470 C270,200 150,60 0,60 C-150,60 -270,200 -250,470 Z"
        fill="#FFF3F7"
        {...sw}
      />
      {/* frilly brim */}
      {Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI * (0.08 + (i / 10) * 0.84);
        const x = -Math.cos(a) * 262;
        const y = 280 - Math.sin(a) * 240;
        return <circle key={i} cx={x} cy={y} r={30} fill="#FFD6E2" {...sw} strokeWidth={5} />;
      })}
      {/* ribbons to a bow under the chin */}
      <path d="M-290,460 Q-200,600 -20,640" fill="none" stroke="#F4A3B8" strokeWidth={22} strokeLinecap="round" />
      <path d="M290,460 Q200,600 20,640" fill="none" stroke="#F4A3B8" strokeWidth={22} strokeLinecap="round" />
      <path d="M0,640 L-70,600 Q-90,640 -70,680 Z" fill="#F4A3B8" {...sw} strokeWidth={5} />
      <path d="M0,640 L70,600 Q90,640 70,680 Z" fill="#F4A3B8" {...sw} strokeWidth={5} />
      <circle cx={0} cy={640} r={16} fill="#F4A3B8" {...sw} strokeWidth={5} />
    </g>
  );
};

export const GradCap: React.FC<Anchor & { swing?: number }> = ({ hx, hy, band, swing = 0 }) => {
  const k = band / 520;
  return (
    <g transform={`translate(${hx},${hy - 40 * k}) scale(${k}) rotate(-6)`}>
      {/* cap base */}
      <path d="M-170,10 L170,10 L160,110 Q0,140 -160,110 Z" fill="#2B2530" {...sw} />
      {/* board */}
      <path d="M-320,0 L0,-90 L320,0 L0,90 Z" fill="#3A3442" {...sw} />
      <circle cx={0} cy={0} r={14} fill="#F2C14E" {...sw} strokeWidth={4} />
      {/* tassel */}
      <g transform={`rotate(${swing} 0 0)`}>
        <path d="M0,0 Q160,10 240,30 L250,150" fill="none" stroke="#F2C14E" strokeWidth={10} strokeLinecap="round" />
        <path d="M230,150 L270,150 L262,220 L238,220 Z" fill="#F2C14E" {...sw} strokeWidth={4} />
      </g>
    </g>
  );
};

/** School-bag straps over the hoodie shoulders, with a little name tag. */
export const SchoolBagStraps: React.FC<Anchor> = ({ hx, hy, band }) => {
  const k = band / 520;
  return (
    <g transform={`translate(${hx},${hy}) scale(${k})`}>
      {[-1, 1].map((s) => (
        <g key={s}>
          <path
            d={`M${s * 250},640 Q${s * 300},700 ${s * 300},900 L${s * 320},1300 L${s * 250},1300 L${s * 232},900 Q${s * 232},740 ${s * 190},660 Z`}
            fill="#6E9BE0"
            {...sw}
          />
          <rect x={s * 276 - 32} y={940} width={64} height={46} rx={10} fill="#F2C14E" {...sw} strokeWidth={5} />
        </g>
      ))}
      <rect x={-330} y={1020} width={150} height={80} rx={14} fill="#FFFFFF" {...sw} strokeWidth={5} transform="rotate(-8 -255 1060)" />
      <text x={-255} y={1072} textAnchor="middle" fontFamily="'Comic Sans MS', 'Arial Rounded MT Bold', sans-serif" fontWeight={800} fontSize={40} fill={LINE} transform="rotate(-8 -255 1060)">
        SAM
      </text>
    </g>
  );
};
