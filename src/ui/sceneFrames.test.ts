import { describe, expect, it } from "vitest";
import { matches } from "../data/matches";
import {
  BALL_SPRITES,
  ballLandsAt,
  DEFENDER,
  dribbleSceneAt,
  FREE_KICK_SPOT,
  freeKickSceneAt,
  GOAL,
  hashString,
  headerSceneAt,
  KEEPER_DIVE_LEFT,
  KEEPER_DIVE_RIGHT,
  KEEPER_STAND,
  kitFor,
  numberSprite,
  OPEN_PLAY_SCENES,
  oneOnOneSceneAt,
  ownGoalSceneAt,
  passingSceneAt,
  reboundSceneAt,
  PENALTY_SPOT,
  penaltySceneAt,
  shootoutTargets,
  SCENE_HEIGHT,
  SCENE_MS,
  SCENE_WIDTH,
  SCORER_FRAMES,
  SCORER_WIDTH,
  sceneFrameAt,
  scenesForMatch,
  seededShuffle,
  shade,
  type SceneFrame,
  type ShotTarget,
  type Sprite,
  WALL,
} from "./sceneFrames";

const sceneAt = penaltySceneAt;

/** Every row of a sprite has the same width. */
function expectRectangle(sprite: Sprite, name: string) {
  const width = sprite[0]!.length;
  for (const row of sprite) expect(row.length, `${name}: "${row}"`).toBe(width);
}

/** The scene's frames from start to end, every `step` ms. */
function frames(sceneAt: (t: number) => SceneFrame, step = 50): { t: number; f: SceneFrame }[] {
  const out = [];
  for (let t = 0; t <= SCENE_MS; t += step) out.push({ t, f: sceneAt(t) });
  return out;
}

const insideGoal = (x: number, y: number) =>
  x >= GOAL.left && x <= GOAL.right && y >= GOAL.top && y <= GOAL.line;

describe("sprites", () => {
  it("are all rectangles", () => {
    for (const [name, sprite] of Object.entries(SCORER_FRAMES)) expectRectangle(sprite, name);
    for (const sprite of [KEEPER_STAND, KEEPER_DIVE_LEFT, KEEPER_DIVE_RIGHT, DEFENDER]) expectRectangle(sprite, "keeper");
    for (const [size, spins] of Object.entries(BALL_SPRITES)) {
      for (const sprite of spins) {
        expectRectangle(sprite, `ball ${size}`);
        expect(sprite).toHaveLength(Number(size));
      }
    }
  });

  it("gives every scorer pose the same size, so he doesn't jump between frames", () => {
    for (const sprite of Object.values(SCORER_FRAMES)) {
      expect(sprite).toHaveLength(SCORER_FRAMES.runA.length);
      expect(sprite[0]).toHaveLength(SCORER_WIDTH);
    }
  });

  it("dives to the right as the mirror image of diving to the left", () => {
    expect(KEEPER_DIVE_RIGHT).toEqual(KEEPER_DIVE_LEFT.map((row) => [...row].reverse().join("")));
  });
});

describe("numberSprite", () => {
  it("draws one or two digits, 6 rows high, narrower than his back", () => {
    expect(numberSprite(3)).toHaveLength(6);
    expect(numberSprite(3)[0]).toHaveLength(4);
    expect(numberSprite(27)[0]).toHaveLength(9); // 4 + gap + 4
    expect(numberSprite(27)[0]!.length).toBeLessThan(SCORER_WIDTH);
  });
});

describe("kitFor", () => {
  it("uses the primary for the shirt and the secondary for trim and number", () => {
    // Milan: red and black, easy to read.
    expect(kitFor({ primary: "#fb090b", secondary: "#000000" })).toMatchObject({
      shirt: "#fb090b",
      trim: "#000000",
      number: "#000000",
    });
  });

  it("switches the number to white or black when the secondary is hard to read", () => {
    // Barcelona: blue on maroon.
    const kit = kitFor({ primary: "#a50044", secondary: "#004d98" });
    expect(kit.trim).toBe("#004d98");
    expect(["#ffffff", "#111111", "#000000"]).toContain(kit.number.toLowerCase());
  });

  it("shades the shirt darker for its shadow side", () => {
    expect(shade("#ff0000", 0.25)).toBe("#bf0000");
    expect(kitFor({ primary: "#ff0000", secondary: "#ffffff" }).shirtShadow).toBe("#bf0000");
  });
});

