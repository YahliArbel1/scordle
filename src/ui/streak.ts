// The player's streak: how many days in a row they played each mode's match
// ON ITS DAY (SPEC 2.4). Worked out from the guesses already saved in the
// browser (savedGuess.ts), so nothing new is stored except one flag:
// a guess played later from the archive is saved with `playedLate`, and does
// not count, or a missed day could be filled in afterwards.

import type { GameMode } from "../data/modes";
import { loadGuess, type StorageLike } from "./savedGuess";
import { dayIn } from "./today";

export interface Streak {
  /** Days in a row up to today, or up to yesterday while today isn't played yet. */
  current: number;
  /** The longest run so far. */
  best: number;
}

/**
 * The streak from `onTime[d]` = "day d was played on its day", for days
 * 0..today. Today not played yet doesn't break the streak: it still counts
 * up to yesterday (the player has until midnight).
 */
export function streakFrom(onTime: (day: number) => boolean, today: number): Streak {
  let best = 0;
  let run = 0;
  for (let day = 0; day <= today; day++) {
    run = onTime(day) ? run + 1 : 0;
    best = Math.max(best, run);
  }
  let current = 0;
  for (let day = onTime(today) ? today : today - 1; day >= 0 && onTime(day); day--) current++;
  return { current, best };
}

/** The player's streak in `mode`, with today = day number `today` (0 = #1). */
export function streakIn(mode: GameMode, today: number, storage: StorageLike | null): Streak {
  if (today < 0) return { current: 0, best: 0 }; // the mode hasn't started
  const onTime = (day: number) => {
    const guess = loadGuess(storage, day, dayIn(mode, day).match, mode.id);
    return guess !== null && guess.playedLate !== true;
  };
  return streakFrom(onTime, today);
}
