// Content Security Policy (CSP): a list in the page that tells the browser
// where the site may load code, styles, images and fonts from, and where it
// may send data. Anything not on the list is blocked, so even if something
// went wrong (say, a broken library tried to load a script from elsewhere),
// the browser would refuse.
//
// Added to index.html only when the site is built (vite.config.ts), never in
// `npm run dev`. The site may send data only to itself, plus the analytics
// address when the build has the analytics settings (the public site only).
// A build without them (e.g. the closed network) allows only the site itself,
// and holds no analytics address (scripts/check-no-analytics.mjs).

export function contentSecurityPolicy(env: { VITE_ANALYTICS_URL?: string; VITE_ANALYTICS_KEY?: string }): string {
  // The same rule as analyticsConfig in src/analytics.ts (which can't be
  // imported here: vite.config.ts runs in Node, where that file's
  // import.meta.env is missing): both settings, and an https address.
  const url = env.VITE_ANALYTICS_URL?.trim();
  const on = !!url && !!env.VITE_ANALYTICS_KEY?.trim() && url.startsWith("https://");
  const connect = on ? `'self' ${new URL(url).origin}` : "'self'";
  return [
    "default-src 'self'",
    "script-src 'self'",
    // React sets some styles directly on elements (style="..."), which needs
    // 'unsafe-inline' for styles. Styles can't run code, so this is safe.
    "style-src 'self' 'unsafe-inline'",
    // data: small images and fonts the build puts inline; blob: the share card.
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src ${connect}`,
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
  ].join("; ");
}
