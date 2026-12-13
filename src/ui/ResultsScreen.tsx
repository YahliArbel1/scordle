import { useRef, useState } from "react";
import { competitions } from "../data/competitions";
import { modes, type GameMode } from "../data/modes";
import type { Match } from "../engine/types";
import { NextDaily } from "./NextDaily";
import { browserStorage } from "./savedGuess";
import { streakIn } from "./streak";
import { copyLink, saveCard, sendCard, shareCaption, type ShareOutcome, type ShareTarget } from "./share";
import { cardToFile, ShareCard } from "./ShareCard";
import { shareCardFileName, type CardInput } from "./shareCardLayout";
import { endLabel, scoringRules, shootoutText, type FieldResult, type GoalCard, type ResultsView, type TeamResults } from "./results";
import { colorVars, CompetitionBar, LegalNote, PixelIcon } from "./shared";
import { track } from "../analytics";

/**
 * Where the result comes from: today's game, a past day played from the
 * archive (saved, can be shared), or a replay of a day already played (not
 * saved, can't be shared: the player knew the answers).
 */
export type ResultsContext = "today" | "archive" | "replay";

interface ResultsScreenProps {
  match: Match;
  view: ResultsView;
  /** Today's day number, for the countdown to the next match. */
  day: number;
  /** Today's Daily Game label, e.g. "#1 · NOV 27". */
  label: string;
  /** Which mode this result is from (the Daily Game if left out). */
  mode?: GameMode;
  context?: ResultsContext;
  onHome: () => void;
  /** Opens the archive on this mode's tab. */
  onArchive?: () => void;
  /** Plays this day again as a replay (shown for archive and replay results). */
  onPlayAgain?: () => void;
  /** Plays the match animation again from the start. */
  onReplay: () => void;
}

/** "5-day streak" and "Longest streak: 12" under today's results (streak.ts). */
function StreakLine({ mode, day }: { mode: GameMode; day: number }) {
  const { current, best } = streakIn(mode, day, browserStorage());
  if (current === 0) return null;
  return (
    <div className="streak-line">
      <p className="streak-now pixel">
        <PixelIcon name="flame" /> {current}-day streak
      </p>
      <p className="streak-best pixel">Longest streak: {best}</p>
    </div>
  );
}

/** ✓ +3 for a hit, ✗ for a miss, – when there was nothing to guess. */
function Mark({ field }: { field: FieldResult }) {
  if (field.status === "hit") {
    return (
      <span className="mark hit">
        <span aria-label="Correct">✓</span> +{field.points}
      </span>
    );
  }
  if (field.status === "miss") return <span className="mark miss" aria-label="Wrong">✗</span>;
  return <span className="mark none">–</span>;
}

