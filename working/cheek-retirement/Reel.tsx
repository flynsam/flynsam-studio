import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Room } from "../../src/backgrounds/Room";
import { LeadRig } from "../../src/characters/LeadRig";
import { LEAD_EMOTIONS, LeadEmotion, leadPoseBox } from "../../src/characters/lead";
import metrics from "../../src/characters/lead-pose-metrics.json";
import rig from "../../src/characters/lead-rig.json";
import { AngerMark, Heart, Impact, Sparkles, SpeedLines } from "../../src/effects";
import { LayerProps, Stem, plays } from "../../src/lib/layers";
import { sfx as sfxFile } from "../../src/lib/sfx-library";
import { BabyBonnet, GradCap, SchoolBagStraps } from "../../src/props/AgeProps";
import { PandaPaw } from "../../src/props/PandaPaw";
import { PINCH_HAND, PinchHand } from "../../src/props/PinchHand";
import { MOMENTS, MUSIC_DIP, REEL_SECONDS, SHOTS, VOICE, lineAt, music, sfx } from "./timeline";

/**
 * Cheek Retirement. Script: scripts/cheek-retirement.md. Shot list, continuity and
 * cue sheet: ./production.md. Timings: ./timeline.ts. Canvas 1080x1920, 30 fps.
 *
 * Sam's direction: no mouth or eye animation on the characters. Sam's art stays still;
 * the motion comes from the camera, whole-body moves, props and effects.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const easeIn = Easing.bezier(0.32, 0, 0.67, 0);
const LINE = "#3A221C";

const lerp = (t: number, a: number, b: number, from: number, to: number, e = easeInOut) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

type Head = { x: number; y: number; band: number };
/** The medium shot: where Sam's headband sits (same in every medium shot, continuity D). */
const HEAD: Head = { x: 560, y: 720, band: 520 };

type Rig = { mouth: { x: number; y: number }; eyes: number[][]; panda: number[] };
const rigOf = (pose: LeadEmotion) => (rig as unknown as Record<string, Rig>)[LEAD_EMOTIONS[pose]];

/** A point in a pose's own pixels -> screen coordinates for a head placement. */
const posePoint = (pose: LeadEmotion, p: [number, number], head: Head = HEAD) => {
  const box = leadPoseBox(pose, head.x, head.y, head.band);
  const s = box.width / (metrics as Record<string, { w: number }>)[LEAD_EMOTIONS[pose]].w;
  return { x: box.left + p[0] * s, y: box.top + p[1] * s };
};

/** Sam's cheeks: "right" is her right cheek (screen left), "left" is beside the panda. */
const cheek = (pose: LeadEmotion, side: "right" | "left", head: Head = HEAD) => {
  const r = rigOf(pose);
  const p: [number, number] =
    side === "right" ? [r.eyes[0][0] - 30, r.mouth.y - 10] : [r.eyes[1][0] + 30, r.mouth.y - 20];
  return posePoint(pose, p, head);
};

// ---------------------------------------------------------------- building blocks

/** Sam, completely still (no mouth, eye or head animation). */
const Sam: React.FC<{ pose: LeadEmotion; head?: Head }> = ({ pose, head = HEAD }) => (
  <LeadRig pose={pose} anchorX={head.x} anchorY={head.y} headbandPx={head.band} />
);

/** Camera: zoom about a point, plus rotation and offset. */
const Cam: React.FC<{
  scale?: number;
  ox?: number;
  oy?: number;
  rot?: number;
  dx?: number;
  dy?: number;
  children: React.ReactNode;
}> = ({ scale = 1, ox = 540, oy = 1200, rot = 0, dx = 0, dy = 0, children }) => (
  <AbsoluteFill
    style={{
      transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${scale})`,
      transformOrigin: `${ox}px ${oy}px`,
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Whole-body move (lean, bounce, shake) about the bottom centre. */
const Body: React.FC<{ rot?: number; dx?: number; dy?: number; scale?: number; children: React.ReactNode }> = ({
  rot = 0,
  dx = 0,
  dy = 0,
  scale = 1,
  children,
}) => (
  <AbsoluteFill
    style={{ transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${scale})`, transformOrigin: "540px 1920px" }}
  >
    {children}
  </AbsoluteFill>
);

const Svg: React.FC<{ children: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", opacity }}>
    {children}
  </svg>
);

/**
 * A hand that comes in, pinches a cheek at `at`, jiggles, and leaves at `leave`.
 * from "left" = comes from screen left.
 */
