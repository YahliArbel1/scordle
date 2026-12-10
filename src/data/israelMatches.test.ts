// Checks the Israel mode's data, like matches.test.ts does for the Daily Game.

import { describe, expect, it } from "vitest";
import { ISRAEL_START, israelMatches } from "./israelMatches";
import { matches } from "./matches";
import { validateMatch, validateMatchList } from "./validateMatch";

describe("Israel mode data", () => {
  it("has no duplicate match ids", () => {
    expect(validateMatchList(israelMatches)).toEqual([]);
  });

  it("shares no match with the Daily Game list", () => {
    const daily = new Set(matches.map((m) => m.id));
    expect(israelMatches.filter((m) => daily.has(m.id)).map((m) => m.id)).toEqual([]);
  });

  it.each(israelMatches.map((m) => [m.id, m] as const))("match %s is valid", (_id, match) => {
    expect(validateMatch(match)).toEqual([]);
  });

  it.each(israelMatches.map((m) => [m.id, m] as const))(
    "match %s has an approved hint and difficulty rating",
    (_id, match) => {
      expect(match.hint).toBeDefined();
      expect(match.difficultyRating).toBeDefined();
    },
  );

  it("are all daily matches (the daily pick skips other pools)", () => {
    expect(israelMatches.every((m) => m.pool === "daily")).toBe(true);
  });

  it("starts on a real date", () => {
    expect(ISRAEL_START).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(new Date(`${ISRAEL_START}T00:00:00Z`).toISOString().startsWith(ISRAEL_START)).toBe(true);
  });
});

describe("Israel daily order", () => {
  // Days already played must never move (none yet: Israel #1 is on 20 Dec 2026).
  // Add each day here once it has been played, like PLAYED in matches.test.ts.
  const PLAYED: string[] = [];
  // The user chose the derby as the first Israel match.
  const FIRST = "2026-01-26-ligat-haal-r20-mta-hta";

  it("starts with the derby", () => {
    expect(israelMatches[0]?.id).toBe(FIRST);
  });

  it("never moves a day that was already played", () => {
    expect(israelMatches.slice(0, PLAYED.length).map((m) => m.id)).toEqual(PLAYED);
  });
});
