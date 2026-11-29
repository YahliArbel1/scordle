// Sending the result card (shareCardLayout.ts) to friends: the image, plus a
// short caption with a link to the site where the share menu allows it.
// Built in the player's browser: no server, nothing personal in it.

/** The parts of the browser we use. Tests pass a fake one. */
export interface ShareTarget {
  /** The device's share menu (phones). */
  share?: (data: { files: File[]; text?: string }) => Promise<void>;
  /** Whether the share menu can take these files (some browsers can't share files). */
  canShare?: (data: { files: File[] }) => boolean;
  /**
   * Puts the image on the clipboard, ready to paste into a chat (computers),
   * with the caption as text alongside it. The app you paste into picks one:
   * most chats take the image.
   */
  copyImage?: (file: File, caption: string) => Promise<void>;
  /** Puts plain text on the clipboard ("Copy link"). */
  copyText?: (text: string) => Promise<void>;
  /** Saves the image to the device (a download). */
  download?: (file: File) => void;
}

/**
 * What happened:
 * shared    - the share menu sent the image
 * cancelled - the share menu opened and the player closed it
 * copied    - the image is on the clipboard
 * saved     - the image was downloaded
 * failed    - nothing worked
 */
export type ShareOutcome = "shared" | "cancelled" | "copied" | "saved" | "failed";

/** The caption under the image in a chat: a clickable link, so friends can play. */
export function shareCaption(url: string): string {
  return `Can you beat me? ${url}`;
}

/**
 * Sends the card image, with the best way the device has:
 * 1. the share menu, when it can take image files (phones), with `caption`
 *    under the image;
 * 2. otherwise the clipboard, to paste into a chat (computers): the image,
 *    with the caption as text alongside;
 * 3. otherwise a download.
 * Closing the share menu counts as cancelled, not as a failure.
 */
export async function sendCard(file: File, caption: string, target: ShareTarget): Promise<ShareOutcome> {
  if (target.share && target.canShare?.({ files: [file] })) {
    try {
      await target.share({ files: [file], text: caption });
      return "shared";
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return "cancelled";
      // Any other error: try the next way.
    }
  }
  if (target.copyImage) {
    try {
      await target.copyImage(file, caption);
      return "copied";
    } catch {
      // Clipboard blocked or no image support: download instead.
    }
  }
  return saveCard(file, target);
}

/**
 * Copies the link to the site ("Copy link"), for chats that only took the
 * image when it was pasted.
 */
export async function copyLink(url: string, target: ShareTarget): Promise<"link-copied" | "failed"> {
  if (!target.copyText) return "failed";
  try {
    await target.copyText(url);
    return "link-copied";
  } catch {
    return "failed";
  }
}

/** Saves the card image to the device ("Save"). */
export function saveCard(file: File, target: ShareTarget): ShareOutcome {
  if (!target.download) return "failed";
  try {
    target.download(file);
    return "saved";
  } catch {
    return "failed";
  }
}
