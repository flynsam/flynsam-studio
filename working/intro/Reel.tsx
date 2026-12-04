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
import { leadPose, LeadEmotion } from "../../src/characters/lead";
import { LeadRig, talkOpen } from "../../src/characters/LeadRig";
import { Spider } from "../../src/characters/Spider";
import {
  AngerMark,
  DustCloud,
  Flames,
  Heart,
  Impact,
  LensCrack,
  Sparkles,
  SpeedLines,
  Star4,
} from "../../src/effects";
import { at, lineAt, lines, music, samPoses, sfx, since, spiderExpressions } from "./timeline";

/**
 * Channel intro. Script: scripts/intro.md. Timings: ./timeline.ts.
 * Canvas is 1080x1920. Everything inside <World> is moved by the camera.
 */

export type IntroProps = { showCaptions: boolean };

// Where Sam's head sits (headband anchor) and key points in world space.
const HEAD = { x: 540, y: 800, band: 500 };
const PANDA = { x: 830, y: 1250 };
const TEMPLE = { x: 330, y: 960 };
const SPIDER_HOME = { x: 800, y: 600 };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);

/** Camera keyframes: time (s), scale, focus point. */
type Key = [number, number, number, number];
const CAMERA: Key[] = [
  [0, 1, 540, 960],
  [6.0, 1, 540, 960],
  [6.35, 1.7, PANDA.x, PANDA.y - 120],
  [8.95, 1.75, PANDA.x, PANDA.y - 120],
  [9.0, 1, 540, 960],
  [14.9, 1, 540, 960],
  [15.2, 1.35, 560, 1080],
  [18.2, 1.35, 560, 1080],
  [18.5, 1, 540, 960],
  [29.5, 1, 540, 960],
  [30.2, 1.18, 700, 820],
  [32.9, 1.22, 700, 820],
  [33.0, 1, 540, 960],
];

const camera = (t: number) => {
  let i = 0;
  while (i < CAMERA.length - 1 && t >= CAMERA[i + 1][0]) i++;
  const a = CAMERA[i];
  const b = CAMERA[Math.min(i + 1, CAMERA.length - 1)];
  const p = b[0] === a[0] ? 1 : ease(Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))));
  const s = a[1] + (b[1] - a[1]) * p;
  // keep the frame filled: the focus can't go closer to the edge than half the view
  const halfW = 540 / s;
  const halfH = 960 / s;
  const fx = Math.min(1080 - halfW, Math.max(halfW, a[2] + (b[2] - a[2]) * p));
  const fy = Math.min(1920 - halfH, Math.max(halfH, a[3] + (b[3] - a[3]) * p));
  return { s, fx, fy };
};

const shake = (frame: number, amount: number) => ({
  x: Math.sin(frame * 2.7) * amount + Math.sin(frame * 5.3) * amount * 0.5,
  y: Math.cos(frame * 3.1) * amount + Math.sin(frame * 4.4) * amount * 0.5,
});

