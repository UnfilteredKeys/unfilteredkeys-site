import { afterEach, describe, expect, it, vi } from "vitest";
import { BOOKING_LINKS } from "@/lib/bookingLinks";
import { initializeAnalytics, trackEvent } from "./analytics";

// jsdom never downloads <script src>, so the real GA4 and Clarity tags are not requested here.
const stubLocation = (hostname: string, pathname = "/") =>
  vi.stubGlobal("location", {
    hostname,
    pathname,
    search: "",
    hash: "",
    href: `https://${hostname}${pathname}`,
    origin: `https://${hostname}`,
  });

const click = (element: HTMLElement) => {
  element.addEventListener("click", (event) => event.preventDefault());
  document.body.appendChild(element);
  element.click();
  element.remove();
};

const link = (href: string, text: string) => {
  const anchor = document.createElement("a");
  anchor.setAttribute("href", href);
  anchor.textContent = text;
  return anchor;
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("analytics gating", () => {
  it.each(["localhost", "unfilteredkeys-site.lovable.app", "deploy-preview-12--keys.netlify.app", "shalandasmith.com.evil.test"])(
    "loads nothing and records nothing on %s",
    (hostname) => {
      stubLocation(hostname);

      initializeAnalytics();
      trackEvent("generate_lead", { lead_type: "strategy_call" });
      click(link(BOOKING_LINKS.discovery, "Let's Talk"));

      expect(document.getElementById("google-analytics")).toBeNull();
      expect(document.getElementById("microsoft-clarity")).toBeNull();
      expect(window.gtag).toBeUndefined();
      expect(window.clarity).toBeUndefined();
      expect(window.dataLayer).toBeUndefined();
    },
  );
});

describe("analytics on the production hostname", () => {
  it("loads GA4 and Clarity once, without automatic page views or Google signals", () => {
    stubLocation("shalandasmith.com");

    initializeAnalytics();

    const ga = document.getElementById("google-analytics") as HTMLScriptElement;
    const clarity = document.getElementById("microsoft-clarity") as HTMLScriptElement;
    expect(ga.src).toBe("https://www.googletagmanager.com/gtag/js?id=G-CHVF1GYN2K");
    expect(clarity.src).toBe("https://www.clarity.ms/tag/xv3yxohgzj");
    expect(document.querySelectorAll("#google-analytics, #microsoft-clarity")).toHaveLength(2);

    const calls = (window.dataLayer as unknown[][]).map((entry) => Array.from(entry));
    expect(calls).toContainEqual(["config", "G-CHVF1GYN2K", {
      send_page_view: false,
      allow_google_signals: false,
      page_location: "https://shalandasmith.com/",
      page_referrer: "",
    }]);
    expect(calls.filter((entry) => entry[0] === "event" && entry[1] === "page_view")).toHaveLength(1);
  });

  // The click listener from the test above stays attached, as it does for a real visit.
  const record = (pathname = "/") => {
    stubLocation("shalandasmith.com", pathname);
    const gtag = vi.fn();
    const clarity = vi.fn();
    window.gtag = gtag;
    window.clarity = clarity;
    return { gtag, clarity };
  };

  it.each(Object.entries(BOOKING_LINKS))("counts a %s booking click as a strategy call lead", (_name, href) => {
    const { gtag, clarity } = record();

    click(link(href, "Let's Talk"));

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "generate_lead", { lead_type: "strategy_call", link_text: "Let's Talk" });
    expect(clarity).toHaveBeenCalledWith("event", "generate_lead");
  });

  it("counts application, phone and email clicks as their own lead types", () => {
    const { gtag } = record();

    click(link("https://securechoicelending.my1003app.com/554554/register", "Apply Now"));
    click(link("tel:+15550100", "Call"));
    click(link("mailto:shalanda@securechoicelending.com", "Email"));

    expect(gtag.mock.calls).toEqual([
      ["event", "generate_lead", { lead_type: "mortgage_application", link_text: "Apply Now" }],
      ["event", "generate_lead", { lead_type: "phone_call" }],
      ["event", "generate_lead", { lead_type: "email" }],
    ]);
  });

  it("records guide and playbook links as content and ignores ordinary links", () => {
    const { gtag } = record();

    click(link("/guide", "Read the guide"));
    click(link("/playbook/", "Open the playbook"));
    click(link("/about", "About"));

    expect(gtag.mock.calls).toEqual([
      ["event", "select_content", { content_type: "homebuyer_resource", item_id: "/guide" }],
      ["event", "select_content", { content_type: "homebuyer_resource", item_id: "/playbook/" }],
    ]);
  });

  it("records calculator buttons only on calculator pages", () => {
    const button = (text: string) => {
      const element = document.createElement("button");
      element.type = "button";
      element.textContent = text;
      return element;
    };

    const elsewhere = record("/buy");
    click(button("Calculate"));
    expect(elsewhere.gtag).not.toHaveBeenCalled();

    const onCalculator = record("/calculators/va-funding-fee");
    click(button("Add property"));
    expect(onCalculator.gtag).not.toHaveBeenCalled();
    click(button("Update results"));
    expect(onCalculator.gtag.mock.calls).toEqual([
      ["event", "calculator_complete", { calculator_path: "/calculators/va-funding-fee" }],
    ]);
  });
});
