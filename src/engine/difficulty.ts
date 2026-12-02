// How hard a match is to guess, from the difficulty rubric (agreed with the
// user, see .claude/agents/difficulty-rater.md). Each factor scores 1 (easy
// to guess) to 3 (hard to guess):
//
//   fame of the match (counts double)  judged by the agent  (DifficultyRating)
//   fame of the score                  judged by the agent
//   fame of the scorers                judged by the agent
//   number of goals                    computed here: 0-2 / 3-4 / 5+
//   age of the match                   computed here: up to 10 / 11-25 / over 25 years
//
// Total 6-18: 6-9 easy, 10-12 medium, 13-18 hard. The level is never stored:
// changing a threshold here re-rates every match at once.

import type { Difficulty, Match, RubricScore } from "./types";

/** More goals, more scorers and minutes to guess. */
export function goalsFactor(goals: number): RubricScore {
  if (goals <= 2) return 1;
  if (goals <= 4) return 2;
  return 3;
}

/** Whole years from the match date (YYYY-MM-DD) to `asOf`. */
export function yearsSince(matchDate: string, asOf: Date): number {
  const [year, month, day] = matchDate.split("-").map(Number) as [number, number, number];
  let years = asOf.getFullYear() - year;
  // Not yet the match's anniversary this year: one year fewer.
  if (asOf.getMonth() + 1 < month || (asOf.getMonth() + 1 === month && asOf.getDate() < day)) years--;
  return years;
}

/** Older matches are harder to remember. */
export function ageFactor(matchDate: string, asOf: Date): RubricScore {
  const years = yearsSince(matchDate, asOf);
  if (years <= 10) return 1;
  if (years <= 25) return 2;
  return 3;
}

/** The rubric total (6-18), or undefined if the match hasn't been rated. */
export function difficultyPoints(match: Match, asOf: Date): number | undefined {
  const rating = match.difficultyRating;
  if (rating === undefined) return undefined;
  const goals = match.finalScore.home + match.finalScore.away;
  return 2 * rating.fame + rating.score + rating.scorers + goalsFactor(goals) + ageFactor(match.date, asOf);
}

/** The match's difficulty on the date `asOf`; an unrated match is "medium". */
export function matchDifficulty(match: Match, asOf: Date): Difficulty {
  const points = difficultyPoints(match, asOf);
  if (points === undefined) return "medium";
  if (points <= 9) return "easy";
  if (points <= 12) return "medium";
  return "hard";
}
