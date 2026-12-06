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
import { LeadRig, talkOpen } from "../../src/characters/LeadRig";
import { LeadEmotion, leadPoseBox } from "../../src/characters/lead";
import { LayerProps, Stem, plays } from "../../src/lib/layers";
import { sfx as sfxFile } from "../../src/lib/sfx-library";
import { MOMENTS, SHOTS, VOICE, bubbleAt, lineAt, lines, music, sfx } from "./timeline";

/**
 * Fridge Secrets ("Secret Vault"). Direction: scripts/fridge-secrets.md, option 1.
 * Timings: ./timeline.ts. Canvas 1080x1920.
 *
 * 0:00 Sam and the panda lean in to a whispered secret.
 * 0:04 Smug: "the secret is locked in the vault in my brain". Crash zoom into her head.
 * 0:08 Inside: a heist-movie vault with lasers and a guard panda. The door opens...
 * 0:12 ...on an empty vault. Music dies, crickets, a tumbleweed.
 * 0:14 Kitchen: Sam stares blankly into the open fridge. "Why did I come here?"
 * 0:20 The friend checks the secret is safe. "What secret?"
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const LINE = "#3A221C";

const lerp = (t: number, a: number, b: number, from: number, to: number, e = easeInOut) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

// Where Sam's headband sits in each set-up
const ROOM_HEAD = { x: 560, y: 760, band: 520 };
const KITCHEN_HEAD = { x: 650, y: 950, band: 440 };
// Sam's open palm in the blank-stare cut-out, in its own pixels
const PALM = { x: 70, y: 820 };

// ---------------------------------------------------------------- Sam

const blinkAt = (frame: number, every = 100, slow = 1) => {
  const len = 6 * slow;
  const bf = frame % every;
  return bf < len ? Math.sin((bf / len) * Math.PI) : 0;
};

const Sam: React.FC<{
  t: number;
  frame: number;
  pose: LeadEmotion;
  head: { x: number; y: number; band: number };
  headRot?: number;
  blink?: number;
}> = ({ t, frame, pose, head, headRot = 0, blink }) => {
  const talking = lineAt(t)?.who === "SAM";
  const open = talking ? talkOpen(frame) * (pose === "blank" ? 0.6 : 1) : undefined;
  const breath = 0.5 + 0.5 * Math.sin(t * 2.2);
  return (
    <LeadRig
      pose={pose}
      anchorX={head.x}
      anchorY={head.y}
      headbandPx={head.band}
      headRot={headRot + Math.sin(t * 1.4) * 0.4 + (talking ? Math.sin(frame * 0.28) * 0.5 : 0)}
      headY={Math.sin(t * 2.1) * 2 - (open ?? 0) * 3}
      breath={breath}
      talk={open}
      blink={blink ?? blinkAt(frame)}
    />
  );
};

// ---------------------------------------------------------------- whisper bubble

const WhisperBubble: React.FC<{ t: number; y?: number }> = ({ t, y = 300 }) => {
  const b = bubbleAt(t);
  if (!b) return null;
  const age = t - b.from;
  const pop = interpolate(age, [0, 0.18, 0.3], [0, 1.08, 1], clamp);
  const out = interpolate(t, [b.to - 0.2, b.to], [1, 0], clamp);
  const shiver = Math.sin(t * 40) * 1.5;
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        top: y,
        transform: `scale(${pop * out}) translate(${shiver}px, 0)`,
        transformOrigin: "0% 50%",
      }}
    >
      <svg width={960} height={300} viewBox="0 0 960 300" style={{ position: "absolute", left: -40, top: -20 }}>
        <path
          d="M40,150 L110,120 Q120,40 230,40 L820,40 Q930,40 930,150 Q930,260 820,260 L230,260 Q120,260 110,180 Z"
          fill="rgba(255,250,246,0.96)"
          stroke={LINE}
          strokeWidth={6}
          strokeDasharray="22 14"
          strokeLinejoin="round"
        />
      </svg>
      <div
        style={{
          position: "relative",
          width: 800,
          height: 260,
          marginLeft: 100,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          fontFamily: "'Arial Rounded MT Bold', 'Nunito', sans-serif",
          color: LINE,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 6, opacity: 0.55 }}>psst…</div>
        <div style={{ fontSize: b.en.length > 24 ? 50 : 62, fontStyle: "italic", fontWeight: 800, lineHeight: 1.15 }}>
          {b.en}
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, opacity: 0.6, marginTop: 6 }}>{b.text}</div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- shots 1 and 2: Sam's room

const RoomShots: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const smug = t >= SHOTS.smug;
  // lean in toward the whisper (screen left), settle back for the smug line
  const lean = lerp(t, 0.4, 1.2, 0, 1, ease) * (1 - lerp(t, SHOTS.smug - 0.1, SHOTS.smug + 0.3, 0, 1));
  // head tap: a small nod at the tap
  const nod = interpolate(t, [MOMENTS.tap, MOMENTS.tap + 0.08, MOMENTS.tap + 0.25], [0, 1.5, 0], clamp);
  // crash zoom into the forehead
  const zoom = interpolate(t, [MOMENTS.crashZoom, SHOTS.vault], [1, 7], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const zoomX = ROOM_HEAD.x;
  const zoomY = ROOM_HEAD.y + 120;
  const rot = -4 * lean + Math.sin(t * 0.9) * 0.6;
  const blur = interpolate(zoom, [1.5, 7], [0, 14], clamp);
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${zoom})`,
        transformOrigin: `${zoomX}px ${zoomY}px`,
        filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
      }}
    >
      <Room frame={frame} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${-50 * lean}px, ${-20 * lean}px) rotate(${rot}deg) scale(${1 + 0.06 * lean})`,
          transformOrigin: "540px 1900px",
        }}
      >
        <Sam t={t} frame={frame} pose={smug ? "smug" : "determined"} head={ROOM_HEAD} headRot={nod} />
        {smug && <Glint t={t - SHOTS.smug} x={ROOM_HEAD.x + 170} y={ROOM_HEAD.y + 230} />}
      </div>
      {/* spy-movie tint while the secret is told */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(30,5,25,0.85) 100%)",
          opacity: 0.8,
        }}
      />
      <WhisperBubble t={t} />
    </AbsoluteFill>
  );
};

