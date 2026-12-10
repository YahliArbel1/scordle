import { describe, expect, it } from "vitest";
import { modes } from "../data/modes";
import { dayIn, todayIn } from "./today";

// new Date(year, monthIndex, day, hour): the computer's local time; 11 = December.
describe("todayIn", () => {
  it("Israel mode has not started on 19 Dec 2026", () => {
    expect(todayIn(modes.israel, new Date(2026, 11, 19, 12)).started).toBe(false);
  });

  it("Israel mode starts with #1 on 20 Dec 2026", () => {
    const today = todayIn(modes.israel, new Date(2026, 11, 20, 12));
    expect(today).toMatchObject({ started: true, day: 0, label: "#1 · DEC 20" });
    expect(today.match).toBe(modes.israel.matches[0]);
  });

  it("the Daily Game keeps its own numbering on the same date", () => {
    expect(todayIn(modes.daily, new Date(2026, 11, 20, 12))).toMatchObject({
      started: true,
      day: 23,
      label: "#24 · DEC 20",
    });
  });

  it("a dev day opens that day, even before the start", () => {
    const today = todayIn(modes.israel, new Date(2026, 11, 10, 12), 4);
    expect(today).toMatchObject({ started: true, day: 4, label: "#5 · DEC 24" });
    expect(today.match).toBe(modes.israel.matches[4]);
  });
});

describe("dayIn", () => {
  it("gives any day's match and label", () => {
    expect(dayIn(modes.israel, 0)).toEqual({ day: 0, match: modes.israel.matches[0], label: "#1 · DEC 20" });
  });
});
