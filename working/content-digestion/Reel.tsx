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
import { Meadow } from "../../src/backgrounds/Meadow";
import { Room } from "../../src/backgrounds/Room";
import { AnimalKind, FarmAnimal, chewOpen } from "../../src/characters/FarmAnimals";
import { LeadRig } from "../../src/characters/LeadRig";
import { LeadEmotion } from "../../src/characters/lead";
import { Sparkles, Star4 } from "../../src/effects";
import { FocusMeter } from "../../src/effects/FocusMeter";
import { TAG_COLORS, TimeTag } from "../../src/effects/TimeTag";
import { LayerProps, Stem, plays } from "../../src/lib/layers";
import { sfx as sfxFile } from "../../src/lib/sfx-library";
import { BookStack, Headphones, PhoneReel } from "../../src/props/ContentIcons";
import { Muffin, Patty, Pellets } from "../../src/props/Droppings";
import { GrassPile } from "../../src/props/GrassPile";
import { MOMENTS, REEL_SECONDS, SHOTS, VOICE, lineAt, music, sfx } from "./timeline";

/**
 * Content Digestion. Script: scripts/content-digestion.md (option B). Shot list,
 * continuity and cue sheet: ./production.md. Timings: ./timeline.ts. 1080x1920, 30 fps.
 *
 * Sam is still art: no mouth movement or blinks (Sam, 2026-12-14); motion comes
 * from the camera, whole-body moves, props and effects. Subtitles at the top. Meadow layout, left to right:
 * goat, cow (behind the pile), horse; their outputs land behind them in the same order.
 */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.33, 1, 0.68, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
const lerp = (t: number, a: number, b: number, from: number, to: number, e = easeInOut) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });
const back = (p: number) => {
  const c = 1.9;
  const q = Math.min(1, Math.max(0, p)) - 1;
  return 1 + (c + 1) * q * q * q + c * q * q;
};

/** The medium shot: where Sam's headband sits (same in every room shot). */
const HEAD = { x: 560, y: 720, band: 520 };
/** Zoom origin that keeps both Sam and the panda (ears included) in frame. */
const PANDA_SAFE = { x: 760, y: 1080 };

const shotOf = (t: number) => {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++;
  return i; // 0-based: 0=01, 1=02, 2=03, 3=03b, 4=04, 5=05, 6=06
};

const Svg: React.FC<{ children: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", opacity }}>
    {children}
  </svg>
);

// ---------------------------------------------------------------- the meadow (01, 02)

/** Where everything stands in the meadow (continuity D). */
const FARM = {
  goat: { x: 250, y: 1580, face: 1 as const, s: 1.0 },
  cow: { x: 560, y: 1360, face: 1 as const, s: 0.95 },
  horse: { x: 850, y: 1580, face: -1 as const, s: 1.0 },
  pile: { x: 545, y: 1560 },
  pellets: { x: 115, y: 1630 },
  patty: { x: 375, y: 1400 },
  muffin: { x: 970, y: 1640 },
};

/** Hop-in: a pop up from nothing with a squash on landing. */
const hopIn = (t: number, at: number) => {
  const p = (t - at) / 0.4;
  if (p <= 0) return null;
  const k = back(p * 1.2);
  const dy = p < 1 ? -Math.sin(p * Math.PI) * 120 : 0;
  const land = p >= 1 && p < 1.5 ? 1 + Math.sin(((p - 1) / 0.5) * Math.PI) * 0.18 : 1;
  return { k, dy, squash: land };
};

/** Meadow camera: [time, focus x, focus y, zoom]. The focus point sits at screen (540, 1150). */
const CAM: [number, number, number, number][] = [
  [0, 540, 1450, 1.22],
  [6.75, 540, 1450, 1.36],
  [7.2, 190, 1520, 1.55],
  [9.2, 200, 1520, 1.62],
  [9.6, 470, 1340, 1.5],
  [10.75, 480, 1340, 1.56],
  [11.1, 900, 1480, 1.55],
  [12.2, 900, 1470, 1.68],
  [12.6, 560, 1460, 1.05],
  [13.45, 560, 1460, 1.07],
];

const camAt = (t: number) => {
  for (let i = 0; i + 1 < CAM.length; i++) {
    const [a, ax, ay, ak] = CAM[i];
    const [b, bx, by, bk] = CAM[i + 1];
    if (t <= b) {
      // shot 01's push is linear; the visits in shot 02 ease
      const e = i === 0 ? Easing.linear : easeInOut;
      return { x: lerp(t, a, b, ax, bx, e), y: lerp(t, a, b, ay, by, e), k: lerp(t, a, b, ak, bk, e) };
    }
  }
  const [, x, y, k] = CAM[CAM.length - 1];
  return { x, y, k };
};

