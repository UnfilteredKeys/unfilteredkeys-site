import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const navy = "var(--cl-charcoal)";
const copper = "var(--cl-cognac-ink)";
const ivory = "var(--cl-charcoal)";
const white = "var(--cl-charcoal)";
const ink = "var(--cl-charcoal)";
const muted = "var(--cl-taupe-strong)";

const section: React.CSSProperties = {
  padding: "clamp(64px, 8vw, 96px) 24px",
};

const inner: React.CSSProperties = {
  maxWidth: "1180px",
  margin: "0 auto",
};

const eyebrow: React.CSSProperties = {
  margin: "0 0 14px",
  color: "var(--cl-cognac-ink)",
  fontFamily: "'Outfit', sans-serif",
  fontSize: "11px",
  fontWeight: 700,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
};

const heading: React.CSSProperties = {
  margin: 0,
  color: "var(--cl-charcoal)",
  fontFamily: "'Lora', Georgia, serif",
  fontSize: "clamp(30px, 4vw, 48px)",
  lineHeight: 1.12,
};

const body: React.CSSProperties = {
  color: "var(--cl-taupe-strong)",
  fontSize: "16px",
  lineHeight: 1.75,
};

const card: React.CSSProperties = {
  padding: "28px",
  background: "var(--cl-white)",
  borderTop: `2px solid var(--cl-cognac)`,
};

const strategyUrl = BOOKING_LINKS.homebuyer;

