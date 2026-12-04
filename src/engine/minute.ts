// Minute parsing and the minute bonus rule (SPEC 5.4).

/**
 * The part of the match a minute belongs to: 1 and 2 are the halves,
 * 3 and 4 the two halves of extra time (91-105 and 106-120).
 */
export type Period = 1 | 2 | 3 | 4;

/** The last minute of each period; stoppage time ("45+2") is written after it. */
export const PERIOD_ENDS = [45, 90, 105, 120] as const;
/** The latest minute of a match, at the end of extra time. */
export const LAST_MINUTE = 120;

export interface ParsedMinute {
  period: Period;
  /** minute + extra, e.g. "45+2" -> 47 */
  total: number;
}

/** How far (in minutes) a guess may be from the real minute and still earn the bonus. */
export const MINUTE_TOLERANCE = 2;

// "43", "45+2", and also "45 + 2" (spaces around "+" are allowed).
const MINUTE_PATTERN = /^(\d+)(?:\s*\+\s*(\d+))?$/;

/** The period of a minute from 1 to 120 (stoppage time keeps the period of its base minute). */
export function periodOf(minute: number): Period {
  const index = PERIOD_ENDS.findIndex((end) => minute <= end);
  return (index + 1) as Period;
}

/** true for 45, 90, 105 and 120, the minutes stoppage time can follow. */
export function isPeriodEnd(minute: number): boolean {
  return (PERIOD_ENDS as readonly number[]).includes(minute);
}

/**
 * Parses a user's minute input. Returns null for empty or invalid input
 * (e.g. "abc", "0", "121", "30+2", "45+", "45+0") instead of throwing,
 * so a bad minute only loses the minute bonus (SPEC 5.4).
 *
 * Extra-time minutes are accepted for every match, so the input never
 * hints at whether this match went to extra time.
 */
export function parseMinute(input: string | null): ParsedMinute | null {
  if (input === null) return null;

  const match = MINUTE_PATTERN.exec(input.trim());
  if (!match) return null;

  const [, baseText, extraText] = match;
  const minute = Number(baseText);

  if (extraText === undefined) {
    if (minute < 1 || minute > LAST_MINUTE) return null;
    return { period: periodOf(minute), total: minute };
  }

  const extra = Number(extraText);
  if (!isPeriodEnd(minute)) return null;
  if (extra < 1) return null;
  return { period: periodOf(minute), total: minute + extra };
}

/** Converts a real goal's minute/extra into the same shape as a parsed guess. */
export function eventMinute(event: { minute: number; extra: number }): ParsedMinute {
  return { period: periodOf(event.minute), total: event.minute + event.extra };
}

/**
 * True if the guessed minute is within ±MINUTE_TOLERANCE of the real minute,
 * in the same period. Invalid or empty guesses never earn the bonus.
 */
export function isMinuteBonus(
  guessedMinute: string | null,
  event: { minute: number; extra: number },
): boolean {
  const guessed = parseMinute(guessedMinute);
  if (guessed === null) return false;

  const actual = eventMinute(event);
  if (guessed.period !== actual.period) return false;
  return Math.abs(guessed.total - actual.total) <= MINUTE_TOLERANCE;
}
