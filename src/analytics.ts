// Anonymous play counts, for the public site only (SPEC 9).
//
// OFF unless the site is built with both VITE_ANALYTICS_URL (where to send)
// and VITE_ANALYTICS_KEY (the analytics project's public key). Only the
// GitHub Pages deploy sets them; every other build (npm run dev, a build
// anywhere else) sends nothing, and holds no analytics address or key, since
// both come only from those settings. scripts/check-no-analytics.mjs checks
// a default build in CI.
//
// Privacy: no cookies, nothing saved in the browser, no name or id that
// lasts: each page load gets a random id kept in memory only. Events carry
// only the fields below.

import type { ModeId } from "./data/modes";

/** What the game reports. `number` is the day as shown to players (#1 = 1). */
export type AnalyticsEvent =
  | { name: "visit"; app: boolean }
  | { name: "install" }
  | { name: "start"; mode: ModeId; number: number; past: boolean }
  | { name: "finish"; mode: ModeId; number: number; past: boolean; points: number; hintUsed: boolean }
  | { name: "share"; mode: ModeId; number: number; how: "send" | "save" | "link" };

export interface AnalyticsConfig {
  /** The full address events are posted to (https only). */
  url: string;
  /** The analytics project's key. Public by design: every visitor's browser sees it. */
  key: string;
}

/** The settings from the build's environment, or null (= off) unless both are there. */
export function analyticsConfig(env: { VITE_ANALYTICS_URL?: string; VITE_ANALYTICS_KEY?: string }): AnalyticsConfig | null {
  const url = env.VITE_ANALYTICS_URL?.trim();
  const key = env.VITE_ANALYTICS_KEY?.trim();
  if (!url || !key || !url.startsWith("https://")) return null;
  return { url, key };
}

/**
 * The body sent for one event (PostHog's capture format). The event is marked
 * anonymous ($process_person_profile: false), so no person profile is made.
 */
export function eventBody(config: AnalyticsConfig, event: AnalyticsEvent, pageId: string) {
  const { name, ...properties } = event;
  return {
    api_key: config.key,
    event: name,
    distinct_id: pageId,
    properties: { ...properties, $process_person_profile: false },
  };
}

export type Send = (url: string, body: string) => Promise<unknown>;

/** A tracker that posts each event with `send`; with no config, one that does nothing. */
export function makeTracker(config: AnalyticsConfig | null, send: Send, pageId: string) {
  if (!config) return (_event: AnalyticsEvent) => {};
  return (event: AnalyticsEvent) => {
    // Never let analytics break the game: a failed or blocked send is ignored.
    try {
      send(config.url, JSON.stringify(eventBody(config, event, pageId))).catch(() => {});
    } catch {
      // ignored, as above
    }
  };
}

// keepalive: the request still goes out if the page is closing.
const postJson: Send = (url, body) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });

// Read one by one (not the whole import.meta.env): then a build without the
// settings sees the literal `undefined` here, the condition below is always
// false, and the build drops the tracker and all the code it uses.
const URL_SETTING = import.meta.env.VITE_ANALYTICS_URL;
const KEY_SETTING = import.meta.env.VITE_ANALYTICS_KEY;

/** True only in a build with both settings (the public site). Like the tracker,
 * anything shown only when this is true is dropped from other builds. */
// (A plain condition, not Boolean(...): the build can see through it.)
export const analyticsOn: boolean = URL_SETTING && KEY_SETTING ? true : false;

/** Report an event (does nothing unless analytics is on, see above). */
export const track: (event: AnalyticsEvent) => void =
  URL_SETTING && KEY_SETTING
    ? makeTracker(analyticsConfig({ VITE_ANALYTICS_URL: URL_SETTING, VITE_ANALYTICS_KEY: KEY_SETTING }), postJson, crypto.randomUUID())
    : () => {};
