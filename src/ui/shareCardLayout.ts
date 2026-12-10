// The share image: an arcade "your score" card that friends can send each
// other. It shows which match today's game was (the teams, their colors and
// the competition: the game shows those before you guess, so they spoil
// nothing) and how you did. It never shows the real score, the scorers,
// assists or minutes.
//
// Pure logic: the card as a list of things to draw (rectangles and text),
// so it can be tested. ShareCard.tsx draws the list on a canvas. (Not called
// shareCard.ts: on Windows that name would clash with ShareCard.tsx.)

import type { ResultKind } from "../engine/result";
import type { Colors } from "../engine/types";
import { textColorOn } from "./colors";
import { PIXEL_ICONS, type PixelIconName } from "./pixelIcons";

/** The card is a square, the size most chat apps and social networks show well. */
export const CARD_SIZE = 1080;

export type CardOp =
  | { type: "rect"; x: number; y: number; w: number; h: number; color: string }
  | {
      type: "text";
      text: string;
      x: number;
      y: number;
      /** display = Anton (big words and numbers), pixel = Press Start 2P (labels) */
      font: "display" | "pixel";
      size: number;
      color: string;
      align: "left" | "center" | "right";
      /** A neon glow around the text, like a scoreboard. */
      glow?: string;
    };

export interface CardTeam {
  name: string;
  colors: Colors;
}

export interface CardInput {
  /** Today's Daily Game label, e.g. "#3 · NOV 29". */
  label: string;
  /** The mode on the LED board: "DAILY" (the default) or "ISRAEL". */
  modeName?: string;
  total: number;
  result: ResultKind;
  /** The site's address without "https://", e.g. "yahliarbel1.github.io/scordle". */
  site: string;
  /** Today's match: the two teams and e.g. "UEFA CHAMPIONS LEAGUE · 2017". */
  home: CardTeam;
  away: CardTeam;
  competition: string;
  /** True if the player used the hint: the card says so, to keep comparisons fair. */
  hintUsed?: boolean;
  /** A past day played from the archive: the footer doesn't say "today's match". */
  past?: boolean;
}

const COLORS = {
  night: "#08150f",
  pitch: ["#0f2a1b", "#0d2417"],
  board: "#050a07",
  accent: "#d4ff3a",
  white: "#ffffff",
  muted: "#9fbcad",
  skin: "#d9a066",
  scanline: "rgba(0, 0, 0, 0.18)",
  hint: "#ffd60a",
};

/** The frame around the card and its inner edge. */
const FRAME = 14;
const INNER = { left: FRAME, top: FRAME, right: CARD_SIZE - FRAME, bottom: CARD_SIZE - FRAME };

/** The badge for each kind of result: background, text color, icon, words. */
const BADGE: Record<ResultKind, { bg: string; ink: string; icon: PixelIconName; text: string }> = {
  exact: { bg: "#ffcc33", ink: "#1a1200", icon: "star", text: "EXACT SCORE" },
  outcome: { bg: "#3ddc84", ink: "#04210f", icon: "diamond", text: "RIGHT RESULT" },
  wrong: { bg: "#b3213f", ink: "#ffffff", icon: "cross", text: "WRONG RESULT" },
};

/** A small repeatable random generator, so the same card always looks the same. */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** A pixel icon as rectangles, `scale` pixels per square, top-left at (x, y). */
function iconOps(name: PixelIconName, x: number, y: number, scale: number, color: string): CardOp[] {
  return PIXEL_ICONS[name].flatMap((row, dy) =>
    [...row].flatMap((cell, dx) =>
      cell === "X" ? [{ type: "rect", x: x + dx * scale, y: y + dy * scale, w: scale, h: scale, color } as CardOp] : [],
    ),
  );
}

/**
 * The biggest size (up to `max`) at which `text` fits in `width` pixels in
 * the display font. Anton letters are about 0.46 of their size wide, so long
 * names (e.g. "PARIS SAINT-GERMAIN") get smaller instead of overflowing.
 */
export function fitDisplaySize(text: string, width: number, max: number): number {
  return Math.min(max, Math.floor(width / (text.length * 0.46)));
}

