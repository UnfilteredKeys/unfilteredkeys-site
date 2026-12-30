import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const NAVY = "var(--cl-charcoal)";
const COPPER = "var(--cl-cognac-ink)";
const IVORY = "var(--cl-charcoal)";
const WHITE = "var(--cl-charcoal)";

const BOOKING_URL = BOOKING_LINKS.discovery;
const APPLY = "https://scl.my1003app.com/554554/register";

const headingFont = { fontFamily: "'Lora', serif" };
const bodyFont = { fontFamily: "'Outfit', sans-serif" };

const primaryBtn: React.CSSProperties = {
  display: "inline-block",
  background: "var(--cl-olive)",
  color: "var(--cl-white)",
  padding: "14px 28px",
  borderRadius: 0,
  fontWeight: 600,
  textDecoration: "none",
  ...bodyFont,
};

const secondaryBtn: React.CSSProperties = {
  display: "inline-block",
  background: "transparent",
  color: "var(--cl-olive)",
  padding: "14px 28px",
  borderRadius: 0,
  fontWeight: 600,
  textDecoration: "none",
  border: `2px solid var(--cl-olive)`,
  ...bodyFont,
};

const cards = [
  { label: "Student Loans", body: "Most physician loan programs exclude student loan debt from DTI entirely or use your IBR payment — not the 1% of balance standard. UT Southwestern residents carrying $300K+ in loans see the biggest benefit here." },
  { label: "Start Date Flexibility", body: "Some programs let attending physicians close up to 90 days before their start date using a signed employment contract, subject to lender approval." },
  { label: "No PMI", body: "None, even with a low or no down payment. Avoiding PMI can noticeably lower your monthly cost compared with a conventional loan with a small down payment." },
  { label: "Down Payment Options", body: "Low or no down payment options, with limits that depend on the loan amount, the lender and your profile. We shop 50+ lenders to find the best structure." },
  { label: "Residents and Fellows", body: "UT Southwestern residents and fellows are among the most underserved physician loan borrowers in Texas — high future earning potential, high current debt. We specialize in structuring these files correctly." },
];

const stats = [
  { stat: "$600K–$900K", note: "median prices in physician-appropriate DFW neighborhoods" },
  { stat: "UT Southwestern", note: "alone trains hundreds of residents and fellows annually — most unaware they can buy now" },
  { stat: "0% Texas State Income Tax", note: "maximizes take-home on attending salaries vs. other major metros" },
];

const scenarios = [
  "UT Southwestern resident or fellow finishing training, $320K in student loans, attending offer letter in hand, wants to buy before start date",
  "Baylor Scott & White or Texas Health attending relocating to DFW from out of state, needs to close on a timeline",
  "Medical City or Parkland physician 1–2 years into attending role, ready to move from renting to owning in Preston Hollow or Frisco",
  "Private practice physician in DFW, self-employed 2+ years, needs physician loan program with full-doc or bank statement option",
];

