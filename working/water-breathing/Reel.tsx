import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { talkOpen } from "../../src/characters/LeadRig";
import { Blade, FullKatana } from "../../src/props/Katana";
import { MOMENTS, SHOTS, lineAt, lines, music, sfx } from "./timeline";

/**
 * Water Breathing reel. Direction: scripts/water-breathing.md. Timings: ./timeline.ts.
 * Canvas 1080x1920. Shots that use Sam's poses are drawn in one "world" that the
 * camera moves over, so the room, the fan shadow and Sam never jump between shots.
 */

export type WaterProps = { showCaptions: boolean };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const LINE = "#3A221C";
const WATER = "#6EC9FF";
const DUST = "#9D978F";

const lerp = (t: number, a: number, b: number, from: number, to: number, e = easeInOut) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

// ---------------------------------------------------------------- poses

type PoseKey = "ready" | "sweep" | "raised" | "deadpan";
type PoseInfo = {
  file: string;
  w: number;
  h: number;
  bridge: [number, number]; // centre of the glasses, in cut-out pixels
  head: number; // headband top to chin, in cut-out pixels
  blade: { x: number; y: number; angle: number; width: number }; // code blade from the guard
};

// Blade length is always 1.32x the head height, so the sword is the same size in every pose.
const POSES: Record<PoseKey, PoseInfo> = {
  ready: {
    file: "half-katana-ready",
    w: 1170,
    h: 1296,
    bridge: [612, 480],
    head: 560,
    blade: { x: 354, y: 845, angle: -118.7, width: 50 },
  },
  sweep: {
    file: "half-katana-sweep",
    w: 1247,
    h: 1205,
    bridge: [900, 430],
    head: 500,
    blade: { x: 226, y: 735.5, angle: 180, width: 66 },
  },
  raised: {
    file: "half-katana-raised",
    w: 800,
    h: 1312,
    bridge: [400, 790],
    head: 400,
    blade: { x: 398, y: 199, angle: -90, width: 54 },
  },
  deadpan: {
    file: "half-katana-deadpan",
    w: 994,
    h: 1312,
    bridge: [505, 690],
    head: 485,
    blade: { x: 513.5, y: 46, angle: -90, width: 63 },
  },
};

/** Pixels on screen per cut-out pixel, for a pose drawn at size k (1 = standard). */
const poseScale = (p: PoseKey, k = 1) => (1.3 * k * 560) / POSES[p].head;

/** Convert a point in a pose's own pixels to world pixels. */
const poseToWorld = (p: PoseKey, bx: number, by: number, k: number, px: number, py: number) => {
  const s = poseScale(p, k);
  const info = POSES[p];
  return [bx + (px - info.bridge[0]) * s, by + (py - info.bridge[1]) * s] as const;
};

const Pose: React.FC<{
  pose: PoseKey;
  x: number; // where the glasses bridge goes, world px
  y: number;
  k?: number;
  opacity?: number;
  rotate?: number;
  squashX?: number;
  blur?: number;
  sheen?: number;
  children?: React.ReactNode; // extra drawing in the pose's own pixels
}> = ({ pose, x, y, k = 1, opacity = 1, rotate = 0, squashX = 1, blur = 0, sheen, children }) => {
  const info = POSES[pose];
  const s = poseScale(pose, k);
  const left = x - info.bridge[0] * s;
  const top = y - info.bridge[1] * s;
  const len = 1.32 * info.head;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: info.w * s,
        height: info.h * s,
        opacity,
        transform: `rotate(${rotate}deg) scaleX(${squashX})`,
        transformOrigin: `${info.bridge[0] * s}px ${info.bridge[1] * s + 400}px`,
        filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
      }}
    >
      <Img
        src={staticFile(`assets/characters/lead/reference/cutout/${info.file}.png`)}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
      <svg
        viewBox={`0 0 ${info.w} ${info.h}`}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}
      >
        <Blade {...info.blade} length={len - 10} id={`b-${pose}`} sheen={sheen} />
        {children}
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------- room

