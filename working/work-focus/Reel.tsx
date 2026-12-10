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
import { Spider } from "../../src/characters/Spider";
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
const DESK_Y = 1720;
const LAPTOP = { x: 540, y: 1735, w: 600 };

const shotOf = (t: number) => {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++;
  return i + 1;
};

const poseAt = (t: number): LeadEmotion => {
  const s = shotOf(t);
  if (s === 1) return "determined";
  if (s === 2) return "pointSmile";
  if (s === 3) return "annoyed";
  // the relapse reads as happy drifting, until "no, no" snaps back to determined
  if (s === 5 && t >= MOMENTS.relapse + 0.1 && t < MOMENTS.noNo[0]) return "pointSmile";
  if (s === 4 || s === 5) return "determined";
  return "blank";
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
  if (t >= SHOTS[1]) scale = 1.06;
  // shot 02: gentle side-to-side sway with the singing
  if (t >= SHOTS[1] && t < SHOTS[2]) {
    const amt = lerp(t, 4.1, 4.6, 0, 1);
    rot = Math.sin((t - 4.14) * (Math.PI / 0.66)) * 1.6 * amt;
    dx = Math.sin((t - 4.14) * (Math.PI / 0.66)) * 16 * amt;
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
    const steps = [1.16, 1.28, 1.4, 1.52];
    scale = 1.06;
    MOMENTS.focus.forEach((f, i) => {
      if (t >= f - 0.04) scale = lerp(t, f - 0.04, f + 0.1, i === 0 ? 1.06 : steps[i - 1], steps[i], ease);
    });
    for (const f of MOMENTS.focus) {
      const s = shake(t, f, 0.18, 7);
      dx += s.x;
      dy += s.y;
    }
  }
  // shot 05: drifting, the camera wanders with Sam
  if (t >= SHOTS[4] && t < SHOTS[5]) {
    const amt = lerp(t, 19.4, 20.4, 0, 1) * (1 - lerp(t, 22.05, 22.15, 0, 1));
    rot = Math.sin((t - 19.4) * 2.6) * 1.8 * amt;
    dx = Math.sin((t - 19.4) * 2.6) * 18 * amt;
    for (const n of MOMENTS.noNo) {
      const s = shake(t, n, 0.25, 12);
      dx += s.x;
      dy += s.y;
    }
  }
  // shot 06: slow push into an extreme close-up on the blank face
  if (t >= SHOTS[5]) scale = lerp(t, SHOTS[5], 26.4, 1.52, 2.35, Easing.bezier(0.45, 0, 0.3, 1));
  return { scale, rot, dx, dy };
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
  // shot 05: swaying again, more and more
  if (t >= SHOTS[4] && t < SHOTS[5]) {
    const amt = lerp(t, 19.4, 21.8, 0, 1) * (1 - lerp(t, 22.05, 22.2, 0, 1));
    rot = Math.sin((t - 19.4) * 4.2) * 3.4 * amt;
    dy -= Math.abs(Math.sin((t - 19.4) * 4.2)) * 10 * amt;
  }
  // shot 06: the slow sag of a brain switching off
  if (t >= SHOTS[5]) dy += lerp(t, 23.5, 26.5, 0, 14);
  return (
    <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, transformOrigin: "540px 1920px" }}>
      <LeadRig pose={pose} anchorX={HEAD.x} anchorY={HEAD.y} headbandPx={HEAD.band} />
    </AbsoluteFill>
  );
};

type Note = { x: number; y: number; size: number; color: string; double: boolean; seed: number };