const camTransform = (c: { x: number; y: number; k: number }) => {
  const tx = Math.min(0, Math.max(1080 - 1080 * c.k, 540 - c.x * c.k));
  const ty = Math.min(0, Math.max(1920 - 1920 * c.k, 1150 - c.y * c.k));
  return `translate(${tx}px, ${ty}px) scale(${c.k})`;
};

const Animal: React.FC<{ kind: AnimalKind; t: number; at: number; look?: number }> = ({ kind, t, at, look = 0 }) => {
  const h = hopIn(t, at);
  if (!h) return null;
  const pos = FARM[kind];
  const eat = lerp(t, MOMENTS.graze - 0.1, MOMENTS.graze + 0.15, 0, 1);
  // each one chews slightly out of step so the field feels alive
  const chew = eat > 0.5 && look < 0.5 ? chewOpen(t + (kind === "cow" ? 0.11 : kind === "horse" ? 0.05 : 0)) : 0;
  return (
    <g transform={`translate(${pos.x},${pos.y}) scale(${h.k}) translate(${-pos.x},${-pos.y})`}>
      <FarmAnimal kind={kind} {...pos} eat={eat} chew={chew} look={look} dy={h.dy} squash={h.squash} t={t} />
    </g>
  );
};

const MeadowShots: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const drop = (at: number) => lerp(t, at, at + 0.55, 0, 1, Easing.linear);
  const tagPop = (at: number) => lerp(t, at, at + 0.3, 0, 1, Easing.linear);
  // the horse turns to camera on "Horse..." and holds through the muffin
  const horseLook = t >= MOMENTS.horseLook && t < MOMENTS.wide ? 1 : 0;
  const pileLeft = lerp(t, MOMENTS.graze, SHOTS[2], 1, 0.75, Easing.linear);
  const sameTag = tagPop(MOMENTS.sameTag);
  const sameTagOut = lerp(t, SHOTS[1] - 0.2, SHOTS[1], 1, 0);
  // rev 3: "Ree, ni kosam" over the empty meadow
  const forYou = tagPop(MOMENTS.forYouTag);
  const forYouOut = lerp(t, MOMENTS.goatIn - 0.25, MOMENTS.goatIn, 1, 0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: camTransform(camAt(t)), transformOrigin: "0 0" }}>
        <Meadow frame={frame} />
        <Svg>
          <Animal kind="cow" t={t} at={MOMENTS.cowIn} />
          <Patty {...FARM.patty} drop={drop(MOMENTS.patty)} s={0.95} />
          <GrassPile {...FARM.pile} t={t} amount={pileLeft} />
          <Animal kind="goat" t={t} at={MOMENTS.goatIn} />
          <Animal kind="horse" t={t} at={MOMENTS.horseIn} look={horseLook} />
          <Pellets {...FARM.pellets} drop={drop(MOMENTS.pellets)} />
          <Muffin {...FARM.muffin} drop={drop(MOMENTS.muffin)} />
          <TimeTag x={FARM.pellets.x + 110} y={FARM.pellets.y - 140} text="PELLETS" color="#E6C79C" pop={tagPop(MOMENTS.pellets + 0.3)} size={40} rot={-5} />
          <TimeTag x={FARM.patty.x - 10} y={FARM.patty.y - 120} text="PATTIES" color="#E6C79C" pop={tagPop(MOMENTS.patty + 0.3)} size={40} rot={4} />
          <TimeTag x={FARM.muffin.x - 70} y={FARM.muffin.y - 230} text="MUFFINS" color="#FFB3C7" pop={tagPop(MOMENTS.muffin + 0.2)} size={40} rot={-4} />
          {t >= MOMENTS.muffin + 0.05 && (
            <>
              <Star4 x={FARM.muffin.x - 50} y={FARM.muffin.y - 110} r={22 * lerp(t, MOMENTS.muffin, MOMENTS.muffin + 0.25, 0, 1, ease)} color="#FFE58A" rot={t * 120} />
              <Star4 x={FARM.muffin.x + 40} y={FARM.muffin.y - 70} r={16 * lerp(t, MOMENTS.muffin + 0.1, MOMENTS.muffin + 0.35, 0, 1, ease)} color="#FFFFFF" rot={-t * 140} />
            </>
          )}
        </Svg>
      </AbsoluteFill>
      {/* screen-space tag for shot 01 */}
      <Svg opacity={forYouOut}>
        <TimeTag x={540} y={640} text="FOR YOU" color={TAG_COLORS.now} pop={forYou} size={72} rot={3} />
      </Svg>
      <Svg opacity={sameTagOut}>
        <TimeTag x={540} y={640} text="SAME GRASS" color={TAG_COLORS.done} pop={sameTag} size={72} rot={-3} />
      </Svg>
      {t >= MOMENTS.sameTag && t < MOMENTS.sameTag + 0.6 && <Sparkles f={frame} points={[[230, 600], [850, 610], [540, 740]]} size={32} />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Sam in the pink room (03 to 06)

/** Sam: still art moved as a whole. No mouth movement (Sam, 2026-12-14). */
const Sam: React.FC<{ pose: LeadEmotion; t: number; dy?: number }> = ({ pose, t, dy = 0 }) => {
  const idle = Math.sin(t * 2.2) * 3;
  return (
    <AbsoluteFill style={{ transform: `translateY(${dy + idle}px)` }}>
      <LeadRig pose={pose} anchorX={HEAD.x} anchorY={HEAD.y} headbandPx={HEAD.band} />
    </AbsoluteFill>
  );
};

/** The content Sam has piled up (viewer's left, clear of the panda). */
const ContentStack: React.FC<{ t: number }> = ({ t }) => {
  const pop = (at: number) => lerp(t, at, at + 0.35, 0, 1, Easing.linear);
  // each icon flies in from the left edge as it pops
  const fly = (at: number) => lerp(t, at - 0.15, at + 0.1, -260, 0, ease);
  return (
    <Svg>
      <PhoneReel x={130 + fly(MOMENTS.reels)} y={1700} s={0.95} pop={pop(MOMENTS.reels)} rot={-8} t={t} />
      <BookStack x={135 + fly(MOMENTS.books)} y={1480} s={0.75} pop={pop(MOMENTS.books)} rot={4} />
      <Headphones x={125 + fly(MOMENTS.podcasts)} y={1270} s={0.85} pop={pop(MOMENTS.podcasts)} rot={-6} t={t} />
    </Svg>
  );
};

const intakeLevel = (t: number) =>
  lerp(t, MOMENTS.podcasts, MOMENTS.podcasts + 0.3, 0, 0.34) +
  lerp(t, MOMENTS.books, MOMENTS.books + 0.3, 0, 0.33) +
  lerp(t, MOMENTS.reels, MOMENTS.reels + 0.3, 0, 0.33);

const RoomShot: React.FC<{
  t: number;
  frame: number;
  pose: LeadEmotion;
  zoom?: number;
  stack?: boolean;
  children?: React.ReactNode;
}> = ({ t, frame, pose, zoom = 1, stack = false, children }) => (
  <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: `${PANDA_SAFE.x}px ${PANDA_SAFE.y}px` }}>
    <Room frame={frame} />
    <Sam pose={pose} t={t} />
    {stack && <ContentStack t={t} />}
    {children}
  </AbsoluteFill>
);