/** Glasses glint for the smug look. */
const Glint: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => {
  const s = interpolate(t, [0, 0.12, 0.45], [0, 1, 0], clamp);
  if (s <= 0) return null;
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${x},${y}) scale(${s}) rotate(${t * 200})`}>
        <path d="M0,-70 L12,-12 L70,0 L12,12 L0,70 L-12,12 L-70,0 L-12,-12 Z" fill="white" />
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- shots 3 and 4: the vault in her head

const BrainWall: React.FC<{ t: number }> = ({ t }) => {
  const folds = Array.from({ length: 16 }, (_, i) => {
    const y = 40 + i * 125;
    const off = (i % 2) * 60;
    let d = `M-60,${y}`;
    for (let x = -60; x < 1140; x += 120) {
      d += ` q30,${-50 + Math.sin(i + x) * 10} 60,0 q30,${50 + Math.cos(i * 2 + x) * 10} 60,0`;
    }
    return <path key={i} d={d} transform={`translate(${off},0)`} fill="none" stroke="#9E4A6E" strokeWidth={10} opacity={0.45} />;
  });
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="brain-bg" cx="50%" cy="46%" r="70%">
          <stop offset="0" stopColor="#7A3657" />
          <stop offset="1" stopColor="#2A0E22" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#brain-bg)" />
      <g transform={`translate(0,${Math.sin(t * 0.8) * 6})`}>{folds}</g>
    </svg>
  );
};

const Lasers: React.FC<{ t: number; on: number }> = ({ t, on }) => {
  if (on <= 0) return null;
  const beams = [0, 1, 2, 3].map((i) => {
    const a = Math.sin(t * (1.2 + i * 0.3) + i * 1.7) * 18 + (i - 1.5) * 22;
    return { a, y: 520 + i * 260 };
  });
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: on, mixBlendMode: "screen" }}>
      {beams.map((b, i) => (
        <g key={i} transform={`rotate(${b.a} 540 ${b.y})`}>
          <line x1={-300} y1={b.y} x2={1380} y2={b.y} stroke="#FF2E4D" strokeWidth={26} opacity={0.25} />
          <line x1={-300} y1={b.y} x2={1380} y2={b.y} stroke="#FF8796" strokeWidth={6} />
        </g>
      ))}
    </svg>
  );
};

const DOOR = { cx: 540, cy: 900, r: 330 };

const VaultInside: React.FC<{ t: number; lit: boolean }> = ({ t, lit }) => {
  const { cx, cy, r } = DOOR;
  // tumbleweed rolls across the empty vault
  const tw = t - MOMENTS.tumbleweed;
  const twX = interpolate(tw, [0, 1.6], [cx - r - 120, cx + r + 120], clamp);
  const twY = cy + r * 0.55 - Math.abs(Math.sin(tw * 6)) * 40;
  return (
    <g>
      <clipPath id="vault-hole">
        <circle cx={cx} cy={cy} r={r - 18} />
      </clipPath>
      <circle cx={cx} cy={cy} r={r} fill="#2B2730" stroke={LINE} strokeWidth={8} />
      <g clipPath="url(#vault-hole)">
        {lit ? (
          <>
            <circle cx={cx} cy={cy} r={r} fill="#FFE7A0" />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d={`M${cx},${cy} L${cx + Math.cos((i / 12) * Math.PI * 2 + t) * 600},${cy + Math.sin((i / 12) * Math.PI * 2 + t) * 600} L${cx + Math.cos((i / 12 + 0.03) * Math.PI * 2 + t) * 600},${cy + Math.sin((i / 12 + 0.03) * Math.PI * 2 + t) * 600} Z`}
                fill="white"
                opacity={0.6}
              />
            ))}
            <circle cx={cx} cy={cy} r={r * 0.35} fill="white" />
          </>
        ) : (
          <>
            <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="#57505E" />
            {/* back wall with empty shelves */}
            <rect x={cx - r * 0.7} y={cy - r * 0.62} width={r * 1.4} height={r * 1.15} fill="#6A6372" stroke={LINE} strokeWidth={5} />
            {[0.1, 0.55].map((k) => (
              <rect key={k} x={cx - r * 0.7} y={cy - r * 0.62 + r * 1.15 * k + 60} width={r * 1.4} height={14} fill="#8E8698" stroke={LINE} strokeWidth={4} />
            ))}
            <rect x={cx - r} y={cy + r * 0.53} width={r * 2} height={r} fill="#47414D" />
            {/* a single cobweb in the corner */}
            <path
              d={`M${cx + r * 0.7},${cy - r * 0.62} l-90,0 M${cx + r * 0.7},${cy - r * 0.62} l0,90 M${cx + r * 0.7},${cy - r * 0.62} l-70,70 M${cx + r * 0.7 - 30},${cy - r * 0.62} q8,22 30,24 M${cx + r * 0.7 - 60},${cy - r * 0.62} q14,46 60,50`}
              stroke="#C9C2D0"
              strokeWidth={3}
              fill="none"
            />
            {tw > 0 && tw < 1.7 && (
              <g transform={`translate(${twX},${twY}) rotate(${tw * 400})`}>
                {Array.from({ length: 9 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx={0}
                    cy={0}
                    rx={58}
                    ry={22 + (i % 3) * 8}
                    transform={`rotate(${i * 20})`}
                    fill="none"
                    stroke="#B08A5A"
                    strokeWidth={5}
                  />
                ))}
              </g>
            )}
          </>
        )}
      </g>
    </g>
  );
};

const VaultDoor: React.FC<{ t: number }> = ({ t }) => {
  const { cx, cy, r } = DOOR;
  const spin = lerp(t, MOMENTS.wheelSpin, MOMENTS.doorOpen - 0.1, 0, 540, easeInOut);
  const open = lerp(t, MOMENTS.doorOpen, MOMENTS.doorOpen + 0.9, 0, 1, ease);
  // swings on a hinge at its left edge
  const hinge = cx - r;
  const squash = 1 - open * 0.82;
  const bolts = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);
  return (
    <g transform={`translate(${hinge},${cy}) skewY(${open * 14}) scale(${squash},1) translate(${-hinge},${-cy})`}>
      <circle cx={cx} cy={cy} r={r + 6} fill="#5C6470" stroke={LINE} strokeWidth={10} />
      <circle cx={cx} cy={cy} r={r - 20} fill="#A9B4C0" stroke={LINE} strokeWidth={6} />
      <circle cx={cx} cy={cy} r={r - 70} fill="#C3CCD6" stroke="#7D8794" strokeWidth={5} />
      {bolts.map((a, i) => (
        <circle key={i} cx={cx + Math.cos(a) * (r - 42)} cy={cy + Math.sin(a) * (r - 42)} r={11} fill="#6E7885" stroke={LINE} strokeWidth={3} />
      ))}
      {/* shine */}
      <path d={`M${cx - r * 0.6},${cy - r * 0.45} q${r * 0.4},${-r * 0.35} ${r * 0.9},${-r * 0.3}`} stroke="white" strokeWidth={14} opacity={0.5} fill="none" strokeLinecap="round" />
      {/* spoked wheel */}
      <g transform={`rotate(${spin} ${cx} ${cy})`}>
        {[0, 60, 120].map((a) => (
          <rect key={a} x={cx - 150} y={cy - 12} width={300} height={24} rx={12} fill="#58616D" stroke={LINE} strokeWidth={4} transform={`rotate(${a} ${cx} ${cy})`} />
        ))}
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx={cx + Math.cos((a * Math.PI) / 180) * 150} cy={cy + Math.sin((a * Math.PI) / 180) * 150} r={20} fill="#E0B84C" stroke={LINE} strokeWidth={4} />
        ))}
        <circle cx={cx} cy={cy} r={48} fill="#E0B84C" stroke={LINE} strokeWidth={5} />
      </g>
      {/* "TOP SECRET" plate */}
      <rect x={cx - 140} y={cy + r - 150} width={280} height={60} rx={10} fill="#C0393B" stroke={LINE} strokeWidth={5} />
      <text x={cx} y={cy + r - 108} textAnchor="middle" fontSize={34} fontWeight={900} fill="white" fontFamily="'Arial Rounded MT Bold', sans-serif" letterSpacing={3}>
        TOP SECRET
      </text>
    </g>
  );
};

/** The panda as a tiny vault guard, drawn in code (same colours as the panda in Sam's art). */
const GuardPanda: React.FC<{ t: number; frame: number; x: number; y: number }> = ({ t, frame, x, y }) => {
  const salute = lerp(t, MOMENTS.salute, MOMENTS.salute + 0.2, 0, 1, ease) * (1 - lerp(t, MOMENTS.doorOpen - 0.4, MOMENTS.doorOpen, 0, 1));
  // looks into the empty vault, then slowly turns its eyes to the camera
  const look = t < SHOTS.empty + 0.6 ? -1 : lerp(t, SHOTS.empty + 0.9, SHOTS.empty + 1.4, -1, 0);
  const blink = t > SHOTS.empty + 0.4 ? blinkAt(frame, 26, 1.4) : 0;
  const bob = Math.sin(t * 3) * 3;
  const FUR = "#C8613F";
  const DARK = "#5A2A22";
  return (
    <g transform={`translate(${x},${y + bob})`}>
      {/* tail */}
      <path d="M60,150 q120,-20 110,-150" stroke={FUR} strokeWidth={46} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${85 + i * 26},${148 - i * 40} l30,-18`} stroke={DARK} strokeWidth={16} strokeLinecap="round" />
      ))}
      {/* body */}
      <ellipse cx={0} cy={120} rx={95} ry={110} fill={FUR} stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={140} rx={60} ry={70} fill={DARK} opacity={0.5} />
      {/* left arm (down) */}
      <path d="M-80,90 q-40,60 -10,110" stroke={DARK} strokeWidth={34} strokeLinecap="round" fill="none" />
      {/* right arm: salute */}
      <path
        d={`M70,80 Q${110 + salute * 10},${70 - salute * 120} ${80 - salute * 20},${150 - salute * 260}`}
        stroke={DARK}
        strokeWidth={34}
        strokeLinecap="round"
        fill="none"
      />
      {/* head */}
      <g transform={`translate(0,-40) rotate(${Math.sin(t * 2) * 2})`}>
        <path d="M-110,-40 l-10,-70 l70,30 Z" fill={FUR} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
        <path d="M110,-40 l10,-70 l-70,30 Z" fill={FUR} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-102,-52 l-6,-38 l38,16 Z" fill="#FFF4EA" />
        <path d="M102,-52 l6,-38 l-38,16 Z" fill="#FFF4EA" />
        <ellipse cx={0} cy={0} rx={125} ry={100} fill={FUR} stroke={LINE} strokeWidth={6} />
        <ellipse cx={0} cy={40} rx={80} ry={52} fill="#FFF4EA" />
        <ellipse cx={-55} cy={-30} rx={26} ry={16} fill="#FFF4EA" />
        <ellipse cx={55} cy={-30} rx={26} ry={16} fill="#FFF4EA" />
        {/* eye patches + eyes */}
        {[-48, 48].map((ex) => (
          <g key={ex}>
            <ellipse cx={ex} cy={8} rx={26} ry={30} fill={DARK} transform={`rotate(${ex > 0 ? -20 : 20} ${ex} 8)`} />
            <ellipse cx={ex + look * 6} cy={6} rx={11} ry={13 * (1 - blink)} fill="#1A0E0B" />
            {blink < 0.5 && <circle cx={ex + look * 6 + 4} cy={1} r={4} fill="white" />}
          </g>
        ))}
        <ellipse cx={0} cy={36} rx={14} ry={9} fill="#1A0E0B" />
        <path d="M-14,56 q14,10 28,0" stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* guard cap */}
        <path d="M-95,-62 Q0,-150 95,-62 Z" fill="#2E3A66" stroke={LINE} strokeWidth={6} />
        <path d="M-105,-62 L105,-62 Q60,-36 -105,-50 Z" fill="#1E284C" stroke={LINE} strokeWidth={5} />
        <circle cx={0} cy={-92} r={15} fill="#E0B84C" stroke={LINE} strokeWidth={4} />
      </g>
    </g>
  );
};

