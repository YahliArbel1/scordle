// The goal scene in the match animation ("level C"): pixel-art footage seen
// from behind the scorer. Which scene a goal gets comes from the data
// (sceneFor): a penalty, an own goal, or (anything else) one of the
// open-play scenes, picked by a seeded rotation so it works the same for any
// number of matches without hand-picking. Generic figures, not real players:
// only the teams' colors and the scorer's shirt number.
//
// Pure logic: the sprites (grids of letters, one letter per color) and where
// everything is at a given moment. GoalScene.tsx draws it.

import type { Colors, GoalEvent } from "../engine/types";
import { luminance, textColorOn } from "./colors";

/** The scene is drawn on a WIDTH x HEIGHT pixel canvas, scaled up on screen. */
export const SCENE_WIDTH = 116;
export const SCENE_HEIGHT = 80;
/** How long one goal's scene lasts, in animation milliseconds. */
export const SCENE_MS = 2800;

// Moments in the penalty scene (ms from its start).
const RUN_ENDS = 1000; // run-up, then the wind-up
const KICK_AT = 1150; // the strike: the ball leaves his foot
const BALL_LANDS = 1650;
const CELEBRATE_AT = 1700;
/** One step of the running cycle. */
const STEP_MS = 125;

/**
 * Sprites: one letter per pixel, "." is see-through.
 * P shirt (team primary)   p shirt in shadow   S sleeves, collar, shorts (secondary)
 * K skin   k skin in shadow   H hair   O socks (secondary)   B boots
 * G keeper kit   g keeper kit in shadow   D keeper shorts   L gloves
 */
export type Sprite = string[];

/** The scorer from behind, down to the knees. Rows 8-12 leave room for his number. */
const SCORER_TOP: Sprite = [
  ".....HHHHH.....",
  "....HHHHHHH....",
  "....HHHHHHH....",
  ".....HHHHH.....",
  "......kKk......",
  "...SSSSSSSSS...",
  "..SSPPPPPPPSS..",
  ".SSPPPPPPPPPSS.",
  ".SSPPPPPPPPPSS.",
  ".KpPPPPPPPPPpK.",
  ".KpPPPPPPPPPpK.",
  ".KpPPPPPPPPPpK.",
  ".kpPPPPPPPPPpk.",
  "..pPPPPPPPPPp..",
  "..pPPPPPPPPPp..",
  "..SSSSSSSSSSS..",
  "..SSSSSSSSSSS..",
  "..SSSSS.SSSSS..",
  "..SSSS...SSSS..",
];

/** The same, with his arms out for balance (wind-up and strike). */
const SCORER_TOP_ARMS_OUT: Sprite = SCORER_TOP.map((row, i) =>
  i >= 9 && i <= 11 ? `K${row.slice(1, 14).replace(/K/g, ".")}K` : row,
);

/** Celebrating: arms up in the air, the number still on his back. */
const SCORER_TOP_ARMS_UP: Sprite = [
  ".K...HHHHH...K.",
  ".K..HHHHHHH..K.",
  ".KK.HHHHHHH.KK.",
  "..K..HHHHH..K..",
  "..SS..kKk..SS..",
  "...SSSSSSSSS...",
  ...SCORER_TOP.slice(6).map((row) => row.replace(/K/g, ".").replace(/k/g, ".")),
];

/** Own goal: hands on his head ("what have I done"), the number still on his back. */
const SCORER_TOP_HANDS_ON_HEAD: Sprite = [
  ".....HHHHH.....",
  "..K.HHHHHHH.K..",
  "..KKHHHHHHHKK..",
  "...K.HHHHH.K...",
  "...S..kKk..S...",
  "...SSSSSSSSS...",
  ...SCORER_TOP.slice(6).map((row) => row.replace(/K/g, ".").replace(/k/g, ".")),
];

// Legs, six rows each, from behind.
const LEGS = {
  // Left foot on the ground, right leg lifted behind him.
  leftDown: ["...KK.....KK...", "...KK.....OO...", "...OO.....OO...", "...OO.....BB...", "...OO..........", "..BBB.........."],
  // Right foot on the ground, left leg lifted.
  rightDown: ["...KK.....KK...", "...OO.....KK...", "...OO.....OO...", "...BB.....OO...", "..........OO...", "..........BBB.."],
  // Legs passing each other, mid-stride.
  passing: ["...KK.....KK...", "....KK...KK....", "....OO...OO....", "....OO...OO....", "....OO...BB....", "....BB.........."].map((r) => r.slice(0, 15)),
  // Both feet planted.
  planted: ["...KK.....KK...", "...KK.....KK...", "...OO.....OO...", "...OO.....OO...", "...OO.....OO...", "..BBB.....BBB.."],
  // After the shot: the kicking leg swung through, out of sight in front of him.
  followThrough: ["...KK.....KK...", "...KK.....KK...", "...OO..........", "...OO..........", "...OO..........", "..BBB.........."],
  // Own goal: right leg stretched out to the side to block the cross.
  stretch: ["...KK.....KK...", "...KK......KK..", "...OO.......OO.", "...OO.......OO.", "...OO........BB", "..BBB.........."],
};

export type ScorerFrame =
  | "runA"
  | "passA"
  | "runB"
  | "passB"
  | "windup"
  | "strike"
  | "follow"
  | "celebrate"
  | "stretch"
  | "despair"
  | "jump"
  | "ready";

export const SCORER_FRAMES: Record<ScorerFrame, Sprite> = {
  // The running cycle: left foot down, legs passing, right foot down, passing.
  runA: [...SCORER_TOP, ...LEGS.leftDown],
  passA: [...SCORER_TOP, ...LEGS.passing],
  runB: [...SCORER_TOP, ...LEGS.rightDown],
  passB: [...SCORER_TOP, ...LEGS.passing],
  // Planting his left foot, kicking leg drawn back, arms out.
  windup: [...SCORER_TOP_ARMS_OUT, ...LEGS.leftDown],
  // The moment he strikes the ball.
  strike: [...SCORER_TOP_ARMS_OUT, ...LEGS.planted],
  follow: [...SCORER_TOP_ARMS_OUT, ...LEGS.followThrough],
  celebrate: [...SCORER_TOP_ARMS_UP, ...LEGS.planted],
  // Own goal: lunging at the cross, then hands on his head.
  stretch: [...SCORER_TOP_ARMS_OUT, ...LEGS.stretch],
  despair: [...SCORER_TOP_HANDS_ON_HEAD, ...LEGS.planted],
  // Header: in the air, arms out for balance, legs together.
  jump: [...SCORER_TOP_ARMS_OUT, ...LEGS.passing],
  // Free kick: standing still behind the ball before his run-up.
  ready: [...SCORER_TOP, ...LEGS.planted],
};

const RUN_CYCLE: ScorerFrame[] = ["runA", "passA", "runB", "passB"];

/** Where the number goes on the scorer's back (sprite rows). */
export const NUMBER_TOP = 8;
export const SCORER_WIDTH = 15;

/** The goalkeeper facing us, crouched and ready, arms out. */
export const KEEPER_STAND: Sprite = [
  "....HHHHH....",
  "...HHHHHHH...",
  "...HkKKKkH...",
  "...KKKKKKK...",
  "....KKKKK....",
  "..GGGGGGGGG..",
  ".GGGGGGGGGGG.",
  "LGGgGGGGGgGGL",
  "LLGgGGGGGgGLL",
  "..GGGGGGGGG..",
  "..gGGGGGGGg..",
  "..DDDDDDDDD..",
  "..DDDD.DDDD..",
  "..KKK...KKK..",
  "..GGG...GGG..",
  "..GGG...GGG..",
  ".BBBB...BBBB.",
];

