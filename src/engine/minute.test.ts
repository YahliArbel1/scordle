import { describe, it, expect } from "vitest";
import { eventMinute, isMinuteBonus, parseMinute, periodOf } from "./minute";

describe("parseMinute", () => {
  it.each([
    ["1", 1, 1],
    ["43", 1, 43],
    ["45", 1, 45],
    ["46", 2, 46],
    ["90", 2, 90],
    ["45+2", 1, 47],
    ["90+2", 2, 92],
    ["90+3", 2, 93],
    ["45+15", 1, 60],
    // Extra time: accepted in every match, so the input never hints at it.
    ["91", 3, 91],
    ["95", 3, 95],
    ["105", 3, 105],
    ["105+1", 3, 106],
    ["106", 4, 106],
    ["120", 4, 120],
    ["120+2", 4, 122],
  ] as const)("parses %s as period %i, total %i", (input, period, total) => {
    expect(parseMinute(input)).toEqual({ period, total });
  });

  it.each([
    [" 45 + 2 ", 47],
    ["07", 7],
  ] as const)("tolerates formatting: %j -> %i", (input, total) => {
    expect(parseMinute(input)?.total).toBe(total);
  });

  it.each([
    "abc",
    "0",
    "121",
    "130",
    "30+2",
    "46+1",
    "100+2",
    "121+1",
    "45+",
    "45+0",
    "+2",
    "45+2+1",
    "-3",
    "4.5",
    "",
    "   ",
  ])("returns null for invalid input %j", (input) => {
    expect(parseMinute(input)).toBeNull();
  });

  it("returns null for a skipped minute (null)", () => {
    expect(parseMinute(null)).toBeNull();
  });
});

describe("periodOf", () => {
  it("splits the match into two halves and two halves of extra time", () => {
    expect([1, 45, 46, 90, 91, 105, 106, 120].map(periodOf)).toEqual([1, 1, 2, 2, 3, 3, 4, 4]);
  });
});

describe("eventMinute", () => {
  it("adds stoppage time and keeps the period of the base minute", () => {
    expect(eventMinute({ minute: 45, extra: 2 })).toEqual({ period: 1, total: 47 });
    expect(eventMinute({ minute: 90, extra: 3 })).toEqual({ period: 2, total: 93 });
    expect(eventMinute({ minute: 46, extra: 0 })).toEqual({ period: 2, total: 46 });
    expect(eventMinute({ minute: 105, extra: 1 })).toEqual({ period: 3, total: 106 });
    expect(eventMinute({ minute: 118, extra: 0 })).toEqual({ period: 4, total: 118 });
  });
});

describe("isMinuteBonus", () => {
  const at = (minute: number, extra = 0) => ({ minute, extra });

  it("gives the bonus for an exact minute", () => {
    expect(isMinuteBonus("44", at(44))).toBe(true);
  });

  it("gives the bonus at exactly ±2 minutes", () => {
    expect(isMinuteBonus("42", at(44))).toBe(true);
    expect(isMinuteBonus("46", at(44))).toBe(false); // different half
    expect(isMinuteBonus("58", at(60))).toBe(true);
    expect(isMinuteBonus("62", at(60))).toBe(true);
  });

  it("does not give the bonus at 3 minutes away", () => {
    expect(isMinuteBonus("41", at(44))).toBe(false);
    expect(isMinuteBonus("63", at(60))).toBe(false);
  });

  it("does not cross halves: 45+2 is not close to 46'", () => {
    expect(isMinuteBonus("45+2", at(46))).toBe(false);
    expect(isMinuteBonus("46", at(45, 2))).toBe(false);
    expect(isMinuteBonus("46", at(45))).toBe(false);
  });

  it("compares stoppage time within the same half", () => {
    expect(isMinuteBonus("45", at(45, 2))).toBe(true);
    expect(isMinuteBonus("45+1", at(45, 3))).toBe(true);
    expect(isMinuteBonus("90+3", at(90, 5))).toBe(true);
    expect(isMinuteBonus("90", at(90, 3))).toBe(false);
    expect(isMinuteBonus("89", at(90, 1))).toBe(true);
  });

  it("never gives the bonus for invalid or empty input", () => {
    expect(isMinuteBonus(null, at(44))).toBe(false);
    expect(isMinuteBonus("abc", at(44))).toBe(false);
    expect(isMinuteBonus("30+2", at(32))).toBe(false); // would be 32, but format is invalid
  });

  it("compares extra-time minutes within the same period", () => {
    expect(isMinuteBonus("97", at(95))).toBe(true);
    expect(isMinuteBonus("118", at(120))).toBe(true);
    expect(isMinuteBonus("105", at(105, 1))).toBe(true);
    expect(isMinuteBonus("120+1", at(120, 2))).toBe(true);
  });

  it("does not cross from normal time into extra time", () => {
    // 90+3 is stoppage at the end of the second half; 93 is in extra time.
    expect(isMinuteBonus("93", at(90, 3))).toBe(false);
    expect(isMinuteBonus("90+3", at(93))).toBe(false);
    expect(isMinuteBonus("105+1", at(106))).toBe(false);
  });
});
