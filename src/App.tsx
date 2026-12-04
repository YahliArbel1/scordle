import { useEffect, useMemo, useState } from "react";
import { matches } from "./data/matches";
import { dailyMatchForDay, dayFromQuery, getDayNumber } from "./engine/daily";
import { matchDifficulty } from "./engine/difficulty";
import { hintCost } from "./engine/hint";
import type { GoalGuess, Guess, Score } from "./engine/types";
import { dailyLabel } from "./ui/dailyText";
import { resizeGoalGuesses } from "./ui/goalGuesses";
import { GoalsScreen } from "./ui/GoalsScreen";
import { HintBox } from "./ui/HintBox";
import { HomePage } from "./ui/HomePage";
import { MatchAnimation } from "./ui/MatchAnimation";
import { MatchIntro } from "./ui/MatchIntro";
import { buildResults, type ResultsView } from "./ui/results";
import { ResultsScreen } from "./ui/ResultsScreen";
import { browserStorage, loadGuess, loadHintUsed, saveGuess, saveHintUsed } from "./ui/savedGuess";
import { ScoreGuessScreen } from "./ui/ScoreGuessScreen";
import { homeBoards, matchBoards, type BoardPanel } from "./ui/stadium/adBoards";
import type { CrowdPalette } from "./ui/stadium/crowd";
import { PitchBackground } from "./ui/stadium/PitchBackground";
import { StadiumBackground } from "./ui/stadium/StadiumBackground";

type Screen = "home" | "intro" | "guess-score" | "guess-goals" | "animation" | "results";

// Today's Daily Game, chosen once when the page loads (SPEC 2.1). If the page
// stays open past midnight, a reload picks up the next match.
const loadedAt = new Date();
// On `npm run dev` only, "?day=7" opens Daily Game #7 for testing. In the
// live site's build import.meta.env.DEV is false, so this is removed and
// players can't jump ahead.
const devDay = import.meta.env.DEV ? dayFromQuery(window.location.search) : null;
const day = devDay ?? getDayNumber(loadedAt);
const match = dailyMatchForDay(matches, day);
const label = dailyLabel(day);
// The hint's price for today's match, from its difficulty (engine/difficulty.ts).
const todaysHintCost = hintCost(matchDifficulty(match, loadedAt));

/** A colorful mixed crowd for the home page. */
const HOME_CROWD: CrowdPalette = {
  kind: "mixed",
  colors: ["#e63946", "#ffd60a", "#1d4ed8", "#ffffff", "#16a34a", "#f97316", "#7c3aed", "#0ea5e9", "#111111"],
};

export function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [score, setScore] = useState<Score>({ home: 0, away: 0 });
  const [goals, setGoals] = useState<GoalGuess[]>([]);
  // Counts how many times the animation has started; a new number restarts it from 0'.
  const [animationRun, setAnimationRun] = useState(0);
  // Set once the guess is submitted; after that the guess can't change (SPEC 3, step 6).
  // A guess saved earlier today is loaded back, so a reload shows the results again.
  const [results, setResults] = useState<ResultsView | null>(() => {
    const saved = loadGuess(browserStorage(), day, match);
    return saved ? buildResults(match, saved) : null;
  });

  // Every new screen starts at the top, except the animation, which scrolls
  // itself (a laptop window may need it lower; MatchAnimation.tsx). (Braces
  // matter: an effect may only return a cleanup function, so it must not
  // return scrollTo's result.)
  useEffect(() => {
    if (screen !== "animation") window.scrollTo(0, 0);
  }, [screen]);

  // One goal card per guessed goal; changing the score keeps scorers already chosen.
  const changeScore = (next: Score) => {
    setScore(next);
    setGoals((current) => resizeGoalGuesses(current, next));
  };

  // The hint: revealed once, saved straight away so a reload can't undo its cost.
  const [hintUsed, setHintUsed] = useState(() => loadHintUsed(browserStorage(), day));
  const revealHint = () => {
    saveHintUsed(browserStorage(), day);
    setHintUsed(true);
  };
  const hintBox = match.hint ? (
    <HintBox hint={match.hint} cost={todaysHintCost} used={hintUsed} onReveal={revealHint} />
  ) : undefined;

  const submit = () => {
    // The guess keeps the price the player was shown, so that is what they pay.
    const guess: Guess = { matchId: match.id, score, goals, ...(hintUsed && { hintCost: todaysHintCost }) };
    // If the browser blocks saving, the game still works; only a reload forgets the guess.
    saveGuess(browserStorage(), day, guess);
    setResults(buildResults(match, guess));
    // The match replay first, then the results (SPEC 4).
    setScreen("animation");
  };

  // Home page: mixed crowd. Match screens: each half of the stand in one team's colors.
  // useMemo keeps the same object between renders, so the crowd isn't rebuilt on every click.
  const isHome = screen === "home";
  const crowd = useMemo<CrowdPalette>(
    () =>
      isHome
        ? HOME_CROWD
        : { kind: "split", home: match.homeTeam.colors, away: match.awayTeam.colors },
    [isHome],
  );
  const boards = useMemo<BoardPanel[]>(() => (isHome ? homeBoards() : matchBoards(match)), [isHome]);

  let content;
  if (screen === "animation" && results) {
    // key: a new run re-mounts the animation, so it starts again from 0'.
    content = (
      <MatchAnimation key={animationRun} match={match} view={results} onDone={() => setScreen("results")} />
    );
  } else if (screen === "results" && results) {
    content = (
      <ResultsScreen
        match={match}
        view={results}
        day={day}
        label={label}
        onHome={() => setScreen("home")}
        onReplay={() => {
          setAnimationRun((n) => n + 1);
          setScreen("animation");
        }}
      />
    );
  } else if (screen === "intro") {
    content = (
      <MatchIntro
        match={match}
        onBack={() => setScreen("home")}
        onStart={() => setScreen("guess-score")}
      />
    );
  } else if (screen === "guess-score") {
    content = (
      <ScoreGuessScreen
        match={match}
        score={score}
        onChange={changeScore}
        onBack={() => setScreen("intro")}
        onNext={() => setScreen("guess-goals")}
        hint={hintBox}
      />
    );
  } else if (screen === "guess-goals") {
    content = (
      <GoalsScreen
        match={match}
        score={score}
        goals={goals}
        onChange={setGoals}
        onBack={() => setScreen("guess-score")}
        onSubmit={submit}
        hint={hintBox}
      />
    );
  } else {
    // Once submitted, the Daily Game opens the results instead of a new guess.
    content = (
      <HomePage
        label={label}
        played={results !== null}
        onPlayDaily={() => setScreen(results ? "results" : "intro")}
      />
    );
  }

  return (
    <>
      <PitchBackground />
      <StadiumBackground palette={crowd} boards={boards} />
      {content}
    </>
  );
}
