import { describe, expect, it } from "vitest";
import { istanbul2005 } from "../engine/fixtures/istanbul-2005";
import type { Match, ShootoutKick } from "../engine/types";
import { shootoutDecided, validateMatch, validateMatchList } from "./validateMatch";

/** A deep copy of the Istanbul match with some changes applied. */
function broken(change: (m: Match) => void): Match {
  const copy = structuredClone(istanbul2005);
  change(copy);
  return copy;
}

/** Istanbul as if it had ended after 90 minutes: no extra time, no shootout. */
function in90Minutes(m: Match) {
  delete m.extraTime;
  delete m.penalties;
}

/** Expects exactly one problem, containing `text`. */
function expectProblem(match: Match, text: string) {
  const problems = validateMatch(match);
  expect(problems).toHaveLength(1);
  expect(problems[0]).toContain(text);
}

describe("validateMatch", () => {
  it("accepts the Istanbul 2005 match", () => {
    expect(validateMatch(istanbul2005)).toEqual([]);
  });

  describe("final score", () => {
    it("rejects more than 9 goals for a team", () => {
      // Keep the goal list consistent so only the limit is reported.
      const m = broken((m) => {
        m.finalScore.home = 10;
        delete m.penalties; // a shootout only follows a draw
        const goal = m.events[0]!;
        m.events = [...Array.from({ length: 10 }, () => ({ ...goal })), ...m.events.slice(3)];
      });
      expectProblem(m, "finalScore.home is 10");
    });

    it("rejects negative and non-whole scores", () => {
      expect(validateMatch(broken((m) => (m.finalScore.away = -1))).join()).toContain(
        "finalScore.away is -1",
      );
      expect(validateMatch(broken((m) => (m.finalScore.away = 2.5))).join()).toContain(
        "finalScore.away is 2.5",
      );
    });

    it("rejects a goal list that does not add up to the score", () => {
      expectProblem(
        broken((m) => m.events.pop()),
        "away has 2 goal events but finalScore.away is 3",
      );
    });
  });

  describe("goal minutes", () => {
    it("rejects minutes outside 1-120", () => {
      expectProblem(
        broken((m) => (m.events[0]!.minute = 0)),
        "minute must be from 1 to 120",
      );
      expectProblem(
        broken((m) => ((m.extraTime = true), (m.events[5]!.minute = 121))),
        "minute must be from 1 to 120",
      );
    });

    it("allows minutes 91-120 only when the match went to extra time", () => {
      expectProblem(
        broken((m) => (in90Minutes(m), (m.events[5]!.minute = 95))),
        "minute 95 is in extra time, but the match has no extraTime: true",
      );
      expect(validateMatch(broken((m) => ((m.extraTime = true), (m.events[5]!.minute = 95))))).toEqual([]);
      expect(validateMatch(broken((m) => ((m.extraTime = true), (m.events[5]!.minute = 120))))).toEqual([]);
    });

    it("allows stoppage time only at 45, 90, 105 or 120", () => {
      expect(validateMatch(broken((m) => (m.events[5]!.minute = 90, m.events[5]!.extra = 3)))).toEqual([]);
      expect(
        validateMatch(broken((m) => ((m.extraTime = true), (m.events[5]!.minute = 105), (m.events[5]!.extra = 1)))),
      ).toEqual([]);
      expectProblem(
        broken((m) => (m.events[0]!.extra = 2)),
        "stoppage time is only allowed at minute 45, 90, 105 or 120",
      );
      expectProblem(
        broken((m) => ((m.extraTime = true), (m.events[5]!.minute = 100), (m.events[5]!.extra = 2))),
        "stoppage time is only allowed at minute 45, 90, 105 or 120",
      );
    });

    it("rejects goals out of time order", () => {
      expectProblem(
        broken((m) => (m.events[1]!.minute = 50)),
        "events must be in time order",
      );
    });

    it("orders stoppage time after the minute it belongs to", () => {
      // 45+2 then 45+1 is out of order.
      const m = broken((m) => {
        m.events[1]!.minute = 45;
        m.events[1]!.extra = 2;
        m.events[2]!.minute = 45;
        m.events[2]!.extra = 1;
      });
      expectProblem(m, "events must be in time order");
    });
  });

  describe("extra time and penalties", () => {
    // Istanbul really went to extra time and penalties (2-3); these change that.
    const shootout = (penalties: { home: number; away: number }) =>
      broken((m) => ((m.extraTime = true), (m.penalties = { ...m.penalties!, ...penalties })));

    it("accepts a shootout after a draw in extra time", () => {
      expect(validateMatch(shootout({ home: 2, away: 3 }))).toEqual([]);
    });

    it("rejects a shootout without extra time", () => {
      expectProblem(
        broken((m) => delete m.extraTime),
        "penalties need extraTime: true",
      );
    });

    it("rejects a shootout after a match that wasn't a draw", () => {
      const m = shootout({ home: 2, away: 3 });
      m.events.pop();
      m.finalScore.away = 2;
      expectProblem(m, "only possible after a draw");
    });

    it("rejects a level or impossible shootout", () => {
      // The kicks no longer add up either; only the winner message matters here.
      expect(validateMatch(shootout({ home: 4, away: 4 })).join(" ")).toContain("must have a winner");
      expect(validateMatch(shootout({ home: -1, away: 3 })).join(" ")).toContain("penalties.home is -1");
    });

    describe("shootout kicks", () => {
      // Istanbul's real shootout: Milan first; Serginho, Pirlo and Shevchenko
      // missed, Riise missed; Liverpool won 3-2 at the ninth kick.
      const kicksChanged = (change: (k: ShootoutKick[]) => void) =>
        broken((m) => change(m.penalties!.kicks));

      it("rejects a shootout with no kicks listed", () => {
        expectProblem(kicksChanged((k) => k.splice(0)), "must list every kick");
      });

      it("rejects a taker who isn't in the kicking team", () => {
        expectProblem(kicksChanged((k) => (k[0]!.taker = "gerrard")), 'taker "gerrard" is not a AC Milan player');
      });

      it("rejects an unknown result", () => {
        expectProblem(kicksChanged((k) => (k[0]!.result = "post" as never)), 'result "post" must be one of');
      });

      it("rejects the same team kicking twice in a row", () => {
        // Swapping two kicks keeps the score but breaks the turns.
        const m = kicksChanged((k) => ([k[0], k[1]] = [k[1]!, k[0]!]));
        expect(validateMatch(m).join(" ")).toContain("kick twice in a row");
      });

      it("rejects kicks that don't add up to the shootout score", () => {
        // Hamann's kick saved instead: Liverpool would have scored only 2.
        const m = kicksChanged((k) => (k[1]!.result = "saved"));
        expect(validateMatch(m).join(" ")).toContain("penalties.away is 3 but 2 of Liverpool's kicks were scored");
      });

      it("rejects a kick listed after the shootout was decided", () => {
        const m = kicksChanged((k) => k.push({ team: "away", taker: "gerrard", result: "scored" }));
        m.penalties!.away = 4;
        expectProblem(m, "decided at kick 9, but 10 kicks are listed");
      });

      it("rejects a list that stops before the shootout was decided", () => {
        const m = kicksChanged((k) => k.pop());
        // Without Shevchenko's miss it's 2-3 after 4-4 kicks: Milan could still level.
        m.penalties!.home = 2;
        expectProblem(m, "don't decide it");
      });

      it("rejects a player kicking twice before all eleven have kicked", () => {
        const m = kicksChanged((k) => (k[2]!.taker = "serginho"));
        expectProblem(m, '"serginho" kicks twice');
      });
    });

    it("rejects extraTime set to anything but true", () => {
      expectProblem(
        broken((m) => (in90Minutes(m), (m.extraTime = false as never))),
        "extraTime must be true, or left out",
      );
    });
  });

  describe("players", () => {
    it("rejects a scorer who is not in the team's player list", () => {
      expectProblem(
        broken((m) => (m.events[0]!.scorer = "gerrard")),
        'scorer "gerrard" is not in the AC Milan player list',
      );
    });

    it("expects an own goal's scorer to come from the other team", () => {
      // Home goal, own goal by a Liverpool player: valid.
      const valid = broken((m) => {
        m.events[0]!.ownGoal = true;
        m.events[0]!.scorer = "riise";
        m.events[0]!.assist = null;
      });
      expect(validateMatch(valid)).toEqual([]);

      // Home goal, "own goal" by a Milan player: invalid.
      const invalid = broken((m) => {
        m.events[0]!.ownGoal = true;
        m.events[0]!.assist = null;
      });
      expectProblem(invalid, 'scorer "maldini" is not in the Liverpool player list');
    });

    it("rejects an assist on an own goal", () => {
      const m = broken((m) => {
        m.events[0]!.ownGoal = true;
        m.events[0]!.scorer = "riise";
      });
      expectProblem(m, "an own goal cannot have an assist");
    });

    describe("goal kind", () => {
      it("accepts a penalty or a free kick with no assist", () => {
        for (const kind of ["penalty", "free-kick"] as const) {
          const m = broken((m) => {
            m.events[0]!.assist = null;
            m.events[0]!.kind = kind;
          });
          expect(validateMatch(m)).toEqual([]);
        }
      });

      it("rejects an assist on a penalty", () => {
        // Maldini 1' has an assist (Pirlo).
        expectProblem(
          broken((m) => (m.events[0]!.kind = "penalty")),
          "a penalty has no assist",
        );
      });

      it("rejects a kind it doesn't know", () => {
        const m = broken((m) => {
          m.events[0]!.assist = null;
          (m.events[0] as { kind?: string }).kind = "header";
        });
        expectProblem(m, 'kind "header" must be one of penalty, free-kick');
      });

      it("rejects an own goal from a set piece", () => {
        const m = broken((m) => {
          m.events[0]!.ownGoal = true;
          m.events[0]!.scorer = "riise";
          m.events[0]!.assist = null;
          m.events[0]!.kind = "free-kick";
        });
        expectProblem(m, "an own goal cannot be a free-kick");
      });
    });

    it("rejects an assist from the other team", () => {
      expectProblem(
        broken((m) => (m.events[0]!.assist = "gerrard")),
        'assist "gerrard" is not in the AC Milan player list',
      );
    });

    it("rejects a scorer assisting their own goal", () => {
      expectProblem(
        broken((m) => (m.events[0]!.assist = "maldini")),
        "the scorer cannot assist their own goal",
      );
    });

    it("rejects duplicate player ids", () => {
      expectProblem(
        broken((m) => m.awayTeam.players.push({ id: "kaka", name: "Someone Else", number: 99, sub: true })),
        'player id "kaka" appears more than once',
      );
    });

    it("requires exactly 11 starters per team", () => {
      expectProblem(
        broken((m) => (m.homeTeam.players.find((p) => p.id === "dida")!.sub = true)),
        "AC Milan has 10 starters; it must have 11",
      );
      expectProblem(
        broken((m) => delete m.awayTeam.players.find((p) => p.id === "smicer")!.sub),
        "Liverpool has 12 starters; it must have 11",
      );
    });

    it("requires a bench of at least 5 players per team", () => {
      // The mistake this catches: listing only the substitutes who came on.
      const onlyUsedSubs = broken((m) => {
        in90Minutes(m); // Milan's shootout takers include bench players
        const bench = m.homeTeam.players.filter((p) => p.sub);
        m.homeTeam.players = m.homeTeam.players.filter((p) => !p.sub || bench.indexOf(p) < 3);
      });
      expectProblem(onlyUsedSubs, "AC Milan has 3 bench players; it must have at least 5");
    });

    it("accepts a bench of exactly 5 players", () => {
      const five = broken((m) => {
        // Drop bench players who are not part of any goal until 5 are left.
        const inGoals = new Set(m.events.flatMap((e) => [e.scorer, e.assist]));
        let bench = m.awayTeam.players.filter((p) => p.sub).length;
        m.awayTeam.players = m.awayTeam.players.filter((p) => {
          if (!p.sub || inGoals.has(p.id) || bench <= 5) return true;
          bench--;
          return false;
        });
        expect(m.awayTeam.players.filter((p) => p.sub)).toHaveLength(5);
      });
      expect(validateMatch(five)).toEqual([]);
    });

    it("rejects two players with the same shirt number in one team", () => {
      // The old mistake: Šmicer listed with Kewell's number 7.
      expectProblem(
        broken((m) => (m.awayTeam.players.find((p) => p.id === "smicer")!.number = 7)),
        "Liverpool has two players with shirt number 7",
      );
    });
  });

  describe("date and id", () => {
    it("rejects a date that isn't written YYYY-MM-DD", () => {
      // Changing the date also breaks the id (it starts with the date), so check with contains.
      const problems = validateMatch(broken((m) => (m.date = "25/05/2005"))).join("\n");
      expect(problems).toContain('date "25/05/2005" must be a real date written as YYYY-MM-DD');
    });

    it("rejects a date that doesn't exist", () => {
      const m = broken((m) => {
        m.date = "2005-02-30";
        m.id = "2005-02-30-ucl-final-acm-liv";
      });
      expectProblem(m, 'date "2005-02-30" must be a real date');
    });

    it("accepts a real leap day", () => {
      const m = broken((m) => {
        m.date = "2004-02-29";
        m.id = "2004-02-29-ucl-final-acm-liv";
      });
      expect(validateMatch(m)).toEqual([]);
    });

    it("rejects an id that doesn't start with the date", () => {
      expectProblem(
        broken((m) => (m.id = "2005-05-26-ucl-final-acm-liv")),
        'must look like "2005-05-25-<competition-stage>-acm-liv"',
      );
    });

    it("rejects an id that doesn't end with the two team ids", () => {
      expectProblem(broken((m) => (m.id = "2005-05-25-ucl-final-liv-acm")), "must look like");
      expectProblem(broken((m) => (m.id = "2005-05-25-acm-liv")), "must look like");
    });

    it("rejects an id with capitals or spaces", () => {
      expectProblem(broken((m) => (m.id = "2005-05-25-UCL Final-acm-liv")), "must look like");
    });
  });

  describe("teams and text", () => {
    it("rejects the same team on both sides", () => {
      const m = broken((m) => {
        m.awayTeam.id = "acm";
        m.id = "2005-05-25-ucl-final-acm-acm";
      });
      expectProblem(m, 'home and away team have the same id "acm"');
    });

    it("rejects an empty venue", () => {
      expectProblem(broken((m) => (m.venue = "  ")), "venue must not be empty");
    });
  });

  describe("player details", () => {
    it("rejects a player id with accents or capitals", () => {
      // Dhorasoo is in no goal, so only the id itself is reported.
      const m = broken((m) => {
        m.homeTeam.players.find((p) => p.id === "dhorasoo")!.id = "Dhorasoo";
      });
      expectProblem(m, 'player id "Dhorasoo" must be lowercase');
    });

    it("rejects an empty player name", () => {
      expectProblem(
        broken((m) => (m.homeTeam.players.find((p) => p.id === "kaka")!.name = "")),
        'player "kaka" has an empty name',
      );
    });

    it("rejects shirt numbers outside 1-99", () => {
      expectProblem(
        broken((m) => (m.homeTeam.players.find((p) => p.id === "kaka")!.number = 0)),
        'player "kaka" has shirt number 0',
      );
    });
  });

  describe("competition and colors", () => {
    it("rejects an unknown competitionId", () => {
      expectProblem(
        broken((m) => (m.competitionId = "nope")),
        'competitionId "nope" is not in the competitions list',
      );
    });

    it("rejects colors that are not #rrggbb", () => {
      expectProblem(
        broken((m) => (m.homeTeam.colors.primary = "red")),
        'AC Milan colors.primary "red" must look like #rrggbb',
      );
    });
  });
});

