// Homepage content. Every `to` must be a real route in src/App.tsx;
// src/lib/siteLinks.test.ts fails on a dead link.
export type HomeLink = { title: string; body: string; to: string; cta: string; label?: string };

export const credibility = [
  "20+ years banking experience",
  "Senior Loan Originator",
  "Personalized financing",
  "Strategic lending solutions",
];

export const paths: HomeLink[] = [
  { title: "Buy", body: "Find financing that aligns with your budget, lifestyle and long-term homeownership goals.", to: "/buy", cta: "Explore buying" },
  { title: "Refinance", body: "Explore whether refinancing or accessing your home equity makes financial sense.", to: "/refinance", cta: "Explore refinancing" },
  { title: "Build", body: "Plan your construction or renovation financing before breaking ground.", to: "/construction-renovation-loans-texas", cta: "Explore building" },
  { title: "Invest", body: "From your first rental to a growing portfolio, explore financing around the property and your next goal.", to: "/investors", cta: "Explore investing" },
];

// Only offerings already described on an existing page. Self-employed and asset-based home financing
// are two sections of /self-employed-mortgages-texas; rental investors go to /investors.
export const specialties: HomeLink[] = [
  { label: "Service-earned benefit", title: "VA & Military", body: "Guidance built around entitlement, military income, PCS timing and the full value of your benefit.", to: "/va-loan-texas", cta: "Explore VA loans" },
  { label: "Flexible income paths", title: "Self-Employed & Business Owners", body: "Bank statement and other documentation paths for income that does not fit neatly in a box.", to: "/self-employed-mortgages-texas#business-income", cta: "Explore self-employed options" },
  { label: "Build or improve", title: "Construction & Renovation", body: "A renovation loan can combine the purchase and eligible improvements into one financing plan.", to: "/construction-renovation-loans-texas", cta: "Explore construction and renovation" },
  { label: "Rental property", title: "Real Estate Investors", body: "Buying your first rental or growing a portfolio? Start with the property's income, your plans and the financing that needs review.", to: "/investors", cta: "Explore investor financing" },
  { label: "Professional programs", title: "Physician Loans", body: "Financing that accounts for contracts, student debt and the realities of a medical career.", to: "/physician-loan-texas", cta: "Explore physician loans" },
  { label: "Asset-rich borrowers", title: "Asset-Based Financing", body: "Eligible liquid assets may be used to document qualifying income when employment income is not the best measure.", to: "/self-employed-mortgages-texas#asset-based", cta: "Explore asset-based options" },
];

export const advisory: HomeLink[] = [
  {
    label: "For existing homeowners",
    title: "Mortgage Review",
    body: "An escrow shortage, a payment that changed, a refinance you are weighing, or equity you may want for cash-out, debt or home improvements. We look at the mortgage you have and what each option would mean. Sometimes keeping your existing mortgage is the best answer.",
    to: "/mortgage-review",
    cta: "Request a Mortgage Review",
  },
  {
    label: "For prospective borrowers",
    title: "Second-Look Experience",
    body: "Comparing financing offered through a builder, a bank or a lender your real estate agent referred? Previously declined somewhere else? A fresh perspective can show you what your options are. A second look is not a guarantee of approval.",
    to: "/second-look",
    cta: "Request a Second Look",
  },
];

export const partners: { title: string; body: string; to?: string; cta?: string }[] = [
  { title: "Real Estate Professionals", body: "Strategic financing guidance, proactive communication and client education for the people you represent." },
  { title: "Builders & Developers", body: "Let’s explore construction, buyer qualification and end-buyer financing opportunities for your projects.", to: "/builders-developers", cta: "Explore builder and developer financing" },
  { title: "Housing & Community Organizations", body: "Collaboration on mortgage readiness and sustainable homeownership for the households you serve." },
];

export const calculators: HomeLink[] = [
  { title: "Texas Mortgage Payment", body: "Estimate a monthly payment with Texas property taxes and insurance in view.", to: "/calculators/texas-mortgage-payment", cta: "Open calculator" },
  { title: "Homebuying Budget", body: "Work from a comfortable payment toward a price range.", to: "/calculators/homebuying-budget", cta: "Open calculator" },
  { title: "VA Entitlement", body: "See how remaining entitlement affects your next VA purchase.", to: "/calculators/va-entitlement", cta: "Open calculator" },
  { title: "Temporary Buydown", body: "Compare the early payment relief with what it costs.", to: "/calculators/temporary-buydown", cta: "Open calculator" },
  { title: "Rental Portfolio Planner", body: "Model how one home can become the next rental.", to: "/calculators/rental-portfolio-planner", cta: "Open planner" },
  { title: "FHA vs. Conventional", body: "Put both loans side by side using your own numbers.", to: "/calculators/fha-vs-conventional", cta: "Open calculator" },
];

// The 2011 Pinnacle Club award stays on /about only.
export const shalandaFacts = [
  "20+ years of banking experience",
  "Former bank branch manager",
  "Senior Loan Originator, NMLS #554554",
  "Secure Choice Lending, NMLS #1689518",
  "Licensed in Texas",
];
