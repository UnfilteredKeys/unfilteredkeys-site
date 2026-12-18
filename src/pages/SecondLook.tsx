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

const steps = [
  { title: "Start with a conversation", body: "Book a free 30-minute call. Tell me what you have been offered or what you were told." },
  { title: "Look at the whole picture", body: "We talk through the structure, the cost and the trade-offs of what is in front of you, in plain language." },
  { title: "Decide what comes next", body: "You may find the offer you have is the right one. If another path is worth exploring, I will tell you what it would involve." },
];

export default function SecondLook() {
  return (
    <>
      <SEO {...seoMeta.secondLook} />

      <div className="cl-home">
        <section className="clh-hero" aria-labelledby="second-look-heading">
          <div className="clh-wrap clh-split">
            <div>
              <p className="clh-kicker">Second-Look Experience</p>
              <h1 className="clh-h1" id="second-look-heading">
                A fresh perspective before you commit.
              </h1>
              <p className="clh-lede">
                If you are comparing financing from a builder, a bank or a lender your real estate agent referred, or
                you were previously declined, a second look can help you understand your options before you decide.
              </p>
              <div className="clh-actions">
                <a className="clh-btn clh-btn--primary" href={BOOKING_LINKS.discovery} {...external}>
                  Schedule a Conversation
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

        <section className="clh-section clh-insights" aria-labelledby="second-look-steps">
          <div className="clh-wrap">
            <div className="clh-head">
              <div>
                <p className="clh-kicker">How it works</p>
                <h2 className="clh-h2" id="second-look-steps">
                  Three simple steps.
                </h2>
              </div>
            </div>
            <div className="clh-post-grid">
              {steps.map((step, index) => (
                <article className="clh-post" key={step.title}>
                  <span className="clh-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="clh-section clh-final" aria-labelledby="second-look-next">
          <div className="clh-wrap">
            <h2 className="clh-h2" id="second-look-next">
              Already own your home?
            </h2>
            <p className="clh-lede">
              The Mortgage Review is for current homeowners with questions about the mortgage they already have.
            </p>
            <div className="clh-actions">
              <Link className="clh-btn clh-btn--ghost" to="/mortgage-review">
                Request a Mortgage Review
              </Link>
            </div>
            <p className="clh-after-actions">
              <Link className="clh-link" to="/blog/va-loan-denied-manual-underwrite">
                Told no by another lender? Read this first →
              </Link>
            </p>
            <p className="clh-fineprint">Shalanda Smith, NMLS #554554 · Secure Choice Lending, NMLS #1689518</p>
          </div>
        </section>
      </div>
    </>
  );
}
