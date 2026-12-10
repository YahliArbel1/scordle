import { describe, expect, it } from "vitest";
import { israelMatches } from "../data/israelMatches";
import { matches } from "../data/matches";
import type { ResultKind } from "../engine/result";
import { dailyLabel } from "./dailyText";
import { buildResults } from "./results";
import { CARD_SIZE, fitDisplaySize, shareCardFileName, shareCardOps, type CardInput, type CardOp } from "./shareCardLayout";
import { expectNoSpoilers, perfectGuess } from "./spoilerCheck.testutil";

const SITE = "yahliarbel1.github.io/scordle";
const texts = (ops: CardOp[]) => ops.flatMap((op) => (op.type === "text" ? [op.text] : []));
const BARCA = { name: "Barcelona", colors: { primary: "#a50044", secondary: "#004d98" } };
const PSG = { name: "Paris Saint-Germain", colors: { primary: "#004170", secondary: "#da291c" } };
const input = (over: Partial<CardInput> = {}): CardInput => ({
  label: "#4 · NOV 30",
  total: 22,
  result: "outcome",
  site: SITE,
  home: BARCA,
  away: PSG,
  competition: "UEFA CHAMPIONS LEAGUE · 2017",
  ...over,
});

describe("shareCardOps", () => {
  it("names the mode on the LED board: Israel mode says ISRAEL", () => {
    expect(texts(shareCardOps(input({ modeName: "ISRAEL", label: "#1 · DEC 20" })))[0]).toBe(
      "SCORDLE · ISRAEL #1 · DEC 20",
    );
  });

  it("keeps the longest Israel label inside the card's frame", () => {
    const board = shareCardOps(input({ modeName: "ISRAEL", label: "#100 · DEC 31" })).find((op) => op.type === "text")!;
    // Press Start 2P: every character is one font size wide.
    expect(board.type === "text" && board.text.length * board.size).toBeLessThanOrEqual(CARD_SIZE - 2 * 14);
  });

  it("shows the day, the logo, today's match, the points and the result", () => {
    expect(texts(shareCardOps(input()))).toEqual([
      "SCORDLE · DAILY #4 · NOV 30",
      "SCOR",
      "DLE",
      "UEFA CHAMPIONS LEAGUE · 2017",
      "BARCELONA",
      "PARIS SAINT-GERMAIN",
      "VS",
      "YOUR SCORE",
      "22",
      "PTS",
      "RIGHT RESULT",
      `PLAY TODAY'S MATCH · ${SITE.toUpperCase()}`,
    ]);
  });

  it("invites to the site, not to today's match, when the card is from a past day", () => {
    const footer = texts(shareCardOps(input({ past: true }))).at(-1);
    expect(footer).toBe(`PLAY AT ${SITE.toUpperCase()}`);
  });

  it("says HINT USED (with a bulb) only when the hint was used", () => {
    expect(texts(shareCardOps(input({ hintUsed: true })))).toContain("HINT USED");
    expect(texts(shareCardOps(input()))).not.toContain("HINT USED");
  });

  it("shows a total below zero after a costly hint", () => {
    expect(texts(shareCardOps(input({ total: -2, hintUsed: true })))).toEqual(expect.arrayContaining(["-2", "PTS"]));
    expect(texts(shareCardOps(input({ total: -1, hintUsed: true })))).toContain("PT");
  });

  it("names every kind of result, and says PT for one point", () => {
    const words: Record<ResultKind, string> = { exact: "EXACT SCORE", outcome: "RIGHT RESULT", wrong: "WRONG RESULT" };
    for (const [result, word] of Object.entries(words) as [ResultKind, string][]) {
      expect(texts(shareCardOps(input({ result })))).toContain(word);
    }
    expect(texts(shareCardOps(input({ total: 1 })))).toContain("PT");
  });

  it("colors the result badge by result: gold, green, red", () => {
    const badge = (result: ResultKind) => shareCardOps(input({ result })).find((op) => op.type === "rect" && op.w === 700);
    expect(badge("exact")).toMatchObject({ color: "#ffcc33" });
    expect(badge("outcome")).toMatchObject({ color: "#3ddc84" });
    expect(badge("wrong")).toMatchObject({ color: "#b3213f" });
  });

  it("paints each team's box and half of the crowd in that team's colors", () => {
    const colors = shareCardOps(input()).flatMap((op) => (op.type === "rect" ? [op.color] : []));
    for (const c of [BARCA.colors.primary, BARCA.colors.secondary, PSG.colors.primary, PSG.colors.secondary]) {
      expect(colors).toContain(c);
    }
  });

  it("keeps everything inside the card", () => {
    for (const op of shareCardOps(input({ label: "#100 · DEC 31", total: 99, hintUsed: true }))) {
      if (op.type === "rect") {
        expect(op.x).toBeGreaterThanOrEqual(0);
        expect(op.y).toBeGreaterThanOrEqual(0);
        expect(op.x + op.w).toBeLessThanOrEqual(CARD_SIZE);
        expect(op.y + op.h).toBeLessThanOrEqual(CARD_SIZE);
      } else {
        expect(op.y).toBeLessThanOrEqual(CARD_SIZE);
        expect(op.y - op.size).toBeGreaterThanOrEqual(0);
        expect(op.x).toBeGreaterThanOrEqual(0);
        expect(op.x).toBeLessThanOrEqual(CARD_SIZE);
      }
    }
  });

  it("shrinks long team names to fit their box", () => {
    expect(fitDisplaySize("BARCELONA", 380, 50)).toBe(50);
    const psg = fitDisplaySize("PARIS SAINT-GERMAIN", 380, 50);
    expect(psg).toBeLessThan(50);
    expect("PARIS SAINT-GERMAIN".length * 0.46 * psg).toBeLessThanOrEqual(380);
  });

  it("never spoils any match in the game, even after a perfect guess", () => {
    for (const [day, m] of [...matches, ...israelMatches].entries()) {
      const guess = perfectGuess(m);
      const view = buildResults(m, guess);
      const ops = shareCardOps(
        input({
          label: dailyLabel(day),
          total: view.total,
          result: view.result.kind,
          home: m.homeTeam,
          away: m.awayTeam,
          competition: m.competition.toUpperCase(),
        }),
      );
      expectNoSpoilers(texts(ops).join("\n"), m, guess);
    }
  });
});

describe("shareCardFileName", () => {
  it("names the file after the day", () => {
    expect(shareCardFileName("#3 · NOV 29")).toBe("scordle-3.png");
    expect(shareCardFileName("no number")).toBe("scordle-result.png");
    expect(shareCardFileName("#1 · DEC 20", "ISRAEL")).toBe("scordle-israel-1.png");
  });
});
