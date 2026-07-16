export const VIDEO_CONFIG = {
  compositionId: "ServiceIntroTemplate",
  durationInSeconds: 30,
  fps: 30,
  width: 1920,
  height: 1080,
} as const;

export const SCENE_FRAMES = {
  hook: 90,
  problem: 150,
  solution: 300,
  proof: 210,
  closing: 150,
} as const;

export const TOTAL_SCENE_FRAMES = Object.values(SCENE_FRAMES).reduce(
  (sum, duration) => sum + duration,
  0,
);

if (TOTAL_SCENE_FRAMES !== VIDEO_CONFIG.durationInSeconds * VIDEO_CONFIG.fps) {
  throw new Error("Scene durations must equal the configured composition duration.");
}
