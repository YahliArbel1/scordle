import { describe, expect, it } from "vitest";
import { modes } from "../data/modes";
import { saveGuess, type StorageLike } from "./savedGuess";
import { perfectGuess } from "./spoilerCheck.testutil";
import { streakFrom, streakIn } from "./streak";
import { dayIn } from "./today";

/** onTime from a list of days played on their day. */
const played = (...days: number[]) => (day: number) => days.includes(day);

describe("streakFrom", () => {
  it("counts the days in a row up to today", () => {
    expect(streakFrom(played(3, 4, 5), 5)).toEqual({ current: 3, best: 3 });
  });

  it("still counts up to yesterday while today isn't played yet", () => {
    expect(streakFrom(played(3, 4), 5)).toEqual({ current: 2, best: 2 });
  });

  it("is broken by a whole missed day", () => {
    expect(streakFrom(played(1, 2, 3), 5)).toEqual({ current: 0, best: 3 });
    expect(streakFrom(played(1, 2, 3, 5), 5)).toEqual({ current: 1, best: 3 });
  });

  it("keeps the best run even after a longer break", () => {
    expect(streakFrom(played(0, 1, 2, 3, 4, 8, 9), 9)).toEqual({ current: 2, best: 5 });
  });

  it("is zero for a new player, and works on the very first day", () => {
    expect(streakFrom(played(), 7)).toEqual({ current: 0, best: 0 });
    expect(streakFrom(played(0), 0)).toEqual({ current: 1, best: 1 });
    expect(streakFrom(played(), 0)).toEqual({ current: 0, best: 0 });
  });
});

describe("streakIn", () => {
  const memory = (): StorageLike => {
    const data = new Map<string, string>();
    return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
  };
  const play = (storage: StorageLike, day: number, late = false, mode = modes.daily) =>
    saveGuess(storage, day, { ...perfectGuess(dayIn(mode, day).match), ...(late && { playedLate: true }) }, mode.id);

  it("counts saved guesses played on their day", () => {
    const storage = memory();
    [2, 3, 4].forEach((day) => play(storage, day));
    expect(streakIn(modes.daily, 4, storage)).toEqual({ current: 3, best: 3 });
  });

  it("doesn't count a day played later from the archive", () => {
    const storage = memory();
    play(storage, 2);
    play(storage, 3, true); // missed, then played from the archive
    play(storage, 4);
    expect(streakIn(modes.daily, 4, storage)).toEqual({ current: 1, best: 1 });
  });

  it("counts guesses saved before the flag existed as played on their day", () => {
    const storage = memory();
    [0, 1].forEach((day) => play(storage, day));
    expect(streakIn(modes.daily, 1, storage).current).toBe(2);
  });

  it("keeps each mode's streak apart", () => {
    const storage = memory();
    [0, 1, 2].forEach((day) => play(storage, day, false, modes.israel));
    expect(streakIn(modes.israel, 2, storage).current).toBe(3);
    expect(streakIn(modes.daily, 2, storage).current).toBe(0);
  });

  it("is zero before the mode starts, and without storage", () => {
    expect(streakIn(modes.israel, -3, memory())).toEqual({ current: 0, best: 0 });
    expect(streakIn(modes.daily, 5, null)).toEqual({ current: 0, best: 0 });
  });
});
