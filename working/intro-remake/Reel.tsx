import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Room } from "../../src/backgrounds/Room";
import { LeadEmotion, leadPose } from "../../src/characters/lead";
import { LeadRig } from "../../src/characters/LeadRig";
import { Spider } from "../../src/characters/Spider";
import { AngerMark, DustCloud, Flames, Heart, Impact, LensCrack, Sparkles, SpeedLines, Star4 } from "../../src/effects";
import { LayerProps, Stem, plays } from "../../src/lib/layers";
import { sfx as sfxFile } from "../../src/lib/sfx-library";
import { PrincessSwitch } from "../../src/props/PrincessSwitch";
import {
  MOMENTS as M,
  REEL_SECONDS,
  SHOTS,
  VOICE,
  at,
  lineAt,
  music,
  samPoses,
  sfx,
  since,
  spiderExpressions,
} from "./timeline";

/**
 * Channel intro, remake ("Princess Mode OFF"). Script: scripts/intro-remake.md.
 * Shot list, continuity and cue sheet: ./production.md. Timings: ./timeline.ts.
 * Canvas 1080x1920, 30 fps.
 *
 * Sam's standing direction: no mouth or eye animation on the characters. Motion comes
 * from the camera, whole-body moves, props and effects.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const lerp = (t: number, a: number, b: number, from: number, to: number, e = easeInOut) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

/** Where Sam's headband sits in every shot (continuity D, same as Work Focus). */
const HEAD = { x: 560, y: 720, band: 520 };
/** Zoom origin between Sam and the panda: the panda's ears stay in frame. */
const PANDA_SAFE = { x: 820, y: 1050 };
/** Punch-in origin for the panda close-up: right edge stays put, so the ears never crop. */
const PANDA_CLOSE = { x: 1040, y: 1150 };
/** Above the panda's head (heart pop). */
const PANDA_TOP = { x: 930, y: 1010 };
/** Sam's temple, viewer's left (anger mark). */
const TEMPLE = { x: 330, y: 900 };
/** The Spider's spot: viewer's left of Sam's head. */
const SPIDER_HOME = { x: 230, y: 640, size: 300 };
/** The PrincessSwitch: viewer's left, low. */
const SWITCH = { x: 215, y: 1330 };

// ---------------------------------------------------------------- camera

/** [time, scale, origin x, origin y]. Two keys at the same time = a hard cut. */
type Key = [number, number, number, number];
const CAM: Key[] = [
  [0, 1.0, 540, 1000],
  [SHOTS[1], 1.05, 540, 1000],
  [SHOTS[1], 1.0, 540, 1000],
  [M.idigo - 0.15, 1.0, PANDA_CLOSE.x, PANDA_CLOSE.y],
  [M.idigo, 1.35, PANDA_CLOSE.x, PANDA_CLOSE.y],
  [M.scratch, 1.37, PANDA_CLOSE.x, PANDA_CLOSE.y],
  [M.scratch, 1.0, 540, 1000],
  [M.rollEyes - 0.15, 1.0, 700, 760],
  [M.rollEyes, 1.1, 700, 760],
  [SHOTS[3], 1.1, 700, 760],
  [SHOTS[3], 1.0, PANDA_SAFE.x, PANDA_SAFE.y],
  [SHOTS[3] + 0.15, 1.25, PANDA_SAFE.x, PANDA_SAFE.y],
  [M.swingOut, 1.25, PANDA_SAFE.x, PANDA_SAFE.y],
  [M.swingOut + 0.6, 1.0, 540, 1000],
  [SHOTS[4], 1.0, 600, 1000],
  [SHOTS[5], 1.1, 600, 1000],
  [M.teary, 1.1, PANDA_SAFE.x, PANDA_SAFE.y],
  [M.snap, 1.22, PANDA_SAFE.x, PANDA_SAFE.y],
  [M.snap, 1.0, 540, 1000],
  [SHOTS[8], 1.0, PANDA_SAFE.x, PANDA_SAFE.y],
  [M.off - 0.05, 1.18, PANDA_SAFE.x, PANDA_SAFE.y],
  [M.lunge, 1.26, PANDA_SAFE.x, PANDA_SAFE.y],
  [M.lunge, 1.0, 540, 1000],
  [REEL_SECONDS, 1.0, 540, 1000],
];

