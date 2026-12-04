import React, { useMemo } from "react";

/**
 * The Spider: a recurring pest. A gray fluff ball with big eyes, a mouth and 8 legs.
 * Drawn entirely in code so it stays identical in every reel.
 * Canvas is 400x400; scale it with `size`.
 */
export type SpiderExpression =
  | "neutral"
  | "smirk"
  | "mock"
  | "laugh"
  | "shocked"
  | "dizzy";

export const SPIDER_EXPRESSIONS: SpiderExpression[] = [
  "neutral",
  "smirk",
  "mock",
  "laugh",
  "shocked",
  "dizzy",
];

export const SPIDER_PALETTE = {
  fluff: "#9C9A9F",
  fluffLight: "#BDBBC0",
  fluffDark: "#77757B",
  leg: "#4A4550",
  line: "#3A221C",
  eyeWhite: "#FFFFFF",
  pupil: "#2A1B17",
  mouth: "#5A2A2E",
  tongue: "#E58A8F",
  blush: "#F2A3A0",
};

type Props = {
  expression?: SpiderExpression;
  /** Advances leg wiggle and fluff shimmer. Pass the current frame. */
  t?: number;
  size?: number;
  /** -1 to 1, shifts pupils left/right. */
  look?: number;
  /** 0 to 1, how closed the eyelids are (for blinks). */
  blink?: number;
  /** Mouth open amount 0 to 1 for talking. */
  talk?: number;
  style?: React.CSSProperties;
};

const C = 200; // centre
const R = 92; // body radius

// Deterministic pseudo-random so the fluff never changes between renders.
const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Scalloped outline: tufts of varying size bulging out of a circle. */
const fluffPath = (radius: number, tufts: number, depth: number, seed: number) => {
  const pts = Array.from({ length: tufts }, (_, i) => {
    const a = (i / tufts) * Math.PI * 2 + (rand(i + seed) - 0.5) * 0.12;
    const r = radius + (rand(i * 3 + seed) - 0.5) * depth * 0.6;
    return { a, r };
  });
  let d = "";
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % tufts];
    const x1 = C + Math.cos(p.a) * p.r;
    const y1 = C + 10 + Math.sin(p.a) * p.r;
    const x2 = C + Math.cos(q.a + (i === tufts - 1 ? Math.PI * 2 : 0)) * q.r;
    const y2 = C + 10 + Math.sin(q.a) * q.r;
    const mid = (p.a + q.a + (i === tufts - 1 ? Math.PI * 2 : 0)) / 2;
    const bulge = (p.r + q.r) / 2 + depth * (0.7 + rand(i * 7 + seed) * 0.8);
    const cx = C + Math.cos(mid) * bulge;
    const cy = C + 10 + Math.sin(mid) * bulge;
    d += i === 0 ? `M${x1.toFixed(1)},${y1.toFixed(1)} ` : "";
    d += `Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} `;
  });
  return d + "Z";
};

const Leg: React.FC<{ side: 1 | -1; i: number; t: number }> = ({ side, i, t }) => {
  const baseAngle = (-40 + i * 30) * (Math.PI / 180);
  const wiggle = Math.sin(t / 4 + i * 1.3 + (side > 0 ? 0 : 2)) * 6;
  const sx = C + side * (R - 12) * Math.cos(baseAngle);
  const sy = C + 10 + (R - 12) * Math.sin(baseAngle);
  const kx = sx + side * (50 + i * 6);
  const ky = sy - 45 + wiggle + i * 14;
  const fx = kx + side * (20 + i * 10);
  const fy = ky + 65 + wiggle * 0.5;
  return (
    <path
      d={`M${sx},${sy} Q${sx + side * 25},${ky - 10} ${kx},${ky} T${fx},${fy}`}
      fill="none"
      stroke={SPIDER_PALETTE.leg}
      strokeWidth={9}
      strokeLinecap="round"
    />
  );
};

const Eye: React.FC<{
  cx: number;
  expression: SpiderExpression;
  look: number;
  blink: number;
  side: 1 | -1;
}> = ({ cx, expression, look, blink, side }) => {
  const cy = 185;
  if (expression === "dizzy") {
    return (
      <g stroke={SPIDER_PALETTE.line} strokeWidth={6} strokeLinecap="round">
        <line x1={cx - 14} y1={cy - 14} x2={cx + 14} y2={cy + 14} />
        <line x1={cx + 14} y1={cy - 14} x2={cx - 14} y2={cy + 14} />
      </g>
    );
  }
  if (expression === "laugh") {
    return (
      <path
        d={`M${cx - 18},${cy + 6} Q${cx},${cy - 18} ${cx + 18},${cy + 6}`}
        fill="none"
        stroke={SPIDER_PALETTE.line}
        strokeWidth={6}
        strokeLinecap="round"
      />
    );
  }
  const rx = expression === "shocked" ? 27 : 24;
  const ry = expression === "shocked" ? 32 : 28;
  const pupilR = expression === "shocked" ? 8 : 12;
  const lidBase =
    expression === "smirk" ? 0.45 : expression === "mock" ? 0.15 : 0;
  const lid = Math.min(1, lidBase + blink * (1 - lidBase));
  const clipId = `eye-${side}-${Math.round(cx)}`;
  return (
    <g>
      <clipPath id={clipId}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
      </clipPath>
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill={SPIDER_PALETTE.eyeWhite}
        stroke={SPIDER_PALETTE.line}
        strokeWidth={5}
      />
      <g clipPath={`url(#${clipId})`}>
        <circle cx={cx + look * 9} cy={cy + 4} r={pupilR} fill={SPIDER_PALETTE.pupil} />
        <circle cx={cx + look * 9 - 4} cy={cy - 1} r={pupilR * 0.35} fill="#fff" />
        <rect
          x={cx - rx - 2}
          y={cy - ry - 2}
          width={rx * 2 + 4}
          height={(ry * 2 + 4) * lid}
          fill={SPIDER_PALETTE.fluffDark}
        />
      </g>
      {lid > 0.02 && (
        <line
          x1={cx - rx}
          y1={cy - ry + (ry * 2) * lid}
          x2={cx + rx}
          y2={cy - ry + (ry * 2) * lid}
          stroke={SPIDER_PALETTE.line}
          strokeWidth={5}
          strokeLinecap="round"
        />
      )}
      {expression === "mock" && (
        // fluttering lashes
        <g stroke={SPIDER_PALETTE.line} strokeWidth={4} strokeLinecap="round">
          <line x1={cx - 12 * side} y1={cy - ry} x2={cx - 18 * side} y2={cy - ry - 14} />
          <line x1={cx} y1={cy - ry - 2} x2={cx} y2={cy - ry - 16} />
          <line x1={cx + 12 * side} y1={cy - ry} x2={cx + 18 * side} y2={cy - ry - 14} />
        </g>
      )}
    </g>
  );
};

