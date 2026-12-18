import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const situations = [
  "You are comparing financing offered through a builder",
  "You have a quote from your bank",
  "Your real estate agent referred you to a lender",
  "You were previously declined somewhere else",
];

const comparisons = [
  {
    title: "Loan Estimates, side by side",
    body:
      "The Loan Estimate is the standard form a lender provides after you apply. Reading two of them line by line, for the same loan type and as close to the same day as possible, is the fairest way to compare.",
  },
  {
    title: "Interest rate and APR",
    body:
      "The interest rate drives your principal and interest payment. APR also reflects certain fees and points, expressed as a yearly rate, so two offers with the same rate can carry different APRs.",
  },
  {
    title: "Points and lender credits",
    body:
      "Points are paid at closing in exchange for a lower rate. Lender credits work the other way: a higher rate in exchange for money toward closing costs. Neither is good or bad on its own. It depends on how long you expect to keep the loan.",
  },
  {
    title: "Closing costs",
    body:
      "Lender fees, title charges, prepaid taxes and insurance, and escrow deposits. Some are set by the lender and some are not, so we look at which ones actually differ between offers.",
  },
  {
    title: "Builder incentive conditions",
    body:
      "Builder incentives often come with conditions, such as using an affiliated lender or closing by a certain date. We read what the incentive is tied to and what it is worth in the full comparison. Sometimes the builder’s offer is the stronger one, and if it is, I will say so.",
  },
  {
    title: "Payment and cash to close",
    body:
      "The full monthly payment, including estimated taxes, insurance and any mortgage insurance, and the total you would bring to closing. On a newly built home, the property tax estimate deserves a careful look.",
  },
];

const steps = [
  { title: "Start with a conversation", body: "Book a free 30-minute call. Tell me what you have been offered or what you were told." },
  { title: "Look at the whole picture", body: "We talk through the structure, the cost and the trade-offs of what is in front of you, in plain language." },
  { title: "Decide what comes next", body: "You may find the offer you have is the right one. If another path is worth exploring, I will tell you what it would involve." },
];

const prepare = [
  "The Loan Estimate or written quote from each lender you are comparing",
  "Any builder incentive terms you were given in writing",
  "Your contract dates: option period, financing deadline and target closing date",
  "If you were declined, the reason you were given",
  "The questions you most want answered",
];

// Visible answers only: this list is the single source for the questions on this page.
const faqs = [
  {
    q: "Is a second look a loan application?",
    a: "No. It is a conversation about the offers or the answer you already have. There is no application and no credit pull to have that conversation. If you later decide to apply, I will ask your permission first.",
  },
  {
    q: "Do I have to switch lenders?",
    a: "No. The point is to understand what you have been offered. Sometimes the offer in front of you is the right fit, and you leave the call more confident in it.",
  },
  {
    q: "Can I keep a builder’s incentive if I use a different lender?",
    a: "It depends on the builder’s written terms. Some incentives are tied to using the builder’s affiliated lender and some are not. We look at what the incentive is worth and compare the full cost both ways.",
  },
  {
    q: "What is the difference between the interest rate and the APR?",
    a: "The interest rate is the cost of borrowing the loan balance. The APR also reflects certain fees and points, expressed as a yearly rate. Comparing both helps you see when a lower rate comes with higher upfront costs.",
  },
  {
    q: "I was declined by another lender. Does that mean I can’t buy?",
    a: "Not necessarily, and not automatically yes either. It depends on why. Guidelines can differ between lenders and loan programs, so another path may exist, subject to qualification. Sometimes the honest answer is that it is not time yet, and we talk about what would change that.",
  },
  {
    q: "When is the best time for a second look?",
    a: "As early as you can, ideally before contract deadlines pass. Changing lenders late in a purchase can affect your closing date, so timing is part of what we talk through.",
  },
  {
    q: "Should I send you my documents first?",
    a: "No. Please don’t send Loan Estimates, statements or personal financial details by regular email, text or this site. Have them in front of you for the call. If a closer look is needed afterward, I will give you a secure way to share them.",
  },
];

