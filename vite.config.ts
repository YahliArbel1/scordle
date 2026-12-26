import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { contentSecurityPolicy } from "./src/csp";

// Adds the Content Security Policy (src/csp.ts) to index.html, in builds only:
// the dev server needs things it would block.
function csp(env: Record<string, string>): Plugin {
  return {
    name: "scordle-csp",
    apply: "build",
    transformIndexHtml: () => [
      { tag: "meta", attrs: { "http-equiv": "Content-Security-Policy", content: contentSecurityPolicy(env) }, injectTo: "head-prepend" },
    ],
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), csp(loadEnv(mode, process.cwd(), "VITE_"))],
  // GitHub Pages serves the site from https://yahliarbel1.github.io/scordle/,
  // so every built link must start with /scordle/. Kept on in dev too, so
  // local behaves like the live site.
  base: "/scordle/",
}));