const camera = (t: number) => {
  let i = 0;
  while (i < CAM.length - 1 && t >= CAM[i + 1][0]) i++;
  const a = CAM[i];
  const b = CAM[Math.min(i + 1, CAM.length - 1)];
  const p = b[0] === a[0] ? 1 : ease(Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))));
  return { s: a[1] + (b[1] - a[1]) * p, ox: a[2] + (b[2] - a[2]) * p, oy: a[3] + (b[3] - a[3]) * p };
};

/** Short decaying shake starting at `at`. */
const shake = (t: number, start: number, dur: number, amp: number) => {
  if (t < start || t > start + dur) return { x: 0, y: 0 };
  const k = 1 - (t - start) / dur;
  return { x: Math.sin((t - start) * 70) * amp * k, y: Math.cos((t - start) * 55) * amp * 0.5 * k };
};

/** The fight flurry: 0 or 1, flipping every 4 frames. */
const flurryBeat = (t: number) => Math.floor((t - M.lunge) * 30) % 8 < 4;

// ---------------------------------------------------------------- layers

const Svg: React.FC<{ children: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", opacity }}>
    {children}
  </svg>
);

const Sam: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  if (t >= M.cloud) return null; // swallowed by the dust cloud
  let pose: LeadEmotion = at(samPoses, t);
  const age = since(samPoses, t);
  let x = 0;
  let y = 0;
  let rot = 0;
  // spring up into frame
  const enter = spring({ frame: frame - Math.round(M.popUp * fps), fps, config: { damping: 10, stiffness: 140 } });
  y += (1 - enter) * 1300;
  // squash-and-stretch settle on every pose change
  let sy = 1 + 0.04 * Math.exp(-age * 9) * Math.cos(age * 28);
  const sx = 2 - sy;
  // breathing-sized idle
  y += Math.sin(t * 2.2) * 3;
  // 01: happy bob on "princess"
  y -= Math.max(0, Math.sin(lerp(t, M.princessBob, M.princessBob + 0.35, 0, 1) * Math.PI)) * 18;
  // 02: little hop with the heart
  y -= Math.max(0, Math.sin(lerp(t, M.idigo, M.idigo + 0.3, 0, 1) * Math.PI)) * 22;
  // 03: startled jolt when the spider drops
  if (t >= M.scratch) y -= 26 * Math.exp(-(t - M.scratch) * 7);
  // 04: shoo, a lean toward the spider (screen left) with a flick
  if (t >= SHOTS[3] && t < SHOTS[4]) {
    const lean = lerp(t, M.poRa - 0.15, M.poRa + 0.05, 0, 1, ease) * (1 - lerp(t, M.poRa + 0.35, M.poRa + 0.8, 0, 1));
    x -= lean * 50;
    rot -= lean * 4;
  }
  // 05: "ahem", a shoulder shrug-settle, then a bob on "cute little princess"
  y -= Math.max(0, Math.sin(lerp(t, M.ahem, M.ahem + 0.3, 0, 1) * Math.PI)) * 16;
  y -= Math.max(0, Math.sin(lerp(t, M.princessBob2, M.princessBob2 + 0.35, 0, 1) * Math.PI)) * 14;
  // 06: tiny tremble while teary
  if (t >= M.teary && t < M.snap) x += Math.sin(frame * 2.6) * 2.5;
  // 07: furious shake on the snap
  const sn = shake(t, M.snap, 0.6, 12);
  x += sn.x;
  y += sn.y;
  // 07-08: seething tremble
  if (t >= M.snap && t < SHOTS[8]) x += Math.sin(frame * 3.1) * 1.5;
  // 09: knuckle-crack jolts on "OFF"
  for (const k of [M.off, M.off + 0.1, M.off + 0.18]) y += interpolate(t, [k, k + 0.04, k + 0.12], [0, 10, 0], clamp);
  // 10: lunge toward the spider, flurry of punches (hard pose cuts on purpose)
  if (t >= M.lunge) {
    const l = lerp(t, M.lunge, M.lunge + 0.18, 0, 1, ease);
    x -= l * 90;
    rot -= l * 3;
    const hit = flurryBeat(t);
    pose = hit ? "boxing" : "determined";
    sy *= hit ? 1.06 : 1;
    x -= hit ? 30 : 0;
  }
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${sx}, ${sy})`,
        transformOrigin: "540px 1920px",
      }}
    >
      <LeadRig pose={pose} anchorX={HEAD.x} anchorY={HEAD.y} headbandPx={HEAD.band} />
    </AbsoluteFill>
  );
};

/** The Spider on its silk thread. Still face (expressions only), like Sam. */
const SpiderOnThread: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  if (t < M.scratch) return null;
  if (t >= M.swingOut + 0.75 && t < M.swingIn) return null;
  if (t >= M.cloud) return null;
  const expr = at(spiderExpressions, t);
  let { x, y, size } = SPIDER_HOME;
  let rot = Math.sin(t * 1.6) * 6; // gentle dangle
  let flip = 0; // 180 = upside down
  // 03: zip down and bounce
  const drop = spring({ frame: frame - Math.round((M.scratch + 0.1) * fps), fps, config: { damping: 8, stiffness: 120 } });
  y = -400 + (SPIDER_HOME.y + 400) * drop;
  // 03: eye-roll beat, a smug little twirl
  rot += Math.sin(lerp(t, M.rollEyes, M.rollEyes + 0.5, 0, 1) * Math.PI) * 10;
  // 04: swept off by the shoo, pendulum out to screen left
  if (t >= M.swingOut && t < M.swingIn) {
    const p = interpolate(t, [M.swingOut, M.swingOut + 0.7], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    x -= p * 700;
    y -= p * 260;
    rot -= p * 70;
  }
  // 06: swings back in upside down from the left, mocking sway
  if (t >= M.swingIn) {
    const p = interpolate(t, [M.swingIn, M.swingIn + 0.55], [0, 1], { ...clamp, easing: ease });
    x = -500 + (SPIDER_HOME.x + 500) * p;
    y = 300 + (SPIDER_HOME.y - 300) * p;
    rot = (1 - p) * 60 + Math.sin(t * 5) * (t < M.teary ? 12 : 4);
    flip = t < M.snap ? 180 : interpolate(t, [M.snap, M.snap + 0.3], [180, 360], clamp);
  }
  // 08: laughing, rocking, swinging toward camera
  if (t >= M.taunt) {
    const p = interpolate(t, [M.taunt, M.taunt + 0.8, SHOTS[8] - 0.2, SHOTS[8] + 0.2], [0, 1, 1, 0], { ...clamp, easing: easeInOut });
    size *= 1 + 0.5 * p;
    x += 90 * p;
    y += 220 * p;
    rot += Math.sin(frame * 0.6) * 8 * p;
  }
  // 09: jolts on "OFF"
  if (t >= M.off) {
    const s = shake(t, M.off, 0.4, 14);
    x += s.x;
    y += s.y;
  }
  // 10: getting punched
  if (t >= M.lunge) {
    const hit = flurryBeat(t);
    x -= hit ? 40 : 0;
    rot += hit ? -18 : 8;
  }
  const body = y - size * 0.4;
  return (
    <Svg>
      <g transform={`rotate(${rot} ${x} -40)`}>
        <line x1={x} y1={-40} x2={x} y2={body + (flip > 90 && flip < 270 ? size * 0.75 : 0)} stroke="#FFFFFF" strokeWidth={4} opacity={0.9} />
        <foreignObject x={x - size / 2} y={y - size / 2} width={size} height={size} style={{ overflow: "visible" }}>
          <div style={{ transform: `rotate(${flip}deg)`, width: size, height: size }}>
            <Spider expression={expr} t={frame} size={size} look={0.6} />
          </div>
        </foreignObject>
      </g>
    </Svg>
  );
};

/** 10-11: the brawl inside a dust cloud. `f` = frames since it started. */
const Brawl: React.FC<{ f: number; muffled: boolean }> = ({ f, muffled }) => {
  const words = ["POW!", "BAM!", "WHAM!", "THWACK!"];
  const pops = Array.from({ length: 30 }, (_, i) => {
    const seed = Math.sin(i * 33.7) * 1000;
    const r = seed - Math.floor(seed);
    return { start: i * 6, x: 260 + r * 520, y: 860 + ((i * 97) % 420), rot: (r - 0.5) * 40, word: words[i % 4] };
  });
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: "scale(1.4)", transformOrigin: "520px 1120px" }}>
        <DustCloud f={f} cx={520} cy={1120}>
          {[0, 1, 2, 3].map((i) => {
            const a = f * 0.3 + i * 1.6;
            const px = 520 + Math.cos(a) * 280;
            const py = 1120 + Math.sin(a) * 200;
            return (
              <line key={i} x1={px} y1={py} x2={px + Math.cos(a) * 140} y2={py + Math.sin(a) * 140} stroke="#4A4550" strokeWidth={14} strokeLinecap="round" />
            );
          })}
          {[0, 1, 2].map((i) => (
            <Star4 key={i} x={520 + Math.cos(f * 0.25 + i * 2.1) * 200} y={1100 + Math.sin(f * 0.25 + i * 2.1) * 120} r={40} rot={f * 10} />
          ))}
        </DustCloud>
      </div>
      {/* Sam pops out of the cloud now and then */}
      <div
        style={{
          position: "absolute",
          left: 260,
          top: 620,
          width: 440,
          height: 440,
          overflow: "hidden",
          borderRadius: "50%",
          transform: `translateY(${Math.max(0, Math.sin(f / 4)) * -50}px)`,
          opacity: Math.sin(f / 4) > 0.2 ? 1 : 0,
        }}
      >
        <Img src={leadPose("boxing")} style={{ position: "absolute", width: 600, left: -70, top: -10 }} />
      </div>
      {/* the spider pops out the other side, dizzy */}
      <div style={{ position: "absolute", left: 640, top: 1260, opacity: Math.sin(f / 5 + 2) > 0.3 ? 1 : 0 }}>
        <Spider expression="dizzy" t={f} size={220} />
      </div>
      {!muffled &&
        pops.map((p, i) =>
          f >= p.start && f < p.start + 18 ? <Impact key={i} f={f - p.start} x={p.x} y={p.y} word={p.word} rot={p.rot} /> : null,
        )}
    </>
  );
};

const SPARKLE_POINTS: [number, number][] = [
  [200, 860],
  [880, 820],
  [150, 1180],
  [960, 1140],
  [560, 420],
  [330, 560],
];

const sparklesOn = (t: number) =>
  (t >= M.popUp + 0.2 && t < M.scratch) || (t >= M.ahem - 0.1 && t < M.swingIn + 0.3);

const World: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const cam = camera(t);
  let dx = 0;
  let dy = 0;
  for (const [s, d, a] of [
    [M.scratch, 0.25, 10],
    [M.snap, 0.6, 22],
    [M.off, 0.5, 20],
  ] as const) {
    const k = shake(t, s, d, a);
    dx += k.x;
    dy += k.y;
  }
  // 10: the camera gets punched toward you on every hit
  let punch = 1;
  if (t >= M.lunge && t < M.lensHit) {
    punch = flurryBeat(t) ? 1.07 : 1;
    const k = shake(t, M.lunge, M.lensHit - M.lunge, 10);
    dx += k.x;
    dy += k.y;
  }
  const flames =
    t >= M.snap && t < M.lunge
      ? interpolate(t, [M.snap, M.snap + 0.25, M.taunt, M.taunt + 0.4, SHOTS[8], M.off, M.off + 0.15], [0, 1, 1, 0.45, 0.45, 0.45, 1], clamp)
      : t >= M.lunge && t < M.cloud
        ? 1
        : 0;
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${dx}px, ${dy}px) scale(${cam.s * punch})`,
        transformOrigin: `${cam.ox}px ${cam.oy}px`,
      }}
    >
      <Room frame={frame} />
      {/* fairy lights go out on "OFF" (dim the top band of the room) */}
      {t >= M.off && (
        <AbsoluteFill
          style={{
            opacity: lerp(t, M.off, M.off + 0.1, 0, 1, Easing.linear) * (t < M.off + 0.3 ? (Math.floor(t * 30) % 2 ? 1 : 0.4) : 1),
            background: "linear-gradient(rgba(60,20,40,0.45), rgba(60,20,40,0) 22%)",
          }}
        />
      )}
      {flames > 0 && <Flames f={frame} opacity={flames} />}
      <Sam t={t} frame={frame} fps={fps} />
      {sparklesOn(t) && <Sparkles f={frame} points={SPARKLE_POINTS} />}
      {t >= M.idigo && t < M.idigo + 2 && <Heart f={frame - Math.round(M.idigo * fps)} x={PANDA_TOP.x} y={PANDA_TOP.y} />}
      {t >= SHOTS[3] && t < SHOTS[4] && <AngerMark f={frame - Math.round(SHOTS[3] * fps)} x={TEMPLE.x} y={TEMPLE.y} />}
      {t >= M.snap && t < M.lunge && <AngerMark f={frame - Math.round(M.snap * fps)} x={TEMPLE.x} y={TEMPLE.y} />}
      <SpiderOnThread t={t} frame={frame} fps={fps} />
      {t >= M.lunge && t < M.cloud && (
        <Impact f={Math.floor((t - M.lunge) * 30) % 8} x={200 + (Math.floor((t - M.lunge) * 30 / 8) % 2) * 80} y={600} word={Math.floor((t - M.lunge) * 30 / 8) % 2 ? "BAM!" : "POW!"} />
      )}
      {t >= M.cloud && <Brawl f={frame - Math.round(M.cloud * fps)} muffled={t >= M.landed + 0.4} />}
    </AbsoluteFill>
  );
};

