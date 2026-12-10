// The archive: every past day of a mode, newest first, with the player's
// points where they played it. Only days before today are listed, so it
// never shows a future match.
//
// What was played is read from the guesses saved in this browser
// (savedGuess.ts): the archive works on the device where you played.
// Points are recalculated from the saved guess, like the results screen.

import type { GameMode } from "../data/modes";
import { getDayNumber, hasStarted } from "../engine/daily";
import { scoreGuess } from "../engine/scoring";
import { loadGuess, type StorageLike } from "./savedGuess";
import { dayIn } from "./today";

export interface ArchiveEntry {
  /** 0 = the mode's #1. */
  day: number;
  /** e.g. "#5 · DEC 1". No team names: the match stays a surprise. */
  label: string;
  /** The points of the saved guess, or null if this day wasn't played here. */
  points: number | null;
}

/** The past days of `mode` on the player's date `now`, newest first; empty before it starts. */
export function pastDays(mode: GameMode, now: Date): number[] {
  if (!hasStarted(now, mode.start)) return [];
  const today = getDayNumber(now, mode.start);
  return Array.from({ length: today }, (_, i) => today - 1 - i);
}

/** The archive list for `mode`: each past day, with the points if it was played. */
export function archiveEntries(mode: GameMode, now: Date, storage: StorageLike | null): ArchiveEntry[] {
  return pastDays(mode, now).map((day) => {
    const { match, label } = dayIn(mode, day);
    const guess = loadGuess(storage, day, match, mode.id);
    return { day, label, points: guess ? scoreGuess(match, guess).total : null };
  });
}
