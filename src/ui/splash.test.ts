import { describe, expect, it } from "vitest";
import { openedAsApp, SPLASH_FADE_MS, SPLASH_HOLD_MS } from "./splash";

const media = (standalone: boolean) => (query: string) => ({
  matches: standalone && query === "(display-mode: standalone)",
});

describe("openedAsApp", () => {
  it("is true when opened from the home screen (standalone)", () => {
    expect(openedAsApp(media(true), {})).toBe(true);
  });

  it("is true for an iPhone home-screen app", () => {
    expect(openedAsApp(media(false), { standalone: true })).toBe(true);
  });

  it("is false in a browser tab", () => {
    expect(openedAsApp(media(false), {})).toBe(false);
    expect(openedAsApp(media(false), { standalone: false })).toBe(false);
  });
});

describe("splash timing", () => {
  it("lasts 1.2 seconds in all", () => {
    expect(SPLASH_HOLD_MS + SPLASH_FADE_MS).toBe(1200);
  });
});