describe("scenesForMatch", () => {
  const open = { ownGoal: false } as const;
  /** A made-up match: `goals` open-play goals, with a penalty every `penaltyEvery` goals. */
  const fakeGoals = (goals: number, penaltyEvery = 0) =>
    Array.from({ length: goals }, (_, i) =>
      penaltyEvery && i % penaltyEvery === penaltyEvery - 1 ? ({ ownGoal: false, kind: "penalty" } as const) : open,
    );

  it("gives own goals, penalties and free kicks their own scenes", () => {
    const picks = scenesForMatch("m", [
      { ownGoal: true },
      { ownGoal: false, kind: "penalty" },
      { ownGoal: false, kind: "free-kick" },
      open,
    ]);
    expect(picks.map((p) => p.scene).slice(0, 3)).toEqual(["own-goal", "penalty", "free-kick"]);
    expect(OPEN_PLAY_SCENES).toContain(picks[3]!.scene);
  });

  it("never shows the same scene or corner twice in a row, in any match we have", () => {
    for (const m of matches) {
      const picks = scenesForMatch(m.id, m.events);
      picks.forEach((p, i) => {
        if (i === 0) return;
        if (OPEN_PLAY_SCENES.includes(p.scene as never)) expect(p.scene, `${m.id} #${i}`).not.toBe(picks[i - 1]!.scene);
        expect(p.target, `${m.id} #${i}`).not.toBe(picks[i - 1]!.target);
      });
    }
  });

  it("never repeats an open-play scene in a row, in 500 made-up matches of up to 9 goals", () => {
    for (let n = 0; n < 500; n++) {
      const picks = scenesForMatch(`made-up-${n}`, fakeGoals(1 + (n % 9), n % 4));
      const openPlay = picks.filter((p) => OPEN_PLAY_SCENES.includes(p.scene as never));
      openPlay.forEach((p, i) => i > 0 && expect(p.scene).not.toBe(openPlay[i - 1]!.scene));
    }
  });

  it("uses every open-play scene once before any repeats", () => {
    const picks = scenesForMatch("big-match", fakeGoals(OPEN_PLAY_SCENES.length));
    expect(new Set(picks.map((p) => p.scene))).toEqual(new Set(OPEN_PLAY_SCENES));
  });

  it("is the same for the same match every time", () => {
    const istanbul = matches[0]!;
    expect(scenesForMatch(istanbul.id, istanbul.events)).toEqual(scenesForMatch(istanbul.id, istanbul.events));
  });

  it("gives different matches different orders", () => {
    const firstScenes = new Set(Array.from({ length: 40 }, (_, n) => scenesForMatch(`m-${n}`, [open])[0]!.scene));
    const firstTargets = new Set(Array.from({ length: 40 }, (_, n) => scenesForMatch(`m-${n}`, [open])[0]!.target));
    expect(firstScenes).toEqual(new Set(OPEN_PLAY_SCENES));
    expect(firstTargets.size).toBe(3);
  });

  it("shuffles the same way for the same seed, keeping every item", () => {
    expect(seededShuffle([1, 2, 3, 4, 5], 42)).toEqual(seededShuffle([1, 2, 3, 4, 5], 42));
    expect([...seededShuffle([1, 2, 3, 4, 5], 42)].sort()).toEqual([1, 2, 3, 4, 5]);
  });

  it("hashes strings the same way every time", () => {
    expect(hashString("scordle")).toBe(hashString("scordle"));
    expect(hashString("scordle")).not.toBe(hashString("scordle!"));
  });
});

