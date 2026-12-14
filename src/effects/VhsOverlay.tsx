import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Old-tape flashback look over a scene: scan lines, a rolling tracking band,
 * a "▶ REPLAY" label and a date stamp. Pair it with a sepia CSS filter on the
 * scene underneath. `glitch` 0..1 adds a rewind tear (use it on a stutter).
 * Full-frame, 1080x1920.
 */
const MONO = "'Courier New', 'Consolas', monospace";

export const VhsOverlay: React.FC<{
  t: number;
  label?: string;
  date?: string;
  glitch?: number;
  /** top of the REPLAY label (keep it under the subtitles) */
  labelY?: number;
}> = ({ t, label = "▶ REPLAY", date = "2015", glitch = 0, labelY = 730 }) => {
  const band = ((t * 0.35) % 1) * 2200 - 200;
  const blink = Math.sin(t * 6) > -0.3 ? 1 : 0.25;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="vhs-lines" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="3" fill="#2A1A10" opacity="0.16" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#vhs-lines)" />
        <rect y={band} width="1080" height="70" fill="#FFF3D6" opacity={0.12} />
        <rect y={band + 18} width="1080" height="6" fill="#FFFFFF" opacity={0.25} />
        {glitch > 0 && (
          <>
            <rect y={520 + glitch * 700} width="1080" height={40 + glitch * 50} fill="#FFFFFF" opacity={0.35 * glitch} />
            <rect y={1180 - glitch * 300} width="1080" height={18} fill="#000000" opacity={0.3 * glitch} />
          </>
        )}
        <text x={60} y={labelY} fontFamily={MONO} fontWeight={700} fontSize={58} fill="#FFFFFF" stroke="#2A1A10" strokeWidth={4} paintOrder="stroke" opacity={blink}>
          {label}
        </text>
        <text x={1020} y={1820} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={64} fill="#FFD27A" stroke="#2A1A10" strokeWidth={4} paintOrder="stroke">
          {date}
        </text>
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(60,30,10,0) 55%, rgba(60,30,10,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/** CSS filter for the sepia flashback (put it on the scene under the overlay). */
export const SEPIA = "sepia(0.85) saturate(0.9) contrast(0.95) brightness(1.02)";
