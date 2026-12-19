/** @vitest-environment-options { "url": "https://shalandasmith.com/" } */
import { afterEach, describe, expect, it, vi } from "vitest";

// jsdom does not fetch appended scripts: all tag initialization is mocked.
afterEach(() => {
  document.querySelectorAll("#google-analytics, #microsoft-clarity").forEach((node) => node.remove());
  delete window.clarity;
  delete window.gtag;
  delete window.dataLayer;
  vi.restoreAllMocks();
});

describe("Clarity document-load privacy gate", () => {
  it.each([
    ["ad reference", "/?oppref=SYNTHETIC-AD", ""],
    ["email", "/?email=private%40example.test", ""],
    ["unknown parameter", "/?custom=synthetic", ""],
    ["invalid campaign label", "/?utm_source=private%40example.test", ""],
    ["duplicate unsafe campaign label", "/?utm_source=clean&utm_source=private%40example.test", ""],
    ["hash", "/#private-anchor", ""],
    ["referrer ad ID", "/", "https://ads.example.test/?gclid=SYNTHETIC"],
    ["referrer email", "/", "https://ads.example.test/?utm_source=private%40example.test"],
    ["referrer unknown parameter", "/", "https://ads.example.test/?q=synthetic"],
    ["referrer hash", "/", "https://ads.example.test/#private"],
  ])("skips Clarity for an initial %s, even after address cleanup", async (_name, path, referrer) => {
    vi.resetModules();
    window.history.replaceState(null, "", path);
    vi.spyOn(document, "referrer", "get").mockReturnValue(referrer);
    const { initializeAnalytics } = await import("./analytics");
    const originalAddress = window.location.href;
    initializeAnalytics();
    expect(window.location.href).toBe(originalAddress);
    expect(document.getElementById("google-analytics")).not.toBeNull();
    expect(window.gtag).toBeDefined();
    expect(document.getElementById("microsoft-clarity")).toBeNull();
    expect(window.clarity).toBeUndefined();

    window.history.replaceState(null, "", "/");
    initializeAnalytics();
    expect(document.getElementById("microsoft-clarity")).toBeNull();
    expect(window.clarity).toBeUndefined();
  });

  it.each([
    ["no campaign", "/", ""],
    ["plain allowlisted campaign", "/?utm_source=synthetic&utm_campaign=Spring%20Review", "https://ads.example.test/landing?utm_medium=cpc"],
    ["clean referring page", "/about", "https://example.test/landing"],
  ])("initializes Clarity for a clean landing with %s", async (_name, path, referrer) => {
    vi.resetModules();
    window.history.replaceState(null, "", path);
    vi.spyOn(document, "referrer", "get").mockReturnValue(referrer);
    const { initializeAnalytics } = await import("./analytics");
    const originalAddress = window.location.href;
    initializeAnalytics();
    expect(window.location.href).toBe(originalAddress);
    expect(document.getElementById("google-analytics")).not.toBeNull();
    expect(document.getElementById("microsoft-clarity")).toHaveProperty("src", "https://www.clarity.ms/tag/xv3yxohgzj");
    expect(window.clarity).toBeDefined();
  });
});