/** One real goal: real against your guess, field by field. */
function GoalResultCard({ card }: { card: GoalCard }) {
  const rows = [
    { label: "Scorer", field: card.scorer },
    { label: "Assist", field: card.assist },
    { label: "Minute", field: card.minuteField },
  ];

  return (
    <li className={`result-card outcome-${card.outcome}${card.badge ? ` ${card.badge}` : ""}`}>
      <div className="result-card-header">
        <span className="pixel">
          {card.minute}
          {card.ownGoal && <span className="og-tag">OG</span>}
        </span>
        {card.badge === "full-house" && (
          <span className="badge-full-house pixel">
            <PixelIcon name="star" /> Full house!
          </span>
        )}
        {card.badge === "pair" && (
          <span className="badge-pair pixel">
            <PixelIcon name="diamond" /> Pair
          </span>
        )}
        {/* You knew of the goal but got it all wrong, or didn't know about it at all. */}
        {card.outcome === "wrong" && (
          <span className="badge-wrong pixel">
            <PixelIcon name="cross" /> All wrong
          </span>
        )}
        {card.outcome === "missed" && <span className="badge-missed pixel">Missed goal</span>}
        <span className="result-card-points">+{card.points}</span>
      </div>

      {card.guessed ? (
        <table className="compare">
          <thead>
            <tr>
              <th scope="col" />
              <th scope="col" className="pixel">Real</th>
              <th scope="col" className="pixel">You</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {rows.map(({ label, field }) => (
              <tr key={label} className={field.status}>
                <th scope="row" className="pixel">{label}</th>
                <td>{field.real ?? "–"}</td>
                <td>{field.guess ?? "–"}</td>
                <td>
                  <Mark field={field} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="not-guessed-text">
          <strong>{card.scorer.real}</strong>
          {card.assist.real && <> · assist {card.assist.real}</>}
          <br />
          You didn't know about this goal.
        </p>
      )}
    </li>
  );
}

function TeamHalf({ team }: { team: TeamResults }) {
  return (
    <section className="half" style={colorVars(team.colors)}>
      <header className="half-header">
        <span className="half-team">{team.name}</span>
        <span className="half-count pixel">+{team.points}</span>
      </header>
      <p className="half-summary pixel">
        {team.realGoals} {team.realGoals === 1 ? "goal" : "goals"} · you guessed {team.guessedGoals}
      </p>

      {team.cards.length === 0 && team.missed.length === 0 ? (
        <p className="half-empty">No goals</p>
      ) : (
        <ol className="goal-list">
          {team.cards.map((card, i) => (
            <GoalResultCard key={i} card={card} />
          ))}
          {team.missed.map((m, i) => (
            <li key={`missed-${i}`} className="result-card missed">
              <div className="result-card-header">
                <span className="pixel">{m.minute ?? "–"}</span>
                <span className="result-card-points">0</span>
              </div>
              <p className="not-guessed-text">
                Your guess: <strong>{m.scorerName ?? "no scorer chosen"}</strong>
                <br />
                No such goal in the match.
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

/** What to tell the player after Send, Save or Copy link (nothing when the share menu handled it). */
const SHARE_MESSAGE: Record<ShareOutcome | "link-copied", string | null> = {
  shared: null,
  cancelled: null,
  copied: "Image copied! Paste it to your friends.",
  "link-copied": "Link copied!",
  saved: "Image saved.",
  failed: "Couldn't share from this browser. Try again.",
};

/**
 * Puts a PNG on the clipboard, so it can be pasted into a chat, with the
 * caption as plain text in the same item: the app you paste into picks the
 * format it wants (most chats take the image).
 */
async function copyImageToClipboard(file: File, caption: string) {
  if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) throw new Error("no image clipboard");
  const text = new Blob([caption], { type: "text/plain" });
  await navigator.clipboard.write([new ClipboardItem({ [file.type]: file, "text/plain": text })]);
}

/** Downloads a file: a temporary link with a file name, clicked once. */
function downloadFile(file: File) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Sharing today's result without spoilers (share.ts, shareCardLayout.ts).
 * A Share button opens a window (the browser's <dialog>, which handles focus
 * and the Escape key) with the result card, Send (the image: the phone's
 * share menu, or copied on a computer), Save and Close.
 */
function ShareSection({
  match,
  day,
  label,
  mode,
  view,
  past,
}: {
  match: Match;
  /** The day (0 = #1), for analytics. */
  day: number;
  label: string;
  mode: GameMode;
  view: ResultsView;
  /** A past day from the archive: the card doesn't say "today's match". */
  past: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  // Where friends can play, shown on the card: e.g. "yahliarbel1.github.io/scordle"
  const site = `${window.location.host}${import.meta.env.BASE_URL}`.replace(/\/$/, "");
  const competition = competitions[match.competitionId]?.name ?? match.competition;
  const card: CardInput = {
    label,
    modeName: mode.cardName,
    total: view.total,
    result: view.result.kind,
    site,
    home: match.homeTeam,
    away: match.awayTeam,
    competition: `${competition} · ${match.date.slice(0, 4)}`.toUpperCase(),
    hintUsed: view.summary.hint !== 0,
    past,
  };

  const show = () => {
    setMessage(null);
    setOpen(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  // The share menu only on touch screens (phones, tablets); on a computer,
  // Windows' or macOS' share window is clumsy, so we copy the image instead.
  const target = (): ShareTarget => {
    const touch = window.matchMedia("(pointer: coarse)").matches;
    return {
      share: touch && navigator.share ? (data) => navigator.share(data) : undefined,
      canShare: navigator.canShare ? (data) => navigator.canShare(data) : undefined,
      copyImage: copyImageToClipboard,
      copyText: (text) => navigator.clipboard.writeText(text),
      download: downloadFile,
    };
  };
  // Where friends can play, e.g. https://yahliarbel1.github.io/scordle/
  const siteUrl = `${window.location.origin}${import.meta.env.BASE_URL}`;
  const cardFile = async () => (canvas.current ? cardToFile(canvas.current, shareCardFileName(label, mode.cardName)) : null);

  // Analytics (src/analytics.ts): which button was used; never a replay (no Share there).
  const report = (how: "send" | "save" | "link") => track({ name: "share", mode: mode.id, number: day + 1, how });

  const share = async () => {
    report("send");
    const file = await cardFile();
    // A clickable link to the site goes with the image as its caption.
    setMessage(SHARE_MESSAGE[file ? await sendCard(file, shareCaption(siteUrl), target()) : "failed"]);
  };
  const copySiteLink = async () => {
    report("link");
    setMessage(SHARE_MESSAGE[await copyLink(siteUrl, target())]);
  };
  const save = async () => {
    report("save");
    const file = await cardFile();
    setMessage(SHARE_MESSAGE[file ? saveCard(file, target()) : "failed"]);
  };

  return (
    <>
      <button type="button" className="arcade-btn primary share-open" onClick={show}>
        <span className="mode-title">Share</span>
        <span className="mode-text">Challenge your friends. No spoilers.</span>
      </button>

      <dialog ref={dialog} className="share-dialog" aria-label="Share your result" onClose={() => setOpen(false)}>
        {/* The card is only drawn while the window is open. */}
        {open && <ShareCard input={card} onReady={(c) => (canvas.current = c)} />}
        <div className="share-buttons">
          <button type="button" className="arcade-btn primary share-btn" onClick={share}>
            <span className="mode-title">Send</span>
          </button>
          <button type="button" className="arcade-btn secondary share-btn" onClick={save}>
            <span className="mode-title">Save</span>
          </button>
        </div>
        <p className="share-message pixel" aria-live="polite">
          {message}
        </p>
        {/* Most chats only take the image when it's pasted: this sends the link too. */}
        <div className="share-links">
          <button type="button" className="share-close pixel" onClick={copySiteLink}>
            Copy link
          </button>
          <button type="button" className="share-close pixel" onClick={close}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}

export function ResultsScreen({
  match,
  view,
  day,
  label,
  mode = modes.daily,
  context = "today",
  onHome,
  onArchive,
  onPlayAgain,
  onReplay,
}: ResultsScreenProps) {
  const { summary } = view;
  const shootout = shootoutText(match);

  return (
    <main className="screen results">
      <p className="daily-label pixel">
        {mode.title} {label}
        {context === "replay" && <span className="replay-tag"> · Replay</span>}
      </p>
      <CompetitionBar match={match} />

      <p className="full-time pixel">{endLabel(match)}</p>
      <div className="final-board">
        <span className="board-team" style={colorVars(match.homeTeam.colors)}>
          {match.homeTeam.name}
        </span>
        <span className="board-score">
          {view.actual.home}–{view.actual.away}
        </span>
        <span className="board-team" style={colorVars(match.awayTeam.colors)}>
          {match.awayTeam.name}
        </span>
      </div>
      {shootout && <p className="shootout-note pixel">{shootout}</p>}
      {/* The result verdict, right under the score so it can't be missed. */}
      <div className={`verdict ${view.result.kind}`}>
        <span className="verdict-guess pixel">
          Your guess {view.guessed.home}–{view.guessed.away}
        </span>
        <span className="verdict-label">{view.resultLabel}</span>
        <span className="verdict-points">+{view.result.points}</span>
      </div>

      {/* Your total out of the most this match could give (shown only now: before
          the guess it would tell how many goals there were). */}
      <div className="total-points">
        <span className="total-number">{view.total}</span>
        <span className="total-max">/ {view.max.total}</span>
        <span className="total-label pixel">pts</span>
      </div>

      <ul className="summary">
        {/* What you got / what was possible, per category. */}
        <li>
          <span className="pixel">Result</span> +{summary.result}
          <span className="summary-max">/ {view.max.result}</span>
        </li>
        <li>
          <span className="pixel">Scorers</span> +{summary.scorers}
          <span className="summary-max">/ {view.max.scorers}</span>
        </li>
        <li>
          <span className="pixel">Assists</span> +{summary.assists}
          <span className="summary-max">/ {view.max.assists}</span>
        </li>
        <li>
          <span className="pixel">Minutes</span> +{summary.minutes}
          <span className="summary-max">/ {view.max.minutes}</span>
        </li>
        {summary.hint !== 0 && (
          <li className="summary-hint">
            <span className="pixel hint-title">
              <PixelIcon name="bulb" /> Hint
            </span>{" "}
            -{-summary.hint}
          </li>
        )}
      </ul>

      {/* Closed until tapped: the rules behind the numbers above. */}
      <details className="scoring-rules">
        <summary className="pixel">How scoring works</summary>
        <table>
          <tbody>
            {scoringRules().map((rule) => (
              <tr key={rule.what}>
                <td>{rule.what}</td>
                <td className="rule-points">{rule.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rules-note">The assist and the minute count only when you got the scorer right.</p>
      </details>

      {/* The page reads top to bottom: the result, your points and where they
          came from, what to do now, then the goal-by-goal details. Share is the
          main action; Watch again sits next to it, smaller. */}
      {/* A replay can't be shared: the player knew the answers. */}
      <div className={context === "replay" ? "results-actions no-share" : "results-actions"}>
        {context !== "replay" && (
          <ShareSection match={match} day={day} label={label} mode={mode} view={view} past={context === "archive"} />
        )}
        <button type="button" className="arcade-btn secondary replay-btn" onClick={onReplay}>
          <span className="mode-title">Watch again</span>
          <span className="mode-text">From kick-off</span>
        </button>
      </div>

      {/* After guessing, the hint is no longer a hint: it's what the match is remembered for. */}
      {match.hint && (
        <aside className="remembered">
          <p className="hint-label pixel">
            <span>Remembered for</span>
            {/* The price only for a player who paid it. */}
            {summary.hint !== 0 && <span className="hint-price">-{-summary.hint} pts</span>}
          </p>
          <p className="hint-text">{match.hint}</p>
        </aside>
      )}

      <div className="halves">
        {view.teams.map((team) => (
          <TeamHalf key={team.side} team={team} />
        ))}
      </div>

      {context === "today" ? (
        <>
          {/* The end of the page: the streak, when the next match comes, and more to play. */}
          <StreakLine mode={mode} day={day} />
          <NextDaily day={day} start={mode.start} />
          {onArchive && (
            <button type="button" className="archive-link pixel" onClick={onArchive}>
              <PixelIcon name="play" /> Play past days
            </button>
          )}
          <button type="button" className="arcade-btn secondary next-btn" onClick={onHome}>
            <span className="mode-title">Back to home</span>
          </button>
        </>
      ) : (
        <div className="archive-actions">
          {onPlayAgain && (
            <button type="button" className="arcade-btn secondary" onClick={onPlayAgain}>
              <span className="mode-title">Play again</span>
              <span className="mode-text">Your first score stays</span>
            </button>
          )}
          <button type="button" className="arcade-btn secondary" onClick={onArchive}>
            <span className="mode-title">Back to archive</span>
          </button>
        </div>
      )}

      <LegalNote />
    </main>
  );
}
