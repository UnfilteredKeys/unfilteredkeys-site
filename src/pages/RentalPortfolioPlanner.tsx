import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import RentalPortfolioPlannerCalc from "@/components/calculators/RentalPortfolioPlannerCalc";

const navy = "var(--cl-charcoal)";
const copper = "var(--cl-cognac-ink)";
const white = "var(--cl-charcoal)";
const ivory = "var(--cl-charcoal)";
const container = { maxWidth: 1180, margin: "0 auto", padding: "0 24px" } as const;

const FAQS = [
  ["What does estimated cash flow include?", "The planner subtracts property taxes, insurance, HOA dues, owner-paid utilities, vacancy, maintenance, capital reserves, management, and debt service from gross rent. It is a pre-tax planning estimate, not an accounting statement."],
  ["Why does each future property need a purchase year?", "A property bought five years from now should not receive five years of appreciation, rent growth, or mortgage paydown before it is owned. Purchase timing keeps the projection from overstating results."],
  ["Why show three appreciation scenarios?", "No one knows future appreciation. Conservative, moderate, and optimistic views show how heavily the projected equity depends on that assumption."],
  ["Does future cash needed include everything required to close?", "No. The displayed amount includes planned down payments only. Closing costs, prepaid items, repairs, lender-required reserves, and post-closing liquidity should be planned separately."],
  ["Is this a promise that my retirement strategy is on track?", "No. It is an educational model based on the assumptions entered. Financing, taxes, property performance, market conditions, and personal plans can change."],
];

export default function RentalPortfolioPlannerPage() {
  return (
    <>
      <SEO title="Rental Portfolio Planner | Texas Real Estate Investors" description="Model rental purchase timing, operating expenses, debt service, projected equity, cash needed, and estimated pre-tax cash flow for a real estate portfolio." canonical="/calculators/rental-portfolio-planner" faqs={FAQS.map(([q, a]) => ({ q, a }))} />
      <section style={{ backgroundColor: "var(--cl-ivory)", padding: "72px 0 58px" }}>
        <div style={container}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid var(--cl-cognac)`, borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--cl-cognac)" }} />
            <span style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-cognac-ink)" }}>Texas Investor Planning Tool</span>
          </div>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: 44, color: "var(--cl-charcoal)", lineHeight: 1.12, margin: "0 0 20px", maxWidth: 820 }}>Rental Portfolio Planner</h1>
          <p style={{ fontSize: 17, color: "var(--cl-taupe-strong)", lineHeight: 1.65, maxWidth: 780, margin: 0 }}>Build a property-by-property projection using realistic acquisition timing, operating expenses, financing, and multiple appreciation scenarios.</p>
        </div>
      </section>
      <section style={{ backgroundColor: "var(--cl-ivory)", padding: "72px 0" }}><div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px" }}><RentalPortfolioPlannerCalc /></div></section>
      <section style={{ backgroundColor: "var(--cl-white)", padding: "72px 0" }}>
        <div style={container}>
          <p style={{ fontFamily: "'Outfit', sans-serif", color: "var(--cl-cognac-ink)", fontSize: 11, textTransform: "uppercase", letterSpacing: ".12em" }}>FAQ · Portfolio Planning</p>
          <h2 style={{ fontFamily: "'Lora',serif", color: "var(--cl-charcoal)", fontSize: 31, marginBottom: 28 }}>What This Projection Can and Cannot Tell You</h2>
          <div style={{ display: "grid", gap: 12, maxWidth: 900 }}>{FAQS.map(([q, a]) => <details key={q} style={{ border: "1px solid rgba(41, 43, 39, 0.12)", borderRadius: 0, padding: "18px 22px", background: "var(--cl-ivory)" }}><summary style={{ cursor: "pointer", color: "var(--cl-charcoal)", fontFamily: "'Lora',serif", fontWeight: 700 }}>{q}</summary><p style={{ color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: "12px 0 0" }}>{a}</p></details>)}</div>
          <div style={{ marginTop: 38, display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link to="/investors" style={{ color: "var(--cl-white)", background: "var(--cl-olive)", padding: "12px 20px", borderRadius: 0, textDecoration: "none", fontWeight: 700 }}>Explore Investor Loan Options</Link>
            <Link to="/calculators/texas-mortgage-payment" style={{ color: "var(--cl-olive)", border: `1px solid var(--cl-olive)`, padding: "12px 20px", borderRadius: 0, textDecoration: "none", fontWeight: 700 }}>Texas Payment Calculator</Link>
          </div>
        </div>
      </section>
    </>
  );
}
