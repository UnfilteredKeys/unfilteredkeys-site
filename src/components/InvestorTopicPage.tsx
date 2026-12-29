import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

type Row = { label?: string; title: string; body: string; link?: { to: string; label: string } };

export type InvestorTopic = {
  seo: { title: string; description: string; canonical: string };
  kicker: string;
  h1: string;
  lede: string;
  scenarios: { kicker: string; heading: string; intro: string; rows: Row[] };
  review: { kicker: string; heading: string; rows: Row[] };
  boundary: { kicker: string; heading: string; paragraphs: string[] };
  related: { to: string; label: string }[];
  close: { heading: string; body: string };
};

// Shared layout for the bridge, commercial and assisted living pages. Styles: .ivt-* in src/index.css.
const InvestorTopicPage = ({ topic }: { topic: InvestorTopic }) => (
  <>
    <SEO {...topic.seo} />
    <div className="ivt-page">
      <section className="ivt-hero" aria-labelledby="ivt-h1">
        <div className="ivt-wrap">
          <p className="ivt-kicker">{topic.kicker}</p>
          <h1 id="ivt-h1">{topic.h1}</h1>
          <p className="ivt-lede">{topic.lede}</p>
          <a className="ivt-button" href={BOOKING_LINKS.discovery} target="_blank" rel="noopener noreferrer">
            Book a Free Call
          </a>
        </div>
      </section>

      <section className="ivt-section ivt-section--white" aria-labelledby="ivt-scenarios">
        <div className="ivt-wrap">
          <div className="ivt-heading">
            <p className="ivt-kicker">{topic.scenarios.kicker}</p>
            <h2 id="ivt-scenarios">{topic.scenarios.heading}</h2>
            <p>{topic.scenarios.intro}</p>
          </div>
          <div className="ivt-rows">
            {topic.scenarios.rows.map((row) => (
              <article className="ivt-row" key={row.title}>
                <div>
                  {row.label && <p className="ivt-row-label">{row.label}</p>}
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

      <section className="ivt-section" aria-labelledby="ivt-review">
        <div className="ivt-wrap ivt-split">
          <div>
            <p className="ivt-kicker">{topic.review.kicker}</p>
            <h2 id="ivt-review">{topic.review.heading}</h2>
          </div>
          <div className="ivt-list">
            {topic.review.rows.map((row) => (
              <article key={row.title}>
                <h3>{row.title}</h3>
                <p>{row.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ivt-section ivt-section--white" aria-labelledby="ivt-boundary">
        <div className="ivt-wrap">
          <div className="ivt-note">
            <p className="ivt-kicker">{topic.boundary.kicker}</p>
            <h2 id="ivt-boundary">{topic.boundary.heading}</h2>
            {topic.boundary.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <nav className="ivt-related" aria-label="Related financing pages">
              {topic.related.map((link) => (
                <Link className="clh-link" to={link.to} key={link.to}>{link.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="ivt-close" aria-labelledby="ivt-close">
        <div className="ivt-wrap">
          <h2 id="ivt-close">{topic.close.heading}</h2>
          <p>{topic.close.body}</p>
          <a className="ivt-button" href={BOOKING_LINKS.discovery} target="_blank" rel="noopener noreferrer">
            Book a Free Call
          </a>
        </div>
      </section>
    </div>
  </>
);

export default InvestorTopicPage;