describe("penaltySceneAt", () => {
  for (const target of ["top-left", "top-right", "low-middle"] as ShotTarget[]) {
    const all = frames((t) => sceneAt(t, target));
    const first = all[0]!.f;
    const last = all.at(-1)!.f;

    it(`${target}: runs up, winds up, strikes, follows through, then celebrates, in that order`, () => {
      const order = ["run", "windup", "strike", "follow", "celebrate"];
      const stages = all.map(({ f }) => (["runA", "passA", "runB", "passB"].includes(f.scorer.frame) ? "run" : f.scorer.frame));
      const seen = stages.filter((s, i) => s !== stages[i - 1]);
      expect(seen).toEqual(order);
    });

    it(`${target}: the ball starts on the penalty spot and ends in the goal, getting smaller`, () => {
      expect(first.ball.size).toBe(5);
      expect({ x: first.ball.x, y: first.ball.y }).toEqual(PENALTY_SPOT);
      expect(insideGoal(last.ball.x, last.ball.y)).toBe(true);
      const sizes = all.map(({ f }) => f.ball.size);
      expect(sizes).toEqual([...sizes].sort((a, b) => b - a));
    });

    it(`${target}: the keeper ends up diving the other way`, () => {
      expect(last.keeper.sprite).not.toBe("stand");
      const keeperCenter = last.keeper.x + KEEPER_DIVE_LEFT[0]!.length / 2;
      const goalCenter = (GOAL.left + GOAL.right) / 2;
      if (target === "top-left") expect(keeperCenter).toBeGreaterThan(goalCenter);
      if (target === "top-right") expect(keeperCenter).toBeLessThan(goalCenter);
    });
  }

  it("ripples the net only after the ball lands", () => {
    for (const { t, f } of frames((t) => sceneAt(t, "top-left"))) {
      if (t < ballLandsAt("penalty")) expect(f.netShift).toBe(0);
    }
    expect(frames((t) => sceneAt(t, "top-left")).some(({ f }) => f.netShift === 1)).toBe(true);
  });

  it("keeps the scorer's shadow on the grass while he jumps", () => {
    // He jumps for 150 ms, lands for 150 ms, and so on, from 1700 ms.
    const jumping = sceneAt(1750, "top-left");
    const grounded = sceneAt(1900, "top-left");
    expect(jumping.scorer.y).toBeLessThan(grounded.scorer.y);
    expect(jumping.shadows.at(-1)).toEqual(grounded.shadows.at(-1));
  });
});

describe("penaltySceneAt: a shootout kick that doesn't go in", () => {
  const goalCenter = (GOAL.left + GOAL.right) / 2;
  const keeperCenter = (f: SceneFrame) => f.keeper.x + KEEPER_DIVE_LEFT[0]!.length / 2;

  for (const target of ["top-left", "top-right", "low-middle"] as ShotTarget[]) {
    for (const outcome of ["saved", "missed"] as const) {
      const all = frames((t) => sceneAt(t, target, outcome));
      it(`${target}, ${outcome}: same run-up and strike as a goal, no ripple, no celebration`, () => {
        for (const t of [0, 500, 1000, 1150]) expect(sceneAt(t, target, outcome)).toEqual(sceneAt(t, target));
        expect(all.every(({ f }) => f.netShift === 0)).toBe(true);
        expect(all.some(({ f }) => f.scorer.frame === "celebrate")).toBe(false);
        expect(all.at(-1)!.f.scorer.frame).toBe("despair");
      });
    }
  }

  it("saved: the keeper dives the right way and the ball comes back out", () => {
    const left = sceneAt(SCENE_MS, "top-left", "saved");
    expect(left.keeper.sprite).toBe("dive-left");
    expect(keeperCenter(left)).toBeLessThan(goalCenter);
    expect(sceneAt(SCENE_MS, "top-right", "saved").keeper.sprite).toBe("dive-right");
    for (const target of ["top-left", "top-right", "low-middle"] as ShotTarget[]) {
      const end = sceneAt(SCENE_MS, target, "saved").ball;
      expect(end.y).toBeGreaterThan(GOAL.line); // in front of the goal, not in it
    }
  });

  it("saved down the middle: the keeper stays on his feet", () => {
    expect(frames((t) => sceneAt(t, "low-middle", "saved")).every(({ f }) => f.keeper.sprite === "stand")).toBe(true);
  });

  it("missed: the keeper dives the wrong way and the ball ends above the crossbar", () => {
    for (const target of ["top-left", "top-right", "low-middle"] as ShotTarget[]) {
      const last = sceneAt(SCENE_MS, target, "missed");
      expect(last.ball.y).toBeLessThan(GOAL.top);
      expect(last.keeper.sprite).toBe(sceneAt(SCENE_MS, target).keeper.sprite);
    }
  });
});

