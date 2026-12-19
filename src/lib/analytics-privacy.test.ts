/** @vitest-environment-options { "url": "https://shalandasmith.com/mortgage-review?utm_source=synthetic_ads&utm_campaign=Spring%20Review&utm_content=%3Cscript%3E&oppref=SYNTHETIC-AD-REF&gclid=SYNTHETIC-CLICK&email=private%40example.test#private-anchor", "referrer": "https://ads.example.test/landing/private-path?q=PRIVATE-SEARCH#frag" } */
import { afterEach, describe, expect, it, vi } from "vitest";
import { initializeAnalytics } from "./analytics";

// jsdom never downloads <script src>, so the real GA4 and Clarity tags are not requested here.
const CLEAN = "https://shalandasmith.com/mortgage-review?utm_source=synthetic_ads&utm_campaign=Spring+Review";
const PRIVATE = /SYNTHETIC-AD-REF|SYNTHETIC-CLICK|private|PRIVATE|oppref|gclid|script|frag/;

const calls = () => ((window.dataLayer ?? []) as unknown[][]).map((entry) => Array.from(entry));
const pageViews = () => calls().filter((entry) => entry[0] === "event" && entry[1] === "page_view");
const setSignal = (name: "globalPrivacyControl" | "doNotTrack", value: unknown) =>
  Object.defineProperty(window.navigator, name, { value, configurable: true });

afterEach(() => {
  setSignal("globalPrivacyControl", undefined);
  setSignal("doNotTrack", null);
});

describe("analytics privacy", () => {
  it.each([
    ["Global Privacy Control", () => setSignal("globalPrivacyControl", true)],
    ["Do Not Track", () => setSignal("doNotTrack", "1")],
  ])("loads neither GA4 nor Clarity when the browser sends %s", (_name, optOut) => {
    optOut();

    initializeAnalytics();

    expect(document.getElementById("google-analytics")).toBeNull();
    expect(document.getElementById("microsoft-clarity")).toBeNull();
    expect(window.gtag).toBeUndefined();
    expect(window.clarity).toBeUndefined();
    expect(window.dataLayer).toBeUndefined();
  });

  it("sends only the page address and plain campaign labels on the first load", () => {
    document.title = "Free Mortgage Review";

    initializeAnalytics();

    const config = calls().find((entry) => entry[0] === "config");
    expect(config).toEqual(["config", "G-CHVF1GYN2K", {
      send_page_view: false,
      allow_google_signals: false,
      page_location: CLEAN,
      page_referrer: "https://ads.example.test/",
    }]);
    expect(pageViews()).toEqual([["event", "page_view", {
      page_location: CLEAN,
      page_referrer: "https://ads.example.test/",
      page_path: "/mortgage-review",
      page_title: "Free Mortgage Review",
    }]]);
    expect(JSON.stringify(calls())).not.toMatch(PRIVATE);
  });

  it("does not count campaign-code cleanup or an anchor jump as another page view", async () => {
    window.history.replaceState(null, "", "/mortgage-review?oppref=SYNTHETIC-AD-REF");
    window.history.pushState(null, "", "/mortgage-review?oppref=SYNTHETIC-AD-REF#faq");
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(pageViews()).toHaveLength(1);
  });

  it("reports one page view per new page, with that page's own title and a cleaned previous address", async () => {
    window.history.pushState(null, "", "/about?oppref=SYNTHETIC-AD-REF#private-anchor");
    expect(pageViews()).toHaveLength(1); // waits for the new title rather than sending the old one

    document.title = "About Shalanda Smith";
    await vi.waitFor(() => expect(pageViews()).toHaveLength(2));

    expect(pageViews()[1][2]).toEqual({
      page_location: "https://shalandasmith.com/about",
      page_referrer: CLEAN,
      page_path: "/about",
      page_title: "About Shalanda Smith",
    });
    expect(calls().filter((entry) => entry[0] === "set").at(-1)).toEqual(["set", {
      page_location: "https://shalandasmith.com/about",
      page_referrer: CLEAN,
    }]);
    expect(JSON.stringify(calls())).not.toMatch(PRIVATE);
  });

  it("still reports the page if its title never changes", async () => {
    vi.useFakeTimers();
    try {
      window.history.pushState(null, "", "/buy");
      vi.advanceTimersByTime(999);
      expect(pageViews()).toHaveLength(2);
      vi.advanceTimersByTime(1);
      expect(pageViews()).toHaveLength(3);
      expect(pageViews()[2][2]).toMatchObject({ page_path: "/buy", page_referrer: "https://shalandasmith.com/about" });
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps click events free of the raw address", () => {
    window.history.replaceState(null, "", "/buy?oppref=SYNTHETIC-AD-REF");
    const anchor = document.createElement("a");
    anchor.setAttribute("href", "tel:+15550100");
    anchor.addEventListener("click", (event) => event.preventDefault());
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    expect(calls().at(-1)).toEqual(["event", "generate_lead", { lead_type: "phone_call" }]);
    expect(JSON.stringify(calls())).not.toMatch(PRIVATE);
  });
});