export default function SecondLook() {
  return (
    <>
      <SEO {...seoMeta.secondLook} />

      <div className="cl-home cla-page">
        <section className="clh-hero cla-hero" aria-labelledby="second-look-heading">
          <div className="clh-wrap clh-split">
            <div>
              <p className="clh-kicker">Second-Look Experience · For homebuyers</p>
              <h1 className="clh-h1" id="second-look-heading">
                A fresh perspective before you commit.
              </h1>
              <p className="clh-lede">
                A second look is a free conversation about the financing you have been offered. We compare the
                rate, APR, points, credits, closing costs, payment and cash to close, so you can see what is
                actually different between offers before you decide.
              </p>
              <div className="clh-actions">
                <a className="clh-btn clh-btn--primary" href={BOOKING_LINKS.discovery} {...external}>
                  Schedule a Conversation
                </a>
                <a className="clh-btn clh-btn--ghost" href="#second-look-compare">
                  See What We Compare
                </a>
              </div>
              <p className="clh-fineprint">
                A second look is a conversation, not a loan application. It is not a guarantee of approval or a
                commitment to lend.
              </p>
            </div>
            <aside className="clh-card" aria-labelledby="second-look-who">
              <h2 id="second-look-who">A second look may help if</h2>
              <ul>
                {situations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="clh-card-note">
                Please don’t send documents or personal financial details through this site. We start with a call.
              </p>
            </aside>
          </div>
        </section>

        <section className="clh-section cla-white cla-anchor" id="second-look-compare" aria-labelledby="second-look-compare-heading">
          <div className="clh-wrap cla-two">
            <div>
              <p className="clh-kicker">What we compare</p>
              <h2 className="clh-h2" id="second-look-compare-heading">
                The same six things, on every offer.
              </h2>
              <p className="clh-lede">
                Two offers can look alike on rate and still cost very different amounts. Looking at the same items
                on each one shows where the difference really is.
              </p>
              <p className="cla-links">
                <Link className="clh-link" to="/calculators/texas-mortgage-payment">
                  Texas mortgage payment calculator
                </Link>
                <Link className="clh-link" to="/calculators/temporary-buydown">
                  Temporary buydown calculator
                </Link>
                <Link className="clh-link" to="/calculators/fha-vs-conventional">
                  FHA vs. conventional comparison
                </Link>
                <Link className="clh-link" to="/calculators/homebuying-budget">
                  Homebuying budget calculator
                </Link>
              </p>
              <p className="clh-fineprint">
                Calculators give estimates from the numbers you enter. They are not a loan offer or a quote.
              </p>
            </div>
            <ul className="cla-rows">
              {comparisons.map(({ title, body }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="clh-section" aria-labelledby="second-look-declined">
          <div className="clh-wrap cla-two">
            <div>
              <p className="clh-kicker">If you were declined</p>
              <h2 className="clh-h2" id="second-look-declined">
                A no from one lender is information, not always the final answer.
              </h2>
            </div>
            <div>
              <ul className="cla-rows">
                <li>
                  <h3>Start with the reason</h3>
                  <p>
                    A lender that declines an application gives a reason. That reason tells us whether the issue
                    is the loan program, the documentation, the timing or the property.
                  </p>
                </li>
                <li>
                  <h3>Other pathways may exist</h3>
                  <p>
                    Guidelines differ between lenders and loan programs. Depending on the reason, a different
                    program, different documentation or a plan with a timeline may be worth exploring. Any
                    pathway is subject to qualification.
                  </p>
                </li>
                <li>
                  <h3>Sometimes the answer is not yet</h3>
                  <p>
                    If another path is not realistic today, I will tell you plainly and explain what would need
                    to change. A second look is never a promise of approval.
                  </p>
                </li>
              </ul>
              <p className="cla-links">
                <Link className="clh-link" to="/blog/va-loan-denied-manual-underwrite">
                  Told no by another lender? Read this first
                </Link>
                <Link className="clh-link" to="/blog/va-new-construction-vs-renovation-loan">
                  Is new construction right for you?
                </Link>
                <Link className="clh-link" to="/buy">
                  Buying a home in Texas
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="clh-section cla-white" aria-labelledby="second-look-steps">
          <div className="clh-wrap">
            <div className="clh-head">
              <div>
                <p className="clh-kicker">How it works</p>
                <h2 className="clh-h2" id="second-look-steps">
                  Three simple steps.
                </h2>
              </div>
            </div>
            <ol className="clh-post-grid cla-steps">
              {steps.map((step, index) => (
                <li className="clh-post" key={step.title}>
                  <span className="clh-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="cla-two cla-prepare">
              <div>
                <h3 className="cla-h3">What to have in front of you</h3>
                <p className="clh-lede">
                  Nothing is required to book the call. These make the conversation more useful if you have them.
                </p>
              </div>
              <div>
                <ul className="cla-checks">
                  {prepare.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="cla-note">
                  Keep these with you during the call. Please don’t send them by regular email, text or this site.
                  If a closer look is needed, I will give you a secure way to share them.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="clh-section" aria-labelledby="second-look-faq">
          <div className="clh-wrap cla-two">
            <div>
              <p className="clh-kicker">Questions</p>
              <h2 className="clh-h2" id="second-look-faq">
                Questions buyers ask
              </h2>
              <div className="clh-actions">
                <a className="clh-btn clh-btn--ghost" href={BOOKING_LINKS.discovery} {...external}>
                  Schedule a Conversation
                </a>
              </div>
            </div>
            <div className="cla-faq">
              {faqs.map(({ q, a }) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="clh-section clh-final" aria-labelledby="second-look-next">
          <div className="clh-wrap">
            <p className="clh-kicker">Already a homeowner?</p>
            <h2 className="clh-h2" id="second-look-next">
              Already own your home?
            </h2>
            <p className="clh-lede">
              The Second-Look Experience is for buyers who are still choosing a loan. The Mortgage Review is for
              current homeowners with questions about the mortgage they already have.
            </p>
            <div className="clh-actions">
              <Link className="clh-btn clh-btn--ghost" to="/mortgage-review">
                Request a Mortgage Review
              </Link>
            </div>
            <p className="clh-fineprint">
              For information only. Not a commitment to lend or an offer of credit. All loans are subject to credit
              approval and program guidelines. Shalanda Smith, NMLS #554554 · Secure Choice Lending, NMLS #1689518.
              Equal Housing Opportunity.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
