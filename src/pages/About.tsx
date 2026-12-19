import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
import awardCredentialSlide from "@/assets/award-credential-slide.jpg";
import awardStagePhoto from "@/assets/award-stage-photo.jpg";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const application = "https://scl.my1003app.com/554554/register";

const howIWork = [
  {
    title: "Comparing offers",
    body:
      "Say you have a Loan Estimate from a builder’s lender and a quote from your bank. We read them side by side: rate, APR, points, credits, closing costs, payment and cash to close. If the offer you already have is the stronger one, I will say so.",
    to: "/second-look",
    link: "The Second-Look Experience",
  },
  {
    title: "VA loans",
    body:
      "VA loans are where I go deepest. Entitlement, BAH and PCS timing all shape the loan, so we work through them together before we talk about a payment.",
    to: "/va-loan-texas",
    link: "VA loans in Texas",
  },
  {
    title: "Construction and renovation",
    body:
      "Building or improving a home is financed differently from buying one. One-time close, VA renovation and FHA 203(k) loans each suit a different kind of project.",
    to: "/construction-renovation-loans-texas",
    link: "Construction and renovation loans",
  },
  {
    title: "Complex income",
    body:
      "Self-employed, 1099 and contract income are documented differently from a salary. For physicians, a signed contract and student debt are part of the picture.",
    to: "/physician-loan-texas",
    link: "Physician loans in Texas",
  },
  {
    title: "Investors",
    body:
      "With a DSCR loan, the rental income from the property is what qualifies, rather than your personal income.",
    to: "/investors",
    link: "Financing for investors",
  },
];

const markets = [
  { label: "Military market", places: "Killeen · Temple · Harker Heights", note: "Fort Hood corridor: VA loans, DPA, first-time buyers" },
  { label: "Rural eligible", places: "Copperas Cove · Gatesville · Kempner", note: "Coryell County: USDA eligible areas, VA, FHA" },
  { label: "High growth", places: "Round Rock · Georgetown · Cedar Park", note: "Williamson County: new construction, conventional, jumbo" },
  { label: "Major metro", places: "Dallas-Fort Worth · Houston · San Antonio", note: "Full program access statewide" },
  { label: "West Texas", places: "El Paso · Abilene", note: "Fort Bliss, Dyess AFB: VA loans" },
  { label: "Medical corridor", places: "Temple · Austin Metro", note: "Scott & White, UT Southwestern: physician loans" },
];

const destinations = [
  { to: "/killeen-va-loan", label: "Killeen" },
  { to: "/copperas-cove-va-loan", label: "Copperas Cove" },
  { to: "/temple-tx-mortgage", label: "Temple" },
  { to: "/round-rock-tx-mortgage", label: "Round Rock" },
  { to: "/georgetown-tx-mortgage", label: "Georgetown" },
  { to: "/austin-tx-mortgage", label: "Austin" },
  { to: "/san-antonio-tx-mortgage", label: "San Antonio" },
  { to: "/houston-tx-mortgage", label: "Houston" },
  { to: "/dallas-tx-mortgage", label: "Dallas" },
  { to: "/el-paso-va-loan", label: "El Paso" },
  { to: "/calculators", label: "Calculators" },
];

