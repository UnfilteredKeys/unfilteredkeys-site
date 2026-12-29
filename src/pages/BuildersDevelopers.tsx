import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

// Builders & Developers: business-purpose projects and the buyers who follow them.
// Homeowners building their own home belong on /construction-renovation-loans-texas.
// Styles: .ivt-* (shared investor pages) and .bd-* in src/index.css.

const starts = [
  {
    label: "Spec and vertical construction",
    title: "Building to sell or to hold",
    body: "A spec home or other vertical construction meant for sale or rental is a business-purpose request. It is reviewed differently from an owner building a home to live in. I start with the lot, the plans, the budget, your building history and the planned exit. Whether a request can move forward depends on the project and the program.",
  },
  {
    label: "Acquisition and bridge timing",
    title: "Closing before the longer plan is ready",
    body: "A short-term bridge may be considered for an acquisition, or for the stretch between finished work and a sale or rental loan. It is not construction funding, and it should begin with how you plan to leave it.",
    link: { to: "/bridge-loans", label: "How a bridge loan review works" },
  },
  {
    label: "Small developer projects",
    title: "Phases, and the exit for each one",
    body: "For a small multi-unit or multi-lot project, I ask how the work is phased, what has to be finished before the next phase starts, and whether each unit will be sold or held. I cannot promise land or development financing. Some requests fall outside what I can take for review, and I would rather tell you that early.",
  },
  {
    label: "End-buyer financing",
    title: "Alongside the lenders you already use",
    body: "If you have a preferred lender, I am not asking you to replace that relationship. I can be one more option for buyers who want a comparison, or whose income or loan type needs a different review. Every buyer chooses their own lender and qualifies for their own mortgage.",
    link: { to: "/second-look", label: "The Second-Look Experience for buyers" },
  },
];

const checklist = [
  ["Location", "Where the project is, and what is around it."],
  ["Lot control", "Owned, under contract or still being negotiated."],
  ["Units", "How many homes or units, and what type."],
  ["Budget", "A working number for land, site work, construction and carrying costs."],
  ["Timeline", "When you expect to start, finish and sell or lease."],
  ["Sale or hold", "Which units you plan to sell and which you plan to keep."],
];

const faqs = [
  {
    q: "Do you finance spec homes?",
    a: "Spec homes and other vertical construction projects can be brought to me for a business-purpose review. Whether a project can move forward depends on the property, the plans, the budget, the builder's history and the program. A review is not a commitment to lend.",
  },
  {
    q: "Is a bridge loan the same as a construction loan?",
    a: "No. A short-term bridge may be considered for an acquisition or for a transition to a sale or a rental loan. Funding for the construction work itself is a separate review.",
  },
  {
    q: "Can you work with my buyers if I already have a preferred lender?",
    a: "Yes. I can be an additional option alongside your existing relationships. Each buyer chooses their own lender and qualifies for their own mortgage.",
  },
  {
    q: "Is this for someone building their own home?",
    a: "No. Building or renovating a home you plan to live in is an owner-occupied loan, covered on the construction and renovation loans page.",
  },
];

const cta = (
  <a className="ivt-button" href={BOOKING_LINKS.discovery} target="_blank" rel="noopener noreferrer">
    Book a 15-Minute Builder Conversation
  </a>
);

