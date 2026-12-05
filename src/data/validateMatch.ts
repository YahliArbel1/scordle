import { GOAL_KINDS, RUBRIC_SCORES, MAX_GOALS_PER_TEAM, type GoalEvent, type Match, type Shootout, type ShootoutKick, type Side } from "../engine/types";
import { isPeriodEnd, LAST_MINUTE } from "../engine/minute";
import { competitions as defaultCompetitions, type Competition } from "./competitions";

const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** Lowercase words joined by dashes, e.g. "ucl-final" or "mun". */
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/**
 * The smallest real bench: the 1986 World Cup named 5 substitutes. Fewer
 * usually means only the players who came on were listed, not the full bench.
 */
export const MIN_BENCH = 5;

/** true for a real calendar date written as YYYY-MM-DD (so not 2026-02-30). */
function isRealDate(date: string): boolean {
  if (!DATE.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  // An impossible date either fails to parse or rolls over to another day.
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
}

const other = (side: Side): Side => (side === "home" ? "away" : "home");

function describeGoal(goal: GoalEvent, index: number): string {
  const extra = goal.extra > 0 ? `+${goal.extra}` : "";
  return `goal #${index + 1} (${goal.minute}${extra}')`;
}

/**
 * Checks one match's data for mistakes. Returns a list of readable problems;
 * an empty list means the match is valid.
 */
export function validateMatch(
  match: Match,
  competitions: Record<string, Competition> = defaultCompetitions,
): string[] {
  const problems: string[] = [];
  const teams = { home: match.homeTeam, away: match.awayTeam };

  // Date: a real date, written YYYY-MM-DD.
  if (!isRealDate(match.date)) {
    problems.push(`date "${match.date}" must be a real date written as YYYY-MM-DD`);
  }

  // Id: "<date>-<words>-<home id>-<away id>", e.g. "2014-07-08-wc-sf-bra-ger".
  // Putting the date and teams in the id makes it unique and readable.
  const idStart = `${match.date}-`;
  const idEnd = `-${match.homeTeam.id}-${match.awayTeam.id}`;
  const middle = match.id.slice(idStart.length, match.id.length - idEnd.length);
  if (
    !match.id.startsWith(idStart) ||
    !match.id.endsWith(idEnd) ||
    match.id.length <= idStart.length + idEnd.length ||
    !SLUG.test(middle)
  ) {
    problems.push(
      `id "${match.id}" must look like "${match.date}-<competition-stage>-${match.homeTeam.id}-${match.awayTeam.id}" (lowercase, dashes)`,
    );
  }

  // Teams: two different teams, each with a lowercase id.
  for (const side of ["home", "away"] as const) {
    if (!SLUG.test(teams[side].id)) {
      problems.push(`${side} team id "${teams[side].id}" must be lowercase letters, digits and dashes`);
    }
  }
  if (match.homeTeam.id === match.awayTeam.id) {
    problems.push(`home and away team have the same id "${match.homeTeam.id}"`);
  }

  // Text shown to players must not be empty.
  for (const key of ["competition", "venue"] as const) {
    if (match[key].trim() === "") problems.push(`${key} must not be empty`);
  }

  // Final score: whole numbers from 0 to MAX_GOALS_PER_TEAM.
  for (const side of ["home", "away"] as const) {
    const goals = match.finalScore[side];
    if (!Number.isInteger(goals) || goals < 0 || goals > MAX_GOALS_PER_TEAM) {
      problems.push(
        `finalScore.${side} is ${goals}; it must be a whole number from 0 to ${MAX_GOALS_PER_TEAM}`,
      );
    }
  }

  // The goal list must add up to the final score.
  for (const side of ["home", "away"] as const) {
    const listed = match.events.filter((e) => e.team === side).length;
    if (listed !== match.finalScore[side]) {
      problems.push(
        `${side} has ${listed} goal events but finalScore.${side} is ${match.finalScore[side]}`,
      );
    }
  }

  // Player ids must be unique across both teams (guesses refer to them by id).
  const seen = new Set<string>();
  for (const player of [...match.homeTeam.players, ...match.awayTeam.players]) {
    if (seen.has(player.id)) problems.push(`player id "${player.id}" appears more than once`);
    seen.add(player.id);
  }

  // Each squad: exactly 11 starters, and no two players with the same shirt number.
  for (const side of ["home", "away"] as const) {
    const { name, players } = teams[side];
    const starters = players.filter((p) => !p.sub).length;
    if (starters !== 11) problems.push(`${name} has ${starters} starters; it must have 11`);

    // Bench: every named substitute, used and unused (players pick from it).
    const bench = players.length - starters;
    if (bench < MIN_BENCH) {
      problems.push(
        `${name} has ${bench} bench players; it must have at least ${MIN_BENCH} (every named substitute, used and unused)`,
      );
    }

    const numbers = new Set<number>();
    for (const p of players) {
      if (numbers.has(p.number)) problems.push(`${name} has two players with shirt number ${p.number}`);
      numbers.add(p.number);

      // Ids are plain lowercase ("kaka", not "Kaká"); names are what players see.
      if (!SLUG.test(p.id)) {
        problems.push(`player id "${p.id}" must be lowercase letters, digits and dashes`);
      }
      if (p.name.trim() === "") problems.push(`player "${p.id}" has an empty name`);
      if (!Number.isInteger(p.number) || p.number < 1 || p.number > 99) {
        problems.push(`player "${p.id}" has shirt number ${p.number}; it must be from 1 to 99`);
      }
    }
  }

  const playsFor = (side: Side, id: string) => teams[side].players.some((p) => p.id === id);

  match.events.forEach((goal, i) => {
    const name = describeGoal(goal, i);

    // Minutes: 1-90, or up to 120 in extra time; stoppage time only after
    // 45, 90, 105 or 120 (SPEC 5.4).
    if (!Number.isInteger(goal.minute) || goal.minute < 1 || goal.minute > LAST_MINUTE) {
      problems.push(`${name}: minute must be from 1 to ${LAST_MINUTE}`);
    } else if (goal.minute > 90 && !match.extraTime) {
      problems.push(`${name}: minute ${goal.minute} is in extra time, but the match has no extraTime: true`);
    }
    if (!Number.isInteger(goal.extra) || goal.extra < 0) {
      problems.push(`${name}: extra must be a whole number, 0 or more`);
    } else if (goal.extra > 0 && !isPeriodEnd(goal.minute)) {
      problems.push(`${name}: stoppage time is only allowed at minute 45, 90, 105 or 120`);
    }

    // Scorer: from the team the goal counts for, or the other team for an own goal (SPEC 5.3).
    const scorerSide = goal.ownGoal ? other(goal.team) : goal.team;
    if (!playsFor(scorerSide, goal.scorer)) {
      problems.push(
        `${name}: scorer "${goal.scorer}" is not in the ${teams[scorerSide].name} player list`,
      );
    }

    // Assist: none for own goals; otherwise a teammate, not the scorer.
    if (goal.assist !== null) {
      if (goal.ownGoal) {
        problems.push(`${name}: an own goal cannot have an assist`);
      } else if (goal.assist === goal.scorer) {
        problems.push(`${name}: the scorer cannot assist their own goal`);
      } else if (!playsFor(goal.team, goal.assist)) {
        problems.push(
          `${name}: assist "${goal.assist}" is not in the ${teams[goal.team].name} player list`,
        );
      }
    }

    // Kind: one of the known set pieces. A penalty or a direct free kick is
    // struck straight at goal, so it has no assist and is never an own goal.
    if (goal.kind !== undefined) {
      if (!GOAL_KINDS.includes(goal.kind)) {
        problems.push(`${name}: kind "${goal.kind}" must be one of ${GOAL_KINDS.join(", ")}`);
      } else {
        if (goal.assist !== null) problems.push(`${name}: a ${goal.kind} has no assist`);
        if (goal.ownGoal) problems.push(`${name}: an own goal cannot be a ${goal.kind}`);
      }
    }

    // Events must be in chronological order (they drive the animation).
    const prev = match.events[i - 1];
    if (prev && (goal.minute < prev.minute || (goal.minute === prev.minute && goal.extra < prev.extra))) {
      problems.push(`${name}: comes before the previous goal; events must be in time order`);
    }
  });

  problems.push(...extraTimeProblems(match));
  problems.push(...hintProblems(match));
  // The rubric's judgement scores (engine/difficulty.ts): each 1, 2 or 3.
  if (match.difficultyRating !== undefined) {
    for (const factor of ["fame", "score", "scorers"] as const) {
      const value = match.difficultyRating[factor];
      if (!RUBRIC_SCORES.includes(value)) {
        problems.push(`difficultyRating.${factor} is ${String(value)}; it must be 1, 2 or 3`);
      }
    }
  }

  if (!competitions[match.competitionId]) {
    problems.push(`competitionId "${match.competitionId}" is not in the competitions list`);
  }

  for (const side of ["home", "away"] as const) {
    const { colors, name } = teams[side];
    for (const key of ["primary", "secondary"] as const) {
      if (!HEX_COLOR.test(colors[key])) {
        problems.push(`${name} colors.${key} "${colors[key]}" must look like #rrggbb`);
      }
    }
  }

  return problems;
}

/**
 * extraTime is `true` or left out. A shootout only follows a draw after
 * extra time, and someone wins it.
 */
function extraTimeProblems(match: Match): string[] {
  const problems: string[] = [];
  if (match.extraTime !== undefined && match.extraTime !== true) {
    problems.push(`extraTime must be true, or left out when there was no extra time`);
  }
  const { penalties } = match;
  if (penalties === undefined) return problems;

  if (!match.extraTime) problems.push("penalties need extraTime: true (a shootout comes after extra time)");
  if (match.finalScore.home !== match.finalScore.away) {
    problems.push("penalties are only possible after a draw; finalScore is not level");
  }
  for (const side of ["home", "away"] as const) {
    if (!Number.isInteger(penalties[side]) || penalties[side] < 0) {
      problems.push(`penalties.${side} is ${penalties[side]}; it must be a whole number, 0 or more`);
    }
  }
  if (penalties.home === penalties.away) problems.push("penalties must have a winner; the shootout is level");
  problems.push(...shootoutKickProblems(match, penalties));
  return problems;
}

const KICK_RESULTS = ["scored", "saved", "missed"];
/** In a shootout no one kicks twice until all 11 players on the pitch have kicked. */
const PLAYERS_ON_PITCH = 11;

/**
 * True when the shootout is over after these kicks: in the first five kicks
 * each, when one team can no longer catch up; after that (sudden death), when
 * both teams have kicked the same number of times and one has scored more.
 */
export function shootoutDecided(kicks: readonly ShootoutKick[]): boolean {
  const taken = { home: 0, away: 0 };
  const scored = { home: 0, away: 0 };
  for (const k of kicks) {
    taken[k.team]++;
    if (k.result === "scored") scored[k.team]++;
  }
  if (taken.home < 5 || taken.away < 5) {
    return scored.home > scored.away + (5 - taken.away) || scored.away > scored.home + (5 - taken.home);
  }
  return taken.home === taken.away && scored.home !== scored.away;
}

/**
 * Every kick of the shootout, in order: the teams take turns, each kick has a
 * taker from the kicking team, the goals add up to the shootout score, and
 * the list stops at the kick that decided it.
 */
function shootoutKickProblems(match: Match, penalties: Shootout): string[] {
  const { kicks } = penalties;
  if (!Array.isArray(kicks) || kicks.length === 0) {
    return ["penalties.kicks must list every kick of the shootout, in order"];
  }
  const problems: string[] = [];
  const teams = { home: match.homeTeam, away: match.awayTeam };
  kicks.forEach((k, i) => {
    const n = i + 1;
    if (k.team !== "home" && k.team !== "away") {
      problems.push(`shootout kick ${n}: team "${k.team}" must be home or away`);
      return;
    }
    if (!teams[k.team].players.some((p) => p.id === k.taker)) {
      problems.push(`shootout kick ${n}: taker "${k.taker}" is not a ${teams[k.team].name} player`);
    }
    if (!KICK_RESULTS.includes(k.result)) {
      problems.push(`shootout kick ${n}: result "${k.result}" must be one of ${KICK_RESULTS.join(", ")}`);
    }
    if (i > 0 && kicks[i - 1]!.team === k.team) {
      problems.push(`shootout kick ${n}: ${teams[k.team].name} kick twice in a row; the teams take turns`);
    }
  });

  for (const side of ["home", "away"] as const) {
    const own = kicks.filter((k) => k.team === side);
    const goals = own.filter((k) => k.result === "scored").length;
    if (goals !== penalties[side]) {
      problems.push(`penalties.${side} is ${penalties[side]} but ${goals} of ${teams[side].name}'s kicks were scored`);
    }
    const firstRound = own.slice(0, PLAYERS_ON_PITCH).map((k) => k.taker);
    const twice = firstRound.find((t, i) => firstRound.indexOf(t) !== i);
    if (twice) problems.push(`shootout: "${twice}" kicks twice before all ${teams[side].name} players have kicked`);
  }

  const decidedAt = kicks.findIndex((_, i) => shootoutDecided(kicks.slice(0, i + 1)));
  if (decidedAt === -1) {
    problems.push("shootout: the kicks listed don't decide it; a kick is missing");
  } else if (decidedAt < kicks.length - 1) {
    problems.push(`shootout: it was decided at kick ${decidedAt + 1}, but ${kicks.length} kicks are listed`);
  }
  return problems;
}

/** The longest hint: one short sentence that fits on a phone screen. */
export const MAX_HINT_LENGTH = 140;

/** Words that count goals ("hat-trick", "a brace", "four goals"): they give away part of the score. */
const GOAL_COUNT =
  /\b(hat[- ]?tricks?|braces?|poker|(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)[- ]goals?)\b/i;
/** Extra time or a shootout: it tells the player the match was level after 90 minutes. */
const EXTRA_TIME = /\b(extra[- ]time|overtime|a\.?e\.?t\b|shoot-?outs?|on penalties|penalty kicks)/i;
/** An exact minute: "94'", "45+2", "the 88th minute", "in minute 90". */
const EXACT_MINUTE = /(\d+\s*['’′]|\d+\s*\+\s*\d+|\b\d+(?:st|nd|rd|th)\s+min|\bminute\s+\d+|\b\d+\s*min(?:ute)?s?\b)/i;

/**
 * A hint may name players and the winner, but must not give away the exact
 * score, exact minutes or how many goals someone scored: those are worth
 * points (SPEC 5.1). Nor extra time or a shootout, which tell the player the
 * match was level after 90 minutes.
 */
function hintProblems(match: Match): string[] {
  const hint = match.hint;
  if (hint === undefined) return [];
  const problems: string[] = [];
  if (hint.trim() === "") problems.push("hint must not be empty (leave it out instead)");
  if (hint.length > MAX_HINT_LENGTH) problems.push(`hint is ${hint.length} characters; keep it to ${MAX_HINT_LENGTH}`);

  // The exact score, either way round, written any common way: 3-2, 3–2, 3:2, 3 - 2.
  const { home, away } = match.finalScore;
  for (const [a, b] of [
    [home, away],
    [away, home],
  ]) {
    if (new RegExp(`(^|\\D)${a}\\s*[-–:]\\s*${b}(\\D|$)`).test(hint)) {
      problems.push(`hint gives away the score (${a}–${b})`);
      break;
    }
  }
  if (EXACT_MINUTE.test(hint)) problems.push(`hint gives away an exact minute ("${EXACT_MINUTE.exec(hint)![0]}")`);
  if (EXTRA_TIME.test(hint)) problems.push(`hint gives away extra time or penalties ("${EXTRA_TIME.exec(hint)![0]}")`);
  if (GOAL_COUNT.test(hint)) problems.push(`hint counts goals ("${GOAL_COUNT.exec(hint)![0]}")`);
  return problems;
}

/** Problems that involve more than one match, such as duplicate ids. */
export function validateMatchList(list: Match[]): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const match of list) {
    if (ids.has(match.id)) problems.push(`match id "${match.id}" appears more than once`);
    ids.add(match.id);
  }
  return problems;
}
