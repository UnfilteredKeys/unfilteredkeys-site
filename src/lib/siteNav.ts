// Single source for header and footer navigation. Every `to` must be a real
// route in src/App.tsx; siteLinks.test.ts fails on a dead link.
export type NavChild = { to: string; label: string };
export type NavItem = { label: string; to?: string; children?: NavChild[] };

export const SITE_NAV: NavItem[] = [
  {
    label: "Buy a Home",
    children: [
      { to: "/buy", label: "Buying Overview" },
      { to: "/first-time-buyers", label: "First-Time Buyers" },
      { to: "/conventional-loan-texas", label: "Conventional Loans" },
      { to: "/fha-loan-texas", label: "FHA Loans" },
      { to: "/down-payment-assistance-texas", label: "Down Payment Assistance" },
    ],
  },
  {
    label: "VA & Military",
    children: [
      { to: "/va-loan-texas", label: "VA Loan Overview" },
      { to: "/killeen-va-loan", label: "Killeen and Fort Hood" },
      { to: "/houston-va-loan", label: "Houston VA Loans" },
      { to: "/pcs-to-portfolio", label: "PCS to Portfolio" },
      { to: "/va-loan-faq-texas", label: "VA Loan FAQ" },
    ],
  },
  { label: "Refinance", to: "/refinance" },
  { label: "Investors", to: "/investors" },
  {
    label: "Specialty Financing",
    children: [
      { to: "/investors", label: "Self-Employed Borrowers" },
      { to: "/construction-renovation-loans-texas", label: "Construction and Renovation" },
      { to: "/physician-loan-texas", label: "Physician Loans" },
      { to: "/mortgage-review", label: "Second-Look Mortgage Review" },
    ],
  },
  { label: "For Partners", to: "/agents" },
  {
    label: "Resources",
    children: [
      { to: "/calculators", label: "Mortgage Calculators" },
      { to: "/guide", label: "Consumer Guide" },
      { to: "/playbook", label: "90-Day Playbook" },
      { to: "/blog", label: "Blog" },
    ],
  },
  { label: "About", to: "/about" },
];

export const FOOTER_EXPLORE: NavChild[] = [
  { label: "About", to: "/about" },
  { label: "Buy a Home", to: "/buy" },
  { label: "Free Guide", to: "/guide" },
  { label: "Calculators", to: "/calculators" },
  { label: "Blog", to: "/blog" },
  { label: "For Agents", to: "/agents" },
  { label: "Military Wealth Strategy", to: "/pcs-to-portfolio" },
  { label: "VA Loans in Killeen & Fort Hood", to: "/killeen-va-loan" },
];

export const FOOTER_AREAS: NavChild[] = [
  { label: "Killeen & Fort Hood", to: "/killeen-va-loan" },
  { label: "Copperas Cove", to: "/copperas-cove-va-loan" },
  { label: "Temple", to: "/temple-tx-mortgage" },
  { label: "Georgetown", to: "/georgetown-tx-mortgage" },
  { label: "Round Rock", to: "/round-rock-tx-mortgage" },
  { label: "Austin", to: "/austin-tx-mortgage" },
  { label: "San Antonio", to: "/san-antonio-tx-mortgage" },
  { label: "Houston", to: "/houston-tx-mortgage" },
  { label: "Dallas", to: "/dallas-tx-mortgage" },
  { label: "El Paso", to: "/el-paso-va-loan" },
];