const Wall: React.FC<{ fanWobble: number; showFanShadow: boolean }> = ({ fanWobble, showFanShadow }) => {
  const stripes = Array.from({ length: 30 }, (_, i) => -900 + i * 110);
  return (
    <svg
      viewBox="-1200 -1600 3480 4000"
      style={{ position: "absolute", left: -1200, top: -1600, width: 3480, height: 4000 }}
    >
      <rect x={-1200} y={-1600} width={3480} height={4000} fill="#F7D9D6" />
      {stripes.map((x) => (
        <rect key={x} x={x} y={-1600} width={46} height={4000} fill="#F3CDCA" />
      ))}
      {/* soft light from a window off to the left */}
      <defs>
        <radialGradient id="wb-light" cx="0.25" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#FFF4EF" stopOpacity={0.7} />
          <stop offset="1" stopColor="#FFF4EF" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-1200} y={-1600} width={3480} height={4000} fill="url(#wb-light)" />
      {/* a shelf with a plant and books, left */}
      <g transform="translate(-140,520)">
        <rect x={0} y={0} width={320} height={22} rx={6} fill="#C99A7E" stroke={LINE} strokeWidth={5} />
        <rect x={30} y={-90} width={34} height={90} rx={4} fill="#F2A7A3" stroke={LINE} strokeWidth={4} />
        <rect x={68} y={-110} width={30} height={110} rx={4} fill="#B9E4FF" stroke={LINE} strokeWidth={4} />
        <rect x={102} y={-80} width={36} height={80} rx={4} fill="#FFE08A" stroke={LINE} strokeWidth={4} />
        <path d="M220,0 L210,-60 L290,-60 L280,0 Z" fill="#E8B9B4" stroke={LINE} strokeWidth={4} />
        <path d="M250,-60 C230,-120 200,-130 190,-150 M250,-60 C260,-130 290,-140 300,-160 M250,-60 C250,-120 250,-150 250,-175" stroke="#7BB57B" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
      {/* the fan's shadow on the wall (the fan itself is never shown) */}
      {showFanShadow && (
        <g transform={`translate(900,-520) rotate(${-12 + fanWobble}) scale(1,0.55)`} opacity={0.16}>
          {[0, 120, 240].map((a) => (
            <ellipse key={a} cx={0} cy={-230} rx={70} ry={230} fill="#5A2F3A" transform={`rotate(${a})`} />
          ))}
          <circle r={60} fill="#5A2F3A" />
        </g>
      )}
    </svg>
  );
};

// ---------------------------------------------------------------- water

/** A flowing water ribbon drawn along `d`, revealed between `tail` and `head` (0..1). */
const Ribbon: React.FC<{ d: string; head: number; tail: number; width: number; opacity?: number }> = ({
  d,
  head,
  tail,
  width,
  opacity = 1,
}) => {
  if (head <= tail) return null;
  const dash = `${head - tail} 2`;
  const common = { d, fill: "none", pathLength: 1, strokeDasharray: dash, strokeDashoffset: -tail, strokeLinecap: "round" as const };
  return (
    <g opacity={opacity}>
      <path {...common} stroke={WATER} strokeWidth={width * 1.6} opacity={0.25} />
      <path {...common} stroke={WATER} strokeWidth={width} opacity={0.75} />
      <path {...common} stroke="#E8F8FF" strokeWidth={width * 0.28} />
    </g>
  );
};

const arcPath = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, wave = 0) => {
  const n = 60;
  const p: string[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const wob = Math.sin(i * 0.6) * wave;
    p.push(`${i ? "L" : "M"}${(cx + Math.cos(a) * rx).toFixed(1)},${(cy + Math.sin(a) * ry + wob).toFixed(1)}`);
  }
  return p.join(" ");
};

