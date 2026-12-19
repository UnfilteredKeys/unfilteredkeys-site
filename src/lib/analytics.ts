import { measurementOptOut } from "@/lib/ad-attribution";
import { BOOKING_HOST_PATH } from "@/lib/bookingLinks";

type AnalyticsParameters = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

const PRODUCTION_HOSTNAMES = new Set([
  "shalandasmith.com",
  "www.shalandasmith.com",
]);
const GA_ID =
  import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || "G-CHVF1GYN2K";
const CLARITY_ID =
  import.meta.env.VITE_CLARITY_PROJECT_ID?.trim() || "xv3yxohgzj";

const addScript = (src: string, id: string) => {
  if (document.getElementById(id)) return;

  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
};

// Analytics only ever receives the page address plus plain campaign labels.
// Everything else in the query string, the hash and the full referring address
// (ad references, click identifiers, anything typed into a link) stays in the browser.
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const CAMPAIGN_LABEL = /^[A-Za-z0-9 _.~+-]{1,100}$/;
const TITLE_SETTLE_MS = 1000;

// Clarity reads the document address itself. Decide once, before any campaign
// cleanup, using the same allowlist and label criteria as the GA4 sanitizer.
const hasSafeDocumentDetails = (search: string, hash: string) => {
  if (hash) return false;
  return Array.from(new URLSearchParams(search)).every(
    ([key, value]) => CAMPAIGN_KEYS.includes(key) && CAMPAIGN_LABEL.test(value),
  );
};

const claritySafeDocumentLoad = (() => {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    if (!hasSafeDocumentDetails(window.location.search, window.location.hash)) return false;
    if (!document.referrer) return true;
    const referrer = new URL(document.referrer);
    return /^https?:$/.test(referrer.protocol) && hasSafeDocumentDetails(referrer.search, referrer.hash);
  } catch {
    return false;
  }
})();

const pagePath = () => window.location.pathname;

export const safePageLocation = () => {
  const labels = new URLSearchParams();
  try {
    const query = new URLSearchParams(window.location.search);
    CAMPAIGN_KEYS.forEach((key) => {
      const value = query.get(key);
      if (value && CAMPAIGN_LABEL.test(value)) labels.set(key, value);
    });
  } catch {
    /* An unreadable query string is simply left out. */
  }
  const query = labels.toString();
  return `${window.location.origin}${window.location.pathname}${query ? `?${query}` : ""}`;
};

export const safeReferrer = () => {
  try {
    const referrer = new URL(document.referrer);
    if (!/^https?:$/.test(referrer.protocol)) return "";
    return referrer.origin === window.location.origin
      ? `${referrer.origin}${referrer.pathname}`
      : `${referrer.origin}/`;
  } catch {
    return "";
  }
};

let pageReferrer = "";

const pageContext = () => ({
  page_location: safePageLocation(),
  page_referrer: pageReferrer,
});

const sendPageView = () => {
  if (!GA_ID || !window.gtag) return;

  const context = pageContext();
  // Later events (clicks included) inherit the cleaned address instead of the raw one.
  window.gtag("set", context);
  window.gtag("event", "page_view", {
    ...context,
    page_path: pagePath(),
    page_title: document.title,
  });
  pageReferrer = context.page_location;
};

export const trackEvent = (
  eventName: string,
  parameters: AnalyticsParameters = {},
) => {
  if (GA_ID && window.gtag) {
    window.gtag("event", eventName, parameters);
  }

  if (CLARITY_ID && window.clarity) {
    window.clarity("event", eventName);
  }
};

let listening = false;

const trackNavigation = () => {
  let previousPath = pagePath();
  let cancelPending: (() => void) | undefined;

  // The new page sets its own title a moment after the address changes, so wait for it
  // (or a short limit) before reporting the page view.
  const sendWhenTitleSettles = () => {
    cancelPending?.();
    const previousTitle = document.title;
    let done = false;
    const stop = () => {
      done = true;
      observer.disconnect();
      window.clearTimeout(timer);
    };
    const finish = () => {
      if (done) return;
      stop();
      cancelPending = undefined;
      sendPageView();
    };
    const observer = new MutationObserver(() => {
      if (document.title !== previousTitle) finish();
    });
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    const timer = window.setTimeout(finish, TITLE_SETTLE_MS);
    cancelPending = stop;
  };

  // Only a new page counts: tidying the query string or moving to an anchor does not.
  const onRouteChange = () => {
    const nextPath = pagePath();
    if (nextPath === previousPath) return;
    previousPath = nextPath;
    sendWhenTitleSettles();
  };

  const wrapHistoryMethod = (method: "pushState" | "replaceState") => {
    const original = window.history[method];
    window.history[method] = function (...args) {
      const result = original.apply(this, args);
      onRouteChange();
      return result;
    };
  };

  wrapHistoryMethod("pushState");
  wrapHistoryMethod("replaceState");
  window.addEventListener("popstate", onRouteChange);
};

const trackMeaningfulClicks = () => {
  document.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    const link = target?.closest("a");
    const button = target?.closest("button");

    if (link) {
      const rawHref = link.getAttribute("href") ?? "";
      const label = link.textContent?.trim().slice(0, 80) || "Unlabeled link";

      if (rawHref.includes("my1003app.com")) {
        trackEvent("generate_lead", {
          lead_type: "mortgage_application",
          link_text: label,
        });
        return;
      }

      if (
        rawHref.includes(BOOKING_HOST_PATH) ||
        rawHref.includes("calendly.com")
      ) {
        trackEvent("generate_lead", {
          lead_type: "strategy_call",
          link_text: label,
        });
        return;
      }

      if (rawHref.startsWith("tel:")) {
        trackEvent("generate_lead", { lead_type: "phone_call" });
        return;
      }

      if (rawHref.startsWith("mailto:")) {
        trackEvent("generate_lead", { lead_type: "email" });
        return;
      }

      if (/^\/(guide|playbook)(\/|$)/.test(rawHref)) {
        trackEvent("select_content", {
          content_type: "homebuyer_resource",
          item_id: rawHref.split(/[?#]/)[0],
        });
      }
    }

    if (
      button &&
      window.location.pathname.startsWith("/calculators/") &&
      /calculate|compare|estimate|update|plan|results?/i.test(
        button.textContent ?? "",
      )
    ) {
      trackEvent("calculator_complete", {
        calculator_path: window.location.pathname,
      });
    }
  });
};

const initializeGoogleAnalytics = () => {
  if (!GA_ID) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => window.dataLayer?.push(args);
  window.gtag("js", new Date());
  pageReferrer = safeReferrer();
  window.gtag("config", GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    ...pageContext(),
  });
  addScript(
    `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`,
    "google-analytics",
  );
  sendPageView();
};

const initializeClarity = () => {
  if (!CLARITY_ID || !claritySafeDocumentLoad) return;

  window.clarity =
    window.clarity ||
    ((...args: unknown[]) => {
      const clarityQueue = window.clarity as typeof window.clarity & {
        q?: unknown[][];
      };
      clarityQueue.q = clarityQueue.q || [];
      clarityQueue.q.push(args);
    });

  addScript(
    `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`,
    "microsoft-clarity",
  );
};

export const initializeAnalytics = () => {
  if (
    typeof window === "undefined" ||
    !PRODUCTION_HOSTNAMES.has(window.location.hostname) ||
    // Global Privacy Control and Do Not Track switch both tools off for the visit.
    measurementOptOut(window.navigator)
  ) {
    return;
  }

  initializeGoogleAnalytics();
  initializeClarity();
  if (listening) return;
  listening = true;
  trackNavigation();
  trackMeaningfulClicks();
};

