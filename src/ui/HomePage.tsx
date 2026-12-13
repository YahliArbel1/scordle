import { dateLabel } from "./dailyText";
import { InstallLink } from "./InstallLink";
import { LegalNote, PixelIcon } from "./shared";

interface ModeCardProps {
  /** Today's label in this mode, e.g. "#1 · NOV 27". */
  label: string;
  /** true once today's guess is submitted: the button then opens the results. */
  played: boolean;
  /** Days in a row played on their day (streak.ts); 0 shows nothing. */
  streak: number;
  onPlay: () => void;
}

interface HomePageProps {
  daily: ModeCardProps;
  israel: ModeCardProps & {
    /** false before the start date: the card says "Coming soon" and can't be pressed. */
    started: boolean;
    /** The start date, "2026-12-20". */
    start: string;
  };
  /** Opens the archive: every past day of both games. */
  onArchive: () => void;
}

/** A flame and the streak in the card's top right corner (nothing for 0). */
function StreakBadge({ days }: { days: number }) {
  if (days === 0) return null;
  return (
    <span className="streak-badge pixel" aria-label={`Streak: ${days} ${days === 1 ? "day" : "days"} in a row`}>
      <PixelIcon name="flame" /> {days}
    </span>
  );
}

/** "Kick off" or "See your results", with the arrow. */
function Cta({ played }: { played: boolean }) {
  return (
    <span className="cta pixel">
      {played ? "See your results" : "Kick off"} <PixelIcon name="play" />
    </span>
  );
}

export function HomePage({ daily, israel, onArchive }: HomePageProps) {
  return (
    <main className="screen home">
      <header className="hero">
        <p className="kicker pixel">
          <PixelIcon name="play" /> Matchday
        </p>
        <h1 className="logo">
          Scor<span>dle</span>
        </h1>
        <p className="tagline">
          Real matches from football history. Guess the score, the scorers, the assists and the
          minutes.
        </p>
      </header>

      <div className="modes">
        <button type="button" className="arcade-btn primary" onClick={daily.onPlay}>
          <span className="tag live pixel">
            <PixelIcon name="dot" /> Today {daily.label}
          </span>
          <span className="mode-title">Daily Game</span>
          <span className="mode-text">One match a day. Same for everyone.</span>
          <Cta played={daily.played} />
          <StreakBadge days={daily.streak} />
        </button>

        {israel.started ? (
          <button type="button" className="arcade-btn israel" onClick={israel.onPlay}>
            <span className="tag live pixel">
              <PixelIcon name="dot" /> Today {israel.label}
            </span>
            <span className="mode-title">Israeli Daily Game</span>
            <span className="mode-text">Israeli football's biggest nights.</span>
            <Cta played={israel.played} />
            <StreakBadge days={israel.streak} />
          </button>
        ) : (
          <button type="button" className="arcade-btn israel" disabled>
            <span className="tag pixel">Coming soon · {dateLabel(israel.start)}</span>
            <span className="mode-title">Israeli Daily Game</span>
            <span className="mode-text">Israeli football's biggest nights.</span>
          </button>
        )}
      </div>

      {/* Archive and (on phones) Install, side by side as two small buttons. */}
      <div className="home-links">
        <button type="button" className="home-link pixel" onClick={onArchive}>
          <PixelIcon name="play" /> Archive
        </button>
        <InstallLink />
      </div>

      <LegalNote />
    </main>
  );
}
