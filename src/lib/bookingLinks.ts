// Single source of truth for booking links. Calls are free; the calendar shows the length.
// Change a link here and it updates everywhere on the site.
const BASE = "https://connect.securechoicelending.com/book";

export const BOOKING_LINKS = {
  /** General "not sure where to start" call: nav, footer, home, about, blog. */
  discovery: `${BASE}/discovery-call`,
  /** Buying a home: VA, FHA, conventional, DPA, city and physician pages. */
  homebuyer: `${BASE}/homebuyer-consultation-2`,
  /** "Check my numbers / my file": calculators. */
  preapproval: `${BASE}/preapproval-review`,
  /** Real estate agents and referral partners. */
  partner: `${BASE}/partner-strategy`,
  heloc: `${BASE}/heloc-consultation`,
  annualReview: `${BASE}/annual-review`,
} as const;

/** Domain + path used by analytics to count a click as a booking lead. */
export const BOOKING_HOST_PATH = "connect.securechoicelending.com/book";
