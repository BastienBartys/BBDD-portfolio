// The homepage header starts as the top strip of the hero card and scrolls away with
// it. The pill is there exactly while the hero is out of view: it drops in once the
// hero has scrolled off the top, and slides out as soon as the hero's bottom edge is
// back (Section-Header.vue). Kept here so the rule can be tested without a browser.

/** What the hero's visibility says about the bar. */
export function heroVisibility(isIntersecting: boolean, heroBottom: number): 'dock' | 'condense' | null {
  if (isIntersecting) return 'dock';
  return heroBottom <= 0 ? 'condense' : null;
}
