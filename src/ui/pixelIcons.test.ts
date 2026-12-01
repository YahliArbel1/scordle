import { describe, expect, it } from "vitest";
import { iconPath, PIXEL_ICONS } from "./pixelIcons";

describe("PIXEL_ICONS", () => {
  it("are all square grids of X and . (so the SVG is never stretched)", () => {
    for (const [name, rows] of Object.entries(PIXEL_ICONS)) {
      for (const row of rows) expect(row, name).toMatch(new RegExp(`^[X.]{${rows.length}}$`));
    }
  });

  it("keeps the small symbols at 7x7, the size they were drawn for", () => {
    for (const name of ["play", "back", "dot", "star", "diamond", "cross"] as const) {
      expect(PIXEL_ICONS[name], name).toHaveLength(7);
    }
  });

  it("draws back as the mirror image of play", () => {
    const mirrored = PIXEL_ICONS.play.map((row) => [...row].reverse().join(""));
    expect(PIXEL_ICONS.back).toEqual(mirrored);
  });
});

describe("iconPath", () => {
  it("draws one square per X, at its column and row", () => {
    expect(iconPath(["X.", ".X"])).toBe("M0 0h1v1h-1zM1 1h1v1h-1z");
  });

  it("draws nothing for an empty grid", () => {
    expect(iconPath([".."])).toBe("");
  });
});