const PinchingHand: React.FC<{
  t: number;
  target: { x: number; y: number };
  from: "left" | "right";
  enter: number;
  at: number;
  leave?: number;
  sleeve?: number;
  scale?: number;
  tilt?: number;
}> = ({ t, target, from, enter, at, leave = 1e9, sleeve = 0, scale = 1.3, tilt = 0 }) => {
  const dir = from === "left" ? 1 : -1;
  const inP = lerp(t, enter, at, 0, 1, ease);
  const outP = lerp(t, leave, leave + 0.25, 0, 1, easeIn);
  if (t < enter || outP >= 1) return null;
  const off = (1 - inP) * 700 + outP * 800;
  const closed = lerp(t, at - 0.08, at, 0, 1, ease) * (1 - lerp(t, leave, leave + 0.1, 0, 1));
  const jiggle = t > at && t < leave ? Math.sin((t - at) * 38) * 7 * Math.exp(-(t - at) * 2.2) : 0;
  return (
    <>
      <PinchHand
        x={target.x + dir * (22 - off)}
        y={target.y + jiggle}
        angle={from === "left" ? tilt : 180 - tilt}
        flipY={from === "right"}
        pinch={closed}
        sleeve={PINCH_HAND.sleeves[sleeve % PINCH_HAND.sleeves.length]}
        scale={scale}
      />
    </>
  );
};

/** A white flash that fades fast. */
const Flash: React.FC<{ t: number; at: number; peak?: number }> = ({ t, at, peak = 0.85 }) => {
  const o = interpolate(t, [at, at + 0.03, at + 0.22], [0, peak, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ backgroundColor: "white", opacity: o }} /> : null;
};

const shake = (t: number, from: number, len: number, amp: number) => {
  if (t < from || t > from + len) return { x: 0, y: 0 };
  const k = 1 - (t - from) / len;
  return { x: Math.sin(t * 91) * amp * k, y: Math.cos(t * 77) * amp * k };
};

/** Punch-in amount: snaps from 0 to 1 over `dur` seconds after `at`. */
const snap = (t: number, at: number, dur = 0.18) => lerp(t, at, at + dur, 0, 1, ease);

const FACE = { x: HEAD.x, y: HEAD.y + 500 };

// ---------------------------------------------------------------- shot 01: the hook

const Shot01: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const c = cheek("annoyed", "right");
  const push = 1 + lerp(t, 0, SHOTS[1], 0, 0.05, Easing.linear);
  // the hand: creeps in, stops short of the cheek on the glare, trembles, scuttles off
  const creep = lerp(t, MOMENTS.handCreep, MOMENTS.glare, 0, 1, ease);
  const retreat = lerp(t, MOMENTS.handRetreat + 0.15, SHOTS[1] - 0.05, 0, 1, easeIn);
  const stopX = c.x - 20;
  const handX = interpolate(creep, [0, 1], [-200, stopX]) - retreat * (stopX + 560);
  const sneak = Math.sin(t * 9) * 6 * (1 - lerp(t, MOMENTS.glare - 0.1, MOMENTS.glare, 0, 1));
  const tremble = t >= MOMENTS.glare && t < MOMENTS.handRetreat + 0.15 ? Math.sin(frame * 3.1) * 4 : 0;
  const pinch = t < MOMENTS.glare ? 0.1 - creep * 0.1 : lerp(t, MOMENTS.glare, MOMENTS.glare + 0.12, 0, 0.55, ease);
  const glare = lerp(t, MOMENTS.glare - 0.05, MOMENTS.glare + 0.12, 0, 1, ease) * (1 - lerp(t, 4.6, SHOTS[1], 0, 0.6));
  return (
    <Cam scale={push} ox={FACE.x} oy={FACE.y}>
      <Room frame={frame} />
      <Body rot={-1.6 * glare} dx={-10 * glare}>
        <Sam pose="annoyed" />
      </Body>
      <Svg>
        {handX > -400 && (
          <PinchHand x={handX + tremble} y={c.y + sneak} angle={-6 + Math.sin(t * 4.5) * 2} pinch={pinch} scale={1.3} />
        )}
      </Svg>
      {t >= MOMENTS.glare && <AngerMark f={Math.round((t - MOMENTS.glare) * fps)} x={HEAD.x - 190} y={HEAD.y + 40} size={110} />}
    </Cam>
  );
};

// ---------------------------------------------------------------- shot 02: "Eppudu aaptar ra?"

const Shot02: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const s0 = SHOTS[1];
  const z = 1.05 + 0.5 * snap(t, s0, 0.15) + lerp(t, s0 + 0.15, SHOTS[2], 0, 0.06, Easing.linear);
  const sh = shake(t, 6.75, 0.35, 10);
  return (
    <Cam scale={z} ox={FACE.x} oy={FACE.y - 60} dx={sh.x} dy={sh.y}>
      <Room frame={frame} />
      <Sam pose="annoyed" />
      <AngerMark f={Math.round((t - MOMENTS.glare) * fps)} x={HEAD.x - 190} y={HEAD.y + 40} size={110} />
    </Cam>
  );
};

