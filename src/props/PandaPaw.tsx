import React from "react";

/**
 * The red panda's paw, big, for slaps, pokes and waves. A chubby dark-brown
 * arm (red pandas have dark legs) ending in a round paw with pink pads.
 * The arm grows out of (x, y) and points up at rot = 0; rotate it to swing.
 * About 520 px long at s = 1. Put inside a 1080x1920 <svg>.
 */
const LINE = "#3A221C";
const FUR = "#4A2A22";
const FUR_LIGHT = "#6A3D30";
const PAD = "#F4A6A6";

export const PandaPaw: React.FC<{ x: number; y: number; rot?: number; s?: number; open?: number }> = ({
  x,
  y,
  rot = 0,
  s = 1,
  open = 1,
}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {/* arm */}
    <path d="M-70,0 C-80,-200 -70,-330 -60,-400 L60,-400 C70,-330 80,-200 70,0 Z" fill={FUR} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-30,-60 C-36,-180 -30,-290 -26,-360" stroke={FUR_LIGHT} strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} />
    {/* paw */}
    <g transform="translate(0,-440)">
      <ellipse cx={0} cy={0} rx={112} ry={98} fill={FUR} stroke={LINE} strokeWidth={8} />
      {/* toes */}
      {[-72, -26, 26, 72].map((tx, i) => (
        <ellipse key={i} cx={tx * (0.9 + 0.1 * open)} cy={-74 - (i === 1 || i === 2 ? 14 : 0)} rx={30} ry={34} fill={FUR} stroke={LINE} strokeWidth={7} />
      ))}
      {[-72, -26, 26, 72].map((tx, i) => (
        <ellipse key={`p${i}`} cx={tx * (0.9 + 0.1 * open)} cy={-74 - (i === 1 || i === 2 ? 14 : 0)} rx={16} ry={18} fill={PAD} />
      ))}
      {/* main pad */}
      <path d="M-50,10 C-56,-30 -20,-34 0,-22 C20,-34 56,-30 50,10 C46,46 -46,46 -50,10 Z" fill={PAD} stroke={LINE} strokeWidth={5} />
      <ellipse cx={-30} cy={-6} rx={10} ry={6} fill="#FFFFFF" opacity={0.6} />
    </g>
  </g>
);
