import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const CALL_URL = BOOKING_LINKS.homebuyer;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const foundations = [
  {
    title: "A payment that fits your life",
    copy: "We begin with the full monthly cost, including principal, interest, Texas property taxes, homeowners insurance, mortgage insurance when required, and HOA dues.",
  },
  {
    title: "Cash planned beyond the down payment",
    copy: "Closing costs, prepaid taxes and insurance, inspections, earnest money, and reserves all belong in the plan before you write an offer.",
  },
  {
    title: "A file ready for the right program",
    copy: "Income, credit, assets, military service, property type, and future plans determine which financing path deserves a closer look.",
  },
];

const process = [
  {
    number: "01",
    title: "Learn",
    copy: "We review your goals and financial picture, then identify the decisions that matter now.",
  },
  {
    number: "02",
    title: "Plan",
    copy: "We compare realistic payment and cash-to-close scenarios and build the right timeline.",
  },
  {
    number: "03",
    title: "Prepare",
    copy: "We complete the pre-approval and make sure you understand the numbers before the house search gets serious.",
  },
  {
    number: "04",
    title: "Purchase",
    copy: "Once under contract, we coordinate the financing milestones through underwriting and closing.",
  },
];

const pathways = [
  {
    title: "First-Time Buyers",
    copy: "Build your readiness plan, compare low-down-payment options, and understand the real cash needed to buy.",
    to: "/first-time-buyers",
  },
  {
    title: "VA Loans",
    copy: "Use your earned benefit with a strategy that accounts for entitlement, residual income, funding-fee status, and the property.",
    to: "/va-loan-texas",
  },
  {
    title: "Conventional and FHA",
    copy: "Compare flexibility, mortgage insurance, upfront costs, and long-term payment instead of choosing by headline alone.",
    to: "/calculators/fha-vs-conventional",
  },
  {
    title: "Down Payment Assistance",
    copy: "Evaluate available assistance alongside the first-mortgage rate, repayment terms, eligibility, and time you expect to keep the home.",
    to: "/down-payment-assistance-texas",
  },
  {
    title: "Self-Employed and Business Owners",
    copy: "Explore tax return, bank-statement, P&L, and asset-based qualification when traditional income documentation does not tell the full story.",
    to: "/self-employed-mortgages-texas",
  },
  {
    title: "Physicians and Professionals",
    copy: "Compare professional programs, conventional financing, and VA eligibility around contract income, student debt, and career stage.",
    to: "/physician-loan-texas",
  },
];

const texasChecks = [
  "Review the full estimated payment before deciding what to offer.",
  "Understand earnest money, option fees, inspections, and appraisal costs.",
  "Coordinate seller credits and rate options with the actual contract.",
  "Keep financing decisions connected to your timeline and future plans.",
];

const BuyAHomePage = () => (
  <>
    <SEO
      title="Buy a Home in Texas | Mortgage Strategy | Keys by Shalanda"
      description="Plan your Texas home purchase with clear guidance on affordability, cash to close, loan options, pre-approval, and the contract-to-closing process."
      canonical="/buy"
    />

    <div className="cl-home cla-page clp-page buy-page">
      <section className="clh-hero" aria-labelledby="buy-heading">
        <div className="clh-wrap clh-hero-grid">
          <div>
            <p className="clh-kicker">Buy a Home in Texas</p>
            <h1 className="clh-h1" id="buy-heading">
              A good home purchase starts before the offer.
            </h1>
            <p className="clh-lede">
              The goal is not simply to get approved. It is to understand the payment, protect your cash, choose the right financing, and enter the market prepared to make a sound decision.
            </p>
            <div className="clh-actions">
              <a className="clh-btn clh-btn--primary" href={CALL_URL} {...external}>
                Book a Free Call
              </a>
              <a className="clh-btn clh-btn--ghost" href="#purchase-timeline">
                See the purchase timeline
              </a>
            </div>
          </div>
          <p className="clp-note">
            The right price range is the one that still lets the rest of your life work.
          </p>
        </div>
      </section>

      <section className="clh-section cla-white" aria-labelledby="buy-numbers-heading">
        <div className="clh-wrap">
          <div className="clp-head">
            <p className="clh-kicker">Before pre-approval</p>
            <h2 className="clh-h2" id="buy-numbers-heading">
              Three numbers should make sense together.
            </h2>
            <p className="clh-lede">
              Your monthly payment, total cash needed, and remaining reserves are more useful than a maximum approval amount by itself.
            </p>
          </div>
          <ol className="clp-trio">
            {foundations.map((item, index) => (
              <li key={item.title}>
                <span className="clp-figure" aria-hidden="true">{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="clh-section cla-anchor" id="purchase-timeline" aria-labelledby="buy-timeline-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">The purchase process</p>
            <h2 className="clh-h2" id="buy-timeline-heading">
              Learn. Plan. Prepare. Purchase.
            </h2>
          </div>
          <ol className="clp-timeline">
            {process.map((step) => (
              <li key={step.number}>
                <span className="clp-step">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="clh-section cla-stone" aria-labelledby="buy-paths-heading">
        <div className="clh-wrap">
          <div className="clp-head">
            <p className="clh-kicker">Find your financing path</p>
            <h2 className="clh-h2" id="buy-paths-heading">
              Different borrowers need different strategies.
            </h2>
            <p className="clh-lede">
              Start with the path closest to your situation. Final eligibility, pricing, and program terms are confirmed after reviewing the complete file.
            </p>
          </div>
          <ul className="clp-index">
            {pathways.map((path) => (
              <li key={path.title}>
                <h3>{path.title}</h3>
                <div>
                  <p>{path.copy}</p>
                  <Link className="clh-link" to={path.to}>
                    Explore this path<span className="sr-only">: {path.title}</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="clh-section cla-white" aria-labelledby="buy-texas-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Texas details matter</p>
            <h2 className="clh-h2" id="buy-texas-heading">
              The contract and the financing have to work together.
            </h2>
            <p className="clh-lede">
              Property taxes, insurance, option and financing deadlines, seller credits, appraisal timing, and new-construction tax estimates can all change the numbers. We update the strategy as the property becomes specific.
            </p>
            <div className="cla-links">
              <Link className="clh-link" to="/calculators">
                Explore the mortgage calculators
              </Link>
            </div>
          </div>
          <ul className="cla-checks">
            {texasChecks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="clh-section clh-final" aria-labelledby="buy-talk-heading">
        <div className="clh-wrap">
          <h2 className="clh-h2" id="buy-talk-heading">
            Let’s build the plan before the house makes the decision for you.
          </h2>
          <p className="clh-lede">
            A strategy call gives you a clear starting point, whether you are ready to buy now or preparing for later.
          </p>
          <div className="clh-actions">
            <a className="clh-btn clh-btn--primary" href={CALL_URL} {...external}>
              Book a Free Call
            </a>
          </div>
        </div>
      </section>
    </div>
  </>
);

export default BuyAHomePage;
