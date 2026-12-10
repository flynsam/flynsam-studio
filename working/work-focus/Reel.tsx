import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Room } from "../../src/backgrounds/Room";
import { LeadRig } from "../../src/characters/LeadRig";
import { LeadEmotion } from "../../src/characters/lead";
import { AngerMark, Sparkles, SpeedLines } from "../../src/effects";
import { FocusMeter } from "../../src/effects/FocusMeter";
import { MusicNote, NOTE_COLORS } from "../../src/effects/MusicNote";
import { LayerProps, Stem, plays } from "../../src/lib/layers";
import { sfx as sfxFile } from "../../src/lib/sfx-library";
import { Desk, Laptop } from "../../src/props/Laptop";
import { METER, MOMENTS, REEL_SECONDS, SHOTS, VOICE, lineAt, music, sfx } from "./timeline";

/**
 * Work Focus. Script: scripts/work-focus.md. Shot list, continuity and cue sheet:
 * ./production.md. Timings: ./timeline.ts. Canvas 1080x1920, 30 fps.
 *
 * Sam's direction: no mouth or eye animation. Sam's art stays still; motion comes
 * from the camera, whole-body moves, props and effects.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

const lerp = (t: number, a: number, b: number, from: number, to: number, e = easeInOut) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

/** The medium shot: where Sam's headband sits (same in every shot, continuity D). */
const HEAD = { x: 560, y: 720, band: 520 };
/** Centre of Sam's face in the medium shot: the camera zooms about it. */
const FACE = { x: 545, y: 1000 };
/** Desk and laptop (bottom centre). */
const DESK_Y = 1760;
// rev 6 (Sam): the laptop sits to the left at an angle, so it never blocks Sam
const LAPTOP = { x: 235, y: 1775, w: 470, turn: 48 };
/** How far Sam's head drops in the faceplant (chin lands just above the desk). */
const FACEPLANT_DROP = 300;
/** The panda in the dozing pose (Sam not dropped), screen pixels: whole-panda box centre. */
const PANDA = { x: 1040, y: 1366 };
/** Zoom origin for the close-ups that keeps the panda's ears in frame. */
const PANDA_SAFE = { x: 820, y: 1050 };

/** The pose Sam dozes off in (eyes shut with LeadRig's eyelids). */
const SLEEP_POSE: LeadEmotion = "dozing";

/** How asleep Sam is in shot 05: lids 0..1 and head droop 0..1.2. */
const doze = (t: number) => {
  if (t < MOMENTS.dozeStart || t >= MOMENTS.wake || t < SHOTS[4]) return { lids: 0, droop: 0, on: 0 };
  const j = MOMENTS.nodJerk;
  let lids = lerp(t, MOMENTS.dozeStart, 20.3, 0, 1);
  let droop = lerp(t, MOMENTS.dozeStart, j, 0, 1, Easing.bezier(0.5, 0, 0.8, 1));
  if (t >= j) {
    // the classic head-jerk: snaps up, eyes half open, then sinks back deeper
    droop = t < j + 0.12 ? lerp(t, j, j + 0.12, 1, 0.25, ease) : lerp(t, j + 0.35, 21.9, 0.25, 1.2, Easing.bezier(0.5, 0, 0.7, 1));
    lids = t < j + 0.1 ? lerp(t, j, j + 0.1, 1, 0.45) : lerp(t, j + 0.4, j + 0.9, 0.45, 1);
  }
  return { lids, droop, on: lerp(t, MOMENTS.dozeStart, 20.2, 0, 1) };
};

const shotOf = (t: number) => {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++;
  return i + 1;
};

const poseAt = (t: number): LeadEmotion => {
  const s = shotOf(t);
  if (s === 1) return "determined";
  // shot 02 runs on through "no no no" (rev 4): still dancing
  if (s === 2 || s === 3) return "singing";
  if (s === 4) return "focusStrain";
  // nodding off, until "no, no" jolts Sam awake
  if (s === 5) return t < MOMENTS.wake ? SLEEP_POSE : "determined";
  // shot 06: one last weak try at focusing (rev 4: no blank stare); shot 07: asleep
  if (s === 6) return "focusStrain";
  return "dozing";
};

const meterAt = (t: number) =>
  interpolate(
    t,
    METER.map((k) => k[0]),
    METER.map((k) => k[1]),
    clamp,
  );

