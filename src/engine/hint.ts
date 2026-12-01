// The hint's cost (SPEC 5.1). The harder the match, the cheaper the hint:
// in a famous match it saves you less, so it costs more. Points can go below
// zero, so the hint is never free, not even for a player who would score 0.

import type { Difficulty } from "./types";

export const HINT_COST: Record<Difficulty, number> = { easy: 3, medium: 2, hard: 1 };

/** Points the hint costs for a match of this difficulty (unrated = medium). */
export function hintCost(difficulty: Difficulty | undefined): number {
  return HINT_COST[difficulty ?? "medium"];
}