/** Shot 03: "grass = grass = grass, so why?" */
const GrassSum: React.FC<{ t: number }> = ({ t }) => {
  const p = lerp(t, MOMENTS.sum, MOMENTS.sum + 0.35, 0, 1, Easing.linear);
  if (p <= 0) return null;
  const q = lerp(t, MOMENTS.question, MOMENTS.question + 0.3, 0, 1, Easing.linear);
  const k = back(p);
  const tuft = (x: number) => (
    <g transform={`translate(${x},0) scale(0.32)`} key={x}>
      <GrassPile x={0} y={60} t={t} />
    </g>
  );
  const eq = (x: number, s: string) => (
    <text x={x} y={20} textAnchor="middle" dominantBaseline="central" fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif" fontWeight={900} fontSize={60} fill="#3A221C">
      {s}
    </text>
  );
  return (
    <Svg>
      <g transform={`translate(430,560) scale(${k})`}>
        <rect x={-330} y={-70} width={660} height={140} rx={40} fill="#FFF7F2" stroke="#3A221C" strokeWidth={6} />
        {tuft(-250)}
        {eq(-160, "=")}
        {tuft(-70)}
        {eq(20, "=")}
        {tuft(110)}
        {eq(220, "→")}
      </g>
      {q > 0 && (
        <text
          x={760}
          y={575}
          textAnchor="middle"
          dominantBaseline="central"
          transform={`translate(760,575) scale(${back(q) * 1.0}) rotate(${Math.sin(t * 9) * 6}) translate(-760,-575)`}
          fontFamily="'Arial Rounded MT Bold', 'Nunito', sans-serif"
          fontWeight={900}
          fontSize={170}
          fill="#FFD27A"
          stroke="#3A221C"
          strokeWidth={9}
          paintOrder="stroke"
        >
          ?
        </text>
      )}
    </Svg>
  );
};

