import { useEffect, useState } from "react";
import { SPLASH_FADE_MS, SPLASH_HOLD_MS } from "./splash";

/**
 * The opening screen when Scordle is opened like an app (splash.ts): the
 * icon's "S" on the grass, fading out after a moment. A tap skips it.
 */
export function SplashScreen() {
  const [phase, setPhase] = useState<"hold" | "fade" | "gone">("hold");

  useEffect(() => {
    const fade = setTimeout(() => setPhase("fade"), SPLASH_HOLD_MS);
    const gone = setTimeout(() => setPhase("gone"), SPLASH_HOLD_MS + SPLASH_FADE_MS);
    return () => {
      clearTimeout(fade);
      clearTimeout(gone);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      className={`splash${phase === "fade" ? " fading" : ""}`}
      style={{ transitionDuration: `${SPLASH_FADE_MS}ms` }}
      onClick={() => setPhase("gone")}
      aria-hidden="true"
    >
      <span className="splash-s">S</span>
    </div>
  );
}