const BuildersDevelopers = () => (
  <>
    <SEO {...seoMeta.buildersDevelopers} faqs={faqs} />
    <div className="ivt-page bd-page">
      <section className="ivt-hero" aria-labelledby="bd-h1">
        <div className="ivt-wrap bd-hero-grid">
          <div>
            <p className="ivt-kicker">Builders &amp; Developers</p>
            <h1 id="bd-h1">Who finances the build, and who finances the buyer?</h1>
            <p className="ivt-lede">
              Those are two separate reviews, and each one affects the other. I look at your project and the people
              who will eventually buy it in the same conversation, so the plan for one does not surprise the other.
            </p>
            {cta}
          </div>
          <div className="bd-hero-aside">
            <p>
              <strong>The project</strong>
              Lot, plans, budget, timeline and exit, reviewed as a business-purpose request.
            </p>
            <p>
              <strong>The buyers</strong>
              Each one qualifies for their own mortgage, ideally before the home is finished.
            </p>
          </div>
        </div>
      </section>

      <section className="ivt-section ivt-section--white" aria-labelledby="bd-two-sides">
        <div className="ivt-wrap">
          <div className="ivt-heading">
            <p className="ivt-kicker">Two sides of one project</p>
            <h2 id="bd-two-sides">The loan that builds it is not the loan that sells it.</h2>
            <p>
              I spent part of my career at a builder’s in-house lender, so the buyer side of a new home is familiar
              work. Planning both sides early is the point of this conversation.
            </p>
          </div>
          <div className="bd-tracks">
            <article className="bd-track">
              <p className="ivt-row-label">Financing the project</p>
              <h3>What it takes to get it built</h3>
              <p>
                I help you frame the request the way a lender will read it: who controls the land, what is being
                built, what it costs, how long it takes and how the loan is repaid.
              </p>
              <p>
                Then I tell you plainly whether it is a request I can take for review. Eligibility varies by
                property, program and state.
              </p>
            </article>
            <article className="bd-track">
              <p className="ivt-row-label">Financing the buyers</p>
              <h3>What it takes to get it closed</h3>
              <p>
                A finished home still needs a buyer with an approved loan. I can speak with your buyers early, so
                questions about income, credit and loan type come up well before the closing date.
              </p>
              <p>Their financing is their own decision and their own approval.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="ivt-section" aria-labelledby="bd-starts">
        <div className="ivt-wrap">
          <div className="ivt-heading">
            <p className="ivt-kicker">Where the conversation starts</p>
            <h2 id="bd-starts">Four situations I can look at with you.</h2>
            <p>
              These are scenarios for review, not a product list. Nothing here is a statement of program
              availability or a commitment to lend.
            </p>
          </div>
          <div className="ivt-rows">
            {starts.map((row) => (
              <article className="ivt-row" key={row.title}>
                <div>
                  <p className="ivt-row-label">{row.label}</p>
                  <h3>{row.title}</h3>
                </div>
                <div>
                  <p>{row.body}</p>
                  {row.link && <Link className="clh-link" to={row.link.to}>{row.link.label}</Link>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ivt-section ivt-section--white" aria-labelledby="bd-example">
        <div className="ivt-wrap bd-example">
          <div>
            <p className="ivt-kicker">A practical example</p>
            <h2 id="bd-example">Four homes on lots you control.</h2>
          </div>
          <div className="bd-example-body">
            <p>
              Say you control four lots and plan to build four homes for sale. Before we talk about a loan, I would
              ask whether the homes start together or one after another, what the budget assumes for site work and
              carrying costs, and what happens if the first home takes longer to sell than you planned.
            </p>
            <p>
              In the same conversation we would talk about the buyers: the likely price range, the kinds of loans
              they tend to use, and when I can start speaking with them so an approval is in hand before the home
              is finished.
            </p>
            <p className="bd-fine">This is an illustration, not a quote or a commitment to lend.</p>
          </div>
        </div>
      </section>

      <section className="ivt-section" aria-labelledby="bd-checklist">
        <div className="ivt-wrap">
          <div className="ivt-heading">
            <p className="ivt-kicker">For the first conversation</p>
            <h2 id="bd-checklist">Six things to have in mind.</h2>
          </div>
          <ul className="bd-checklist" aria-labelledby="bd-checklist">
            {checklist.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <p className="bd-after-list">
            Rough answers are fine. You do not need documents for a first conversation, and please do not send
            financial records by email or text.
          </p>
        </div>
      </section>

      <section className="ivt-section ivt-section--white" aria-labelledby="bd-faq">
        <div className="ivt-wrap ivt-split">
          <div>
            <p className="ivt-kicker">Quick answers</p>
            <h2 id="bd-faq">What builders ask me first.</h2>
          </div>
          <div className="ivt-list">
            {faqs.map(({ q, a }) => (
              <article key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ivt-section" aria-labelledby="bd-boundary">
        <div className="ivt-wrap">
          <div className="ivt-note">
            <p className="ivt-kicker">Good to know</p>
            <h2 id="bd-boundary">I would rather say no early than maybe for months.</h2>
            <p>
              Eligibility varies by property, program and state. Beyond Texas, only select business-purpose
              opportunities may be considered for review.
            </p>
            <p>If a project is not one I can help with, I will tell you, and where I can, what kind of review would fit it.</p>
            <nav className="ivt-related" aria-label="Related financing pages">
              <Link className="clh-link" to="/investors">Investor financing: DSCR and portfolio</Link>
              <Link className="clh-link" to="/commercial-real-estate-financing">Commercial real estate financing</Link>
              <Link className="clh-link" to="/construction-renovation-loans-texas">Building your own home instead?</Link>
              <Link className="clh-link" to="/agents">For real estate agents</Link>
            </nav>
          </div>
        </div>
      </section>

      <section className="ivt-close" aria-labelledby="bd-close">
        <div className="ivt-wrap">
          <h2 id="bd-close">Tell me about the project before the financing is urgent.</h2>
          <p>
            Bring the location, the lots, the unit count, a working budget and your timeline. We will sort out which
            questions belong to the project and which belong to its buyers.
          </p>
          {cta}
        </div>
      </section>
    </div>
  </>
);

export default BuildersDevelopers;