const Shot03: React.FC<{ t: number; frame: number }> = ({ t, frame }) => (
  <RoomShot t={t} frame={frame} pose="surprised">
    <GrassSum t={t} />
  </RoomShot>
);

/** Shot 04: the binge, with a quickening push-in. */
const Shot04a: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const zoom = lerp(t, SHOTS[4], SHOTS[5], 1.0, 1.12, Easing.bezier(0.5, 0, 0.9, 0.6));
  return (
    <AbsoluteFill>
      <RoomShot t={t} frame={frame} pose="focusStrain" zoom={zoom} stack />
      <Svg>
        <FocusMeter x={36} y={500} level={intakeLevel(t)} t={t} label="CONTENT" scale={0.85} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Shot 03b (rev 3): "Inko example ivvana?" Sam offers a second example. */
const Shot03b: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const zoom = lerp(t, SHOTS[3], SHOTS[4], 1.0, 1.05, Easing.linear);
  const tag = lerp(t, SHOTS[3] + 0.35, SHOTS[3] + 0.65, 0, 1, Easing.linear);
  return (
    <AbsoluteFill>
      <RoomShot t={t} frame={frame} pose="pointSmile" zoom={zoom} />
      <Svg>
        <TimeTag x={330} y={600} text="EXAMPLE #2" color={TAG_COLORS.future} pop={tag} size={56} rot={-5} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Shot 05: intake full, life progress zero. */
const Shot05: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const life = lerp(t, MOMENTS.lifeMeter, MOMENTS.lifeMeter + 0.3, 0, 1, Easing.linear);
  return (
    <AbsoluteFill>
      {/* rev 3: a small deadpan punch-in on "Yup." */}
      <RoomShot t={t} frame={frame} pose="blank" stack zoom={1 + lerp(t, MOMENTS.yup - 0.03, MOMENTS.yup + 0.1, 0, 0.08, ease)} />
      <Svg>
        <FocusMeter x={36} y={500} level={1} t={t} label="CONTENT" scale={0.85} />
        {life > 0 && (
          <g transform={`translate(${738 + 153},${500 + 64}) scale(${back(life)}) translate(${-738 - 153},${-500 - 64})`}>
            <FocusMeter x={738} y={500} level={0} t={t} label="LIFE" scale={0.85} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

/** Shot 06: the punchline close-up, then (rev 2) three cows pop up chewing on "you are all cows". */
const Shot06: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const d = MOMENTS.digestion;
  const zoom = 1.3 + lerp(t, d - 0.04, d + 0.1, 0, 0.18, ease);
  const kinds: AnimalKind[] = ["cow", "cow", "cow"];
  return (
    <AbsoluteFill>
      <RoomShot t={t} frame={frame} pose="smug" zoom={zoom} stack />
      {/* a quick flash on the hit */}
      {t >= d && t < d + 0.2 && <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: 0.35 * (1 - (t - d) / 0.2) }} />}
      <Svg>
        {kinds.map((k, i) => {
          const at = MOMENTS.animalsPop + i * 0.08;
          const p = lerp(t, at, at + 0.35, 0, 1, Easing.linear);
          if (p <= 0) return null;
          const rise = (1 - back(p)) * 380;
          const nod = Math.sin((t - at) * 6) * 8;
          return (
            <FarmAnimal
              key={i}
              kind={k}
              x={[220, 540, 840][i]}
              y={1950}
              s={0.95}
              look={1}
              chew={chewOpen(t + i * 0.07)}
              dy={rise + nod}
              t={t}
            />
          );
        })}
      </Svg>
    </AbsoluteFill>
  );
};

/** The shot for time t, before any transition. */
const ShotAt: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const s = shotOf(t);
  if (s <= 1) return <MeadowShots t={t} frame={frame} />;
  if (s === 2) return <Shot03 t={t} frame={frame} />;
  if (s === 3) return <Shot03b t={t} frame={frame} />;
  if (s === 4) return <Shot04a t={t} frame={frame} />;
  if (s === 5) return <Shot05 t={t} frame={frame} />;
  return <Shot06 t={t} frame={frame} />;
};

/** Whip-pan from the meadow to the room: [cut time, direction the picture slides]. */
const WHIPS: [number, 1 | -1][] = [[SHOTS[2], -1]];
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

export const ContentDigestionReel: React.FC<LayerProps> = ({ showCaptions, stem = "mix" }) => {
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
export const ContentDigestionCaptions: React.FC<{ lang?: SubLang }> = ({ lang = "en" }) => {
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
