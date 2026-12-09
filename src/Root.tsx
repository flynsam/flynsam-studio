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
import { CheekRetirementCaptions, CheekRetirementReel } from "../working/cheek-retirement/Reel";
import { REEL_SECONDS as CHEEK_SECONDS } from "../working/cheek-retirement/timeline";
import { FRIDGE_SECONDS } from "../working/fridge-secrets/timeline";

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
          id="CheekRetirement"
          component={CheekRetirementReel}
          durationInFrames={seconds(CHEEK_SECONDS)}
          defaultProps={{ showCaptions: false, stem: "mix" as const }}
          fps={FPS}
          {...VERTICAL}
        />
        <Composition
          id="CheekRetirementCaptions"
          component={CheekRetirementCaptions}
          defaultProps={{ lang: "en" as const }}
          durationInFrames={seconds(CHEEK_SECONDS)}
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
