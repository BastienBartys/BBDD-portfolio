// Space → back to top, once the visitor has reached the bottom of the page.
//
// Space is also the browser's key for pressing the focused button or link and for
// scrolling down, so the shortcut only takes over when neither applies (issue #13):
// no control is focused by the keyboard, and the page can't scroll any further.
//
// A button clicked with the mouse keeps focus without showing it, and a mouse visitor
// doesn't expect Space to press it again, so focus that came from a click doesn't count.
// (`:focus-visible` can't tell: browsers turn it on for the focused element as soon as
// any key is pressed.) Text fields always count, so typing a space is never affected.

/** How close to the bottom counts as "at the bottom", in px (zoom and sub-pixel rounding). */
const BOTTOM_TOLERANCE = 2;

export function isScrolledToBottom(
  scrollTop: number,
  viewportHeight: number,
  scrollHeight: number,
): boolean {
  return scrollTop + viewportHeight >= scrollHeight - BOTTOM_TOLERANCE;
}

export interface SpaceShortcutState {
  /** `KeyboardEvent.code` */
  code: string;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  /** Shift+Space scrolls up: leave it to the browser. */
  shiftKey: boolean;
  /** Another handler already used the key. */
  defaultPrevented: boolean;
  /** Space would act on the focused element (see `isControlFocused`). */
  controlFocused: boolean;
  atBottom: boolean;
}

export function shouldSpaceScrollToTop(state: SpaceShortcutState): boolean {
  if (state.code !== "Space") return false;
  if (state.altKey || state.ctrlKey || state.metaKey || state.shiftKey) return false;
  if (state.defaultPrevented) return false;
  return !state.controlFocused && state.atBottom;
}

type FocusTarget = Pick<HTMLElement, "tagName" | "isContentEditable"> & { type?: string };

const NON_TEXT_INPUTS = new Set(["button", "submit", "reset", "checkbox", "radio", "range", "color", "file", "image"]);

/** Inputs where Space types a character. */
export function isTextField(el: FocusTarget): boolean {
  if (el.isContentEditable) return true;
  const tag = el.tagName.toUpperCase();
  if (tag === "TEXTAREA" || tag === "SELECT") return true;
  return tag === "INPUT" && !NON_TEXT_INPUTS.has((el.type ?? "text").toLowerCase());
}

/**
 * True when Space would act on the focused element: a text field, or a control
 * the visitor reached with the keyboard. `pointerFocused` is the element that last
 * got focus from a mouse click or tap.
 */
export function isControlFocused(
  active: FocusTarget | null,
  body: unknown,
  pointerFocused: unknown,
): boolean {
  if (!active || active === body) return false;
  if (isTextField(active)) return true;
  return active !== pointerFocused;
}
