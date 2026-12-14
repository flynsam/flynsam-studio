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
import { Room } from "../../src/backgrounds/Room";
import { LeadRig } from "../../src/characters/LeadRig";
import { LeadEmotion, PandaPose, leadPose, pandaPose } from "../../src/characters/lead";
import { DustPuff } from "../../src/effects/DustPuff";
import { LayerProps, Stem, plays } from "../../src/lib/layers";
import { sfx as sfxFile } from "../../src/lib/sfx-library";
import { FriendHand } from "../../src/props/FriendHand";
import { Desk } from "../../src/props/Laptop";
import { Phone } from "../../src/props/Phone";
import { Line, MOMENTS, REEL_SECONDS, SHOTS, VOICE, lineAt, lines, music, sfx } from "./timeline";

const lineWith = (en: string) => lines.find((l) => l.en === en) as Line;
const HERE = lineWith("Here.");
const ROAST = lines.find((l) => l.who === "SAM") as Line;
const YOUR_PHONE = lineWith("It's your phone.");
const HEHE = lineWith("hehe...");

/**
 * The Awkward Reveal. Script: scripts/awkward-reveal.md. Shot list, continuity and
 * cue sheet: ./production.md. Timings: ./timeline.ts. Canvas 1080x1920, 30 fps.
 *
 * Sam's standing direction: still character art (no mouth or eye animation); motion
 * comes from the camera, whole-body moves, props and effects. Subtitles at the top.
 * Screen direction: the friend is always off frame-left; Sam exits frame-right.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);
const easeIn = Easing.bezier(0.55, 0, 1, 0.45);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const lerp = (t: number, a: number, b: number, from: number, to: number, e = easeInOut) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

/** Medium shot: where Sam's headband sits for the front-facing poses. */
const HEAD = { x: 620, y: 740, band: 430 };
/** The side-on `sneakAway` pose has a narrow headband: this band keeps her the same size. */
const SNEAK_HEAD = { x: 513, y: 775, band: 265 };
/** The friend's phone in the medium shot: held up at frame-left, tilted toward Sam. */
const HELD = { x: 125, y: 1080, s: 0.62, rot: 12 };
/** Where the panda sits in the `sneakAway` pose (head centre, screen px, before walking). */
const SNEAK_PANDA = { x: 414, y: 1267 };
/**
 * Rev 2 (Sam: "character is floating"): a desk in front of Sam hides the bottom
 * edge of the half-body art, in every shot of the room.
 */
const DESK_Y = 1640;
const FrontDesk: React.FC = () => (
  <Svg>
    <Desk y={DESK_Y} />
  </Svg>
);
/** How far Sam walks before the zip (two steps). */
const STEP = 110;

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

const Svg: React.FC<{ children: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", opacity }}>
    {children}
  </svg>
);

/** Camera: zoom about a point, plus a pan/shake offset. */
const Cam: React.FC<{ z?: number; ox?: number; oy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({
  z = 1,
  ox = 540,
  oy = 960,
  dx = 0,
  dy = 0,
  children,
}) => (
  <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) scale(${z})`, transformOrigin: `${ox}px ${oy}px` }}>
    {children}
  </AbsoluteFill>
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
  sx?: number;
  blur?: number;
}> = ({ pose, t, head = HEAD, dx = 0, dy = 0, rot = 0, scale = 1, sx = 1, blur = 0 }) => {
  const idle = Math.sin(t * 2.2) * 3;
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${dx}px, ${dy + idle}px) rotate(${rot}deg) scale(${scale * sx}, ${scale})`,
        transformOrigin: "560px 1920px",
        filter: blur ? `blur(${blur}px)` : undefined,
      }}
    >
      <LeadRig pose={pose} anchorX={head.x} anchorY={head.y} headbandPx={head.band} />
    </AbsoluteFill>
  );
};

/** The friend's hand holding the phone (back of the phone to camera, screen toward Sam). */
const HeldPhone: React.FC<{ dx?: number; empty?: boolean; curl?: number }> = ({ dx = 0, empty = false, curl = 0 }) => (
  <Svg>
    <g transform={`translate(${dx},0)`}>
      <FriendHand x={HELD.x} y={HELD.y} s={HELD.s} rot={HELD.rot} part="back" curl={curl} />
      {!empty && <Phone x={HELD.x} y={HELD.y} s={HELD.s} rot={HELD.rot} side="back" />}
      {!empty && <FriendHand x={HELD.x} y={HELD.y} s={HELD.s} rot={HELD.rot} part="front" curl={curl} />}
    </g>
  </Svg>
);

