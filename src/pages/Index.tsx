import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import MortgageBriefInvite from "@/components/MortgageBriefInvite";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";
import { formatPostDate, sortedPosts } from "@/content/posts";
import { advisory, calculators, credibility, partners, paths, shalandaFacts, specialties } from "@/content/home";

const application = "https://scl.my1003app.com/554554/register";
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Index() {
  const insights = sortedPosts().slice(0, 3);

  return (
    <>
      <SEO {...seoMeta.home} />

      <div className="cl-home">
        <section className="clh-hero" aria-labelledby="clh-hero-heading">
          <div className="clh-wrap clh-hero-grid">
            <div>
              <p className="clh-kicker">Shalanda Smith · Senior Loan Originator · VA Loan Specialist</p>
              <h1 className="clh-h1" id="clh-hero-heading">
                Mortgage financing with a bigger picture in mind.
              </h1>
              <p className="clh-lede">
                Whether you’re buying your first home, building your next one, expanding your investment portfolio or
                creating homeownership opportunities for others, the right financing strategy makes a difference.
              </p>
              <div className="clh-actions">
                <a className="clh-btn clh-btn--primary" href="#paths">
                  Explore Your Options
                </a>
                <a className="clh-btn clh-btn--ghost" href={BOOKING_LINKS.discovery} {...external}>
                  Book a Free Call
                </a>
              </div>
              <p className="clh-hero-note">NMLS #554554 · Secure Choice Lending · NMLS #1689518</p>
            </div>

            <div className="clh-portrait">
              <img
                src="/headshot.jpg"
                alt="Shalanda Smith, Senior Loan Originator at Secure Choice Lending"
                width="440"
                height="550"
                {...{ fetchpriority: "high" }}
              />
            </div>
          </div>
        </section>

        <section className="clh-strip" aria-label="At a glance">
          <div className="clh-wrap">
            <ul>
              {credibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="clh-section clh-paths" id="paths" aria-labelledby="clh-paths-heading">
          <div className="clh-wrap">
            <div className="clh-head">
              <div>
                <p className="clh-kicker">Choose Your Path</p>
                <h2 className="clh-h2" id="clh-paths-heading">
                  Start with where you’re headed.
                </h2>
              </div>
            </div>
            <div className="clh-path-grid">
              {paths.map((path, index) => (
                <article className="clh-path" key={path.title}>
                  <span className="clh-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{path.title}</h3>
                  <p>{path.body}</p>
                  <Link className="clh-link" to={path.to}>
                    {path.cta} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="clh-section clh-specialty" aria-labelledby="clh-specialty-heading">
          <div className="clh-wrap">
            <div className="clh-head">
              <div>
                <p className="clh-kicker">Specialty Financing</p>
                <h2 className="clh-h2" id="clh-specialty-heading">
                  Financing that recognizes your unique circumstances.
                </h2>
                <p className="clh-lede">
                  Traditional financing isn’t the only path to homeownership. Explore specialized mortgage solutions
                  designed around your income, profession, military benefits and financial goals.
                </p>
              </div>
            </div>
            <div className="clh-specialty-grid">
              {specialties.map((item) => (
                <article className="clh-cell" key={item.title}>
                  <span className="clh-cell-label">{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <Link className="clh-link" to={item.to}>
                    {item.cta} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="clh-section" aria-labelledby="clh-advisory-heading">
          <div className="clh-wrap">
            <p className="clh-kicker">Advisory Services</p>
            <h2 className="clh-h2" id="clh-advisory-heading">
              Clarity before commitment.
            </h2>
            <div className="clh-advisory-grid">
              {advisory.map((item) => (
                <article className="clh-advice" key={item.title}>
                  <span className="clh-cell-label">{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <Link className="clh-btn clh-btn--ghost" to={item.to}>
                    {item.cta}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="clh-section clh-partners" aria-labelledby="clh-partners-heading">
          <div className="clh-wrap">
            <p className="clh-kicker">Strategic Partnerships</p>
            <h2 className="clh-h2" id="clh-partners-heading">
              Creating opportunities through better financing partnerships.
            </h2>
            <p className="clh-lede">
              Successful real estate transactions and sustainable housing opportunities begin with the right
              relationships. I collaborate with professionals and organizations to explore financing strategies that
              support their clients, projects and communities.
            </p>
            <div className="clh-partner-grid">
              {partners.map((partner) => (
                <article className="clh-partner" key={partner.title}>
                  <h3>{partner.title}</h3>
                  <p>{partner.body}</p>
                  {partner.to && <Link className="clh-link" to={partner.to}>{partner.cta}</Link>}
                </article>
              ))}
            </div>
            <div className="clh-actions">
              <Link className="clh-btn clh-btn--light" to="/agents">
                Explore Partnership Opportunities
              </Link>
              <a className="clh-btn clh-btn--outline-light" href={BOOKING_LINKS.partner} {...external}>
                Schedule a Partner Conversation
              </a>
            </div>
          </div>
        </section>

        <section className="clh-section" aria-labelledby="clh-calc-heading">
          <div className="clh-wrap">
            <div className="clh-head">
              <div>
                <p className="clh-kicker">Mortgage Intelligence Center</p>
                <h2 className="clh-h2" id="clh-calc-heading">
                  Make informed decisions before making big decisions.
                </h2>
                <p className="clh-lede">
                  Explore interactive mortgage calculators, financing comparisons and planning tools designed to help
                  you understand your options, evaluate different scenarios and move forward with greater confidence.
                </p>
              </div>
              <Link className="clh-link" to="/calculators">
                See all calculators →
              </Link>
            </div>
            <div className="clh-calc-grid">
              {calculators.map((calc) => (
                <Link className="clh-calc" to={calc.to} key={calc.to}>
                  <h3>{calc.title}</h3>
                  <p>{calc.body}</p>
                  <span>{calc.cta} →</span>
                </Link>
              ))}
            </div>
            <p className="clh-fineprint">
              Calculators give estimates for planning only. They are not a loan offer or a commitment to lend.
            </p>
          </div>
        </section>

        <section className="clh-section clh-meet" aria-labelledby="clh-meet-heading">
          <div className="clh-wrap clh-meet-grid">
            <div className="clh-meet-photo">
              <img
                src="/about-headshot.jpg"
                alt="Shalanda Smith, Senior Loan Originator"
                width="520"
                height="520"
                loading="lazy"
              />
            </div>
            <div>
              <p className="clh-kicker">Meet Shalanda</p>
              <h2 className="clh-h2" id="clh-meet-heading">
                Strategy before sales.
              </h2>
              <p className="clh-lede">
                I help individuals, investors and professional partners understand the decision in front of them, not
                simply reach a closing table. That means honest numbers, plain language, and financing structured
                around what you are actually building.
              </p>
              <ul className="clh-facts">
                {shalandaFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <Link className="clh-link" to="/about">
                Read Shalanda’s story →
              </Link>
            </div>
          </div>
        </section>

        <section className="clh-section clh-quote" aria-label="What clients say">
          <div className="clh-wrap">
            <p className="clh-kicker">What Clients Say</p>
            <figure>
              <blockquote>
                “Shalanda went above and beyond to ensure I received the best possible outcome. It was clear she
                genuinely cared about helping me make the right decisions, not just closing a deal.”
              </blockquote>
              <figcaption>Thomas S. · Texas Homebuyer</figcaption>
            </figure>
          </div>
        </section>

        <section className="clh-section clh-insights" aria-labelledby="clh-insights-heading">
          <div className="clh-wrap">
            <div className="clh-head">
              <div>
                <p className="clh-kicker">Mortgage Insights</p>
                <h2 className="clh-h2" id="clh-insights-heading">
                  Perspective that goes beyond the mortgage.
                </h2>
                <p className="clh-lede">
                  Practical guidance, financing strategies and real-world insights for homebuyers, homeowners,
                  investors and the professionals shaping the future of housing.
                </p>
              </div>
              <div className="clh-head-links">
                <Link className="clh-link" to="/blog">
                  All articles →
                </Link>
                <Link className="clh-link" to="/guide">
                  Free consumer guide →
                </Link>
              </div>
            </div>
            <div className="clh-post-grid">
              {insights.map((post) => (
                <article className="clh-post" key={post.slug}>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <h3>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <Link className="clh-link" to={`/blog/${post.slug}`} aria-label={`Read the article: ${post.title}`}>
                    Read the article →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="clh-newsletter">
          <MortgageBriefInvite variant="brief" />
        </div>

        <section className="clh-section clh-final" aria-labelledby="clh-final-heading">
          <div className="clh-wrap">
            <p className="clh-kicker">Your Next Step</p>
            <h2 className="clh-h2" id="clh-final-heading">
              Let’s find the right path forward.
            </h2>
            <p className="clh-lede">
              Whether you’re exploring your options, evaluating an opportunity or ready to move forward, it starts
              with a conversation.
            </p>
            <div className="clh-actions">
              <a className="clh-btn clh-btn--primary" href={BOOKING_LINKS.discovery} {...external}>
                Book a Free Call
              </a>
              <a className="clh-btn clh-btn--ghost" href={application} {...external}>
                Apply Now
              </a>
            </div>
            <p className="clh-fineprint">Shalanda Smith, NMLS #554554 · Secure Choice Lending, NMLS #1689518</p>
          </div>
        </section>
      </div>
    </>
  );
}
