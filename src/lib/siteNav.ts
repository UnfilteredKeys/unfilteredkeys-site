// Single source for header and footer navigation. Every `to` must be a real
// route in src/App.tsx (a `#section` after it is allowed); siteLinks.test.ts fails on a dead link.
import { BOOKING_LINKS } from "./bookingLinks";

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
      { to: "/second-look", label: "Second-Look Experience" },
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
  {
    label: "Refinance",
    children: [
      { to: "/refinance", label: "Refinance Overview" },
      { to: "/mortgage-review", label: "Mortgage Review" },
    ],
  },
  {
    label: "Investors & Commercial",
    children: [
      { to: "/investors", label: "DSCR and Portfolio Financing" },
      { to: "/bridge-loans", label: "Bridge Loans" },
      { to: "/commercial-real-estate-financing", label: "Commercial Real Estate" },
      { to: "/assisted-living-financing", label: "Assisted Living Facilities" },
    ],
  },
  {
    label: "Specialty Financing",
    children: [
      { to: "/self-employed-mortgages-texas#business-income", label: "Self-Employed and Business Owners" },
      { to: "/construction-renovation-loans-texas", label: "Construction and Renovation" },
      { to: "/physician-loan-texas", label: "Physician Loans" },
      { to: "/self-employed-mortgages-texas#asset-based", label: "Asset-Based Financing" },
      { to: "/assisted-living-financing", label: "Assisted Living Facilities" },
    ],
  },
  { label: "Builders & Developers", to: "/builders-developers" },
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

// Footer columns. `to` is an in-site route; `href` is an existing external booking link.
export type FooterLink = { label: string; to?: string; href?: string };
export type FooterColumn = {
  title: string;
  links: FooterLink[];
  secondaryLinks?: FooterLink[];
  corporateNote?: { title: string; description: string };
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "About Shalanda", to: "/about" },
      { label: "For Agents", to: "/agents" },
      { label: "Builders & Developers", to: "/builders-developers" },
      { label: "Schedule a Partner Conversation", href: BOOKING_LINKS.partner },
      { label: "Mortgage Review", to: "/mortgage-review" },
      { label: "Second-Look Experience", to: "/second-look" },
    ],
  },
  {
    title: "Loan Programs",
    links: [
      { label: "Buy a Home", to: "/buy" },
      { label: "VA & Military", to: "/va-loan-texas" },
      { label: "Refinance", to: "/refinance" },
      { label: "Self-Employed & Asset-Based", to: "/self-employed-mortgages-texas" },
      { label: "Real Estate Investors", to: "/investors" },
      { label: "Construction & Renovation", to: "/construction-renovation-loans-texas" },
      { label: "Physician Loans", to: "/physician-loan-texas" },
    ],
  },
  {
    title: "Tools & Calculators",
    links: [
      { label: "All Calculators", to: "/calculators" },
      { label: "Texas Mortgage Payment", to: "/calculators/texas-mortgage-payment" },
      { label: "Homebuying Budget", to: "/calculators/homebuying-budget" },
      { label: "VA Entitlement", to: "/calculators/va-entitlement" },
      { label: "Temporary Buydown", to: "/calculators/temporary-buydown" },
      { label: "FHA vs. Conventional", to: "/calculators/fha-vs-conventional" },
    ],
  },
  {
    title: "Learning Center",
    links: [
      { label: "Free Guide", to: "/guide" },
      { label: "90-Day Playbook", to: "/playbook" },
      { label: "Military Wealth Strategy", to: "/pcs-to-portfolio" },
      { label: "Blog", to: "/blog" },
    ],
  },
  {
    title: "Legal & Disclosures",
    links: [
      { label: "NMLS Consumer Access", href: "https://www.nmlsconsumeraccess.org/" },
      { label: "Accessibility Statement", to: "/accessibility" },
    ],
    corporateNote: {
      title: "Secure Choice Lending corporate references",
      description: "These links open the corporate website of Secure Choice Lending, the brokerage Shalanda Smith is licensed under.",
    },
    secondaryLinks: [
      { label: "State Licensing", href: "https://securechoicelending.com/state-licensing" },
      { label: "Privacy Policy", href: "https://securechoicelending.com/privacy" },
      { label: "Terms & Conditions", href: "https://securechoicelending.com/terms" },
      { label: "Cookie Policy", href: "https://securechoicelending.com/cookies" },
      { label: "Stop Trigger Leads", href: "https://securechoicelending.com/stop-trigger-leads" },
      { label: "Texas Complaint Notice", href: "https://securechoicelending.com/texas-complaint-notice" },
    ],
  },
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
  { label: "Houston VA Loans", to: "/houston-va-loan" },
  { label: "Austin Physician Loans", to: "/physician-loan-austin-tx" },
  { label: "Dallas Physician Loans", to: "/physician-loan-dallas-tx" },
  { label: "Houston Physician Loans", to: "/physician-loan-houston-tx" },
  { label: "San Antonio Physician Loans", to: "/physician-loan-san-antonio-tx" },
];