/** Little laugh marks that pop round Sam's head while she laughs. */
const LaughMarks: React.FC<{ t: number; from: number; to: number }> = ({ t, from, to }) => {
  if (t < from || t > to) return null;
  const words = [
    { x: 300, y: 690, r: -14, d: 0 },
    { x: 860, y: 640, r: 12, d: 0.35 },
    { x: 250, y: 860, r: -8, d: 0.7 },
  ];
  return (
    <Svg>
      {words.map((w, i) => {
        const local = (t - from - w.d) % 1.05;
        if (t - from < w.d) return null;
        const s = interpolate(local, [0, 0.12, 0.8, 1.05], [0.3, 1.1, 1, 0], clamp);
        return (
          <text
            key={i}
            x={w.x}
            y={w.y - local * 40}
            transform={`rotate(${w.r}, ${w.x}, ${w.y})`}
            textAnchor="middle"
            fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
            fontWeight={900}
            fontSize={64 * s}
            fill="#F5D6CB"
            stroke="#3A221C"
            strokeWidth={8}
            paintOrder="stroke"
            opacity={s > 0 ? 1 : 0}
          >
            HA
          </text>
        );
      })}
    </Svg>
  );
};

/** Deadpan speech bubble from the off-screen friend. English only (Sam, rev 1). */
const Bubble: React.FC<{ t: number; line: Line }> = ({ t, line }) => {
  const { from, to, en } = line;
  if (t < from || t >= to) return null;
  const s = interpolate(t - from, [0, 0.1, 0.16], [0.6, 1.06, 1], clamp);
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "60px 560px" }}>
      <Svg>
        <path d="M150,470 L0,560 L210,520 Z" fill="#FFFFFF" stroke="#3A221C" strokeWidth={8} strokeLinejoin="round" />
        <rect x={120} y={330} width={720} height={210} rx={60} fill="#FFFFFF" stroke="#3A221C" strokeWidth={8} />
        <path d="M152,470 L40,546 L214,516" fill="#FFFFFF" />
        <text x={480} y={458} textAnchor="middle" fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={900} fontSize={66} fill="#3A221C">
          {en}
        </text>
      </Svg>
    </AbsoluteFill>
  );
};

/** Blue "shock" flash lines for the freeze. */
const FreezeLines: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const p = t - at;
  if (p < 0 || p > 0.5) return null;
  const o = interpolate(p, [0, 0.05, 0.5], [0, 1, 0], clamp);
  return (
    <Svg opacity={o}>
      {[-60, -25, 15, 55].map((a, i) => {
        const r1 = 430 + i * 6;
        const r2 = 560 + i * 6;
        const rad = ((a - 90) * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={600 + Math.cos(rad) * r1}
            y1={980 + Math.sin(rad) * r1}
            x2={600 + Math.cos(rad) * r2}
            y2={980 + Math.sin(rad) * r2}
            stroke="#3A221C"
            strokeWidth={12}
            strokeLinecap="round"
          />
        );
      })}
    </Svg>
  );
};

// ---------------------------------------------------------------- shots

/** 01 The roast: the phone slides in, Sam leans in, then bursts out laughing and points. */
const Shot01: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const handIn = lerp(t, MOMENTS.phoneIn, MOMENTS.phoneIn + 0.3, -420, 0, ease);
  // rev 1: a beat of waiting first; Sam leans in, curious, while the friend says "Here."
  const lean = lerp(t, 0.4, MOMENTS.laugh, 0, -18, ease);
  const laughing = t >= MOMENTS.laugh;
  // the laugh: whole-body shake, decaying a little between bursts
  const burst = laughing ? 0.6 + 0.4 * Math.abs(Math.sin((t - MOMENTS.laugh) * 2.4)) : 0;
  const rot = laughing ? Math.sin(t * 30) * 1.6 * burst - 1.5 : lean * 0.08;
  const dy = laughing ? Math.abs(Math.sin(t * 15)) * -10 * burst : 0;
  const pop = laughing ? interpolate(t - MOMENTS.laugh, [0, 0.08, 0.16], [1, 1.05, 1], clamp) : 1;
  // punch-in on "IDI"; zoom about the right side so the panda's ears stay in frame
  const z = lerp(t, MOMENTS.punchIn, MOMENTS.punchIn + 0.1, 1, 1.08, ease);
  return (
    <Cam z={z} ox={1000} oy={1150}>
      <Room frame={frame} />
      <Sam pose={laughing ? "laughPoint" : "surprised"} t={t} dx={lean} dy={dy} rot={rot} scale={pop} />
      <FrontDesk />
      <HeldPhone dx={handIn} />
      <LaughMarks t={t} from={MOMENTS.laugh + 0.1} to={ROAST.to} />
      <Bubble t={t} line={HERE} />
    </Cam>
  );
};

