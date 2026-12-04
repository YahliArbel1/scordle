// Full scoring of a guess against a match (SPEC 5).

import type { Guess, Match } from "./types";
import { EXACT_SCORE_POINTS, scoreResult, type ResultScore } from "./result";
import {
  ASSIST_POINTS,
  bestAssignment,
  MINUTE_BONUS_POINTS,
  SCORER_POINTS,
  scorePair,
  type PairScore,
} from "./matching";

export interface GoalGuessResult {
  /** Index of the real goal in `match.events` this guess was matched to, or null. */
  eventIndex: number | null;
  /** Points breakdown, or null if the guess was not matched. */
  points: PairScore | null;
}

export interface ScoreBreakdown {
  result: ResultScore;
  /** One entry per guessed goal, in the same order as `guess.goals`. */
  goals: GoalGuessResult[];
  /** The hint's cost as a negative number, or 0 if no hint was used. */
  hint: number;
  /** All points minus the hint; can be below zero. */
  total: number;
}

export function scoreGuess(match: Match, guess: Guess): ScoreBreakdown {
  if (guess.matchId !== match.id) {
    throw new Error(`Guess is for match "${guess.matchId}", not "${match.id}"`);
  }

  const result = scoreResult(guess.score, match.finalScore);
  const assignment = bestAssignment(guess.goals, match.events);

  const goals = guess.goals.map((goalGuess, i): GoalGuessResult => {
    const eventIndex = assignment[i] ?? null;
    const event = eventIndex === null ? undefined : match.events[eventIndex];
    return {
      eventIndex,
      points: event === undefined ? null : scorePair(goalGuess, event),
    };
  });

  const goalPoints = goals.reduce((sum, g) => sum + (g.points?.total ?? 0), 0);
  // A used hint costs what the player was shown when revealing it, even if
  // that takes the total below zero.
  const hint = guess.hintCost ? -guess.hintCost : 0;
  return { result, goals, hint, total: result.points + goalPoints + hint };
}

/** The most points a match can give, per category and in total (no hint used). */
export interface MaxPoints {
  result: number;
  scorers: number;
  assists: number;
  minutes: number;
  total: number;
}

/**
 * The best possible guess for a match: the exact score, and every goal's
 * scorer, assist (only goals that had one; never an own goal) and minute.
 * Shown after the guess only: before it, it would tell how many goals there were.
 */
export function maxPoints(match: Match): MaxPoints {
  const goals = match.events.length;
  const assisted = match.events.filter((e) => !e.ownGoal && e.assist !== null).length;
  const result = EXACT_SCORE_POINTS;
  const scorers = goals * SCORER_POINTS;
  const assists = assisted * ASSIST_POINTS;
  const minutes = goals * MINUTE_BONUS_POINTS;
  return { result, scorers, assists, minutes, total: result + scorers + assists + minutes };
}
