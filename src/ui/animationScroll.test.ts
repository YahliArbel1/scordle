import { describe, expect, it } from "vitest";
import { animationScrollTop } from "./animationScroll";

// A laptop: a 160 px stand, the clock row 100 px under it, the buttons
// ending about 500 px further down.
const laptop = { windowWidth: 1366, standHeight: 160, firstRowTop: 260, contentBottom: 760 };

describe("animationScrollTop", () => {
  it("never scrolls on a phone, even when the animation doesn't fit", () => {
    expect(
      animationScrollTop({ windowWidth: 390, windowHeight: 700, standHeight: 200, firstRowTop: 316, contentBottom: 930 }),
    ).toBe(0);
  });

  it("scrolls a short laptop window just enough to show the buttons", () => {
    // 760 + 8 px margin - 700 px window = 68 px.
    expect(animationScrollTop({ ...laptop, windowHeight: 700 })).toBe(68);
  });

  it("doesn't scroll a window tall enough for everything", () => {
    expect(animationScrollTop({ ...laptop, windowHeight: 950 })).toBe(0);
    expect(animationScrollTop({ ...laptop, windowHeight: 768 })).toBe(0);
  });

  it("never slides the clock row under the stand, even if the buttons stay cut off", () => {
    // Would need 760 + 8 - 600 = 168 px, but the clock row may only rise
    // to 8 px under the stand: 260 - 160 - 8 = 92 px.
    expect(animationScrollTop({ ...laptop, windowHeight: 600 })).toBe(92);
  });

  it("counts a 900 px window as wide, and 899 as narrow", () => {
    expect(animationScrollTop({ ...laptop, windowWidth: 900, windowHeight: 700 })).toBe(68);
    expect(animationScrollTop({ ...laptop, windowWidth: 899, windowHeight: 700 })).toBe(0);
  });
});
