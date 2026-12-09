// Checks the real game data. If you add a match with a mistake, this fails
// and lists what's wrong.

import { describe, expect, it } from "vitest";
import { matches } from "./matches";
import { validateMatch, validateMatchList } from "./validateMatch";

describe("game data", () => {
  it("has no duplicate match ids", () => {
    expect(validateMatchList(matches)).toEqual([]);
  });

  it.each(matches.map((m) => [m.id, m] as const))("match %s is valid", (_id, match) => {
    expect(validateMatch(match)).toEqual([]);
  });
});

describe("daily order", () => {
  // Days players have already played: moving one would change what "#3" was
  // and lose today's saved guesses. Add a day here when reordering later ones.
  const PLAYED = [
    "2005-05-25-ucl-final-acm-liv", // #1, 27 Nov 2026
    "1999-05-26-ucl-final-mun-bay", // #2
    "2014-07-08-wc-sf-bra-ger", // #3
    "2017-03-08-ucl-r16-bar-psg", // #4
    "2019-05-07-ucl-sf-liv-bar", // #5
    "1986-06-22-wc-qf-arg-eng", // #6, 2 Dec 2026
    "2022-11-22-wc-group-arg-ksa", // #7
    "2012-05-13-pl-final-day-mci-qpr", // #8
    "2004-07-04-euro-final-por-gre", // #9, 5 Dec 2026
    "2022-12-18-wc-final-arg-fra", // #10
    "2025-04-08-ucl-qf-ars-rma", // #11
    "2024-07-14-euro-final-esp-eng", // #12
    "2014-07-13-wc-final-ger-arg", // #13, 9 Dec 2026
  ];

  it("never moves a day that was already played", () => {
    const daily = matches.filter((m) => m.pool === "daily").map((m) => m.id);
    expect(daily.slice(0, PLAYED.length)).toEqual(PLAYED);
  });
});
