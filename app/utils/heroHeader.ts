// The homepage header starts as the top strip of the hero card and condenses into a
// fixed pill once that strip is halfway off the top of the viewport (Section-Header.vue).
// These helpers hold the decisions, so they can be tested without a browser.

/** Gap above the condensed pill, in px: matches `--header-pill-top` in main.css. */
export const PILL_TOP = { base: 12, sm: 16 } as const;

/**
 * Where the switch happens: the strip's top edge, in viewport px. The strip first
 * scrolls away with the card, and becomes the pill once half of it has passed the
 * pill's line; on the way back up it docks at the same point. Both ways the bar only
 * travels half a strip, and it docks while the strip's slot is still mostly in view,
 * not when the page is already back at the very top.
 */
export function condenseLine(pillTop: number, stripHeight: number): number {
  return pillTop - stripHeight / 2;
}

export function shouldCondense(stripTop: number, pillTop: number, stripHeight: number): boolean {
  return stripTop < condenseLine(pillTop, stripHeight) - 0.5;
}

export type Handoff =
  /** Slide from `y` px (relative to the new position) to 0: the bar stays where it was. */
  | { kind: 'slide'; y: number }
  /** The old position is off screen or too far: drop or fade in instead of travelling. */
  | { kind: 'drop' };

/**
 * How to animate the bar when it switches between the strip and the pill.
 * `from` and `to` are the bar's top edges (viewport px) before and after the switch.
 * A normal scroll crosses the threshold a few px at a time, so the bar just glides
 * onto its new spot. A jump (anchor link, fast fling, page loaded mid-scroll) would
 * make it fly across the screen: the bar drops in from above instead.
 */
export function handoff(from: number, to: number, barHeight: number): Handoff {
  const y = from - to;
  if (from + barHeight <= 0 || Math.abs(y) > barHeight * 1.5) return { kind: 'drop' };
  return { kind: 'slide', y };
}
