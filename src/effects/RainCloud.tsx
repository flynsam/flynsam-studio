import React from "react";

/**
 * A small dark worry cloud that rains on whoever stands under it, with an
 * optional lightning flicker inside the cloud. Soft, rounded, warm-brown outline.
 * Centred on (x, y); about 520 px wide at s = 1. Put inside a 1080x1920 <svg>.
 * `flash` 0..1 lights the cloud from inside (no bolt, keeps it calm).
 */
const LINE = "#3A221C";

export const RainCloud: React.FC<{
  x: number;
  y: number;
  t: number;
  s?: number;
  flash?: number;
  /** how far the rain falls below the cloud */
  rainLength?: number;
}> = ({ x, y, t, s = 1, flash = 0, rainLength = 700 }) => {
  const drift = Math.sin(t * 0.9) * 10;
  const drops = Array.from({ length: 22 }, (_, i) => {
    const dx = -200 + ((i * 83) % 400);
    const speed = 900 + ((i * 37) % 300);
    const phase = ((t * speed + i * 211) % rainLength) / rainLength;
    return { dx, y0: 70 + phase * rainLength, op: 1 - phase * 0.8 };
  });
  return (
    <g transform={`translate(${x + drift},${y}) scale(${s})`}>
      {drops.map((d, i) => (
        <line key={i} x1={d.dx} y1={d.y0} x2={d.dx - 8} y2={d.y0 + 46} stroke="#9FB8D8" strokeWidth={7} strokeLinecap="round" opacity={0.65 * d.op} />
      ))}
      <g>
        <path
          d="M-230,60 C-290,60 -290,-30 -220,-34 C-230,-110 -120,-140 -70,-90 C-50,-170 90,-170 110,-84 C170,-130 260,-80 230,-10 C300,0 290,70 220,70 Z"
          fill={flash > 0 ? `rgb(${92 + 120 * flash},${98 + 110 * flash},${128 + 90 * flash})` : "#5C6280"}
          stroke={LINE}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <path d="M-180,20 C-120,40 -40,40 20,24" stroke="#4A4F6A" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.6} />
      </g>
    </g>
  );
};
