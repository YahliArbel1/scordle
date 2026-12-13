import { describe, expect, it, vi } from "vitest";
import { analyticsConfig, eventBody, makeTracker, type AnalyticsEvent } from "./analytics";

const CONFIG = { url: "https://example.test/e/", key: "public-key" };
const FINISH: AnalyticsEvent = { name: "finish", mode: "israel", number: 3, past: false, points: 31, hintUsed: true };

describe("analyticsConfig", () => {
  it("is off without both settings", () => {
    expect(analyticsConfig({})).toBeNull();
    expect(analyticsConfig({ VITE_ANALYTICS_URL: CONFIG.url })).toBeNull();
    expect(analyticsConfig({ VITE_ANALYTICS_KEY: CONFIG.key })).toBeNull();
    expect(analyticsConfig({ VITE_ANALYTICS_URL: " ", VITE_ANALYTICS_KEY: " " })).toBeNull();
  });

  it("is off for an address that isn't https", () => {
    expect(analyticsConfig({ VITE_ANALYTICS_URL: "http://example.test/e/", VITE_ANALYTICS_KEY: "k" })).toBeNull();
  });

  it("is on with both settings", () => {
    expect(analyticsConfig({ VITE_ANALYTICS_URL: CONFIG.url, VITE_ANALYTICS_KEY: CONFIG.key })).toEqual(CONFIG);
  });
});

describe("eventBody", () => {
  it("sends only the event's own fields, marked anonymous", () => {
    expect(eventBody(CONFIG, FINISH, "page-1")).toEqual({
      api_key: "public-key",
      event: "finish",
      distinct_id: "page-1",
      properties: { mode: "israel", number: 3, past: false, points: 31, hintUsed: true, $process_person_profile: false },
    });
  });

  it("sends nothing but the name for a visit", () => {
    expect(eventBody(CONFIG, { name: "visit", app: true }, "page-1").properties).toEqual({ app: true, $process_person_profile: false });
    expect(eventBody(CONFIG, { name: "install" }, "page-1").properties).toEqual({ $process_person_profile: false });
  });
});

describe("makeTracker", () => {
  it("sends nothing when analytics is off", () => {
    const send = vi.fn(() => Promise.resolve());
    makeTracker(null, send, "page-1")(FINISH);
    expect(send).not.toHaveBeenCalled();
  });

  it("posts the event to the configured address", () => {
    const send = vi.fn(() => Promise.resolve());
    makeTracker(CONFIG, send, "page-1")(FINISH);
    expect(send).toHaveBeenCalledWith(CONFIG.url, JSON.stringify(eventBody(CONFIG, FINISH, "page-1")));
  });

  it("never breaks the game when sending fails", async () => {
    const rejects = vi.fn(() => Promise.reject(new Error("blocked")));
    const throws = vi.fn(() => {
      throw new Error("no network");
    });
    expect(() => makeTracker(CONFIG, rejects, "page-1")(FINISH)).not.toThrow();
    expect(() => makeTracker(CONFIG, throws, "page-1")(FINISH)).not.toThrow();
    await Promise.resolve(); // let the rejected promise settle (no unhandled rejection)
  });
});
