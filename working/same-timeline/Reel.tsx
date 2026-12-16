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
import { WorryBlob } from "../../src/characters/WorryBlob";
import { Impact, Sparkles, SpeedLines, Star4 } from "../../src/effects";
import { BreathRing } from "../../src/effects/BreathRing";
import { RainCloud } from "../../src/effects/RainCloud";
import { TAG_COLORS, TimeTag } from "../../src/effects/TimeTag";
import { SEPIA, VhsOverlay } from "../../src/effects/VhsOverlay";
import { LayerProps, Stem, plays } from "../../src/lib/layers";
import { sfx as sfxFile } from "../../src/lib/sfx-library";
import { PandaPaw } from "../../src/props/PandaPaw";
import { MOMENTS, REEL_SECONDS, SHOTS, VOICE, lineAt, music, sfx } from "./timeline";

/**
 * Same Timeline. Script: scripts/same-timeline.md (option C). Shot list, continuity
 * and cue sheet: ./production.md. Timings: ./timeline.ts. Canvas 1080x1920, 30 fps.
 *
 * Sam's standing direction: still character art (no mouth or eye animation); motion
 * comes from the camera, whole-body moves, props and effects. Subtitles at the top.
 * Screen direction: PAST is always left, FUTURE always right, NOW centre.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const lerp = (t: number, a: number, b: number, from: number, to: number, e = easeInOut) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

/** The medium shot: where Sam's headband sits (same in every NOW shot, continuity D). */
const HEAD = { x: 560, y: 720, band: 520 };
/** Zoom origin that keeps both Sam and the panda (ears included) in frame. */
const PANDA_SAFE = { x: 760, y: 1080 };
/** Where the panda's paw print lands on Sam's cheek in the `slapped` pose (screen px). */
const CHEEK = { x: 735, y: 1190 };

const shotOf = (t: number) => {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++;
  return i + 1;
};

const shake = (t: number, at: number, dur: number, amp: number) => {
  if (t < at || t > at + dur) return { x: 0, y: 0 };
  const k = 1 - (t - at) / dur;
  return { x: Math.sin((t - at) * 70) * amp * k, y: Math.cos((t - at) * 55) * amp * 0.5 * k };
};

/** 0..1 breath level in shot 05, following Sam's real inhale and exhale on the recording. */
const breathLevel = (t: number) => {
  const sine = Easing.bezier(0.45, 0, 0.55, 1);
  for (const [a, b, c] of MOMENTS.breaths) {
    if (t >= a && t < b) return sine((t - a) / (b - a));
    if (t >= b && t < c) return sine(1 - (t - b) / (c - b));
  }
  return 0;
};

const Svg: React.FC<{ children: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", opacity }}>
    {children}
  </svg>
);

