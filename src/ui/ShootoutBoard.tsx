// The penalty shootout board, as on TV: one row laid out like the score
// board above it, so each team's circles sit under its name, with the
// shootout score in the middle. A circle per kick: green ✓ in, red ✗ saved
// or missed, empty still to come. Shows the first `taken` kicks of
// match.penalties.kicks.

import type { Match } from "../engine/types";
import { kickSlots } from "./results";

interface ShootoutBoardProps {
  match: Match;
  /** How many kicks (in the order taken) have their result showing. */
  taken: number;
}

const LABEL = { scored: "Scored", saved: "Saved", missed: "Missed" } as const;

export function ShootoutBoard({ match, taken }: ShootoutBoardProps) {
  const kicks = match.penalties?.kicks ?? [];
  const slots = { home: kickSlots(kicks, "home", taken), away: kickSlots(kicks, "away", taken) };
  const goals = (side: "home" | "away") => slots[side].filter((r) => r === "scored").length;
  const dots = (side: "home" | "away") => (
    <span
      className={`shootout-kicks ${side}`}
      aria-label={`${side === "home" ? match.homeTeam.name : match.awayTeam.name} kicks`}
    >
      {slots[side].map((result, i) => (
        <span
          key={i}
          className={`kick-dot${result === null ? "" : result === "scored" ? " in" : " out"}`}
          aria-label={result === null ? "Not taken yet" : LABEL[result]}
        >
          {result === null ? "" : result === "scored" ? "✓" : "✗"}
        </span>
      ))}
    </span>
  );

  return (
    <div className="shootout-board" role="group" aria-label="Penalty shootout">
      {dots("home")}
      <span className="shootout-score">
        {goals("home")}–{goals("away")}
      </span>
      {dots("away")}
    </div>
  );
}