describe("shootoutTargets", () => {
  it("uses every target before repeating one, the same way every time", () => {
    const targets = shootoutTargets("2005-05-25-ucl-final-acm-liv", 9);
    expect(new Set(targets.slice(0, 3)).size).toBe(3);
    expect(targets.slice(3, 6)).toEqual(targets.slice(0, 3));
    expect(shootoutTargets("2005-05-25-ucl-final-acm-liv", 9)).toEqual(targets);
  });
});

describe("ownGoalSceneAt", () => {
  const all = frames(ownGoalSceneAt);
  const last = all.at(-1)!.f;

  it("runs back, stretches for the cross, then holds his head", () => {
    const stages = all.map(({ f }) => (["runA", "passA", "runB", "passB"].includes(f.scorer.frame) ? "run" : f.scorer.frame));
    expect(stages.filter((s, i) => s !== stages[i - 1])).toEqual(["run", "stretch", "despair"]);
  });

  it("brings the cross in from the right and ends in his own net, left of centre", () => {
    expect(all[0]!.f.ball.x).toBeGreaterThan(SCENE_WIDTH - 10);
    expect(insideGoal(last.ball.x, last.ball.y)).toBe(true);
    expect(last.ball.x).toBeLessThan((GOAL.left + GOAL.right) / 2);
  });

  it("has the keeper dive late, to the left", () => {
    expect(last.keeper.sprite).toBe("dive-left");
    expect(ownGoalSceneAt(900).keeper.sprite).toBe("stand");
  });

  it("lands sooner than a penalty", () => {
    expect(ballLandsAt("own-goal")).toBeLessThan(ballLandsAt("penalty"));
  });
});

describe("headerSceneAt", () => {
  const all = frames((t) => headerSceneAt(t, "top-right"));
  const last = all.at(-1)!.f;
  const stage = (f: SceneFrame) => (["runA", "passA", "runB", "passB"].includes(f.scorer.frame) ? "run" : f.scorer.frame);

  it("runs in, jumps for the cross, lands, then celebrates", () => {
    const stages = all.map(({ f }) => stage(f));
    expect(stages.filter((s, i) => s !== stages[i - 1])).toEqual(["run", "jump", "follow", "celebrate"]);
  });

  it("has a winger and two defenders on the pitch", () => {
    expect(last.extras.filter((e) => e.team === "teammate")).toHaveLength(1);
    expect(last.extras.filter((e) => e.team === "defender")).toHaveLength(2);
  });

  it("brings the cross to his head at the top of his jump", () => {
    const atHead = all.find(({ t }) => t === 1450)!.f;
    expect(atHead.scorer.frame).toBe("jump");
    // The ball is within a few pixels of the top of his head.
    expect(Math.abs(atHead.ball.x - (atHead.scorer.x + 5))).toBeLessThanOrEqual(3);
    expect(Math.abs(atHead.ball.y - atHead.scorer.y)).toBeLessThanOrEqual(3);
  });

  it("puts the header in the goal", () => {
    expect(insideGoal(last.ball.x, last.ball.y)).toBe(true);
  });
});

