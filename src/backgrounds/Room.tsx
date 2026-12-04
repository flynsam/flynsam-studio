import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Sam's cosy room: deep teal wall, a window with daylight, fairy lights,
 * a shelf and a poster. Drawn for 1080x1920 (vertical).
 */
export const ROOM_PALETTE = {
  // deep teal so Sam's pinks and the red panda pop
  wall: "#1E5A57",
  wallStripe: "#1B5250",
  floorTrim: "#143F3D",
  sky: "#BFE3F2",
  skyLow: "#E4F4FA",
  cloud: "#FFFFFF",
  frame: "#F4E9D8",
  line: "#3A221C",
  curtain: "#E9C46A",
  shelf: "#B8875F",
  bulb: ["#FFE08A", "#FFB3C1", "#B9E4FF", "#C9F2C7"],
};

const Bulb: React.FC<{ x: number; y: number; color: string; glow: number }> = ({
  x,
  y,
  color,
  glow,
}) => (
  <g>
    <circle cx={x} cy={y + 18} r={26} fill={color} opacity={0.25 * glow} />
    <rect x={x - 6} y={y} width={12} height={10} rx={2} fill="#8D7A70" />
    <ellipse cx={x} cy={y + 20} rx={10} ry={14} fill={color} stroke={ROOM_PALETTE.line} strokeWidth={3} />
  </g>
);

export const Room: React.FC<{ frame: number }> = ({ frame }) => {
  const stripes = Array.from({ length: 12 }, (_, i) => i * 100);
  const bulbs = Array.from({ length: 11 }, (_, i) => {
    const x = 40 + i * 100;
    const y = 120 + Math.sin((i / 10) * Math.PI) * 50;
    return { x, y };
  });
  const cloudShift = (frame * 0.4) % 1400;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <rect width={1080} height={1920} fill={ROOM_PALETTE.wall} />
        {stripes.map((x) => (
          <rect key={x} x={x} y={0} width={44} height={1920} fill={ROOM_PALETTE.wallStripe} />
        ))}
        {/* window */}
        <g>
          <clipPath id="room-window">
            <rect x={110} y={330} width={420} height={520} rx={18} />
          </clipPath>
          <rect x={110} y={330} width={420} height={520} rx={18} fill={ROOM_PALETTE.sky} />
          <g clipPath="url(#room-window)">
            <rect x={110} y={650} width={420} height={200} fill={ROOM_PALETTE.skyLow} />
            {[0, 700].map((o) => (
              <g key={o} transform={`translate(${o - cloudShift},0)`}>
                <ellipse cx={260} cy={470} rx={80} ry={34} fill={ROOM_PALETTE.cloud} />
                <ellipse cx={310} cy={450} rx={60} ry={36} fill={ROOM_PALETTE.cloud} />
                <ellipse cx={560} cy={600} rx={70} ry={28} fill={ROOM_PALETTE.cloud} />
              </g>
            ))}
          </g>
          <rect x={110} y={330} width={420} height={520} rx={18} fill="none" stroke={ROOM_PALETTE.frame} strokeWidth={26} />
          <rect x={110} y={330} width={420} height={520} rx={18} fill="none" stroke={ROOM_PALETTE.line} strokeWidth={4} />
          <line x1={320} y1={330} x2={320} y2={850} stroke={ROOM_PALETTE.frame} strokeWidth={18} />
          <line x1={110} y1={590} x2={530} y2={590} stroke={ROOM_PALETTE.frame} strokeWidth={18} />
          {/* curtains */}
          <path d="M70,300 Q120,580 90,880 L170,880 Q150,580 190,300 Z" fill={ROOM_PALETTE.curtain} stroke={ROOM_PALETTE.line} strokeWidth={4} />
          <path d="M570,300 Q520,580 550,880 L470,880 Q490,580 450,300 Z" fill={ROOM_PALETTE.curtain} stroke={ROOM_PALETTE.line} strokeWidth={4} />
          <rect x={50} y={290} width={540} height={18} rx={9} fill={ROOM_PALETTE.shelf} stroke={ROOM_PALETTE.line} strokeWidth={4} />
        </g>
        {/* shelf with little things */}
        <g>
          <rect x={680} y={560} width={320} height={20} rx={6} fill={ROOM_PALETTE.shelf} stroke={ROOM_PALETTE.line} strokeWidth={4} />
          <rect x={710} y={470} width={36} height={90} rx={4} fill="#B7D7A8" stroke={ROOM_PALETTE.line} strokeWidth={3} />
          <rect x={750} y={490} width={30} height={70} rx={4} fill="#F5C98B" stroke={ROOM_PALETTE.line} strokeWidth={3} />
          <rect x={784} y={480} width={34} height={80} rx={4} fill="#A9C6EC" stroke={ROOM_PALETTE.line} strokeWidth={3} />
          <path d="M880,560 L870,510 L940,510 L930,560 Z" fill="#E9A27F" stroke={ROOM_PALETTE.line} strokeWidth={3} />
          <ellipse cx={905} cy={490} rx={40} ry={26} fill="#8CC08A" stroke={ROOM_PALETTE.line} strokeWidth={3} />
        </g>
        {/* poster */}
        <g transform="rotate(4 840 340)">
          <rect x={730} y={240} width={220} height={200} rx={10} fill="#FFF4EC" stroke={ROOM_PALETTE.line} strokeWidth={4} />
          <path d="M840,290 l14,30 32,4 -24,22 7,32 -29,-16 -29,16 7,-32 -24,-22 32,-4 z" fill="#FFD36E" stroke={ROOM_PALETTE.line} strokeWidth={3} />
        </g>
        {/* fairy lights */}
        <path
          d={`M0,110 ${bulbs.map((b) => `L${b.x},${b.y}`).join(" ")} L1080,110`}
          fill="none"
          stroke="#0F2E2C"
          strokeWidth={3}
        />
        {bulbs.map((b, i) => (
          <Bulb
            key={i}
            x={b.x}
            y={b.y}
            color={ROOM_PALETTE.bulb[i % 4]}
            glow={0.6 + 0.4 * Math.sin(frame / 8 + i * 1.7)}
          />
        ))}
        <rect x={0} y={1820} width={1080} height={100} fill={ROOM_PALETTE.floorTrim} />
      </svg>
    </AbsoluteFill>
  );
};
