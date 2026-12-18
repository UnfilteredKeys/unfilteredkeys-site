// Homepage content. Every `to` must be a real route in src/App.tsx;
// src/lib/siteLinks.test.ts fails on a dead link.
export type HomeLink = { title: string; body: string; to: string; cta: string; label?: string };

export const credibility = [
  "20+ years banking experience",
  "Texas mortgage broker",
  "Personalized financing",
  "Strategic lending solutions",
];

export const paths: HomeLink[] = [
  { title: "Buy", body: "Understand the payment, the cash to close and the loan structure before you write an offer.", to: "/buy", cta: "Explore buying" },
  { title: "Refinance", body: "Start with your objective, then see whether the full math works.", to: "/refinance", cta: "Explore refinancing" },
  { title: "Build", body: "Ground-up construction and renovation financing, planned before you sign a contract.", to: "/construction-renovation-loans-texas", cta: "Explore building" },
  { title: "Invest", body: "Financing strategies for rental property and for income that does not fit a standard file.", to: "/investors", cta: "Explore investing" },
];

export const specialties: HomeLink[] = [
  { label: "Service-earned benefit", title: "VA & Military", body: "Guidance built around entitlement, military income, PCS timing and the full value of your benefit.", to: "/va-loan-texas", cta: "Explore VA loans" },
  { label: "Flexible income paths", title: "Self-Employed", body: "Bank statement and other documentation paths for income that does not fit neatly in a box.", to: "/investors", cta: "Explore self-employed options" },
  { label: "Build or improve", title: "Construction & Renovation", body: "A renovation loan can combine the purchase and eligible improvements into one financing plan.", to: "/construction-renovation-loans-texas", cta: "Explore construction and renovation" },
  { label: "Rental property", title: "Investors", body: "DSCR financing looks at the property. Bank statements look at the borrower. Know which one fits.", to: "/investors", cta: "Explore investor financing" },
  { label: "Professional programs", title: "Physician Loans", body: "Financing that accounts for contracts, student debt and the realities of a medical career.", to: "/physician-loan-texas", cta: "Explore physician loans" },
  { label: "Already a homeowner", title: "Second Look", body: "A free review of the mortgage you already have, before a payment change surprises you.", to: "/mortgage-review", cta: "Request a second look" },
];

export const secondLookTopics = ["Property taxes", "An escrow shortage", "Homeowners insurance", "A temporary buydown that is ending"];

export const partners = [
  { title: "Real estate professionals", body: "Direct communication, and a straight answer on whether a file is strong, fixable or not ready yet, before you write the offer." },
  { title: "Builders & developers", body: "A lending partner who explains the financing to your buyers clearly, from contract to closing." },
  { title: "Housing & community organizations", body: "Let's talk about how clear mortgage guidance can support the households you serve." },
];

export const calculators: HomeLink[] = [
  { title: "Texas Mortgage Payment", body: "Estimate a monthly payment with Texas property taxes and insurance in view.", to: "/calculators/texas-mortgage-payment", cta: "Open calculator" },
  { title: "Homebuying Budget", body: "Work from a comfortable payment toward a price range.", to: "/calculators/homebuying-budget", cta: "Open calculator" },
  { title: "VA Entitlement", body: "See how remaining entitlement affects your next VA purchase.", to: "/calculators/va-entitlement", cta: "Open calculator" },
  { title: "Temporary Buydown", body: "Compare the early payment relief with what it costs.", to: "/calculators/temporary-buydown", cta: "Open calculator" },
  { title: "Rental Portfolio Planner", body: "Model how one home can become the next rental.", to: "/calculators/rental-portfolio-planner", cta: "Open planner" },
  { title: "FHA vs. Conventional", body: "Put both loans side by side using your own numbers.", to: "/calculators/fha-vs-conventional", cta: "Open calculator" },
];

export const shalandaFacts = [
  "Senior Loan Originator, NMLS #554554",
  "Secure Choice Lending, NMLS #1689518",
  "Licensed in Texas",
  "Former bank branch manager",
  "Pinnacle Club 2011: ranked #2 in total loan production in her region",
];
