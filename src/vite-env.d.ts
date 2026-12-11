/// <reference types="vite/client" />

// Set only by the GitHub Pages deploy (src/analytics.ts); absent everywhere else.
interface ImportMetaEnv {
  readonly VITE_ANALYTICS_URL?: string;
  readonly VITE_ANALYTICS_KEY?: string;
}
