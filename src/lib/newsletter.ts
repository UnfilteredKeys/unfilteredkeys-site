export const NEWSLETTER_NAME = "The Mortgage Brief";

/**
 * The one place to switch newsletter signup on.
 *
 * Leave this empty until Secure Choice Lending publishes a newsletter opt-in page for Shalanda on
 * SCL Connect and that page has been checked to really be an email newsletter signup. While it is
 * empty, or holds anything `verifiedNewsletterUrl` rejects, the site shows the article invitation
 * instead: no email field, no signup promise.
 */
export const SCL_CONNECT_NEWSLETTER_URL = "https://connect.securechoicelending.com/f/the-mortgage-brief";

const SCL_CONNECT_HOST = "connect.securechoicelending.com";

// Public SCL Connect pages that exist today and are not a newsletter opt-in: the profile, the
// booking calendars, the referral partner invite, the home equity report and sign-in pages.
const NOT_A_NEWSLETTER = /^\/(go|book|invite|equity-iq|login|signin|sign-in|register|apply|contact)(\/|$)/i;

/** Returns the address only when it is a specific https page on SCL Connect; otherwise null. */
export function verifiedNewsletterUrl(value: string | null | undefined = SCL_CONNECT_NEWSLETTER_URL): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw || /[\s\\]/.test(raw) || !/^https:\/\//.test(raw)) return null;

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" || url.hostname !== SCL_CONNECT_HOST) return null;
  if (url.port || url.username || url.password) return null;
  if (url.search || url.hash) return null;

  const path = url.pathname.replace(/\/+$/, "");
  if (!path || NOT_A_NEWSLETTER.test(`${path}/`)) return null;

  return url.href;
}
