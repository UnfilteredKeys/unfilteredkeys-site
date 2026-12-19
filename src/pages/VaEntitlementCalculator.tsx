import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import VaEntitlementCalc from "@/components/calculators/VaEntitlementCalc";

const hero = "var(--cl-charcoal)";
const navy = "var(--cl-charcoal)";
const copper = "var(--cl-cognac-ink)";
const white = "var(--cl-charcoal)";
const ivory = "var(--cl-charcoal)";
const textPrimary = "var(--cl-charcoal)";
const textSecondary = "var(--cl-taupe-strong)";
const border = "rgba(41, 43, 39, 0.1)";
const container = { maxWidth: 1180, margin: "0 auto", padding: "0 24px" } as const;
const sectionPad = { padding: "72px 0" } as const;

const FAQS = [
  {
    q: "What is VA entitlement?",
    a: "VA entitlement is the amount VA can guaranty on an eligible veteran's loan. The COE shows whether full entitlement is available and lists entitlement already charged to prior VA loans.",
  },
  {
    q: "Does paying down my current VA loan release entitlement?",
    a: "No. The entitlement charged on the COE does not decrease as the mortgage balance is paid down. Entitlement becomes available again only after an eligible restoration or qualified substitution is approved by VA.",
  },
  {
    q: "Why does this calculator use the Texas county loan limit?",
    a: "$855,400: the 2027 conforming loan limit for a one-unit home in most Texas counties (effective January 1, 2027). When entitlement is already charged, the remaining guaranty calculation uses 25% of the applicable county limit minus the entitlement charged.",
  },
  {
    q: "Does the county limit cap a VA loan when I have full entitlement?",
    a: "With full entitlement, VA doesn't cap how much you can borrow. Lenders still set their own limits. If part of your entitlement is tied up in another VA loan, the county limit is used to work out whether a down payment may be needed.",
  },
  {
    q: "How can VA entitlement be restored?",
    a: "Common paths include selling the property and paying off the VA loan, paying off or refinancing the VA loan while retaining the property and requesting the available one-time restoration, or an eligible veteran substituting entitlement after a qualified assumption. VA must approve restoration or substitution.",
  },
  {
    q: "Can I keep my current VA home and buy another?",
    a: "Possibly. A veteran with sufficient remaining entitlement may be able to keep the current VA-financed property and purchase another primary residence, often after a PCS move. The full loan file and occupancy requirements still apply.",
  },
  {
    q: "Is there a maximum number of VA loans I can have at one time?",
    a: "No. VA does not set a fixed two-loan maximum. A veteran may potentially have more than two outstanding VA loans when sufficient entitlement remains, each new purchase meets VA primary-residence occupancy requirements, the borrower qualifies with the existing obligations, and the lender approves the loan.",
  },
];

const LINKS = [
  { title: "VA Funding Fee Calculator", desc: "Estimate the separate one-time VA funding fee for an eligible Texas transaction.", to: "/calculators/va-funding-fee" },
  { title: "Texas Mortgage Payment Calculator", desc: "Estimate principal, interest, taxes, insurance, HOA dues, and applicable mortgage insurance.", to: "/calculators/texas-mortgage-payment" },
  { title: "Texas VA Loan Guide", desc: "Review VA eligibility, Texas property taxes, occupancy, and the homebuying process.", to: "/va-loan-texas" },
  { title: "All Mortgage Calculators", desc: "Explore the full collection of Texas mortgage planning tools.", to: "/calculators" },
];

export default function VaEntitlementCalculatorPage() {
  return (
    <>
      <SEO
        faqs={FAQS}
        title="VA Entitlement Calculator Texas | Keys by Shalanda"
        description="Estimate remaining VA entitlement and whether a down payment may be required, using your COE and $855,400, the 2027 one-unit conforming limit in most Texas counties."
        canonical="/calculators/va-entitlement"
      />

      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad, paddingBottom: 56 }}>
        <div style={container}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid var(--cl-cognac)`, borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--cl-cognac)" }} />
            <span style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-cognac-ink)", letterSpacing: "0.04em" }}>Texas VA Loan Tool</span>
          </div>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: 42, fontWeight: 700, color: "var(--cl-charcoal)", lineHeight: 1.15, marginBottom: 20, maxWidth: 790 }}>
            VA Entitlement Calculator for Texas Homebuyers
          </h1>
          <p style={{ fontSize: 17, color: "var(--cl-taupe-strong)", lineHeight: 1.65, maxWidth: 760, margin: 0 }}>
            Use the entitlement figures from your Certificate of Eligibility to estimate remaining guaranty and whether an entitlement-based down payment may be required for another Texas home.
          </p>
        </div>
      </section>

      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad }}>
        <div style={{ maxWidth: 920, margin: "0 auto", padding: "0 24px", fontFamily: "'Outfit', sans-serif", color: "var(--cl-charcoal)" }}>
          <VaEntitlementCalc />
        </div>
      </section>

      <section style={{ backgroundColor: "var(--cl-white)", ...sectionPad }}>
        <div style={container}>
          <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-cognac-ink)", fontFamily: "'Outfit', sans-serif", marginBottom: 12, fontWeight: 600 }}>
            FAQ · VA Entitlement
          </p>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 30, color: "var(--cl-charcoal)", lineHeight: 1.25, marginBottom: 32 }}>
            Understanding Remaining Entitlement and Restoration
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 900 }}>
            {FAQS.map((item) => (
              <details key={item.q} style={{ border: `1px solid rgba(41, 43, 39, 0.1)`, borderRadius: 0, padding: "18px 22px", backgroundColor: "var(--cl-ivory)" }}>
                <summary style={{ cursor: "pointer", fontFamily: "'Lora', serif", fontSize: 17, fontWeight: 600, color: "var(--cl-charcoal)", listStyle: "none", display: "flex", justifyContent: "space-between", gap: 16 }}>
                  <span>{item.q}</span>
                  <span style={{ color: "var(--cl-cognac-ink)", fontFamily: "'Outfit', sans-serif", fontSize: 18 }}>+</span>
                </summary>
                <p style={{ fontSize: 15, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: "14px 0 0" }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad }}>
        <div style={container}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 32, fontWeight: 700, color: "var(--cl-charcoal)", textAlign: "center", marginBottom: 40 }}>
            Continue Your Texas VA Loan Research
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {LINKS.map((item) => (
              <div key={item.title} style={{ backgroundColor: "var(--cl-white)", borderRadius: 0, padding: 28, borderTop: `3px solid var(--cl-cognac)`, boxShadow: "0 2px 12px rgba(41, 43, 39, 0.07)", display: "flex", flexDirection: "column" }}>
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: 19, color: "var(--cl-charcoal)", margin: "0 0 10px" }}>{item.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: "var(--cl-taupe-strong)", lineHeight: 1.6, margin: "0 0 18px", flexGrow: 1 }}>{item.desc}</p>
                <Link to={item.to} style={{ color: "var(--cl-charcoal)", fontWeight: 700, textDecoration: "none", fontSize: 14 }}>Explore Resource →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