const AboutPage = () => (
  <>
    <SEO {...seoMeta.about} />

    <div className="cl-home cla-page cl-about about-page">
      <section className="clh-hero" aria-labelledby="about-heading">
        <div className="clh-wrap clh-hero-grid">
          <div>
            <p className="clh-kicker">Meet Shalanda Smith</p>
            <h1 className="clh-h1" id="about-heading">
              Experience shapes the way I see a mortgage.
            </h1>
            <p className="clh-lede">
              Two buyers can qualify for the very same loan and still need different things from it. One wants the
              lowest payment on a home they plan to keep. The other expects to move in a few years and cares more
              about what it costs to get in and out.
            </p>
            <p className="clh-lede">
              So before I recommend anything, I ask a practical question: what does this loan need to do for you?
            </p>
            <p className="clh-hero-note">NMLS #554554 · Secure Choice Lending · NMLS #1689518</p>
          </div>

          <div className="clh-portrait">
            <img
              src="/about-headshot.jpg"
              alt="Shalanda Smith, Texas mortgage broker"
              width="440"
              height="550"
              {...{ fetchpriority: "high" }}
            />
          </div>
        </div>
      </section>

      <section className="clh-section cla-white" aria-labelledby="about-story-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">My story</p>
            <h2 className="clh-h2" id="about-story-heading">
              I did not plan on a career in mortgage.
            </h2>
          </div>
          <div className="cab-prose">
            <p>
              I was a bank branch manager in Austin when the news came down: effective immediately, we were also
              responsible for mortgage production. I asked, “Who’s my loan officer?” The answer was, “You are.” I
              almost quit on the spot.
            </p>
            <p>
              Instead, I was introduced to Mr. Macy. Old school and gregarious, he was the kind of loan officer who
              sat in the meeting with me and thought through the file with me until I believed I could do this. I
              leaned in.
            </p>
            <p>
              My branch served physicians, surgeons and business owners. I joined an internal medical board
              alongside private bankers, investment advisers and senior management, and I learned that a
              physician’s career keeps its own calendar: new residents in March, private practice buy-ins in
              September.
            </p>
            <p>
              In 2011 I was ranked #2 in total loan production in my region, named Elite Leader for the district
              and recognized as a Medical Cabinet member.
            </p>

            <figure className="cab-awards">
              <div>
                <img
                  src={awardCredentialSlide}
                  alt="Pinnacle Club credential slide: Shalanda Smith, ranked #2 in total loan production, Elite Leader, Medical Cabinet Member"
                  width="1264"
                  height="848"
                  loading="lazy"
                />
                <img
                  src={awardStagePhoto}
                  alt="Shalanda Smith receiving the Pinnacle Club award on stage"
                  width="1264"
                  height="848"
                  loading="lazy"
                />
              </div>
              <figcaption>
                Pinnacle Club, 2011. Ranked #2 in total loan production, Elite Leader, Medical Cabinet Member.
              </figcaption>
            </figure>

            <aside className="my-8 border-t pt-5" style={{ borderColor: "var(--cl-line)" }} aria-label="Industry leadership credential">
              <p className="clh-kicker">Vice President | NAHREP Austin</p>
              <p className="clh-fineprint" style={{ marginTop: 8 }}>2020–2021</p>
            </aside>

            <p>
              A mentor told me that if I really wanted to learn this business, I should go work for a builder. So I
              did. At a builder’s in-house lender I learned down payment assistance and how to manage a pipeline
              that never stopped. Then came the moment I realized I had more than 70 active loans and could not
              picture one of my own clients. I knew I wanted to work differently.
            </p>
            <p>
              The years that followed took me to retail lenders and back into banking. Today I am a mortgage broker
              with Secure Choice Lending, where I can look across lenders and programs for the loan that fits the
              person in front of me.
            </p>
            <p className="cab-sig">
              Shalanda Smith
              <span>Senior Loan Originator · NMLS #554554 · Secure Choice Lending · NMLS #1689518</span>
            </p>
          </div>
        </div>
      </section>

      <section className="clh-section" aria-labelledby="about-work-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">How I work</p>
            <h2 className="clh-h2" id="about-work-heading">
              Start with the goal. Then compare the options.
            </h2>
            <p className="clh-lede">
              Here is what that looks like for the situations I see most often.
            </p>
          </div>
          <div>
            <ul className="cla-rows">
              {howIWork.map(({ title, body, to, link }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <p>
                    <Link className="clh-link" to={to}>
                      {link}
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
            <p className="clh-fineprint">All loans are subject to credit approval and program guidelines.</p>
          </div>
        </div>
      </section>

      <section className="clh-section cla-white" aria-labelledby="about-markets-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Where I work</p>
            <h2 className="clh-h2" id="about-markets-heading">
              Licensed statewide. Rooted in Central Texas.
            </h2>
            <p className="clh-lede">
              I serve all of Texas, and my roots are in the Central Texas markets where military families, medical
              professionals and first-time buyers need a broker who knows the area.
            </p>
          </div>
          <div>
            <ul className="cab-markets">
              {markets.map(({ label, places, note }) => (
                <li key={label}>
                  <span className="cab-market-label">{label}</span>
                  <h3>{places}</h3>
                  <p>{note}</p>
                </li>
              ))}
            </ul>
            <nav className="cla-links" aria-label="Texas pages and tools">
              {destinations.map(({ to, label }) => (
                <Link className="clh-link" to={to} key={to}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section
        className="clh-section"
        id="beyond-the-mortgage"
        aria-labelledby="about-beyond-heading"
        style={{ paddingBlock: "clamp(40px, 5vw, 64px)" }}
      >
        <div className="clh-wrap cla-two">
          <div>
            <h2 className="clh-h2" id="about-beyond-heading">Beyond the Mortgage</h2>
          </div>
          <div className="cab-prose">
            <p>My commitment to homeownership extends beyond the closing table.</p>
            <p>I first got involved with Frameworks CDC in 2017 as a volunteer teaching their homebuyer class. I’ve served on the board for seven years and was recently elected Vice Chairperson.</p>
            <p>
              In 2020 and 2021, I served as Vice President of the Austin chapter of the National Association of Hispanic Real Estate Professionals (NAHREP), supporting its mission of advancing sustainable Hispanic homeownership.
            </p>
            <p>
              My experience in industry leadership has reinforced the importance of financial education, access to resources and meaningful partnerships in creating opportunities for homeownership.
            </p>
          </div>
        </div>
      </section>

      <section className="ab-team" aria-labelledby="about-team-heading">
        <div className="ab-team-inner">
          <h2 id="about-team-heading">Meet My Support Team</h2>
          <p className="ab-team-intro"><em>Behind every successful mortgage broker is a team that keeps her grounded. Mine happens to have four paws each.</em></p>
          <div className="ab-team-grid">
            <div className="ab-team-member">
              <h3>Kaya</h3>
              <p className="ab-team-title">Production Manager</p>
              <p className="ab-team-bio">Kaya is the boss, and she makes no apologies for it. She's a little reserved when meeting new people and prefers to conduct her own due diligence before extending her trust. Once you're in, you're in. She's loving, affectionate and fiercely devoted to her inner circle.</p>
            </div>
            <div className="ab-team-member">
              <h3>Marley</h3>
              <p className="ab-team-title">Loan Assistant</p>
              <p className="ab-team-bio">Small in stature and generous with affection, Marley has never met a stranger. He's particularly fond of Zoom meetings, where he somehow manages to secure a spot on my lap regardless of what's on the agenda. If you've been on a video call with me, there's a good chance you've already met him.</p>
            </div>
          </div>
          <p className="ab-team-note"><em>Mortgage lending is a big part of my life, but these two remind me to slow down, enjoy the little things and occasionally step away from my desk.</em></p>
        </div>
      </section>

      <section className="clh-section clh-final" aria-labelledby="about-talk-heading">
        <div className="clh-wrap">
          <p className="clh-kicker">Let’s Talk</p>
          <h2 className="clh-h2" id="about-talk-heading">
            Tell me what you are trying to do.
          </h2>
          <p className="clh-lede">
            Book a free call and we will start with your goals. If you are ready to move forward, you can begin your
            application.
          </p>
          <div className="clh-actions">
            <a className="clh-btn clh-btn--primary" href={BOOKING_LINKS.discovery} {...external}>
              Book a Free Call
            </a>
            <a className="clh-btn clh-btn--ghost" href={application} {...external}>
              Start Your Pre-Approval
            </a>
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

export default AboutPage;
