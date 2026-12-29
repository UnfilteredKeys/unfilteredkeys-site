import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const CALL_URL = BOOKING_LINKS.discovery;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const reasons = [
  {
    title: "Lower the total monthly obligation",
    copy: "A lower rate can help, but taxes, insurance, mortgage insurance, term, and financed costs determine whether the full payment actually improves.",
    href: "#refinance-test",
    link: "See the refinance test",
  },
  {
    title: "Change the loan structure",
    copy: "A refinance may replace an adjustable rate, shorten or extend the term, remove certain mortgage-insurance costs, or move into a program that better fits the borrower.",
    href: "#refinance-paths",
    link: "Compare refinance paths",
  },
  {
    title: "Use available equity",
    copy: "Cash-out financing may consolidate debt, fund improvements, or support another goal. The new balance, payment, equity position, and Texas homestead rules must all be considered.",
    href: "#texas-cash-out",
    link: "Read the Texas cash-out rules",
  },
];

const review = [
  {
    number: "01",
    title: "Benefit",
    copy: "Define the objective first. A lower rate is not automatically a better loan if the payment barely changes, the term restarts, or the transaction adds significant cost.",
  },
  {
    number: "02",
    title: "Cost",
    copy: "Review lender charges, title, appraisal, prepaid items, discount points, mortgage insurance, and any costs added to the balance.",
  },
  {
    number: "03",
    title: "Time",
    copy: "Compare the monthly savings with the cost to refinance and how long you expect to keep the loan. A benefit that takes years to recover may not fit your plan.",
  },
];

const paths = [
  {
    title: "Rate-and-term refinance",
    copy: "Primarily changes the rate, term, or loan program without using the transaction to receive significant cash. Eligibility and documentation depend on the existing and new loan.",
  },
  {
    title: "Streamline refinance",
    copy: "Some government-backed loans offer streamlined options. Appraisal, income, credit, seasoning, payment-history, and benefit requirements vary by program and lender.",
  },
  {
    title: "Cash-out refinance",
    copy: "Replaces the existing mortgage with a larger loan and converts part of the equity to cash. Texas homestead transactions carry additional constitutional requirements.",
  },
];

const texasRules = [
  {
    title: "Confirm the lien history",
    copy: "Do not assume the current loan is a standard rate-and-term mortgage. Prior equity or cash-out financing can materially change the available options.",
  },
  {
    title: "Build the timeline before promising a closing date",
    copy: "Texas disclosures, seasoning rules, appraisal timing, rescission rights, and lender review may affect how quickly the transaction can close.",
  },
  {
    title: "Protect the equity after closing",
    copy: "Receiving cash is only one side of the decision. We also review the new balance, payment, remaining equity, and the cost of converting short-term debt into long-term mortgage debt.",
  },
];

const programLinks = [
  { to: "/va-loan-texas", label: "Review VA loan guidance" },
  { to: "/conventional-loan-texas", label: "Review conventional financing" },
  { to: "/self-employed-mortgages-texas", label: "Review self-employed and asset-based options" },
  { to: "/investors", label: "Explore investor and DSCR options" },
];

const RefinancePage = () => (
  <>
    <SEO {...seoMeta.refinance} />

    <div className="cl-home cla-page clp-page refi-page">
      <section className="clh-hero" aria-labelledby="refi-heading">
        <div className="clh-wrap clh-hero-grid">
          <div>
            <p className="clh-kicker">Refinancing in Texas</p>
            <h1 className="clh-h1" id="refi-heading">
              A lower rate is only useful when the full math works.
            </h1>
            <p className="clh-lede">
              Refinancing can reduce cost, change the loan structure, or provide access to equity. The decision should begin with your objective, not a mailer promising a payment that leaves half the story out.
            </p>
            <div className="clh-actions">
              <a className="clh-btn clh-btn--primary" href={CALL_URL} {...external}>
                Book a Free Call
              </a>
              <a className="clh-btn clh-btn--ghost" href="#refinance-goals">
                Start with your goal
              </a>
            </div>
          </div>
          <p className="clp-note">
            We compare the new payment, closing costs, loan balance, recovery time, and future flexibility before calling a refinance worthwhile.
          </p>
        </div>
      </section>

      <section className="clh-section cla-white cla-anchor" id="refinance-goals" aria-labelledby="refi-goals-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Why homeowners refinance</p>
            <h2 className="clh-h2" id="refi-goals-heading">
              Start with the problem the new loan needs to solve.
            </h2>
            <p className="clh-lede">
              Different goals require different loan structures. Combining them into one “lowest rate” conversation is how expensive decisions get dressed up as savings.
            </p>
          </div>
          <ul className="cla-rows clp-goals">
            {reasons.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <p>
                  <a className="clh-link" href={item.href}>
                    {item.link}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="clh-section cla-anchor" id="refinance-test" aria-labelledby="refi-test-heading">
        <div className="clh-wrap">
          <div className="clp-head">
            <p className="clh-kicker">The refinance test</p>
            <h2 className="clh-h2" id="refi-test-heading">
              Savings require more than a smaller rate.
            </h2>
            <p className="clh-lede">
              The comparison should show what changes now, what the transaction costs, and how long the expected benefit takes to materialize.
            </p>
          </div>
          <ol className="clp-trio clp-trio--words">
            {review.map((item) => (
              <li key={item.number}>
                <span className="clp-step">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="clh-section cla-stone cla-anchor" id="refinance-paths" aria-labelledby="refi-paths-heading">
        <div className="clh-wrap">
          <div className="clp-head">
            <p className="clh-kicker">Common refinance paths</p>
            <h2 className="clh-h2" id="refi-paths-heading">
              The right path depends on the current loan and the goal.
            </h2>
            <p className="clh-lede">
              Program rules change, and “streamline” never means automatic approval. We verify the current requirements before recommending a structure.
            </p>
          </div>
          <ul className="clp-index">
            {paths.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="clh-section cla-white cla-anchor" id="texas-cash-out" aria-labelledby="refi-texas-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Texas homestead rules</p>
            <h2 className="clh-h2" id="refi-texas-heading">
              Cash-out refinancing in Texas needs its own review.
            </h2>
            <p className="clh-lede">
              Texas constitutional rules can affect available equity, required disclosures, timing, fees, and future refinance options. A prior cash-out transaction can also change how a later refinance must be structured.
            </p>
            <p className="clh-fineprint">
              This is general mortgage education, not legal advice. Current Texas requirements and the existing lien history must be reviewed for the specific property and transaction.
            </p>
          </div>
          <ul className="cla-rows">
            {texasRules.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="clh-section" aria-labelledby="refi-programs-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Program-specific guidance</p>
            <h2 className="clh-h2" id="refi-programs-heading">
              VA, conventional, FHA, and investment loans do not refinance the same way.
            </h2>
            <p className="clh-lede">
              The current loan, occupancy, entitlement, equity, income documentation, payment history, and property type determine which paths deserve a real comparison.
            </p>
          </div>
          <ul className="clp-doors">
            {programLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="clh-section clh-final" aria-labelledby="refi-talk-heading">
        <div className="clh-wrap">
          <h2 className="clh-h2" id="refi-talk-heading">
            Let’s determine whether refinancing solves the problem or simply restarts the clock.
          </h2>
          <p className="clh-lede">
            Bring the current mortgage statement and your goal. We will compare the available structure using the full cost, not a headline rate.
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

export default RefinancePage;