const spiralPath = (cx: number, cy: number) => {
  const p: string[] = [];
  const n = 80;
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (i / n) * Math.PI * 3.2;
    const r = 560 - i * 4;
    const x = cx + Math.cos(a) * r;
    const y = cy - (i / n) * 1500 + Math.sin(a) * r * 0.25;
    p.push(`${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return p.join(" ");
};

/** Water droplets bursting outward and falling (the ribbons "pop" on the hit). */
const Droplets: React.FC<{ t: number; cx: number; cy: number; count?: number; spread?: number }> = ({
  t,
  cx,
  cy,
  count = 26,
  spread = 520,
}) => {
  if (t < 0 || t > 1.2) return null;
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + i;
        const v = spread * (0.5 + ((i * 37) % 10) / 20);
        const x = cx + Math.cos(a) * v * Math.min(1, t * 3);
        const y = cy + Math.sin(a) * v * 0.6 * Math.min(1, t * 3) + 900 * t * t;
        const r = 9 + (i % 4) * 4;
        return <ellipse key={i} cx={x} cy={y} rx={r * 0.8} ry={r} fill={WATER} opacity={Math.max(0, 1 - t)} />;
      })}
    </>
  );
};

/** Thin water streams drifting across the frame behind a close-up. */
const AmbientWater: React.FC<{ t: number; opacity: number }> = ({ t, opacity }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {[0, 1, 2].map((i) => {
      const y0 = 500 + i * 450;
      const shift = (t * 420 + i * 300) % 1600;
      let d = "";
      for (let x = -300; x <= 1400; x += 20) {
        const y = y0 + Math.sin((x + shift) / 140 + i) * 60;
        d += `${x === -300 ? "M" : "L"}${x - shift / 3},${y}`;
      }
      return <Ribbon key={i} d={d} head={1} tail={0} width={14 - i * 3} opacity={opacity * (0.6 - i * 0.12)} />;
    })}
  </svg>
);

// ---------------------------------------------------------------- dust

/** Grey dust settled on Sam in the deadpan pose (pose pixels). `a` = how much (0..1). */
const DustCoat: React.FC<{ a: number }> = ({ a }) => {
  if (a <= 0) return null;
  const blobs: [number, number, number, number][] = [
    [360, 395, 70, 30], [450, 360, 80, 34], [560, 355, 85, 34], [660, 385, 70, 30],
    [300, 470, 45, 30], [700, 470, 40, 28], [520, 420, 90, 26],
    [250, 330, 60, 24], [760, 330, 60, 24], [330, 280, 55, 20], [690, 270, 55, 20],
    [640, 780, 50, 18], [700, 768, 42, 16], [740, 790, 30, 14],
    [440, 860, 60, 16], [600, 880, 50, 14],
  ];
  return (
    <g opacity={a}>
      <defs>
        <filter id="dustsoft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g filter="url(#dustsoft)">
        {blobs.map(([x, y, rx, ry], i) => (
          <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={DUST} opacity={0.85} />
        ))}
      </g>
      {blobs.map(([x, y, rx], i) => (
        <g key={`s${i}`}>
          <circle cx={x - rx * 0.4} cy={y - 6} r={5} fill="#CFC9C0" />
          <circle cx={x + rx * 0.3} cy={y + 4} r={4} fill="#7E7870" />
        </g>
      ))}
      {/* dusty glasses */}
      <rect x={345} y={655} width={150} height={85} rx={16} fill={DUST} opacity={0.22} />
      <rect x={525} y={655} width={145} height={85} rx={16} fill={DUST} opacity={0.22} />
    </g>
  );
};

/** Dust sifting down from above (screen space). */
const FallingDust: React.FC<{ t: number; amount: number }> = ({ t, amount }) => {
  if (amount <= 0) return null;
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id="dustcloud">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <g filter="url(#dustcloud)" opacity={amount * 0.8}>
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse
            key={i}
            cx={120 + i * 110 + Math.sin(t * 2 + i) * 30}
            cy={-120 + Math.min(t, 2.0) * 420 + (i % 3) * 70}
            rx={170}
            ry={120}
            fill={DUST}
          />
        ))}
      </g>
      {Array.from({ length: 70 }, (_, i) => {
        const x = (i * 97) % 1080 + Math.sin(t * 3 + i) * 20;
        const speed = 300 + (i % 7) * 60;
        const y = (((t * speed + i * 131) % 2100) - 150);
        return <circle key={i} cx={x} cy={y} r={3 + (i % 4) * 2} fill={i % 3 ? DUST : "#C9C3BA"} opacity={amount} />;
      })}
    </svg>
  );
};

/** A fluffy dust bunny: grey fuzz ball. */
const DustBunny: React.FC<{ x: number; y: number; r: number; rot: number }> = ({ x, y, r, rot }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    {Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r * 1.3} y2={Math.sin(a) * r * 1.3} stroke="#8D877F" strokeWidth={r * 0.18} strokeLinecap="round" />;
    })}
    <circle r={r} fill="#A39D95" />
    <circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.35} fill="#C4BEB6" />
  </g>
);

// ---------------------------------------------------------------- faces

/** Shouting mouth over the ready pose (pose pixels), plain shape, opens with `open`. */
const ShoutMouth: React.FC<{ open: number }> = ({ open }) => {
  const x = 622;
  const y = 626;
  const half = 24;
  const depth = 8 + open * 34;
  const shape = `M${-half},0 Q0,2 ${half},0 Q${half * 0.75},${depth} 0,${depth} Q${-half * 0.75},${depth} ${-half},0 Z`;
  return (
    <g transform={`translate(${x},${y})`}>
      <defs>
        <radialGradient id="wb-cover">
          <stop offset="0.7" stopColor="#FDC9AC" stopOpacity={1} />
          <stop offset="1" stopColor="#FDC9AC" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={42} ry={22} fill="url(#wb-cover)" />
      <path d={shape} fill="#7A2E2E" />
      <ellipse cx={0} cy={depth * 0.85} rx={half * 0.55} ry={depth * 0.32} fill="#E58A8F" />
      <path d={shape} fill="none" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/** Flash sliding across Sam's glasses in the ready pose (pose pixels). */
const GlassesGlint: React.FC<{ p: number }> = ({ p }) => {
  if (p <= 0 || p >= 1) return null;
  const x = 380 + p * 520;
  return (
    <g>
      <defs>
        <clipPath id="wb-lens">
          <rect x={428} y={440} width={160} height={110} rx={14} />
          <rect x={612} y={428} width={222} height={112} rx={14} />
        </clipPath>
      </defs>
      <g clipPath="url(#wb-lens)">
        <polygon points={`${x},420 ${x + 60},420 ${x - 20},570 ${x - 80},570`} fill="white" opacity={0.85} />
        <polygon points={`${x + 85},420 ${x + 100},420 ${x + 20},570 ${x + 5},570`} fill="white" opacity={0.6} />
      </g>
    </g>
  );
};

/** The panda's slow, unimpressed side-eye (deadpan pose pixels). `look` 0..1 slides the pupils toward Sam. */
const PandaSideEye: React.FC<{ look: number; dust: number }> = ({ look, dust }) => {
  const eyes: [number, number, number][] = [
    [639, 836, 24],
    [711, 846, 26],
  ];
  return (
    <g>
      {eyes.map(([cx, cy, r], i) => {
        const px = cx + 6 - look * r * 0.75;
        const lid = cy - 2; // flat, heavy lid across the middle
        return (
          <g key={i}>
            <defs>
              <clipPath id={`pe-${i}`}>
                <ellipse cx={cx} cy={cy + 3} rx={r} ry={r * 0.62} />
              </clipPath>
            </defs>
            <ellipse cx={cx} cy={cy + 1} rx={r + 7} ry={r * 0.75 + 4} fill="#FEDFC7" />
            <ellipse cx={cx} cy={cy + 3} rx={r} ry={r * 0.62} fill="#FFFBF5" stroke={LINE} strokeWidth={3.5} />
            <g clipPath={`url(#pe-${i})`}>
              <circle cx={px} cy={cy + 6} r={r * 0.42} fill="#2A1712" />
              <circle cx={px - 3} cy={cy + 2} r={r * 0.12} fill="white" />
              <rect x={cx - r - 2} y={cy - r} width={2 * r + 4} height={lid - (cy - r)} fill="#FEDFC7" />
            </g>
            <line x1={cx - r - 3} y1={lid} x2={cx + r + 3} y2={lid} stroke={LINE} strokeWidth={5} strokeLinecap="round" />
            {dust > 0 && <ellipse cx={cx} cy={cy - r * 0.5} rx={r} ry={6} fill={DUST} opacity={0.5 * dust} />}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- camera

type Cam = { s: number; fx: number; fy: number };

const World: React.FC<{ cam: Cam; shake?: [number, number]; children: React.ReactNode }> = ({ cam, shake = [0, 0], children }) => (
  <AbsoluteFill
    style={{
      transformOrigin: "0 0",
      transform: `translate(${540 + shake[0]}px, ${960 + shake[1]}px) scale(${cam.s}) translate(${-cam.fx}px, ${-cam.fy}px)`,
    }}
  >
    {children}
  </AbsoluteFill>
);

// ---------------------------------------------------------------- shots

/** Shot 1: extreme close-up tracking along the blade, tip to guard. */
const BladeECU: React.FC<{ t: number }> = ({ t }) => {
  const track = lerp(t, 0, 2.5, 0, 1, Easing.bezier(0.4, 0, 0.6, 1));
  const L = 2600;
  // the katana lies across the frame; the camera slides from the tip toward the guard
  const gx = 1500 - track * 1250;
  const gy = 1080 - track * 120;
  const drop = interpolate(t, [0.2, 0.5, 1.4], [0, 0, 1], clamp);
  const dropFall = interpolate(t, [0.5, 1.0], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const fade = interpolate(t, [0, 0.4], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #B9637A 0%, #5E2A3A 70%, #2C1220 100%)" }}>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="bokeh">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <g filter="url(#bokeh)" opacity={0.5}>
          {[[180, 420, 70], [880, 360, 90], [760, 1500, 110], [220, 1600, 80], [520, 260, 50]].map(([x, y, r], i) => (
            <circle key={i} cx={x + track * 80} cy={y} r={r} fill={i % 2 ? "#FFC2D4" : "#9ADFFF"} />
          ))}
        </g>
        <g transform={`translate(${gx},${gy}) rotate(${172})`}>
          <FullKatana length={L} id="ecu" sheen={interpolate(t, [1.4, 2.4], [0.05, 0.95], clamp)} />
        </g>
        {/* a water drop rolls off the edge and falls */}
        {drop > 0 && t < 1.6 && (
          <ellipse
            cx={gx - 1650 + drop * 60}
            cy={gy + 200 + dropFall * 600}
            rx={16}
            ry={22 + dropFall * 8}
            fill={WATER}
            stroke="#E8F8FF"
            strokeWidth={4}
            opacity={1 - interpolate(t, [1.2, 1.6], [0, 1], clamp)}
          />
        )}
      </svg>
      <AbsoluteFill style={{ backgroundColor: "black", opacity: fade }} />
    </AbsoluteFill>
  );
};

/** Shot 9: chibi gag. Stand-in until Sam's chibi art arrives (drop it in and swap the Img). */
const ChibiGag: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const pop = interpolate(t, [0, 0.18], [0.6, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const fall = interpolate(t, [1.0, 1.9], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const landed = t >= 1.9;
  const bunnyY = landed ? 820 + Math.sin((t - 1.9) * 30) * Math.exp(-(t - 1.9) * 6) * 8 : -120 + fall * 940;
  const bunnyX = 470 + Math.sin(t * 5) * (landed ? 0 : 40);
  return (
    <AbsoluteFill style={{ background: "#F9E3E1", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* flat gag background: soft rays */}
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2 + frame * 0.002;
          return (
            <polygon
              key={i}
              points={`540,1000 ${540 + Math.cos(a) * 1800},${1000 + Math.sin(a) * 1800} ${540 + Math.cos(a + 0.2) * 1800},${1000 + Math.sin(a + 0.2) * 1800}`}
              fill="#F4D3D0"
            />
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          left: 540 - 300,
          top: 620,
          width: 600,
          height: 790,
          transform: `scale(${pop}) scaleY(${0.86})`,
          transformOrigin: "50% 100%",
        }}
      >
        <div style={{ position: "absolute", inset: 0 }}>
          <Img
            src={staticFile("assets/characters/lead/reference/cutout/half-katana-deadpan.png")}
            style={{ width: "100%", height: "100%" }}
          />
          <svg viewBox="0 0 994 1312" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
            <Blade {...POSES.deadpan.blade} length={1.32 * POSES.deadpan.head - 10} id="b-chibi" />
            <DustCoat a={1} />
          </svg>
        </div>
      </div>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <DustBunny x={bunnyX} y={bunnyY} r={26} rot={t * 120} />
        {landed && t < 2.3 && (
          <g opacity={interpolate(t, [1.9, 2.3], [1, 0], clamp)}>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={bunnyX + (i - 2) * 30 * (1 + (t - 1.9) * 4)} cy={bunnyY - 10 - (t - 1.9) * 80} r={14} fill={DUST} />
            ))}
          </g>
        )}
      </svg>
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 20,
          padding: "6px 14px",
          background: "rgba(0,0,0,0.55)",
          color: "white",
          fontFamily: "sans-serif",
          fontSize: 26,
          borderRadius: 10,
        }}
      >
        stand-in: chibi art coming
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- main

const ANCHOR = { x: 560, y: 900 }; // where Sam's glasses sit in the world in the ready pose

const camAt = (t: number): Cam => {
  // shots 2 to 4 on the ready pose
  if (t < SHOTS.faceCU) {
    const s = lerp(t, SHOTS.eyesECU, SHOTS.faceCU, 2.9, 3.25, Easing.linear);
    return { s, fx: ANCHOR.x + 10, fy: ANCHOR.y + 10 };
  }
  if (t < SHOTS.sweep) {
    // slow push on the close-up, then a smooth pull back to the stance
    const push = lerp(t, SHOTS.faceCU, MOMENTS.pullBack, 1.35, 1.45, Easing.linear);
    const back = lerp(t, MOMENTS.pullBack, MOMENTS.pullBack + 1.6, 0, 1);
    return {
      s: push + (0.75 - push) * back,
      fx: 420 + (420 - 420) * back,
      fy: 1000 + (660 - 1000) * back,
    };
  }
  if (t < SHOTS.flourish) {
    // track left with the blade
    const fx = lerp(t, MOMENTS.whip1, SHOTS.flourish, 720, 430, Easing.bezier(0.2, 0.6, 0.4, 1));
    return { s: 1, fx, fy: 960 };
  }
  if (t < SHOTS.dust) {
    // tilt up following the tip, stop before the ceiling
    const fy = lerp(t, MOMENTS.whip2 + 0.15, MOMENTS.tiltStop, 700, 120);
    return { s: 0.85, fx: 560, fy };
  }
  if (t < SHOTS.chibi) {
    const s = lerp(t, SHOTS.dust, SHOTS.chibi, 0.85, 0.9, Easing.linear);
    return { s, fx: 560, fy: 650 };
  }
  // panda close-up: slow creep in
  const s = lerp(t, SHOTS.panda, 24, 2.5, 2.75, Easing.linear);
  return { s, fx: 800, fy: 1130 };
};

const WorldShots: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const cam = camAt(t);
  const shake: [number, number] =
    t >= MOMENTS.hit && t < MOMENTS.hit + 0.12 ? [Math.sin(frame * 9) * 10, Math.cos(frame * 7) * 8] : [0, 0];
  const fanWobble = t >= MOMENTS.hit ? Math.sin((t - MOMENTS.hit) * 14) * 9 * Math.exp(-(t - MOMENTS.hit) * 1.6) : 0;
  const breathe = Math.sin(t * 2.2) * 0.004;

  // which pose, and the quick cross-dissolves on the whips
  const whip1 = interpolate(t, [MOMENTS.whip1, MOMENTS.whip1 + 0.13], [0, 1], clamp);
  const whip2 = interpolate(t, [MOMENTS.whip2, MOMENTS.whip2 + 0.13], [0, 1], clamp);
  const inWhip1 = t >= MOMENTS.whip1 - 0.05 && t < MOMENTS.whip1 + 0.2;
  const inWhip2 = t >= MOMENTS.whip2 - 0.05 && t < MOMENTS.whip2 + 0.2;

  const sink = lerp(t, MOMENTS.pullBack + 0.4, MOMENTS.pullBack + 1.6, 0, 18);
  const windUp = lerp(t, 8.8, MOMENTS.whip1, 0, -3, Easing.in(Easing.quad));
  const sweepSlide = lerp(t, MOMENTS.whip1, SHOTS.flourish, 0, -90, Easing.bezier(0.2, 0.6, 0.4, 1));
  const sweepTurn = lerp(t, MOMENTS.whip1, SHOTS.flourish, 1, 0.965);
  const rise = lerp(t, MOMENTS.whip2, MOMENTS.whip2 + 0.5, 30, 0, ease);

  const talking = lineAt(t);
  const mouthOpen = talking && t >= SHOTS.faceCU ? talkOpen(frame) : 0;

  // water ribbons in the world
  const sweepArc = arcPath(400, 1660, 900, 170, -0.15, Math.PI + 0.25, 10);
  const sweepHead = lerp(t, MOMENTS.whip1 - 0.05, MOMENTS.whip1 + 0.45, 0, 1, Easing.out(Easing.quad));
  const sweepTail = lerp(t, MOMENTS.whip1 + 0.6, SHOTS.flourish + 0.2, 0, 1, Easing.in(Easing.quad));
  const spiral = spiralPath(560, 1500);
  const spiralHead = lerp(t, MOMENTS.whip2 - 0.05, MOMENTS.whip2 + 0.7, 0, 1, Easing.out(Easing.quad));
  const spiralTail = lerp(t, MOMENTS.whip2 + 1.2, MOMENTS.hit, 0, 0.55, Easing.linear);
  const stanceRibbon = arcPath(560, 1250, 640, 520, Math.PI * 1.1, Math.PI * 1.1 + (t - 7) * 1.4, 14);

  // pose layers for the current shot
  let layers: React.ReactNode = null;
  if (t < SHOTS.sweep) {
    const readyOpacity = t < MOMENTS.whip1 ? 1 : 1 - whip1;
    layers = (
      <Pose pose="ready" x={ANCHOR.x} y={ANCHOR.y + sink} k={1 + breathe} rotate={windUp} opacity={readyOpacity}>
        <GlassesGlint p={interpolate(t, [3.2, 3.9], [0, 1], clamp)} />
        <GlassesGlint p={interpolate(t, [5.15, 5.6], [0, 1], clamp)} />
        {mouthOpen > 0.05 && <ShoutMouth open={mouthOpen} />}
      </Pose>
    );
  } else if (t < SHOTS.flourish) {
    layers = (
      <>
        {t < MOMENTS.whip1 + 0.13 && (
          <Pose pose="ready" x={ANCHOR.x} y={ANCHOR.y + sink} rotate={windUp - whip1 * 6} opacity={1 - whip1} blur={inWhip1 ? 6 : 0} />
        )}
        {t >= MOMENTS.whip1 && (
          <Pose
            pose="sweep"
            x={860 + sweepSlide}
            y={1045}
            k={0.8}
            squashX={sweepTurn}
            rotate={-1.5 * (1 - sweepTurn) / 0.035}
            opacity={whip1}
            blur={inWhip1 ? 6 : 0}
          />
        )}
      </>
    );
  } else if (t < SHOTS.dust) {
    layers = (
      <>
        {t < MOMENTS.whip2 + 0.13 && (
          <Pose pose="sweep" x={860 - 90} y={1045} k={0.8} squashX={0.965} opacity={1 - whip2} blur={inWhip2 ? 6 : 0} />
        )}
        <Pose pose="raised" x={ANCHOR.x} y={900 + rise} opacity={whip2} blur={inWhip2 ? 6 : 0} sheen={interpolate(t, [12.4, 13.2], [0.1, 0.95], clamp)} />
      </>
    );
  } else {
    const dust = lerp(t, SHOTS.dust + 0.2, SHOTS.dust + 1.8, 0, 1, Easing.out(Easing.quad));
    const look = lerp(t, MOMENTS.sideEye, MOMENTS.sideEye + 0.9, 0, 1, Easing.bezier(0.5, 0, 0.3, 1));
    layers = (
      <Pose pose="deadpan" x={ANCHOR.x} y={900}>
        <DustCoat a={t >= SHOTS.panda ? 1 : dust} />
        {t >= SHOTS.panda && <PandaSideEye look={look} dust={1} />}
        {t >= MOMENTS.pandaPuff && t < MOMENTS.pandaPuff + 0.5 && (
          <g opacity={interpolate(t, [MOMENTS.pandaPuff, MOMENTS.pandaPuff + 0.5], [1, 0], clamp)}>
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={790 + i * 14} cy={760 - (t - MOMENTS.pandaPuff) * 120 - i * 12} r={10 + i * 3} fill={DUST} />
            ))}
          </g>
        )}
      </Pose>
    );
  }

  const [hitX, hitY] = poseToWorld("raised", ANCHOR.x, 900, 1, 398, -320);
  return (
    <World cam={cam} shake={shake}>
      <Wall fanWobble={fanWobble} showFanShadow={t >= SHOTS.flourish && t < SHOTS.chibi} />
      {/* stance: water starts coiling behind her */}
      {t >= MOMENTS.pullBack && t < MOMENTS.whip1 + 0.3 && (
        <svg viewBox="-1200 -1600 3480 4000" style={{ position: "absolute", left: -1200, top: -1600, width: 3480, height: 4000 }}>
          <Ribbon d={stanceRibbon} head={1} tail={Math.max(0, 1 - 0.6)} width={22} opacity={lerp(t, MOMENTS.pullBack, MOMENTS.pullBack + 0.8, 0, 0.9) * (t > MOMENTS.whip1 ? 0 : 1)} />
        </svg>
      )}
      {layers}
      <svg viewBox="-1200 -1600 3480 4000" style={{ position: "absolute", left: -1200, top: -1600, width: 3480, height: 4000, pointerEvents: "none" }}>
        {t >= MOMENTS.whip1 - 0.05 && t < SHOTS.flourish + 0.3 && <Ribbon d={sweepArc} head={sweepHead} tail={sweepTail} width={46} />}
        {t >= MOMENTS.whip2 - 0.05 && t < MOMENTS.hit && <Ribbon d={spiral} head={spiralHead} tail={spiralTail} width={40} />}
        <Droplets t={t - MOMENTS.hit} cx={hitX} cy={hitY + 300} />
        <Droplets t={t - MOMENTS.hit} cx={560} cy={700} count={18} spread={700} />
      </svg>
    </World>
  );
};

