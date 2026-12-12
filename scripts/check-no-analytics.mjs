// Checks that a default build (no analytics settings) holds no analytics
// address, key or PostHog code (src/analytics.ts). Run after `npm run build`
// in CI. A build for any other network must be exactly like this one.
//
//   node scripts/check-no-analytics.mjs [folder]   (default: dist)
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const dir = process.argv[2] ?? "dist";
// Anything that would point at an analytics service, or the analytics code
// itself (field names only src/analytics.ts uses). Matched without case.
const FORBIDDEN = ["posthog", "/i/v0/e", "phc_", "$process_person_profile", "distinct_id", "api_key", "no cookies."];

async function files(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? files(join(folder, e.name)) : [join(folder, e.name)])),
  );
  return nested.flat();
}

const found = [];
for (const file of await files(dir)) {
  if (!/\.(html|js|css|json|txt|map)$/.test(file)) continue;
  const text = (await readFile(file, "utf8")).toLowerCase();
  for (const word of FORBIDDEN) if (text.includes(word)) found.push(`${file}: "${word}"`);
}

if (found.length) {
  console.error("The default build contains analytics, but it must not:\n  " + found.join("\n  "));
  process.exit(1);
}
console.log(`No analytics in ${dir}/ (checked for: ${FORBIDDEN.join(", ")}).`);