/** Short decaying shake starting at `at`. */
const shake = (t: number, at: number, dur: number, amp: number) => {
  if (t < at || t > at + dur) return { x: 0, y: 0 };
  const k = 1 - (t - at) / dur;
  return { x: Math.sin((t - at) * 70) * amp * k, y: Math.cos((t - at) * 55) * amp * 0.5 * k };
};

/** The bounce for the sung beats: a hop that lands on each syllable. */
const beatHop = (t: number) => {
  const beats = MOMENTS.beats;
  let last = -1;
  for (const b of beats) if (t >= b) last = b;
  if (last < 0 || t > beats[beats.length - 1] + 0.4) return 0;
  const p = (t - last) / 0.33;
  return Math.max(0, Math.sin(Math.min(1, p) * Math.PI));
};

// ---------------------------------------------------------------- camera

const camera = (t: number) => {
  // shot 01: slow confident push-in
  let scale = lerp(t, 0, 3.9, 1, 1.06);
  let rot = 0;
  let dx = 0;
  let dy = 0;
  // zoom about the face early on; from shot 04 about a point between Sam and the panda,
  // so the panda (ears included) stays in frame in the close-ups
  let ox = FACE.x;
  let oy = FACE.y;
  if (t >= SHOTS[1]) scale = 1.06;
  // shot 02: gentle side-to-side sway with the singing
  if (t >= SHOTS[1] && t < SHOTS[2]) {
    const amt = lerp(t, 4.1, 4.6, 0, 1);
    rot = Math.sin((t - 4.14) * (Math.PI / 0.66)) * 1.6 * amt;
    dx = Math.sin((t - 4.14) * (Math.PI / 0.66)) * 10 * amt;
    // the singing pose's dancing panda sits further right: frame a touch wider and left
    scale = 1.0;
    dx -= 95;
  }
  // shot 03: a little shake on every "no"
  if (t >= SHOTS[2] && t < SHOTS[3]) {
    for (const n of MOMENTS.noes) {
      const s = shake(t, n, 0.25, 10);
      dx += s.x;
      dy += s.y;
    }
  }
  // shot 04: a punch-in step on every "focus"
  if (t >= SHOTS[3]) {
    const steps = [1.12, 1.22, 1.32, 1.42];
    scale = 1.06;
    ox = PANDA_SAFE.x;
    oy = PANDA_SAFE.y;
    MOMENTS.focus.forEach((f, i) => {
      if (t >= f - 0.04) scale = lerp(t, f - 0.04, f + 0.1, i === 0 ? 1.06 : steps[i - 1], steps[i], ease);
    });
    for (const f of MOMENTS.focus) {
      const s = shake(t, f, 0.18, 7);
      dx += s.x;
      dy += s.y;
    }
  }
  // shot 05: the camera sinks a little with Sam's head, shakes on the wake-up
  if (t >= SHOTS[4] && t < SHOTS[5]) {
    const d = doze(t);
    // rev 4: pull out wide to show the room while Sam dozes, punch back in on the wake-up
    const out = lerp(t, SHOTS[4], SHOTS[4] + 0.9, 0, 1, ease);
    const back = lerp(t, MOMENTS.wake, MOMENTS.wake + 0.12, 0, 1, ease);
    scale = interpolate(out * (1 - back), [0, 1], [1.42, 1.0]);
    dy = d.droop * 18;
    rot = -d.droop * 0.8;
    for (const n of MOMENTS.noNo) {
      const s = shake(t, n, 0.25, n === MOMENTS.noNo[0] ? 18 : 12);
      dx += s.x;
      dy += s.y;
    }
  }
  // shot 06: slow push in while Sam weakly tries to focus again
  if (t >= SHOTS[5]) {
    const p = Easing.bezier(0.45, 0, 0.3, 1)(Math.min(1, Math.max(0, (t - SHOTS[5]) / (26.4 - SHOTS[5]))));
    scale = interpolate(p, [0, 1], [1.42, 1.85]);
    ox = interpolate(p, [0, 1], [PANDA_SAFE.x, 700]);
    oy = interpolate(p, [0, 1], [PANDA_SAFE.y, FACE.y]);
  }
  // shot 07: snap back out to the wide shot for the faceplant
  if (t >= SHOTS[6]) {
    scale = lerp(t, SHOTS[6], SHOTS[6] + 0.18, 1.85, 1.0, ease);
    ox = 540;
    oy = 1100;
    const s = shake(t, MOMENTS.faceplant, 0.3, 14);
    dx += s.x;
    dy += s.y;
  }
  return { scale, rot, dx, dy, ox, oy };
};

