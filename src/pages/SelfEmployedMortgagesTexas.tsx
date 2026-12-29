import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

// Self-employed and asset-based financing for a home the reader buys or refinances in Texas.
// Two deep-linked sections: #business-income and #asset-based (see ScrollToTop for hash scrolling).
// Rental property qualified on its own rent (DSCR) belongs on /investors.
// Styles: .ivt-* and .bd-* (shared) plus .sem-* in src/index.css.

const incomePaths = [
  {
    label: "Where I start",
    title: "Tax return review",
    body: "A mortgage review usually works from the income your returns report after business expenses, not from what the business takes in. I read your personal and business returns together, look at how the income has moved from year to year, and note which expenses a program may treat differently, such as depreciation. Sometimes the returns support more than an owner expects.",
  },
  {
    label: "Business or personal statements",
    title: "Bank statement review",
    body: "Deposits are not the same as income. In a bank statement review, the lender reads a period of statements, sets aside transfers between your own accounts and deposits that are not business revenue, and accounts for business expenses before arriving at an income figure. Whether business or personal statements fit depends on how money moves through your accounts and on the program.",
  },
  {
    label: "Revenue and expenses",
    title: "Profit and loss statement review",
    body: "A profit and loss statement summarizes what the business earned and spent over a period. Some programs may consider one, often with rules about who prepares it and what records support it. It is read alongside the rest of your file, not in place of it.",
  },
];

const assetPoints = [
  {
    label: "What may count",
    title: "Eligible assets",
    body: "Checking, savings, brokerage and retirement accounts may be considered, depending on the program. Account type matters: some are counted in full, some in part, and some not at all. The lender documents that the assets are yours and that you can reach them.",
  },
  {
    label: "How it works",
    title: "From a balance to a monthly figure",
    body: "Asset depletion is a calculation. Eligible assets, after the funds you need to close, are spread over a period set by the program. The result is a monthly figure that may be used as qualifying income, alone or alongside other income.",
  },
  {
    label: "What still applies",
    title: "The rest of the review",
    body: "Credit, the property, how you will occupy the home and the funds needed for closing and reserves are all still reviewed. Using assets to qualify changes how income is documented. It does not remove the review.",
  },
];

const checklist = [
  ["How you are paid", "Salary from your own company, owner draws, distributions, 1099 income or a mix."],
  ["Your business", "How long you have owned it, your share of ownership and how it is set up."],
  ["How you file", "Whether your recent personal and business returns are filed, and roughly what they show."],
  ["Where the money lands", "A business account, a personal account or both."],
  ["Savings you may draw on", "The types of accounts you hold. General figures are enough."],
  ["The home and the plan", "Buying or refinancing, how you will use the home and your timing."],
];

const faqs = [
  {
    q: "Can I buy or refinance a home in Texas if I am self-employed?",
    a: "Self-employed people buy and refinance homes in Texas regularly. The review usually starts with personal and business tax returns. If those do not reflect your ability to repay, other documentation paths may be considered, depending on the program and your file. A review is not an approval.",
  },
  {
    q: "Does a bank statement review mean I do not need tax returns?",
    a: "Not as a blanket rule. Some programs document income from bank statements rather than from tax return income, but what else is required varies by program. I review standard income documentation first, because it is often the simpler path.",
  },
  {
    q: "Are all of my deposits counted as income?",
    a: "No. Transfers between your own accounts and deposits that are not business revenue are set aside, and business expenses are accounted for before an income figure is reached.",
  },
  {
    q: "What is asset depletion?",
    a: "It is a calculation that spreads eligible assets over a period set by the program to produce a monthly figure that may be used as qualifying income. Which assets count, and how much of each, depends on the account type and the program.",
  },
  {
    q: "Is this the same as a DSCR loan?",
    a: "No. A DSCR review is for rental property and looks at the property's rent against its payment. This page is about qualifying you personally for a home you are buying or refinancing.",
  },
];

const cta = (
  <a className="ivt-button" href={BOOKING_LINKS.discovery} target="_blank" rel="noopener noreferrer">
    Book a Free Call
  </a>
);

