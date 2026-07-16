import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from "remotion";
import {SCENE_FRAMES} from "../config/video";
import {tokens} from "../design/tokens";
import {ClosingScene, HookScene, ProblemScene, ProofScene, SolutionScene} from "../scenes/TemplateScenes";

const CutFlash: React.FC<{alternate?: boolean}> = ({alternate = false}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: "hidden", pointerEvents: "none"}}>
      <div
        style={{
          background: alternate ? tokens.color.teal : tokens.color.coral,
          clipPath: "polygon(0 0, 82% 0, 100% 100%, 18% 100%)",
          height: "100%",
          left: "-22%",
          position: "absolute",
          translate: interpolate(frame, [0, 23], ["-110% 0px", "150% 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.6, 0, 0.4, 1),
          }),
          width: "82%",
        }}
      />
    </AbsoluteFill>
  );
};

const sceneEntries = [
  {component: HookScene, duration: SCENE_FRAMES.hook, name: "01 Hook"},
  {component: ProblemScene, duration: SCENE_FRAMES.problem, name: "02 Problem"},
  {component: SolutionScene, duration: SCENE_FRAMES.solution, name: "03 Solution"},
  {component: ProofScene, duration: SCENE_FRAMES.proof, name: "04 Proof"},
  {component: ClosingScene, duration: SCENE_FRAMES.closing, name: "05 CTA"},
] as const;

const sceneCuts = sceneEntries.slice(0, -1).map((_, index) =>
  sceneEntries.slice(0, index + 1).reduce((sum, entry) => sum + entry.duration, 0),
);

export const ServiceIntroTemplate: React.FC = () => {
  let from = 0;

  return (
    <AbsoluteFill style={{backgroundColor: tokens.color.paper}}>
      {sceneEntries.map((entry) => {
        const Scene = entry.component;
        const start = from;
        from += entry.duration;
        return (
          <Sequence key={entry.name} durationInFrames={entry.duration} from={start} name={entry.name}>
            <Scene />
          </Sequence>
        );
      })}
      {sceneCuts.map((cut, index) => (
        <Sequence key={cut} durationInFrames={24} from={cut - 12} name={`Transition ${index + 1}`}>
          <CutFlash alternate={index % 2 === 1} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

