// The hint on the guess screens: what the match is remembered for. It costs
// points (engine/hint.ts), so it takes two taps: "Hint" shows the price, and
// "Reveal" pays it. Once revealed it stays open (and is saved: App.tsx).

import { useState } from "react";
import { PixelIcon } from "./shared";

interface HintBoxProps {
  hint: string;
  /** Points the hint costs for this match. */
  cost: number;
  /** True once the player has revealed it. */
  used: boolean;
  onReveal: () => void;
}

export function HintBox({ hint, cost, used, onReveal }: HintBoxProps) {
  const [confirming, setConfirming] = useState(false);
  // A plain "-": the pixel font has no "−" (U+2212), so the browser drew it
  // in another font, thin and hard to see.
  const price = `-${cost} ${cost === 1 ? "pt" : "pts"}`;

  if (used) {
    return (
      <aside className="hint-box open" aria-live="polite">
        <p className="hint-label pixel">
          <span className="hint-title">
            <PixelIcon name="bulb" /> Hint
          </span>
          <span className="hint-price">{price}</span>
        </p>
        <p className="hint-text">{hint}</p>
      </aside>
    );
  }

  if (confirming) {
    return (
      <aside className="hint-box confirm">
        <p className="hint-question">
          Reveal what this match is remembered for? It costs <strong>{price}</strong>.
        </p>
        <div className="hint-actions">
          <button type="button" className="arcade-btn primary hint-btn pixel" onClick={onReveal}>
            Reveal
          </button>
          <button type="button" className="arcade-btn secondary hint-btn pixel" onClick={() => setConfirming(false)}>
            Cancel
          </button>
        </div>
      </aside>
    );
  }

  return (
    <button type="button" className="hint-box closed pixel" onClick={() => setConfirming(true)}>
      <span className="hint-title">
        <PixelIcon name="bulb" /> Need a hint?
      </span>
      <span className="hint-price">{price}</span>
    </button>
  );
}