// ---------------------------------------------------------------- shot 03: the polaroids

const POLAROID_W = 760;
const POLAROID_H = 900;
const PHOTO = { w: 680, h: 720 };

/** Sam in a polaroid at a given age: the same teary art with an overlay, and a hand pinching. */
const Polaroid: React.FC<{ t: number; i: number; frame: number }> = ({ t, i, frame }) => {
  const at = MOMENTS.polaroids[i];
  const pinchAt = MOMENTS.pinches[i];
  if (t < at) return null;
  // slap onto the wall: from big and tilted to its spot
  const land = lerp(t, at, at + 0.16, 0, 1, ease);
  const scale = interpolate(land, [0, 1], [1.5, 1]);
  const rest = [-7, 5, -3][i];
  const rot = interpolate(land, [0, 1], [rest - 14, rest]);
  const pos = [
    { x: 160, y: 380 },
    { x: 180, y: 460 },
    { x: 150, y: 540 },
  ][i];
  // the photo shows a window of the 1080x1920 frame around Sam's head and shoulders
  const k = 0.7;
  const winX = 60;
  const winY = 640;
  const c = cheek("teary", "right");
  const labels = ["AGE 0", "AGE 8", "AGE 21"];
  const captions = ["born", "growing up", "studying"];
  return (
    <div
      style={{
        position: "absolute",
        left: pos.x,
        top: pos.y,
        width: POLAROID_W,
        height: POLAROID_H,
        transform: `rotate(${rot}deg) scale(${scale})`,
        background: "#FFFDF8",
        border: `7px solid ${LINE}`,
        borderRadius: 14,
        boxShadow: "0 24px 40px rgba(58,34,28,0.35)",
      }}
    >
      {/* tape */}
      <div
        style={{
          position: "absolute",
          left: POLAROID_W / 2 - 90,
          top: -36,
          width: 180,
          height: 60,
          background: "rgba(246, 211, 142, 0.85)",
          transform: "rotate(-3deg)",
          border: "3px solid rgba(58,34,28,0.4)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: (POLAROID_W - 14 - PHOTO.w) / 2,
          top: 30,
          width: PHOTO.w,
          height: PHOTO.h,
          overflow: "hidden",
          border: `5px solid ${LINE}`,
          background: ["#F9E3EA", "#E3EEF9", "#EAF4E1"][i],
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1920,
            transform: `scale(${k}) translate(${-winX}px, ${-winY}px)`,
            transformOrigin: "0 0",
            filter: "sepia(0.18) saturate(1.05)",
          }}
        >
          <Sam pose="teary" />
          <Svg>
            {i === 0 && <BabyBonnet hx={HEAD.x} hy={HEAD.y} band={HEAD.band} />}
            {i === 1 && <SchoolBagStraps hx={HEAD.x} hy={HEAD.y} band={HEAD.band} />}
            {i === 2 && <GradCap hx={HEAD.x} hy={HEAD.y} band={HEAD.band} swing={Math.sin(frame * 0.3) * 6} />}
            <PinchingHand t={t} target={c} from="left" enter={pinchAt - 0.3} at={pinchAt} sleeve={i + 1} scale={1.25} />
          </Svg>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 26,
          textAlign: "center",
          fontFamily: "'Comic Sans MS', 'Arial Rounded MT Bold', sans-serif",
          color: LINE,
        }}
      >
        <span style={{ fontSize: 64, fontWeight: 800 }}>{labels[i]}</span>
        <span style={{ fontSize: 40, fontWeight: 700, opacity: 0.6, marginLeft: 18 }}>({captions[i]})</span>
      </div>
    </div>
  );
};

const Shot03: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const drift = lerp(t, SHOTS[2], SHOTS[3], 1.0, 1.06, Easing.linear);
  return (
    <AbsoluteFill>
      <Cam scale={drift} ox={540} oy={900}>
        <Room frame={frame} />
        <AbsoluteFill style={{ backgroundColor: "rgba(58,34,28,0.18)" }} />
        {[0, 1, 2].map((i) => (
          <Polaroid key={i} t={t} i={i} frame={frame} />
        ))}
      </Cam>
      {MOMENTS.polaroids.map((at) => (
        <Flash key={at} t={t} at={at} peak={0.5} />
      ))}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- shot 04: "assalu aapatledu!"

const Shot04: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const s0 = SHOTS[3];
  const hit = MOMENTS.doublePinch;
  const pinched = t >= hit;
  const pose: LeadEmotion = pinched ? "annoyed" : "determined";
  const push = 1 + lerp(t, s0, hit, 0, 0.05, Easing.linear) + 0.06 * snap(t, hit, 0.12);
  const sh = shake(t, hit, 0.3, 12);
  // extra jiggle in the pause
  const pauseJ = t > 15.7 && t < 16.1 ? Math.sin((t - 15.7) * 40) * 6 : 0;
  const leave = SHOTS[4] - 0.18;
  return (
    <Cam scale={push} ox={FACE.x} oy={FACE.y} dx={sh.x} dy={sh.y}>
      <Room frame={frame} />
      <Body dy={pinched ? 0 : -Math.abs(Math.sin(t * 3)) * 6}>
        <Sam pose={pose} />
      </Body>
      {!pinched && <Sparkles f={frame} points={[[250, 760], [860, 700], [180, 1100], [930, 1050], [560, 560]]} size={40} />}
      <Svg>
        <g transform={`translate(0, ${pauseJ})`}>
          <PinchingHand t={t} target={cheek("annoyed", "right")} from="left" enter={hit - 0.25} at={hit} leave={leave} sleeve={2} />
          <PinchingHand t={t} target={cheek("annoyed", "left")} from="right" enter={hit - 0.25} at={hit} leave={leave} sleeve={4} />
        </g>
      </Svg>
      <Flash t={t} at={hit} peak={0.4} />
    </Cam>
  );
};

