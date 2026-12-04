// Where to scroll when the match animation opens. On a laptop the window is
// wide but short, so the stand at the top leaves no room for the whole
// animation: we scroll just enough for its buttons to show. Phones and tall
// screens are left alone. Pure function; MatchAnimation.tsx measures and scrolls.

/** Windows at least this wide count as laptops or desktops (the same width as the CSS rule for them). */
export const WIDE_MIN_WIDTH = 900;
/** Room kept between the content and the window's bottom edge, and under the stand. */
const MARGIN = 8;

export interface AnimationLayout {
  windowWidth: number;
  windowHeight: number;
  /**
   * Height of the stand and its ad boards. They stay fixed at the top of the
   * window while the page scrolls under them (ui/stadium).
   */
  standHeight: number;
  /** The top of the row with the clock and points, from the top of the page. */
  firstRowTop: number;
  /** The bottom of the part that must be visible (the speed and Skip buttons), from the top of the page. */
  contentBottom: number;
}

/**
 * How far down to scroll the page (0 = stay at the top): just enough to show
 * the buttons, but never so far that the clock row slides under the ad boards.
 */
export function animationScrollTop({
  windowWidth,
  windowHeight,
  standHeight,
  firstRowTop,
  contentBottom,
}: AnimationLayout): number {
  if (windowWidth < WIDE_MIN_WIDTH) return 0;
  const needed = contentBottom + MARGIN - windowHeight;
  if (needed <= 0) return 0;
  const mostAllowed = Math.max(0, firstRowTop - standHeight - MARGIN);
  return Math.min(needed, mostAllowed);
}
