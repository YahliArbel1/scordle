// Small pixel-art symbols (▸ ◂ ● ★ ◆ ✗, and a light bulb) drawn by us. The pixel font (Press
// Start 2P) has no such characters, so the browser used to fill them in from
// another font, as a tiny dot or a mismatched shape. Each icon is a square
// grid (7x7, the bulb 11x11 for its detail): "X" is a filled square, "." is
// empty. PixelIcon (shared.tsx) draws them as SVG.

export type PixelIconName = "play" | "back" | "dot" | "star" | "diamond" | "cross" | "bulb" | "flame" | "download";

export const PIXEL_ICONS: Record<PixelIconName, string[]> = {
  play: [
    ".X.....",
    ".XX....",
    ".XXX...",
    ".XXXX..",
    ".XXX...",
    ".XX....",
    ".X.....",
  ],
  back: [
    ".....X.",
    "....XX.",
    "...XXX.",
    "..XXXX.",
    "...XXX.",
    "....XX.",
    ".....X.",
  ],
  dot: [
    ".......",
    "..XXX..",
    ".XXXXX.",
    ".XXXXX.",
    ".XXXXX.",
    "..XXX..",
    ".......",
  ],
  star: [
    "...X...",
    "...X...",
    "XXXXXXX",
    ".XXXXX.",
    "..XXX..",
    ".XX.XX.",
    ".X...X.",
  ],
  diamond: [
    "...X...",
    "..XXX..",
    ".XXXXX.",
    "XXXXXXX",
    ".XXXXX.",
    "..XXX..",
    "...X...",
  ],
  // A light bulb: the hint. A round glass with a shine on its upper left, a
  // gap, then the screw base and its tip: the gap and the base are what make
  // it read as a bulb (the old 7x7 one looked like a blob).
  bulb: [
    "...XXXXX...",
    "..XXXXXXX..",
    ".XX..XXXXX.",
    ".X.XXXXXXX.",
    ".X.XXXXXXX.",
    ".XXXXXXXXX.",
    "..XXXXXXX..",
    "...XXXXX...",
    "...........",
    "...XXXXX...",
    "....XXX....",
  ],
  // A flame: the streak (days in a row).
  flame: [
    "...X...",
    "..XX...",
    "..XXX.X",
    ".XXXXXX",
    "XXX.XXX",
    "XX...XX",
    ".XXXXX.",
  ],
  cross: [
    "X.....X",
    "XX...XX",
    ".XX.XX.",
    "..XXX..",
    ".XX.XX.",
    "XX...XX",
    "X.....X",
  ],
  // An arrow down onto a line: "Install app".
  download: [
    "...X...",
    "...X...",
    ".X.X.X.",
    "..XXX..",
    "...X...",
    ".......",
    "XXXXXXX",
  ],
};

/** An SVG path with one 1x1 square per "X" in the grid. */
export function iconPath(rows: string[]): string {
  const squares: string[] = [];
  rows.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      if (cell === "X") squares.push(`M${x} ${y}h1v1h-1z`);
    });
  });
  return squares.join("");
}