/** The goalkeeper diving to our left, flat out, gloves first. */
export const KEEPER_DIVE_LEFT: Sprite = [
  "LL....HHHH..........",
  "LLGG.HHHHHH.........",
  "..GGGGGKKKGGGGGDDDKB",
  "...GGGGGGGGGGGGDDDKB",
  ".....gGGGGGGGGgDDDGB",
  "...............DDD..",
];

export const KEEPER_DIVE_RIGHT: Sprite = KEEPER_DIVE_LEFT.map((row) => [...row].reverse().join(""));

/**
 * An outfield defender facing us, arms out: the keeper's stance in outfield
 * colors (shirt and socks in the team's primary, shorts in the secondary,
 * bare hands instead of gloves).
 */
export const DEFENDER: Sprite = KEEPER_STAND.map((row) =>
  row.replace(/G/g, "P").replace(/g/g, "p").replace(/D/g, "S").replace(/L/g, "K"),
);

/**
 * The ball, from close (5x5) to far away (3x3), in two turns of its spin.
 * W white, B black patches.
 */
export const BALL_SPRITES: Record<3 | 4 | 5, [Sprite, Sprite]> = {
  5: [
    [".WWW.", "WWBWW", "WBBBW", "WWBWW", ".WWW."],
    [".WBW.", "WWWWB", "BWWWW", "WWWBW", ".BWW."],
  ],
  4: [
    [".WW.", "WWBW", "WBWW", ".WW."],
    [".BW.", "WWWB", "BWWW", ".WB."],
  ],
  3: [
    [".W.", "WBW", ".W."],
    [".B.", "WWW", ".W."],
  ],
};

/** Digits for the shirt number, 4 x 6 pixels each ("#" = filled): two fill the back. */
const DIGITS: Record<string, Sprite> = {
  "0": [".##.", "#..#", "#..#", "#..#", "#..#", ".##."],
  "1": ["..#.", ".##.", "..#.", "..#.", "..#.", ".###"],
  "2": [".##.", "#..#", "...#", "..#.", ".#..", "####"],
  "3": ["###.", "...#", ".##.", "...#", "...#", "###."],
  "4": ["#..#", "#..#", "####", "...#", "...#", "...#"],
  "5": ["####", "#...", "###.", "...#", "...#", "###."],
  "6": [".##.", "#...", "###.", "#..#", "#..#", ".##."],
  "7": ["####", "...#", "..#.", ".#..", ".#..", ".#.."],
  "8": [".##.", "#..#", ".##.", "#..#", "#..#", ".##."],
  "9": [".##.", "#..#", "#..#", ".###", "...#", ".##."],
};

/** A shirt number as a 6-row pixel grid: digits 4 wide with a 1-pixel gap. */
export function numberSprite(number: number): Sprite {
  const digits = String(number).split("").map((d) => DIGITS[d]!);
  return [0, 1, 2, 3, 4, 5].map((row) => digits.map((d) => d[row]).join("."));
}

