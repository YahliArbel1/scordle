// What a mode offers on a given date: has it started, which day it is, the
// match and its label. Pure, so it can be tested with any date.

import type { GameMode } from "../data/modes";
import { dailyMatchForDay, getDayNumber, hasStarted } from "../engine/daily";
import type { Match } from "../engine/types";
import { dailyLabel } from "./dailyText";

export interface Today {
  /** False before the mode's start date: its card says "Coming soon". */
  started: boolean;
  /** 0 = the mode's #1. Before the start this is 0 too, but isn't played. */
  day: number;
  match: Match;
  /** e.g. "#1 · DEC 20". */
  label: string;
}

/**
 * Today in `mode` for the player's date `now`. `devDay` (from "?day=N" on
 * `npm run dev` only) picks a day directly, even before the start, for testing.
 */
export function todayIn(mode: GameMode, now: Date, devDay: number | null = null): Today {
  return {
    started: devDay !== null || hasStarted(now, mode.start),
    ...dayIn(mode, devDay ?? getDayNumber(now, mode.start)),
  };
}

/** Any day of `mode` (0 = its #1): the match and its label. Used by the archive. */
export function dayIn(mode: GameMode, day: number): Omit<Today, "started"> {
  return { day, match: dailyMatchForDay(mode.matches, day), label: dailyLabel(day, mode.start) };
}
