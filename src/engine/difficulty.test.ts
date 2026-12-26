import { describe, expect, it } from "vitest";
import { ageFactor, difficultyPoints, goalsFactor, matchDifficulty, yearsSince } from "./difficulty";
import { matches } from "../data/matches";
import { istanbul2005 } from "./fixtures/istanbul-2005";
import type { DifficultyRating, Match } from "./types";

// A fixed "today" so the tests never change with the calendar.
const DEC_2026 = new Date(2026, 11, 2);

const rated = (rating: DifficultyRating, changes: Partial<Match> = {}): Match => ({
  ...istanbul2005,
  ...changes,
  difficultyRating: rating,
});
const unrated: Match = { ...istanbul2005, difficultyRating: undefined };

describe("goalsFactor", () => {
  it("is 1 for 0-2 goals, 2 for 3-4, 3 for 5 or more", () => {
    expect([0, 1, 2, 3, 4, 5, 8].map(goalsFactor)).toEqual([1, 1, 1, 2, 2, 3, 3]);
  });
});

describe("yearsSince / ageFactor", () => {
  it("counts whole years, one fewer before the match's anniversary", () => {
    expect(yearsSince("2016-12-02", DEC_2026)).toBe(10);
    expect(yearsSince("2016-12-03", DEC_2026)).toBe(9);
  });

  it("is 1 up to 10 years, 2 for 11-25, 3 for more than 25", () => {
    expect(ageFactor("2016-12-02", DEC_2026)).toBe(1); // exactly 10
    expect(ageFactor("2015-12-02", DEC_2026)).toBe(2); // 11
    expect(ageFactor("2001-12-02", DEC_2026)).toBe(2); // 25
    expect(ageFactor("2000-12-02", DEC_2026)).toBe(3); // 26
  });
});

describe("difficultyPoints", () => {
  it("is undefined for a match that hasn't been rated", () => {
    expect(difficultyPoints(unrated, DEC_2026)).toBeUndefined();
  });

  it("adds fame twice, then score, scorers, goals and age (Istanbul: 2+1+2+3+2 = 10)", () => {
    // 6 goals (factor 3), 21 years old in 2026 (factor 2).
    expect(difficultyPoints(rated({ fame: 1, score: 1, scorers: 2 }), DEC_2026)).toBe(10);
  });
});