/** Sam, still art, moved only as a whole. */
const Sam: React.FC<{
  pose: LeadEmotion;
  t: number;
  head?: { x: number; y: number; band: number };
  dx?: number;
  dy?: number;
  rot?: number;
  scale?: number;
}> = ({ pose, t, head = HEAD, dx = 0, dy = 0, rot = 0, scale = 1 }) => {
  // breathing-sized idle so the frame is never dead
  const idle = Math.sin(t * 2.2) * 3;
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${dx}px, ${dy + idle}px) rotate(${rot}deg) scale(${scale})`,
        transformOrigin: "540px 1920px",
      }}
    >
      <LeadRig pose={pose} anchorX={head.x} anchorY={head.y} headbandPx={head.band} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the three timelines

/** NOW: Sam in the pink room. */
const NowScene: React.FC<{ t: number; frame: number; pose: LeadEmotion; behind?: React.ReactNode; samDy?: number; samScale?: number }> = ({
  t,
  frame,
  pose,
  behind,
  samDy = 0,
  samScale = 1,
}) => (
  <AbsoluteFill>
    <Room frame={frame} />
    {behind}
    <Sam pose={pose} t={t} dy={samDy} scale={samScale} />
  </AbsoluteFill>
);

/** PAST: the same room in sepia, teary Sam, VHS replay. `glitch` 0..1 tears the tape. */
const PastScene: React.FC<{ t: number; frame: number; glitch?: number; labelY?: number }> = ({ t, frame, glitch = 0, labelY }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ filter: SEPIA, transform: `translate(${glitch * 26}px, ${-glitch * 40}px)` }}>
      <Room frame={frame} />
      <Sam pose="teary" t={t} />
    </AbsoluteFill>
    <VhsOverlay t={t} glitch={glitch} labelY={labelY} date="2025" />
  </AbsoluteFill>
);

/** The cold, dim version of the room for the FUTURE (rev 2: "my anxiety is fearing the future"). */
const COLD = "saturate(0.55) hue-rotate(195deg) brightness(0.78) contrast(1.05)";

/** Lightning flicker inside the worry cloud: two quick pulses every 2.4 s. */
const cloudFlash = (t: number) => {
  const p = (t + 0.7) % 2.4;
  if (p < 0.08) return 1 - p / 0.08;
  if (p > 0.16 && p < 0.26) return 0.7 * (1 - (p - 0.16) / 0.1);
  return 0;
};

/** Question marks drifting up around Sam. */
const Worries: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    {[
      [170, 1180, 0],
      [930, 1080, 0.6],
      [240, 860, 1.2],
      [880, 1420, 1.8],
    ].map(([x, y, d], i) => {
      const p = ((t + d) % 2.4) / 2.4;
      return (
        <text
          key={i}
          x={x + Math.sin((t + d) * 2) * 14}
          y={y - p * 160}
          textAnchor="middle"
          fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
          fontWeight={900}
          fontSize={110 + i * 10}
          fill="#C9D6F2"
          stroke="#3A221C"
          strokeWidth={6}
          paintOrder="stroke"
          opacity={Math.min(1, p * 4) * (1 - p)}
          transform={`rotate(${i % 2 ? 12 : -12} ${x} ${y})`}
        >
          ?
        </text>
      );
    })}
  </Svg>
);

/**
 * FUTURE (rev 2): the room gone cold and dim, Sam stressed (`focusStrain`) under a
 * little rain cloud, and the anxiety (the worry blob) trembling at Sam's side,
 * staring ahead. Serious, no jokes. The same scene plays in the grid and shot 08.
 */
const FutureScene: React.FC<{ t: number; frame: number }> = ({ t, frame }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ filter: COLD }}>
      <Room frame={frame} />
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(20,24,50,0) 40%, rgba(20,24,50,0.55) 100%)" }} />
    <Worries t={t} />
    <AbsoluteFill style={{ filter: "saturate(0.8) brightness(0.92)" }}>
      <Sam pose="focusStrain" t={t} />
    </AbsoluteFill>
    <Svg>
      <RainCloud x={600} y={600} t={t} s={1.05} flash={cloudFlash(t)} rainLength={760} />
      <WorryBlob x={215} y={1700} t={t} s={0.95} run={0} face={1} panic={1} luggage={false} />
    </Svg>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- the meeting grid (04, 06)

/** One video-call window showing a 1080x1920 scene, scaled k about scene point (fx, fy). */
const Panel: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  k: number;
  fx: number;
  fy: number;
  label: string;
  color: string;
  bounce?: number;
  badge?: string;
  children: React.ReactNode;
}> = ({ x, y, w, h, k, fx, fy, label, color, bounce = 0, badge, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: 36,
      overflow: "hidden",
      border: `8px solid #3A221C`,
      boxShadow: `0 0 0 6px ${color}, 10px 14px 0 6px rgba(58,34,28,0.25)`,
      transform: `scale(${1 + bounce * 0.06})`,
      background: "#000",
    }}
  >
    <div
      style={{
        position: "absolute",
        width: 1080,
        height: 1920,
        transformOrigin: "0 0",
        transform: `translate(${w / 2 - 8 - fx * k}px, ${h / 2 - 8 - fy * k}px) scale(${k})`,
      }}
    >
      {children}
    </div>
    <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: w - 16, height: h - 16, overflow: "visible" }}>
      <TimeTag x={22 + label.length * 15 + 40} y={h - 64} text={label} color={color} size={36} rot={0} />
      {badge && (
        <text x={w - 40} y={74} textAnchor="end" fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={900} fontSize={46} fill="#FFFFFF" stroke="#3A221C" strokeWidth={5} paintOrder="stroke">
          {badge}
        </text>
      )}
    </svg>
  </div>
);

const GRID = {
  past: { x: 36, y: 600, w: 494, h: 520 },
  future: { x: 550, y: 600, w: 494, h: 520 },
  now: { x: 36, y: 1150, w: 1008, h: 720 },
};