const Sam: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const { fps } = useVideoConfig();
  const pose = at(samPoses, t);
  const poseAge = since(samPoses, t);
  const current = samPoses.filter(([from]) => t >= from).length - 1;
  const prevPose = samPoses[Math.max(0, current - 1)][1];
  const talking = lineAt(t)?.who === "SAM";

  // --- whole body ---
  const enter = spring({ frame, fps, config: { damping: 11 } });
  let y = (1 - enter) * 1300;
  let x = 0;
  let rot = 0;
  // soft settle on every pose change
  let scale = 1 + 0.025 * Math.exp(-poseAge * 10) * Math.cos(poseAge * 30);
  // 1.3: lean in to camera
  scale *= interpolate(t, [4.0, 4.4, 5.6, 6.0], [1, 1.07, 1.07, 1], clamp);
  // 3.1: shoo flick
  rot += interpolate(t, [17.4, 17.55, 17.9], [0, 4, 0], clamp);
  // 5.3: furious trembling
  if (t >= 26.2 && t < 29.5) {
    const s = shake(frame, 4);
    x += s.x;
    y += s.y;
  }
  // 7.1: knuckle crack jolts
  for (const k of [33.0, 33.12, 33.2]) {
    y += interpolate(t, [k, k + 0.04, k + 0.12], [0, 10, 0], clamp);
  }
  // 7.2: punch flurry, alternate punch and guard every 4 frames (hard cuts on purpose)
  let shownPose: LeadEmotion = pose;
  const flurry = t >= 36 && t < 37;
  if (flurry) {
    const beat = Math.floor((t - 36) * 30) % 8;
    shownPose = beat < 4 ? "boxing" : "determined";
    scale *= beat < 4 ? 1.1 : 1;
    x += beat < 4 ? -30 : 0;
  }

  // --- head, moving on its own ---
  // The head layer only nods and tilts a little (big tilts would show the seam);
  // larger sways are done on the whole body.
  const calm = pose === "smug" ? 0.4 : 1; // hand under the chin: keep the head steadier
  let headRot = Math.sin(t * 1.4) * 0.5 * calm;
  let headY = Math.sin(t * 2.1) * 2;
  let headX = 0;
  rot += Math.sin(t * 0.9) * 0.6; // idle sway
  const open = talking ? talkOpen(frame) : undefined;
  if (talking) {
    headRot += Math.sin(frame * 0.28) * 0.5 * calm;
    headY -= (open ?? 0) * 4;
    rot += Math.sin(frame * 0.17) * 0.8;
  }
  // 1.2: tilt while saying hello
  rot += interpolate(t, [1.2, 1.6, 3.2, 3.6], [0, -2.5, -2.5, 0], { ...clamp, easing: ease });
  // 2.1: startled jerk back when the spider drops
  headY -= 14 * Math.exp(-Math.max(0, t - 9) * 6) * (t >= 9 ? 1 : 0);
  // 4.1: composure tilt, hair flick
  rot += interpolate(t, [19.5, 19.8, 20.4, 20.8], [0, 3, 3, 0], { ...clamp, easing: ease });
  // 5.2: lip wobble
  if (pose === "teary") headX += Math.sin(frame * 2.6) * 2;
  // 6.1 and 7.1: glaring, head pushed forward
  if (t >= 29.5 && t < 36) headY += 5;

  // blink every ~3.3 s, 6 frames, never mid-punch
  const bf = frame % 100;
  const blink = flurry ? 0 : bf < 6 ? Math.sin((bf / 6) * Math.PI) : 0;
  const breath = 0.5 + 0.5 * Math.sin(t * 2.2);
  const fade = flurry ? 1 : Math.min(1, poseAge / 0.17);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`,
        transformOrigin: "540px 1900px",
      }}
    >
      <LeadRig
        pose={shownPose}
        fromPose={flurry ? undefined : prevPose}
        fade={fade}
        anchorX={HEAD.x}
        anchorY={HEAD.y}
        headbandPx={HEAD.band}
        headRot={headRot}
        headX={headX}
        headY={headY}
        breath={breath}
        talk={open}
        blink={blink}
      />
    </div>
  );
};

/** The Spider on its silk thread: drops in, dangles, swings away and back. */
const SpiderOnThread: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const { fps } = useVideoConfig();
  // off screen before the drop, after swinging away (3.2) and once the brawl starts
  if (t < 9 || (t >= 19.3 && t < 23) || t >= 37) return null;
  const expr = at(spiderExpressions, t);
  const talking = lineAt(t)?.who === "SPIDER";

  let { x, y } = SPIDER_HOME;
  let rot = Math.sin(t * 1.6) * 6; // gentle dangle
  let flip = 0; // 180 = upside-down
  let size = 380;

  // 2.1 drop in with a bounce
  const drop = spring({ frame: frame - 9 * 30, fps, config: { damping: 8, stiffness: 120 } });
  y = -400 + (SPIDER_HOME.y + 400) * drop;

  // 3.2 swing away like a pendulum (18.3 to 19.3), gone until 23
  if (t >= 18.3 && t < 23) {
    const p = interpolate(t, [18.3, 19.2], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    x += p * 800;
    y -= p * 300;
    rot += p * 70;
  }
  // 5.1 swing back in upside-down
  if (t >= 23) {
    const p = interpolate(t, [23, 23.6], [0, 1], { ...clamp, easing: ease });
    x = 1500 - (1500 - 760) * p;
    y = 300 + (620 - 300) * p;
    rot = (1 - p) * -60 + Math.sin(t * 5) * (t < 25 ? 10 : 4); // mocking sway
    flip = t < 26.2 ? 180 : interpolate(t, [26.2, 26.5], [180, 0], clamp);
  }
  // 6.1 laugh, swinging closer to camera
  if (t >= 29.5) {
    const p = interpolate(t, [29.5, 30.2], [0, 1], { ...clamp, easing: ease });
    size = 380 + 100 * p;
    y += 60 * p;
    rot += Math.sin(frame * 0.6) * 8 * p; // rocking with laughter
  }
  // 7.2 getting punched
  if (t >= 36) {
    const beat = Math.floor((t - 36) * 30) % 8;
    x += beat < 4 ? 30 : 0;
    rot += beat < 4 ? 18 : -8;
  }

  const blink = (frame % 95) < 4 ? 1 : 0;
  const talk = talking ? Math.abs(Math.sin(frame * 0.8)) : 0;
  const anchorY = y - size * 0.4; // top of fluff
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`rotate(${rot} ${x} -40)`}>
        <line x1={x} y1={-40} x2={x} y2={anchorY + (flip > 90 ? size * 0.75 : 0)} stroke="#FFFFFF" strokeWidth={4} opacity={0.9} />
        <foreignObject x={x - size / 2} y={y - size / 2} width={size} height={size} style={{ overflow: "visible" }}>
          <div style={{ transform: `rotate(${flip}deg)`, width: size, height: size }}>
            <Spider expression={expr} t={frame} size={size} look={-0.6} blink={blink} talk={talk} />
          </div>
        </foreignObject>
      </g>
    </svg>
  );
};

/** 7.2: the brawl inside a dust cloud. */
const Brawl: React.FC<{ f: number }> = ({ f }) => {
  const words = ["POW!", "BAM!", "WHAM!", "THWACK!"];
  const pops = Array.from({ length: 10 }, (_, i) => {
    const start = i * 5;
    const seed = Math.sin(i * 33.7) * 1000;
    const r = seed - Math.floor(seed);
    return { start, x: 300 + r * 480, y: 900 + ((i * 97) % 380), rot: (r - 0.5) * 40, word: words[i % 4] };
  });
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: "scale(1.35)", transformOrigin: "560px 1100px" }}>
      <DustCloud f={f} cx={560} cy={1100}>
        {/* spider legs poking out */}
        {[0, 1, 2, 3].map((i) => {
          const a = f * 0.3 + i * 1.6;
          const px = 560 + Math.cos(a) * 280;
          const py = 1100 + Math.sin(a) * 200;
          return (
            <line key={i} x1={px} y1={py} x2={px + Math.cos(a) * 140} y2={py + Math.sin(a) * 140} stroke="#4A4550" strokeWidth={14} strokeLinecap="round" />
          );
        })}
        {[0, 1, 2].map((i) => (
          <Star4 key={i} x={560 + Math.cos(f * 0.25 + i * 2.1) * 200} y={1080 + Math.sin(f * 0.25 + i * 2.1) * 120} r={40} rot={f * 10} />
        ))}
      </DustCloud>
      </div>
      {/* Sam's head and the spider pop out of the cloud now and then */}
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 640,
          width: 420,
          height: 420,
          overflow: "hidden",
          borderRadius: "50%",
          transform: `translateY(${Math.max(0, Math.sin(f / 4)) * -50}px)`,
          opacity: Math.sin(f / 4) > 0.2 ? 1 : 0,
        }}
      >
        <Img src={leadPose("boxing")} style={{ position: "absolute", width: 560, left: -70, top: -10 }} />
      </div>
      <div style={{ position: "absolute", left: 700, top: 1250, opacity: Math.sin(f / 5 + 2) > 0.3 ? 1 : 0 }}>
        <Spider expression="dizzy" t={f} size={220} />
      </div>
      {pops.map((p, i) =>
        f >= p.start && f < p.start + 18 ? (
          <Impact key={i} f={f - p.start} x={p.x} y={p.y} word={p.word} rot={p.rot} />
        ) : null,
      )}
    </>
  );
};

const World: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const cam = camera(t);
  let sx = 0;
  let sy = 0;
  if (t >= 26.2 && t < 26.8) {
    const s = shake(frame, 18);
    sx = s.x;
    sy = s.y;
  }
  if (t >= 36 && t < 38.5) {
    const s = shake(frame, 10);
    sx = s.x;
    sy = s.y;
  }
  // punch flurry: the camera gets punched toward you
  const punchZoom = t >= 36 && t < 37 ? (Math.floor((t - 36) * 30) % 8 < 4 ? 1.08 : 1) : 1;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${sx}px, ${sy}px) translate(540px, 960px) scale(${cam.s * punchZoom}) translate(${-cam.fx}px, ${-cam.fy}px)`,
        transformOrigin: "0 0",
      }}
    >
      <Room frame={frame} />
      {t >= 26.2 && t < 33 && (
        <Flames f={frame} opacity={interpolate(t, [26.2, 26.5, 32.6, 33], [0, 1, 1, 0], clamp)} />
      )}
      {t < 37 && <Sam t={t} frame={frame} />}
      {/* sparkles in princess moments */}
      {(t < 9 || (t >= 19.5 && t < 23)) && (
        <Sparkles
          f={frame}
          points={[
            [210, 860],
            [880, 840],
            [150, 1180],
            [940, 1120],
            [540, 700],
            [330, 700],
          ]}
        />
      )}
      <Sequence from={Math.round(6.3 * 30)} durationInFrames={60} layout="none">
        <Heart f={frame - Math.round(6.3 * 30)} x={PANDA.x} y={PANDA.y - 170} />
      </Sequence>
      {((t >= 15 && t < 18.5) || (t >= 26.2 && t < 33)) && (
        <AngerMark f={frame - Math.round((t >= 26.2 ? 26.2 : 15) * 30)} x={TEMPLE.x} y={TEMPLE.y} />
      )}
      <SpiderOnThread t={t} frame={frame} />
      {t >= 36 && t < 37 && (
        <Impact f={(frame - 36 * 30) % 8} x={760 + ((frame >> 3) % 2) * 60} y={560} word={(frame >> 3) % 2 ? "BAM!" : "POW!"} />
      )}
      {t >= 37 && <Brawl f={frame - 37 * 30} />}
    </AbsoluteFill>
  );
};