// ---------------------------------------------------------------- layers

const Svg: React.FC<{ children: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", opacity }}>
    {children}
  </svg>
);

/** Sam, completely still apart from whole-body moves. */
const Sam: React.FC<{ t: number }> = ({ t }) => {
  const pose = poseAt(t);
  let dy = 0;
  let rot = 0;
  let dx = 0;
  // breathing-sized idle so the frame is never dead
  dy += Math.sin(t * 2.2) * 3;
  // shot 01: small confident nod-bounce on "sit down" and "work"
  if (t < SHOTS[1]) dy -= Math.max(0, Math.sin(lerp(t, 1.84, 2.2, 0, 1) * Math.PI)) * 10;
  // shot 02: hop on every sung syllable, lean side to side
  if (t >= SHOTS[1] && t < SHOTS[2]) {
    dy -= beatHop(t) * 26;
    rot = Math.sin((t - 4.14) * (Math.PI / 0.66)) * 3.2 * lerp(t, 4.1, 4.5, 0, 1);
  }
  // shot 03: a head-shake of the whole body on each "no"
  if (t >= SHOTS[2] && t < SHOTS[3]) {
    for (const n of MOMENTS.noes) {
      if (t >= n && t < n + 0.32) {
        const p = (t - n) / 0.32;
        dx += Math.sin(p * Math.PI * 2) * 20 * (1 - p);
        rot += Math.sin(p * Math.PI * 2) * 2.2 * (1 - p);
      }
    }
  }
  // shot 04: a firm little "nod" on each focus
  if (t >= SHOTS[3] && t < SHOTS[4]) {
    for (const f of MOMENTS.focus) dy += Math.max(0, Math.sin(lerp(t, f, f + 0.22, 0, 1) * Math.PI)) * 12;
  }
  let lids = 0;
  // shot 05: head droops (whole body tilts toward the panda), jerks up once, then a jolt awake
  if (t >= SHOTS[4] && t < SHOTS[5]) {
    const d = doze(t);
    rot = -d.droop * 5;
    dy += d.droop * 46;
    dx -= d.droop * 14;
    const w = MOMENTS.wake;
    if (t >= w && t < w + 0.3) dy -= Math.sin(((t - w) / 0.3) * Math.PI) * 34;
  }
  // shot 06: the slow sag of a brain switching off
  if (t >= SHOTS[5]) dy += lerp(t, 23.5, 26.5, 0, 14);
  // shot 07: eyes shut, then the head drops onto the desk behind the laptop.
  // Shot 08 keeps this final state (continuity): the panda is as low as Sam's slump puts it.
  if (t >= SHOTS[6]) {
    const f = MOMENTS.faceplant;
    const fall = lerp(t, f - 0.22, f, 0, 1, Easing.bezier(0.5, 0, 1, 0.6));
    const bounce = t > f ? Math.sin(Math.min(1, (t - f) / 0.25) * Math.PI) * -18 : 0;
    dy += fall * FACEPLANT_DROP + bounce;
    rot -= fall * 3;
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, transformOrigin: "540px 1920px" }}>
      <LeadRig pose={pose} anchorX={HEAD.x} anchorY={HEAD.y} headbandPx={HEAD.band} blink={lids} />
    </AbsoluteFill>
  );
};

type Note = { x: number; y: number; size: number; color: string; double: boolean; seed: number };

/** Notes that pour out of the laptop in shot 02 (one per sung syllable). */
const SONG_NOTES: (Note & { at: number })[] = MOMENTS.beats.map((b, i) => {
  const side = i % 2 === 0 ? -1 : 1;
  const ring = 1 + (i % 3) * 0.35;
  let y = 1380 - ((i * 131) % 900);
  // the right side belongs to the dancing panda: its notes float higher up
  if (side > 0 && y > 560) y = 560 - (y - 560) * 0.45;
  let x = 540 + side * (300 + ((i * 97) % 170)) * (0.85 + (ring - 1) * 0.25);
  // keep Sam's face clear
  if (side < 0 && y > 640 && y < 1260) x = Math.min(x, 250);
  return {
    at: b,
    x,
    y,
    size: 115 + ((i * 37) % 50),
    color: NOTE_COLORS[i % NOTE_COLORS.length],
    double: i % 3 === 1,
    seed: i * 1.7,
  };
});