export default function ConstructionRenovationTexas() {
  const projectPaths = [
    {
      number: "01",
      title: "Build from the ground up",
      text: "Construction financing pays the builder in stages as work is completed. The loan structure must account for the land, plans, builder, budget, appraisal, inspections, draws, and permanent financing.",
    },
    {
      number: "02",
      title: "Buy and renovate",
      text: "A renovation loan can combine the purchase and eligible improvements into one financing plan. Approval is based on the property as it will be after the work, not simply its condition today.",
    },
    {
      number: "03",
      title: "Renovate a home you own",
      text: "For an existing homeowner, the right structure depends on available equity, the size and type of work, current mortgage terms, and whether replacing the first mortgage makes financial sense.",
    },
  ];

  const readiness = [
    ["Scope", "What is being built or changed, and which items are essential versus optional?"],
    ["Budget", "Does the estimate include permits, site work, contingency funds, and realistic allowances?"],
    ["Team", "Will the builder or contractor meet the selected program's approval and documentation requirements?"],
    ["Timeline", "How long will plans, appraisal, permits, closing, construction, and inspections reasonably take?"],
    ["Cash", "What funds are needed for down payment, closing, deposits, overruns, and reserves?"],
    ["Exit", "How and when does construction financing convert to or get replaced by the permanent mortgage?"],
  ];

  const otcQuestions = [
    "Have you successfully closed One-Time Close loans before?",
    "Is there a dedicated construction lending team, and who will I work with?",
    "Who decides builder approval, and what will my builder need to provide?",
    "Who manages construction draws and inspections, and how is each one requested?",
    "What happens to the loan if construction is delayed?",
    "Who is my contact after closing, while the home is being built?",
  ];

  const process = [
    {
      title: "Start with the project, not the product",
      text: "Review the property, land, plans, estimated costs, intended occupancy, available cash, and borrower profile before choosing a program.",
    },
    {
      title: "Verify the builder and budget",
      text: "The lender reviews the builder or contractor, plans, specifications, contract, budget, insurance, and other project documents. Approval standards vary.",
    },
    {
      title: "Appraise the completed result",
      text: "The appraisal generally considers the plans, specifications, budget, and anticipated completed condition. The final value can affect the loan amount and required cash.",
    },
    {
      title: "Close and manage the work",
      text: "Funds are released through a controlled draw process after documented progress. Inspections, change orders, interest, and contingency funds must be managed throughout construction.",
    },
    {
      title: "Complete and convert",
      text: "Final inspections, title updates, insurance, and occupancy documents are completed before the permanent phase begins. The exact conversion process depends on the loan structure.",
    },
  ];

  return (
    <>
      <SEO {...seoMeta.constructionRenovation} />
      <main style={{ background: "var(--cl-tint)", color: "var(--cl-charcoal)", fontFamily: "'Outfit', sans-serif" }}>
        <section style={{ ...section, paddingTop: "clamp(72px, 10vw, 118px)", paddingBottom: "clamp(68px, 9vw, 104px)" }}>
          <div style={{ ...inner, maxWidth: "900px" }}>
            <p style={eyebrow}>Construction and renovation loans in Texas</p>
            <h1 style={{ ...heading, fontSize: "clamp(42px, 7vw, 76px)", maxWidth: "820px" }}>
              Finance the home you plan to create.
            </h1>
            <p style={{ ...body, maxWidth: "690px", margin: "24px 0 32px", fontSize: "18px" }}>
              Ground-up construction and renovation loans can solve problems a standard mortgage cannot. They also require more planning, more documentation, and the right structure before you sign a builder or renovation contract.
            </p>
            <a
              href={strategyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "14px 24px",
                borderRadius: 0,
                background: "var(--cl-olive)",
                color: "var(--cl-white)",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Book a Free Call
            </a>
          </div>
        </section>

        <section style={{ ...section, background: "var(--cl-white)" }}>
          <div style={inner}>
            <p style={eyebrow}>Choose the right path</p>
            <h2 style={{ ...heading, maxWidth: "720px" }}>Construction and renovation are different financing decisions.</h2>
            <p style={{ ...body, maxWidth: "700px", margin: "20px 0 44px" }}>
              The first question is not which loan name sounds best. It is what you are trying to accomplish and how the property, work, and financing must fit together.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "1px", background: "var(--cl-tint)" }}>
              {projectPaths.map((path) => (
                <article key={path.title} style={card}>
                  <span style={{ color: "var(--cl-cognac-ink)", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700 }}>{path.number}</span>
                  <h3 style={{ margin: "16px 0 10px", color: "var(--cl-charcoal)", fontFamily: "'Lora', Georgia, serif", fontSize: "22px" }}>{path.title}</h3>
                  <p style={{ ...body, margin: 0, fontSize: "15px" }}>{path.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section style={section}>
          <div style={inner}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "56px", alignItems: "start" }}>
              <div>
                <p style={eyebrow}>One close or two</p>
                <h2 style={heading}>The number of closings is only part of the comparison.</h2>
              </div>
              <div>
                <p style={{ ...body, marginTop: 0 }}>
                  A one-time-close structure generally combines construction and permanent financing into one transaction. A two-close structure uses separate construction and permanent loans.
                </p>
                <p style={body}>
                  One close may reduce duplicate costs and future qualification risk. Two closes may provide different product or rate choices. Rate locks, modification terms, appraisals, qualification, and closing costs vary by lender and program, so the better structure must be verified for the specific project.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="one-time-close-experience" style={{ ...section, background: "var(--cl-stone)" }} aria-labelledby="otc-experience-heading">
          <div style={inner}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "56px", alignItems: "start" }}>
              <div>
                <p style={eyebrow}>One-Time Close for your primary home</p>
                <h2 id="otc-experience-heading" style={heading}>Experience matters when you're building a home</h2>
              </div>
              <div>
                <p style={{ ...body, marginTop: 0, fontSize: "17px", color: "var(--cl-charcoal)" }}>
                  Building a home asks more of a loan than buying one. I’m certified in One-Time Close financing and work alongside our dedicated internal construction lending team at Secure Choice Lending.
                </p>
                <p style={{ ...body, margin: "16px 0 0" }}>
                  Our team has successfully closed One-Time Close loans, so builder paperwork and financing coordination are familiar work. I help you prepare, line up your builder's documents with the loan file and explain each step in plain terms.
                </p>
                <p style={{ ...body, margin: "16px 0 0" }}>
                  Some decisions are not mine to make. Depending on the program, the lender or its designated administrator decides builder approval and handles construction draws and inspections. Ask me who holds each of those responsibilities for the loan you are considering. Experience helps with preparation. It is not a guarantee of approval, timing or outcome.
                </p>
              </div>
            </div>
            <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid var(--cl-line)" }}>
              <h3 id="otc-questions-heading" style={{ margin: "0 0 20px", color: "var(--cl-charcoal)", fontFamily: "'Lora', Georgia, serif", fontSize: "24px", lineHeight: 1.25 }}>
                Questions to ask before choosing a construction lender
              </h3>
              <ol
                aria-labelledby="otc-questions-heading"
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "0 44px", margin: 0, padding: 0, listStyle: "none" }}
              >
                {otcQuestions.map((question, index) => (
                  <li key={question} style={{ display: "grid", gridTemplateColumns: "32px minmax(0, 1fr)", gap: "10px", padding: "14px 0", borderBottom: "1px solid var(--cl-line)", color: "var(--cl-taupe-strong)", fontSize: "15px", lineHeight: 1.6 }}>
                    <span aria-hidden="true" style={{ color: "var(--cl-cognac-ink)", fontSize: "12px", fontWeight: 700, lineHeight: "24px" }}>{String(index + 1).padStart(2, "0")}</span>
                    <span>{question}</span>
                  </li>
                ))}
              </ol>
              <p style={{ ...body, margin: "24px 0 0", fontSize: "15px" }}>
                This section is about a home you plan to live in. Spec homes and investor projects are a separate review, covered in the next section.
              </p>
            </div>
          </div>
        </section>

        <section style={{ ...section, background: "var(--cl-white)" }} aria-labelledby="builder-projects-heading">
          <div style={{ ...inner, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "56px", alignItems: "start" }}>
            <div>
              <p style={eyebrow}>For builders and investors</p>
              <h2 id="builder-projects-heading" style={heading}>Plan the build and the next owner together.</h2>
            </div>
            <div>
              <p style={{ ...body, marginTop: 0 }}>
                A primary custom home is an owner-occupied financing decision. A spec home or vertical construction
                project intended for sale or rental needs a separate business-purpose review. I start with the land,
                plans, builder, budget and intended exit before discussing a financing structure.
              </p>
              <p style={body}>
                A short-term bridge may be considered for acquisition or a transition to sale or rental after rehab.
                It is not the same as construction or rehab funding. Any funding for the work must be reviewed separately.
                Project review and the end buyer's mortgage are also separate decisions: the buyer must qualify for
                their own financing, with the completed home's condition and timing in view.
              </p>
              <p style={body}>
                Eligibility varies by property, program and state. Beyond Texas, only select business-purpose
                opportunities may be considered for review. This is not a statement of program availability.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 28px" }}>
                <Link className="clh-link" to="/investors">Explore investor financing goals</Link>
                <Link className="clh-link" to="/bridge-loans">How a bridge loan review works</Link>
              </div>
            </div>
          </div>
        </section>

        <section style={{ ...section, background: "var(--cl-stone)" }}>
          <div style={inner}>
            <p style={{ ...eyebrow, color: "var(--cl-cognac-ink)" }}>Before the contract</p>
            <h2 style={{ ...heading, color: "var(--cl-charcoal)", maxWidth: "720px" }}>Six things need real answers before the project moves forward.</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "0 44px", marginTop: "42px" }}>
              {readiness.map(([title, text]) => (
                <div key={title} style={{ padding: "22px 0", borderTop: "1px solid var(--cl-line)" }}>
                  <h3 style={{ margin: "0 0 8px", color: "var(--cl-charcoal)", fontFamily: "'Lora', Georgia, serif", fontSize: "20px" }}>{title}</h3>
                  <p style={{ margin: 0, color: "var(--cl-taupe-strong)", fontSize: "15px", lineHeight: 1.65 }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ ...section, background: "var(--cl-white)" }}>
          <div style={inner}>
            <p style={eyebrow}>How the financing moves</p>
            <h2 style={{ ...heading, maxWidth: "720px" }}>A project loan is approved in layers.</h2>
            <div style={{ maxWidth: "820px", marginTop: "44px" }}>
              {process.map((item, index) => (
                <div
                  key={item.title}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "44px minmax(0, 1fr)",
                    gap: "18px",
                    padding: "0 0 30px",
                    marginBottom: "30px",
                    borderBottom: index === process.length - 1 ? "none" : "1px solid var(--cl-line)",
                  }}
                >
                  <div style={{ color: "var(--cl-cognac-ink)", fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 700 }}>
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 style={{ margin: "0 0 8px", color: "var(--cl-charcoal)", fontFamily: "'Lora', Georgia, serif", fontSize: "22px" }}>{item.title}</h3>
                    <p style={{ ...body, margin: 0, fontSize: "15px" }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={section}>
          <div style={{ ...inner, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "56px", alignItems: "start" }}>
            <div>
              <p style={eyebrow}>Texas planning</p>
              <h2 style={heading}>The permanent payment needs a realistic foundation.</h2>
            </div>
            <div>
              <p style={{ ...body, marginTop: 0 }}>
                New construction taxes may initially reflect land or an incomplete property. The payment should be evaluated using a reasonable estimate for the completed home, not a temporary tax bill that makes the numbers look prettier.
              </p>
              <p style={body}>
                Homestead and qualifying disabled-veteran exemptions can materially affect future property taxes, but timing and documentation matter. Builder contracts, financing deadlines, deposits, change orders, and cost-overrun responsibility should also be understood before closing.
              </p>
            </div>
          </div>
        </section>

        <section style={{ ...section, background: "var(--cl-stone)", textAlign: "center" }}>
          <div style={{ ...inner, maxWidth: "760px" }}>
            <p style={{ ...eyebrow, color: "var(--cl-taupe-strong)" }}>Plan before you commit</p>
            <h2 style={{ ...heading, color: "var(--cl-charcoal)" }}>Bring the project, budget, and timeline into one conversation.</h2>
            <p style={{ margin: "20px auto 30px", color: "var(--cl-taupe-strong)", fontSize: "17px", lineHeight: 1.7 }}>
              We can identify the questions that must be answered before you rely on a construction or renovation financing plan.
            </p>
            <a
              href={strategyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "15px 28px",
                borderRadius: 0,
                background: "var(--cl-white)",
                color: "var(--cl-cognac-ink)",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Book a Free Call
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