/** 09: the PrincessSwitch pops up on "Princess mode..." and flips OFF. */
const SwitchLayer: React.FC<{ t: number }> = ({ t }) => {
  if (t < M.switchUp || t >= M.lunge + 0.2) return null;
  const pop = interpolate(t, [M.switchUp, M.switchUp + 0.12, M.switchUp + 0.22], [0, 1.15, 1], clamp);
  const on = 1 - lerp(t, M.off, M.off + 0.08, 0, 1, Easing.linear);
  const smoke = t >= M.off + 0.05 ? (t - M.off - 0.05) / 0.9 : 0;
  // knocked away by the lunge
  const gone = lerp(t, M.lunge, M.lunge + 0.2, 0, 1, Easing.in(Easing.quad));
  return (
    <Svg>
      <PrincessSwitch x={SWITCH.x - gone * 400} y={SWITCH.y + gone * 200} size={300} on={on} pop={pop} smoke={smoke} rot={-6 - gone * 90 + Math.sin(t * 3) * 2} />
    </Svg>
  );
};

const Flash: React.FC<{ t: number; at: number; peak?: number; dur?: number }> = ({ t, at: a, peak = 0.35, dur = 0.2 }) => {
  if (t < a || t > a + dur) return null;
  return <AbsoluteFill style={{ backgroundColor: "white", opacity: peak * (1 - (t - a) / dur) }} />;
};

