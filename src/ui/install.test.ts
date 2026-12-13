import { describe, expect, it } from "vitest";
import { installWay, isIos, isPhone } from "./install";

const ANDROID = { userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/131.0 Mobile Safari/537.36", maxTouchPoints: 5 };
const IPHONE = { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) Version/18.1 Mobile/15E148 Safari/604.1", maxTouchPoints: 5 };
// iPadOS says "Macintosh", like a Mac; only the touch screen tells them apart.
const IPAD = { userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.1 Safari/605.1.15", maxTouchPoints: 5 };
const MAC = { userAgent: IPAD.userAgent, maxTouchPoints: 0 };
const WINDOWS = { userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0 Safari/537.36", maxTouchPoints: 0 };

describe("isIos / isPhone", () => {
  it("knows iPhones and iPads, even when an iPad says Macintosh", () => {
    expect(isIos(IPHONE)).toBe(true);
    expect(isIos(IPAD)).toBe(true);
    expect(isIos(MAC)).toBe(false);
    expect(isIos(ANDROID)).toBe(false);
  });

  it("treats Android and iOS as phones, computers not", () => {
    expect(isPhone(ANDROID)).toBe(true);
    expect(isPhone(IPHONE)).toBe(true);
    expect(isPhone(MAC)).toBe(false);
    expect(isPhone(WINDOWS)).toBe(false);
  });
});

describe("installWay", () => {
  it("uses the browser's install window on Android when it is offered", () => {
    expect(installWay(ANDROID, false, true)).toBe("prompt");
  });

  it("shows nothing on Android when the browser offers no install window", () => {
    expect(installWay(ANDROID, false, false)).toBeNull();
  });

  it("shows the instructions on iPhone and iPad", () => {
    expect(installWay(IPHONE, false, false)).toBe("ios");
    expect(installWay(IPAD, false, false)).toBe("ios");
  });

  it("shows nothing on a computer, even if the browser offers to install", () => {
    expect(installWay(WINDOWS, false, true)).toBeNull();
    expect(installWay(MAC, false, false)).toBeNull();
  });

  it("shows nothing when already opened as the app", () => {
    expect(installWay(ANDROID, true, true)).toBeNull();
    expect(installWay(IPHONE, true, false)).toBeNull();
  });
});
