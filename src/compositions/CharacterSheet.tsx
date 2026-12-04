import { AbsoluteFill, Img, Sequence } from "remotion";
import { LEAD_EMOTIONS, LeadEmotion, leadPose } from "../characters/lead";
import { seconds } from "../lib/formats";

const PER_POSE = seconds(1.5);
export const CHARACTER_SHEET_DURATION =
  PER_POSE * Object.keys(LEAD_EMOTIONS).length;

/** Cycles through every emotion pose so the whole set can be eyeballed. */
export const CharacterSheet: React.FC = () => {
  const emotions = Object.keys(LEAD_EMOTIONS) as LeadEmotion[];
  return (
    <AbsoluteFill style={{ backgroundColor: "#FFF7F2" }}>
      {emotions.map((emotion, i) => (
        <Sequence key={emotion} from={i * PER_POSE} durationInFrames={PER_POSE}>
          <AbsoluteFill
            style={{ justifyContent: "flex-end", alignItems: "center" }}
          >
            <Img src={leadPose(emotion)} style={{ width: "100%" }} />
          </AbsoluteFill>
          <AbsoluteFill style={{ alignItems: "center", paddingTop: 160 }}>
            <div
              style={{
                fontFamily: "sans-serif",
                fontSize: 72,
                fontWeight: 700,
                color: "#3A221C",
              }}
            >
              {emotion}
            </div>
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