const SongNotes: React.FC<{ t: number }> = ({ t }) => {
  if (t < MOMENTS.beats[0] || t >= MOMENTS.notesPop + 0.35) return null;
  const freeze = MOMENTS.notesPop - 0.05;
  return (
    <Svg>
      {SONG_NOTES.map((n, i) => {
        if (t < n.at) return null;
        // after the first 14 beats only every other beat makes a note
        if (i >= 14 && i % 2 === 1) return null;
        const late = false;
        // the late note stops bobbing only after the second "no"
        const stopAt = freeze;
        const tt = Math.min(t, stopAt);
        const fly = lerp(tt, n.at, n.at + 0.45, 0, 1, ease);
        const x = interpolate(fly, [0, 1], [LAPTOP.x + 60, n.x]);
        const y = interpolate(fly, [0, 1], [LAPTOP.y - 320, n.y]);
        const bob = Math.sin((tt - n.at) * 9 + n.seed) * 14 * fly;
        const rot = Math.sin((tt - n.at) * 6 + n.seed) * 14;
        // each note lives about 2.6 s, then pops, so the frame never clutters; all pop at notesPop
        const life = n.at + 2.6;
        const popAt = Math.min(life, MOMENTS.notesPop + (i % 4) * 0.03);
        const pop = lerp(t, popAt, popAt + 0.2, 0, 1, ease);
        // the late note gets a tiny guilty shiver when it finally stops
        const shiver = late && t > stopAt && t < stopAt + 0.25 ? Math.sin((t - stopAt) * 90) * 5 : 0;
        return (
          <MusicNote
            key={i}
            x={x + shiver}
            y={y + bob}
            size={n.size * fly}
            color={n.color}
            double={n.double}
            rot={rot}
            pop={pop}
          />
        );
      })}
    </Svg>
  );
};

/** Warm "party" light in shot 02, pulsing on the beat. */
const PartyLight: React.FC<{ t: number }> = ({ t }) => {
  const on2 = t >= SHOTS[1] && t < SHOTS[2] ? lerp(t, 4.1, 4.8, 0, 1) : 0;
  const amt = on2;
  if (amt <= 0) return null;
  const pulse = 0.6 + 0.4 * beatHop(t);
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "rgba(255,150,120,0.10)", opacity: amt }} />
      <AbsoluteFill
        style={{
          opacity: amt * pulse,
          background:
            "radial-gradient(circle at 18% 12%, rgba(255,224,138,0.45), rgba(255,224,138,0) 28%), radial-gradient(circle at 82% 10%, rgba(185,228,255,0.45), rgba(185,228,255,0) 28%), radial-gradient(circle at 50% 4%, rgba(255,179,193,0.5), rgba(255,179,193,0) 30%)",
        }}
      />
    </>
  );
};

/** Vignette that closes in through the "focus" chant and the zone-out. */
const Vignette: React.FC<{ t: number }> = ({ t }) => {
  const v = Math.max(lerp(t, 11.8, 18.0, 0, 0.55), t >= SHOTS[5] ? lerp(t, 22.9, 26.4, 0.55, 0.85) : 0) *
    (t >= SHOTS[4] && t < SHOTS[5] ? lerp(t, 19.4, 20.5, 1, 0.6) : 1);
  if (v <= 0) return null;
  return (
    <AbsoluteFill
      style={{
        opacity: v,
        background: "radial-gradient(ellipse at 50% 48%, rgba(40,10,30,0) 42%, rgba(40,10,30,0.6) 100%)",
      }}
    />
  );
};