const Picture: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  // 11: the camera gets knocked over and lands on its side
  const fall = interpolate(t, [M.lensHit + 0.05, M.landed], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const bounce = t >= M.landed ? Math.exp(-(t - M.landed) * 8) * Math.sin((t - M.landed) * 40) * 3 : 0;
  const rot = fall * 88 + bounce;
  const fallScale = 1 + fall * 0.9;
  const fallY = 0;
  // 03: two-frame freeze on the record scratch
  const tt = t >= M.scratch && t < M.scratch + 2 / 30 ? M.scratch - 1 / 30 : t;
  const ff = Math.round(tt * fps);
  // 06: sad blue dip
  const blue = t >= M.teary && t < M.snap ? lerp(t, M.teary, M.teary + 0.4, 0, 1) : 0;
  const vignette = t >= SHOTS[8] && t < M.lunge ? lerp(t, SHOTS[8], M.off, 0, 0.6) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: `translateY(${fallY}px) rotate(${rot}deg) scale(${fallScale})`,
          transformOrigin: "540px 960px",
          filter: t >= M.lensHit && t < M.landed ? "blur(4px)" : undefined,
        }}
      >
        <World t={tt} frame={ff} fps={fps} />
      </AbsoluteFill>
      {blue > 0 && <AbsoluteFill style={{ backgroundColor: "rgba(60,80,160,0.18)", opacity: blue }} />}
      {vignette > 0 && (
        <AbsoluteFill
          style={{ opacity: vignette, background: "radial-gradient(ellipse at 50% 48%, rgba(40,10,30,0) 42%, rgba(40,10,30,0.65) 100%)" }}
        />
      )}
      {/* speed lines: punch-in on the panda, the shoo zoom, the lunge */}
      {t >= M.idigo && t < M.idigo + 0.35 && <SpeedLines f={frame} cx={PANDA_SAFE.x} cy={PANDA_SAFE.y} opacity={0.5 * (1 - (t - M.idigo) / 0.35)} />}
      {t >= SHOTS[3] && t < SHOTS[3] + 0.4 && <SpeedLines f={frame} cx={560} cy={1000} opacity={0.8 * (1 - (t - SHOTS[3]) / 0.4)} />}
      {t >= M.lunge && t < M.cloud && <SpeedLines f={frame} opacity={0.8} />}
      {/* 09: the switch sits in screen space so the push-in never crops it */}
      <SwitchLayer t={t} />
      {/* 11: the fist that hits the lens */}
      {t >= M.lensHit - 0.15 && t < M.lensHit + 0.08 && <Fist t={t} />}
      {t >= M.landed && <LensCrack f={frame - Math.round(M.landed * fps)} x={420} y={780} />}
      <Flash t={t} at={M.snap} peak={0.5} />
      <Flash t={t} at={M.off} peak={0.6} dur={0.25} />
      <Flash t={t} at={M.lensHit} peak={0.9} dur={0.15} />
      {/* fade from white at the top, to black at the end */}
      <AbsoluteFill style={{ backgroundColor: "white", opacity: interpolate(t, [0, 0.25], [1, 0], clamp) }} />
      <AbsoluteFill style={{ backgroundColor: "black", opacity: interpolate(t, [M.fadeOut, REEL_SECONDS], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};

/** A chibi fist in Sam's skin tone, flying at the lens. */
const Fist: React.FC<{ t: number }> = ({ t }) => {
  const p = interpolate(t, [M.lensHit - 0.15, M.lensHit], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const s = 0.4 + p * 2.6;
  return (
    <Svg>
      <g transform={`translate(${460 + p * 80} ${1000 - p * 120}) scale(${s})`}>
        <ellipse cx={0} cy={0} rx={130} ry={110} fill="#F6D9C6" stroke="#3A221C" strokeWidth={10} />
        {[-70, -24, 22, 68].map((kx) => (
          <path key={kx} d={`M${kx - 22},-70 Q${kx},-104 ${kx + 22},-70`} fill="#F6D9C6" stroke="#3A221C" strokeWidth={8} />
        ))}
        <path d="M-80,30 Q-20,60 60,20" fill="none" stroke="#3A221C" strokeWidth={7} strokeLinecap="round" />
        <ellipse cx={-60} cy={-20} rx={22} ry={12} fill="#F2A3A0" opacity={0.7} />
        <rect x={-120} y={90} width={240} height={90} rx={40} fill="#F5D6CB" stroke="#3A221C" strokeWidth={10} />
      </g>
    </Svg>
  );
};

export const IntroRemakeReel: React.FC<LayerProps> = ({ showCaptions, stem = "mix" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#7A5444", overflow: "hidden" }}>
      <Picture t={t} frame={frame} fps={fps} />
      {showCaptions && <Captions t={t} />}
      <Sound stem={stem} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- captions + sound

/** Subtitle language: en = English (main layer), te = Tenglish, what is spoken. */
export type SubLang = "en" | "te";

export const Captions: React.FC<{ t: number; lang?: SubLang }> = ({ t, lang = "en" }) => {
  const line = lineAt(t);
  if (!line) return null;
  const pop = interpolate(t - line.from, [0, 0.12], [0.85, 1], clamp);
  const isSam = line.who === "SAM";
  const color = isSam ? "#C0393B" : "#5E5A66";
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 230 }}>
      <div
        style={{
          transform: `scale(${pop})`,
          maxWidth: 940,
          padding: "20px 34px",
          borderRadius: 34,
          background: "rgba(255,247,242,0.94)",
          border: `6px solid ${color}`,
          fontFamily: "'Arial Rounded MT Bold', 'Nunito', sans-serif",
          color: "#3A221C",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 800, color, letterSpacing: 2 }}>{isSam ? "SAM" : "SPIDER"}</div>
        <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.2 }}>{lang === "en" ? line.en : line.text}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Subtitles alone on a transparent background, for overlaying in an editor. */
export const IntroRemakeCaptions: React.FC<{ lang?: SubLang }> = ({ lang = "en" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <Captions t={frame / fps} lang={lang} />;
};

const Sound: React.FC<{ stem: Stem }> = ({ stem }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {plays(stem, "voice") && VOICE && <Audio src={staticFile(`assets/audio/${VOICE}`)} />}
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
          <Sequence key={`s${i}`} from={Math.round(time * fps)} durationInFrames={maxSec ? Math.round(maxSec * fps) : undefined} layout="none">
            <Audio src={sfxFile(id)} volume={(f) => (maxSec ? vol * interpolate(f / fps, [maxSec - 0.3, maxSec], [1, 0], clamp) : vol)} />
          </Sequence>
        ))}
    </>
  );
};

export { REEL_SECONDS };