/** Notes that pour out of the laptop in shot 02 (one per sung syllable). */
const SONG_NOTES: (Note & { at: number })[] = MOMENTS.beats.map((b, i) => {
  const side = i % 2 === 0 ? -1 : 1;
  const ring = 1 + (i % 3) * 0.35;
  const y = 1380 - ((i * 131) % 900);
  let x = 540 + side * (300 + ((i * 97) % 170)) * (0.85 + (ring - 1) * 0.25);
  // keep Sam's face clear
  if (y > 640 && y < 1260) x = side < 0 ? Math.min(x, 250) : Math.max(x, 840);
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
/** The note that keeps bobbing a beat too long in shot 03. */
const LATE_NOTE = 5;

const SongNotes: React.FC<{ t: number }> = ({ t }) => {
  if (t < MOMENTS.beats[0] || t >= MOMENTS.notesPop + 0.35) return null;
  const freeze = MOMENTS.noes[0];
  return (
    <Svg>
      {SONG_NOTES.map((n, i) => {
        if (t < n.at) return null;
        const late = i === LATE_NOTE;
        // the late note stops bobbing only after the second "no"
        const stopAt = late ? MOMENTS.noes[1] + 0.15 : freeze;
        const tt = Math.min(t, stopAt);
        const fly = lerp(tt, n.at, n.at + 0.45, 0, 1, ease);
        const x = interpolate(fly, [0, 1], [LAPTOP.x, n.x]);
        const y = interpolate(fly, [0, 1], [LAPTOP.y - 380, n.y]);
        const bob = Math.sin((tt - n.at) * 9 + n.seed) * 14 * fly;
        const rot = Math.sin((tt - n.at) * 6 + n.seed) * 14;
        const pop = lerp(t, MOMENTS.notesPop + (i % 4) * 0.03, MOMENTS.notesPop + 0.2 + (i % 4) * 0.03, 0, 1, ease);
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

/** Notes that sneak back in from the frame edges in shot 05, then scatter on "no, no". */
const SNEAK: (Note & { at: number; fromX: number })[] = MOMENTS.sneakNotes.map((at, i) => ({
  at,
  fromX: i % 2 === 0 ? -120 : 1200,
  x: i % 2 === 0 ? 200 + i * 30 : 880 - i * 30,
  y: 760 + i * 170,
  size: 125,
  color: NOTE_COLORS[(i + 2) % NOTE_COLORS.length],
  double: i % 2 === 1,
  seed: i * 2.3,
}));

const SneakNotes: React.FC<{ t: number }> = ({ t }) => {
  if (t < MOMENTS.sneakNotes[0] || t >= SHOTS[5]) return null;
  const scatter = lerp(t, MOMENTS.noNo[0], MOMENTS.noNo[0] + 0.35, 0, 1, Easing.bezier(0.5, 0, 0.9, 0.5));
  return (
    <Svg>
      {SNEAK.map((n, i) => {
        if (t < n.at) return null;
        const inP = lerp(t, n.at, n.at + 0.9, 0, 1, ease);
        const x0 = interpolate(inP, [0, 1], [n.fromX, n.x]);
        const out = n.fromX < 540 ? -1 : 1;
        const x = x0 + out * scatter * 900;
        const y = n.y + Math.sin((t - n.at) * 7 + n.seed) * 16 - scatter * 300;
        return <MusicNote key={i} x={x} y={y} size={n.size} color={n.color} double={n.double} rot={Math.sin(t * 5 + n.seed) * 12} />;
      })}
    </Svg>
  );
};

/** Warm "party" light in shot 02 (and a hint of it in the relapse), pulsing on the beat. */
const PartyLight: React.FC<{ t: number }> = ({ t }) => {
  const on2 = t >= SHOTS[1] && t < SHOTS[2] ? lerp(t, 4.1, 4.8, 0, 1) : 0;
  const on5 = t >= SHOTS[4] && t < MOMENTS.noNo[0] ? lerp(t, 19.5, 21.5, 0, 0.45) : 0;
  const amt = Math.max(on2, on5);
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

const Flash: React.FC<{ t: number; at: number; peak?: number }> = ({ t, at, peak = 0.35 }) => {
  if (t < at || t > at + 0.2) return null;
  return <AbsoluteFill style={{ backgroundColor: "white", opacity: peak * (1 - (t - at) / 0.2) }} />;
};

// ---------------------------------------------------------------- shot 07: the spider

const SpiderButton: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const drop = lerp(t, MOMENTS.spiderDrop, MOMENTS.spiderDrop + 0.32, 0, 1, Easing.bezier(0.3, 1.4, 0.6, 1));
  const whip = lerp(t, MOMENTS.whip, MOMENTS.whip + 0.2, 0, 1, Easing.bezier(0.6, 0, 0.4, 1));
  // before the whip: small, top-right corner. After: centre of frame, big.
  const x = interpolate(whip, [0, 1], [880, 540]);
  const yEnd = interpolate(whip, [0, 1], [560, 860]);
  const y = interpolate(drop, [0, 1], [-260, yEnd]);
  const size = interpolate(whip, [0, 1], [260, 620]);
  const sway = Math.sin((t - MOMENTS.spiderDrop) * 9) * 4 * (1 - whip);
  return (
    <AbsoluteFill>
      <Svg>
        <line x1={x} y1={-20} x2={x} y2={y - size * 0.32} stroke="#FFFFFF" strokeWidth={4} opacity={0.9} />
      </Svg>
      <div
        style={{
          position: "absolute",
          left: x - size / 2,
          top: y - size / 2,
          transform: `rotate(${sway}deg)`,
          transformOrigin: "50% 0%",
        }}
      >
        <Spider expression={whip > 0.5 ? "laugh" : "smirk"} t={frame} size={size} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- reel

const Picture: React.FC<{ t: number; frame: number; fps: number }> = ({ t, frame, fps }) => {
  const cam = camera(t);
  const whip = t >= MOMENTS.whip ? lerp(t, MOMENTS.whip, MOMENTS.whip + 0.2, 0, 1, Easing.bezier(0.6, 0, 0.4, 1)) : 0;
  const blur = t >= MOMENTS.whip ? Math.sin(Math.min(1, whip) * Math.PI) * 24 : 0;
  const shine = t >= MOMENTS.shine ? lerp(t, MOMENTS.shine, MOMENTS.shine + 0.7, 0, 1, Easing.linear) : 0;
  const glow = 0.6 + (t >= SHOTS[1] && t < SHOTS[2] ? 0.4 * beatHop(t) : 0);
  // the zone-out drains a little colour
  const grey = t >= SHOTS[5] ? lerp(t, 23.0, 26.4, 0, 0.35) : 0;
  return (
    <AbsoluteFill style={{ filter: `grayscale(${grey})` }}>
      <AbsoluteFill
        style={{
          transform: `translate(${cam.dx - whip * 700}px, ${cam.dy}px) rotate(${cam.rot}deg) scale(${cam.scale})`,
          transformOrigin: `${FACE.x}px ${FACE.y}px`,
          filter: blur > 0.5 ? `blur(${blur}px)` : undefined,
        }}
      >
        <Room frame={frame} />
        <Sam t={t} />
        <Svg>
          <Desk y={DESK_Y} />
          <Laptop x={LAPTOP.x} y={LAPTOP.y} w={LAPTOP.w} glow={glow} shine={shine} />
        </Svg>
        <SongNotes t={t} />
        <SneakNotes t={t} />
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
      {t >= MOMENTS.noes[0] && t < SHOTS[3] && <AngerMark f={Math.round((t - MOMENTS.noes[0]) * fps)} x={800} y={640} size={120} />}
      {t >= MOMENTS.noNo[0] && t < SHOTS[5] && <AngerMark f={Math.round((t - MOMENTS.noNo[0]) * fps)} x={780} y={560} size={100} />}
      {/* the FOCUS meter: screen space, top left */}
      {t < MOMENTS.whip + 0.1 && (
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
      {t >= MOMENTS.spiderDrop && <SpiderButton t={t} frame={frame} />}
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
