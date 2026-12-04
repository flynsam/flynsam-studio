import { Composition, Folder } from "remotion";
import {
  CharacterSheet,
  CHARACTER_SHEET_DURATION,
} from "./compositions/CharacterSheet";
import { FPS, VERTICAL, seconds } from "./lib/formats";
import { SpiderSheet } from "./compositions/SpiderSheet";
import { IntroReel } from "../working/intro/Reel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Working">
        <Composition
          id="Intro"
          component={IntroReel}
          durationInFrames={seconds(30)}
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
