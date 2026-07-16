import "./index.css";
import {Composition} from "remotion";
import {ServiceIntroTemplate} from "./compositions/ServiceIntroTemplate";
import {TOTAL_SCENE_FRAMES, VIDEO_CONFIG} from "./config/video";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={VIDEO_CONFIG.compositionId}
      component={ServiceIntroTemplate}
      durationInFrames={TOTAL_SCENE_FRAMES}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  );
};