describe("matchDifficulty", () => {
  it("is medium for a match that hasn't been rated", () => {
    expect(matchDifficulty(unrated, DEC_2026)).toBe("medium");
  });

  it("gives the game's matches the levels the user approved (2 Dec 2026)", () => {
    const levels = Object.fromEntries(matches.map((m) => [m.id, matchDifficulty(m, DEC_2026)]));
    expect(levels).toEqual({
      "2005-05-25-ucl-final-acm-liv": "medium",
      "1999-05-26-ucl-final-mun-bay": "medium",
      "2014-07-08-wc-sf-bra-ger": "medium",
      "2017-03-08-ucl-r16-bar-psg": "easy",
      "2019-05-07-ucl-sf-liv-bar": "easy",
      "1986-06-22-wc-qf-arg-eng": "medium",
      "2004-07-04-euro-final-por-gre": "medium",
      "2012-05-13-pl-final-day-mci-qpr": "hard",
      "2022-11-22-wc-group-arg-ksa": "easy",
      "2018-06-30-wc-r16-fra-arg": "medium",
      "2022-12-13-wc-sf-arg-cro": "medium",
      // Approved 5 Dec 2026.
      "2022-12-18-wc-final-arg-fra": "easy",
      "2014-05-24-ucl-final-rma-atm": "medium",
      "2019-05-08-ucl-sf-aja-tot": "medium",
      "2006-07-09-wc-final-ita-fra": "easy",
      "2014-06-13-wc-group-esp-ned": "medium",
      "2012-05-19-ucl-final-bay-che": "medium",
      "2024-07-14-euro-final-esp-eng": "easy",
      "2010-07-02-wc-qf-uru-gha": "medium",
      "2020-08-14-ucl-qf-bar-bay": "easy",
      "2016-07-10-euro-final-por-fra": "easy",
      "2018-05-26-ucl-final-rma-liv": "medium",
      "2010-07-11-wc-final-ned-esp": "easy",
      "2025-04-08-ucl-qf-ars-rma": "medium",
      "2014-07-13-wc-final-ger-arg": "easy",
      "2023-03-05-pl-liv-mun": "medium",
      "2024-07-09-euro-sf-esp-fra": "medium",
      "2022-05-04-ucl-sf-rma-mci": "medium",
      "2021-07-11-euro-final-ita-eng": "easy",
      "2024-06-01-ucl-final-bvb-rma": "medium",
      "2022-12-10-wc-qf-mar-por": "medium",
      "2025-05-31-ucl-final-psg-int": "medium",
      "2021-07-10-copa-final-arg-bra": "easy",
      "2018-07-15-wc-final-fra-cro": "easy",
      "2017-04-23-laliga-md33-rma-bar": "medium",
      "2012-07-01-euro-final-esp-ita": "medium",
      "2022-11-23-wc-group-ger-jpn": "medium",
      "2026-07-19-wc-final-esp-arg": "easy",
      "2026-07-05-wc-r16-mex-eng": "medium",
      "2026-07-07-wc-r16-arg-egy": "medium",
      "2026-07-01-wc-r32-bel-sen": "medium",
      "2026-06-26-wc-group-nor-fra": "medium",
      "2026-06-13-wc-group-bra-mar": "medium",
      "2022-12-10-wc-qf-eng-fra": "medium",
      "2022-12-06-wc-r16-por-sui": "hard",
      "2024-06-30-euro-r16-eng-svk": "medium",
      "2021-07-07-euro-sf-eng-den": "medium",
      "2021-07-06-euro-sf-ita-esp": "medium",
      "2021-06-29-euro-r16-eng-ger": "medium",
      "2024-07-10-euro-sf-ned-eng": "medium",
      "2024-07-05-euro-qf-esp-ger": "medium",
      "2024-06-26-euro-group-geo-por": "hard",
      "2018-06-27-wc-group-kor-ger": "medium",
      "2022-12-09-wc-qf-ned-arg": "medium",
      "2022-12-09-wc-qf-cro-bra": "medium",
      "2022-12-06-wc-r16-mar-esp": "easy",
      "2021-06-28-euro-r16-fra-sui": "hard",
      "2018-04-10-ucl-qf-rom-bar": "medium",
      "2022-03-09-ucl-r16-rma-psg": "medium",
      "2023-06-10-ucl-final-mci-int": "easy",
      "2024-05-08-ucl-sf-rma-bay": "medium",
      "2025-05-06-ucl-sf-int-bar": "medium",
      "2024-05-22-uel-final-ata-lev": "medium",
      "2026-07-15-wc-sf-eng-arg": "medium",
    });
  });

  it("is easy up to 9 points, medium for 10-12, hard from 13", () => {
    // Istanbul's fixed part: 6 goals (3) + 21 years (2) = 5.
    expect(matchDifficulty(rated({ fame: 1, score: 1, scorers: 1 }), DEC_2026)).toBe("easy"); // 9
    expect(matchDifficulty(rated({ fame: 1, score: 1, scorers: 2 }), DEC_2026)).toBe("medium"); // 10
    expect(matchDifficulty(rated({ fame: 2, score: 2, scorers: 1 }), DEC_2026)).toBe("medium"); // 12
    expect(matchDifficulty(rated({ fame: 2, score: 2, scorers: 2 }), DEC_2026)).toBe("hard"); // 13
  });

  it("gets harder as a match gets older", () => {
    const rating: DifficultyRating = { fame: 1, score: 1, scorers: 1 };
    const recent = rated(rating, { date: "2020-06-01" }); // 6 years: 2+1+1+3+1 = 8
    expect(matchDifficulty(recent, DEC_2026)).toBe("easy");
    expect(matchDifficulty(recent, new Date(2047, 0, 1))).toBe("medium"); // 26 years: 10
  });
});
