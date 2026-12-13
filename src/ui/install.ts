// "Install app" on the home page (HomePage.tsx), phones only (SPEC 2.0):
// - Android (Chrome, Edge, Samsung Internet): the browser offers an install
//   window we can open from a button (the "beforeinstallprompt" event).
// - iPhone / iPad: Apple offers no such window, so the link opens short
//   instructions (Share, then Add to Home Screen).
// Hidden on a computer (the site stays a normal website there) and when
// Scordle is already open as an app.

/** How the link installs: the browser's window, the iPhone instructions, or not shown. */
export type InstallWay = "prompt" | "ios" | null;

export interface Device {
  userAgent: string;
  /** More than 1 on touch screens; tells an iPad (which says "Macintosh") from a Mac. */
  maxTouchPoints: number;
}

export function isIos({ userAgent, maxTouchPoints }: Device): boolean {
  return /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
}

export function isPhone(device: Device): boolean {
  return isIos(device) || /Android/.test(device.userAgent);
}

/**
 * Which install link to show. `asApp`: already opened from the home screen.
 * `canPrompt`: the browser has offered its install window (Android).
 */
export function installWay(device: Device, asApp: boolean, canPrompt: boolean): InstallWay {
  if (asApp || !isPhone(device)) return null;
  if (canPrompt) return "prompt";
  if (isIos(device)) return "ios";
  return null; // An Android browser that offers no install window (or it's installed already).
}

// ---------- The browser's install window (Android) ----------

/** The browser's "beforeinstallprompt" event (not in TypeScript's own types yet). */
interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
}

let offered: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((listener) => listener());

/**
 * Keeps the browser's install offer for the button. Called once, before the
 * page is drawn (main.tsx): the browser may offer it right after loading.
 */
export function listenForInstallOffer(win: Pick<Window, "addEventListener">): void {
  win.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault(); // We show our own link instead of the browser's banner.
    offered = event as InstallPromptEvent;
    changed();
  });
  win.addEventListener("appinstalled", () => {
    offered = null;
    changed();
  });
}

export function canPromptInstall(): boolean {
  return offered !== null;
}

/** Calls `listener` when the offer comes or goes; returns the way to stop. */
export function onInstallOfferChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Opens the browser's install window. An offer can only be used once. */
export async function promptInstall(): Promise<void> {
  const event = offered;
  if (!event) return;
  offered = null;
  changed();
  await event.prompt();
}
