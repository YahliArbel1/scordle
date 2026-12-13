import { useMemo, useState } from "react";
import { modes, type ModeId } from "./data/modes";
import { dayFromQuery } from "./engine/daily";
import { archiveEntries } from "./ui/archive";
import { ArchiveScreen } from "./ui/ArchiveScreen";
import { Game } from "./ui/Game";
import { HomePage } from "./ui/HomePage";
import { openedAsApp } from "./ui/splash";
import { streakIn } from "./ui/streak";
import { SplashScreen } from "./ui/SplashScreen";
import { browserStorage, loadGuess } from "./ui/savedGuess";
import { homeBoards, matchBoards, type BoardPanel } from "./ui/stadium/adBoards";
import type { CrowdPalette } from "./ui/stadium/crowd";
import { PitchBackground } from "./ui/stadium/PitchBackground";
import { StadiumBackground } from "./ui/stadium/StadiumBackground";
import { dayIn, todayIn } from "./ui/today";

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

/** True if this day's guess in this mode was already submitted (saved in the browser). */
const played = (id: ModeId, day: number) =>
  loadGuess(browserStorage(), day, dayIn(modes[id], day).match, id) !== null;

/**
 * What the page shows:
 * home    - the home page
 * today   - today's game in a mode
 * archive - the archive, on a mode's tab
 * past    - a past day from the archive; replay = playing a played day again
 *           (run counts "Play again" presses, so each one starts fresh)
 */
type View =
  | { kind: "home" }
  | { kind: "today"; mode: ModeId }
  | { kind: "archive"; mode: ModeId }
  | { kind: "past"; mode: ModeId; day: number; replay: boolean; run: number };

export function App() {
  const [view, setView] = useState<View>({ kind: "home" });
  const goHome = () => setView({ kind: "home" });
  const goArchive = (mode: ModeId) => setView({ kind: "archive", mode });
  const openPast = (mode: ModeId, day: number) => setView({ kind: "past", mode, day, replay: false, run: 0 });
  const playAgain = (mode: ModeId, day: number) =>
    setView((v) => ({ kind: "past", mode, day, replay: true, run: v.kind === "past" ? v.run + 1 : 0 }));

  // Home page and archive: mixed crowd. Match screens: each half of the stand in one team's colors.
  // useMemo keeps the same object between renders, so the crowd isn't rebuilt on every click.
  const match =
    view.kind === "today" ? today[view.mode].match : view.kind === "past" ? dayIn(modes[view.mode], view.day).match : null;
  const crowd = useMemo<CrowdPalette>(
    () => (match ? { kind: "split", home: match.homeTeam.colors, away: match.awayTeam.colors } : HOME_CROWD),
    [match],
  );
  const boards = useMemo<BoardPanel[]>(() => (match ? matchBoards(match) : homeBoards()), [match]);

  // Opened from the phone's home screen: a short opening screen first (ui/splash.ts).
  const [splash] = useState(() => openedAsApp((query) => window.matchMedia(query), window.navigator as { standalone?: boolean }));

  return (
    <>
      {splash && <SplashScreen />}
      <PitchBackground />
      <StadiumBackground palette={crowd} boards={boards} />
      {view.kind === "home" && (
        <HomePage
          daily={{
            ...today.daily,
            played: played("daily", today.daily.day),
            streak: streakIn(modes.daily, today.daily.day, browserStorage()).current,
            onPlay: () => setView({ kind: "today", mode: "daily" }),
          }}
          israel={{
            ...today.israel,
            start: modes.israel.start,
            played: played("israel", today.israel.day),
            streak: today.israel.started ? streakIn(modes.israel, today.israel.day, browserStorage()).current : 0,
            onPlay: () => setView({ kind: "today", mode: "israel" }),
          }}
          onArchive={() => goArchive("daily")}
        />
      )}
      {view.kind === "archive" && (
        <ArchiveScreen
          tab={view.mode}
          onTab={goArchive}
          entries={archiveEntries(modes[view.mode], loadedAt, browserStorage())}
          onOpen={(day) => openPast(view.mode, day)}
          onHome={goHome}
        />
      )}
      {view.kind === "past" && (
        <Game
          // A new key for each day and each replay: the game starts fresh.
          key={`${view.mode}-${view.day}-${view.replay ? `replay-${view.run}` : "first"}`}
          mode={modes[view.mode]}
          today={dayIn(modes[view.mode], view.day)}
          context={view.replay ? "replay" : "archive"}
          loadedAt={loadedAt}
          active
          onHome={goHome}
          onArchive={() => goArchive(view.mode)}
          onPlayAgain={() => playAgain(view.mode, view.day)}
        />
      )}
      {/* Today's games stay mounted, so a guess in progress survives a visit home. */}
      <Game
        mode={modes.daily}
        today={today.daily}
        loadedAt={loadedAt}
        active={view.kind === "today" && view.mode === "daily"}
        onHome={goHome}
        onArchive={() => goArchive("daily")}
      />
      {today.israel.started && (
        <Game
          mode={modes.israel}
          today={today.israel}
          loadedAt={loadedAt}
          active={view.kind === "today" && view.mode === "israel"}
          onHome={goHome}
          onArchive={() => goArchive("israel")}
        />
      )}
    </>
  );
}