/** Everything on the card, from back to front. */
export function shareCardOps(input: CardInput): CardOp[] {
  const { label, total, result, site, home, away, competition, modeName = "DAILY" } = input;
  const ops: CardOp[] = [];
  const rect = (x: number, y: number, w: number, h: number, color: string) => ops.push({ type: "rect", x, y, w, h, color });
  const text = (t: Omit<Extract<CardOp, { type: "text" }>, "type">) => ops.push({ type: "text", ...t });
  const mid = CARD_SIZE / 2;
  const innerW = INNER.right - INNER.left;

  // Frame and background, and the pitch with mowing stripes.
  rect(0, 0, CARD_SIZE, CARD_SIZE, COLORS.accent);
  rect(INNER.left, INNER.top, innerW, INNER.bottom - INNER.top, COLORS.night);
  for (let y = 300, i = 0; y < INNER.bottom; y += 80, i++) {
    rect(INNER.left, y, innerW, Math.min(80, INNER.bottom - y), COLORS.pitch[i % 2]!);
  }

  // The stand: pixel fans, each half in one team's colors (shirt mostly the
  // primary, sometimes the secondary), like the stadium on the site.
  const random = seeded(2026);
  for (let row = 0, y = 36; row < 5; row++, y += 38) {
    for (let x = INNER.left + 6 + (row % 2) * 18; x + 30 <= INNER.right; x += 36) {
      if (random() < 0.1) continue; // an empty seat here and there
      const team = x + 15 < mid ? home : away;
      rect(x + 6, y, 18, 12, COLORS.skin);
      rect(x, y + 12, 30, 20, random() < 0.75 ? team.colors.primary : team.colors.secondary);
    }
  }

  // The LED board: the game's name and today's number, lit up.
  rect(INNER.left, 228, innerW, 48, COLORS.board);
  rect(INNER.left, 272, innerW, 4, COLORS.accent);
  text({ text: `SCORDLE · ${modeName} ${label}`, x: mid, y: 264, font: "pixel", size: 26, color: COLORS.accent, align: "center" });

  // The logo, as on the home page: "SCOR" in white, "DLE" in the accent color.
  const logoSplit = mid + 30;
  text({ text: "SCOR", x: logoSplit, y: 400, font: "display", size: 120, color: COLORS.white, align: "right" });
  text({ text: "DLE", x: logoSplit, y: 400, font: "display", size: 120, color: COLORS.accent, align: "left" });

  // Today's match: the competition, then a scoreboard of the two teams with
  // "VS" where the score would be (no score: that would spoil the game).
  text({ text: competition, x: mid, y: 452, font: "pixel", size: 22, color: COLORS.muted, align: "center" });
  const board = { y: 478, h: 104, vsW: 96 };
  const boxW = (innerW - 80 - board.vsW) / 2;
  const homeX = INNER.left + 40;
  const vsX = homeX + boxW;
  const awayX = vsX + board.vsW;
  for (const [team, x] of [
    [home, homeX],
    [away, awayX],
  ] as const) {
    rect(x, board.y, boxW, board.h, team.colors.primary);
    rect(x, board.y + board.h - 10, boxW, 10, team.colors.secondary);
    const name = team.name.toUpperCase();
    text({
      text: name,
      x: x + boxW / 2,
      y: board.y + 68,
      font: "display",
      size: fitDisplaySize(name, boxW - 30, 50),
      color: textColorOn(team.colors.primary),
      align: "center",
    });
  }
  rect(vsX, board.y, board.vsW, board.h, COLORS.board);
  text({ text: "VS", x: vsX + board.vsW / 2, y: board.y + 66, font: "pixel", size: 30, color: COLORS.accent, align: "center" });

  // Your score, big and glowing.
  text({ text: "YOUR SCORE", x: mid, y: 660, font: "pixel", size: 28, color: COLORS.white, align: "center" });
  text({ text: String(total), x: mid, y: 860, font: "display", size: 210, color: COLORS.accent, align: "center", glow: COLORS.accent });
  text({ text: Math.abs(total) === 1 ? "PT" : "PTS", x: mid, y: 912, font: "pixel", size: 32, color: COLORS.white, align: "center" });

  // A used hint is on the card, so friends compare fairly: a solid yellow tag
  // (a bulb and "HINT USED") right of the big number, beside the score it changed.
  if (input.hintUsed) {
    const tag = { x: 722, y: 744, w: 290, h: 76 };
    rect(tag.x, tag.y, tag.w, tag.h, COLORS.hint);
    ops.push(...iconOps("bulb", tag.x + 16, tag.y + 16, 4, COLORS.night));
    text({ text: "HINT USED", x: tag.x + 72, y: tag.y + 50, font: "pixel", size: 22, color: COLORS.night, align: "left" });
  }

  // How your result guess went: a colored badge with a pixel icon.
  const badge = BADGE[result];
  const badgeW = 700;
  const badgeX = mid - badgeW / 2;
  rect(badgeX, 934, badgeW, 76, badge.bg);
  ops.push(...iconOps(badge.icon, badgeX + 40, 951, 6, badge.ink));
  text({ text: badge.text, x: mid + 26, y: 988, font: "pixel", size: 30, color: badge.ink, align: "center" });

  // Where to play.
  text({ text: `${input.past ? "PLAY AT" : "PLAY TODAY'S MATCH ·"} ${site.toUpperCase()}`, x: mid, y: 1046, font: "pixel", size: 16, color: COLORS.muted, align: "center" });

  // Scanlines over everything inside the frame, like an old arcade screen.
  for (let y = INNER.top; y < INNER.bottom; y += 6) rect(INNER.left, y, innerW, 2, COLORS.scanline);

  return ops;
}

/** "scordle-3.png" for Daily Game #3 (the label starts with "#3"). */
export function shareCardFileName(label: string, modeName = "DAILY"): string {
  const day = /#(\d+)/.exec(label)?.[1] ?? "result";
  // "scordle-3.png" for the Daily Game, as before; "scordle-israel-3.png" otherwise.
  const mode = modeName === "DAILY" ? "" : `${modeName.toLowerCase()}-`;
  return `scordle-${mode}${day}.png`;
}