export default function PhysicianLoanDallasTx() {
  return (
    <>
      <SEO {...seoMeta.physicianLoanDallasTx} />
      <div style={{ ...bodyFont, color: "var(--cl-charcoal)" }}>
        {/* Hero */}
        <section style={{ background: "var(--cl-stone)", color: "var(--cl-charcoal)", padding: "80px 24px" }}>
          <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
            <h1 style={{ ...headingFont, fontSize: "clamp(2rem, 5vw, 3.25rem)", lineHeight: 1.15, marginBottom: 20 }}>
              Physician Loans in Dallas, TX
            </h1>
            <p style={{ fontSize: "1.15rem", lineHeight: 1.6, opacity: 0.92, marginBottom: 36, maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
              Built for doctors, residents, and fellows at UT Southwestern, Baylor Scott &amp; White, Medical City, and across the DFW medical corridor — without the loan penalties that punish student debt and short work history.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={primaryBtn}>Book a Free Call →</a>
              <a href={APPLY} target="_blank" rel="noopener noreferrer" style={secondaryBtn}>Apply Now</a>
            </div>
          </div>
        </section>

        {/* Why Physician Loans Exist */}
        <section style={{ background: "var(--cl-ivory)", padding: "72px 24px" }}>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <h2 style={{ ...headingFont, fontSize: "2rem", marginBottom: 24, color: "var(--cl-charcoal)" }}>Why Physician Loans Exist</h2>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.75 }}>
              Conventional loan underwriting was designed for W-2 employees with 5+ years of work history and minimal debt. That profile fits almost no physician at the point of buying their first home. You finished residency with $200K–$400K in student loans, you started an attending position recently, and you have limited savings — not the down payment it takes to avoid mortgage insurance on a conventional loan. Physician loans underwrite differently — future income accepted via offer letter, student loans excluded or IBR payment used, and no PMI, with low or no down payment options, depending on the loan amount, the lender and your profile.
            </p>
          </div>
        </section>

        {/* What Dallas Physicians Need to Know */}
        <section style={{ background: "var(--cl-white)", padding: "72px 24px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2 style={{ ...headingFont, fontSize: "2rem", marginBottom: 36, color: "var(--cl-charcoal)", textAlign: "center" }}>
              What Dallas Physicians Actually Need to Know
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
              {cards.map((c) => (
                <div key={c.label} style={{ background: "var(--cl-ivory)", padding: 24, borderRadius: 0, borderTop: `4px solid var(--cl-cognac)` }}>
                  <div style={{ color: "var(--cl-cognac-ink)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.85rem", marginBottom: 10 }}>
                    {c.label}
                  </div>
                  <p style={{ fontSize: "0.98rem", lineHeight: 1.6, color: "var(--cl-charcoal)" }}>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Dallas */}
        <section style={{ background: "var(--cl-ivory)", padding: "72px 24px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2 style={{ ...headingFont, fontSize: "2rem", marginBottom: 36, color: "var(--cl-charcoal)", textAlign: "center" }}>Why Dallas Specifically</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginBottom: 32 }}>
              {stats.map((s) => (
                <div key={s.stat} style={{ background: "var(--cl-stone)", color: "var(--cl-charcoal)", padding: 28, borderRadius: 0, textAlign: "center" }}>
                  <div style={{ ...headingFont, fontSize: "1.4rem", color: "var(--cl-cognac-ink)", marginBottom: 10 }}>{s.stat}</div>
                  <div style={{ fontSize: "0.95rem", lineHeight: 1.5, opacity: 0.92 }}>{s.note}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.75, maxWidth: 880, margin: "0 auto" }}>
              Physician-appropriate Dallas neighborhoods include Preston Hollow, University Park, Highland Park, Lakewood, Uptown, Frisco, and Southlake. Avoiding PMI can noticeably lower your monthly cost compared with a conventional loan with a small down payment.
            </p>
          </div>
        </section>

        {/* Common Scenarios */}
        <section style={{ background: "var(--cl-white)", padding: "72px 24px" }}>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <h2 style={{ ...headingFont, fontSize: "2rem", marginBottom: 28, color: "var(--cl-charcoal)" }}>Common Scenarios We See</h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {scenarios.map((s, i) => (
                <li key={i} style={{ padding: "16px 0", borderBottom: i < scenarios.length - 1 ? `1px solid var(--cl-line)` : "none", fontSize: "1.02rem", lineHeight: 1.6, display: "flex", gap: 14 }}>
                  <span style={{ color: "var(--cl-cognac-ink)", fontWeight: 700 }}>→</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* By Hospital System and Neighborhood */}
        <section style={{ background: "var(--cl-ivory)", padding: "72px 24px" }}>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <h2 style={{ ...headingFont, color: "var(--cl-charcoal)", fontSize: "clamp(1.75rem, 3vw, 2rem)", marginBottom: 16 }}>
              Dallas Physician Loan — By Hospital System and Neighborhood
            </h2>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.7, color: "var(--cl-charcoal)", opacity: 0.8, marginBottom: 40 }}>
              DFW has one of the largest medical training ecosystems in the country. Where you train and where you're buying shapes how your loan gets structured.
            </p>

            <div style={{ borderLeft: `3px solid var(--cl-cognac)`, paddingLeft: 20, marginBottom: 32 }}>
              <div style={{ color: "var(--cl-cognac-ink)", textTransform: "uppercase", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: 8 }}>
                UT Southwestern Medical Center
              </div>
              <p style={{ color: "var(--cl-charcoal)", fontSize: "1rem", lineHeight: 1.7 }}>
                UT Southwestern trains more residents and fellows than almost any system in Texas. If you're buying during or right after residency at UTSW, some programs may accept your signed contract as income. Some also offer low or no down payment options and more favorable student debt treatment. Approval depends on the lender and your full file.
              </p>
            </div>

            <div style={{ borderLeft: `3px solid var(--cl-cognac)`, paddingLeft: 20, marginBottom: 32 }}>
              <div style={{ color: "var(--cl-cognac-ink)", textTransform: "uppercase", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: 8 }}>
                Baylor Scott & White · Texas Health Resources
              </div>
              <p style={{ color: "var(--cl-charcoal)", fontSize: "1rem", lineHeight: 1.7 }}>
                Attending physicians joining BSW or Texas Health are frequently relocating from other states or moving from renting to owning in Frisco, Southlake, and McKinney — $700K–$1.1M range. Some doctor loans at these price points have no PMI and a lower down payment, depending on the lender and your profile.
              </p>
            </div>

            <div style={{ borderLeft: `3px solid var(--cl-cognac)`, paddingLeft: 20, marginBottom: 32 }}>
              <div style={{ color: "var(--cl-cognac-ink)", textTransform: "uppercase", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: 8 }}>
                Medical City Healthcare · Parkland Health
              </div>
              <p style={{ color: "var(--cl-charcoal)", fontSize: "1rem", lineHeight: 1.7 }}>
                Physicians at Medical City and Parkland often have complex compensation structures — RVU-based pay, shift differentials, employed vs. contractor arrangements. We document these correctly the first time so your file doesn't stall at underwriting.
              </p>
            </div>

            <div style={{ borderLeft: `3px solid var(--cl-cognac)`, paddingLeft: 20, marginBottom: 32 }}>
              <div style={{ color: "var(--cl-cognac-ink)", textTransform: "uppercase", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: 8 }}>
                Private Practice · Self-Employed DFW Physicians
              </div>
              <p style={{ color: "var(--cl-charcoal)", fontSize: "1rem", lineHeight: 1.7 }}>
                Partnership distributions, K-1 income, and profit-share arrangements require lenders who understand physician economics. Bank statement programs and full-doc physician loans are both available — the right structure depends on how long you've been in practice and how your entity is set up.
              </p>
            </div>
          </div>
        </section>

        {/* Copper CTA Band */}
        <section style={{ background: "var(--cl-stone)", color: "var(--cl-charcoal)", padding: "64px 24px", textAlign: "center" }}>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <h2 style={{ ...headingFont, fontSize: "2rem", marginBottom: 14 }}>Ready to run your numbers?</h2>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.6, marginBottom: 30, opacity: 0.95 }}>
              We'll cover student loan treatment, down payment options, and max purchase price — in one free call.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...primaryBtn, background: "var(--cl-olive)" }}>Book a Free Call →</a>
              <a href={APPLY} target="_blank" rel="noopener noreferrer" style={secondaryBtn}>Apply Now</a>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section style={{ background: "var(--cl-ivory)", padding: "40px 24px" }}>
          <div style={{ maxWidth: 980, margin: "0 auto" }}>
            <p style={{ fontSize: "0.82rem", lineHeight: 1.6, color: "var(--cl-charcoal)", opacity: 0.8 }}>
              This page is for educational purposes only and does not constitute a loan commitment, rate guarantee, or offer to lend. All loans subject to credit approval. Rates, terms, and program availability subject to change without notice. Not all programs available in all areas. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518 · Equal Housing Opportunity · shalandasmith.com · 254.935.9331.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