/** 02 The reveal: insert on the phone, then back to Sam frozen mid-laugh. */
const Shot02: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  if (t < MOMENTS.frozen) {
    const flip = lerp(t, MOMENTS.flip, MOMENTS.flip + 0.3, 0, 1, easeInOut);
    const wake = lerp(t, MOMENTS.wake, MOMENTS.wake + 0.08, 0, 1, ease);
    const press = t >= MOMENTS.wake - 0.05 && t < MOMENTS.wake + 0.12;
    const settle = interpolate(t, [SHOTS[1], SHOTS[1] + 0.25], [1.06, 1], { ...clamp, easing: ease });
    const P = { x: 560, y: 1080, s: 1.9 };
    return (
      <Cam z={settle} ox={560} oy={1080}>
        <AbsoluteFill style={{ filter: "blur(22px) brightness(1.04)", transform: "scale(1.25)" }}>
          <Room frame={frame} />
        </AbsoluteFill>
        <Svg>
          <FriendHand x={P.x} y={P.y} s={P.s} part="back" />
          <Phone
            x={P.x}
            y={P.y}
            s={P.s}
            flip={flip}
            wake={wake}
            wallpaper={leadPose("pointSmile")}
            id="reveal"
          />
          <FriendHand x={P.x} y={P.y} s={P.s} part="front" />
          {press && (
            <circle cx={P.x + 100 * P.s + 10} cy={P.y - 64 * P.s} r={36} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.9} />
          )}
        </Svg>
        <Bubble t={t} line={YOUR_PHONE} />
      </Cam>
    );
  }
  // frozen: hard hold, slow creep in
  const z = lerp(t, MOMENTS.frozen, SHOTS[2], 1, 1.04, (x) => x);
  return (
    <Cam z={z} ox={620} oy={1000}>
      <Room frame={frame} />
      <Sam pose="frozenLaugh" t={0} />
      <FrontDesk />
      <HeldPhone />
      <FreezeLines t={t} at={MOMENTS.frozen} />
    </Cam>
  );
};

/** 03 Processing: close-up, forced smile, the panda side-eyes her. Crickets. */
const Shot03: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const z = lerp(t, SHOTS[2], SHOTS[3], 1.28, 1.42, (x) => x);
  // a tiny shrug on "Hehe..."
  const shrug = interpolate(t, [HEHE.from, HEHE.from + 0.15, HEHE.from + 0.45], [0, -14, 0], clamp);
  return (
    <Cam z={z} ox={900} oy={1000}>
      <Room frame={frame} />
      <Sam pose="awkwardSmile" t={t} dx={-80} dy={shrug} />
      <FrontDesk />
    </Cam>
  );
};

/** 04 The escape: snatch, turn, "Anyway...", two casual steps, then ZIP. The panda stays. */
const Shot04: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const { fps } = useVideoConfig();
  const turned = t >= MOMENTS.turn;
  // the snatch: the phone flies from the friend's hand to Sam's chest
  const snatch = lerp(t, MOMENTS.snatch, MOMENTS.snatch + 0.12, 0, 1, easeIn);
  const phoneX = interpolate(snatch, [0, 1], [HELD.x, 600]);
  const phoneY = interpolate(snatch, [0, 1], [HELD.y, 1330]);
  // the friend's empty hand twitches, then leaves
  const handOut = lerp(t, MOMENTS.snatch + 0.5, MOMENTS.snatch + 0.8, 0, -460, easeIn);
  const curl = t > MOMENTS.snatch ? 0.4 + 0.25 * Math.sin((t - MOMENTS.snatch) * 30) * Math.max(0, 1 - (t - MOMENTS.snatch) * 2) : 0;
  // walk: two steps, each a slide with a bob
  let walk = 0;
  let bob = 0;
  MOMENTS.steps.forEach((s) => {
    const p = interpolate(t, [s, s + 0.35], [0, 1], clamp);
    walk += STEP * easeInOut(p);
    bob += -22 * Math.sin(Math.PI * p);
  });
  // zip
  const zp = interpolate(t, [MOMENTS.zip - 0.08, MOMENTS.zip, MOMENTS.zip + 0.15], [0, -30, 1400], { ...clamp, easing: easeIn });
  const gone = t >= MOMENTS.zip + 0.15;
  const stretch = t >= MOMENTS.zip && !gone ? 1.35 : 1;
  const blur = t >= MOMENTS.zip && !gone ? 10 : 0;
  const turnPop = turned ? interpolate(t - MOMENTS.turn, [0, 0.07, 0.14], [0.92, 1.04, 1], clamp) : 1;
  const zipFrame = Math.round((t - MOMENTS.zip) * fps);
  const panda = { x: SNEAK_PANDA.x + STEP * MOMENTS.steps.length, y: SNEAK_PANDA.y };
  const kick = shake(t, MOMENTS.zip, 0.25, 10);
  return (
    <Cam dx={kick.x} dy={kick.y}>
      <Room frame={frame} />
      {!turned && <Sam pose="awkwardSmile" t={t} />}
      {turned && !gone && (
        <Sam pose="sneakAway" t={t} head={SNEAK_HEAD} dx={walk + zp} dy={bob} sx={stretch * turnPop} blur={blur} />
      )}
      <FrontDesk />
      {t >= MOMENTS.zip && <FloatingPanda t={t} x={panda.x} y={panda.y} />}
      <Svg>
        <DustPuff f={zipFrame} cx={panda.x + 40} cy={panda.y + 120} dir={1} s={1.3} />
      </Svg>
      <HeldPhone dx={handOut} empty={snatch > 0} curl={curl} />
      {snatch > 0 && !turned && (
        <Svg>
          <Phone x={phoneX} y={phoneY} s={HELD.s} rot={HELD.rot * (1 - snatch)} side="back" />
        </Svg>
      )}
    </Cam>
  );
};

