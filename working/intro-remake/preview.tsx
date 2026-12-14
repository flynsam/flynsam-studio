/**
 * Stand-alone entry for previewing this reel without touching src/Root.tsx
 * (another reel was in production on the same checkout). Final assembly registers
 * IntroRemake in src/Root.tsx as usual.
 *   npx remotion render working/intro-remake/preview.tsx IntroRemake out.mp4
 */
import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, VERTICAL, seconds } from "../../src/lib/formats";
import { IntroRemakeCaptions, IntroRemakeReel, REEL_SECONDS } from "./Reel";

const PreviewRoot: React.FC = () => (
  <>
    <Composition
      id="IntroRemake"
      component={IntroRemakeReel}
      durationInFrames={seconds(REEL_SECONDS)}
      defaultProps={{ showCaptions: false, stem: "mix" as const }}
      fps={FPS}
      {...VERTICAL}
    />
    <Composition
      id="IntroRemakeCaptions"
      component={IntroRemakeCaptions}
      defaultProps={{ lang: "en" as const }}
      durationInFrames={seconds(REEL_SECONDS)}
      fps={FPS}
      {...VERTICAL}
    />
  </>
);

registerRoot(PreviewRoot);
