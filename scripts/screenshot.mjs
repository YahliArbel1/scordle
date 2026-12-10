// Plays one round of a daily mode (the Daily Game or Israel) in a real (hidden) browser and saves screenshots
// of the match animation, so it can be checked frame by frame. It guesses the
// real score and goals in a pattern that shows full houses, pairs and misses.
//
//   npm run screenshots                      today's match, phone size
//   npm run screenshots -- --day 3           Daily Game #4 (Barcelona-PSG)
//   npm run screenshots -- --mode israel     Israel #1 (or with --day N)
//   npm run screenshots -- --every 500 --desktop
//   npm run screenshots -- --size 1366x650   a short laptop window
//
// Options:
//   --mode M     daily (default) or israel (src/data/modes.ts)
//   --day N      which day of the mode to play (0 = its #1, see src/engine/daily.ts);
//                without it: today, or Israel #1 while that mode hasn't started
//   --every MS   time between animation screenshots (default 1000)
//   --from MS    start taking animation screenshots at this time (default 0)
//   --until MS   stop taking animation screenshots after this time (default 60000)
//   --desktop    a 1280x800 window instead of a phone (390x844)
//   --size WxH   any window size, e.g. 1366x650 (wins over --desktop)
//   --show       open a visible browser window instead of a hidden one
//   --hint       reveal the hint on the score screen (costs points)
//
// Images go to screenshots/ (not committed). The browser's clock is fake
// (Playwright's page.clock), so the animation only moves when the script
// says so: every screenshot is taken at an exact moment.

import { mkdir, rm } from "node:fs/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { createServer } from "vite";

const { values } = parseArgs({
  options: {
    day: { type: "string" },
    mode: { type: "string", default: "daily" },
    every: { type: "string", default: "1000" },
    until: { type: "string", default: "60000" },
    from: { type: "string", default: "0" },
    desktop: { type: "boolean", default: false },
    size: { type: "string" },
    show: { type: "boolean", default: false },
    hint: { type: "boolean", default: false },
  },
});

const OUT = "screenshots";
const every = Number(values.every);

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

// Start the app (the same server as `npm run dev`) on a free port.
// The dev server watches the project for changes; not our own screenshots.
const server = await createServer({
  server: { port: 0, watch: { ignored: [`**/${OUT}/**`] } },
  logLevel: "error",
});
await server.listen();
const url = server.resolvedUrls?.local[0];

const browser = await chromium.launch({ headless: !values.show });
// --size "1366x650" -> { width: 1366, height: 650 }.
const sized = /^(\d+)x(\d+)$/.exec(values.size ?? "");
if (values.size !== undefined && !sized) throw new Error(`--size must look like 1366x650, not "${values.size}"`);
const viewport = sized
  ? { width: Number(sized[1]), height: Number(sized[2]) }
  : values.desktop
    ? { width: 1280, height: 800 }
    : { width: 390, height: 844 };
console.log(`Window: ${viewport.width}x${viewport.height}`);
const page = await browser.newPage({ viewport });
const shot = async (name, fullPage = false) => {
  // CSS animations (fade-in, pop) run on real time, not the fake clock:
  // let them finish so the picture shows the settled frame.
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage });
  console.log(`  ${OUT}/${name}.png`);
};