const VaultShots: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const lt = t - SHOTS.vault;
  // land after the crash zoom, then slow push in; the empty reveal pushes in further
  const arrive = interpolate(lt, [0, 0.5], [1.35, 1], { ...clamp, easing: ease });
  const push = 1 + lerp(t, SHOTS.vault + 0.5, SHOTS.empty, 0, 0.06) + lerp(t, SHOTS.empty + 0.3, SHOTS.fridge, 0, 0.1);
  const lit = t >= MOMENTS.doorOpen && t < MOMENTS.recordStop;
  const lasersOn = interpolate(t, [SHOTS.vault + 0.2, SHOTS.vault + 0.5], [0, 1], clamp) * (t < MOMENTS.doorOpen ? 1 : 0);
  const dutch = t < MOMENTS.recordStop ? Math.sin(t * 0.7) * 3 - 4 : 0; // heist angle, flat once it's empty
  const shake = t >= MOMENTS.doorOpen && t < MOMENTS.doorOpen + 0.4 ? Math.sin(frame * 3) * 6 : 0;
  return (
    <AbsoluteFill
      style={{
        transform: `rotate(${dutch}deg) scale(${arrive * push}) translate(${shake}px,0)`,
        transformOrigin: `${DOOR.cx}px ${DOOR.cy}px`,
      }}
    >
      <BrainWall t={t} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* spotlight cone on the vault */}
        <path d={`M440,-20 L640,-20 L${DOOR.cx + 470},1500 L${DOOR.cx - 470},1500 Z`} fill="white" opacity={t < MOMENTS.recordStop ? 0.08 : 0.03} />
        <VaultInside t={t} lit={lit} />
        {t < MOMENTS.doorOpen + 1.0 && <VaultDoor t={t} />}
        {lit && <circle cx={DOOR.cx} cy={DOOR.cy} r={DOOR.r * 1.6} fill="#FFE7A0" opacity={0.25} />}
        <GuardPanda t={t} frame={frame} x={860} y={1430} />
        {/* floor */}
        <ellipse cx={540} cy={1700} rx={700} ry={90} fill="#1E0918" opacity={0.6} />
      </svg>
      <Lasers t={t} on={lasersOn} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- shots 5 and 6: kitchen, open fridge

