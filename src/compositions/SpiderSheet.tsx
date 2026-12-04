import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Spider, SPIDER_EXPRESSIONS } from "../characters/Spider";

/** All spider expressions in a grid, for design review. */
export const SpiderSheet: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFF7F2",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        alignContent: "center",
        gap: 40,
        padding: 40,
      }}
    >
      {SPIDER_EXPRESSIONS.map((e) => (
        <div key={e} style={{ textAlign: "center", fontFamily: "sans-serif", fontSize: 40, fontWeight: 700, color: "#3A221C" }}>
          <Spider expression={e} t={frame} size={440} />
          <div>{e}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
