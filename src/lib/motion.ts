/** Shared easing curves — keep motion consistent across the site. */
export const ease = {
  expo: [0.16, 1, 0.3, 1] as const,
  quart: [0.76, 0, 0.24, 1] as const,
  out: [0.33, 1, 0.68, 1] as const,
};

/** Delay before hero intro plays: longer on first visit (loader), short afterwards. */
export function introDelay(): number {
  if (typeof document === "undefined") return 0;
  return document.documentElement.hasAttribute("data-seen") ? 0.1 : 1.55;
}
