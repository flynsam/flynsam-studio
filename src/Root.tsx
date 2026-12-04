import { Composition, Folder } from "remotion";
import {
  CharacterSheet,
  CHARACTER_SHEET_DURATION,
} from "./compositions/CharacterSheet";
import { FPS, VERTICAL, seconds } from "./lib/formats";
import { SpiderSheet } from "./compositions/SpiderSheet";
import { IntroReel } from "../working/intro/Reel";
import { INTRO_SECONDS } from "../working/intro/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Working">
        <Composition
          id="Intro"
          component={IntroReel}
          durationInFrames={seconds(INTRO_SECONDS)}
          defaultProps={{ showCaptions: true }}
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
