import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { TexasPaymentCalc } from "./calculators";

const hero = "var(--cl-charcoal)";
const navy = "var(--cl-charcoal)";
const copper = "var(--cl-cognac-ink)";
const ivory = "var(--cl-charcoal)";
const white = "var(--cl-charcoal)";
const sectionPad = { padding: "72px 0" } as const;
const container = { maxWidth: 1180, margin: "0 auto", padding: "0 24px" } as const;

export default function TexasMortgagePaymentCalculatorPage() {
  return (
    <>
      <SEO
        title="Texas Mortgage Payment Calculator | Keys by Shalanda"
        description="Estimate a full Texas monthly housing payment: principal, interest, property taxes, homeowners and flood insurance, HOA dues, and mortgage insurance or agency fees."
        canonical="/calculators/texas-mortgage-payment"
      />

      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad, paddingBottom: 56 }}>
        <div style={container}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid var(--cl-cognac)`, borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--cl-cognac)" }} />
            <span style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-cognac-ink)", letterSpacing: "0.04em" }}>Texas Homebuyer Tool</span>
          </div>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: 42, fontWeight: 700, color: "var(--cl-charcoal)", lineHeight: 1.15, marginBottom: 20, maxWidth: 760 }}>
            Texas Mortgage Payment Calculator
          </h1>
          <p style={{ fontSize: 17, color: "var(--cl-taupe-strong)", lineHeight: 1.65, maxWidth: 760, margin: 0 }}>
            Estimate the full monthly housing expense for a specific Texas property, including the costs generic principal-and-interest calculators leave out.
          </p>
        </div>
      </section>

      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", fontFamily: "'Outfit', sans-serif", color: "var(--cl-charcoal)" }}>
          <TexasPaymentCalc />
        </div>
      </section>

      <section style={{ backgroundColor: "var(--cl-white)", padding: "56px 0" }}>
        <div style={{ ...container, textAlign: "center" }}>
          <p style={{ fontFamily: "'Lora', serif", fontSize: 22, color: "var(--cl-charcoal)", margin: "0 0 12px" }}>
            Looking for a different mortgage question?
          </p>
          <Link to="/calculators" style={{ color: "var(--cl-cognac-ink)", fontWeight: 600, textDecoration: "none" }}>
            Browse all mortgage calculators →
          </Link>
        </div>
      </section>
    </>
  );
}
