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
  { label: "Student Loans", body: "Most physician loan programs exclude student loan debt from DTI entirely or use your IBR payment — not the 1% of balance standard. On a $300K balance, that difference can move you from denied to approved." },
  { label: "Start Date Flexibility", body: "Attending physicians can close up to 90 days before their start date with an executed offer letter. You don't need a single paycheck to qualify." },
  { label: "No PMI", body: "None, even with a low or no down payment. Avoiding PMI can noticeably lower your monthly cost compared with a conventional loan with a small down payment." },
  { label: "Down Payment Options", body: "Low or no down payment options, with limits that depend on the loan amount, the lender and your profile. We shop 50+ lenders to match your exact file." },
  { label: "Military Medical Dual Benefit", body: "BAMC and Wilford Hall physicians often qualify for both VA loan and physician loan programs. We run both scenarios side by side so you choose the better structure for your file." },
];

const stats = [
  { stat: "$450K–$650K", note: "median prices in physician-appropriate San Antonio neighborhoods" },
  { stat: "Largest Military Medical Hub in the US", note: "BAMC and Wilford Hall serve thousands of medical professionals" },
  { stat: "0% Texas State Income Tax", note: "increases effective take-home vs. CA, NY, or IL salaries" },
];

const scenarios = [
  "University Health or Methodist Healthcare attending finishing residency at UT Health San Antonio, starting in 60 days, $240K in student loans",
  "BAMC or Wilford Hall military physician with VA eligibility exploring physician loan vs. VA loan comparison",
  "Resident at UT Health San Antonio buying during fellowship with future attending income used to qualify",
  "Private practice physician in Alamo Heights or Stone Oak, self-employed 2+ years, needs bank statement or full-doc physician program",
];

export default function PhysicianLoanSanAntonioTx() {
  return (
    <>
      <SEO {...seoMeta.physicianLoanSanAntonioTx} />
      <div style={{ ...bodyFont, color: "var(--cl-charcoal)" }}>
        {/* Hero */}
        <section style={{ background: "var(--cl-stone)", color: "var(--cl-charcoal)", padding: "80px 24px" }}>
          <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
            <h1 style={{ ...headingFont, fontSize: "clamp(2rem, 5vw, 3.25rem)", lineHeight: 1.15, marginBottom: 20 }}>
              Physician Loans in San Antonio, TX
            </h1>
            <p style={{ fontSize: "1.15rem", lineHeight: 1.6, opacity: 0.92, marginBottom: 36, maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
              Built for doctors, residents, and high-income medical professionals buying in Bexar County — including the largest military medical hub in the country.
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
              Conventional loan underwriting was designed for W-2 employees with 5+ years of work history and minimal debt. That profile fits almost no physician at the point of buying their first home. You finished residency with $200K–$400K in student loans, you started an attending position 3 months ago, and you have limited savings — not the 20% down a conventional loan wants to see. Physician loans are portfolio products that underwrite differently — future income accepted via offer letter, student loans excluded or IBR payment used, and no PMI, with low or no down payment options, depending on the loan amount, the lender and your profile.
            </p>
          </div>
        </section>

        {/* What San Antonio Physicians Need to Know */}
        <section style={{ background: "var(--cl-white)", padding: "72px 24px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2 style={{ ...headingFont, fontSize: "2rem", marginBottom: 36, color: "var(--cl-charcoal)", textAlign: "center" }}>
              What San Antonio Physicians Actually Need to Know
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

        {/* Why San Antonio */}
        <section style={{ background: "var(--cl-ivory)", padding: "72px 24px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2 style={{ ...headingFont, fontSize: "2rem", marginBottom: 36, color: "var(--cl-charcoal)", textAlign: "center" }}>Why San Antonio Specifically</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginBottom: 32 }}>
              {stats.map((s) => (
                <div key={s.stat} style={{ background: "var(--cl-stone)", color: "var(--cl-charcoal)", padding: 28, borderRadius: 0, textAlign: "center" }}>
                  <div style={{ ...headingFont, fontSize: "1.4rem", color: "var(--cl-cognac-ink)", marginBottom: 10 }}>{s.stat}</div>
                  <div style={{ fontSize: "0.95rem", lineHeight: 1.5, opacity: 0.92 }}>{s.note}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.75, maxWidth: 880, margin: "0 auto" }}>
              Physician-appropriate San Antonio neighborhoods include Alamo Heights, Terrell Hills, Shavano Park, Stone Oak, The Dominion, and Boerne. Avoiding PMI can noticeably lower your monthly cost compared with a conventional loan with a small down payment.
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
              San Antonio Physician Loan — By Hospital System and Neighborhood
            </h2>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.7, color: "var(--cl-charcoal)", opacity: 0.8, marginBottom: 40 }}>
              San Antonio has a unique mix of civilian and military medical systems. Your employer and your VA eligibility both factor into which loan structure wins.
            </p>

            <div style={{ borderLeft: `3px solid var(--cl-cognac)`, paddingLeft: 20, marginBottom: 32 }}>
              <div style={{ color: "var(--cl-cognac-ink)", textTransform: "uppercase", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: 8 }}>
                BAMC · Wilford Hall Ambulatory Surgical Center
              </div>
              <p style={{ color: "var(--cl-charcoal)", fontSize: "1rem", lineHeight: 1.7 }}>
                Military physicians at BAMC and Wilford Hall often qualify for both VA loans and physician loan programs. We run both side by side on every military physician file — VA loan benefits versus physician loan flexibility. Whichever puts more cash back in your pocket is the one we use.
              </p>
            </div>

            <div style={{ borderLeft: `3px solid var(--cl-cognac)`, paddingLeft: 20, marginBottom: 32 }}>
              <div style={{ color: "var(--cl-cognac-ink)", textTransform: "uppercase", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: 8 }}>
                UT Health San Antonio · University Health
              </div>
              <p style={{ color: "var(--cl-charcoal)", fontSize: "1rem", lineHeight: 1.7 }}>
                Residents and fellows training at UT Health San Antonio are buying in Alamo Heights, Terrell Hills, and Stone Oak — $450K–$650K range. Physician loans at this stage qualify on your signed residency or attending contract, student debt excluded from DTI, and low or no down payment options. No paycheck required.
              </p>
            </div>

            <div style={{ borderLeft: `3px solid var(--cl-cognac)`, paddingLeft: 20, marginBottom: 32 }}>
              <div style={{ color: "var(--cl-cognac-ink)", textTransform: "uppercase", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: 8 }}>
                Methodist Healthcare · Baptist Health System
              </div>
              <p style={{ color: "var(--cl-charcoal)", fontSize: "1rem", lineHeight: 1.7 }}>
                Attending physicians joining Methodist or Baptist networks in San Antonio are frequently within 1–3 years of completing training. These files close cleanly with offer letter income, even when W-2 history is short. Neighborhoods like Shavano Park and The Dominion are within reach with low or no down payment options, depending on the loan amount, the lender and your profile.
              </p>
            </div>

            <div style={{ borderLeft: `3px solid var(--cl-cognac)`, paddingLeft: 20, marginBottom: 32 }}>
              <div style={{ color: "var(--cl-cognac-ink)", textTransform: "uppercase", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", marginBottom: 8 }}>
                Private Practice · Boerne · New Braunfels
              </div>
              <p style={{ color: "var(--cl-charcoal)", fontSize: "1rem", lineHeight: 1.7 }}>
                Physicians buying outside the city core — Boerne, New Braunfels, Helotes — often have self-employment income or partnership structures. We match those files to physician loan programs that work with full-doc or bank statement documentation depending on how long you've been in practice.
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