// ---------------------------------------------------------------- shot 05: the title line

const RetirementSign: React.FC<{ t: number; fps: number }> = ({ t, fps }) => {
  const at = MOMENTS.sign;
  if (t < at) return null;
  const f = (t - at) * fps;
  const drop = spring({ frame: f, fps, config: { damping: 9, stiffness: 160 } });
  const y = interpolate(drop, [0, 1], [-500, 240]);
  const swing = Math.sin((t - at) * 7) * 9 * Math.exp(-(t - at) * 1.4);
  return (
    <div
      style={{
        position: "absolute",
        left: 140,
        top: y,
        width: 800,
        height: 300,
        transform: `rotate(${swing}deg)`,
        transformOrigin: "400px -200px",
      }}
    >
      <svg viewBox="0 0 800 300" width={800} height={300} style={{ position: "absolute", overflow: "visible" }}>
        <line x1={120} y1={-400} x2={140} y2={20} stroke={LINE} strokeWidth={5} />
        <line x1={680} y1={-400} x2={660} y2={20} stroke={LINE} strokeWidth={5} />
        <rect x={20} y={20} width={760} height={260} rx={22} fill="#FFF1C9" stroke={LINE} strokeWidth={8} />
        <circle cx={140} cy={42} r={10} fill={LINE} />
        <circle cx={660} cy={42} r={10} fill={LINE} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 20,
          width: 760,
          height: 260,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Comic Sans MS', 'Arial Rounded MT Bold', sans-serif",
          color: LINE,
          lineHeight: 1.05,
        }}
      >
        <div style={{ fontSize: 92, fontWeight: 900, color: "#C0393B" }}>CHEEK</div>
        <div style={{ fontSize: 76, fontWeight: 900 }}>RETIREMENT?</div>
      </div>
    </div>
  );
};

const Shot05: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const push = 1 + lerp(t, SHOTS[4], SHOTS[5], 0, 0.09, Easing.linear);
  // a small sad sigh: shoulders sink a little after the line
  const sink = lerp(t, 18.5, 19.0, 0, 8);
  return (
    <Cam scale={push} ox={FACE.x} oy={FACE.y}>
      <Room frame={frame} />
      <Body dy={sink}>
        <Sam pose="teary" />
      </Body>
      <RetirementSign t={t} fps={fps} />
    </Cam>
  );
};

// ---------------------------------------------------------------- shot 06: "nene cute ga untanani"

