import React from "react";

/**
 * A generic short-video UI drawn over the picture, for "you're watching a reel right
 * now" gags: like, comment and share buttons down the right, a handle and caption at
 * the bottom, a progress bar, and hearts floating up. No real app's branding.
 * Full-frame 1080x1920 overlay. `on` 0..1 fades it in; `t` is seconds since it appeared.
 */
const LINE = "#3A221C";
const WHITE = "#FFFFFF";

const HeartPath: React.FC<{ x: number; y: number; s: number; fill: string; opacity?: number }> = ({ x, y, s, fill, opacity = 1 }) => (
  <path
    d="M0,12 C-26,-8 -18,-30 0,-18 C18,-30 26,-8 0,12 Z"
    transform={`translate(${x},${y}) scale(${s})`}
    fill={fill}
    stroke={LINE}
    strokeWidth={2.5 / s + 1}
    opacity={opacity}
  />
);

export const ReelFrame: React.FC<{ on: number; t: number; handle?: string; caption?: string }> = ({
  on,
  t,
  handle = "@you",
  caption = "motivation reel #1001 ✨",
}) => {
  if (on <= 0) return null;
  const liked = t > 0.5;
  const btn = (y: number, label: string, child: React.ReactNode) => (
    <g transform={`translate(985,${y})`}>
      {child}
      <text y={78} textAnchor="middle" fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={800} fontSize={30} fill={WHITE} stroke={LINE} strokeWidth={5} paintOrder="stroke">
        {label}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: on }}>
      <defs>
        <linearGradient id="reelframe-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.45} />
        </linearGradient>
      </defs>
      {/* phone bezel */}
      <rect x={10} y={10} width={1060} height={1900} rx={70} fill="none" stroke={LINE} strokeWidth={22} />
      <rect x={0} y={1500} width={1080} height={420} fill="url(#reelframe-shade)" />
      {/* right-hand buttons */}
      {btn(1150, "1.2M", <HeartPath x={0} y={10} s={liked ? 2.6 + Math.max(0, 0.4 - (t - 0.5)) * 1.5 : 2.6} fill={liked ? "#FF5A6E" : WHITE} />)}
      {btn(
        1320,
        "8.4K",
        <path d="M-38,-30 h76 a16,16 0 0 1 16,16 v40 a16,16 0 0 1 -16,16 h-40 l-24,22 v-22 h-12 a16,16 0 0 1 -16,-16 v-40 a16,16 0 0 1 16,-16 z" fill={WHITE} stroke={LINE} strokeWidth={5} />,
      )}
      {btn(1490, "Share", <path d="M-36,30 Q-30,-20 20,-20 L20,-44 L52,-4 L20,36 L20,12 Q-14,10 -36,30 Z" fill={WHITE} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />)}
      {/* handle and caption */}
      <circle cx={90} cy={1700} r={40} fill="#FFB3C7" stroke={WHITE} strokeWidth={6} />
      <text x={150} y={1714} fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={900} fontSize={42} fill={WHITE} stroke={LINE} strokeWidth={5} paintOrder="stroke">
        {handle}
      </text>
      <text x={60} y={1790} fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={700} fontSize={36} fill={WHITE} stroke={LINE} strokeWidth={4} paintOrder="stroke">
        {caption}
      </text>
      {/* progress bar */}
      <rect x={40} y={1850} width={1000} height={10} rx={5} fill={WHITE} opacity={0.5} />
      <rect x={40} y={1850} width={1000 * Math.min(1, 0.6 + t * 0.08)} height={10} rx={5} fill={WHITE} />
      {/* hearts floating up from the like button */}
      {liked &&
        [0, 0.25, 0.5, 0.75].map((d, i) => {
          const p = (t - 0.5 - d) / 1.2;
          if (p <= 0 || p >= 1) return null;
          return <HeartPath key={i} x={970 - p * 120 + Math.sin(p * 8 + i) * 30} y={1100 - p * 520} s={1.4 + i * 0.2} fill={i % 2 ? "#FFB3C7" : "#FF5A6E"} opacity={1 - p} />;
        })}
    </svg>
  );
};