const Kitchen: React.FC = () => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <rect width={1080} height={1920} fill="#F7D9D6" />
    {/* tiles */}
    {Array.from({ length: 22 }, (_, r) =>
      Array.from({ length: 12 }, (_, c) => (
        <rect key={`${r}-${c}`} x={c * 100 - (r % 2) * 50} y={560 + r * 70} width={96} height={66} rx={6} fill="#FBE6E3" />
      )),
    )}
    {/* upper cabinets */}
    <rect x={380} y={0} width={760} height={470} fill="#F2A7A3" stroke={LINE} strokeWidth={6} />
    <line x1={760} y1={0} x2={760} y2={470} stroke={LINE} strokeWidth={5} />
    <rect x={720} y={380} width={16} height={60} rx={8} fill="#E0B84C" stroke={LINE} strokeWidth={3} />
    <rect x={784} y={380} width={16} height={60} rx={8} fill="#E0B84C" stroke={LINE} strokeWidth={3} />
    <rect x={370} y={470} width={780} height={26} fill="#E8B9B4" stroke={LINE} strokeWidth={5} />
  </svg>
);

/** The open fridge at the left edge. Its front edge sits at `edgeX`, where Sam's palm rests. */
const Fridge: React.FC<{ edgeX: number; hum: number }> = ({ edgeX, hum }) => {
  const left = -40;
  const w = edgeX - left;
  const shelfY = [430, 760, 1090, 1420];
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="fridge-light" x1="0" x2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#CFEFFF" />
        </linearGradient>
      </defs>
      {/* cabinet */}
      <rect x={left} y={80} width={w + 40} height={1900} rx={30} fill="#EAF3F5" stroke={LINE} strokeWidth={8} />
      {/* lit interior */}
      <rect x={left} y={130} width={w - 20} height={1800} rx={16} fill="url(#fridge-light)" stroke={LINE} strokeWidth={5} />
      {shelfY.map((y) => (
        <g key={y}>
          <rect x={left} y={y} width={w - 20} height={16} fill="#BFE6F5" stroke={LINE} strokeWidth={4} opacity={0.9} />
        </g>
      ))}
      {/* a few things that are definitely not what she came for */}
      <g stroke={LINE} strokeWidth={4}>
        <rect x={20} y={300} width={60} height={130} rx={10} fill="white" />
        <rect x={20} y={300} width={60} height={30} fill="#6EC9FF" />
        <circle cx={130} cy={735} r={24} fill="#FFE45C" />
        <rect x={10} y={970} width={80} height={120} rx={12} fill="#F2A7A3" />
        <rect x={20} y={950} width={60} height={26} rx={6} fill="#C0393B" />
        <ellipse cx={60} cy={1400} rx={50} ry={20} fill="#B7D7A8" />
      </g>
      {/* door seal edge where her hand rests */}
      <rect x={edgeX - 34} y={80} width={52} height={1900} rx={18} fill="#F7FBFC" stroke={LINE} strokeWidth={6} />
      {/* light glow spilling out, with a slight flicker */}
      <rect x={left} y={0} width={w + 200} height={1920} fill="#DFF4FF" opacity={0.12 + hum * 0.03} />
    </svg>
  );
};

