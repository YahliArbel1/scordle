// Shared by the share tests (share.test.ts, shareCardLayout.test.ts): what a
// share may and may not say about a match. Only imported by tests.
//
// Allowed: the teams and the competition (the game shows them before you guess).
// Not allowed: anything that helps a friend guess: the score (real or
// guessed), the players, the minutes.

import { expect } from "vitest";
import type { Guess, Match } from "../engine/types";

/** Fails the test if `text` gives away anything a friend could use to guess. */
export function expectNoSpoilers(text: string, match: Match, guess: Guess): void {
  const lower = text.toLowerCase();
  const teamNames = `${match.homeTeam.name} ${match.awayTeam.name}`.toLowerCase();

  // No players, by full name or by surname (unless the surname is part of a
  // team name we are allowed to show, e.g. a player called "Milan").
  for (const p of [...match.homeTeam.players, ...match.awayTeam.players]) {
    expect(lower, p.name).not.toContain(p.name.toLowerCase());
    const surname = p.name.split(" ").at(-1)!.toLowerCase();
    if (surname.length >= 4 && !teamNames.includes(surname)) expect(lower, surname).not.toContain(surname);
  }
  // No score, real or guessed, written any common way.
  for (const s of [match.finalScore, guess.score]) {
    for (const sep of ["-", "–", ":", " - ", " – "]) expect(text, "score").not.toContain(`${s.home}${sep}${s.away}`);
  }
  // No minutes.
  for (const e of match.events) expect(text, "minute").not.toContain(`${e.minute}'`);
}

/** A guess with the real score and every real scorer, assist and minute: the most a share could leak. */
export const perfectGuess = (m: Match): Guess => ({
  matchId: m.id,
  score: m.finalScore,
  goals: m.events.map((e) => ({
    team: e.team,
    scorer: e.ownGoal ? "OWN_GOAL" : e.scorer,
    assist: e.assist,
    minute: e.extra ? `${e.minute}+${e.extra}` : String(e.minute),
  })),
});

/** A wrong guess: 4-0 to the away team, no scorers. */
export const wrongGuess = (m: Match): Guess => ({
  matchId: m.id,
  score: { home: 0, away: 4 },
  goals: Array.from({ length: 4 }, () => ({ team: "away" as const, scorer: null, assist: null, minute: null })),
});
