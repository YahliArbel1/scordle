// The game's daily modes: the Daily Game and Israel mode. Each has its own
// match list and start date; both pick today's match the same way
// (engine/daily.ts), so on any date everyone in a mode plays the same match.

import { DAILY_START } from "../engine/daily";
import type { Match } from "../engine/types";
import { ISRAEL_START, israelMatches } from "./israelMatches";
import { matches } from "./matches";

export type ModeId = "daily" | "israel";

export interface GameMode {
  id: ModeId;
  /** Shown before the day's label: "Scordle #3 · NOV 29", "Scordle Israel #1 · DEC 20". */
  title: string;
  /** On the share card's LED board: "SCORDLE · DAILY #3 · NOV 29". */
  cardName: string;
  /** The daily matches, in order (only `pool: "daily"` ones are played). */
  matches: Match[];
  /** The date of #1, "YYYY-MM-DD". */
  start: string;
}

export const modes: Record<ModeId, GameMode> = {
  daily: { id: "daily", title: "Scordle", cardName: "DAILY", matches, start: DAILY_START },
  israel: { id: "israel", title: "Scordle Israel", cardName: "ISRAEL", matches: israelMatches, start: ISRAEL_START },
};
