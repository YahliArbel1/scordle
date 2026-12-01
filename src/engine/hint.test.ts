import { describe, expect, it } from "vitest";
import { istanbul2005, istanbul2005Guess } from "./fixtures/istanbul-2005";
import { HINT_COST, hintCost } from "./hint";
import { scoreGuess } from "./scoring";
import type { Guess } from "./types";

describe("hintCost", () => {
  it("costs less the harder the match: easy 3, medium 2, hard 1", () => {
    expect(HINT_COST).toEqual({ easy: 3, medium: 2, hard: 1 });
    expect(hintCost("easy")).toBe(3);
    expect(hintCost("hard")).toBe(1);
  });

  it("treats a match that hasn't been rated as medium", () => {
    expect(hintCost(undefined)).toBe(2);
  });
});

describe("scoreGuess with a hint", () => {
  it("takes the hint's cost off the total (SPEC 6.3 example: 19 - 2 = 17)", () => {
    const breakdown = scoreGuess(istanbul2005, { ...istanbul2005Guess, hintUsed: true });
    expect(breakdown.hint).toBe(-2);
    expect(breakdown.total).toBe(17);
  });

  it("costs nothing without a hint", () => {
    expect(scoreGuess(istanbul2005, istanbul2005Guess)).toMatchObject({ hint: 0, total: 19 });
  });

  it("follows the match's difficulty", () => {
    const hard = { ...istanbul2005, difficulty: "hard" as const };
    expect(scoreGuess(hard, { ...istanbul2005Guess, hintUsed: true }).total).toBe(18);
    const easy = { ...istanbul2005, difficulty: "easy" as const };
    expect(scoreGuess(easy, { ...istanbul2005Guess, hintUsed: true }).total).toBe(16);
  });

  it("can take the total below zero: the hint is never free", () => {
    const nothingRight: Guess = { matchId: istanbul2005.id, score: { home: 0, away: 4 }, goals: [], hintUsed: true };
    expect(scoreGuess(istanbul2005, nothingRight).total).toBe(-2);
  });
});
