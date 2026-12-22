// Phones narrower than the Figma mobile frame (440px) get the 440px layout scaled
// down to fit, so they look exactly like the frame instead of reflowing. Wider screens
// keep the normal responsive viewport.
//
// This reverses issue #14 on purpose, without its two problems: the tag is set by
// an inline script in <head>, before the first paint (so the page never jumps), and
// pinch-zoom stays available (no maximum-scale or user-scalable=no). After hydration
// the head manager owns the tag: app.vue gives it the same value (deviceViewportContent),
// otherwise it would put the default back.
export const DESIGN_WIDTH = 440

/** The viewport meta content for a device `deviceWidth` CSS px wide. */
export function viewportContent(deviceWidth: number, designWidth = DESIGN_WIDTH): string {
  if (deviceWidth > 0 && deviceWidth < designWidth) {
    const scale = Math.floor((deviceWidth / designWidth) * 1000) / 1000
    return `width=${designWidth}, initial-scale=${scale}`
  }
  return 'width=device-width, initial-scale=1'
}

/** In the browser: the content for this device, in its current orientation. */
export function deviceViewportContent(): string {
  const landscape = window.matchMedia('(orientation: landscape)').matches
  const { width, height } = window.screen
  return viewportContent(landscape ? Math.max(width, height) : Math.min(width, height))
}

// The inline <head> script: the same rule as viewportContent, written as a plain
// string (the server bundle would rewrite `document` and `window` in a stringified
// function). iOS keeps screen.width at the portrait width, so the width comes from the
// current orientation. app.vue follows later turns. tests/viewport.test.ts runs it.
export const viewportScaleScript = `(function () {
  var D = ${DESIGN_WIDTH};
  function apply() {
    var meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'viewport');
      document.head.appendChild(meta);
    }
    var a = screen.width, b = screen.height;
    var w = window.matchMedia('(orientation: landscape)').matches ? Math.max(a, b) : Math.min(a, b);
    meta.setAttribute('content', w > 0 && w < D
      ? 'width=' + D + ', initial-scale=' + Math.floor(w / D * 1000) / 1000
      : 'width=device-width, initial-scale=1');
  }
  apply();
})();`
