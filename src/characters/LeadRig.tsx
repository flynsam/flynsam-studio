import React from "react";
import { Img, staticFile } from "remotion";
import metrics from "./lead-pose-metrics.json";
import rig from "./lead-rig.json";
import { LEAD_EMOTIONS, LeadEmotion, leadPoseBox } from "./lead";

/**
 * Sam as a simple two-layer rig: the body layer and a head layer that can
 * tilt and nod on its own, with a drawn talking mouth and blinking eyelids.
 * Layers come from tools/rig.py; landmarks live in lead-rig.json.
 */

type Mouth = {
  x: number;
  y: number;
  w: number;
  style: "smile" | "flat" | "o";
  /** Size of the skin patch that hides the drawn-in mouth while talking. */
  cover?: [number, number];
};
type RigPose = {
  seamY: number;
  panda: [number, number];
  mouth: Mouth;
  eyes: [number, number, number, number][];
  skin: string;
};

const LINE = "#3A221C";
const MOUTH_IN = "#7A2E2E";
const TONGUE = "#E58A8F";

const rigFor = (e: LeadEmotion) => (rig as unknown as Record<string, RigPose>)[LEAD_EMOTIONS[e]];
const layer = (e: LeadEmotion, part: "head" | "body") =>
  staticFile(`assets/characters/lead/reference/rig/${LEAD_EMOTIONS[e]}-${part}.png`);

/** Mouth-open amount for talking: syllable-like rhythm with small pauses. */
export const talkOpen = (frame: number) => {
  const v = Math.sin(frame * 0.75) * 0.6 + Math.sin(frame * 1.31 + 1) * 0.45;
  return Math.max(0, Math.min(1, v));
};

const TalkingMouth: React.FC<{ m: Mouth; skin: string; open: number; id: string }> = ({
  m,
  skin,
  open,
  id,
}) => {
  const hw = m.w / 2;
  const [coverRx, coverRy] = m.cover ?? [hw + 20, m.style === "o" ? 30 : 24];
  // a plain, friendly smile: corners lifted a little, nothing lopsided
  const corner = m.style === "smile" ? -4 : 0;
  const isO = m.style === "o";
  const w = isO ? m.w * (0.8 + open * 0.3) : m.w;
  const half = w / 2;
  const depth = 6 + open * (isO ? m.w * 0.9 : m.w * 0.55);
  const topBow = 2;
  const shape = isO
    ? `M${-half},0 Q${-half},${-depth * 0.55} 0,${-depth * 0.55} Q${half},${-depth * 0.55} ${half},0 Q${half},${depth * 0.55} 0,${depth * 0.55} Q${-half},${depth * 0.55} ${-half},0 Z`
    : `M${-half},${corner} Q0,${topBow} ${half},${corner} Q${half * 0.7},${depth} 0,${depth} Q${-half * 0.7},${depth} ${-half},${corner} Z`;
  return (
    <g transform={`translate(${m.x},${m.y})`}>
      <defs>
        <radialGradient id={`cover-${id}`}>
          <stop offset="0.72" stopColor={skin} stopOpacity={1} />
          <stop offset="1" stopColor={skin} stopOpacity={0} />
        </radialGradient>
        <clipPath id={`mouth-${id}`}>
          <path d={shape} />
        </clipPath>
      </defs>
      <ellipse cx={0} cy={4} rx={coverRx} ry={coverRy} fill={`url(#cover-${id})`} />
      {open < 0.08 && !isO ? (
        <path
          d={`M${-half},${corner} Q0,${m.style === "smile" ? 9 : 2} ${half},${corner}`}
          fill="none"
          stroke={LINE}
          strokeWidth={5}
          strokeLinecap="round"
        />
      ) : (
        <>
          <path d={shape} fill={MOUTH_IN} />
          <g clipPath={`url(#mouth-${id})`}>
            <ellipse cx={0} cy={depth * (isO ? 0.45 : 0.95)} rx={half * 0.7} ry={depth * 0.4} fill={TONGUE} />
          </g>
          <path d={shape} fill="none" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        </>
      )}
    </g>
  );
};

