export const TOTAL_FRAMES = 119;

export function getFramePath(index: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(index)));
  const padded = String(clamped).padStart(3, "0");
  return `/sequence/frame_${padded}_delay-0.067s.png`;
}
