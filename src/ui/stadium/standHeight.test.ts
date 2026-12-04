import { describe, expect, it } from "vitest";
import { standHeight } from "./StadiumBackground";

describe("standHeight", () => {
  it("is about a quarter of the window, from 150 to 240 px", () => {
    expect(standHeight(844, 390)).toBe(203); // phone
    expect(standHeight(950, 1920)).toBe(228); // regular monitor
    expect(standHeight(1200, 1920)).toBe(240);
    expect(standHeight(500, 390)).toBe(150);
  });

  it("is a little lower on a laptop (wide but less than 820 px tall)", () => {
    expect(standHeight(730, 1536)).toBe(146); // was 175
    expect(standHeight(650, 1366)).toBe(130); // was 156
    expect(standHeight(500, 1366)).toBe(120);
    expect(standHeight(800, 1280)).toBe(160);
  });

  it("keeps the usual height on a narrow window or a tall one", () => {
    expect(standHeight(730, 899)).toBe(175);
    expect(standHeight(820, 1280)).toBe(197);
  });
});
