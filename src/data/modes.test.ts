// Israel mode's daily pick and start, with the real data.

import { describe, expect, it } from "vitest";
import { dailyMatchForDay, getDailyMatch, getDayNumber, hasStarted } from "../engine/daily";
import { modes } from "./modes";

const { daily, israel } = modes;

// new Date(year, monthIndex, day, hour, minute) is the computer's local time;
// monthIndex 11 is December.
describe("Israel mode", () => {
  it("has not started before 20 Dec 2026, local time", () => {
    expect(hasStarted(new Date(2026, 11, 19, 23, 59), israel.start)).toBe(false);
    expect(hasStarted(new Date(2026, 11, 20, 0, 0), israel.start)).toBe(true);
    expect(hasStarted(new Date(2027, 5, 1), israel.start)).toBe(true);
  });

  it("plays the derby on its first day", () => {
    expect(getDailyMatch(israel.matches, new Date(2026, 11, 20, 9), israel.start).id).toBe(
      "2026-01-26-ligat-haal-r20-mta-hta",
    );
  });

  it("plays its last match on 10 Jan 2027, then starts over", () => {
    const last = israel.matches[israel.matches.length - 1]!;
    expect(getDayNumber(new Date(2027, 0, 10, 12), israel.start)).toBe(israel.matches.length - 1);
    expect(getDailyMatch(israel.matches, new Date(2027, 0, 10, 12), israel.start)).toBe(last);
    expect(getDailyMatch(israel.matches, new Date(2027, 0, 11, 12), israel.start)).toBe(israel.matches[0]);
  });

  it("is independent of the Daily Game: the same date gives a different match", () => {
    const day = new Date(2026, 11, 25, 12);
    expect(getDailyMatch(israel.matches, day, israel.start).id).not.toBe(
      getDailyMatch(daily.matches, day, daily.start).id,
    );
  });
});

describe("Daily Game", () => {
  it("has started (since 27 Nov 2026) and still picks by its own start", () => {
    expect(hasStarted(new Date(2026, 11, 10), daily.start)).toBe(true);
    expect(getDailyMatch(daily.matches, new Date(2026, 10, 27, 12), daily.start)).toBe(
      dailyMatchForDay(daily.matches, 0),
    );
  });
});