describe("hint and difficulty", () => {
  // Istanbul ended 3-3.
  const withHint = (hint: string) => broken((m) => (m.hint = hint));

  it("accepts a hint that names players and the winner", () => {
    expect(validateMatch(withHint("The Miracle of Istanbul: Gerrard leads Liverpool's comeback against Milan."))).toEqual([]);
  });

  it("rejects a hint that gives away the exact score, written any common way", () => {
    for (const hint of ["It ended 3-3.", "A 3–3 final", "3:3 after 90 minutes", "level at 3 - 3"]) {
      expect(validateMatch(withHint(hint)).join(" "), hint).toContain("gives away the score");
    }
  });

  it("allows other numbers, like years", () => {
    expect(validateMatch(withHint("The 2005 final in Istanbul."))).toEqual([]);
  });

  it("rejects a hint that gives away an exact minute", () => {
    for (const hint of ["A goal at 94'", "Scored in 90+3", "a winner in the 88th minute", "in minute 54", "after 6 minutes"]) {
      expect(validateMatch(withHint(hint)).join(" "), hint).toContain("exact minute");
    }
  });

  it("rejects a hint that gives away extra time or a shootout", () => {
    for (const hint of ["Settled in extra time", "won it in extra-time", "3-3 a.e.t.", "a famous shootout", "won on penalties"]) {
      expect(validateMatch(withHint(hint)).join(" "), hint).toContain("extra time or penalties");
    }
    // A penalty goal on its own says nothing about extra time.
    expect(validateMatch(withHint("Messi's penalty"))).toEqual([]);
  });

  it("rejects a hint that counts goals", () => {
    for (const hint of ["Crespo's brace", "A hat-trick for him", "Hat trick hero", "four goals in a row", "a two-goal lead"]) {
      expect(validateMatch(withHint(hint)).join(" "), hint).toContain("counts goals");
    }
  });

  it("rejects an empty or overlong hint", () => {
    expect(validateMatch(withHint("  ")).join(" ")).toContain("must not be empty");
    expect(validateMatch(withHint("x".repeat(141))).join(" ")).toContain("keep it to 140");
  });

  it("accepts a difficulty rating of 1-3 per factor, and rejects anything else", () => {
    expect(validateMatch(broken((m) => (m.difficultyRating = { fame: 1, score: 2, scorers: 3 })))).toEqual([]);
    const odd = broken((m) => (m.difficultyRating = { fame: 4, score: 0, scorers: 2 } as never));
    const problems = validateMatch(odd).join(" ");
    expect(problems).toContain("difficultyRating.fame is 4");
    expect(problems).toContain("difficultyRating.score is 0");
    expect(problems).not.toContain("scorers");
  });
});

