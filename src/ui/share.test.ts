import { describe, expect, it } from "vitest";
import { copyLink, saveCard, sendCard, shareCaption, type ShareTarget } from "./share";

const file = new File(["png"], "scordle-3.png", { type: "image/png" });
const abort = () => Object.assign(new Error("closed"), { name: "AbortError" });
const CAPTION = shareCaption("https://yahliarbel1.github.io/scordle/");
const sendCardTo = (target: ShareTarget) => sendCard(file, CAPTION, target);

describe("shareCaption", () => {
  it("is a short challenge with a link to the site, nothing about the match", () => {
    expect(CAPTION).toBe("Can you beat me? https://yahliarbel1.github.io/scordle/");
  });
});

describe("sendCard", () => {
  it("sends the image with the link as its caption through the share menu (phones)", async () => {
    const sent: { files: File[]; text?: string }[] = [];
    const target: ShareTarget = { share: async (d) => void sent.push(d), canShare: () => true };
    expect(await sendCardTo(target)).toBe("shared");
    expect(sent).toEqual([{ files: [file], text: CAPTION }]);
  });

  it("treats closing the share menu as cancelled, not as a failure", async () => {
    const target: ShareTarget = {
      share: async () => {
        throw abort();
      },
      canShare: () => true,
    };
    expect(await sendCardTo(target)).toBe("cancelled");
  });

  it("copies the image, with the caption alongside, when there is no share menu (computers)", async () => {
    const copied: [File, string][] = [];
    expect(await sendCardTo({ copyImage: async (f, c) => void copied.push([f, c]) })).toBe("copied");
    expect(copied).toEqual([[file, CAPTION]]);
  });

  it("copies the image when the share menu can't take files", async () => {
    const copied: File[] = [];
    const target: ShareTarget = { share: async () => {}, canShare: () => false, copyImage: async (f) => void copied.push(f) };
    expect(await sendCardTo(target)).toBe("copied");
    expect(copied).toEqual([file]);
  });

  it("downloads the image when it can't be shared or copied", async () => {
    const saved: File[] = [];
    const target: ShareTarget = {
      copyImage: async () => {
        throw new Error("blocked");
      },
      download: (f) => void saved.push(f),
    };
    expect(await sendCardTo(target)).toBe("saved");
    expect(saved).toEqual([file]);
  });

  it("reports a failure when nothing works", async () => {
    expect(await sendCardTo({})).toBe("failed");
  });
});

describe("copyLink", () => {
  it("copies the site's link", async () => {
    let copied = "";
    expect(await copyLink("https://yahliarbel1.github.io/scordle/", { copyText: async (t) => void (copied = t) })).toBe(
      "link-copied",
    );
    expect(copied).toBe("https://yahliarbel1.github.io/scordle/");
  });

  it("reports a failure when the clipboard is blocked", async () => {
    const blocked: ShareTarget = {
      copyText: async () => {
        throw new Error("blocked");
      },
    };
    expect(await copyLink("x", blocked)).toBe("failed");
    expect(await copyLink("x", {})).toBe("failed");
  });
});

describe("saveCard", () => {
  it("saves the image as a download", () => {
    const saved: File[] = [];
    expect(saveCard(file, { download: (f) => void saved.push(f) })).toBe("saved");
    expect(saved).toEqual([file]);
    expect(saveCard(file, {})).toBe("failed");
  });
});
