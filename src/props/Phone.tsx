import React from "react";

/**
 * Sam's smartphone: chibi, rounded, **burgundy case** (Sam, 2026-12-14). Matches the
 * phone baked into the `sneakAway` pose. Put inside a 1080x1920 <svg>.
 *
 * Centred on (x, y), 200 x 400 px at s = 1. `side` "back" shows the case and camera
 * bump; "front" shows the screen. `flip` (0..1) squashes it horizontally so the
 * caller can turn it round (show back until 0.5, then front). `wake` (0..1) lights
 * the lock screen up. `wallpaper` is an image URL drawn on the lock screen.
 */
const LINE = "#3A221C";
export const PHONE_CASE = "#7A1F2B";
const CASE_DARK = "#5A1520";
const CASE_LIGHT = "#9A3442";
const BEZEL = "#2A1B17";

const W = 200;
const H = 400;
const R = 38;

export const Phone: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  side?: "back" | "front";
  flip?: number;
  wake?: number;
  wallpaper?: string;
  time?: string;
  id?: string;
}> = ({ x, y, s = 1, rot = 0, side = "back", flip, wake = 0, wallpaper, time = "9:41", id = "phone" }) => {
  // flip 0 -> back, 0.5 -> edge-on, 1 -> front
  const showing = flip === undefined ? side : flip < 0.5 ? "back" : "front";
  const sx = flip === undefined ? 1 : Math.max(0.04, Math.abs(Math.cos(flip * Math.PI)));
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * sx},${s})`}>
      {/* case */}
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={R} fill={PHONE_CASE} stroke={LINE} strokeWidth={8} />
      {showing === "back" ? (
        <>
          <rect x={-W / 2 + 12} y={-H / 2 + 12} width={W - 24} height={H - 24} rx={R - 10} fill="none" stroke={CASE_LIGHT} strokeWidth={5} opacity={0.55} />
          {/* camera bump, top-left like the one in Sam's art */}
          <rect x={-W / 2 + 22} y={-H / 2 + 22} width={96} height={104} rx={26} fill={CASE_DARK} stroke={LINE} strokeWidth={6} />
          {[
            [-W / 2 + 48, -H / 2 + 50],
            [-W / 2 + 48, -H / 2 + 98],
            [-W / 2 + 92, -H / 2 + 74],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={17} fill={BEZEL} stroke={LINE} strokeWidth={4} />
              <circle cx={cx} cy={cy} r={8} fill="#4B4060" />
              <circle cx={cx - 4} cy={cy - 4} r={3} fill="#FFFFFF" opacity={0.8} />
            </g>
          ))}
          <circle cx={-W / 2 + 96} cy={-H / 2 + 42} r={6} fill="#F3E3C0" />
          {/* soft shine */}
          <path d={`M${W / 2 - 34},${-H / 2 + 40} L${W / 2 - 34},${H / 2 - 80}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.18} />
        </>
      ) : (
        <>
          <defs>
            <clipPath id={`${id}-screen`}>
              <rect x={-W / 2 + 12} y={-H / 2 + 12} width={W - 24} height={H - 24} rx={R - 12} />
            </clipPath>
          </defs>
          <rect x={-W / 2 + 10} y={-H / 2 + 10} width={W - 20} height={H - 20} rx={R - 10} fill={BEZEL} />
          <g clipPath={`url(#${id}-screen)`}>
            <g opacity={wake}>
              <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#F7C9CF" />
              <circle cx={0} cy={60} r={140} fill="#FBE0E3" />
              {wallpaper && <image href={wallpaper} x={-W / 2 - 22} y={-H / 2 + 120} width={W + 44} height={(W + 44) * 1.11} preserveAspectRatio="xMidYMin meet" />}
              <text x={0} y={-H / 2 + 92} textAnchor="middle" fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={800} fontSize={56} fill="#FFFFFF" stroke={LINE} strokeWidth={2} paintOrder="stroke">
                {time}
              </text>
              <text x={0} y={-H / 2 + 118} textAnchor="middle" fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={700} fontSize={17} fill="#FFFFFF" stroke={LINE} strokeWidth={1} paintOrder="stroke">
                Monday, 14 December
              </text>
            </g>
            {/* dynamic island */}
            <rect x={-30} y={-H / 2 + 22} width={60} height={16} rx={8} fill="#120C0A" />
            {/* glass shine */}
            <path d={`M${-W / 2},${-H / 2 + 120} L${W / 2},${-H / 2 + 20} L${W / 2},${-H / 2 + 70} L${-W / 2},${-H / 2 + 170} Z`} fill="#FFFFFF" opacity={0.08} />
          </g>
          {/* side button */}
          <rect x={W / 2 - 1} y={-H / 2 + 110} width={9} height={52} rx={4} fill={CASE_DARK} stroke={LINE} strokeWidth={4} />
        </>
      )}
    </g>
  );
};