describe("passingSceneAt", () => {
  const all = frames((t) => passingSceneAt(t, "top-left"));
  const stage = (f: SceneFrame) => (["runA", "passA", "runB", "passB"].includes(f.scorer.frame) ? "run" : f.scorer.frame);

  it("runs onto the pass, winds up, strikes, then celebrates", () => {
    const stages = all.map(({ f }) => stage(f));
    expect(stages.filter((s, i) => s !== stages[i - 1])).toEqual(["run", "windup", "strike", "follow", "celebrate"]);
  });

  it("has two teammates passing and a defender closing him down", () => {
    const last = all.at(-1)!.f;
    expect(last.extras.filter((e) => e.team === "teammate")).toHaveLength(2);
    expect(last.extras.filter((e) => e.team === "defender")).toHaveLength(1);
  });

  it("moves the ball from left to right before the shot", () => {
    const early = passingSceneAt(200, "top-left").ball.x;
    const middle = passingSceneAt(800, "top-left").ball.x;
    expect(middle).toBeGreaterThan(early + 40);
  });
});

describe("oneOnOneSceneAt", () => {
  it("has the keeper come off his line towards the scorer", () => {
    const before = oneOnOneSceneAt(800, "top-left").keeper;
    const rushing = oneOnOneSceneAt(1450, "top-left").keeper;
    expect(rushing.sprite).toBe("stand");
    expect(rushing.y).toBeGreaterThan(before.y + 3);
  });

  it("chips the keeper on a 'low-middle' finish: the ball rises above its path", () => {
    const mid = oneOnOneSceneAt(1750, "low-middle");
    const shadow = mid.shadows.find((s) => s.w === mid.ball.size)!;
    expect(shadow.y - mid.ball.y).toBeGreaterThan(8);
  });

  it("has a passer and two beaten defenders", () => {
    const last = oneOnOneSceneAt(SCENE_MS, "top-right");
    expect(last.extras.filter((e) => e.team === "teammate")).toHaveLength(1);
    expect(last.extras.filter((e) => e.team === "defender")).toHaveLength(2);
  });
});

describe("reboundSceneAt", () => {
  it("has the keeper down before the scorer taps it in", () => {
    expect(reboundSceneAt(1300).keeper.sprite).toBe("dive-right");
    expect(reboundSceneAt(1300).scorer.frame).not.toBe("strike");
  });

  it("parries the shot back towards us, then in", () => {
    const atSave = reboundSceneAt(950).ball;
    const loose = reboundSceneAt(1340).ball;
    expect(loose.y).toBeGreaterThan(atSave.y + 10); // back out, nearer to us
    const last = reboundSceneAt(SCENE_MS);
    expect(insideGoal(last.ball.x, last.ball.y)).toBe(true);
  });

  it("has a teammate shoot first and a defender too slow to react", () => {
    const last = reboundSceneAt(SCENE_MS);
    expect(last.extras.filter((e) => e.team === "teammate")).toHaveLength(1);
    expect(last.extras.filter((e) => e.team === "defender")).toHaveLength(1);
  });
});

describe("dribbleSceneAt", () => {
  it("beats the defender: he cuts right while the defender lunges left", () => {
    const before = dribbleSceneAt(790, "top-left");
    const after = dribbleSceneAt(1100, "top-left");
    expect(after.scorer.x - before.scorer.x).toBeGreaterThan(8);
    expect(after.extras[0]!.x).toBeLessThan(before.extras[0]!.x);
  });

  it("keeps the ball at his feet until the shot", () => {
    for (const t of [200, 600, 1000]) {
      const f = dribbleSceneAt(t, "top-right");
      expect(Math.abs(f.ball.x - (f.scorer.x + 11))).toBeLessThanOrEqual(1);
    }
  });

  it("shoots from distance into a top corner", () => {
    for (const target of ["top-left", "top-right", "low-middle"] as ShotTarget[]) {
      const last = dribbleSceneAt(SCENE_MS, target);
      expect(insideGoal(last.ball.x, last.ball.y)).toBe(true);
      expect(last.ball.y).toBeLessThan(GOAL.top + 8);
    }
  });
});

