import { useEffect, useRef, useState } from "react";
import { canPromptInstall, installWay, onInstallOfferChange, promptInstall } from "./install";
import { PixelIcon } from "./shared";
import { openedAsApp } from "./splash";

/**
 * "Install app" under the archive link, on phones only (install.ts):
 * Android opens the browser's install window, iPhone shows how to add it.
 */
export function InstallLink() {
  const [canPrompt, setCanPrompt] = useState(canPromptInstall);
  useEffect(() => onInstallOfferChange(() => setCanPrompt(canPromptInstall())), []);
  const dialog = useRef<HTMLDialogElement>(null);

  const way = installWay(
    navigator,
    openedAsApp((query) => window.matchMedia(query), navigator as { standalone?: boolean }),
    canPrompt,
  );
  if (way === null) return null;

  const install = () => {
    if (way === "prompt") void promptInstall();
    else dialog.current?.showModal();
  };

  return (
    <>
      <button type="button" className="home-link pixel" onClick={install}>
        <PixelIcon name="download" /> Install app
      </button>
      {way === "ios" && (
        <dialog ref={dialog} className="share-dialog install-dialog" aria-label="Install Scordle">
          <p className="install-title">Add Scordle to your home screen</p>
          <ol className="install-steps">
            <li>
              Tap <strong>Share</strong> (the square with an arrow).
            </li>
            <li>
              Choose <strong>Add to Home Screen</strong>.
            </li>
          </ol>
          <button type="button" className="share-close pixel" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </dialog>
      )}
    </>
  );
}
