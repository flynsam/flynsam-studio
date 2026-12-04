// Reels run 30s to 2 min. Default is vertical 9:16 at 30fps.
export const FPS = 30;
export const VERTICAL = { width: 1080, height: 1920 } as const;
export const LANDSCAPE = { width: 1920, height: 1080 } as const;
export const seconds = (s: number) => Math.round(s * FPS);
