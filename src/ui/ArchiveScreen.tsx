import type { ModeId } from "../data/modes";
import type { ArchiveEntry } from "./archive";
import { PixelIcon } from "./shared";

interface ArchiveScreenProps {
  /** The tab being shown. */
  tab: ModeId;
  onTab: (tab: ModeId) => void;
  /** The past days of the shown tab, newest first (archive.ts). */
  entries: ArchiveEntry[];
  /** Opens a day: its results if played, otherwise a new game. */
  onOpen: (day: number) => void;
  onHome: () => void;
}

const TABS: { id: ModeId; name: string }[] = [
  { id: "daily", name: "Daily" },
  { id: "israel", name: "Israel" },
];

/**
 * Every past day of a mode, with your points where you played it. No team
 * names: like the daily game, a day's match is a surprise until you open it.
 */
export function ArchiveScreen({ tab, onTab, entries, onOpen, onHome }: ArchiveScreenProps) {
  return (
    <main className="screen archive">
      <button type="button" className="back pixel" onClick={onHome}>
        ‹ Back
      </button>
      <h1 className="screen-title">Archive</h1>
      <p className="archive-intro">Every past match. Play the ones you missed.</p>

      <div className="archive-tabs" role="tablist" aria-label="Game">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === tab}
            className={`archive-tab pixel ${t.id}`}
            onClick={() => onTab(t.id)}
          >
            {t.name}
          </button>
        ))}
      </div>

      {entries.length === 0 ? (
        <p className="archive-empty">Nothing here yet. Come back tomorrow.</p>
      ) : (
        <ul className="archive-list">
          {entries.map((e) => (
            <li key={e.day}>
              <button type="button" className={`archive-row ${e.points === null ? "new" : "played"}`} onClick={() => onOpen(e.day)}>
                <span className="archive-label pixel">{e.label}</span>
                {e.points === null ? (
                  <span className="archive-play pixel">
                    Play <PixelIcon name="play" />
                  </span>
                ) : (
                  <span className="archive-points">
                    {e.points} <span className="pixel">pts</span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
