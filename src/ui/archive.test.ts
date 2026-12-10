import { describe, expect, it } from "vitest";
import { modes, type GameMode } from "../data/modes";
import { barcelona1999 } from "../engine/fixtures/barcelona-1999";
import { istanbul2005, istanbul2005Guess } from "../engine/fixtures/istanbul-2005";
import { scoreGuess } from "../engine/scoring";
import { archiveEntries, pastDays } from "./archive";
import { saveGuess, type StorageLike } from "./savedGuess";

/** A fake localStorage that keeps values in a Map. */
function fakeStorage(): StorageLike {
  const data = new Map<string, string>();
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => void data.set(key, value) };
}

// A small mode: Istanbul on even days, Barcelona on odd days, from 1 Dec 2026.
const mode: GameMode = {
  id: "daily",
  title: "Scordle",
  cardName: "DAILY",
  matches: [istanbul2005, barcelona1999],
  start: "2026-12-01",
};
// new Date(year, monthIndex, day, hour): local time; 11 = December.
const dec = (day: number) => new Date(2026, 11, day, 12);

describe("pastDays", () => {
  it("lists the days before today, newest first", () => {
    expect(pastDays(mode, dec(4))).toEqual([2, 1, 0]);
  });

  it("is empty on the first day and before the start", () => {
    expect(pastDays(mode, dec(1))).toEqual([]);
    expect(pastDays(mode, new Date(2026, 10, 20))).toEqual([]);
  });

  it("Israel mode has no past days until 21 Dec 2026", () => {
    expect(pastDays(modes.israel, dec(20))).toEqual([]);
    expect(pastDays(modes.israel, dec(21))).toEqual([0]);
  });
});

describe("archiveEntries", () => {
  it("labels each past day without the teams, and says which were played", () => {
    const storage = fakeStorage();
    saveGuess(storage, 2, istanbul2005Guess); // day 2 is Istanbul
    expect(archiveEntries(mode, dec(4), storage)).toEqual([
      { day: 2, label: "#3 · DEC 3", points: scoreGuess(istanbul2005, istanbul2005Guess).total },
      { day: 1, label: "#2 · DEC 2", points: null },
      { day: 0, label: "#1 · DEC 1", points: null },
    ]);
  });

  it("never lists today or a future day", () => {
    const days = archiveEntries(mode, dec(4), fakeStorage()).map((e) => e.day);
    expect(Math.max(...days)).toBe(2);
  });

  it("ignores a saved guess for another mode", () => {
    const storage = fakeStorage();
    saveGuess(storage, 0, istanbul2005Guess, "israel");
    expect(archiveEntries(mode, dec(2), storage)).toEqual([{ day: 0, label: "#1 · DEC 1", points: null }]);
  });

  it("works without storage (blocked): nothing counts as played", () => {
    expect(archiveEntries(mode, dec(3), null).every((e) => e.points === null)).toBe(true);
  });
});