describe("validateMatchList", () => {
  it("accepts a list with unique ids", () => {
    expect(validateMatchList([istanbul2005])).toEqual([]);
  });

  it("rejects duplicate match ids", () => {
    expect(validateMatchList([istanbul2005, istanbul2005])).toEqual([
      'match id "2005-05-25-ucl-final-acm-liv" appears more than once',
    ]);
  });
});

describe("shootoutDecided", () => {
  const kick = (team: "home" | "away", result: ShootoutKick["result"]): ShootoutKick => ({ team, taker: "x", result });
  /** Kicks taken in turn, home first: "s" scored, "m" missed. */
  const turns = (code: string) => [...code].map((c, i) => kick(i % 2 === 0 ? "home" : "away", c === "s" ? "scored" : "missed"));

  it("is not decided while both teams can still win", () => {
    expect(shootoutDecided([])).toBe(false);
    expect(shootoutDecided(turns("smss"))).toBe(false); // 2-1 after two each
  });

  it("ends early when one team can no longer catch up", () => {
    // 3-0 after three each: away can reach at most 2.
    expect(shootoutDecided(turns("smsmsm"))).toBe(true);
    // 3-0 after three home kicks and two away: away can reach at most 3, so not yet.
    expect(shootoutDecided(turns("smsms"))).toBe(false);
  });

  it("goes to sudden death after five each, ending on an even number of kicks", () => {
    const level = turns("ssssssssss"); // 5-5
    expect(shootoutDecided(level)).toBe(false);
    expect(shootoutDecided([...level, kick("home", "scored")])).toBe(false);
    expect(shootoutDecided([...level, kick("home", "scored"), kick("away", "saved")])).toBe(true);
    expect(shootoutDecided([...level, kick("home", "scored"), kick("away", "scored")])).toBe(false);
  });
});
