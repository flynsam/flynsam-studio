import React from "react";

/**
 * A pastel meadow: soft sky, drifting clouds, rolling hills, a little barn far back,
 * a fence and flower dots. Flat 2D, warm-brown outlines like the pink room.
 * Fills a 1080x1920 frame. Ground level for characters is about y 1250 to 1650.
 */
const LINE = "#3A221C";

export const MEADOW_PALETTE = {
  skyTop: "#BFE4F5",
  skyLow: "#FCEFF3",
  hillFar: "#BFE3B0",
  hillMid: "#A9DB94",
  ground: "#9BD487",
  groundDark: "#86C474",
  barn: "#E89A9A",
  fence: "#F6E3CF",
};

const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path
      d="M-120,30 Q-130,-20 -70,-20 Q-60,-70 0,-60 Q50,-90 85,-40 Q140,-40 130,30 Z"
      fill="#FFFFFF"
      stroke={LINE}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  </g>
);

export const Meadow: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / 30;
  const P = MEADOW_PALETTE;
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="meadow-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.skyTop} />
          <stop offset="1" stopColor={P.skyLow} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#meadow-sky)" />
      {/* sun */}
      <circle cx={860} cy={560} r={90} fill="#FFE7A3" stroke={LINE} strokeWidth={5} />
      {/* drifting clouds */}
      <Cloud x={((180 + t * 14) % 1400) - 160} y={640} s={0.9} />
      <Cloud x={((760 + t * 9) % 1400) - 160} y={780} s={0.7} />
      <Cloud x={((480 + t * 11) % 1400) - 160} y={520} s={0.6} />
      {/* far hills and the little barn */}
      <path d="M-20,1060 Q200,900 430,1010 Q640,880 860,990 Q980,940 1100,980 L1100,1920 L-20,1920 Z" fill={P.hillFar} stroke={LINE} strokeWidth={5} />
      <g transform="translate(800,925)">
        <rect x={-60} y={-40} width={120} height={80} fill={P.barn} stroke={LINE} strokeWidth={5} />
        <path d="M-75,-38 L0,-95 L75,-38 Z" fill="#D07C7C" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-18} y={0} width={36} height={40} fill="#FFF4EC" stroke={LINE} strokeWidth={4} />
        <path d="M-18,0 L18,40 M18,0 L-18,40" stroke={LINE} strokeWidth={3} />
      </g>
      <path d="M-20,1150 Q300,1040 560,1110 Q820,1170 1100,1080 L1100,1920 L-20,1920 Z" fill={P.hillMid} stroke={LINE} strokeWidth={5} />
      {/* fence along the mid hill */}
      {Array.from({ length: 12 }, (_, i) => {
        const x = 20 + i * 95;
        const y = 1120 + Math.sin(i * 0.6) * 12;
        return (
          <g key={i}>
            <rect x={x - 9} y={y - 70} width={18} height={80} rx={6} fill={P.fence} stroke={LINE} strokeWidth={4} />
          </g>
        );
      })}
      <path d="M0,1080 Q540,1060 1080,1070" fill="none" stroke={LINE} strokeWidth={14} strokeLinecap="round" opacity={0.9} />
      <path d="M0,1080 Q540,1060 1080,1070" fill="none" stroke={P.fence} strokeWidth={8} strokeLinecap="round" />
      {/* the field */}
      <path d="M-20,1230 Q540,1170 1100,1230 L1100,1920 L-20,1920 Z" fill={P.ground} stroke={LINE} strokeWidth={5} />
      {/* grass tufts and flowers */}
      {Array.from({ length: 22 }, (_, i) => {
        const x = (i * 197 + 60) % 1080;
        const y = 1290 + ((i * 131) % 600);
        const sway = Math.sin(t * 2 + i) * 3;
        return (
          <g key={i} transform={`translate(${x},${y})`}>
            <path d={`M-10,0 Q${-8 + sway},-22 ${-2 + sway},-30 M0,0 Q${2 + sway},-26 ${8 + sway},-34 M10,0 Q${12 + sway},-18 ${18 + sway},-24`} fill="none" stroke={P.groundDark} strokeWidth={5} strokeLinecap="round" />
            {i % 3 === 0 && (
              <g transform="translate(22,-8)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 8} cy={Math.sin((a * Math.PI) / 180) * 8} r={6} fill={i % 2 ? "#FFFFFF" : "#FFB3C7"} />
                ))}
                <circle r={5} fill="#FFD27A" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};
