import { useMemo, useState } from "react";
import { modes, type ModeId } from "./data/modes";
import { dayFromQuery } from "./engine/daily";
import { Game } from "./ui/Game";
import { HomePage } from "./ui/HomePage";
import { browserStorage, loadGuess } from "./ui/savedGuess";
import { homeBoards, matchBoards, type BoardPanel } from "./ui/stadium/adBoards";
import type { CrowdPalette } from "./ui/stadium/crowd";
import { PitchBackground } from "./ui/stadium/PitchBackground";
import { StadiumBackground } from "./ui/stadium/StadiumBackground";
import { todayIn } from "./ui/today";

// Today in each mode, chosen once when the page loads (SPEC 2.1). If the page
// stays open past midnight, a reload picks up the next match.
const loadedAt = new Date();
// On `npm run dev` only, "?day=7" opens #7 of whichever mode you pick, for
// testing (even Israel mode before it starts). In the live site's build
// import.meta.env.DEV is false, so this is removed and players can't jump ahead.
const devDay = import.meta.env.DEV ? dayFromQuery(window.location.search) : null;
const today = {
  daily: todayIn(modes.daily, loadedAt, devDay),
  israel: todayIn(modes.israel, loadedAt, devDay),
};

/** A colorful mixed crowd for the home page. */
const HOME_CROWD: CrowdPalette = {
  kind: "mixed",
  colors: ["#e63946", "#ffd60a", "#1d4ed8", "#ffffff", "#16a34a", "#f97316", "#7c3aed", "#0ea5e9", "#111111"],
};

/** True if today's guess in this mode was already submitted (saved in the browser). */
const played = (id: ModeId) => loadGuess(browserStorage(), today[id].day, today[id].match, id) !== null;

export function App() {
  // The mode being played, or null for the home page.
  const [active, setActive] = useState<ModeId | null>(null);
  const goHome = () => setActive(null);

  // Home page: mixed crowd. Match screens: each half of the stand in one team's colors.
  // useMemo keeps the same object between renders, so the crowd isn't rebuilt on every click.
  const match = active ? today[active].match : null;
  const crowd = useMemo<CrowdPalette>(
    () => (match ? { kind: "split", home: match.homeTeam.colors, away: match.awayTeam.colors } : HOME_CROWD),
    [match],
  );
  const boards = useMemo<BoardPanel[]>(() => (match ? matchBoards(match) : homeBoards()), [match]);

  return (
    <>
      <PitchBackground />
      <StadiumBackground palette={crowd} boards={boards} />
      {active === null && (
        <HomePage
          daily={{ ...today.daily, played: played("daily"), onPlay: () => setActive("daily") }}
          israel={{
            ...today.israel,
            start: modes.israel.start,
            played: played("israel"),
            onPlay: () => setActive("israel"),
          }}
        />
      )}
      {/* Both games stay mounted, so a guess in progress survives a visit home. */}
      <Game mode={modes.daily} today={today.daily} loadedAt={loadedAt} active={active === "daily"} onHome={goHome} />
      {today.israel.started && (
        <Game
          mode={modes.israel}
          today={today.israel}
          loadedAt={loadedAt}
          active={active === "israel"}
          onHome={goHome}
        />
      )}
    </>
  );
}