try {
  // The same match the page will pick, loaded through Vite so the .ts files work.
  const { modes } = await server.ssrLoadModule("/src/data/modes.ts");
  const { getDailyMatch, hasStarted } = await server.ssrLoadModule("/src/engine/daily.ts");
  const mode = modes[values.mode];
  if (!mode) throw new Error(`--mode must be daily or israel, not "${values.mode}"`);
  // The mode's #1 at noon (so the local date is never off by one), plus --day days.
  const start = new Date(`${mode.start}T12:00:00`);
  let today = values.day === undefined ? new Date() : new Date(start.getTime() + Number(values.day) * 86_400_000);
  if (!hasStarted(today, mode.start)) today = start;
  const match = getDailyMatch(mode.matches, today, mode.start);
  // The mode's card on the home page.
  // ("Israeli Daily Game" also contains "Daily Game": the Daily card's name has the date's digit before it.)
  const modeButton = () => page.getByRole("button", { name: mode.id === "israel" ? /Israeli Daily Game/ : /\d Daily Game/ });
  console.log(`Mode: ${mode.id}, ${today.toDateString()}`);
  console.log(`Match: ${match.homeTeam.name} ${match.finalScore.home}-${match.finalScore.away} ${match.awayTeam.name}`);

  // Report any JavaScript error on the page.
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // Count the sounds the game starts (tones and noise), without changing the game:
  // the browser's own Web Audio functions are wrapped, in this test browser only.
  await page.addInitScript(() => {
    window.__sounds = 0;
    for (const name of ["createOscillator", "createBufferSource"]) {
      const original = AudioContext.prototype[name];
      AudioContext.prototype[name] = function (...args) {
        window.__sounds++;
        return original.apply(this, args);
      };
    }
  });

  // A fresh browser has no saved guess, so the Daily Game starts from the home page.
  await page.clock.install({ time: today });
  await page.goto(url);

  await modeButton().click();
  await page.getByRole("button", { name: /Start guessing/ }).click();

  // --hint: reveal the hint (two taps: the price, then Reveal), then reload
  // to check its cost can't be undone.
  if (values.hint) {
    await page.getByRole("button", { name: /Need a hint/ }).click();
    await shot("hint-confirm");
    await page.getByRole("button", { name: "Reveal" }).click();
    await shot("hint-open");
    await page.reload();
    await modeButton().click();
    await page.getByRole("button", { name: /Start guessing/ }).click();
    const kept = await page.locator(".hint-box.open").count();
    console.log(`Hint after a reload: ${kept ? "still revealed" : "LOST"}`);
    if (!kept) process.exitCode = 1;
  }

  // Guess the real score, except one goal fewer for the away team when it
  // scored, so its last goal is one you "didn't know about"...
  const guessed = {
    home: match.finalScore.home,
    away: Math.max(0, match.finalScore.away - 1),
  };
  for (const [side, team] of [["home", match.homeTeam], ["away", match.awayTeam]]) {
    for (let i = 0; i < guessed[side]; i++) {
      await page.getByRole("button", { name: `One goal more for ${team.name}` }).click();
    }
  }
  await shot("guess-score");
  await page.getByRole("button", { name: /Next/ }).click();

  // ...and the real goals in a pattern that shows every kind of hit. For each
  // team: goal 1 = scorer + assist + minute (full house), goal 2 = scorer +
  // minute (pair, or full house without an assist), goal 3 = a wrong scorer
  // and minute (you knew of the goal, but got it all wrong).
  const nameOf = (id) => [...match.homeTeam.players, ...match.awayTeam.players].find((p) => p.id === id)?.name;
  const choose = async (picker, id) => {
    await picker.click();
    if (id === null) return;
    await page.locator(".picker-search").fill(nameOf(id));
    await page.locator(".picker-option:not(.clear)").first().click();
  };
  const goalCards = page.locator(".goal-card");
  let card = 0;
  for (const side of ["home", "away"]) {
    const team = side === "home" ? match.homeTeam : match.awayTeam;
    const goals = match.events.filter((e) => e.team === side).slice(0, guessed[side]);
    for (const [i, goal] of goals.entries()) {
      const el = goalCards.nth(card++);
      const pattern = i % 3;
      const scorer = el.locator(".picker-button").first();
      if (pattern === 2) {
        // A player who didn't score, and a minute far from any goal.
        const scorers = new Set(match.events.map((e) => e.scorer));
        const wrong = team.players.find((p) => !scorers.has(p.id));
        await choose(scorer, wrong.id);
        await el.locator(".minute-input").fill(goal.minute > 45 ? "5" : "85");
        continue;
      }
      if (goal.ownGoal) {
        await scorer.click();
        await page.locator(".picker-option.own-goal").click();
      } else {
        await choose(scorer, goal.scorer);
      }
      if (pattern === 0 && goal.assist) await choose(el.locator(".picker-button").nth(1), goal.assist);
      await el.locator(".minute-input").fill(goal.extra ? `${goal.minute}+${goal.extra}` : String(goal.minute));
    }
  }

  // The goals screen part-way down, to check what scrolls under what.
  await page.evaluate(() => window.scrollTo(0, 250));
  await shot("guess-goals-scrolled");

  // Stop the clock, then submit: from here time moves only in our steps.
  await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 1000));
  await page.getByRole("button", { name: /Submit guess/ }).click();

  console.log("Animation:");
  let misfits = 0;
  // --from: jump ahead without screenshots first.
  const from = Number(values.from);
  if (from > 0) await page.clock.runFor(from);
  for (let ms = from; ms <= Number(values.until); ms += every) {
    if (ms > from) await page.clock.runFor(every);
    if (await page.locator(".screen.results").count()) break;
    await shot(`anim-${String(ms).padStart(5, "0")}ms`);
    // Is everything readable without scrolling: the clock row below the
    // stand (which stays fixed at the top), and the buttons inside the window?
    const fit = await page.evaluate(() => {
      const box = (sel) => document.querySelector(sel)?.getBoundingClientRect();
      const status = box(".anim-status");
      const controls = box(".anim-controls");
      const stand = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--stand-height"));
      return {
        scrolled: Math.round(window.scrollY),
        score: status && status.top >= stand,
        buttons: controls && controls.bottom <= window.innerHeight,
        missing: controls ? Math.max(0, Math.round(controls.bottom - window.innerHeight)) : null,
      };
    });
    const verdict = fit.score && fit.buttons ? "fits" : `DOESN'T FIT (clock row below the stand: ${fit.score}, buttons ${fit.missing}px below the window)`;
    console.log(`    ${verdict}, page scrolled ${fit.scrolled}px`);
    if (verdict !== "fits") misfits++;
  }
  // Stopped early (--until): play the rest so the results screen opens.
  if (!(await page.locator(".screen.results").count())) await page.clock.runFor(60_000);

  console.log(misfits ? `Animation: ${misfits} frame(s) didn't fit the window.` : "Animation: every frame fits the window.");
  console.log(`Sounds started during the animation: ${await page.evaluate(() => window.__sounds)}`);

  console.log("Results:");
  await shot("results", true);
  // "How scoring works", opened.
  const rules = page.locator(".scoring-rules");
  await rules.locator("summary").click();
  await page.waitForTimeout(300);
  await rules.screenshot({ path: `${OUT}/scoring-rules.png` });
  console.log(`  ${OUT}/scoring-rules.png`);
  // Close-ups of one card header per kind of goal, to check small text.
  for (const kind of ["full-house", "pair", "outcome-wrong", "outcome-missed"]) {
    const header = page.locator(`.result-card.${kind} .result-card-header`).first();
    if (await header.count()) {
      await header.screenshot({ path: `${OUT}/badge-${kind}.png` });
      console.log(`  ${OUT}/badge-${kind}.png`);
    }
  }

  // "Share" opens the share window with the card; "Send" (on a computer)
  // must put the card image on the clipboard.
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  const shareButton = page.getByRole("button", { name: /^Share Challenge/ });
  await shareButton.scrollIntoViewIfNeeded();
  await shot("results-share-button");
  await shareButton.click();
  await page.getByRole("button", { name: "Send" }).click();
  // Sending first turns the card into a PNG, which takes a moment: wait for the message.
  await page.locator(".share-message").filter({ hasText: /\w/ }).waitFor();
  const clipboard = await page.evaluate(async () => (await navigator.clipboard.read()).flatMap((item) => item.types));
  const message = await page.locator(".share-message").textContent();
  console.log(`Send: "${message}" (clipboard holds: ${clipboard.join(", ")})`);
  if (!clipboard.includes("image/png") || !clipboard.includes("text/plain")) process.exitCode = 1;
  await shot("share");

  // "Copy link" must put the site's address on the clipboard.
  await page.getByRole("button", { name: "Copy link" }).click();
  await page.locator(".share-message").filter({ hasText: "Link copied" }).waitFor();
  console.log(`Copy link: ${await page.evaluate(() => navigator.clipboard.readText())}`);

  // "Save" must download the result card as a PNG.
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Save" }).click()]);
  await download.saveAs(`${OUT}/share-card.png`);
  console.log(`Save: ${download.suggestedFilename()} -> ${OUT}/share-card.png`);
  // Close the share window (the rest of the script uses the results screen).
  await page.getByRole("button", { name: "Close" }).click();

  // "Watch again" must start the animation over from kick-off.
  await page.getByRole("button", { name: /Watch again/ }).click();
  const clock = await page.locator(".anim-clock").textContent();
  console.log(`Watch again: the clock shows ${clock}`);
  await shot("replay-start");

  // Muting must be remembered: mute, reload, open today's game again (the
  // saved guess opens the results), Watch again: the button must still be on mute.
  const mute = page.locator(".mute-btn");
  await mute.click();
  await page.reload();
  await modeButton().click();
  await page.getByRole("button", { name: /Watch again/ }).click();
  console.log(`Mute after a reload: ${(await mute.getAttribute("aria-pressed")) === "true" ? "kept" : "LOST"}`);
  await shot("muted");

  // The "Credits" link at the bottom of the home page must open the notices file.
  await page.goto(url);
  const credits = page.getByRole("link", { name: "Credits" });
  const response = await page.request.get(new URL(await credits.getAttribute("href"), url).href);
  const notices = await response.text();
  console.log(
    `Credits link: HTTP ${response.status()}, ${notices.includes("SIL OPEN FONT LICENSE") ? "has the font license" : "MISSING the font license"}`,
  );
  await shot("home", true);

  if (errors.length) {
    console.log(`JavaScript errors:\n  ${errors.join("\n  ")}`);
    process.exitCode = 1;
  } else {
    console.log("No JavaScript errors.");
  }
} finally {
  await browser.close();
  await server.close();
}