const Brows: React.FC<{ expression: SpiderExpression }> = ({ expression }) => {
  const s = { stroke: SPIDER_PALETTE.line, strokeWidth: 6, strokeLinecap: "round" as const, fill: "none" };
  switch (expression) {
    case "smirk":
      return (
        <g {...s}>
          <path d="M140,140 Q160,134 180,142" />
          <path d="M220,132 Q240,120 260,128" />
        </g>
      );
    case "shocked":
      return (
        <g {...s}>
          <path d="M138,134 Q158,118 178,130" />
          <path d="M222,130 Q242,118 262,134" />
        </g>
      );
    case "mock":
      return (
        <g {...s}>
          <path d="M140,138 Q158,128 178,136" />
          <path d="M222,136 Q242,128 260,138" />
        </g>
      );
    default:
      return null;
  }
};

const Mouth: React.FC<{ expression: SpiderExpression; talk: number }> = ({
  expression,
  talk,
}) => {
  const y = 232;
  const stroke = { stroke: SPIDER_PALETTE.line, strokeWidth: 5, strokeLinejoin: "round" as const };
  const open = Math.max(0, Math.min(1, talk));
  switch (expression) {
    case "smirk":
      return (
        <path
          d={`M172,${y} Q200,${y + 8 + open * 14} 232,${y - 10}`}
          fill={open > 0.1 ? SPIDER_PALETTE.mouth : "none"}
          {...stroke}
          strokeLinecap="round"
        />
      );
    case "mock":
      return (
        <g>
          <ellipse cx={200} cy={y + 2} rx={10 + open * 3} ry={7 + open * 6} fill={SPIDER_PALETTE.mouth} {...stroke} />
        </g>
      );
    case "laugh":
      return (
        <g>
          <path
            d={`M160,${y - 6} Q200,${y - 2} 240,${y - 6} Q236,${y + 40} 200,${y + 42} Q164,${y + 40} 160,${y - 6} Z`}
            fill={SPIDER_PALETTE.mouth}
            {...stroke}
          />
          <ellipse cx={200} cy={y + 28} rx={18} ry={9} fill={SPIDER_PALETTE.tongue} />
        </g>
      );
    case "shocked":
      return <ellipse cx={200} cy={y + 8} rx={16} ry={22} fill={SPIDER_PALETTE.mouth} {...stroke} />;
    case "dizzy":
      return (
        <path
          d={`M170,${y + 4} Q185,${y - 6} 200,${y + 4} T230,${y + 4}`}
          fill="none"
          {...stroke}
          strokeLinecap="round"
        />
      );
    default:
      return (
        <path
          d={`M176,${y} Q200,${y + 14 + open * 18} 224,${y}`}
          fill={open > 0.1 ? SPIDER_PALETTE.mouth : "none"}
          {...stroke}
          strokeLinecap="round"
        />
      );
  }
};

export const Spider: React.FC<Props> = ({
  expression = "neutral",
  t = 0,
  size = 400,
  look = 0,
  blink = 0,
  talk = 0,
  style,
}) => {
  const outer = useMemo(() => fluffPath(R, 26, 14, 0.4), []);
  const inner = useMemo(() => fluffPath(R - 26, 18, 10, 1.7), []);
  const shimmer = Math.sin(t / 10) * 1.5;
  return (
    <svg viewBox="0 0 400 400" width={size} height={size} style={{ overflow: "visible", ...style }}>
      {[0, 1, 2, 3].map((i) => (
        <Leg key={`l${i}`} side={-1} i={i} t={t} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Leg key={`r${i}`} side={1} i={i} t={t} />
      ))}
      <path d={outer} fill={SPIDER_PALETTE.fluff} stroke={SPIDER_PALETTE.line} strokeWidth={5} strokeLinejoin="round" />
      <path
        d={inner}
        fill={SPIDER_PALETTE.fluffLight}
        opacity={0.55}
        transform={`translate(${-8 + shimmer},${-12})`}
      />
      <ellipse cx={142} cy={222} rx={14} ry={8} fill={SPIDER_PALETTE.blush} opacity={0.6} />
      <ellipse cx={258} cy={222} rx={14} ry={8} fill={SPIDER_PALETTE.blush} opacity={0.6} />
      <Eye cx={160} expression={expression} look={look} blink={blink} side={-1} />
      <Eye cx={240} expression={expression} look={look} blink={blink} side={1} />
      <Brows expression={expression} />
      <Mouth expression={expression} talk={talk} />
    </svg>
  );
};