/** The panda alone, floating where Sam's shoulder was (Sam's panda-only art). */
const FloatingPanda: React.FC<{ t: number; x: number; y: number; art?: PandaPose; rot?: number; dy?: number }> = ({
  x,
  y,
  art = "deadpan",
  rot = 0,
  dy = 0,
}) => {
  // the same size as on Sam's shoulder; head centre about 0.47 widths down the drawing
  const w = 250;
  return (
    <Img
      src={pandaPose(art)}
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - w * 0.47 + dy,
        width: w,
        transform: `rotate(${rot}deg)`,
        transformOrigin: `${w / 2}px ${w * 0.47}px`,
      }}
    />
  );
};

/** 05 The panda's verdict: stare, head shake, uh-oh, gravity. */
const Shot05: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const panda = { x: SNEAK_PANDA.x + STEP * MOMENTS.steps.length, y: SNEAK_PANDA.y };
  const z = lerp(t, SHOTS[4], SHOTS[4] + 0.5, 1.45, 1.6, ease);
  const shakeP = t - MOMENTS.shake;
  const headShake = shakeP > 0 && shakeP < 1 ? Math.sin(shakeP * Math.PI * 6) * 7 * (1 - shakeP * 0.4) : 0;
  const uhOh = t >= MOMENTS.uhOh && t < MOMENTS.lookBack;
  const wiggle = uhOh ? Math.sin(t * 60) * 3 : 0;
  const fallT = Math.max(0, t - MOMENTS.fall);
  const fall = 7000 * fallT * fallT;
  const kick = shake(t, MOMENTS.bonk, 0.3, 14);
  return (
    <Cam z={z} ox={panda.x} oy={panda.y + 60} dx={kick.x} dy={kick.y}>
      <Room frame={frame} />
      <FrontDesk />
      <FloatingPanda t={t} x={panda.x + wiggle} y={panda.y} art={uhOh ? "uhOh" : "deadpan"} rot={headShake} dy={fall} />
    </Cam>
  );
};

const ShotAt: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  switch (shotOf(t)) {
    case 1:
      return <Shot01 t={t} frame={frame} />;
    case 2:
      return <Shot02 t={t} frame={frame} />;
    case 3:
      return <Shot03 t={t} frame={frame} />;
    case 4:
      return <Shot04 t={t} frame={frame} />;
    default:
      return <Shot05 t={t} frame={frame} />;
  }
};

export const AwkwardRevealReel: React.FC<LayerProps> = ({ showCaptions, stem = "mix" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#F7D9D6", overflow: "hidden" }}>
      <ShotAt t={t} frame={frame} />
      {t >= MOMENTS.black && <AbsoluteFill style={{ backgroundColor: "#000000" }} />}
      {showCaptions && <Captions t={t} lang="en" />}
      <Sound stem={stem} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- captions + sound

export type SubLang = "en" | "te" | "both";

/** Subtitles at the top. The friend's line is a bubble in the picture, so it has no subtitle. */
export const Captions: React.FC<{ t: number; lang?: SubLang }> = ({ t, lang = "en" }) => {
  const line = lineAt(t);
  if (!line || line.who !== "SAM") return null;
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
export const AwkwardRevealCaptions: React.FC<{ lang?: SubLang }> = ({ lang = "en" }) => {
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
