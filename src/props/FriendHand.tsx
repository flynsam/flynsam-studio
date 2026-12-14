import React from "react";

/**
 * The off-screen friend: a chibi hand in a mint sleeve reaching in from the left
 * edge. Round and soft, Sam's line colour. Put inside a 1080x1920 <svg>.
 *
 * (x, y) is the centre of whatever the hand holds (a 200 x 400 phone at s = 1).
 * Draw `part="back"` (sleeve and palm), then the held object, then `part="front"`
 * (thumb and finger tips) so the hand wraps round it. With nothing held, draw both
 * parts back to back; `curl` (0..1) closes the empty fingers a little.
 */
const LINE = "#3A221C";
const SKIN = "#F6D9C6";
const SKIN_SHADE = "#EBBFA8";
const SLEEVE = "#A8DCC8";
const SLEEVE_DARK = "#7FC1AA";

export const FriendHand: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  part: "back" | "front";
  curl?: number;
}> = ({ x, y, s = 1, rot = 0, part, curl = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {part === "back" ? (
      <>
        {/* sleeve from far off the left edge */}
        <path d="M-1200,40 L-190,10 C-170,40 -170,170 -190,200 L-1200,230 Z" fill={SLEEVE} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-205,6 C-178,40 -178,168 -205,204 L-150,204 C-128,168 -128,40 -150,6 Z" fill={SLEEVE_DARK} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-600,80 C-500,70 -400,66 -300,60" stroke={SLEEVE_DARK} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.7} />
        {/* palm behind the phone */}
        <ellipse cx={-92} cy={105} rx={88} ry={92} fill={SKIN} stroke={LINE} strokeWidth={8} />
        <ellipse cx={-110} cy={130} rx={40} ry={30} fill={SKIN_SHADE} opacity={0.5} />
      </>
    ) : (
      <>
        {/* thumb over the left edge */}
        <g transform={`rotate(${-18 + curl * 20}, -110, 60)`}>
          <ellipse cx={-88} cy={30} rx={34} ry={56} fill={SKIN} stroke={LINE} strokeWidth={8} />
          <path d="M-96,0 C-86,-10 -76,-6 -72,4" stroke={SKIN_SHADE} strokeWidth={6} strokeLinecap="round" fill="none" />
        </g>
        {/* finger tips peeking round the right edge */}
        {[60, 118, 172].map((fy, i) => (
          <ellipse key={i} cx={100 - curl * 70} cy={fy - 10} rx={30} ry={24} fill={SKIN} stroke={LINE} strokeWidth={7} />
        ))}
      </>
    )}
  </g>
);