const Eyelids: React.FC<{ eyes: RigPose["eyes"]; skin: string; amount: number; id: string }> = ({
  eyes,
  skin,
  amount,
  id,
}) => {
  if (amount <= 0.01) return null;
  return (
    <>
      {eyes.map(([cx, cy, rx, ry], i) => {
        const edge = cy - ry + 2 * ry * amount;
        return (
          <g key={i}>
            <clipPath id={`eye-${id}-${i}`}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
            </clipPath>
            <g clipPath={`url(#eye-${id}-${i})`}>
              <rect x={cx - rx} y={cy - ry - 2} width={rx * 2} height={edge - (cy - ry) + 2} fill={skin} />
            </g>
            <path
              d={`M${cx - rx * 0.95},${edge - 2} Q${cx},${edge + (amount > 0.9 ? 10 : 4)} ${cx + rx * 0.95},${edge - 2}`}
              fill="none"
              stroke={LINE}
              strokeWidth={7}
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </>
  );
};

export type LeadRigProps = {
  pose: LeadEmotion;
  /** Pose being faded out (for a soft change), and how far the fade is (0 to 1). */
  fromPose?: LeadEmotion;
  fade?: number;
  /** Where the headband sits on screen and how wide it is. */
  anchorX: number;
  anchorY: number;
  headbandPx: number;
  headRot?: number;
  headX?: number;
  headY?: number;
  /** Breathing phase 0 to 1 (body rises slightly). */
  breath?: number;
  /** Mouth-open amount while talking; undefined keeps the drawn-in mouth. */
  talk?: number;
  blink?: number;
};

const PoseLayers: React.FC<LeadRigProps & { which: LeadEmotion; opacity: number }> = ({
  which,
  opacity,
  anchorX,
  anchorY,
  headbandPx,
  headRot = 0,
  headX = 0,
  headY = 0,
  breath = 0,
  talk,
  blink = 0,
}) => {
  const r = rigFor(which);
  const box = leadPoseBox(which, anchorX, anchorY, headbandPx);
  const pivotX = r.mouth.x;
  const pivotY = r.seamY;
  const common: React.CSSProperties = {
    position: "absolute",
    left: box.left,
    top: box.top,
    width: box.width,
    height: box.height,
    opacity,
  };
  // the overlay draws in the cut-out's own pixel coordinates
  const srcW = imgW(which);
  const srcH = imgH(which);
  const scale = box.width / srcW;
  const lift = breath * 6;
  return (
    <>
      <Img
        src={layer(which, "body")}
        style={{
          ...common,
          transform: `translateY(${-lift}px) scaleY(${1 + breath * 0.006})`,
          transformOrigin: "50% 100%",
        }}
      />
      <div
        style={{
          ...common,
          transform: `translate(${headX}px, ${headY - lift * 1.2}px) rotate(${headRot}deg)`,
          transformOrigin: `${pivotX * scale}px ${pivotY * scale}px`,
        }}
      >
        <Img src={layer(which, "head")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        <svg viewBox={`0 0 ${srcW} ${srcH}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
          <Eyelids eyes={r.eyes} skin={r.skin} amount={blink} id={which} />
          {talk !== undefined && <TalkingMouth m={r.mouth} skin={r.skin} open={talk} id={which} />}
        </svg>
      </div>
    </>
  );
};

const imgW = (e: LeadEmotion) => (metrics as Record<string, { w: number; h: number }>)[LEAD_EMOTIONS[e]].w;
const imgH = (e: LeadEmotion) => (metrics as Record<string, { w: number; h: number }>)[LEAD_EMOTIONS[e]].h;

export const LeadRig: React.FC<LeadRigProps> = (props) => {
  const { pose, fromPose, fade = 1 } = props;
  const showFrom = fromPose && fromPose !== pose && fade < 1;
  return (
    <>
      {/* Mount every pose (hidden) so swaps never flash while images load */}
      {(Object.keys(LEAD_EMOTIONS) as LeadEmotion[])
        .sort((a, b) => (a === pose ? 1 : 0) - (b === pose ? 1 : 0))
        .map((e) => {
        const visible = e === pose || (showFrom && e === fromPose);
        if (!visible) {
          return (
            <React.Fragment key={e}>
              <Img src={layer(e, "body")} style={{ position: "absolute", width: 1, height: 1, opacity: 0 }} />
              <Img src={layer(e, "head")} style={{ position: "absolute", width: 1, height: 1, opacity: 0 }} />
            </React.Fragment>
          );
        }
        // the old pose stays solid underneath while the new one fades in on top
        const opacity = e === pose ? (showFrom ? fade : 1) : 1;
        return <PoseLayers key={e} {...props} which={e} opacity={opacity} />;
      })}
    </>
  );
};
