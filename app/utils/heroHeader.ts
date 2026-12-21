// The homepage header starts as the top strip of the hero card. It scrolls away with
// the card; once it is gone, a compact pill drops in at the top of the viewport. On
// the way back up the pill slides out as soon as the hero is back in view, and the
// strip scrolls back in with the card (Section-Header.vue). These helpers hold the
// decisions, so they can be tested without a browser.

/** The strip has fully scrolled off the top of the viewport. */
export function stripGone(stripBottom: number): boolean {
  return stripBottom <= 0;
}

/**
 * The pill drops in only when the strip leaves the viewport going down: `prevBottom`
 * is the strip's last observed bottom edge (null before the first observation). Coming
 * back from above (scrolling up) must not bring the pill back.
 */
export function stripLeftGoingDown(prevBottom: number | null, bottom: number): boolean {
  return prevBottom !== null && !stripGone(prevBottom) && stripGone(bottom);
}

/**
 * What the hero's visibility says about the bar. Scrolling up, the pill leaves as soon
 * as the hero's bottom edge is back in view. Scrolling down past the hero, or a page
 * loaded below it, brings the pill.
 */
export function heroVisibility(isIntersecting: boolean, heroBottom: number): 'dock' | 'condense' | null {
  if (isIntersecting) return 'dock';
  return heroBottom <= 0 ? 'condense' : null;
}
