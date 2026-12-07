// Global video settings for long-form episodes. Change only with approval.
export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
} as const;

export const secondsToFrames = (seconds: number) =>
  Math.round(seconds * VIDEO.fps);