/** Floating "z"s while Sam dozes (cut dead on the wake-up). */
const Zzz: React.FC<{ t: number }> = ({ t }) => {
  if (t < 19.8 || t >= MOMENTS.wake) return null;
  const zs = [19.8, 20.25, 21.0, 21.4, 21.8];
  return (
    <Svg>
      {zs.map((z, i) => {
        if (t < z) return null;
        // the head-jerk pops the first two
        if (z < MOMENTS.nodJerk && t >= MOMENTS.nodJerk) return null;
        const p = (t - z) / 1.6;
        if (p >= 1) return null;
        const x = 760 + p * 90 + Math.sin(p * 8 + i) * 14;
        const y = 650 - p * 200;
        const size = 95 + i * 8 + p * 45;
        return (
          <text
            key={z}
            x={x}
            y={y}
            fontSize={size}
            fontWeight={900}
            fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
            fill="#9FD8FF"
            stroke="#3A221C"
            strokeWidth={5}
            paintOrder="stroke"
            opacity={Math.min(1, p * 5) * (1 - p)}
            transform={`rotate(-12 ${x} ${y})`}
          >
            z
          </text>
        );
      })}
    </Svg>
  );
};

/** Shot 07: z's rise from behind the laptop after the faceplant. */
const EndZzz: React.FC<{ t: number }> = ({ t }) => {
  const start = MOMENTS.faceplant + 0.35;
  if (t < start) return null;
  return (
    <Svg>
      {[0, 0.45, 0.9, 1.35].map((d, i) => {
        if (t < start + d) return null;
        const p = Math.min(1, (t - start - d) / 1.5);
        const x = 640 + i * 25 + p * 110 + Math.sin(p * 7 + i) * 14;
        const y = 1020 - p * 330;
        return (
          <text
            key={d}
            x={x}
            y={y}
            fontSize={90 + i * 10 + p * 40}
            fontWeight={900}
            fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
            fill="#9FD8FF"
            stroke="#3A221C"
            strokeWidth={5}
            paintOrder="stroke"
            opacity={Math.min(1, p * 5) * (1 - p * 0.7)}
            transform={`rotate(-12 ${x} ${y})`}
          >
            z
          </text>
        );
      })}
    </Svg>
  );
};

/** The room dims to a sleepy blue while Sam dozes. */
const SleepDim: React.FC<{ t: number }> = ({ t }) => {
  const d = doze(t);
  if (d.on <= 0) return null;
  return <AbsoluteFill style={{ backgroundColor: "rgba(40,40,110,0.22)", opacity: d.on }} />;
};

const Flash: React.FC<{ t: number; at: number; peak?: number }> = ({ t, at, peak = 0.35 }) => {
  if (t < at || t > at + 0.2) return null;
  return <AbsoluteFill style={{ backgroundColor: "white", opacity: peak * (1 - (t - at) / 0.2) }} />;
};

// ---------------------------------------------------------------- reel

/** The laptop, turned in real perspective so its screen faces Sam (to the right). */
const LaptopTurned: React.FC<{ glow: number; shine: number; jolt: number }> = ({ glow, shine, jolt }) => (
  <AbsoluteFill
    style={{
      transform: `perspective(1400px) rotateY(${LAPTOP.turn}deg)`,
      transformOrigin: `${LAPTOP.x}px ${LAPTOP.y}px`,
    }}
  >
    <Svg>
      <Laptop x={LAPTOP.x} y={LAPTOP.y + jolt} w={LAPTOP.w} glow={glow} shine={shine} />
    </Svg>
  </AbsoluteFill>
);

/** Shot 08: the panda, whole and centred, with a slow push in. */
const PandaShot: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const s = lerp(t, SHOTS[7], REEL_SECONDS, 1.75, 1.95, Easing.linear);
  // the panda after the slump: Sam's body dropped FACEPLANT_DROP (+14 sag) and tilted 3 deg left
  // about (540, 1920); frame the part above the desk, a little low in the frame for continuity
  const th = (-3 * Math.PI) / 180;
  const rx = PANDA.x - 540;
  const ry = PANDA.y - 1920;
  const px = 540 + rx * Math.cos(th) - ry * Math.sin(th);
  const pTop = 1920 + rx * Math.sin(th) + ry * Math.cos(th) + FACEPLANT_DROP + 14 - 250;
  const py = (pTop + DESK_Y) / 2;
  const cam = `translate(${540 - px}px, ${1020 - py}px) scale(${s})`;
  return (
    <AbsoluteFill>
      {/* the room gets its own framing so the wall fills the frame behind the panda */}
      <AbsoluteFill style={{ transform: `scale(1.9)`, transformOrigin: "880px 1250px", filter: "blur(3px)" }}>
        <Room frame={frame} />
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: cam, transformOrigin: `${px}px ${py}px` }}>
        <Sam t={t} />
        <Svg>
          <Desk y={DESK_Y} />
        </Svg>
        <LaptopTurned glow={0.6} shine={0} jolt={0} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(40,10,30,0) 50%, rgba(40,10,30,0.35) 100%)" }}
      />
    </AbsoluteFill>
  );
};

