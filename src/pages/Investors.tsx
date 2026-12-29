import { useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const APPLY_URL = "https://scl.my1003app.com/554554/register";
const CALL_URL = BOOKING_LINKS.discovery;

const options = [
  {
    title: "Bank statement",
    label: "Self-employed",
    body: "May use eligible business or personal deposits to document income when tax returns do not show the full strength of the business, subject to program review.",
  },
  {
    title: "Profit and loss (P&L)",
    label: "Business owners",
    body: "May use a prepared profit-and-loss statement instead of traditional tax-return income, depending on the program and file.",
  },
  {
    title: "Asset-based qualification",
    label: "Asset-rich borrowers",
    body: "Eligible liquid assets may be used to document qualifying income when employment income is limited or no longer the best measure, subject to program review.",
  },
];

type Goal = {
  title: string;
  label: string;
  body: string;
  cta: string;
  to?: string;
  related?: { to: string; label: string }[];
};

const goals: Goal[] = [
  {
    title: "Buy or refinance a rental",
    label: "First rental or next acquisition",
    body: "For a long-term rental or short-term rental, I start with the property's income, expenses and your plan for it. DSCR means debt service coverage ratio: a comparison of rental income with the property's loan payment and housing costs. It focuses on the property rather than your personal income; rent documentation and eligibility still need review.",
    cta: "Book a call about a rental",
  },
  {
    title: "Coordinate a growing portfolio",
    label: "Several properties, one strategy",
    body: "If you are buying or refinancing several properties, portfolio or blanket financing may be worth reviewing. A blanket structure can cover more than one property. I look at the properties together, including cash flow, ownership and how a future sale or refinance would affect the others.",
    cta: "Book a call about your portfolio",
  },
  {
    title: "Acquire, improve and choose the exit",
    label: "Bridge and fix-and-flip review",
    body: "Short-term bridge financing may be considered for acquisition or a transition to sale or rental after rehab. That is separate from financing the rehab itself. For a fix-and-flip, I review the purchase, work budget and planned sale together; any rehab funding must be confirmed separately. Spec and ground-up projects need a construction review.",
    to: "/construction-renovation-loans-texas",
    cta: "Explore builder and construction planning",
    related: [{ to: "/bridge-loans", label: "How a bridge loan review works" }],
  },
  {
    title: "Evaluate a different property type",
    label: "Beyond a single rental home",
    body: "Select multifamily, mixed-use and small commercial scenarios may warrant a business-purpose financing review. I start with the property's use, income, condition and your exit plan rather than assuming it fits a residential rental program.",
    cta: "Book a call about the property",
    related: [
      { to: "/commercial-real-estate-financing", label: "Commercial real estate financing" },
      { to: "/assisted-living-financing", label: "Assisted living facilities" },
    ],
  },
];

const decisions = [
  {
    title: "How is income documented?",
    body: "Deposits, a profit-and-loss statement, tax returns, assets, or the property's rent can each tell a different financial story.",
  },
  {
    title: "What are you financing?",
    body: "A primary home, long-term rental, short-term rental, or fix-and-flip project will not use the same underwriting rules.",
  },
  {
    title: "What matters after closing?",
    body: "Cash reserves, entity ownership, future acquisitions, and the exit strategy should be considered before choosing a loan.",
  },
];

const resources = [
  {
    title: "Run the property numbers",
    body: "Estimate the full Texas payment and compare it with expected rent before you make an offer.",
    to: "/calculators?tab=texas-payment",
    label: "Texas Payment Calculator",
  },
  {
    title: "Model a longer strategy",
    body: "Explore how multiple properties, time, appreciation, and debt reduction may affect a portfolio.",
    to: "/calculators/rental-portfolio-planner",
    label: "Rental Portfolio Planner",
  },
  {
    title: "Military portfolio strategy",
    body: "See how eligible service members may turn a PCS move into a longer-term rental plan.",
    to: "/pcs-to-portfolio",
    label: "PCS to Portfolio",
  },
];

const InvestorsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO {...seoMeta.investors} />
      <style dangerouslySetInnerHTML={{ __html: `
        .investor-page {
          font-family: 'Outfit', sans-serif;
          color: var(--cl-charcoal);
          background: var(--cl-ivory);
          line-height: 1.65;
        }
        .investor-page *, .investor-page *::before, .investor-page *::after { box-sizing: border-box; }
        .investor-page h1, .investor-page h2, .investor-page h3 {
          font-family: 'Lora', Georgia, serif;
          line-height: 1.12;
          letter-spacing: -0.025em;
        }
        .investor-wrap { width: min(1180px, calc(100% - 48px)); margin: 0 auto; }
        .investor-hero { background: var(--cl-tint); padding: 92px 0 88px; }
        .investor-kicker {
          margin: 0 0 18px;
          color: var(--cl-cognac-ink);
          font-family: 'Outfit', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        .investor-hero h1 {
          max-width: 850px;
          margin: 0 0 24px;
          color: var(--cl-charcoal);
          font-size: clamp(40px, 6vw, 68px);
          font-weight: 600;
        }
        .investor-hero-copy {
          max-width: 710px;
          margin: 0 0 34px;
          color: var(--cl-taupe-strong);
          font-size: clamp(17px, 2vw, 20px);
        }
        .investor-actions { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; }
        .investor-primary {
          display: inline-flex;
          padding: 14px 24px;
          border-radius: 0;
          background: var(--cl-olive);
          color: var(--cl-white);
          font-weight: 600;
          text-decoration: none;
        }
        .investor-text-link { color: var(--cl-charcoal); font-weight: 600; text-underline-offset: 5px; }
        .investor-section { padding: 88px 0; }
        .investor-section.white { background: var(--cl-white); }
        .investor-heading { max-width: 720px; margin-bottom: 44px; }
        .investor-heading h2 {
          margin: 0 0 18px;
          color: var(--cl-charcoal);
          font-size: clamp(30px, 4vw, 46px);
          font-weight: 600;
        }
        .investor-heading > p:last-child { margin: 0; color: var(--cl-taupe-strong); font-size: 17px; }
        .investor-options {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1px;
          border: 1px solid rgba(41, 43, 39, 0.12);
          border-radius: 0;
          background: rgba(41, 43, 39, 0.12);
        }
        .investor-option { padding: 30px; background: var(--cl-white); }
        .investor-option span {
          display: block;
          margin-bottom: 10px;
          color: var(--cl-cognac-ink);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .investor-option h3, .investor-decision h3, .investor-resource h3 {
          margin: 0 0 10px;
          color: var(--cl-charcoal);
          font-size: 22px;
        }
        .investor-option p, .investor-decision p, .investor-resource p { margin: 0; color: var(--cl-taupe-strong); }
        .investor-split {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 84px;
          align-items: start;
        }
        .investor-split h2 {
          margin: 0;
          color: var(--cl-charcoal);
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 600;
        }
        .investor-decisions { border-top: 1px solid rgba(41, 43, 39, 0.15); }
        .investor-decision { padding: 26px 0; border-bottom: 1px solid rgba(41, 43, 39, 0.15); }
        .investor-note {
          padding: 54px;
          border-radius: 0;
          background: var(--cl-stone);
          color: var(--cl-charcoal);
        }
        .investor-note h2 { max-width: 700px; margin: 0 0 18px; color: var(--cl-charcoal); font-size: clamp(30px, 4vw, 46px); }
        .investor-note p { max-width: 760px; margin: 0; color: var(--cl-taupe-strong); font-size: 17px; }
        .investor-resources { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; }
        .investor-resource {
          display: flex;
          min-height: 245px;
          flex-direction: column;
          padding: 28px;
          border-top: 3px solid var(--cl-cognac);
          background: var(--cl-white);
        }
        .investor-resource p { flex: 1; }
        .investor-resource a { margin-top: 24px; color: var(--cl-cognac-ink); font-weight: 600; text-decoration: none; }
        .investor-cta { padding: 88px 0; background: var(--cl-stone); color: var(--cl-charcoal); text-align: center; }
        .investor-cta .investor-wrap { max-width: 760px; }
        .investor-cta h2 { margin: 0 0 18px; color: var(--cl-charcoal); font-size: clamp(32px, 5vw, 50px); }
        .investor-cta > div > p { margin: 0 auto 30px; color: var(--cl-taupe-strong); font-size: 17px; }
        @media (max-width: 760px) {
          .investor-wrap { width: min(100% - 32px, 1120px); }
          .investor-hero, .investor-section, .investor-cta { padding: 64px 0; }
          .investor-options, .investor-split, .investor-resources { grid-template-columns: 1fr; }
          .investor-split { gap: 40px; }
          .investor-note { padding: 34px 26px; }
          .investor-resource { min-height: 0; }
        }
      ` }} />

      <main className="investor-page">
        <section className="investor-hero">
          <div className="investor-wrap">
            <p className="investor-kicker">Real estate investor financing</p>
            <h1>Real Estate Investor Financing</h1>
            <p className="investor-hero-copy">
              From your first rental to a growing portfolio, I start with what you want the property to do.
              DSCR, portfolio and project financing each need a different review, not just a different rate quote.
            </p>
            <div className="investor-actions">
              <a className="investor-primary" href={CALL_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Call
              </a>
            </div>
          </div>
        </section>

        <section className="investor-section white">
          <div className="investor-wrap">
            <div className="investor-heading">
              <p className="investor-kicker">Start with your goal</p>
              <h2>What is the next move for your property?</h2>
              <p>
                I use the scenario to frame the review. Eligibility varies by property, program and state.
                Beyond Texas, only select business-purpose opportunities may be considered for review.
                These examples are not a statement of program availability or a commitment to lend.
              </p>
            </div>
            <div className="investor-options">
              {goals.map((goal) => (
                <article className="investor-option" key={goal.title}>
                  <span>{goal.label}</span>
                  <h3>{goal.title}</h3>
                  <p>{goal.body}</p>
                  <div className="investor-actions" style={{ marginTop: "20px" }}>
                    {goal.to ? (
                      <Link className="investor-text-link" to={goal.to}>{goal.cta}</Link>
                    ) : (
                      <a className="investor-text-link" href={CALL_URL} target="_blank" rel="noopener noreferrer">{goal.cta}</a>
                    )}
                    {goal.related?.map((link) => (
                      <Link className="investor-text-link" to={link.to} key={link.to}>{link.label}</Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="investor-section">
          <div className="investor-wrap investor-split">
            <div>
              <p className="investor-kicker">Before the rate quote</p>
              <h2>Start with the structure.</h2>
            </div>
            <div className="investor-decisions">
              {decisions.map((decision) => (
                <article className="investor-decision" key={decision.title}>
                  <h3>{decision.title}</h3>
                  <p>{decision.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="investor-section white">
          <div className="investor-wrap">
            <div className="investor-note">
              <p className="investor-kicker" style={{ color: "var(--cl-cognac-ink)" }}>A useful distinction</p>
              <h2>DSCR is about the property. Alternative documentation is about you.</h2>
              <p>
                Bank statements, a profit-and-loss statement and asset-based qualification are separate paths for
                documenting a self-employed client's financial picture. They are not DSCR. For a primary home or
                another eligible scenario, I review the borrower and intended occupancy as well as the property.
              </p>
              <div className="investor-decisions" style={{ marginTop: "28px" }}>
                {options.map((option) => (
                  <article className="investor-decision" key={option.title}>
                    <h3>{option.title}</h3>
                    <p>{option.body}</p>
                  </article>
                ))}
              </div>
              <p style={{ marginTop: "24px" }}>
                <a className="investor-text-link" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                  Ready now? Apply now
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="investor-section">
          <div className="investor-wrap">
            <div className="investor-heading">
              <p className="investor-kicker">Plan with real numbers</p>
              <h2>Useful tools for the next decision.</h2>
            </div>
            <div className="investor-resources">
              {resources.map((resource) => (
                <article className="investor-resource" key={resource.title}>
                  <h3>{resource.title}</h3>
                  <p>{resource.body}</p>
                  <Link to={resource.to}>{resource.label} →</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="investor-cta">
          <div className="investor-wrap">
            <h2>Bring me the real financial picture.</h2>
            <p>
              Tell me what you own or hope to acquire, how it will be used and what comes next.
              I will help frame the financing questions that need review.
            </p>
            <a className="investor-primary" href={CALL_URL} target="_blank" rel="noopener noreferrer">
              Book a Free Call
            </a>
          </div>
        </section>
      </main>
    </>
  );
};

export default InvestorsPage;