const QuestionMark: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => {
  const { fps } = useVideoConfig();
  if (t < 0) return null;
  const s = spring({ frame: Math.round(t * fps), fps, config: { damping: 7, stiffness: 160 } });
  const wob = Math.sin(t * 5) * 8;
  const out = interpolate(t, [2.6, 3.0], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: x - 90,
        top: y - 140,
        width: 180,
        height: 200,
        transform: `scale(${s * out}) rotate(${wob}deg)`,
        fontFamily: "'Arial Rounded MT Bold', sans-serif",
        fontWeight: 900,
        fontSize: 220,
        lineHeight: "200px",
        textAlign: "center",
        color: "#C0393B",
        WebkitTextStroke: `8px ${LINE}`,
      }}
    >
      ?
    </div>
  );
};

const FridgeShots: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const box = leadPoseBox("blank", KITCHEN_HEAD.x, KITCHEN_HEAD.y, KITCHEN_HEAD.band);
  const s = box.width / 1180;
  const palmX = box.left + PALM.x * s;
  // slow wildlife-lens push in on her face, then a snap zoom for "Ae secret?"
  const faceX = KITCHEN_HEAD.x;
  const faceY = KITCHEN_HEAD.y + 250;
  const push = 1 + lerp(t, SHOTS.fridge, 20.5, 0, 0.14, Easing.linear);
  const snap = interpolate(t, [MOMENTS.turn, MOMENTS.turn + 0.5], [0, 1], { ...clamp, easing: ease });
  const bump = interpolate(t, [MOMENTS.badumtss, MOMENTS.badumtss + 0.06, MOMENTS.badumtss + 0.2], [0, 0.03, 0], clamp);
  const scale = push + snap * 0.35 + bump;
  // the slow turn toward the camera: a slight head tilt and lean as she looks round
  const turn = lerp(t, MOMENTS.turn, MOMENTS.turn + 0.6, 0, 1, ease);
  const hum = Math.sin(frame * 1.7) * 0.5 + 0.5;
  // very slow blinks while she stares
  const blink = t < 20.5 ? blinkAt(frame + 40, 120, 2.2) : blinkAt(frame, 80, 1);
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: `${faceX}px ${faceY}px` }}>
      <Kitchen />
      <Fridge edgeX={palmX + 20} hum={hum} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `rotate(${turn * 3}deg) translate(${turn * -14}px,0)`,
          transformOrigin: "540px 1900px",
        }}
      >
        <Sam t={t} frame={frame} pose="blank" head={KITCHEN_HEAD} blink={blink} />
      </div>
      {/* cold fridge light washing over Sam from the left */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(90deg, rgba(190,232,255,0.55) 0%, rgba(190,232,255,0.25) 35%, rgba(190,232,255,0) 70%)",
          mixBlendMode: "screen",
        }}
      />
      <QuestionMark t={t - MOMENTS.questionMark} x={KITCHEN_HEAD.x + 120} y={KITCHEN_HEAD.y - 150} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- reel