const SelfEmployedMortgagesTexas = () => (
  <>
    <SEO {...seoMeta.selfEmployed} faqs={faqs} />
    <div className="ivt-page bd-page sem-page">
      <section className="ivt-hero" aria-labelledby="sem-h1">
        <div className="ivt-wrap bd-hero-grid">
          <div>
            <p className="ivt-kicker">Self-employed &amp; asset-based home financing in Texas</p>
            <h1 id="sem-h1">Does your income look different on paper than it does in real life?</h1>
            <p className="ivt-lede">
              If you own a business, work for yourself, or plan to draw on savings instead of a paycheck, a mortgage
              review asks different questions. I start with your standard income documents, then look at the other
              ways income may be documented for a home you are buying or refinancing.
            </p>
            {cta}
          </div>
          <nav className="bd-hero-aside sem-jump" aria-label="On this page">
            <p>
              <strong>Business owners and the self-employed</strong>
              Tax returns, bank statements and profit and loss review.
              <Link className="clh-link" to="#business-income">Go to business income</Link>
            </p>
            <p>
              <strong>Buyers and homeowners with savings</strong>
              Using eligible assets to document qualifying income.
              <Link className="clh-link" to="#asset-based">Go to asset-based qualifying</Link>
            </p>
          </nav>
        </div>
      </section>

      <section className="ivt-section ivt-section--white" aria-labelledby="sem-first">
        <div className="ivt-wrap ivt-split">
          <div>
            <p className="ivt-kicker">Where every review starts</p>
            <h2 id="sem-first">Standard documentation comes first.</h2>
          </div>
          <div className="sem-prose">
            <p>
              Before I suggest anything else, I look at what your tax returns and regular income records already
              support. That path is often the most direct one, so it deserves a real look before we set it aside.
            </p>
            <p>
              If it does not reflect your ability to repay, we talk about other ways to document income. A different
              path means different documentation, reviewed just as carefully. It is not a way around the review.
            </p>
            <p className="bd-fine">
              Eligibility varies by program and by file. Nothing here is a statement of program availability or a
              commitment to lend.
            </p>
          </div>
        </div>
      </section>

      <section className="ivt-section sem-anchor" id="business-income" aria-labelledby="sem-business" tabIndex={-1}>
        <div className="ivt-wrap">
          <div className="ivt-heading">
            <p className="ivt-kicker">Business income</p>
            <h2 id="sem-business">If you own a business or work for yourself</h2>
            <p>
              Good tax planning lowers taxable income, and that same number is often what a mortgage review reads.
              These are the three reviews I walk through with owners, in this order.
            </p>
          </div>
          <div className="ivt-rows">
            {incomePaths.map((row) => (
              <article className="ivt-row" key={row.title}>
                <div>
                  <p className="ivt-row-label">{row.label}</p>
                  <h3>{row.title}</h3>
                </div>
                <div>
                  <p>{row.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="bd-example-body sem-scenario">
            <p className="ivt-row-label">An illustration</p>
            <h3>A contractor whose returns show less than the business earns</h3>
            <p>
              Say you have run a contracting company for several years. Revenue is steady, and your returns show
              modest income after equipment and vehicle expenses. I would begin with the returns to see what they
              support once those expenses are read the way a mortgage review reads them. If that falls short, we
              would look at whether your business statements tell a clearer story, and what a lender would set aside
              before counting any of it.
            </p>
            <p className="bd-fine">This is an illustration, not a quote or a commitment to lend.</p>
          </div>
        </div>
      </section>

      <section className="ivt-section ivt-section--white sem-anchor" id="asset-based" aria-labelledby="sem-assets" tabIndex={-1}>
        <div className="ivt-wrap">
          <div className="ivt-heading">
            <p className="ivt-kicker">Asset-based qualifying</p>
            <h2 id="sem-assets">If you plan to qualify with savings and investments</h2>
            <p>
              Some people have substantial savings and little monthly income to show: after a business sale, in
              retirement, or between chapters. Eligible assets may be used to document qualifying income, which is
              often called asset depletion.
            </p>
          </div>
          <div className="ivt-rows">
            {assetPoints.map((row) => (
              <article className="ivt-row" key={row.title}>
                <div>
                  <p className="ivt-row-label">{row.label}</p>
                  <h3>{row.title}</h3>
                </div>
                <div>
                  <p>{row.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="bd-example-body sem-scenario sem-scenario--tint">
            <p className="ivt-row-label">An illustration</p>
            <h3>A homeowner who sold a business and wants to refinance</h3>
            <p>
              Say you sold your company last year and now live on savings and investments. Your returns no longer
              show the income they once did. I would look at which accounts may be eligible, what you would keep
              aside for closing and reserves, and whether the resulting monthly figure fits the payment you have in
              mind. If you also have other income, we would look at how the two work together.
            </p>
            <p className="bd-fine">This is an illustration, not a quote or a commitment to lend.</p>
          </div>
        </div>
      </section>

      <section className="ivt-section" aria-labelledby="sem-dscr">
        <div className="ivt-wrap">
          <div className="ivt-note">
            <p className="ivt-kicker">A useful distinction</p>
            <h2 id="sem-dscr">This page is about qualifying you. DSCR is about a rental property.</h2>
            <p>
              Everything above is personal qualification for a home you are buying or refinancing. A DSCR review is
              different: it is for rental property, and it compares the property's rent with its payment instead of
              documenting your own income.
            </p>
            <nav className="ivt-related" aria-label="Rental property financing">
              <Link className="clh-link" to="/investors">Financing a rental property: DSCR and portfolio</Link>
            </nav>
          </div>
        </div>
      </section>

      <section className="ivt-section ivt-section--white" aria-labelledby="sem-checklist">
        <div className="ivt-wrap">
          <div className="ivt-heading">
            <p className="ivt-kicker">For the first conversation</p>
            <h2 id="sem-checklist">Six things to have in mind.</h2>
          </div>
          <ul className="bd-checklist" aria-labelledby="sem-checklist">
            {checklist.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <p className="bd-after-list">
            Rough answers are fine. You do not need documents for a first conversation, and please do not send tax
            returns, bank statements or account numbers by email or text.
          </p>
        </div>
      </section>

      <section className="ivt-section" aria-labelledby="sem-faq">
        <div className="ivt-wrap ivt-split">
          <div>
            <p className="ivt-kicker">Quick answers</p>
            <h2 id="sem-faq">What owners and savers ask me first.</h2>
          </div>
          <div className="ivt-list">
            {faqs.map(({ q, a }) => (
              <article key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </article>
            ))}
            <nav className="ivt-related" aria-label="Related pages">
              <Link className="clh-link" to="/buy">Buying a home</Link>
              <Link className="clh-link" to="/refinance">Refinancing</Link>
              <Link className="clh-link" to="/second-look">Second-Look Experience</Link>
            </nav>
          </div>
        </div>
      </section>

      <section className="ivt-close" aria-labelledby="sem-close">
        <div className="ivt-wrap">
          <h2 id="sem-close">Tell me how you earn and what you are planning.</h2>
          <p>
            We will start with what your standard documents support, then talk through whether another way of
            documenting income is worth a closer look.
          </p>
          {cta}
        </div>
      </section>
    </div>
  </>
);

export default SelfEmployedMortgagesTexas;