describe("freeKickSceneAt", () => {
  for (const target of ["top-left", "top-right", "low-middle"] as ShotTarget[]) {
    const all = frames((t) => freeKickSceneAt(t, target));

    it(`${target}: starts on the free-kick spot, behind a wall of four`, () => {
      const first = all[0]!.f;
      expect({ x: first.ball.x, y: first.ball.y }).toEqual(FREE_KICK_SPOT);
      expect(first.extras.filter((e) => e.team === "defender")).toHaveLength(4);
    });

    it(`${target}: the ball goes over the wall, not through it`, () => {
      // The ball's depth is where its shadow is on the grass. When the shadow
      // passes the wall's feet, the ball must be above the players' heads.
      const wallFeet = WALL.y + DEFENDER.length;
      const crossing = frames((t) => freeKickSceneAt(t, target), 10).filter(({ f }) => {
        const shadow = f.shadows.find((s) => s.w === f.ball.size && s.x === f.ball.x)!;
        return Math.abs(shadow.y - wallFeet) <= 1;
      });
      expect(crossing.length).toBeGreaterThan(0);
      for (const { f } of crossing) {
        const wallTop = Math.min(...f.extras.map((e) => e.y));
        expect(f.ball.y + f.ball.size).toBeLessThanOrEqual(wallTop);
      }
    });

    it(`${target}: ends in a top corner`, () => {
      const last = all.at(-1)!.f;
      expect(insideGoal(last.ball.x, last.ball.y)).toBe(true);
      expect(last.ball.y).toBeLessThan(GOAL.top + 8);
    });
  }

  it("makes the wall jump at the strike, then land", () => {
    const before = freeKickSceneAt(1200, "top-left").extras[0]!.y;
    const jumping = freeKickSceneAt(1400, "top-left").extras[0]!.y;
    const landed = freeKickSceneAt(1700, "top-left").extras[0]!.y;
    expect(jumping).toBeLessThan(before);
    expect(landed).toBe(before);
  });
});

describe("every scene of every goal in the game", () => {
  // Runs the real data, so a new match that breaks a scene fails here.
  const goals = matches.flatMap((m) =>
    scenesForMatch(m.id, m.events).map((pick, i) => ({ id: `${m.id} #${i}`, ...pick })),
  );

  it("would also work for every scene with every target", () => {
    // Not only the combinations our matches happen to use today.
    const scenes = ["penalty", "free-kick", "own-goal", ...OPEN_PLAY_SCENES] as const;
    for (const scene of scenes) {
      for (const target of ["top-left", "top-right", "low-middle"] as ShotTarget[]) {
        const last = sceneFrameAt(scene, SCENE_MS, target);
        expect(insideGoal(last.ball.x, last.ball.y), `${scene} ${target}`).toBe(true);
        for (const { f } of frames((t) => sceneFrameAt(scene, t, target))) {
          for (const p of [f.scorer, ...f.extras]) {
            expect(p.x, `${scene} ${target}`).toBeGreaterThanOrEqual(0);
            expect(p.x + SCORER_WIDTH, `${scene} ${target}`).toBeLessThanOrEqual(SCENE_WIDTH);
          }
        }
      }
    }
  });

  it("covers every goal", () => {
    expect(goals.length).toBe(matches.reduce((n, m) => n + m.events.length, 0));
  });

  for (const { id, scene, target } of goals) {
    it(`${id} (${scene}): ball and players stay on the canvas, ball ends in the goal`, () => {
      const all = frames((t) => sceneFrameAt(scene, t, target));
      for (const { f } of all) {
        expect(f.ball.x).toBeGreaterThanOrEqual(0);
        expect(f.ball.x + f.ball.size).toBeLessThanOrEqual(SCENE_WIDTH);
        expect(f.ball.y).toBeGreaterThanOrEqual(0);
        expect(f.ball.y + f.ball.size).toBeLessThanOrEqual(SCENE_HEIGHT);
        for (const p of [f.scorer, ...f.extras]) {
          expect(p.x).toBeGreaterThanOrEqual(0);
          expect(p.x + SCORER_WIDTH).toBeLessThanOrEqual(SCENE_WIDTH);
          expect(p.y).toBeGreaterThanOrEqual(0);
        }
      }
      const last = all.at(-1)!.f;
      expect(insideGoal(last.ball.x, last.ball.y)).toBe(true);
    });
  }
});
