// Data types for matches and guesses, as described in SPEC.md section 6.

export type Side = "home" | "away";

export interface Score {
  home: number;
  away: number;
}

/**
 * The most goals a player can guess for one team. Fixed for every match, so it
 * never hints at the real score. Every match's real score must fit under it
 * (checked by validateMatch).
 */
export const MAX_GOALS_PER_TEAM = 9;

/**
 * One kick in a penalty shootout. "saved" means the goalkeeper stopped it
 * (also onto the post); "missed" means it went over, wide or off the
 * woodwork without a save.
 */
export interface ShootoutKick {
  team: Side;
  /** A player id from that team. */
  taker: string;
  result: "scored" | "saved" | "missed";
}

/** A penalty shootout: its score and every kick in the order taken. */
export interface Shootout extends Score {
  kicks: ShootoutKick[];
}

/** A player in the matchday squad (starting XI + substitutes). */
export interface Player {
  id: string;
  name: string;
  number: number;
  /** true for a substitute (on the bench at kick-off); missing for starters. */
  sub?: boolean;
}

/** Hex colors, e.g. "#c8102e". Used only for display. */
export interface Colors {
  primary: string;
  secondary: string;
}

export interface Team {
  id: string;
  name: string;
  colors: Colors;
  players: Player[];
}

/**
 * How a goal was scored, when a source says so. Only set pieces: data
 * providers tag penalties on every match, and match reports name direct
 * free kicks. Anything else (or unknown) is left out and counts as open play.
 */
export type GoalKind = "penalty" | "free-kick";
export const GOAL_KINDS: readonly GoalKind[] = ["penalty", "free-kick"];

/**
 * A real goal (SPEC 6.1). `minute` is 1-120 (91-120 only in extra time);
 * `extra` is stoppage time, only after 45, 90, 105 or 120.
 * `team` is the side the goal counts for. For an own goal this is the
 * opponent of the scorer's team (SPEC 5.3).
 */
export interface GoalEvent {
  type: "goal";
  team: Side;
  minute: number;
  extra: number;
  scorer: string;
  assist: string | null;
  ownGoal: boolean;
  /** Set only when a source states it; missing means open play or unknown. */
  kind?: GoalKind;
}

/**
 * How hard a match is to recognise and guess. Never written by hand: it is
 * computed from the match's DifficultyRating and data (engine/difficulty.ts);
 * an unrated match counts as "medium".
 */
export type Difficulty = "easy" | "medium" | "hard";

/** A rubric score: 1 = easy to guess, 3 = hard to guess. */
export type RubricScore = 1 | 2 | 3;
export const RUBRIC_SCORES: readonly RubricScore[] = [1, 2, 3];

/**
 * The judgement part of the difficulty rubric, scored by the difficulty-rater
 * agent and approved by the user (.claude/agents/difficulty-rater.md).
 * The rest (number of goals, age) is computed from the match itself.
 */
export interface DifficultyRating {
  /** 1 = even casual fans know the match, 3 = mainly fans of these teams. */
  fame: RubricScore;
  /** 1 = the exact score itself is famous, 3 = the score isn't memorable. */
  score: RubricScore;
  /** 1 = mostly global stars scored, 3 = mostly lesser-known players or own goals. */
  scorers: RubricScore;
}

export interface Match {
  id: string;
  /** Key into the competitions list (src/data/competitions.ts), e.g. "ucl". */
  competitionId: string;
  /** Display name for this match, including the stage, e.g. "UEFA Champions League — Final". */
  competition: string;
  date: string;
  venue: string;
  homeTeam: Team;
  awayTeam: Team;
  /** The score at the final whistle: after extra time if there was any, never counting a shootout (SPEC 1.1). */
  finalScore: Score;
  /** Every goal, extra time included (minutes 91-120); shootout kicks are not goals. */
  events: GoalEvent[];
  /**
   * Set when the match went to extra time. Never shown before the guess, so
   * it doesn't hint at a draw after 90 minutes.
   */
  extraTime?: true;
  /** The penalty shootout, only after a draw in extra time. Shown as information; worth no points. */
  penalties?: Shootout;
  /**
   * What the match is remembered for, shown when the player asks for a hint
   * (it costs points, see engine/hint.ts). In our own words, from a source.
   * May name players and the winner; never the exact score, exact minutes
   * or how many goals someone scored (validateMatch checks).
   */
  hint?: string;
  /** The rubric's judgement scores; missing means not rated yet ("medium"). */
  difficultyRating?: DifficultyRating;
}

/** Special scorer value for guessing an own goal (SPEC 5.3). */
export const OWN_GOAL = "OWN_GOAL";

/**
 * A single goal guess (SPEC 6.2). Every field except `team` may be null
 * (partial guesses, SPEC 5.2). `minute` is the raw user input, e.g. "45+2".
 */
export interface GoalGuess {
  team: Side;
  scorer: string | null;
  assist: string | null;
  minute: string | null;
}

export interface Guess {
  matchId: string;
  score: Score;
  goals: GoalGuess[];
  /**
   * Points the player paid for revealing the hint, as shown to them at the
   * time (engine/hint.ts); missing means no hint was used.
   */
  hintCost?: number;
  /**
   * True when a past day was played later, from the archive: it doesn't count
   * for the streak (ui/streak.ts). Missing means played on its day.
   */
  playedLate?: boolean;
}