/** How different two colors are in brightness (WCAG contrast ratio, 1 to 21). */
function contrast(a: string, b: string): number {
  const la = luminance(a) ?? 0;
  const lb = luminance(b) ?? 0;
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** A color made darker by `amount` (0 to 1), for shading. */
export function shade(hex: string, amount: number): string {
  const n = Number.parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.round(((n >> shift) & 255) * (1 - amount));
  return `#${[16, 8, 0].map((s) => channel(s).toString(16).padStart(2, "0")).join("")}`;
}

/** The colors of the scorer's kit, from his team's two colors. */
export interface Kit {
  shirt: string;
  shirtShadow: string;
  trim: string;
  number: string;
}

/**
 * The team's kit: shirt in the primary color; sleeves, collar, shorts, socks
 * and number in the secondary. If the secondary is too close to the shirt to
 * read (e.g. Barcelona's blue on maroon), the number is white or black instead.
 */
export function kitFor(colors: Colors): Kit {
  const readable = contrast(colors.primary, colors.secondary) >= 2.5;
  return {
    shirt: colors.primary,
    shirtShadow: shade(colors.primary, 0.25),
    trim: colors.secondary,
    number: readable ? colors.secondary : textColorOn(colors.primary),
  };
}

/** Where the shot goes. */
export type ShotTarget = "top-left" | "top-right" | "low-middle";
const TARGETS: ShotTarget[] = ["top-left", "top-right", "low-middle"];

/** Every scene a goal can get. */
export type SceneKind = "penalty" | "free-kick" | "own-goal" | OpenPlayScene;
/** Scenes for open play (and goals of unknown kind), cycled through (scenesForMatch). */
export type OpenPlayScene = "header" | "passing" | "one-on-one" | "rebound" | "dribble";
export const OPEN_PLAY_SCENES: readonly OpenPlayScene[] = ["header", "passing", "one-on-one", "rebound", "dribble"];

/**
 * A number from a string, the same every time (FNV-1a hash). Used to pick
 * scenes so that each match gets its own mix, not the same order for all.
 */
export function hashString(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash;
}

/** The items in a mixed-up order, the same every time for the same seed (Fisher-Yates). */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const out = [...items];
  let s = seed >>> 0;
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0; // a small repeatable random step
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export interface GoalScenePick {
  scene: SceneKind;
  target: ShotTarget;
}

/**
 * The scene and shot target of every goal in a match. Driven only by the
 * data, so it works for any number of matches:
 * - an own goal, a penalty and a direct free kick get their own scenes;
 * - every other goal takes the next open-play scene in a cycle, and every
 *   goal the next target in another cycle. Each match gets its own mixed-up
 *   order (seeded by its id), so the same scene or corner never comes twice
 *   in a row, all of them come before any repeats, and the same match always
 *   looks the same.
 */
export function scenesForMatch(
  matchId: string,
  goals: readonly Pick<GoalEvent, "ownGoal" | "kind">[],
): GoalScenePick[] {
  const sceneOrder = seededShuffle(OPEN_PLAY_SCENES, hashString(`${matchId}#scenes`));
  const targetOrder = seededShuffle(TARGETS, hashString(`${matchId}#targets`));
  let openPlay = 0;
  return goals.map((goal, i) => {
    const target = targetOrder[i % targetOrder.length]!;
    if (goal.ownGoal) return { scene: "own-goal", target };
    if (goal.kind === "penalty") return { scene: "penalty", target };
    if (goal.kind === "free-kick") return { scene: "free-kick", target };
    return { scene: sceneOrder[openPlay++ % sceneOrder.length]!, target };
  });
}

// The goal mouth on the canvas.
export const GOAL = { left: 36, right: 80, top: 15, line: 38 };
const TARGET_POINT: Record<ShotTarget, { x: number; y: number }> = {
  "top-left": { x: 39, y: 18 },
  "top-right": { x: 75, y: 18 },
  "low-middle": { x: 57, y: 32 },
};

/** Positions are the top-left pixel of each sprite on the canvas. */
export interface SceneFrame {
  scorer: { frame: ScorerFrame; x: number; y: number };
  /** The ball shrinks as it flies away from us, and spins (two patterns). */
  ball: { x: number; y: number; size: 3 | 4 | 5; spin: 0 | 1 };
  keeper: { sprite: "stand" | "dive-left" | "dive-right"; x: number; y: number };
  /** How far the net pattern is shifted: 0 at rest, 1 while it ripples. */
  netShift: 0 | 1;
  /**
   * Shadows on the grass, drawn under the figures: one flat strip (`w` wide,
   * 1 pixel high) each. The ball's stays on the ground as the ball rises,
   * which shows how high it is.
   */
  shadows: Shadow[];
  /**
   * Other players: teammates (the scorer's kit, seen from behind, no number,
   * so they never stand for a real player) and defenders (the opponent's
   * kit, facing us). Drawn behind the scorer.
   */
  extras: Extra[];
}

export interface Extra {
  team: "teammate" | "defender";
  /** A teammate uses the scorer's poses; a defender stands or jumps facing us. */
  sprite: ScorerFrame | "defend";
  x: number;
  y: number;
  /** While jumping: how far above the ground he is, so his shadow stays on the grass. */
  rise?: number;
}

export interface Shadow {
  x: number;
  y: number;
  w: number;
}

/** A soft oval: a wide strip with a narrower one under it. */
function oval(centerX: number, y: number, w: number): Shadow[] {
  return [
    { x: Math.round(centerX - w / 2), y, w },
    { x: Math.round(centerX - (w - 4) / 2), y: y + 1, w: w - 4 },
  ];
}

/** The shadows of the scorer (at his feet, even mid-jump), the keeper and the ball. */
function shadowsFor(
  scorerX: number,
  groundY: number,
  keeper: SceneFrame["keeper"],
  ball: { x: number; groundY: number; size: number },
): Shadow[] {
  const scorerHeight = SCORER_FRAMES.runA.length;
  const keeperShadow =
    keeper.sprite === "stand"
      ? oval(keeper.x + KEEPER_STAND[0]!.length / 2, GOAL.line, 12)
      : oval(keeper.x + KEEPER_DIVE_LEFT[0]!.length / 2, GOAL.line - 2, 18);
  return [
    ...keeperShadow,
    { x: ball.x, y: ball.groundY, w: ball.size },
    ...oval(scorerX + SCORER_WIDTH / 2, groundY + scorerHeight - 1, 13),
  ];
}

/** When the ball hits the net, in ms from the scene's start (for the sound). */
export function ballLandsAt(scene: SceneKind): number {
  return {
    penalty: BALL_LANDS,
    "own-goal": OG_BALL_LANDS,
    header: HEADER_LANDS,
    passing: PASSING_LANDS,
    "one-on-one": ONE_ON_ONE_LANDS,
    "free-kick": FREE_KICK_LANDS,
    rebound: REBOUND_LANDS,
    dribble: DRIBBLE_LANDS,
  }[scene];
}

/**
 * Where each shootout kick goes: the targets in a mixed-up order for the
 * match (seeded by its id, so it always looks the same), cycled.
 */
export function shootoutTargets(matchId: string, count: number): ShotTarget[] {
  const order = seededShuffle(TARGETS, hashString(`${matchId}#shootout`));
  return Array.from({ length: count }, (_, i) => order[i % order.length]!);
}

/** Where everything is `t` ms into a scene. `outcome` is for a penalty only (a shootout kick). */
export function sceneFrameAt(scene: SceneKind, t: number, target: ShotTarget, outcome?: PenaltyOutcome): SceneFrame {
  switch (scene) {
    case "own-goal":
      return ownGoalSceneAt(t);
    case "header":
      return headerSceneAt(t, target);
    case "passing":
      return passingSceneAt(t, target);
    case "one-on-one":
      return oneOnOneSceneAt(t, target);
    case "free-kick":
      return freeKickSceneAt(t, target);
    case "rebound":
      return reboundSceneAt(t);
    case "dribble":
      return dribbleSceneAt(t, target);
    case "penalty":
      return penaltySceneAt(t, target, outcome);
  }
}

/** The running cycle at `time` ms (one step every STEP_MS). */
const running = (time: number): ScorerFrame => RUN_CYCLE[Math.floor(time / STEP_MS) % RUN_CYCLE.length]!;

/** A ball rolling or flying from `from` to `to`, `p` of the way (0 to 1), `lift` pixels up at its highest. */
function ballBetween(
  from: { x: number; y: number },
  to: { x: number; y: number },
  p: number,
  time: number,
  size: 3 | 4 | 5,
  lift = 0,
): { ball: SceneFrame["ball"]; groundY: number } {
  const groundY = lerp(from.y, to.y, p);
  return {
    ball: {
      x: Math.round(lerp(from.x, to.x, p)),
      y: Math.round(groundY - Math.sin(Math.min(1, Math.max(0, p)) * Math.PI) * lift),
      size,
      spin: (p < 1 && Math.floor(time / 60) % 2 === 1 ? 1 : 0) as 0 | 1,
    },
    groundY: Math.round(groundY) + size,
  };
}

/** The keeper at `time`: waiting (bouncing), then diving towards `diveTo` from `diveAt`, landing on the grass. */
function keeperDiving(
  time: number,
  diveAt: number,
  diveTo: "dive-left" | "dive-right",
  from: { x: number; y: number },
): SceneFrame["keeper"] {
  const dive = (time - diveAt) / 300;
  if (dive <= 0) return { sprite: "stand", x: from.x, y: from.y + (Math.floor(time / 250) % 2) };
  return {
    sprite: diveTo,
    x: Math.round(lerp(from.x - 4, diveTo === "dive-left" ? from.x - 14 : from.x + 6, dive)),
    y: Math.round(lerp(from.y + 2, from.y + 10, dive) - Math.sin(Math.min(1, dive) * Math.PI) * 3),
  };
}

/** The scorer celebrates after `from` ms: arms up, hopping every 150 ms. */
function celebrating(time: number, from: number): { celebrating: boolean; hop: number } {
  const on = time >= from;
  return { celebrating: on, hop: on && Math.floor((time - from) / 150) % 2 === 0 ? 2 : 0 };
}

// Passing move moments (ms from the scene's start).
const PASS_1 = { from: 250, to: 700 }; // left teammate to right teammate
const PASS_2 = { from: 850, to: 1250 }; // right teammate to the scorer
const PASSING_STRIKE = 1300;
const PASSING_LANDS = 1900;
const PASSING_CELEBRATE_AT = 2050;

/**
 * A passing move, `t` ms into the scene: a teammate on the left passes
 * across to one on the right, who lays it into the scorer's path at the edge
 * of the box; a defender steps out too late; the scorer strikes into a
 * corner, the keeper dives late. Then a celebration.
 */
export function passingSceneAt(t: number, target: ShotTarget): SceneFrame {
  const time = Math.max(0, Math.min(t, SCENE_MS));

  // Two teammates (no numbers), seen from behind.
  const left: Extra = {
    team: "teammate",
    sprite: time < PASS_1.from ? "windup" : time < PASS_1.from + 150 ? "strike" : "follow",
    x: 10,
    y: 40,
  };
  const right: Extra = {
    team: "teammate",
    sprite: time < PASS_1.to ? running(time) : time < PASS_2.from ? "windup" : time < PASS_2.from + 150 ? "strike" : "follow",
    x: Math.round(lerp(86, 82, time / PASS_1.to)),
    y: Math.round(lerp(46, 42, time / PASS_1.to)),
  };

  // The scorer runs onto the second pass, strikes, then celebrates.
  const run = time / PASSING_STRIKE;
  const groundY = Math.round(lerp(55, 45, run));
  const party = celebrating(time, PASSING_CELEBRATE_AT);
  const scorer = {
    frame: (time < PASSING_STRIKE - 150
      ? running(time)
      : time < PASSING_STRIKE
        ? "windup"
        : time < PASSING_STRIKE + 150
          ? "strike"
          : party.celebrating
            ? "celebrate"
            : "follow") as ScorerFrame,
    x: Math.round(lerp(46, 50, run)),
    y: groundY - party.hop,
  };

  // A defender steps out of the box to close him down, a moment too late.
  const close = (time - 500) / (PASSING_STRIKE - 500);
  const defender: Extra = { team: "defender", sprite: "defend", x: Math.round(lerp(66, 58, close)), y: Math.round(lerp(30, 36, close)) };

  // The ball: along the ground, pass, pass, then the shot.
  const leftFoot = { x: left.x + 6, y: left.y + 21 };
  const rightFoot = { x: right.x + 2, y: right.y + 21 };
  const scorerFoot = { x: scorer.x + 11, y: groundY + 20 };
  const end = TARGET_POINT[target];
  const moving =
    time < PASS_1.from
      ? ballBetween(leftFoot, leftFoot, 0, time, 4)
      : time < PASS_2.from
        ? ballBetween(leftFoot, rightFoot, (time - PASS_1.from) / (PASS_1.to - PASS_1.from), time, 4)
        : time < PASSING_STRIKE
          ? ballBetween(rightFoot, { x: 50 + 11, y: 45 + 20 }, (time - PASS_2.from) / (PASS_2.to - PASS_2.from), time, 4)
          : null;
  let ball: SceneFrame["ball"];
  let ballGroundY: number;
  if (moving) {
    ball = moving.ball;
    ballGroundY = moving.groundY;
  } else {
    const p = (time - PASSING_STRIKE) / (PASSING_LANDS - PASSING_STRIKE);
    ball = {
      x: Math.round(lerp(scorerFoot.x, end.x, p)),
      y: Math.round(lerp(scorerFoot.y, end.y, p)),
      size: (p < 0.35 ? 4 : 3) as 3 | 4,
      spin: (p < 1 && Math.floor(time / 60) % 2 === 1 ? 1 : 0) as 0 | 1,
    };
    ballGroundY = Math.round(lerp(scorerFoot.y + 4, GOAL.line - 1, p));
  }

  const standY = GOAL.line - KEEPER_STAND.length + 1;
  const keeper = keeperDiving(time, PASSING_STRIKE + 200, end.x < 57 ? "dive-left" : "dive-right", { x: 52, y: standY });

  const extras = [defender, left, right];
  const shadows = [
    ...shadowsFor(scorer.x, groundY, keeper, { x: ball.x, groundY: ballGroundY, size: ball.size }),
    ...extras.flatMap((e) => extraShadow(e)),
  ];
  return { scorer, ball, keeper, netShift: netShiftAt(time, PASSING_LANDS), shadows, extras };
}

// One-on-one moments (ms from the scene's start) and the scorer's run.
const THROUGH_BALL = { from: 300, to: 950 };
const ONE_ON_ONE_RUN = { from: { x: 48, y: 55 }, to: { x: 40, y: 43 } };
const ONE_ON_ONE_STRIKE = 1500;
const ONE_ON_ONE_LANDS = 2000;
const ONE_ON_ONE_CELEBRATE_AT = 2150;
/** Where he finishes: low into a corner, or a chip over the keeper. */
const ONE_ON_ONE_END: Record<ShotTarget, { x: number; y: number; lift: number }> = {
  "top-left": { x: 41, y: 33, lift: 0 }, // low, left
  "top-right": { x: 72, y: 33, lift: 0 }, // low, right
  "low-middle": { x: 56, y: 26, lift: 14 }, // chipped over the keeper
};

/**
 * A through ball and a one-on-one, `t` ms into the scene: a teammate plays
 * the ball between two defenders, the scorer runs onto it and past them, the
 * keeper rushes out, and the scorer slots it past him (or chips him). The
 * defenders chase behind. Then a celebration.
 */
export function oneOnOneSceneAt(t: number, target: ShotTarget): SceneFrame {
  const time = Math.max(0, Math.min(t, SCENE_MS));

  // The passer, bottom left, plays the through ball.
  const passer: Extra = {
    team: "teammate",
    sprite: time < THROUGH_BALL.from ? "windup" : time < THROUGH_BALL.from + 150 ? "strike" : "follow",
    x: 8,
    y: 52,
  };

  // The scorer bursts through the gap between the defenders towards goal,
  // finishing left of centre so he doesn't hide the keeper.
  const run = time / ONE_ON_ONE_STRIKE;
  const groundY = Math.round(lerp(ONE_ON_ONE_RUN.from.y, ONE_ON_ONE_RUN.to.y, run));
  const party = celebrating(time, ONE_ON_ONE_CELEBRATE_AT);
  const scorer = {
    frame: (time < ONE_ON_ONE_STRIKE - 150
      ? running(time)
      : time < ONE_ON_ONE_STRIKE
        ? "windup"
        : time < ONE_ON_ONE_STRIKE + 150
          ? "strike"
          : party.celebrating
            ? "celebrate"
            : "follow") as ScorerFrame,
    x: Math.round(lerp(ONE_ON_ONE_RUN.from.x, ONE_ON_ONE_RUN.to.x, run)),
    y: groundY - party.hop,
  };

  // Two defenders, beaten: they turn and chase, a step behind him.
  const chase = time / ONE_ON_ONE_STRIKE;
  const defenders: Extra[] = [
    { team: "defender", sprite: "defend", x: Math.round(lerp(26, 30, chase)), y: Math.round(lerp(40, 36, chase)) },
    { team: "defender", sprite: "defend", x: Math.round(lerp(72, 76, chase)), y: Math.round(lerp(40, 36, chase)) },
  ];

  // The ball: the through ball rolls ahead of him; he dribbles it on; then the finish.
  const passerFoot = { x: passer.x + 10, y: passer.y + 21 };
  const meetAt = THROUGH_BALL.to / ONE_ON_ONE_STRIKE;
  const meet = {
    x: Math.round(lerp(ONE_ON_ONE_RUN.from.x, ONE_ON_ONE_RUN.to.x, meetAt)) + 11,
    y: Math.round(lerp(ONE_ON_ONE_RUN.from.y, ONE_ON_ONE_RUN.to.y, meetAt)) + 19,
  };
  const finish = ONE_ON_ONE_END[target];
  let moving: { ball: SceneFrame["ball"]; groundY: number };
  if (time < THROUGH_BALL.from) {
    moving = ballBetween(passerFoot, passerFoot, 0, time, 4);
  } else if (time < THROUGH_BALL.to) {
    moving = ballBetween(passerFoot, meet, (time - THROUGH_BALL.from) / (THROUGH_BALL.to - THROUGH_BALL.from), time, 4);
  } else if (time < ONE_ON_ONE_STRIKE) {
    // At his feet, a step ahead, as he runs.
    moving = ballBetween({ x: scorer.x + 11, y: groundY + 19 }, { x: scorer.x + 11, y: groundY + 19 }, 0, time, 4);
  } else {
    const p = (time - ONE_ON_ONE_STRIKE) / (ONE_ON_ONE_LANDS - ONE_ON_ONE_STRIKE);
    const from = { x: scorer.x + 11, y: ONE_ON_ONE_RUN.to.y + 19 };
    moving = ballBetween(from, finish, p, time, p < 0.5 ? 4 : 3, finish.lift);
  }

  // The keeper rushes off his line towards him, then goes down too late.
  const standY = GOAL.line - KEEPER_STAND.length + 1;
  const rush = (time - THROUGH_BALL.to) / (ONE_ON_ONE_STRIKE - THROUGH_BALL.to);
  const keeperFrom = { x: Math.round(lerp(52, 58, rush)), y: Math.round(lerp(standY, standY + 7, rush)) };
  const diveTo = finish.x < 57 ? "dive-left" : "dive-right";
  const keeper = keeperDiving(time, ONE_ON_ONE_STRIKE + 100, diveTo, keeperFrom);

  const extras = [...defenders, passer];
  const shadows = [
    ...shadowsFor(scorer.x, groundY, keeper, { x: moving.ball.x, groundY: moving.groundY, size: moving.ball.size }),
    ...extras.flatMap((e) => extraShadow(e)),
  ];
  return { scorer, ball: moving.ball, keeper, netShift: netShiftAt(time, ONE_ON_ONE_LANDS), shadows, extras };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

/** The penalty spot: the ball sits on it (GoalScene draws the spot under it). */
export const PENALTY_SPOT = { x: 56, y: 55 };
const BALL_SPOT = PENALTY_SPOT;
/** The keeper dives the other way from the shot (a low shot down the middle beats him to his right). */
const DIVE: Record<ShotTarget, "dive-left" | "dive-right"> = {
  "top-left": "dive-right",
  "top-right": "dive-left",
  "low-middle": "dive-left",
};

/** Which pose the scorer is in at `time` ms. */
function scorerFrame(time: number): ScorerFrame {
  if (time < RUN_ENDS) return RUN_CYCLE[Math.floor(time / STEP_MS) % RUN_CYCLE.length]!;
  if (time < KICK_AT) return "windup";
  if (time < KICK_AT + 150) return "strike";
  if (time < CELEBRATE_AT) return "follow";
  return "celebrate";
}

/** How a penalty ends: in the net, stopped by the keeper, or over the bar. */
export type PenaltyOutcome = "scored" | "saved" | "missed";

/**
 * Where a saved shot meets the keeper's gloves: low in the corner he dives
 * to, or his body when he stays up for a shot down the middle.
 */
const SAVE_POINT: Record<ShotTarget, { x: number; y: number }> = {
  "top-left": { x: 36, y: 30 },
  "top-right": { x: 78, y: 30 },
  "low-middle": { x: 57, y: 28 },
};
/** How long a saved ball takes to bounce back off the keeper. */
const REBOUND_MS = 400;
/** A missed shot ends this high: over the crossbar, in the crowd. */
const OVER_BAR_Y = GOAL.top - 8;

/**
 * A penalty, `t` ms into the scene: a run-up from behind and to the left of
 * the spot, the strike, then one of three endings (`outcome`):
 * - scored: the keeper dives the wrong way and the taker celebrates;
 * - saved: the keeper dives the right way (or stays up for a shot down the
 *   middle) and the ball bounces back off his gloves;
 * - missed: the keeper dives the wrong way and the ball flies over the bar.
 * After a save or a miss the taker holds his head.
 */
export function penaltySceneAt(t: number, target: ShotTarget, outcome: PenaltyOutcome = "scored"): SceneFrame {
  const time = Math.max(0, Math.min(t, SCENE_MS));
  const scored = outcome === "scored";

  // Run-up from the bottom left to just behind the ball; after a goal he
  // jumps for joy (up and down every 150 ms).
  const run = time / RUN_ENDS;
  const jumping = scored && time >= CELEBRATE_AT && Math.floor((time - CELEBRATE_AT) / 150) % 2 === 0;
  const groundY = Math.round(lerp(52, 41, run));
  const frame = scorerFrame(time);
  const scorer = {
    frame: !scored && frame === "celebrate" ? ("despair" as const) : frame,
    x: Math.round(lerp(40, 44, run)),
    y: groundY - (jumping ? 2 : 0),
  };

  // The shot: from the spot to where it ends, shrinking and spinning as it
  // goes; a save then knocks it back out towards us.
  const flight = (time - KICK_AT) / (BALL_LANDS - KICK_AT);
  const end =
    outcome === "saved"
      ? SAVE_POINT[target]
      : outcome === "missed"
        ? { x: TARGET_POINT[target].x, y: OVER_BAR_Y }
        : TARGET_POINT[target];
  let ball: SceneFrame["ball"] =
    time >= KICK_AT
      ? {
          x: Math.round(lerp(BALL_SPOT.x, end.x, flight)),
          y: Math.round(lerp(BALL_SPOT.y, end.y, flight)),
          size: (flight < 0.3 ? 5 : flight < 0.65 ? 4 : 3) as 3 | 4 | 5,
          spin: (flight < 1 && Math.floor(time / 60) % 2 === 1 ? 1 : 0) as 0 | 1,
        }
      : { ...BALL_SPOT, size: 5 as const, spin: 0 as const };
  if (outcome === "saved" && time > BALL_LANDS) {
    const back = Math.min(1, (time - BALL_LANDS) / REBOUND_MS);
    const away = end.x < 57 ? 6 : -6; // back towards the middle
    ball = {
      x: Math.round(lerp(end.x, end.x + away, back)),
      y: Math.round(lerp(end.y, GOAL.line + 8, back)),
      size: 4,
      spin: (back < 1 && Math.floor(time / 60) % 2 === 1 ? 1 : 0) as 0 | 1,
    };
  }

  // The keeper bounces on his toes during the run-up, pushes off just after
  // the kick and lands on the grass: the wrong way, unless he saves it.
  const standY = GOAL.line - KEEPER_STAND.length + 1;
  const takeoff = KICK_AT + 50;
  const dive = (time - takeoff - 80) / 300;
  const wrongWay = DIVE[target];
  const diveTo = outcome === "saved" ? (wrongWay === "dive-left" ? "dive-right" : "dive-left") : wrongWay;
  const side = diveTo === "dive-left" ? -1 : 1;
  const staysUp = outcome === "saved" && target === "low-middle";
  let keeper: SceneFrame["keeper"];
  if (time < takeoff || staysUp) {
    keeper = { sprite: "stand", x: 52, y: standY + (time < takeoff ? Math.floor(time / 250) % 2 : 0) };
  } else if (dive <= 0) {
    keeper = { sprite: "stand", x: 52 + side * 3, y: standY - 2 }; // pushing off
  } else {
    keeper = {
      sprite: diveTo,
      x: Math.round(lerp(48 + side * 2, side < 0 ? 37 : 59, dive)),
      // Up a little, then down onto the grass.
      y: Math.round(lerp(24, 32, dive) - Math.sin(Math.min(1, dive) * Math.PI) * 3),
    };
  }

  // The ball's shadow runs along the ground from the spot to the goal line
  // while the ball itself rises; after a save it follows the ball back out.
  const ballGroundY =
    outcome === "saved" && time > BALL_LANDS
      ? ball.y + ball.size
      : time >= KICK_AT
        ? Math.round(lerp(BALL_SPOT.y + 5, GOAL.line - 1, Math.min(1, flight)))
        : BALL_SPOT.y + 5;
  const shadows = shadowsFor(scorer.x, groundY, keeper, { x: ball.x, groundY: ballGroundY, size: ball.size });

  return { scorer, ball, keeper, netShift: scored ? netShiftAt(time, BALL_LANDS) : 0, shadows, extras: [] };
}

/** The net ripples for a moment after the ball hits it. */
function netShiftAt(time: number, landsAt: number): 0 | 1 {
  const rippling = time >= landsAt && time < landsAt + 450;
  return rippling && Math.floor(time / 80) % 2 === 0 ? 1 : 0;
}

// Own goal moments (ms from the scene's start).
const OG_RUN_ENDS = 900; // the defender tracks back towards his own goal
const OG_CROSS_FROM = 350; // the cross comes in from the right
const OG_CONTACT = 1000; // the ball hits his outstretched leg
const OG_BALL_LANDS = 1400;
const OG_DESPAIR_AT = 1450;
/** Where the cross starts (at the right edge) and where it ends: in the bottom-left corner. */
const OG_CROSS_START = { x: SCENE_WIDTH - 5, y: 52 };
const OG_TARGET = { x: 40, y: 32 };

/**
 * An own goal, `t` ms into the scene: the scorer is a defender running back
 * towards his own goal (we see his back); a cross from the right hits his
 * stretched leg and goes in at the far post; the keeper, who had moved
 * towards the cross, dives back too late. Then: hands on his head.
 */
export function ownGoalSceneAt(t: number): SceneFrame {
  const time = Math.max(0, Math.min(t, SCENE_MS));

  // The defender tracks back, then lunges at the cross, then stands still in despair.
  const run = time / OG_RUN_ENDS;
  const frame: ScorerFrame =
    time < OG_RUN_ENDS
      ? RUN_CYCLE[Math.floor(time / STEP_MS) % RUN_CYCLE.length]!
      : time < OG_DESPAIR_AT
        ? "stretch"
        : "despair";
  const groundY = Math.round(lerp(56, 46, run));
  const scorer = {
    frame,
    x: Math.round(lerp(58, 54, run)),
    y: groundY + (frame === "despair" ? 1 : 0), // slumping
  };

  // The ball: across from the right to his stretched right foot, then
  // deflected into his own net.
  const foot = { x: scorer.x + 12, y: scorer.y + 21 };
  let ball: SceneFrame["ball"];
  let ballGroundY: number; // the ball's shadow on the grass
  if (time < OG_CROSS_FROM) {
    ball = { ...OG_CROSS_START, size: 4, spin: 0 }; // just entering the frame
    ballGroundY = OG_CROSS_START.y + 4;
  } else if (time < OG_CONTACT) {
    const p = (time - OG_CROSS_FROM) / (OG_CONTACT - OG_CROSS_FROM);
    const groundPath = lerp(OG_CROSS_START.y, foot.y, p);
    ball = {
      x: Math.round(lerp(OG_CROSS_START.x, foot.x, p)),
      // A cross dips: up first, then down to his foot. The shadow stays on the ground.
      y: Math.round(groundPath - Math.sin(p * Math.PI) * 10),
      size: 4,
      spin: (Math.floor(time / 60) % 2) as 0 | 1,
    };
    ballGroundY = Math.round(groundPath) + 4;
  } else {
    const p = (time - OG_CONTACT) / (OG_BALL_LANDS - OG_CONTACT);
    ball = {
      x: Math.round(lerp(foot.x, OG_TARGET.x, p)),
      y: Math.round(lerp(foot.y, OG_TARGET.y, p)),
      size: p < 0.5 ? 4 : 3,
      spin: (p < 1 && Math.floor(time / 60) % 2 === 1 ? 1 : 0) as 0 | 1,
    };
    ballGroundY = Math.round(lerp(foot.y + 4, GOAL.line - 1, p));
  }

  // The keeper shifts towards the cross, then dives back to his right, too late.
  const standY = GOAL.line - KEEPER_STAND.length + 1;
  const dive = (time - OG_CONTACT - 80) / 300;
  const keeper: SceneFrame["keeper"] =
    dive <= 0
      ? { sprite: "stand", x: Math.round(lerp(52, 62, time / OG_CONTACT)), y: standY + (Math.floor(time / 250) % 2) }
      : {
          sprite: "dive-left",
          x: Math.round(lerp(58, 45, dive)),
          y: Math.round(lerp(24, 32, dive) - Math.sin(Math.min(1, dive) * Math.PI) * 3),
        };

  const shadows = shadowsFor(scorer.x, groundY, keeper, { x: ball.x, groundY: ballGroundY, size: ball.size });
  return { scorer, ball, keeper, netShift: netShiftAt(time, OG_BALL_LANDS), shadows, extras: [] };
}

// Header moments (ms from the scene's start).
const CROSS_AT = 650; // the winger crosses from the right
const HEAD_AT = 1450; // the ball meets the scorer's head at the top of his jump
const JUMP_FROM = 1150;
const JUMP_TO = 1700;
const HEADER_LANDS = 1800;
const HEADER_CELEBRATE_AT = 1950;
/** Where the scorer's head is in his sprite (column, row). */
const HEAD = { x: 7, y: 1 };

/**
 * A header from a cross, `t` ms into the scene: a teammate runs down the
 * right wing and crosses; the scorer runs into the box between two
 * defenders, jumps and heads it in; the keeper, drawn towards the cross,
 * dives too late. Then a celebration.
 */
export function headerSceneAt(t: number, target: ShotTarget): SceneFrame {
  const time = Math.max(0, Math.min(t, SCENE_MS));

  // The scorer runs into the box, rises for the ball (a smooth arc), lands, celebrates.
  const run = time / JUMP_FROM;
  const groundY = Math.round(lerp(50, 40, run));
  const jump = (time - JUMP_FROM) / (JUMP_TO - JUMP_FROM);
  const rise = jump > 0 && jump < 1 ? Math.round(Math.sin(jump * Math.PI) * 6) : 0;
  const celebrating = time >= HEADER_CELEBRATE_AT;
  const hop = celebrating && Math.floor((time - HEADER_CELEBRATE_AT) / 150) % 2 === 0 ? 2 : 0;
  const scorer = {
    frame: (time < JUMP_FROM
      ? RUN_CYCLE[Math.floor(time / STEP_MS) % RUN_CYCLE.length]!
      : time < JUMP_TO
        ? "jump"
        : celebrating
          ? "celebrate"
          : "follow") as ScorerFrame,
    x: Math.round(lerp(42, 49, run)),
    y: groundY - rise - hop,
  };

  // The winger: runs down the right, then strikes the cross.
  const winger: Extra = {
    team: "teammate",
    sprite:
      time < CROSS_AT ? RUN_CYCLE[Math.floor(time / STEP_MS) % RUN_CYCLE.length]! : time < CROSS_AT + 150 ? "strike" : "follow",
    x: Math.round(lerp(94, 97, time / CROSS_AT)),
    y: Math.round(lerp(48, 44, time / CROSS_AT)),
  };

  // Two defenders facing us, spread out so they don't hide the keeper: one
  // marking the scorer on his right (he jumps too, late and lower), one
  // guarding the near post on the left.
  const markerJump = (time - JUMP_FROM - 100) / (JUMP_TO - JUMP_FROM);
  const markerRise = markerJump > 0 && markerJump < 1 ? Math.round(Math.sin(markerJump * Math.PI) * 3) : 0;
  const marker: Extra = {
    team: "defender",
    sprite: "defend",
    x: Math.round(lerp(70, 64, run)),
    y: 34 - markerRise,
    rise: markerRise,
  };
  const farPost: Extra = { team: "defender", sprite: "defend", x: 27, y: 30 + (Math.floor(time / 300) % 2) };

  // The ball: the cross arcs over from the winger's foot to the scorer's head,
  // then the header flies into the goal.
  const head = { x: scorer.x + HEAD.x - 2, y: groundY - 6 + HEAD.y - 2 }; // at the top of the jump
  const crossFrom = { x: winger.x + 2, y: winger.y + 20 };
  const end = TARGET_POINT[target];
  let ball: SceneFrame["ball"];
  let ballGroundY: number;
  if (time < CROSS_AT) {
    ball = { ...crossFrom, size: 4, spin: 0 };
    ballGroundY = crossFrom.y + 4;
  } else if (time < HEAD_AT) {
    const p = (time - CROSS_AT) / (HEAD_AT - CROSS_AT);
    const groundPath = lerp(crossFrom.y, head.y + 20, p);
    ball = {
      x: Math.round(lerp(crossFrom.x, head.x, p)),
      // High arc, coming down onto his head.
      y: Math.round(lerp(crossFrom.y, head.y, p) - Math.sin(p * Math.PI) * 16),
      size: 4,
      spin: (Math.floor(time / 60) % 2) as 0 | 1,
    };
    ballGroundY = Math.round(groundPath) + 3;
  } else {
    const p = (time - HEAD_AT) / (HEADER_LANDS - HEAD_AT);
    ball = {
      x: Math.round(lerp(head.x, end.x, p)),
      y: Math.round(lerp(head.y, end.y, p)),
      size: p < 0.5 ? 4 : 3,
      spin: (p < 1 && Math.floor(time / 60) % 2 === 1 ? 1 : 0) as 0 | 1,
    };
    ballGroundY = Math.round(lerp(groundY + 24, GOAL.line - 1, p));
  }

  // The keeper is drawn towards the cross, then dives at the header, too late.
  const standY = GOAL.line - KEEPER_STAND.length + 1;
  const diveTo = end.x < 57 ? "dive-left" : "dive-right";
  const dive = (time - HEAD_AT - 120) / 300;
  const keeper: SceneFrame["keeper"] =
    dive <= 0
      ? { sprite: "stand", x: Math.round(lerp(52, 58, (time - CROSS_AT) / (HEAD_AT - CROSS_AT))), y: standY + (Math.floor(time / 250) % 2) }
      : {
          sprite: diveTo,
          x: Math.round(lerp(54, diveTo === "dive-left" ? 42 : 56, dive)),
          y: Math.round(lerp(24, 32, dive) - Math.sin(Math.min(1, dive) * Math.PI) * 3),
        };

  // Farthest first, so nearer players are drawn over them.
  const extras = [farPost, marker, winger];
  const shadows = [
    ...shadowsFor(scorer.x, groundY, keeper, { x: ball.x, groundY: ballGroundY, size: ball.size }),
    ...extras.flatMap((e) => extraShadow(e)),
  ];
  return { scorer, ball, keeper, netShift: netShiftAt(time, HEADER_LANDS), shadows, extras };
}

/** A shadow at another player's feet (on the grass, even when he jumps). */
function extraShadow(extra: Extra): Shadow[] {
  const groundY = extra.y + (extra.rise ?? 0);
  if (extra.team === "defender") return oval(extra.x + DEFENDER[0]!.length / 2, groundY + DEFENDER.length, 10);
  return oval(extra.x + SCORER_WIDTH / 2, groundY + SCORER_FRAMES.runA.length - 1, 13);
}

/** The scorer's pose for a shot at `strike` ms: running, wind-up, strike, follow-through, celebration. */
function shooting(time: number, strike: number, celebrateAt: number, runFrom = 0): ScorerFrame {
  if (time < runFrom) return "ready";
  if (time < strike - 150) return running(time);
  if (time < strike) return "windup";
  if (time < strike + 150) return "strike";
  return time >= celebrateAt ? "celebrate" : "follow";
}

// Rebound moments (ms from the scene's start).
const REBOUND_SHOT = 450; // a teammate shoots from the right
const REBOUND_SAVE = 950; // the keeper parries it
const REBOUND_TAP = 1350; // the scorer gets there first and taps it in
const REBOUND_LANDS = 1650;
const REBOUND_CELEBRATE_AT = 1800;
/** Where the keeper parries it, where the ball drops, and where the tap-in goes (left of the fallen keeper). */
const REBOUND_POINTS = { save: { x: 66, y: 24 }, drop: { x: 46, y: 44 }, goal: { x: 51, y: 29 } };

/**
 * A rebound, `t` ms into the scene: a teammate shoots from the right, the
 * keeper dives and parries, the ball drops loose in front of goal, and the
 * scorer, running in from the left, gets there first and taps it in while
 * the keeper is still on the ground. The target is always the gap the keeper
 * left, so this scene ignores the seeded target.
 */
export function reboundSceneAt(t: number): SceneFrame {
  const time = Math.max(0, Math.min(t, SCENE_MS));

  // The teammate who shoots first (no number), on the right.
  const shooter: Extra = {
    team: "teammate",
    sprite: time < REBOUND_SHOT - 150 ? "ready" : time < REBOUND_SHOT ? "windup" : time < REBOUND_SHOT + 150 ? "strike" : "follow",
    x: 74,
    y: 50,
  };

  // The scorer follows in from the left, taps it in, celebrates.
  const run = time / REBOUND_TAP;
  const groundY = Math.round(lerp(52, 30, run));
  const party = celebrating(time, REBOUND_CELEBRATE_AT);
  const scorer = {
    frame: shooting(time, REBOUND_TAP, REBOUND_CELEBRATE_AT),
    x: Math.round(lerp(22, 34, run)),
    y: groundY - party.hop,
  };

  // A defender on the right, too slow to react.
  const defender: Extra = { team: "defender", sprite: "defend", x: Math.round(lerp(84, 80, run)), y: 36 };

  // The ball: the shot, the parry, the loose ball, the tap-in.
  const shotFrom = { x: shooter.x - 2, y: shooter.y + 19 };
  const { save, drop, goal } = REBOUND_POINTS;
  let moving: { ball: SceneFrame["ball"]; groundY: number };
  if (time < REBOUND_SHOT) {
    moving = ballBetween(shotFrom, shotFrom, 0, time, 5);
  } else if (time < REBOUND_SAVE) {
    const p = (time - REBOUND_SHOT) / (REBOUND_SAVE - REBOUND_SHOT);
    moving = ballBetween(shotFrom, save, p, time, p < 0.35 ? 5 : p < 0.7 ? 4 : 3);
  } else if (time < REBOUND_TAP) {
    // Parried out: it bounces back towards us, so it grows a little.
    const p = (time - REBOUND_SAVE) / (REBOUND_TAP - REBOUND_SAVE);
    moving = ballBetween(save, drop, p, time, p < 0.5 ? 3 : 4, 6);
  } else {
    const p = (time - REBOUND_TAP) / (REBOUND_LANDS - REBOUND_TAP);
    moving = ballBetween(drop, goal, p, time, p < 0.5 ? 4 : 3);
  }

  // The keeper dives to his left (our right) and parries, then lies there.
  const standY = GOAL.line - KEEPER_STAND.length + 1;
  const keeper = keeperDiving(time, REBOUND_SAVE - 300, "dive-right", { x: 52, y: standY });

  const extras = [defender, shooter];
  const shadows = [
    ...shadowsFor(scorer.x, groundY, keeper, { x: moving.ball.x, groundY: moving.groundY, size: moving.ball.size }),
    ...extras.flatMap((e) => extraShadow(e)),
  ];
  return { scorer, ball: moving.ball, keeper, netShift: netShiftAt(time, REBOUND_LANDS), shadows, extras };
}

// Dribble moments (ms from the scene's start).
const FEINT_AT = 800; // he shifts the ball past the defender
const DRIBBLE_SHOT = 1300;
const DRIBBLE_LANDS = 1950;
const DRIBBLE_CELEBRATE_AT = 2100;
/** His run with the ball, and how far right he cuts at the feint. */
const DRIBBLE_RUN = { from: { x: 26, y: 56 }, to: { x: 38, y: 47 }, cut: 10 };
/** Where the ball is when he shoots: a step ahead of his right foot. */
const SHOT_FROM = { x: DRIBBLE_RUN.to.x + DRIBBLE_RUN.cut + 11, y: DRIBBLE_RUN.to.y + 19 };
/** Long shots go into a top corner; the seeded "low-middle" goes top left. */
const DRIBBLE_END: Record<ShotTarget, { x: number; y: number }> = {
  "top-left": TARGET_POINT["top-left"],
  "top-right": TARGET_POINT["top-right"],
  "low-middle": TARGET_POINT["top-left"],
};

/**
 * A dribble and a long shot, `t` ms into the scene: the scorer runs with the
 * ball from the left, a defender comes to tackle, the scorer shifts the ball
 * past him to the right, and strikes from distance into a top corner; the
 * keeper can only dive late.
 */
export function dribbleSceneAt(t: number, target: ShotTarget): SceneFrame {
  const time = Math.max(0, Math.min(t, SCENE_MS));
  const end = DRIBBLE_END[target];

  // Running with the ball diagonally; at the feint he cuts sharply right.
  const run = time / DRIBBLE_SHOT;
  const cut = Math.max(0, Math.min(1, (time - FEINT_AT) / 200));
  const groundY = Math.round(lerp(DRIBBLE_RUN.from.y, DRIBBLE_RUN.to.y, run));
  const party = celebrating(time, DRIBBLE_CELEBRATE_AT);
  const scorer = {
    frame: shooting(time, DRIBBLE_SHOT, DRIBBLE_CELEBRATE_AT),
    x: Math.round(lerp(DRIBBLE_RUN.from.x, DRIBBLE_RUN.to.x, run) + cut * DRIBBLE_RUN.cut),
    y: groundY - party.hop,
  };

  // The defender steps up to tackle, then lunges the wrong way and is left behind.
  const step = Math.min(1, time / FEINT_AT);
  const lunge = Math.max(0, Math.min(1, (time - FEINT_AT) / 250));
  const defender: Extra = {
    team: "defender",
    sprite: "defend",
    x: Math.round(lerp(60, 40, step) - lunge * 6),
    y: Math.round(lerp(30, 34, step) + lunge * 2),
  };

  // The ball: at his feet, a step ahead, until the shot; then up into the top
  // corner, shrinking as it goes.
  const foot = { x: scorer.x + 11, y: groundY + 19 };
  const flight = (time - DRIBBLE_SHOT) / (DRIBBLE_LANDS - DRIBBLE_SHOT);
  const moving =
    time < DRIBBLE_SHOT
      ? ballBetween(foot, foot, 0, time, 5)
      : ballBetween(SHOT_FROM, end, flight, time, flight < 0.3 ? 5 : flight < 0.65 ? 4 : 3, 6);

  const standY = GOAL.line - KEEPER_STAND.length + 1;
  const keeper = keeperDiving(time, DRIBBLE_SHOT + 300, end.x < 57 ? "dive-left" : "dive-right", { x: 52, y: standY });

  const extras = [defender];
  const shadows = [
    ...shadowsFor(scorer.x, groundY, keeper, { x: moving.ball.x, groundY: moving.groundY, size: moving.ball.size }),
    ...extras.flatMap((e) => extraShadow(e)),
  ];
  return { scorer, ball: moving.ball, keeper, netShift: netShiftAt(time, DRIBBLE_LANDS), shadows, extras };
}

// Free kick moments (ms from the scene's start).
const FK_RUN_FROM = 300; // he stands over the ball a moment first
const FK_STRIKE = 1250;
const FREE_KICK_LANDS = 1900;
const FK_CELEBRATE_AT = 2050;
/** The ball, outside the box: further from the goal (lower on screen) than the penalty spot. */
export const FREE_KICK_SPOT = { x: 60, y: 62 };
/** The wall: four defenders shoulder to shoulder between the ball and the goal. */
export const WALL = { xs: [39, 50, 61, 72], y: 36, jump: 4 };
/** Free kicks go into a top corner, over the wall; the seeded "low-middle" also goes top right. */
const FK_END: Record<ShotTarget, { x: number; y: number }> = {
  "top-left": TARGET_POINT["top-left"],
  "top-right": TARGET_POINT["top-right"],
  "low-middle": TARGET_POINT["top-right"],
};

/**
 * A direct free kick, `t` ms into the scene: the ball outside the box, a wall
 * of four defenders; a short run-up; the wall jumps as he strikes, and the
 * ball curls over it into a top corner; the keeper dives too late.
 */
export function freeKickSceneAt(t: number, target: ShotTarget): SceneFrame {
  const time = Math.max(0, Math.min(t, SCENE_MS));
  const end = FK_END[target];

  // A short run-up from behind and to the left, after a moment standing still.
  const run = (time - FK_RUN_FROM) / (FK_STRIKE - FK_RUN_FROM);
  const groundY = Math.round(lerp(55, 48, run));
  const party = celebrating(time, FK_CELEBRATE_AT);
  const scorer = {
    frame: (time < FK_RUN_FROM
      ? "ready"
      : time < FK_STRIKE - 150
        ? running(time)
        : time < FK_STRIKE
          ? "windup"
          : time < FK_STRIKE + 150
            ? "strike"
            : party.celebrating
              ? "celebrate"
              : "follow") as ScorerFrame,
    x: Math.round(lerp(40, 47, run)),
    y: groundY - party.hop,
  };

  // The wall jumps together as he strikes.
  const jump = (time - FK_STRIKE) / 300;
  const rise = jump > 0 && jump < 1 ? Math.round(Math.sin(jump * Math.PI) * WALL.jump) : 0;
  const wall: Extra[] = WALL.xs.map((x) => ({ team: "defender", sprite: "defend", x, y: WALL.y - rise, rise }));

  // The ball: still on its spot, then up over the wall and curling into the
  // corner (a curve through a high point beside the target).
  let ball: SceneFrame["ball"];
  let ballGroundY: number;
  if (time < FK_STRIKE) {
    ball = { ...FREE_KICK_SPOT, size: 5, spin: 0 };
    ballGroundY = FREE_KICK_SPOT.y + 5;
  } else {
    const p = Math.min(1, (time - FK_STRIKE) / (FREE_KICK_LANDS - FK_STRIKE));
    const curlFrom = end.x < FREE_KICK_SPOT.x ? 1 : -1; // it bends in from the far side
    const control = { x: (FREE_KICK_SPOT.x + end.x) / 2 + curlFrom * 14, y: 4 };
    const bezier = (a: number, c: number, b: number) => (1 - p) * (1 - p) * a + 2 * (1 - p) * p * c + p * p * b;
    ball = {
      x: Math.round(bezier(FREE_KICK_SPOT.x, control.x, end.x)),
      y: Math.round(bezier(FREE_KICK_SPOT.y, control.y, end.y)),
      size: (p < 0.3 ? 5 : p < 0.65 ? 4 : 3) as 3 | 4 | 5,
      spin: (p < 1 && Math.floor(time / 60) % 2 === 1 ? 1 : 0) as 0 | 1,
    };
    ballGroundY = Math.round(lerp(FREE_KICK_SPOT.y + 5, GOAL.line - 1, p));
  }

  // The keeper, above the wall, dives towards the corner a moment too late.
  const standY = GOAL.line - KEEPER_STAND.length + 1;
  const keeper = keeperDiving(time, FK_STRIKE + 250, end.x < 57 ? "dive-left" : "dive-right", { x: 52, y: standY });

  const shadows = [
    ...shadowsFor(scorer.x, groundY, keeper, { x: ball.x, groundY: ballGroundY, size: ball.size }),
    ...wall.flatMap((e) => extraShadow(e)),
  ];
  return { scorer, ball, keeper, netShift: netShiftAt(time, FREE_KICK_LANDS), shadows, extras: wall };
}