export const WaterBreathingReel: React.FC<WaterProps> = ({ showCaptions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOut = interpolate(t, [MOMENTS.fadeOut, 24], [0, 1], clamp);
  // brief white flash on the first whip, dark vignette during the serious part
  const flash = interpolate(t, [MOMENTS.whip1, MOMENTS.whip1 + 0.05, MOMENTS.whip1 + 0.2], [0, 0.35, 0], clamp);
  const vignette = t < SHOTS.hit ? 0.55 : interpolate(t, [SHOTS.hit, SHOTS.hit + 0.3], [0.55, 0], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#2C1220", overflow: "hidden" }}>
      {t < SHOTS.eyesECU ? (
        <BladeECU t={t} />
      ) : t >= SHOTS.chibi && t < SHOTS.panda ? (
        <ChibiGag t={t - SHOTS.chibi} frame={frame} />
      ) : (
        <WorldShots t={t} frame={frame} />
      )}
      {t >= SHOTS.eyesECU && t < SHOTS.faceCU + 2 && (
        <AmbientWater t={t} opacity={interpolate(t, [SHOTS.eyesECU, SHOTS.eyesECU + 0.6, SHOTS.faceCU + 1.6, SHOTS.faceCU + 2], [0, 1, 1, 0], clamp)} />
      )}
      {t >= SHOTS.dust && t < SHOTS.chibi && <FallingDust t={t - SHOTS.dust} amount={interpolate(t, [SHOTS.dust, SHOTS.dust + 0.3, SHOTS.chibi - 0.3, SHOTS.chibi], [0, 1, 1, 0.4], clamp)} />}
      {t >= MOMENTS.hit && t < SHOTS.dust && <FallingDust t={(t - MOMENTS.hit) * 0.5} amount={interpolate(t, [MOMENTS.hit + 0.2, SHOTS.dust], [0, 0.5], clamp)} />}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(20,0,15,1) 100%)",
          opacity: vignette,
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} />
      {showCaptions && <Captions t={t} />}
      <Sound />
      <AbsoluteFill style={{ backgroundColor: "black", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- captions + sound

export const Captions: React.FC<{ t: number }> = ({ t }) => {
  const line = lineAt(t);
  if (!line) return null;
  const pop = interpolate(t - line.from, [0, 0.12], [0.85, 1], clamp);
  const m = line.text.match(/^(.*?)\s*\((.*)\)$/);
  const main = m ? m[1] : line.text;
  const meaning = m ? m[2] : null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 170 }}>
      <div
        style={{
          transform: `scale(${pop})`,
          maxWidth: 940,
          padding: "22px 34px",
          borderRadius: 34,
          background: "rgba(255,247,242,0.94)",
          border: "6px solid #C0393B",
          fontFamily: "'Arial Rounded MT Bold', 'Nunito', sans-serif",
          color: "#3A221C",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, color: "#C0393B", letterSpacing: 2 }}>SAM</div>
        <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.2 }}>{main}</div>
        {meaning && <div style={{ fontSize: 34, fontWeight: 700, opacity: 0.7, marginTop: 6 }}>{meaning}</div>}
      </div>
    </AbsoluteFill>
  );
};

/** Subtitles alone on a transparent background, for overlaying in an editor. */
export const WaterBreathingCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <Captions t={frame / fps} />;
};

const Sound: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {music.map(([from, to, file], i) => (
        <Sequence key={`m${i}`} from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)} layout="none">
          <Audio
            src={staticFile(`assets/audio/music/${file}.wav`)}
            volume={(f) => {
              const t = from + f / fps;
              const duck = lines.some((l) => t >= l.from - 0.1 && t < l.to + 0.1) ? 0.18 : 0.32;
              return duck;
            }}
          />
        </Sequence>
      ))}
      {sfx.map(([time, file, vol], i) => (
        <Sequence key={`s${i}`} from={Math.round(time * fps)} layout="none">
          <Audio src={staticFile(`assets/audio/sfx/${file}.wav`)} volume={vol ?? 1} />
        </Sequence>
      ))}
    </>
  );
};
