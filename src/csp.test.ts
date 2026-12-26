import { describe, expect, it } from "vitest";
import { contentSecurityPolicy } from "./csp";

const analytics = { VITE_ANALYTICS_URL: "https://eu.i.example.com/i/v0/e/", VITE_ANALYTICS_KEY: "key" };

describe("contentSecurityPolicy", () => {
  it("allows scripts and data only from the site itself without the analytics settings", () => {
    const csp = contentSecurityPolicy({});
    expect(csp).toContain("script-src 'self'");
    expect(csp).toContain("connect-src 'self';");
    expect(csp).not.toContain("https://");
  });

  it("also lets the public site send to the analytics address (its origin only)", () => {
    expect(contentSecurityPolicy(analytics)).toContain("connect-src 'self' https://eu.i.example.com;");
  });

  it("ignores half the analytics settings, like the tracker does", () => {
    expect(contentSecurityPolicy({ VITE_ANALYTICS_URL: analytics.VITE_ANALYTICS_URL })).toContain("connect-src 'self';");
  });

  it("never allows scripts from elsewhere or inline scripts", () => {
    for (const csp of [contentSecurityPolicy({}), contentSecurityPolicy(analytics)]) {
      const script = csp.split("; ").find((d) => d.startsWith("script-src"));
      expect(script).toBe("script-src 'self'");
      expect(csp).toContain("object-src 'none'");
    }
  });
});