const Shot06: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const push = 1.02 + lerp(t, SHOTS[5], SHOTS[6], 0, 0.06, Easing.linear);
  const glow = 0.55 + 0.15 * Math.sin(t * 3);
  return (
    <Cam scale={push} ox={FACE.x} oy={FACE.y}>
      <Room frame={frame} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${FACE.x}px ${FACE.y - 100}px, rgba(255,240,200,${glow}) 0%, rgba(255,214,226,0.25) 35%, rgba(255,255,255,0) 60%)`,
        }}
      />
      <Body dy={-Math.abs(Math.sin(t * 2.4)) * 5}>
        <Sam pose="smug" />
      </Body>
      <Sparkles
        f={frame}
        points={[[220, 700], [880, 640], [160, 1050], [950, 980], [300, 1500], [820, 1450], [560, 540]]}
        size={46}
      />
    </Cam>
  );
};

// ---------------------------------------------------------------- shot 07: "But still... aapandra!"

const Shot07: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const annoyed = t >= MOMENTS.butStill;
  const crash = lerp(t, MOMENTS.crashZoom, MOMENTS.aapandra, 0, 1, easeIn);
  const z = 1 + 0.06 * snap(t, MOMENTS.butStill, 0.12) + 0.45 * crash;
  const sh = shake(t, MOMENTS.aapandra, 0.4, 14);
  return (
    <AbsoluteFill>
      <Cam scale={z} ox={FACE.x} oy={FACE.y - 40} dx={sh.x} dy={sh.y}>
        <Room frame={frame} />
        <Sam pose={annoyed ? "annoyed" : "smug"} />
        {!annoyed && <Sparkles f={frame} points={[[220, 700], [880, 640], [950, 980]]} size={40} />}
        {t >= MOMENTS.aapandra && (
          <AngerMark f={Math.round((t - MOMENTS.aapandra) * fps)} x={HEAD.x - 190} y={HEAD.y + 40} size={120} />
        )}
      </Cam>
      {t >= MOMENTS.crashZoom && <SpeedLines f={frame} cx={FACE.x} cy={FACE.y - 40} opacity={0.9} />}
      <Flash t={t} at={MOMENTS.aapandra} />
      {t >= MOMENTS.aapandra && (
        <Impact f={Math.round((t - MOMENTS.aapandra) * fps)} x={830} y={520} word="STOP!" rot={-10} />
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- shot 08: gravity

/**
 * Gravity, explained on a whiteboard. Sam (teary, smaller, bottom right) stands beside a
 * marker drawing of a round "cheek face" lying on a pillow: the cheeks slide down with a
 * GRAVITY arrow, then puff up bigger. The diagram is a doodle, not a redraw of Sam.
 */
const BOARD = { x: 70, y: 230, w: 940, h: 900 };
const SMALL_SAM: Head = { x: 700, y: 1130, band: 360 };
const MARKER = "#2F3A4A";
const RED_MARKER = "#C0393B";

/** A marker stroke that draws itself between `a` and `b`. */
const Ink: React.FC<{ d: string; t: number; a: number; b: number; color?: string; w?: number; fill?: string }> = ({
  d,
  t,
  a,
  b,
  color = MARKER,
  w = 9,
  fill = "none",
}) => {
  const p = lerp(t, a, b, 0, 1, Easing.linear);
  if (p <= 0) return null;
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray="1 1"
      strokeDashoffset={1 - p}
      stroke={color}
      strokeWidth={w}
      fill={p >= 1 ? fill : "none"}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

const Shot08: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const s0 = SHOTS[7];
  const sag = lerp(t, MOMENTS.sag, MOMENTS.sag + 1.2, 0, 1, Easing.bezier(0.5, 0, 0.75, 1));
  const puff = t >= MOMENTS.puff ? spring({ frame: (t - MOMENTS.puff) * fps, fps, config: { damping: 5, stiffness: 180 } }) : 0;
  const wobble = t >= 31.5 ? Math.sin((t - 31.5) * 22) * 0.08 * Math.exp(-(t - 31.5) * 1.5) : 0;
  const cheekR = 52 * (1 + 0.35 * puff + wobble);
  const drop = 70 * sag; // cheeks slide down the face toward the pillow
  const stretch = 1 + 0.45 * sag;
  const push = 1 + lerp(t, s0, SHOTS[8], 0, 0.04, Easing.linear);
  const arrowIn = lerp(t, MOMENTS.sag - 0.25, MOMENTS.sag + 0.2, 0, 1, ease);
  // the diagram, in board coordinates
  const fx = 470;
  const fy = 430;
  return (
    <Cam scale={push} ox={540} oy={900}>
      <Room frame={frame} />
      {/* whiteboard */}
      <div
        style={{
          position: "absolute",
          left: BOARD.x,
          top: BOARD.y,
          width: BOARD.w,
          height: BOARD.h,
          background: "#FFFFFF",
          border: `10px solid ${LINE}`,
          borderRadius: 26,
          boxShadow: "inset 0 0 0 14px #DDE3EA",
        }}
      >
        <svg viewBox={`0 0 ${BOARD.w} ${BOARD.h}`} width={BOARD.w} height={BOARD.h} style={{ position: "absolute", left: -10, top: -10, overflow: "visible" }}>
          {/* title */}
          <text x={60} y={110} fontFamily="'Comic Sans MS', 'Arial Rounded MT Bold', sans-serif" fontWeight={800} fontSize={64} fill={MARKER} opacity={lerp(t, s0, s0 + 0.3, 0, 1)}>
            CHEEK SCIENCE
          </text>
          {/* pillow */}
          <Ink d="M170,640 Q160,560 260,560 L700,560 Q800,560 790,640 Q800,720 700,720 L260,720 Q160,720 170,640 Z" t={t} a={s0 + 0.1} b={s0 + 0.7} fill="#F1F4F8" />
          {/* round face lying on its side, closed happy-sad eyes */}
          <Ink d={`M${fx - 150},${fy + 40} a150,150 0 1,0 300,0 a150,150 0 1,0 -300,0`} t={t} a={s0 + 0.5} b={s0 + 1.1} fill="#FFF3EA" />
          <Ink d={`M${fx - 70},${fy - 10} q25,18 50,0`} t={t} a={s0 + 1.0} b={s0 + 1.2} />
          <Ink d={`M${fx + 30},${fy - 10} q25,18 50,0`} t={t} a={s0 + 1.1} b={s0 + 1.3} />
          {/* headband doodle */}
          <Ink d={`M${fx - 140},${fy - 20} Q${fx},${fy - 200} ${fx + 140},${fy - 20}`} t={t} a={s0 + 1.2} b={s0 + 1.5} color={RED_MARKER} w={16} />
          {/* the cheeks: slide down and stretch, then puff up */}
          {t >= s0 + 1.3 &&
            [-1, 1].map((side) => (
              <ellipse
                key={side}
                cx={fx + side * 85}
                cy={fy + 70 + drop}
                rx={cheekR}
                ry={cheekR * stretch}
                fill="#F7B3B0"
                stroke={MARKER}
                strokeWidth={8}
              />
            ))}
          {/* little mouth */}
          <Ink d={`M${fx - 22},${fy + 70} q22,-14 44,0`} t={t} a={s0 + 1.4} b={s0 + 1.6} />
          {/* label */}
          <g opacity={lerp(t, MOMENTS.puff, MOMENTS.puff + 0.2, 0, 1)}>
            <text x={600} y={300} fontFamily="'Comic Sans MS', 'Arial Rounded MT Bold', sans-serif" fontWeight={800} fontSize={46} fill={RED_MARKER} transform="rotate(-8 600 300)">
              SO BIG!!
            </text>
          </g>
          {/* GRAVITY arrow */}
          <g opacity={arrowIn}>
            <Ink d="M110,240 L110,560" t={t} a={MOMENTS.sag - 0.25} b={MOMENTS.sag + 0.1} color={RED_MARKER} w={18} />
            <Ink d="M70,500 L110,570 L150,500" t={t} a={MOMENTS.sag} b={MOMENTS.sag + 0.2} color={RED_MARKER} w={18} />
            <text x={60} y={810} fontFamily="'Comic Sans MS', 'Arial Rounded MT Bold', sans-serif" fontWeight={800} fontSize={50} fill={RED_MARKER}>
              GRAVITY = 9.8 m/s²
            </text>
          </g>
        </svg>
      </div>
      {/* Sam, smaller, beside the board */}
      <Body dy={-Math.abs(Math.sin(t * 2)) * 4}>
        <Sam pose="teary" head={SMALL_SAM} />
      </Body>
    </Cam>
  );
};

// ---------------------------------------------------------------- shot 09: "Artham ayyindi?"

const Shot09: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const z = 1 + 0.28 * snap(t, SHOTS[8], 0.14) + lerp(t, SHOTS[8] + 0.14, SHOTS[9], 0, 0.03, Easing.linear);
  return (
    <Cam scale={z} ox={FACE.x} oy={FACE.y - 60}>
      <Room frame={frame} />
      <Sam pose="determined" />
    </Cam>
  );
};

// ---------------------------------------------------------------- shot 10: the deal

const HEARTS: [number, number, number][] = [
  [300, 900, 0],
  [800, 820, 0.15],
  [220, 1250, 0.3],
  [880, 1200, 0.45],
  [560, 620, 0.6],
];

const Shot10: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const hug = MOMENTS.hug;
  const back = MOMENTS.annoyedAgain;
  const pose: LeadEmotion = t < hug ? "surprised" : t < back ? "pointSmile" : "annoyed";
  const bounce = t < hug ? -Math.abs(Math.sin((t - SHOTS[9]) * 4)) * 10 : 0;
  const wag = t >= back ? Math.sin((t - back) * 20) * 9 : 0;
  const push = 1 + 0.04 * snap(t, hug, 0.12) + 0.04 * snap(t, back, 0.12);
  return (
    <Cam scale={push} ox={FACE.x} oy={FACE.y}>
      <Room frame={frame} />
      {t >= hug && t < back && (
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, rgba(255,200,215,0.45) 0%, rgba(255,255,255,0) 60%)" }} />
      )}
      <Body dy={bounce} dx={wag} rot={wag * 0.15}>
        <Sam pose={pose} />
      </Body>
      {t >= hug &&
        t < back + 0.6 &&
        HEARTS.map(([x, y, d]) => <Heart key={`${x}-${y}`} f={Math.round((t - hug - d) * fps)} x={x} y={y} />)}
      {t >= back && <AngerMark f={Math.round((t - back) * fps)} x={HEAD.x - 190} y={HEAD.y + 40} size={100} />}
    </Cam>
  );
};

// ---------------------------------------------------------------- shot 11: the turn

const TURN_HANDS = [
  { from: "left" as const, dy: 0, enter: 38.49, sleeve: 0, side: "right" as const },
  { from: "right" as const, dy: 0, enter: 38.99, sleeve: 1, side: "left" as const },
  { from: "left" as const, dy: 230, enter: 39.49, sleeve: 2, side: "right" as const },
  { from: "right" as const, dy: 250, enter: 39.99, sleeve: 3, side: "left" as const },
  { from: "left" as const, dy: -260, enter: 40.49, sleeve: 4, side: "right" as const },
];

/** Hands hovering around her, creeping closer, open, not pinching yet. */
const CreepingHands: React.FC<{ t: number; frame: number; yank?: number }> = ({ t, frame, yank = 0 }) => (
  <Svg>
    {TURN_HANDS.map((h, i) => {
      if (t < h.enter) return null;
      const target = cheek("determined", h.side);
      const dir = h.from === "left" ? 1 : -1;
      const inP = lerp(t, h.enter, h.enter + 1.4, 0, 1, ease);
      const creep = (1 - inP) * 600 + 170 - Math.min(1, Math.max(0, t - h.enter - 1.4)) * 30;
      const out = yank * 900;
      const bob = Math.sin(t * 7 + i) * 6;
      const wiggle = Math.sin(frame * 0.5 + i * 2) * 0.12;
      const a = h.dy > 0 ? -18 : h.dy < 0 ? 16 : -4;
      return (
        <PinchHand
          key={i}
          x={target.x - dir * (creep + out)}
          y={target.y + h.dy + bob}
          angle={h.from === "left" ? a : 180 - a}
          flipY={h.from === "right"}
          pinch={0.1 + wiggle}
          sleeve={PINCH_HAND.sleeves[h.sleeve]}
          scale={1.2}
        />
      );
    })}
  </Svg>
);

const Shot11: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const s0 = SHOTS[10];
  const push = 1 + lerp(t, s0, SHOTS[11], 0, 0.12, Easing.linear);
  const tilt = lerp(t, s0, SHOTS[11], 0, 3, Easing.linear);
  const dim = lerp(t, s0, s0 + 1.2, 0, 1);
  return (
    <AbsoluteFill>
      <Cam scale={push} ox={FACE.x} oy={FACE.y} rot={tilt}>
        <Room frame={frame} />
        <Sam pose="determined" />
        <CreepingHands t={t} frame={frame} />
      </Cam>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 55%, rgba(40,10,30,0) 35%, rgba(40,10,30,0.55) 100%)",
          opacity: dim,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: "rgba(30,10,25,0.12)", opacity: dim }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- shots 12 and 13: the punchline and the panda

const Shot12and13: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const r0 = MOMENTS.randi;
  const hit = MOMENTS.chooskuntam;
  const pinchAt = MOMENTS.pawPinch;
  const frozen = t >= pinchAt;
  // crash zoom on "randi", a second bump on "chooskuntam"
  const z = 1 + 0.22 * snap(t, r0, 0.16) + 0.06 * snap(t, hit, 0.1) - 0.04 * lerp(t, hit + 0.1, hit + 0.6, 0, 1);
  const sh = shake(t, r0, 0.35, 14);
  const sh2 = shake(t, hit, 0.4, 16);
  // the hands from shot 11 keep hovering until they get yanked away on "chooskuntam"
  const yank = lerp(t, hit + 0.05, hit + 0.3, 0, 1, easeIn);
  // ready-stance bounce, stops dead when the panda pinches
  const bounce = frozen ? 0 : -Math.abs(Math.sin((t - r0) * 6)) * 10;
  // the panda's paw
  // the panda's far paw (the one resting further out on her shoulder), bending under its chin
  const pawFrom = posePoint("boxing", [925, 795]);
  const pawVia = posePoint("boxing", [770, 820]);
  const pawTo = cheek("boxing", "left");
  const reach = lerp(t, MOMENTS.pawStart + 0.3, pinchAt, 0, 1, ease);
  const pinch = lerp(t, pinchAt, pinchAt + 0.1, 0, 1, ease) * (1 - lerp(t, pinchAt + 0.5, pinchAt + 0.7, 0, 0.5));
  return (
    <AbsoluteFill>
      <Cam scale={z} ox={FACE.x} oy={FACE.y} dx={sh.x + sh2.x} dy={sh.y + sh2.y}>
        <Room frame={frame} />
        <Body dy={bounce}>
          <Sam pose="boxing" />
          <Svg>
            <PandaPaw from={pawFrom} via={pawVia} to={pawTo} reach={reach} pinch={pinch} size={30} handScale={0.85} />
          </Svg>
        </Body>
        {t < hit + 0.4 && <CreepingHands t={t} frame={frame} yank={yank} />}
      </Cam>
      {t >= r0 && t < MOMENTS.pawStart && <SpeedLines f={frame} cx={FACE.x} cy={FACE.y} opacity={t < hit + 0.6 ? 0.9 : 0.5} />}
      <Flash t={t} at={r0} peak={0.5} />
      <Flash t={t} at={hit} />
      {t >= hit && <Impact f={Math.round((t - hit) * fps)} x={540} y={560} word="COME ON!" rot={-6} />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- reel

const ShotAt: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  if (t < SHOTS[1]) return <Shot01 t={t} frame={frame} fps={fps} />;
  if (t < SHOTS[2]) return <Shot02 t={t} frame={frame} fps={fps} />;
  if (t < SHOTS[3]) return <Shot03 t={t} frame={frame} />;
  if (t < SHOTS[4]) return <Shot04 t={t} frame={frame} />;
  if (t < SHOTS[5]) return <Shot05 t={t} frame={frame} fps={fps} />;
  if (t < SHOTS[6]) return <Shot06 t={t} frame={frame} />;
  if (t < SHOTS[7]) return <Shot07 t={t} frame={frame} fps={fps} />;
  if (t < SHOTS[8]) return <Shot08 t={t} frame={frame} fps={fps} />;
  if (t < SHOTS[9]) return <Shot09 t={t} frame={frame} />;
  if (t < SHOTS[10]) return <Shot10 t={t} frame={frame} fps={fps} />;
  if (t < SHOTS[11]) return <Shot11 t={t} frame={frame} />;
  return <Shot12and13 t={t} frame={frame} fps={fps} />;
};

export const CheekRetirementReel: React.FC<LayerProps> = ({ showCaptions, stem = "mix" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#F7D9D6", overflow: "hidden" }}>
      <ShotAt t={t} frame={frame} fps={fps} />
      {/* shot 13 ends on a cut to black */}
      {t >= REEL_SECONDS - 0.1 && <AbsoluteFill style={{ backgroundColor: "black" }} />}
      {showCaptions && <Captions t={t} />}
      <Sound stem={stem} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- captions + sound

/** Subtitle language: en = English translation (main layer), te = Tenglish, what Sam says. */
export type SubLang = "en" | "te";

export const Captions: React.FC<{ t: number; lang?: SubLang }> = ({ t, lang = "en" }) => {
  const line = lineAt(t);
  if (!line) return null;
  const pop = interpolate(t - line.from, [0, 0.12], [0.85, 1], clamp);
  const color = "#C0393B";
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 260 }}>
      <div
        style={{
          transform: `scale(${pop})`,
          maxWidth: 940,
          padding: "22px 34px",
          borderRadius: 34,
          background: "rgba(255,247,242,0.94)",
          border: `6px solid ${color}`,
          fontFamily: "'Arial Rounded MT Bold', 'Nunito', sans-serif",
          color: LINE,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.2 }}>{lang === "en" ? line.en : line.text}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Subtitles alone on a transparent background, for overlaying in an editor. */
export const CheekRetirementCaptions: React.FC<{ lang?: SubLang }> = ({ lang = "en" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <Captions t={frame / fps} lang={lang} />;
};

const Sound: React.FC<{ stem: Stem }> = ({ stem }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {plays(stem, "voice") && <Audio src={staticFile(`assets/audio/${VOICE}`)} />}
      {plays(stem, "music") &&
        music.map(([from, to, file, offset, vol, fadeIn, fadeOut], i) => (
          <Sequence key={`m${i}`} from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)} layout="none">
            <Audio
              src={staticFile(`assets/audio/music/${file}`)}
              trimBefore={Math.round(offset * fps)}
              volume={(f) => {
                const tt = from + f / fps;
                const fin = fadeIn > 0 ? interpolate(tt, [from, from + fadeIn], [0, 1], clamp) : 1;
                const fout = fadeOut > 0 ? interpolate(tt, [to - fadeOut, to], [1, 0], clamp) : 1;
                const dip = tt >= MUSIC_DIP[0] && tt < MUSIC_DIP[1] ? MUSIC_DIP[2] : 1;
                return vol * fin * fout * dip;
              }}
            />
          </Sequence>
        ))}
      {plays(stem, "sfx") &&
        sfx.map(([time, id, vol, maxSec], i) => (
          <Sequence
            key={`s${i}`}
            from={Math.round(time * fps)}
            durationInFrames={maxSec ? Math.round(maxSec * fps) : undefined}
            layout="none"
          >
            <Audio
              src={sfxFile(id)}
              volume={(f) => (maxSec ? vol * interpolate(f / fps, [maxSec - 0.3, maxSec], [1, 0], clamp) : vol)}
            />
          </Sequence>
        ))}
    </>
  );
};
