import { useEffect, useState } from "react";
import type { GameMode } from "../data/modes";
import { matchDifficulty } from "../engine/difficulty";
import { hintCost } from "../engine/hint";
import type { GoalGuess, Guess, Score } from "../engine/types";
import { resizeGoalGuesses } from "./goalGuesses";
import { GoalsScreen } from "./GoalsScreen";
import { HintBox } from "./HintBox";
import { MatchAnimation } from "./MatchAnimation";
import { MatchIntro } from "./MatchIntro";
import { buildResults, type ResultsView } from "./results";
import { ResultsScreen } from "./ResultsScreen";
import { browserStorage, loadGuess, loadHintUsed, saveGuess, saveHintUsed } from "./savedGuess";
import { ScoreGuessScreen } from "./ScoreGuessScreen";
import type { Today } from "./today";

export type GameScreen = "intro" | "guess-score" | "guess-goals" | "animation" | "results";

interface GameProps {
  mode: GameMode;
  today: Today;
  /** When the game was loaded, for the hint's price (the match's age counts). */
  loadedAt: Date;
  /** false while the home page is showing: the game keeps its state but draws nothing. */
  active: boolean;
  onHome: () => void;
}

/**
 * One day's game in one mode: the intro, the guess, the replay and the
 * results. Its guess and hint are saved under the mode's own keys
 * (savedGuess.ts), so the Daily Game and Israel mode never mix.
 */
export function Game({ mode, today, loadedAt, active, onHome }: GameProps) {
  const { day, match, label } = today;
  // Once submitted, the game opens the results instead of a new guess.
  const [results, setResults] = useState<ResultsView | null>(() => {
    const saved = loadGuess(browserStorage(), day, match, mode.id);
    return saved ? buildResults(match, saved) : null;
  });
  const [screen, setScreen] = useState<GameScreen>(results ? "results" : "intro");
  const [score, setScore] = useState<Score>({ home: 0, away: 0 });
  const [goals, setGoals] = useState<GoalGuess[]>([]);
  // Counts how many times the animation has started; a new number restarts it from 0'.
  const [animationRun, setAnimationRun] = useState(0);

  // Opening the game from the home page: the results if already played.
  useEffect(() => {
    if (active && results && screen !== "animation") setScreen("results");
    // Only when the game is opened (active changes), not on every screen change.
  }, [active]);

  // Every new screen starts at the top, except the animation, which scrolls
  // itself (a laptop window may need it lower; MatchAnimation.tsx). (Braces
  // matter: an effect may only return a cleanup function, so it must not
  // return scrollTo's result.)
  useEffect(() => {
    if (active && screen !== "animation") window.scrollTo(0, 0);
  }, [active, screen]);

  // The hint's price for today's match, from its difficulty (engine/difficulty.ts).
  const todaysHintCost = hintCost(matchDifficulty(match, loadedAt));
  // The hint: revealed once, saved straight away so a reload can't undo its cost.
  const [hintUsed, setHintUsed] = useState(() => loadHintUsed(browserStorage(), day, mode.id));
  const revealHint = () => {
    saveHintUsed(browserStorage(), day, mode.id);
    setHintUsed(true);
  };

  if (!active) return null;

  // One goal card per guessed goal; changing the score keeps scorers already chosen.
  const changeScore = (next: Score) => {
    setScore(next);
    setGoals((current) => resizeGoalGuesses(current, next));
  };

  const hintBox = match.hint ? (
    <HintBox hint={match.hint} cost={todaysHintCost} used={hintUsed} onReveal={revealHint} />
  ) : undefined;

  const submit = () => {
    // The guess keeps the price the player was shown, so that is what they pay.
    const guess: Guess = { matchId: match.id, score, goals, ...(hintUsed && { hintCost: todaysHintCost }) };
    // If the browser blocks saving, the game still works; only a reload forgets the guess.
    saveGuess(browserStorage(), day, guess, mode.id);
    setResults(buildResults(match, guess));
    // The match replay first, then the results (SPEC 4).
    setScreen("animation");
  };

  if (screen === "animation" && results) {
    // key: a new run re-mounts the animation, so it starts again from 0'.
    return <MatchAnimation key={animationRun} match={match} view={results} onDone={() => setScreen("results")} />;
  }
  if (screen === "results" && results) {
    return (
      <ResultsScreen
        match={match}
        view={results}
        day={day}
        label={label}
        mode={mode}
        onHome={onHome}
        onReplay={() => {
          setAnimationRun((n) => n + 1);
          setScreen("animation");
        }}
      />
    );
  }
  if (screen === "guess-score") {
    return (
      <ScoreGuessScreen
        match={match}
        score={score}
        onChange={changeScore}
        onBack={() => setScreen("intro")}
        onNext={() => setScreen("guess-goals")}
        hint={hintBox}
      />
    );
  }
  if (screen === "guess-goals") {
    return (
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
  }
  return <MatchIntro match={match} onBack={onHome} onStart={() => setScreen("guess-score")} />;
}