const Picture: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  if (t >= SHOTS[7]) return <PandaShot t={t} frame={frame} />;
  const cam = camera(t);
  const shine = t >= MOMENTS.shine ? lerp(t, MOMENTS.shine, MOMENTS.shine + 0.7, 0, 1, Easing.linear) : 0;
  const glow = 0.6 + (t >= SHOTS[1] && t < SHOTS[2] ? 0.4 * beatHop(t) : 0);
  // the zone-out drains a little colour
  const grey = t >= SHOTS[5] ? lerp(t, 23.0, 26.4, 0, 0.35) : 0;
  return (
    <AbsoluteFill style={{ filter: `grayscale(${grey})` }}>
      <AbsoluteFill
        style={{
          transform: `translate(${cam.dx}px, ${cam.dy}px) rotate(${cam.rot}deg) scale(${cam.scale})`,
          transformOrigin: `${cam.ox}px ${cam.oy}px`,
        }}
      >
        <Room frame={frame} />
        <Sam t={t} />
        <Svg>
          <Desk y={DESK_Y} />
        </Svg>
        <LaptopTurned glow={glow} shine={shine} jolt={(t > MOMENTS.faceplant && t < MOMENTS.faceplant + 0.2 ? Math.sin(((t - MOMENTS.faceplant) / 0.2) * Math.PI) * 10 : 0)} />
        <SongNotes t={t} />
        <Zzz t={t} />
        <EndZzz t={t} />
      </AbsoluteFill>
      <PartyLight t={t} />
      <Vignette t={t} />
      {/* shot 01: the meter is full and sparkly */}
      {t >= 0.3 && t < 2.2 && <Sparkles f={frame - 9} points={[[90, 150], [400, 200], [260, 320]]} size={36} />}
      {/* speed-line ring on each "focus" */}
      {MOMENTS.focus.map((f) =>
        t >= f && t < f + 0.35 ? <SpeedLines key={f} f={frame} cx={FACE.x} cy={FACE.y} opacity={0.55 * (1 - (t - f) / 0.35)} /> : null,
      )}
      {MOMENTS.focus.map((f) => (
        <Flash key={f} t={t} at={f} peak={0.18} />
      ))}
      {/* anger marks */}
      {t >= MOMENTS.noNo[0] && t < SHOTS[5] && <AngerMark f={Math.round((t - MOMENTS.noNo[0]) * fps)} x={780} y={560} size={100} />}
      {/* the FOCUS meter: screen space, top left */}
      <SleepDim t={t} />
      <Flash t={t} at={MOMENTS.wake} peak={0.3} />
      {(
        <Svg>
          <FocusMeter
            x={56}
            y={130}
            level={meterAt(t)}
            t={t}
            flicker={t >= 25.4 && t < MOMENTS.meterDies + 0.4 ? 1 : 0}
          />
        </Svg>
      )}
    </AbsoluteFill>
  );
};

export const WorkFocusReel: React.FC<LayerProps> = ({ showCaptions, stem = "mix" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#F7D9D6", overflow: "hidden" }}>
      <Picture t={t} frame={frame} fps={fps} />
      {showCaptions && <Captions t={t} />}
      <Sound stem={stem} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- captions + sound

export type SubLang = "en" | "te";

/** Subtitles. This reel is spoken in English, so both languages show the English line. */
export const Captions: React.FC<{ t: number; lang?: SubLang }> = ({ t }) => {
  const line = lineAt(t);
  if (!line) return null;
  const pop = interpolate(t - line.from, [0, 0.12], [0.85, 1], clamp);
  const color = "#C0393B";
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 330 }}>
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
        <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.2 }}>{line.en}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Subtitles alone on a transparent background, for overlaying in an editor. */
export const WorkFocusCaptions: React.FC<{ lang?: SubLang }> = ({ lang = "en" }) => {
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
                return vol * fin * fout;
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

export { REEL_SECONDS };
