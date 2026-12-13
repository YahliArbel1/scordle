// Draws the app icon (a lime "S" on striped pitch grass, in the logo's font)
// and saves every size the site needs into public/:
//   favicon.png           48x48    the browser tab
//   apple-touch-icon.png  180x180  iPhone "Add to Home Screen" (iOS rounds the corners)
//   icon-192.png, icon-512.png     Android / installed app (manifest.webmanifest)
//   icon-maskable-512.png          Android's own shapes (circle, squircle): a
//                                  smaller "S", inside the safe middle 80%
//
// Run after changing the design:  node scripts/make-icons.mjs
// Sizes are in vw (percent of the window width), so one design draws every size.
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const anton = readFileSync("node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2").toString("base64");

/** The icon at the window's size. `letter` = the S's height as a share of the icon. */
const design = (letter) => `
<style>
  @font-face { font-family: Anton; src: url(data:font/woff2;base64,${anton}); }
  html, body { margin: 0; width: 100vw; height: 100vw; overflow: hidden; }
  body {
    display: grid;
    place-items: center;
    /* Pitch grass: the same two greens as the game's pitch, in 8 stripes. */
    background: repeating-linear-gradient(90deg, #1d5a32 0 12.5vw, #226b3b 12.5vw 25vw);
  }
  .s {
    font-family: Anton;
    font-size: ${letter * 100}vw;
    line-height: 1;
    color: #d4ff3a; /* --accent */
    text-shadow: 0 ${letter * 3.3}vw 0 #08150f; /* --night */
  }
</style>
<div class="s">S</div>`;

const ICONS = [
  { file: "favicon.png", size: 48, letter: 0.84 },
  { file: "apple-touch-icon.png", size: 180, letter: 0.84 },
  { file: "icon-192.png", size: 192, letter: 0.84 },
  { file: "icon-512.png", size: 512, letter: 0.84 },
  { file: "icon-maskable-512.png", size: 512, letter: 0.6 },
];

const browser = await chromium.launch();
for (const { file, size, letter } of ICONS) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(design(letter));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/${file}` });
  await page.close();
  console.log(`public/${file} (${size}x${size})`);
}
await browser.close();
