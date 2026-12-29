// Single source of truth for booking links. Calls are free; the calendar confirms the appointment type and length.
// Change a link here and it updates everywhere on the site.
const BASE = "https://connect.securechoicelending.com/book";

export const BOOKING_LINKS = {
  /** General initial conversations: nav, footer, home, about, blog and strategy pages. */
  discovery: `${BASE}/discovery-call`,
  /** Specifically first-time buyer conversations. */
  homebuyer: `${BASE}/homebuyer-consultation-2`,
  /** Explicit preapproval review requests. */
  preapproval: `${BASE}/preapproval-review`,
  /** Real estate agents and referral partners. */
  partner: `${BASE}/partner-strategy`,
  heloc: `${BASE}/heloc-consultation`,
  annualReview: `${BASE}/annual-review`,
} as const;

/** Domain + path used by analytics to count a click as a booking lead. */
export const BOOKING_HOST_PATH = "connect.securechoicelending.com/book";
