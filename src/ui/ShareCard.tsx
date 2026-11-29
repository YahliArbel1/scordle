// Draws the share card (shareCardLayout.ts has the layout) on a canvas: shown
// small on the results screen as a preview, and turned into a PNG to share.

import { useEffect, useRef } from "react";
import { CARD_SIZE, shareCardOps, type CardInput } from "./shareCardLayout";

const FONTS = { display: "Anton", pixel: '"Press Start 2P"' };

/** Draws the card. Waits for the fonts first, or the canvas would use a fallback font. */
export async function drawShareCard(canvas: HTMLCanvasElement, input: CardInput): Promise<void> {
  await Promise.all([document.fonts.load(`100px ${FONTS.display}`), document.fonts.load(`20px ${FONTS.pixel}`)]);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  for (const op of shareCardOps(input)) {
    if (op.type === "rect") {
      ctx.fillStyle = op.color;
      ctx.fillRect(op.x, op.y, op.w, op.h);
    } else {
      ctx.font = `${op.size}px ${FONTS[op.font]}`;
      ctx.fillStyle = op.color;
      ctx.textAlign = op.align;
      ctx.textBaseline = "alphabetic";
      // A glow is a blurred shadow in the text's color, drawn under it.
      ctx.shadowColor = op.glow ?? "transparent";
      ctx.shadowBlur = op.glow ? 36 : 0;
      ctx.fillText(op.text, op.x, op.y);
      ctx.shadowBlur = 0;
    }
  }
}

/** The card as a PNG file, ready to share or download. */
export function cardToFile(canvas: HTMLCanvasElement, fileName: string): Promise<File | null> {
  return new Promise((resolve) =>
    canvas.toBlob((blob) => resolve(blob ? new File([blob], fileName, { type: "image/png" }) : null), "image/png"),
  );
}

interface ShareCardProps {
  input: CardInput;
  /** Gives the parent the drawn canvas, to make the PNG from. */
  onReady: (canvas: HTMLCanvasElement) => void;
}

export function ShareCard({ input, onReady }: ShareCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // The card's content as one string, so it is only redrawn when that changes.
  const key = JSON.stringify(input);
  const { total, result } = input;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    void drawShareCard(canvas, JSON.parse(key) as CardInput).then(() => onReady(canvas));
    // Deliberately not onReady: it is a new function on every render.
  }, [key]);

  return (
    <canvas
      ref={canvasRef}
      className="share-card"
      width={CARD_SIZE}
      height={CARD_SIZE}
      role="img"
      aria-label={`Share card: ${total} points, ${result} result`}
    />
  );
}
