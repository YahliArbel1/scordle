// The timing of the match animation after Submit (SPEC 4): a clock runs from
// 0' to full time in 10 s (about 13 s with extra time), and stops on each
// goal so the player can read it.
// Pure functions only; MatchAnimation.tsx draws whatever `timelineAt` returns.
//
// Time is measured in "match units": one unit per minute, with stoppage time
// added where it happens. A match whose latest first-half goal came at 45+2
// has 47 units in its first half, so 45+2 is drawn after 45 and before 46.
// A match that went to extra time has four periods (45, 45, 15 and 15
// minutes, each with its own stoppage time) instead of two.

import { PERIOD_ENDS, periodOf } from "../engine/minute";
import type { Match, Score, Side } from "../engine/types";

/** How long the clock takes to run from 0' to 90', without pauses. */
export const RUN_MS = 10000;
/** Extra time runs at the same speed: 30 more minutes take a third longer. */
const MS_PER_MINUTE = RUN_MS / 90;
/**
 * The longest pause on one goal: the goal scene (2.8 s), then enough time to
 * read the goal card and your hits.
 */
export const MAX_GOAL_PAUSE_MS = 6000;
/** All goal pauses together never take longer than this, so even 8 goals stay around 50 s. */
export const PAUSE_BUDGET_MS = 40000;

export interface TimelineGoal {
  /** Index into match.events. */
  eventIndex: number;
  /** The side the goal counts for. */
  side: Side;
  /** Position in match units (see the top of this file). */
  unit: number;
  /** When the goal appears, in ms from the start. */
  atMs: number;
}

export interface Timeline {
  goals: TimelineGoal[];
  /** Stoppage minutes drawn after each period: 2 periods, or 4 with extra time. */
  stoppage: number[];
  /** The unit where each period starts (the first is 0). */
  periodStarts: number[];
  /** Units in the whole match: every period plus its stoppage. */
  totalUnits: number;
  /** How long the clock runs without pauses: RUN_MS, or longer with extra time. */
  runMs: number;
  pauseMs: number;
  durationMs: number;
}

export interface TimelineFrame {
  /** What the clock shows, e.g. "0'", "67'", "45+2'", "90+5'", "105+1'". */
  clock: string;
  /** 1 and 2 are the halves, 3 and 4 extra time. */
  period: number;
  /** How far through the match the clock is, from 0 to 1 (for the progress bar). */
  progress: number;
  /** The score after the goals shown so far. */
  score: Score;
  /** How many goals have appeared so far (in time order). */
  shown: number;
  /** The goal the clock is paused on, or null while the clock runs. */
  current: TimelineGoal | null;
  finished: boolean;
}

/** The minute a period starts after: 0, 45, 90 or 105. */
const periodStartMinute = (index: number) => (index === 0 ? 0 : PERIOD_ENDS[index - 1]!);
/** The length of a period without stoppage: 45 or 15. */
const periodLength = (index: number) => PERIOD_ENDS[index]! - periodStartMinute(index);

/** Builds the timeline for a match. Goals must be in time order (validateMatch checks). */
export function buildTimeline(match: Match): Timeline {
  const periods = match.extraTime ? 4 : 2;
  // Each period lasts until its latest stoppage-time goal (45+2 makes the first half 47 units).
  const stoppage = Array.from({ length: periods }, (_, i) =>
    Math.max(0, ...match.events.filter((e) => e.minute === PERIOD_ENDS[i]).map((e) => e.extra)),
  );
  const periodStarts: number[] = [];
  let totalUnits = 0;
  for (let i = 0; i < periods; i++) {
    periodStarts.push(totalUnits);
    totalUnits += periodLength(i) + stoppage[i]!;
  }
  const runMs = Math.round(MS_PER_MINUTE * PERIOD_ENDS[periods - 1]!);
  const count = match.events.length;
  const pauseMs = count === 0 ? 0 : Math.min(MAX_GOAL_PAUSE_MS, PAUSE_BUDGET_MS / count);

  const goals = match.events.map((event, i) => {
    // A goal's place: where its period starts, plus its minute in that period.
    const index = periodOf(event.minute) - 1;
    const unit = periodStarts[index]! + event.minute - periodStartMinute(index) + event.extra;
    // The clock runs until this goal, plus one pause for each earlier goal.
    const atMs = (runMs * unit) / totalUnits + i * pauseMs;
    return { eventIndex: i, side: event.team, unit, atMs };
  });

  return { goals, stoppage, periodStarts, totalUnits, runMs, pauseMs, durationMs: runMs + count * pauseMs };
}

/** The period (0-based) a position in match units belongs to; a period's last moment stays in it. */
function periodAt(timeline: Timeline, unit: number): number {
  let index = 0;
  while (index + 1 < timeline.periodStarts.length && unit > timeline.periodStarts[index + 1]!) index++;
  return index;
}

/** The clock text for a position in match units. */
export function clockLabel(timeline: Timeline, unit: number): string {
  const u = Math.floor(unit);
  const index = periodAt(timeline, u);
  const into = u - timeline.periodStarts[index]!;
  const length = periodLength(index);
  if (into <= length) return `${periodStartMinute(index) + into}'`;
  return `${PERIOD_ENDS[index]}+${into - length}'`;
}

/** What the animation shows `elapsedMs` after it started. */
export function timelineAt(timeline: Timeline, elapsedMs: number): TimelineFrame {
  const t = Math.max(0, Math.min(elapsedMs, timeline.durationMs));
  const score: Score = { home: 0, away: 0 };
  let shown = 0;
  let current: TimelineGoal | null = null;

  for (const goal of timeline.goals) {
    if (t < goal.atMs) break;
    score[goal.side] += 1;
    shown += 1;
    if (t < goal.atMs + timeline.pauseMs) current = goal;
  }

  // While paused the clock stays on the goal. Otherwise every shown goal's
  // pause is over, so the clock has run for the elapsed time minus those pauses.
  const runningMs = t - shown * timeline.pauseMs;
  const unit = current ? current.unit : (Math.max(0, runningMs) / timeline.runMs) * timeline.totalUnits;
  const clamped = Math.min(unit, timeline.totalUnits);

  return {
    clock: clockLabel(timeline, clamped),
    period: periodAt(timeline, Math.floor(clamped)) + 1,
    progress: clamped / timeline.totalUnits,
    score,
    shown,
    current,
    finished: t >= timeline.durationMs,
  };
}

/** Playback speeds the player can choose. */
export const SPEEDS = [0.5, 1, 2] as const;
export type Speed = (typeof SPEEDS)[number];

/** The next elapsed time after `dtMs` of real time, at the chosen speed. */
export function advance(elapsedMs: number, dtMs: number, speed: Speed): number {
  return elapsedMs + dtMs * speed;
}