const Captions: React.FC<{ t: number }> = ({ t }) => {
  const line = lineAt(t);
  if (!line) return null;
  const pop = interpolate(t - line.from, [0, 0.12], [0.85, 1], clamp);
  const isSam = line.who === "SAM";
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 170 }}>
      <div
        style={{
          transform: `scale(${pop})`,
          maxWidth: 940,
          padding: "22px 34px",
          borderRadius: 34,
          background: "rgba(255,247,242,0.94)",
          border: `6px solid ${isSam ? "#C0393B" : "#5E5A66"}`,
          fontFamily: "'Arial Rounded MT Bold', 'Nunito', sans-serif",
          color: "#3A221C",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, color: isSam ? "#C0393B" : "#5E5A66", letterSpacing: 2 }}>
          {isSam ? "SAM" : "SPIDER"}
        </div>
        <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.2 }}>{line.text}</div>
      </div>
    </AbsoluteFill>
  );
};

const Sound: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {music.map(([from, to, file], i) => (
        <Sequence key={`m${i}`} from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)} layout="none">
          <Audio
            src={staticFile(`assets/audio/music/${file}.wav`)}
            loop
            volume={(f) => {
              const t = from + f / fps;
              const duck = lines.some((l) => t >= l.from - 0.1 && t < l.to + 0.1) ? 0.12 : 0.28;
              const fadeOut = interpolate(t, [to - 0.25, to], [1, 0], clamp);
              return duck * fadeOut;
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

export const IntroReel: React.FC<IntroProps> = ({ showCaptions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // 7.3: the camera gets knocked over and lands sideways
  const fall = interpolate(t, [38.5, 39.0], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const bounce = t >= 39 ? Math.exp(-(t - 39) * 8) * Math.sin((t - 39) * 40) * 3 : 0;
  const rot = fall * 82 + bounce;
  const fallScale = 1 + fall * 0.85;
  const fallY = fall * 260;

  const fadeIn = interpolate(t, [0, 0.4], [1, 0], clamp);
  const fadeOut = interpolate(t, [40.8, 41.8], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#7A5444", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translateY(${fallY}px) rotate(${rot}deg) scale(${fallScale})`,
          transformOrigin: "540px 960px",
          filter: t >= 38.5 && t < 39 ? "blur(3px)" : undefined,
        }}
      >
        <World t={t} frame={frame} />
      </AbsoluteFill>
      {t >= 36 && t < 37 && <SpeedLines f={frame} opacity={0.8} />}
      {t >= 15 && t < 15.4 && <SpeedLines f={frame} cx={560} cy={1080} opacity={interpolate(t, [15, 15.4], [1, 0])} />}
      {t >= 39 && <LensCrack f={frame - 39 * fps} x={380} y={760} />}
      {showCaptions && t < 38.5 && <Captions t={t} />}
      <Sound />
      <AbsoluteFill style={{ backgroundColor: "white", opacity: fadeIn }} />
      <AbsoluteFill style={{ backgroundColor: "black", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};
