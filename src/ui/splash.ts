// The opening screen (SplashScreen.tsx): the app icon's "S" on the grass, shown
// only when Scordle is opened from the phone's home screen, like an app. In a
// browser tab the site opens straight away.

/** How long the "S" stays fully visible, then how long it takes to fade out. */
export const SPLASH_HOLD_MS = 800;
export const SPLASH_FADE_MS = 400;

/**
 * True when the page was opened from a home-screen shortcut (the manifest's
 * "standalone" display), or on an iPhone's home-screen app (Safari's own flag).
 */
export function openedAsApp(
  matchMedia: (query: string) => { matches: boolean },
  navigator: { standalone?: boolean },
): boolean {
  return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
}
