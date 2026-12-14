import { Composition, Folder } from "remotion";
import {
  CharacterSheet,
  CHARACTER_SHEET_DURATION,
} from "./compositions/CharacterSheet";
import { FPS, VERTICAL, seconds } from "./lib/formats";
import { SpiderSheet } from "./compositions/SpiderSheet";
import { IntroCaptions, IntroReel } from "../working/intro/Reel";
import { INTRO_SECONDS } from "../working/intro/timeline";
import { WaterBreathingCaptions, WaterBreathingReel } from "../working/water-breathing/Reel";
import { WATER_SECONDS } from "../working/water-breathing/timeline";
import { FridgeSecretsCaptions, FridgeSecretsReel } from "../working/fridge-secrets/Reel";
import { FRIDGE_SECONDS } from "../working/fridge-secrets/timeline";
import { WorkFocusCaptions, WorkFocusReel } from "../working/work-focus/Reel";
import { REEL_SECONDS as WORK_FOCUS_SECONDS } from "../working/work-focus/timeline";
import { IntroRemakeCaptions, IntroRemakeReel } from "../working/intro-remake/Reel";
import { REEL_SECONDS as INTRO_REMAKE_SECONDS } from "../working/intro-remake/timeline";
import { SameTimelineCaptions, SameTimelineReel } from "../working/same-timeline/Reel";
import { REEL_SECONDS as SAME_TIMELINE_SECONDS } from "../working/same-timeline/timeline";
import { ContentDigestionCaptions, ContentDigestionReel } from "../working/content-digestion/Reel";
import { REEL_SECONDS as CONTENT_DIGESTION_SECONDS } from "../working/content-digestion/timeline";
import { AwkwardRevealCaptions, AwkwardRevealReel } from "../working/awkward-reveal/Reel";
import { REEL_SECONDS as AWKWARD_REVEAL_SECONDS } from "../working/awkward-reveal/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Working">
        <Composition
          id="Intro"
          component={IntroReel}
          durationInFrames={seconds(INTRO_SECONDS)}
          defaultProps={{ showCaptions: false }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="IntroCaptions"
          component={IntroCaptions}
          durationInFrames={seconds(INTRO_SECONDS)}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="WaterBreathing"
          component={WaterBreathingReel}
          durationInFrames={seconds(WATER_SECONDS)}
          defaultProps={{ showCaptions: false }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="WaterBreathingCaptions"
          component={WaterBreathingCaptions}
          durationInFrames={seconds(WATER_SECONDS)}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="FridgeSecrets"
          component={FridgeSecretsReel}
          durationInFrames={seconds(FRIDGE_SECONDS)}
          defaultProps={{ showCaptions: false, stem: "mix" as const }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="FridgeSecretsCaptions"
          component={FridgeSecretsCaptions}
          defaultProps={{ lang: "en" as const }}
          durationInFrames={seconds(FRIDGE_SECONDS)}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="WorkFocus"
          component={WorkFocusReel}
          durationInFrames={seconds(WORK_FOCUS_SECONDS)}
          defaultProps={{ showCaptions: false, stem: "mix" as const }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="WorkFocusCaptions"
          component={WorkFocusCaptions}
          defaultProps={{ lang: "en" as const }}
          durationInFrames={seconds(WORK_FOCUS_SECONDS)}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="IntroRemake"
          component={IntroRemakeReel}
          durationInFrames={seconds(INTRO_REMAKE_SECONDS)}
          defaultProps={{ showCaptions: false, stem: "mix" as const }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="IntroRemakeCaptions"
          component={IntroRemakeCaptions}
          defaultProps={{ lang: "en" as const }}
          durationInFrames={seconds(INTRO_REMAKE_SECONDS)}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="SameTimeline"
          component={SameTimelineReel}
          durationInFrames={seconds(SAME_TIMELINE_SECONDS)}
          defaultProps={{ showCaptions: false, stem: "mix" as const }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="SameTimelineCaptions"
          component={SameTimelineCaptions}
          defaultProps={{ lang: "en" as const }}
          durationInFrames={seconds(SAME_TIMELINE_SECONDS)}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="ContentDigestion"
          component={ContentDigestionReel}
          durationInFrames={seconds(CONTENT_DIGESTION_SECONDS)}
          defaultProps={{ showCaptions: false, stem: "mix" as const }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="ContentDigestionCaptions"
          component={ContentDigestionCaptions}
          defaultProps={{ lang: "en" as const }}
          durationInFrames={seconds(CONTENT_DIGESTION_SECONDS)}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="AwkwardReveal"
          component={AwkwardRevealReel}
          durationInFrames={seconds(AWKWARD_REVEAL_SECONDS)}
          defaultProps={{ showCaptions: false, stem: "mix" as const }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="AwkwardRevealCaptions"
          component={AwkwardRevealCaptions}
          defaultProps={{ lang: "en" as const }}
          durationInFrames={seconds(AWKWARD_REVEAL_SECONDS)}
          fps={FPS}
          {...VERTICAL}
        />
      </Folder>
      <Folder name="Tools">
        <Composition
          id="CharacterSheet"
          component={CharacterSheet}
          durationInFrames={CHARACTER_SHEET_DURATION}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="SpiderSheet"
          component={SpiderSheet}
          durationInFrames={seconds(4)}
          fps={FPS}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