export const FridgeSecretsReel: React.FC<LayerProps> = ({ showCaptions, stem = "mix" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const flash = interpolate(t, [SHOTS.vault, SHOTS.vault + 0.04, SHOTS.vault + 0.25], [0, 0.9, 0], clamp);
  const cutFlash = interpolate(t, [SHOTS.fridge, SHOTS.fridge + 0.02, SHOTS.fridge + 0.12], [0, 0.25, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#2A0E22", overflow: "hidden" }}>
      {t < SHOTS.vault ? (
        <RoomShots t={t} frame={frame} />
      ) : t < SHOTS.fridge ? (
        <VaultShots t={t} frame={frame} />
      ) : (
        <>
          <FridgeShots t={t} frame={frame} />
          <WhisperBubble t={t} y={180} />
        </>
      )}
      <AbsoluteFill style={{ backgroundColor: "white", opacity: Math.max(flash, cutFlash) }} />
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
          color: "#3A221C",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, color, letterSpacing: 2 }}>{line.who}</div>
        <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.2 }}>{lang === "en" ? line.en : line.text}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Subtitles alone on a transparent background, for overlaying in an editor. */
export const FridgeSecretsCaptions: React.FC<{ lang?: SubLang }> = ({ lang = "en" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <Captions t={frame / fps} lang={lang} />;
};

const Sound: React.FC<{ stem: Stem }> = ({ stem }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {plays(stem, "music") &&
        music.map(([from, to, file], i) => (
          <Sequence key={`m${i}`} from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)} layout="none">
            <Audio
              src={staticFile(`assets/audio/music/${file}.wav`)}
              volume={(f) => {
                const tt = from + f / fps;
                return lines.some((l) => tt >= l.from - 0.1 && tt < l.to + 0.1) ? 0.3 : 0.65;
              }}
            />
          </Sequence>
        ))}
      {plays(stem, "voice") && VOICE && <Audio src={staticFile(`assets/audio/${VOICE}`)} />}
      {plays(stem, "sfx") &&
        sfx.map(([time, id, vol], i) => (
          <Sequence key={`s${i}`} from={Math.round(time * fps)} layout="none">
            <Audio src={sfxFile(id)} volume={vol ?? 1} />
          </Sequence>
        ))}
    </>
  );
};