const MeetingGrid: React.FC<{ t: number; frame: number; nowPose: LeadEmotion; hello?: number }> = ({ t, frame, nowPose, hello = 0 }) => {
  // PAST is out of sync: it stutters back every 0.7 s
  const stut = (t * 1.43) % 1;
  const glitch = stut > 0.88 ? 1 - (stut - 0.88) / 0.12 : 0;
  return (
    <AbsoluteFill style={{ background: "#FBE3E6" }}>
      <Svg>
        {Array.from({ length: 30 }, (_, i) => (
          <circle key={i} cx={(i * 173) % 1080} cy={(i * 311) % 1920} r={8} fill="#F3C6CC" />
        ))}
      </Svg>
      <Panel {...GRID.past} k={0.5} fx={640} fy={1060} label="PAST" color={TAG_COLORS.past} badge="↺ 2025">
        <PastScene t={t - glitch * 0.4} frame={frame} glitch={glitch} labelY={-200} />
      </Panel>
      <Panel {...GRID.future} k={0.5} fx={560} fy={1120} label="FUTURE" color={TAG_COLORS.future} badge="⏩ 20XX">
        <FutureScene t={t} frame={frame} />
      </Panel>
      <Panel {...GRID.now} k={0.95} fx={540} fy={1090} label="NOW (you)" color={TAG_COLORS.now} bounce={hello}>
        <NowScene t={t} frame={frame} pose={nowPose} />
      </Panel>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- shots

/** Shot 01: NOW tag pops; the mind drifts off left, the anxiety (worry blob) scurries off right. */
const Shot01: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const g = lerp(t, MOMENTS.ghost, SHOTS[1] + 0.1, 0, 1, Easing.bezier(0.5, 0, 0.75, 0.6));
  const ghost = (
    <AbsoluteFill style={{ filter: SEPIA, opacity: 0.5 * Math.min(1, g * 6) }}>
      <Sam pose="pointSmile" t={t} dx={-g * 820} dy={-g * 120 + Math.sin(t * 4) * 12} rot={-g * 8} />
    </AbsoluteFill>
  );
  const s = lerp(t, MOMENTS.anxietyLeaves, SHOTS[1], 0, 1, Easing.bezier(0.55, 0, 0.9, 0.7));
  const tag = lerp(t, MOMENTS.nowTag, MOMENTS.nowTag + 0.3, 0, 1, Easing.linear);
  return (
    <AbsoluteFill>
      <NowScene t={t} frame={frame} pose="pointSmile" behind={g > 0 ? ghost : null} />
      <Svg>
        {s > 0 && (
          <>
            <WorryBlob x={600 + s * 760} y={1900} t={t} s={0.7} run={3} face={1} luggage={false} />
          </>
        )}
        <TimeTag x={560} y={1560} text="NOW" color={TAG_COLORS.now} pop={tag} size={84} />
      </Svg>
      {t >= MOMENTS.nowTag && t < MOMENTS.nowTag + 0.6 && <Sparkles f={frame} points={[[380, 1500], [760, 1490], [560, 1660]]} size={34} />}
    </AbsoluteFill>
  );
};

/** Shot 02: the sepia flashback, rewinding and replaying on "cringe". */
const Shot02: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  let glitch = 0;
  let back = 0;
  for (const c of MOMENTS.cringe) {
    if (t >= c && t < c + 0.4) {
      glitch = Math.max(glitch, 1 - (t - c) / 0.4);
      back = Math.max(back, Math.sin(((t - c) / 0.4) * Math.PI));
    }
  }
  const tag = lerp(t, SHOTS[1] + 0.15, SHOTS[1] + 0.45, 0, 1, Easing.linear);
  return (
    <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 2.3) * 6}px, ${Math.cos(t * 1.7) * 5 + back * -30}px) rotate(${Math.sin(t * 1.3) * 0.6}deg) scale(1.04)` }}>
      <PastScene t={t} frame={frame} glitch={glitch} />
      <Svg>
        <TimeTag x={300} y={1560} text="PAST" color={TAG_COLORS.past} pop={tag} size={84} rot={4} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Shot 03: the anxiety fearing the future. */
const Shot03: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const tag = lerp(t, MOMENTS.futureTag, MOMENTS.futureTag + 0.3, 0, 1, Easing.linear);
  return (
    <AbsoluteFill>
      {/* slow, uneasy push-in on Sam while the line plays */}
      <AbsoluteFill style={{ transform: `scale(${lerp(t, SHOTS[2], SHOTS[3], 1.0, 1.1, Easing.linear)})`, transformOrigin: "560px 1000px" }}>
        <FutureScene t={t} frame={frame} />
      </AbsoluteFill>
      <Svg>
        <TimeTag x={830} y={1580} text="FUTURE" color={TAG_COLORS.future} pop={tag} size={72} rot={-6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Shot 05: the deep breath, synced to Sam breathing on the recording. */
const Shot05: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const lv = breathLevel(t);
  const ringIn = lerp(t, SHOTS[4], SHOTS[4] + 0.8, 0, 1);
  // one breath on the recording: no counter; with several, number them
  let count: number | undefined;
  if (MOMENTS.breaths.length > 1) MOMENTS.breaths.forEach(([a], i) => {
    if (t >= a) count = i + 1;
  });
  const push = lerp(t, SHOTS[4], SHOTS[5], 1.0, 1.14, Easing.linear);
  const ring = (
    <Svg opacity={ringIn}>
      <BreathRing cx={600} cy={1180} level={lv} count={count} minR={420} maxR={560} />
    </Svg>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: `${PANDA_SAFE.x}px ${PANDA_SAFE.y}px` }}>
        <NowScene t={t} frame={frame} pose="breathing" behind={ring} samDy={-lv * 26} samScale={1 + lv * 0.03} />
        <AbsoluteFill style={{ backgroundColor: "rgba(185,160,230,0.22)", opacity: ringIn, mixBlendMode: "multiply" }} />
      </AbsoluteFill>
      {/* the guide stays put in screen space while the camera pushes in */}
      <BreathWord t={t} />
    </AbsoluteFill>
  );
};

/** "Breathe in" / "Breathe out" guide at the top while the ring moves (no subtitles then). */
const BreathWord: React.FC<{ t: number }> = ({ t }) => {
  for (const [a, b, c] of MOMENTS.breaths) {
    if (t >= a && t < c) {
      const inhale = t < b;
      const p0 = inhale ? a : b;
      const p1 = inhale ? b : c;
      const op = Math.min(lerp(t, p0, p0 + 0.4, 0, 1), lerp(t, p1 - 0.4, p1, 1, 0));
      return (
        <Svg opacity={op}>
          <text
            x={540}
            y={540}
            textAnchor="middle"
            fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
            fontWeight={900}
            fontSize={78}
            letterSpacing={8}
            fill="#FFF7F2"
            stroke="#6E54A8"
            strokeWidth={10}
            paintOrder="stroke"
          >
            {inhale ? "BREATHE IN" : "BREATHE OUT"}
          </text>
        </Svg>
      );
    }
  }
  return null;
};

/** Shot 07: the line, the paw winds up, the slap. */
const Shot07: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const slap = MOMENTS.slap;
  const hit = t >= slap;
  const lean = lerp(t, SHOTS[6], MOMENTS.slap - 0.7, 1.0, 1.06, Easing.linear);
  // the paw: rises from behind the panda, cocks back and trembles, then swings left
  const up = lerp(t, MOMENTS.pawUp, MOMENTS.pawUp + 0.35, 0, 1, ease);
  const cock = lerp(t, slap - 1.1, slap - 0.25, 0, 1);
  const tremble = t > slap - 0.8 && !hit ? Math.sin(t * 80) * 2.5 : 0;
  const swing = lerp(t, slap - 0.12, slap, 0, 1, Easing.bezier(0.6, 0, 1, 1));
  const pawRot = -6 + cock * 18 - swing * 70 + tremble;
  const pawProps = { x: 915, y: 1440 - up * 250, rot: pawRot, s: 0.86 };
  const showPaw = up > 0 && t < slap + 0.12;
  const pawFront = swing > 0.15;
  const sh = shake(t, slap, 0.45, 26);
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: `translate(${sh.x}px, ${sh.y}px) scale(${lean})`,
          transformOrigin: `${PANDA_SAFE.x}px ${PANDA_SAFE.y}px`,
        }}
      >
        <NowScene
          t={t}
          frame={frame}
          pose={hit ? "slapped" : "smug"}
          behind={showPaw && !pawFront ? <Svg><PandaPaw {...pawProps} /></Svg> : null}
        />
        {showPaw && pawFront && (
          <Svg>
            <PandaPaw {...pawProps} />
          </Svg>
        )}
        {hit && <SlapAftermath t={t} frame={frame} />}
      </AbsoluteFill>
      {/* the impact frame: two frames of white, then a fading flash */}
      {t >= slap && t < slap + 0.07 && <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }} />}
      {t >= slap + 0.07 && t < slap + 0.3 && <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: 0.5 * (1 - (t - slap - 0.07) / 0.23) }} />}
      {hit && t < slap + 0.55 && <SpeedLines f={frame} cx={CHEEK.x} cy={CHEEK.y} opacity={0.6 * (1 - (t - slap) / 0.55)} />}
      {hit && <Impact f={Math.round((t - slap) * 30)} x={CHEEK.x + 60} y={CHEEK.y - 180} word="SLAP!" rot={-10} />}
    </AbsoluteFill>
  );
};

/** Dizzy stars circling Sam's head after the slap. */
const SlapAftermath: React.FC<{ t: number; frame: number }> = ({ t }) => {
  const since = t - MOMENTS.slap;
  const inA = Math.min(1, since / 0.3);
  return (
    <Svg>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = since * 4.2 + (i / 5) * Math.PI * 2;
        const x = 560 + Math.cos(a) * 300;
        const y = 700 + Math.sin(a) * 70;
        const front = Math.sin(a) > 0;
        return <Star4 key={i} x={x} y={y} r={(front ? 30 : 22) * inA} color={i % 2 ? "#FFE58A" : "#FFB3C7"} rot={since * 200 + i * 40} />;
      })}
    </Svg>
  );
};

/** Shot 08: PAST and FUTURE fly in and snap into Sam: ALL PRESENT. */
const Shot08: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const card = (at: number, from: -1 | 1, label: string, color: string, child: React.ReactNode) => {
    const p = lerp(t, at - 0.3, at, 0, 1, Easing.bezier(0.5, 0, 1, 0.8));
    if (p <= 0 || t >= at) return null;
    const x = interpolate(p, [0, 1], [from < 0 ? -560 : 1120, 560 - 200]);
    const s = interpolate(p, [0, 1], [1, 0.25]);
    return (
      <div
        style={{
          position: "absolute",
          left: x,
          top: 860,
          width: 400,
          height: 420,
          borderRadius: 30,
          overflow: "hidden",
          border: "8px solid #3A221C",
          boxShadow: `0 0 0 6px ${color}`,
          transform: `scale(${s}) rotate(${from * (1 - p) * 12}deg)`,
          background: "#000",
        }}
      >
        <div style={{ position: "absolute", width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${200 - 640 * 0.42}px, ${210 - 1080 * 0.42}px) scale(0.42)` }}>
          {child}
        </div>
        <div style={{ position: "absolute", left: 16, bottom: 14, fontFamily: "'Arial Rounded MT Bold', sans-serif", fontWeight: 900, fontSize: 34, color: "#3A221C", background: color, borderRadius: 30, padding: "4px 16px", border: "4px solid #3A221C" }}>
          {label}
        </div>
      </div>
    );
  };
  const flash = (at: number, color: string) =>
    t >= at && t < at + 0.25 ? <AbsoluteFill style={{ backgroundColor: color, opacity: 0.45 * (1 - (t - at) / 0.25) }} /> : null;
  const bump = (at: number) => (t >= at && t < at + 0.25 ? Math.sin(((t - at) / 0.25) * Math.PI) * 0.03 : 0);
  const stamp = lerp(t, MOMENTS.stamp, MOMENTS.stamp + 0.25, 0, 1, Easing.linear);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${1.06 + bump(MOMENTS.snapPast) + bump(MOMENTS.snapFuture)})`, transformOrigin: `${PANDA_SAFE.x}px ${PANDA_SAFE.y}px` }}>
        <NowScene t={t} frame={frame} pose="slapped" />
        <SlapAftermath t={t} frame={frame} />
      </AbsoluteFill>
      {card(MOMENTS.snapPast, -1, "PAST", TAG_COLORS.past, <PastScene t={t} frame={frame} labelY={-200} />)}
      {card(MOMENTS.snapFuture, 1, "FUTURE", TAG_COLORS.future, <FutureScene t={t} frame={frame} />)}
      {flash(MOMENTS.snapPast, "#E6C79C")}
      {flash(MOMENTS.snapFuture, "#A9D4F5")}
      <Svg>
        <TimeTag x={540} y={1600} text="ALL PRESENT ✓" color={TAG_COLORS.done} pop={stamp} size={70} rot={-5} />
      </Svg>
      {t >= MOMENTS.stamp && <Sparkles f={frame} points={[[160, 1480], [930, 1500], [250, 1730], [840, 1720]]} size={36} />}
    </AbsoluteFill>
  );
};

/** The shot for time t, before any transition. */
const ShotAt: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const s = shotOf(t);
  if (s === 1) return <Shot01 t={t} frame={frame} />;
  if (s === 2) return <Shot02 t={t} frame={frame} />;
  if (s === 3) return <Shot03 t={t} frame={frame} />;
  if (s === 4) {
    const h = t >= MOMENTS.hello && t < MOMENTS.hello + 0.35 ? Math.sin(((t - MOMENTS.hello) / 0.35) * Math.PI) : 0;
    return <MeetingGrid t={t} frame={frame} nowPose="determined" hello={h} />;
  }
  if (s === 5) return <Shot05 t={t} frame={frame} />;
  if (s === 6) {
    // nothing has changed; then a deadpan punch-in on the NOW window
    const d = MOMENTS.didntWork;
    const k = lerp(t, d - 0.05, d + 0.08, 1, 1.55, ease);
    return (
      <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: "540px 1500px" }}>
        <MeetingGrid t={t} frame={frame} nowPose="blank" />
      </AbsoluteFill>
    );
  }
  if (s === 7) return <Shot07 t={t} frame={frame} />;
  return <Shot08 t={t} frame={frame} />;
};

/** Whip-pans: [cut time, direction the picture slides (+1 right, -1 left)]. */
const WHIPS: [number, 1 | -1][] = [
  [SHOTS[1], 1], // camera whips left to the PAST: the picture slides right
  [SHOTS[2], -1], // and right to the FUTURE
];
const WHIP = 0.14;

const Picture: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  for (const [c, dir] of WHIPS) {
    if (t >= c - WHIP && t < c + WHIP) {
      const out = t < c;
      const p = out ? (t - (c - WHIP)) / WHIP : (t - c) / WHIP;
      const x = out ? dir * Easing.in(Easing.quad)(p) * 1080 : -dir * (1 - Easing.out(Easing.quad)(p)) * 1080;
      return (
        <AbsoluteFill style={{ transform: `translateX(${x}px)`, filter: `blur(${(out ? p : 1 - p) * 26}px)` }}>
          <ShotAt t={t} frame={frame} />
        </AbsoluteFill>
      );
    }
  }
  return <ShotAt t={t} frame={frame} />;
};

export const SameTimelineReel: React.FC<LayerProps> = ({ showCaptions, stem = "mix" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#F7D9D6", overflow: "hidden" }}>
      <Picture t={t} frame={frame} />
      {showCaptions && <Captions t={t} lang="en" />}
      <Sound stem={stem} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- captions + sound

export type SubLang = "en" | "te" | "both";

/** Subtitles at the top: English big, Tenglish small ("both", for previews), or one language. */
export const Captions: React.FC<{ t: number; lang?: SubLang }> = ({ t, lang = "en" }) => {
  const line = lineAt(t);
  if (!line) return null;
  const pop = interpolate(t - line.from, [0, 0.12], [0.85, 1], clamp);
  const color = "#C0393B";
  const main = lang === "te" ? line.text : line.en;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 300 }}>
      <div
        style={{
          transform: `scale(${pop})`,
          maxWidth: 960,
          padding: "20px 34px",
          borderRadius: 34,
          background: "rgba(255,247,242,0.94)",
          border: `6px solid ${color}`,
          fontFamily: "'Arial Rounded MT Bold', 'Nunito', sans-serif",
          color: "#3A221C",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.18 }}>{main}</div>
        {lang === "both" && <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.2, marginTop: 8, color: "#8A5A50" }}>{line.text}</div>}
      </div>
    </AbsoluteFill>
  );
};

/** Subtitles alone on a transparent background, for overlaying in an editor. */
export const SameTimelineCaptions: React.FC<{ lang?: SubLang }> = ({ lang = "en" }) => {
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
