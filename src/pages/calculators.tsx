import { useState, useEffect, useRef, useId } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import { BOOKING_LINKS } from "@/lib/bookingLinks";
// ── TEXAS COUNTIES ────────────────────────────────────────────────────────────

const TX_COUNTIES = [
  { label: "Bell County (Killeen / Temple)", rate: 0.0193 },
  { label: "Bexar County (San Antonio)", rate: 0.0200 },
  { label: "Coryell County (Copperas Cove)", rate: 0.0162 },
  { label: "Dallas County", rate: 0.0200 },
  { label: "El Paso County", rate: 0.0198 },
  { label: "Harris County (Houston) (2.13% base — add MUD below for master-planned communities)", rate: 0.0213 },
  { label: "McLennan County (Waco)", rate: 0.0181 },
  { label: "Tarrant County (Fort Worth)", rate: 0.0210 },
  { label: "Taylor County (Abilene)", rate: 0.0172 },
  { label: "Travis County (Austin)", rate: 0.0181 },
  { label: "Williamson County (Round Rock / Georgetown)", rate: 0.0196 },
  { label: "Other Texas County (avg)", rate: 0.0190 },
];

// ── HELPERS ───────────────────────────────────────────────────────────────────

function monthlyPI(principal: number, annualRate: number, years: number): number {
  if (annualRate === 0) return principal / (years * 12);
  const r = annualRate / 100 / 12;
  const n = years * 12;
  return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

function fmtDec(n: number): string {
  const safe = isFinite(n) && !isNaN(n) ? n : 0;
  return safe.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function fmt(n: number): string {
  const safe = isFinite(n) && !isNaN(n) ? n : 0;
  return Math.round(safe).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function pct(n: number): string {
  const safe = isFinite(n) && !isNaN(n) ? n : 0;
  return safe.toFixed(1) + "%";
}

// ── STYLES ────────────────────────────────────────────────────────────────────

const navy = "var(--cl-charcoal)";
const copper = "var(--cl-cognac-ink)";
const copperOnNavy = "var(--cl-cognac-ink)";
const bg = "var(--cl-charcoal)";
const white = "var(--cl-charcoal)";
const muted = "var(--cl-taupe-strong)";
const green = "#2d7a2d";
const greenBg = "#e8f2e8";
const red = "#8b1a1a";
const redBg = "#f5e8e8";
const yellow = "#7a6000";
const yellowBg = "#f5f0e0";

const S = {
  page: { backgroundColor: "var(--cl-ivory)", minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: "var(--cl-charcoal)" } as React.CSSProperties,
  hero: { backgroundColor: "var(--cl-stone)", padding: "64px 24px 48px", textAlign: "center" as const },
  eyebrow: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase" as const, color: "var(--cl-cognac-ink)", marginBottom: "16px", fontWeight: 500 },
  heroH1: { fontFamily: "'Lora', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, color: "var(--cl-charcoal)", lineHeight: 1.15, marginBottom: "16px" },
  heroSub: { fontSize: "16px", color: "var(--cl-taupe-strong)", maxWidth: "560px", margin: "0 auto 32px", lineHeight: 1.6 },
  tabBar: { display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" as const },
  tabBtn: (active: boolean): React.CSSProperties => ({
    padding: "10px 22px", borderRadius: 0,
    border: active ? "none" : "1px solid var(--cl-olive)",
    backgroundColor: active ? "var(--cl-olive)" : "transparent",
    color: active ? "var(--cl-white)" : "var(--cl-olive)",
    fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "14px",
    cursor: "pointer", transition: "all 0.2s", letterSpacing: "0.01em",
  }),
  body: { maxWidth: "900px", margin: "0 auto", padding: "48px 24px 80px" },
  card: { backgroundColor: "var(--cl-white)", borderRadius: 0, boxShadow: "0 2px 16px rgba(41, 43, 39, 0.08)", overflow: "hidden" as const },
  cardHeader: { backgroundColor: "var(--cl-stone)", padding: "24px 32px" },
  cardTitle: { fontFamily: "'Lora', serif", fontSize: "20px", fontWeight: 700, color: "var(--cl-charcoal)", margin: 0 },
  cardSub: { fontSize: "13px", color: "var(--cl-taupe-strong)", marginTop: "4px" },
  cardBody: { padding: "32px" },
  grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "24px" } as React.CSSProperties,
  label: { display: "block", fontSize: "12px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" as const, color: "var(--cl-taupe-strong)", marginBottom: "6px" },
  input: { width: "100%", padding: "10px 14px", border: "1.5px solid rgba(41, 43, 39, 0.18)", borderRadius: 0, fontSize: "15px", fontFamily: "'Outfit', sans-serif", color: "var(--cl-charcoal)", backgroundColor: "var(--cl-ivory)", boxSizing: "border-box" as const },
  select: { width: "100%", padding: "10px 14px", border: "1.5px solid rgba(41, 43, 39, 0.18)", borderRadius: 0, fontSize: "15px", fontFamily: "'Outfit', sans-serif", color: "var(--cl-charcoal)", backgroundColor: "var(--cl-ivory)", boxSizing: "border-box" as const },
  divider: { border: "none", borderTop: "1px solid rgba(41, 43, 39, 0.1)", margin: "28px 0" },
  resultsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "16px", marginBottom: "20px" } as React.CSSProperties,
  resultBox: (highlight?: boolean): React.CSSProperties => ({ backgroundColor: highlight ? "var(--cl-stone)" : "var(--cl-ivory)", borderRadius: 0, padding: "16px 20px", textAlign: "center" as const }),
  resultLabel: (highlight?: boolean): React.CSSProperties => ({ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: highlight ? "var(--cl-taupe-strong)" : "var(--cl-taupe-strong)", marginBottom: "6px" }),
  resultValue: (highlight?: boolean): React.CSSProperties => ({ fontFamily: "'Lora', serif", fontSize: "22px", fontWeight: 700, color: highlight ? "var(--cl-cognac-ink)" : "var(--cl-charcoal)" }),
  disclaimer: { fontSize: "11px", color: "var(--cl-taupe-strong)", lineHeight: 1.6, marginTop: "20px", padding: "16px", backgroundColor: "var(--cl-ivory)", borderRadius: 0, borderLeft: `3px solid var(--cl-cognac)` },
  cta: { display: "inline-block", marginTop: "20px", backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", padding: "14px 28px", borderRadius: 0, fontWeight: 700, fontSize: "14px", textDecoration: "none", letterSpacing: "0.02em" },
  toggle: (active: boolean): React.CSSProperties => ({ background: "none", border: 0, padding: 0, fontFamily: "inherit", textAlign: "left" as const, display: "inline-flex", alignItems: "center", gap: "10px", cursor: "pointer", fontSize: "14px", color: "var(--cl-charcoal)", fontWeight: active ? 600 : 400, userSelect: "none" as const }),
  toggleBox: (active: boolean): React.CSSProperties => ({ width: "40px", height: "22px", borderRadius: 0, backgroundColor: active ? "var(--cl-olive)" : "rgba(41, 43, 39, 0.2)", position: "relative" as const, transition: "background-color 0.2s", flexShrink: 0 }),
  toggleKnob: (active: boolean): React.CSSProperties => ({ position: "absolute" as const, top: "3px", left: active ? "21px" : "3px", width: "16px", height: "16px", borderRadius: "50%", backgroundColor: "var(--cl-white)", transition: "left 0.2s", boxShadow: "0 1px 4px rgba(41, 43, 39, 0.2)" }),
  compareCol: { flex: 1, backgroundColor: "var(--cl-ivory)", borderRadius: 0, padding: "20px" } as React.CSSProperties,
  compareColHighlight: { flex: 1, backgroundColor: "var(--cl-stone)", borderRadius: 0, padding: "20px" } as React.CSSProperties,
};

function Toggle({ active, onToggle, label }: { active: boolean; onToggle: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={active} style={S.toggle(active)} onClick={onToggle}>
      <span aria-hidden="true" style={{ ...S.toggleBox(active), display: "inline-block" }}><span style={{ ...S.toggleKnob(active), display: "block" }} /></span>
      {label}
    </button>
  );
}

function ResultBox({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div style={S.resultBox(highlight)}>
      <div style={S.resultLabel(highlight)}>{label}</div>
      <div style={S.resultValue(highlight)}>{value}</div>
    </div>
  );
}

// ── DTI GAUGE ─────────────────────────────────────────────────────────────────

function DTIGauge({ dti }: { dti: number }) {
  const clamped = Math.min(dti, 60);
  const barWidth = (clamped / 60) * 100;
  const color = dti <= 36 ? green : dti <= 43 ? copper : red;
  const label = dti <= 36 ? "Strong — Most lenders prefer this range" : dti <= 43 ? "Acceptable — VA and FHA allow up to 50–55%" : dti <= 50 ? "High — VA/FHA may still approve; conventional unlikely" : "Very High — Debt reduction needed before applying";

  return (
    <div style={{ marginBottom: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px" }}>
        <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" as const, color: "var(--cl-taupe-strong)" }}>Debt-to-Income Ratio</span>
        <span style={{ fontFamily: "'Lora', serif", fontSize: "28px", fontWeight: 700, color }}>{pct(dti)}</span>
      </div>
      <div style={{ height: "10px", backgroundColor: "var(--cl-tint)", borderRadius: 0, overflow: "hidden" as const }}>
        <div style={{ height: "100%", width: `${barWidth}%`, backgroundColor: color, borderRadius: 0, transition: "width 0.4s ease" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--cl-taupe-strong)", marginTop: "4px" }}>
        <span>0%</span><span style={{ color: "#2d7a2d" }}>36%</span><span style={{ color: "var(--cl-cognac-ink)" }}>43%</span><span style={{ color: "#8b1a1a" }}>50%+</span><span>60%</span>
      </div>
      <div style={{ marginTop: "10px", padding: "10px 14px", backgroundColor: dti <= 36 ? "#e8f2e8" : dti <= 43 ? "#f5f0e0" : "#f5e8e8", borderRadius: 0, fontSize: "13px", color: dti <= 36 ? "#2d7a2d" : dti <= 43 ? "#7a6000" : "#8b1a1a", fontWeight: 500 }}>
        {label}
      </div>
    </div>
  );
}

// ── CALCULATOR 1: TEXAS PAYMENT ───────────────────────────────────────────────

export function TexasPaymentCalc() {
  const [price, setPrice] = useState("350000");
  const [downMode, setDownMode] = useState<"percent" | "dollars">("percent");
  const [downPayment, setDownPayment] = useState("10");
  const [rate, setRate] = useState("6.75");
  const [term, setTerm] = useState("30");
  const [loanType, setLoanType] = useState("conventional");
  const [taxRate, setTaxRate] = useState("2.10");
  const [insurance, setInsurance] = useState("1800");
  const [floodInsurance, setFloodInsurance] = useState("0");
  const [hoa, setHoa] = useState("0");
  const [monthlyPmi, setMonthlyPmi] = useState("0");
  const [financeUpfrontFee, setFinanceUpfrontFee] = useState(true);
  const [vaUseType, setVaUseType] = useState("first");
  const [vaExempt, setVaExempt] = useState(false);

  const homePrice = Math.max(parseFloat(price) || 0, 0);
  const enteredDown = Math.max(parseFloat(downPayment) || 0, 0);
  const rawDownAmt = downMode === "percent" ? homePrice * (enteredDown / 100) : enteredDown;
  const downAmt = Math.min(rawDownAmt, homePrice);
  const downPct = homePrice > 0 ? (downAmt / homePrice) * 100 : 0;
  const baseLoan = Math.max(homePrice - downAmt, 0);
  const annualRate = Math.max(parseFloat(rate) || 0, 0);
  const years = parseInt(term) || 30;

  let upfrontFeePct = 0;
  let upfrontFeeLabel = "";
  if (loanType === "fha") {
    upfrontFeePct = 1.75;
    upfrontFeeLabel = "FHA upfront MIP";
  } else if (loanType === "usda") {
    upfrontFeePct = 1;
    upfrontFeeLabel = "USDA upfront guarantee fee";
  } else if (loanType === "va" && !vaExempt) {
    upfrontFeePct = downPct >= 10 ? 1.25 : downPct >= 5 ? 1.5 : vaUseType === "subsequent" ? 3.3 : 2.15;
    upfrontFeeLabel = "VA funding fee";
  }

  const upfrontFee = baseLoan * (upfrontFeePct / 100);
  const financedFee = financeUpfrontFee ? upfrontFee : 0;
  const financedLoan = baseLoan + financedFee;
  const pi = monthlyPI(financedLoan, annualRate, years);
  const monthlyTax = (homePrice * (Math.max(parseFloat(taxRate) || 0, 0) / 100)) / 12;
  const monthlyIns = Math.max(parseFloat(insurance) || 0, 0) / 12;
  const monthlyFlood = Math.max(parseFloat(floodInsurance) || 0, 0) / 12;
  const monthlyHoa = Math.max(parseFloat(hoa) || 0, 0);

  let monthlyMI = 0;
  let miLabel = "";
  if (loanType === "fha") {
    monthlyMI = (baseLoan * 0.0055) / 12;
    miLabel = "FHA monthly MIP";
  } else if (loanType === "usda") {
    monthlyMI = (baseLoan * 0.0035) / 12;
    miLabel = "USDA annual fee";
  } else if (loanType === "conventional") {
    monthlyMI = Math.max(parseFloat(monthlyPmi) || 0, 0);
    miLabel = "Conventional PMI";
  }

  const total = pi + monthlyTax + monthlyIns + monthlyFlood + monthlyHoa + monthlyMI;
  const estimatedUpfront = downAmt + (financeUpfrontFee ? 0 : upfrontFee);
  const hasUpfrontFee = upfrontFee > 0;

  const handleLoanType = (nextType: string) => {
    setLoanType(nextType);
    if (nextType === "va" || nextType === "usda") {
      setDownMode("percent");
      setDownPayment("0");
    } else if (nextType === "fha") {
      setDownMode("percent");
      setDownPayment("3.5");
    } else {
      setDownMode("percent");
      setDownPayment("10");
    }
  };

  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}>
        <h2 style={S.cardTitle}>Texas Payment Calculator</h2>
        <p style={S.cardSub}>Estimate the complete monthly housing expense for a specific Texas property</p>
      </div>
      <div style={S.cardBody}>
        <div style={{ fontSize: "14px", lineHeight: 1.65, color: "var(--cl-charcoal)", marginBottom: "24px", padding: "16px 18px", backgroundColor: "var(--cl-tint)", borderRadius: 0, borderLeft: `4px solid var(--cl-cognac)` }}>
          Use the property’s full combined tax rate and actual insurance quotes when available. County averages can miss city, school district, MUD, and other local taxes.
        </div>
        <div style={S.grid2}>
          <div><label htmlFor="txpay-home-price" style={S.label}>Home Price</label><input id="txpay-home-price" style={S.input} type="number" value={price} onChange={e => setPrice(e.target.value)} min="50000" step="5000" /></div>
          <div>
            <label htmlFor="txpay-loan-type" style={S.label}>Loan Type</label>
            <select id="txpay-loan-type" style={S.select} value={loanType} onChange={e => handleLoanType(e.target.value)}>
              <option value="conventional">Conventional</option>
              <option value="fha">FHA</option>
              <option value="va">VA</option>
              <option value="usda">USDA</option>
            </select>
          </div>
          <div>
            <label htmlFor="txpay-down-payment" style={S.label}>Down Payment</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 92px", gap: "8px" }}>
              <input id="txpay-down-payment" style={S.input} type="number" value={downPayment} onChange={e => setDownPayment(e.target.value)} min="0" max={downMode === "percent" ? "100" : undefined} step={downMode === "percent" ? "0.5" : "1000"} />
              <select aria-label="Down payment unit" style={S.select} value={downMode} onChange={e => setDownMode(e.target.value as "percent" | "dollars")}>
                <option value="percent">Percent</option>
                <option value="dollars">Dollars</option>
              </select>
            </div>
          </div>
          <div><label htmlFor="txpay-interest-rate" style={S.label}>Interest Rate (%)</label><input id="txpay-interest-rate" style={S.input} type="number" value={rate} onChange={e => setRate(e.target.value)} min="1" max="15" step="0.05" /></div>
          <div><label htmlFor="txpay-loan-term" style={S.label}>Loan Term</label><select id="txpay-loan-term" style={S.select} value={term} onChange={e => setTerm(e.target.value)}><option value="30">30-Year Fixed</option><option value="15">15-Year Fixed</option><option value="20">20-Year Fixed</option></select></div>
          <div>
            <label htmlFor="txpay-combined-property-tax-rate" style={S.label}>Combined Property Tax Rate (%)</label>
            <input id="txpay-combined-property-tax-rate" style={S.input} type="number" value={taxRate} onChange={e => setTaxRate(e.target.value)} min="0" max="10" step="0.01" />
            <div style={{ fontSize: "11px", color: "var(--cl-taupe-strong)", marginTop: "4px", lineHeight: 1.4 }}>Include every taxing jurisdiction for the property, including any MUD.</div>
          </div>
          <div><label htmlFor="txpay-annual-homeowners-insurance" style={S.label}>Annual Homeowners Insurance ($)</label><input id="txpay-annual-homeowners-insurance" style={S.input} type="number" value={insurance} onChange={e => setInsurance(e.target.value)} min="0" step="100" /></div>
          <div><label htmlFor="txpay-annual-flood-insurance-optional" style={S.label}>Annual Flood Insurance ($, Optional)</label><input id="txpay-annual-flood-insurance-optional" style={S.input} type="number" value={floodInsurance} onChange={e => setFloodInsurance(e.target.value)} min="0" step="100" /></div>
          <div><label htmlFor="txpay-monthly-hoa-dues-optional" style={S.label}>Monthly HOA Dues ($, Optional)</label><input id="txpay-monthly-hoa-dues-optional" style={S.input} type="number" value={hoa} onChange={e => setHoa(e.target.value)} min="0" step="25" /></div>
          {loanType === "conventional" && (
            <div>
              <label htmlFor="txpay-monthly-pmi-quote" style={S.label}>Monthly PMI Quote ($)</label>
              <input id="txpay-monthly-pmi-quote" style={S.input} type="number" value={monthlyPmi} onChange={e => setMonthlyPmi(e.target.value)} min="0" step="10" />
              <div style={{ fontSize: "11px", color: "var(--cl-taupe-strong)", marginTop: "4px", lineHeight: 1.4 }}>Enter 0 if PMI does not apply. Actual PMI requires a quote.</div>
            </div>
          )}
          {loanType === "va" && (
            <>
              <div>
                <label htmlFor="txpay-va-use" style={S.label}>VA Use</label>
                <select id="txpay-va-use" style={S.select} value={vaUseType} onChange={e => setVaUseType(e.target.value)}>
                  <option value="first">First use</option>
                  <option value="subsequent">Subsequent use</option>
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column" as const, justifyContent: "flex-end", paddingBottom: "8px" }}>
                <Toggle active={vaExempt} onToggle={() => setVaExempt(!vaExempt)} label="Funding-fee exempt" />
              </div>
            </>
          )}
          {hasUpfrontFee && (
            <div style={{ display: "flex", flexDirection: "column" as const, justifyContent: "flex-end", paddingBottom: "8px" }}>
              <Toggle active={financeUpfrontFee} onToggle={() => setFinanceUpfrontFee(!financeUpfrontFee)} label={`Finance ${upfrontFeeLabel}`} />
            </div>
          )}
        </div>

        <div style={{ backgroundColor: "var(--cl-ivory)", borderRadius: 0, padding: "16px 20px", fontSize: "13px", color: "var(--cl-taupe-strong)", lineHeight: 1.65 }}>
          <strong style={{ color: "var(--cl-charcoal)" }}>Loan structure</strong><br />
          Down payment: {fmt(downAmt)} ({downPct.toFixed(2)}%)<br />
          Base loan amount: {fmt(baseLoan)}
          {hasUpfrontFee && <><br />{upfrontFeeLabel}: {fmt(upfrontFee)} ({upfrontFeePct.toFixed(2)}%)</>}
          {hasUpfrontFee && <><br />Fee treatment: {financeUpfrontFee ? "Financed into the loan" : "Paid upfront"}</>}
          <br />Total financed loan amount: {fmt(financedLoan)}
        </div>

        <hr style={S.divider} />
        <h3 style={{ fontFamily: "'Lora', serif", fontSize: "18px", color: "var(--cl-charcoal)", margin: "0 0 16px" }}>Estimated monthly housing expense</h3>
        <div aria-live="polite" style={S.resultsGrid}>
          <ResultBox label="Principal & Interest" value={fmtDec(pi)} />
          <ResultBox label="Property Taxes" value={fmtDec(monthlyTax)} />
          <ResultBox label="Homeowners Insurance" value={fmtDec(monthlyIns)} />
          {monthlyFlood > 0 && <ResultBox label="Flood Insurance" value={fmtDec(monthlyFlood)} />}
          {monthlyHoa > 0 && <ResultBox label="HOA Dues" value={fmtDec(monthlyHoa)} />}
          {monthlyMI > 0 && <ResultBox label={miLabel + " / Mo"} value={fmtDec(monthlyMI)} />}
          <ResultBox label="Estimated Total Monthly" value={fmtDec(total)} highlight />
        </div>
        <div style={{ fontSize: "13px", color: "var(--cl-charcoal)", marginBottom: "12px", lineHeight: 1.6 }}>
          Estimated down payment plus any fee paid upfront: <strong>{fmt(estimatedUpfront)}</strong>. This is not cash to close and does not include closing costs, prepaid expenses, credits, or reserves.
        </div>
        {loanType === "fha" && <div style={{ fontSize: "13px", color: "var(--cl-cognac-ink)", marginBottom: "12px", fontWeight: 500 }}>FHA monthly MIP is estimated at 0.55% annually. The actual amount and duration depend on the final loan structure and current FHA rules.</div>}
        {loanType === "usda" && <div style={{ fontSize: "13px", color: "var(--cl-cognac-ink)", marginBottom: "12px", fontWeight: 500 }}>USDA calculations use a 1.00% upfront guarantee fee and 0.35% annual fee. Eligibility and final fees must be verified.</div>}
        {loanType === "va" && <div style={{ fontSize: "13px", color: "var(--cl-cognac-ink)", marginBottom: "12px", fontWeight: 500 }}>VA loans have no monthly mortgage insurance. Funding-fee exemption and the applicable fee must be verified with the Certificate of Eligibility and loan file.</div>}
        <div style={S.disclaimer}>Educational estimate only. This calculator does not determine eligibility, approval, cash to close, or final loan terms. Property taxes, insurance, HOA dues, mortgage insurance, agency fees, and rates must be verified for the specific borrower and property. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518</div>
      </div>
    </div>
  );
}

// ── CALCULATOR 2: VA LOAN ─────────────────────────────────────────────────────

export function VALoanCalc() {
  const [price, setPrice] = useState("350000");
  const [downPct, setDownPct] = useState("0");
  const [rate, setRate] = useState("5.92");
  const [term, setTerm] = useState("30");
  const [useType, setUseType] = useState("first");
  const [disabled, setDisabled] = useState(false);
  const [convRate, setConvRate] = useState("6.75");

  const homePrice = parseFloat(price) || 0;
  const dp = parseFloat(downPct) || 0;
  const downAmt = homePrice * (dp / 100);
  const baseLoan = homePrice - downAmt;
  let ffPct = 0;
  if (!disabled) { ffPct = useType === "first" ? (dp >= 10 ? 1.25 : dp >= 5 ? 1.5 : 2.15) : (dp >= 10 ? 1.25 : dp >= 5 ? 1.5 : 3.3); }
  const fundingFee = baseLoan * (ffPct / 100);
  const totalLoan = baseLoan + fundingFee;
  const years = parseInt(term);
  const vaPI = monthlyPI(totalLoan, parseFloat(rate) || 0, years);
  const convPMIRate = dp < 5 ? 0.012 : dp < 10 ? 0.009 : dp < 20 ? 0.006 : 0;
  const convPMI = (baseLoan * convPMIRate) / 12;
  const convPI = monthlyPI(baseLoan, parseFloat(convRate) || 0, years);
  const convTotal = convPI + convPMI;
  const vaSavingsPerMonth = convTotal - vaPI;
  const vaSavings5yr = vaSavingsPerMonth * 60;

  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}><h2 style={S.cardTitle}>VA Loan Calculator</h2><p style={S.cardSub}>Includes funding fee, no PMI — and side-by-side vs. conventional</p></div>
      <div style={S.cardBody}>
        <div style={S.grid2}>
          <div><label htmlFor="valoan-home-price" style={S.label}>Home Price</label><input id="valoan-home-price" style={S.input} type="number" value={price} onChange={e => setPrice(e.target.value)} min="50000" step="5000" /></div>
          <div><label htmlFor="valoan-down-payment" style={S.label}>Down Payment (%)</label><input id="valoan-down-payment" style={S.input} type="number" value={downPct} onChange={e => setDownPct(e.target.value)} min="0" max="100" step="0.5" /></div>
          <div><label htmlFor="valoan-va-interest-rate" style={S.label}>VA Interest Rate (%)</label><input id="valoan-va-interest-rate" style={S.input} type="number" value={rate} onChange={e => setRate(e.target.value)} min="1" max="15" step="0.05" /></div>
          <div><label htmlFor="valoan-loan-term" style={S.label}>Loan Term</label><select id="valoan-loan-term" style={S.select} value={term} onChange={e => setTerm(e.target.value)}><option value="30">30-Year Fixed</option><option value="15">15-Year Fixed</option></select></div>
          <div><label htmlFor="valoan-va-loan-use" style={S.label}>VA Loan Use</label><select id="valoan-va-loan-use" style={S.select} value={useType} onChange={e => setUseType(e.target.value)}><option value="first">First Use</option><option value="subsequent">Subsequent Use</option></select></div>
          <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: "2px" }}><Toggle active={disabled} onToggle={() => setDisabled(!disabled)} label={disabled ? "VA Disability — Fee Waived ✓" : "VA Disability? (waives fee)"} /></div>
        </div>
        <hr style={S.divider} />
        <div aria-live="polite" style={S.resultsGrid}>
          <ResultBox label="Base Loan Amount" value={fmt(baseLoan)} />
          <ResultBox label={disabled ? "Funding Fee (Waived)" : `Funding Fee (${ffPct}%)`} value={disabled ? "$0" : fmt(fundingFee)} />
          <ResultBox label="Financed Loan Total" value={fmt(totalLoan)} />
          <ResultBox label="Monthly PMI" value="$0 — Never" />
          <ResultBox label="Monthly P&I" value={fmtDec(vaPI)} highlight />
        </div>
        <div style={{ fontFamily: "'Lora', serif", fontSize: "16px", fontWeight: 700, color: "var(--cl-charcoal)", marginBottom: "16px" }}>VA vs. Conventional — Side by Side</div>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" as const }}>
          <div style={S.compareColHighlight}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--cl-cognac-ink)", fontWeight: 700, marginBottom: "12px" }}>VA Loan</div>
            {[["Down Payment", fmt(downAmt)], ["Monthly PMI", "$0 — Ever"], ["Monthly P&I", fmtDec(vaPI)]].map(([l, v]) => (<div key={l} style={{ marginBottom: "12px" }}><div style={{ color: "var(--cl-taupe-strong)", fontSize: "13px", marginBottom: "2px" }}>{l}</div><div style={{ color: l === "Monthly P&I" ? "var(--cl-cognac-ink)" : "var(--cl-charcoal)", fontFamily: l === "Monthly P&I" ? "'Lora', serif" : "inherit", fontWeight: 700, fontSize: l === "Monthly P&I" ? "22px" : "16px" }}>{v}</div></div>))}
          </div>
          <div style={S.compareCol}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--cl-taupe-strong)", fontWeight: 700, marginBottom: "12px" }}>Conventional</div>
            <div style={{ marginBottom: "12px" }}><div style={{ color: "var(--cl-taupe-strong)", fontSize: "13px", marginBottom: "2px" }}>Down Payment</div><div style={{ fontWeight: 700, fontSize: "16px", color: "var(--cl-charcoal)" }}>{fmt(downAmt)}</div></div>
            <div style={{ marginBottom: "12px" }}><div style={{ color: "var(--cl-taupe-strong)", fontSize: "13px", marginBottom: "2px" }}>Monthly PMI</div><div style={{ fontWeight: 700, fontSize: "16px", color: "var(--cl-charcoal)" }}>{convPMI > 0 ? fmtDec(convPMI) : "$0 (20%+ down)"}</div></div>
            <div><div style={{ color: "var(--cl-taupe-strong)", fontSize: "13px", marginBottom: "2px" }}>Monthly P&I + PMI</div><div style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "22px", color: "var(--cl-charcoal)" }}>{fmtDec(convTotal)}</div></div>
          </div>
        </div>
        {vaSavingsPerMonth > 0 && <div style={{ marginTop: "16px", padding: "14px 20px", backgroundColor: "#e8f2e8", borderRadius: 0, borderLeft: `3px solid #2d7a2d` }}><span style={{ fontWeight: 700, color: "#2d7a2d" }}>VA saves you {fmtDec(vaSavingsPerMonth)}/month</span><span style={{ color: "#2d7a2d", fontSize: "14px" }}> — that's {fmt(vaSavings5yr)} over 5 years.</span></div>}
        <div style={{ marginBottom: "8px" }}><label htmlFor="valoan-conventional-rate-for-comparison" style={{ ...S.label, marginTop: "20px" }}>Conventional Rate for Comparison (%)</label><input id="valoan-conventional-rate-for-comparison" style={{ ...S.input, maxWidth: "160px" }} type="number" value={convRate} onChange={e => setConvRate(e.target.value)} min="1" max="15" step="0.05" /></div>
        <div style={S.disclaimer}>VA loan estimates include the VA funding fee financed into the loan. Funding fee percentages per VA guidelines as of 2024. A service-connected disability rating may waive the funding fee — verify with your lender. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518</div>
        <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer" style={S.cta}>Check Your VA Eligibility →</a>
      </div>
    </div>
  );
}

// ── CALCULATOR 2b: VA FUNDING FEE ────────────────────────────────────────────

export function VAFundingFeeCalc() {
  const [loanAmount, setLoanAmount] = useState("350000");
  const [loanType, setLoanType] = useState<"purchase" | "irrrl" | "cashout">("purchase");
  const [useType, setUseType] = useState<"first" | "subsequent">("first");
  const [downBracket, setDownBracket] = useState<"0" | "5" | "10">("0");
  const [exempt, setExempt] = useState(false);

  const loan = parseFloat(loanAmount) || 0;

  let ffPct = 0;
  if (!exempt) {
    if (loanType === "irrrl") {
      ffPct = 0.5;
    } else if (loanType === "cashout") {
      ffPct = useType === "first" ? 2.15 : 3.3;
    } else {
      // purchase
      if (useType === "first") {
        ffPct = downBracket === "10" ? 1.25 : downBracket === "5" ? 1.5 : 2.15;
      } else {
        ffPct = downBracket === "10" ? 1.25 : downBracket === "5" ? 1.5 : 3.3;
      }
    }
  }

  const fundingFee = loan * (ffPct / 100);
  const totalLoan = loan + fundingFee;

  const calloutBox: React.CSSProperties = {
    backgroundColor: "var(--cl-tint)",
    border: `1.5px solid var(--cl-cognac)`,
    borderLeft: `4px solid var(--cl-cognac)`,
    borderRadius: 0,
    padding: "16px 20px",
    marginTop: "16px",
    fontSize: "13px",
    lineHeight: 1.6,
    color: "var(--cl-cognac-ink)",
  };

  const radio: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    fontSize: "14px",
    color: "var(--cl-charcoal)",
    marginRight: "20px",
  };

  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}>
        <h2 style={S.cardTitle}>VA Funding Fee Calculator</h2>
        <p style={S.cardSub}>2024–2025 VA funding fee table — purchase, IRRRL, and cash-out refinance</p>
      </div>
      <div style={S.cardBody}>
        <div style={S.grid2}>
          <div>
            <label htmlFor="vaff-hub-loan-amount" style={S.label}>Loan Amount</label>
            <input id="vaff-hub-loan-amount" style={S.input} type="number" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} min="10000" step="1000" />
          </div>
          <div>
            <label htmlFor="vaff-hub-loan-type" style={S.label}>Loan Type</label>
            <select id="vaff-hub-loan-type" style={S.select} value={loanType} onChange={e => setLoanType(e.target.value as "purchase" | "irrrl" | "cashout")}>
              <option value="purchase">Purchase</option>
              <option value="irrrl">IRRRL / Streamline Refinance</option>
              <option value="cashout">Cash-Out Refinance</option>
            </select>
          </div>
          {loanType === "purchase" && (
            <div>
              <label htmlFor="vaff-hub-down-payment" style={S.label}>Down Payment</label>
              <select id="vaff-hub-down-payment" style={S.select} value={downBracket} onChange={e => setDownBracket(e.target.value as "0" | "5" | "10")}>
                <option value="0">0%</option>
                <option value="5">5–9.99%</option>
                <option value="10">10%+</option>
              </select>
            </div>
          )}
          <fieldset style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
            <legend style={{ ...S.label, padding: 0 }}>VA Loan Use</legend>
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "8px", paddingTop: "6px" }}>
              <label htmlFor="vaff-hub-use-first" style={radio}>
                <input id="vaff-hub-use-first" type="radio" name="vaff-use" checked={useType === "first"} onChange={() => setUseType("first")} />
                First-time use
              </label>
              <label htmlFor="vaff-hub-use-subsequent" style={radio}>
                <input id="vaff-hub-use-subsequent" type="radio" name="vaff-use" checked={useType === "subsequent"} onChange={() => setUseType("subsequent")} />
                Subsequent use
              </label>
            </div>
          </fieldset>
          <div style={{ gridColumn: "1 / -1" }}>
            <label htmlFor="vaff-hub-exempt" style={{ ...radio, fontWeight: 600 }}>
              <input id="vaff-hub-exempt" type="checkbox" checked={exempt} onChange={e => setExempt(e.target.checked)} />
              Disability exemption (10%+ service-connected rating)
            </label>
          </div>
        </div>

        {loanType === "cashout" && (
          <div style={calloutBox}>
            <strong style={{ color: "var(--cl-cognac-ink)", display: "block", marginBottom: "6px" }}>Texas homestead law note</strong>
            In Texas, a VA cash-out refinance is governed by Article XVI Section 50(a)(6) of the Texas Constitution. This is commonly used to convert an existing conventional loan to a VA loan — even if you are not taking cash out. However, Texas requires this transaction to be structured as a cash-out refinance, which carries a higher funding fee than an IRRRL. If your goal is simply to move from a conventional loan to a VA loan without taking cash, contact us before applying — the structure of your transaction affects your costs.
          </div>
        )}

        <hr style={S.divider} />
        <div aria-live="polite" style={S.resultsGrid}>
          <ResultBox label="Funding Fee Rate" value={exempt ? "Exempt" : pct(ffPct)} />
          <ResultBox label="Funding Fee Amount" value={fmt(fundingFee)} />
          <ResultBox label="Total Loan w/ Fee" value={fmt(totalLoan)} highlight />
        </div>

        <div style={S.disclaimer}>
          Veterans with a service-connected disability rating of 10% or higher are exempt from the VA funding fee. Surviving spouses receiving DIC and Purple Heart recipients on active duty may also qualify for an exemption. Funding fee rates reflect the current 2024–2025 VA fee schedule. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518
        </div>
        <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer" style={S.cta}>Talk Through Your VA Strategy →</a>
      </div>
    </div>
  );
}

// ── CALCULATOR 2c: TEMP BUYDOWN ──────────────────────────────────────────────

function TempBuydownCalc() {
  const [loanAmount, setLoanAmount] = useState("350000");
  const [noteRate, setNoteRate] = useState("6.75");
  const [term, setTerm] = useState("30");
  const [bdType, setBdType] = useState<"1-0" | "2-1" | "3-2-1">("2-1");
  const [paidBy, setPaidBy] = useState("builder");

  const loan = parseFloat(loanAmount) || 0;
  const note = parseFloat(noteRate) || 0;
  const years = parseInt(term);

  const reductions =
    bdType === "1-0" ? [1] : bdType === "2-1" ? [2, 1] : [3, 2, 1];

  const notePmt = monthlyPI(loan, note, years);

  const rows = Array.from({ length: years }, (_, i) => {
    const yearNum = i + 1;
    const reduction = i < reductions.length ? reductions[i] : 0;
    const effRate = Math.max(0, note - reduction);
    const pmt = monthlyPI(loan, effRate, years);
    return { yearNum, effRate, pmt, subsidized: reduction > 0 };
  });

  const totalCost = rows
    .filter(r => r.subsidized)
    .reduce((s, r) => s + (notePmt - r.pmt) * 12, 0);
  const year1Savings = rows[0] ? (notePmt - rows[0].pmt) * 12 : 0;

  const radio: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    fontSize: "14px",
    color: "var(--cl-charcoal)",
    marginRight: "20px",
  };

  const th: React.CSSProperties = {
    textAlign: "left" as const,
    padding: "10px 14px",
    fontSize: "11px",
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    color: "var(--cl-taupe-strong)",
    backgroundColor: "var(--cl-stone)",
  };
  const td = (sub: boolean): React.CSSProperties => ({
    padding: "10px 14px",
    fontSize: "14px",
    color: sub ? "var(--cl-cognac-ink)" : "var(--cl-charcoal)",
    fontWeight: sub ? 700 : 500,
    backgroundColor: sub ? "var(--cl-tint)" : "var(--cl-white)",
    borderBottom: "1px solid rgba(41, 43, 39, 0.08)",
  });

  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}>
        <h2 style={S.cardTitle}>Temporary Buydown Calculator</h2>
        <p style={S.cardSub}>Visualize 1-0, 2-1, and 3-2-1 buydowns — and what they cost</p>
      </div>
      <div style={S.cardBody}>
        <div style={S.grid2}>
          <div>
            <label htmlFor="buydown-hub-loan-amount" style={S.label}>Loan Amount</label>
            <input id="buydown-hub-loan-amount" style={S.input} type="number" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} min="10000" step="1000" />
          </div>
          <div>
            <label htmlFor="buydown-hub-note-rate-permanent" style={S.label}>Note Rate (%) — Permanent</label>
            <input id="buydown-hub-note-rate-permanent" style={S.input} type="number" value={noteRate} onChange={e => setNoteRate(e.target.value)} min="1" max="15" step="0.05" />
          </div>
          <div>
            <label htmlFor="buydown-hub-loan-term" style={S.label}>Loan Term</label>
            <select id="buydown-hub-loan-term" style={S.select} value={term} onChange={e => setTerm(e.target.value)}>
              <option value="30">30-Year Fixed</option>
              <option value="15">15-Year Fixed</option>
            </select>
          </div>
          <div>
            <label htmlFor="buydown-hub-buydown-cost-paid-by" style={S.label}>Buydown Cost Paid By</label>
            <select id="buydown-hub-buydown-cost-paid-by" style={S.select} value={paidBy} onChange={e => setPaidBy(e.target.value)}>
              <option value="builder">Builder Concession</option>
              <option value="seller">Seller Concession</option>
              <option value="lender">Lender Credit</option>
            </select>
          </div>
          <fieldset style={{ border: 0, padding: 0, margin: 0, minWidth: 0, gridColumn: "1 / -1" }}>
            <legend style={{ ...S.label, padding: 0 }}>Buydown Type</legend>
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "8px", paddingTop: "6px" }}>
              <label htmlFor="buydown-hub-type-1-0" style={radio}>
                <input id="buydown-hub-type-1-0" type="radio" name="bdtype" checked={bdType === "1-0"} onChange={() => setBdType("1-0")} />
                1-0 Buydown
              </label>
              <label htmlFor="buydown-hub-type-2-1" style={radio}>
                <input id="buydown-hub-type-2-1" type="radio" name="bdtype" checked={bdType === "2-1"} onChange={() => setBdType("2-1")} />
                2-1 Buydown
              </label>
              <label htmlFor="buydown-hub-type-3-2-1" style={radio}>
                <input id="buydown-hub-type-3-2-1" type="radio" name="bdtype" checked={bdType === "3-2-1"} onChange={() => setBdType("3-2-1")} />
                3-2-1 Buydown
              </label>
            </div>
          </fieldset>
        </div>

        <hr style={S.divider} />

        <div style={{ overflowX: "auto" as const, borderRadius: 0, border: "1px solid rgba(41, 43, 39, 0.1)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
            <thead>
              <tr>
                <th style={th}>Year</th>
                <th style={th}>Effective Rate</th>
                <th style={th}>Monthly Payment</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.yearNum}>
                  <td style={td(r.subsidized)}>Year {r.yearNum}{r.subsidized ? " — Subsidized" : ""}</td>
                  <td style={td(r.subsidized)}>{pct(r.effRate)}</td>
                  <td style={td(r.subsidized)}>{fmtDec(r.pmt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div aria-live="polite" style={{ ...S.resultsGrid, marginTop: "24px" }}>
          <div style={S.resultBox(false)}>
            <div style={S.resultLabel(false)}>Estimated Buydown Cost</div>
            <div style={S.resultValue(false)}>{fmt(totalCost)}</div>
            <div style={{ fontSize: "11px", color: "var(--cl-taupe-strong)", marginTop: "8px", lineHeight: 1.5 }}>
              This is what the builder, seller, or lender pays upfront to fund your reduced payments
            </div>
          </div>
          <div style={S.resultBox(true)}>
            <div style={S.resultLabel(true)}>Your First-Year Savings</div>
            <div style={S.resultValue(true)}>{fmt(year1Savings)}</div>
          </div>
        </div>

        <div style={{ marginTop: "20px", padding: "16px 20px", backgroundColor: "var(--cl-tint)", borderLeft: `4px solid var(--cl-cognac)`, borderRadius: 0, fontSize: "13px", lineHeight: 1.6, color: "var(--cl-cognac-ink)" }}>
          Temporary buydowns are commonly offered as builder and seller concessions. The cost is paid upfront at closing — your reduced payments in the early years are funded from that escrow account, not from a change in your actual loan rate.
        </div>

        <div style={S.disclaimer}>
          Temporary buydown programs are subject to lender and program guidelines. Not all loan types are eligible. Contact us to confirm availability for your scenario. This is not a commitment to lend. Shalanda Smith · NMLS #554554 · Secure Choice Lending · NMLS #1689518.
        </div>
        <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer" style={S.cta}>See If a Buydown Fits Your Deal →</a>
      </div>
    </div>
  );
}

// ── CALCULATOR 2d: VA ENTITLEMENT ────────────────────────────────────────────

function VAEntitlementCalc() {
  const [entitlementCharged, setEntitlementCharged] = useState("55000");
  const [countyLimit, setCountyLimit] = useState("855400");
  const [purchasePrice, setPurchasePrice] = useState("400000");
  const [disabled, setDisabled] = useState(false);

  const entitlementUsed = parseFloat(entitlementCharged) || 0;
  const limit = parseFloat(countyLimit) || 0;
  const price = parseFloat(purchasePrice) || 0;

  const remainingEntitlement = limit * 0.25 - entitlementUsed;
  const maxPurchaseNoDown = remainingEntitlement > 0 ? remainingEntitlement * 4 : 0;
  const exhausted = remainingEntitlement <= 0;
  const overLimit = !exhausted && price > maxPurchaseNoDown;
  const downPaymentRequired = overLimit ? (price - maxPurchaseNoDown) * 0.25 : 0;

  const copperCallout: React.CSSProperties = {
    backgroundColor: "var(--cl-tint)",
    borderLeft: `4px solid var(--cl-cognac)`,
    borderRadius: 0,
    padding: "16px 20px",
    marginTop: "16px",
    fontSize: "13px",
    lineHeight: 1.6,
    color: "var(--cl-cognac-ink)",
  };
  const navyCallout: React.CSSProperties = {
    backgroundColor: "var(--cl-stone)",
    borderLeft: `4px solid var(--cl-cognac)`,
    borderRadius: 0,
    padding: "16px 20px",
    marginTop: "12px",
    fontSize: "13px",
    lineHeight: 1.6,
    color: "var(--cl-charcoal)",
  };
  const helper: React.CSSProperties = {
    fontSize: "11px",
    color: "var(--cl-taupe-strong)",
    marginTop: "4px",
    lineHeight: 1.4,
  };

  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}>
        <h2 style={S.cardTitle}>VA Entitlement Calculator</h2>
        <p style={S.cardSub}>How much VA entitlement do you have left for a second home?</p>
      </div>
      <div style={S.cardBody}>
        <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--cl-charcoal)", marginBottom: "24px" }}>
          If you already have a VA loan, you may still have remaining entitlement to buy another home — without selling your current one. This is common for PCS moves. Here's how to calculate what you have left.
        </p>

        <div style={S.grid2}>
          <div>
            <label htmlFor="vaent-hub-entitlement-charged-on-current-va-loan-from-your-coe" style={S.label}>Entitlement charged on current VA loan (from your COE)</label>
            <input id="vaent-hub-entitlement-charged-on-current-va-loan-from-your-coe" style={S.input} type="number" value={entitlementCharged} onChange={e => setEntitlementCharged(e.target.value)} min="0" step="1000" />
            <div style={helper}>This is the entitlement amount the VA charged when your current loan was originated. It appears on your Certificate of Eligibility and does not change as you pay down your loan. If you don't have your COE handy, we can pull it for you — call us at 254-935-9331.</div>
          </div>
          <div>
            <label htmlFor="vaent-hub-county-loan-limit-2027" style={S.label}>County loan limit (2027)</label>
            <input id="vaent-hub-county-loan-limit-2027" style={S.input} type="number" value={countyLimit} onChange={e => setCountyLimit(e.target.value)} min="0" step="1000" />
            <div style={helper}>$855,400: the 2027 conforming loan limit for a one-unit home in most Texas counties (effective January 1, 2027). If you are purchasing outside of Texas, county limits vary and this number may need to change. Give us a call at 254-935-9331 and we'll confirm the correct limit for your county before you run the numbers.</div>
          </div>
          <div>
            <label htmlFor="vaent-hub-purchase-price-of-new-home" style={S.label}>Purchase price of new home</label>
            <input id="vaent-hub-purchase-price-of-new-home" style={S.input} type="number" value={purchasePrice} onChange={e => setPurchasePrice(e.target.value)} min="0" step="1000" />
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <label htmlFor="vaent-hub-disabled" style={{ display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "14px", color: "var(--cl-charcoal)", fontWeight: 600 }}>
              <input id="vaent-hub-disabled" type="checkbox" checked={disabled} onChange={e => setDisabled(e.target.checked)} />
              I have a service-connected disability rating of 10% or higher
            </label>
            {disabled && (
              <div style={{ fontSize: "13px", color: "var(--cl-cognac-ink)", marginTop: "8px", fontWeight: 500 }}>
                ✓ VA funding fee is waived. (Does not affect your entitlement math.)
              </div>
            )}
          </div>
        </div>

        <hr style={S.divider} />

        <div aria-live="polite" style={S.resultsGrid}>
          <ResultBox label="Entitlement Charged" value={fmt(entitlementUsed)} />
          <ResultBox label="Remaining Entitlement" value={fmt(Math.max(0, remainingEntitlement))} />
          <ResultBox label="Max Purchase with No Down Payment" value={fmt(maxPurchaseNoDown)} highlight />
          <ResultBox label="Down Payment Required" value={fmt(downPaymentRequired)} />
        </div>

        {exhausted && (
          <div style={copperCallout}>
            <strong style={{ color: "var(--cl-cognac-ink)", display: "block", marginBottom: "6px" }}>Full entitlement in use</strong>
            Based on these numbers, your full entitlement is in use. You may still be able to purchase using VA financing with a down payment, or by restoring your entitlement. Contact us to review your options — 254-935-9331.
          </div>
        )}
        {!exhausted && !overLimit && (
          <div style={copperCallout}>
            <strong style={{ color: "var(--cl-cognac-ink)", display: "block", marginBottom: "6px" }}>A down payment may not be required</strong>
            You can purchase this home using your remaining VA entitlement; a down payment may not be required for eligible borrowers.
          </div>
        )}
        {overLimit && (
          <div style={copperCallout}>
            <strong style={{ color: "var(--cl-cognac-ink)", display: "block", marginBottom: "6px" }}>Partial entitlement — small down payment needed</strong>
            You can still use your remaining VA entitlement on this purchase. Estimated down payment required: <strong>{fmt(downPaymentRequired)}</strong>. This covers the gap between your remaining entitlement and the purchase price.
          </div>
        )}

        <div style={copperCallout}>
          Entitlement is based on your outstanding loan balance, not your original loan amount. As you pay down your current VA loan, your available entitlement increases. These numbers are estimates — your Certificate of Eligibility (COE) shows your exact entitlement. Contact us before making any decisions based on this calculator.
        </div>

        <div style={navyCallout}>
          <strong style={{ color: "var(--cl-cognac-ink)", display: "block", marginBottom: "6px" }}>PCS move?</strong>
          You may be able to rent your current home and use remaining entitlement to buy at your new duty station — even if you still owe on the first VA loan. This is one of the most powerful and underused VA benefits available.
        </div>

        <div style={S.disclaimer}>
          This calculator provides estimates only and is not a guarantee of financing. VA entitlement and loan eligibility are determined by the VA and your lender. Shalanda Smith · NMLS #554554 · Secure Choice Lending · NMLS #1689518.
        </div>
        <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer" style={S.cta}>Review Your Entitlement With Us →</a>
      </div>
    </div>
  );
}

// ── CALCULATOR 3: FHA VS CONVENTIONAL ────────────────────────────────────────

function FHAvsConvCalc() {
  const [price, setPrice] = useState("300000");
  const [downPct, setDownPct] = useState("5");
  const [fhaRate, setFhaRate] = useState("5.91");
  const [convRate, setConvRate] = useState("6.45");
  const [term, setTerm] = useState("30");
  const [creditScore, setCreditScore] = useState("680");

  const homePrice = parseFloat(price) || 0;
  const dp = parseFloat(downPct) || 0;
  const downAmt = homePrice * (dp / 100);
  const loanAmt = homePrice - downAmt;
  const years = parseInt(term);
  const fhaUpfront = loanAmt * 0.0175;
  const fhaTotalLoan = loanAmt + fhaUpfront;
  const fhaPI = monthlyPI(fhaTotalLoan, parseFloat(fhaRate) || 0, years);
  const fhaMIP = (fhaTotalLoan * 0.0055) / 12;
  const fhaTotal = fhaPI + fhaMIP;
  const fhaMIPForLife = dp < 10;
  const score = parseInt(creditScore);
  const ltv = loanAmt / homePrice;
  let convPMIRate = 0;
  if (ltv > 0.8) { convPMIRate = score >= 760 ? 0.0032 : score >= 740 ? 0.0038 : score >= 720 ? 0.0048 : score >= 700 ? 0.0062 : score >= 680 ? 0.0080 : 0.0110; }
  const convPI = monthlyPI(loanAmt, parseFloat(convRate) || 0, years);
  const convPMI = (loanAmt * convPMIRate) / 12;
  const convTotal = convPI + convPMI;
  const r = parseFloat(convRate) / 100 / 12;
  const pmiDropMonth = convPMIRate > 0 && r > 0 ? Math.ceil(Math.log(0.8 * homePrice / loanAmt) / Math.log(1 + r) * -1 + years * 12) : 0;
  const fha5yr = fhaTotal * 60 + downAmt + fhaUpfront;
  const conv5yr = convTotal * 60 + downAmt;
  const winner = fha5yr < conv5yr ? "fha" : "conv";

  const colStyle = (w: "fha" | "conv"): React.CSSProperties => ({
    flex: 1, minWidth: "220px", backgroundColor: winner === w ? "#e8f2e8" : "var(--cl-ivory)",
    borderRadius: 0, padding: "20px", borderLeft: winner === w ? `3px solid #2d7a2d` : "none",
  });

  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}><h2 style={S.cardTitle}>FHA vs. Conventional Comparison</h2><p style={S.cardSub}>See the real 5-year cost difference — including MIP permanence vs. PMI removability</p></div>
      <div style={S.cardBody}>
        <div style={S.grid2}>
          <div><label htmlFor="fhaconv-hub-home-price" style={S.label}>Home Price</label><input id="fhaconv-hub-home-price" style={S.input} type="number" value={price} onChange={e => setPrice(e.target.value)} min="50000" step="5000" /></div>
          <div><label htmlFor="fhaconv-hub-down-payment" style={S.label}>Down Payment (%)</label><input id="fhaconv-hub-down-payment" style={S.input} type="number" value={downPct} onChange={e => setDownPct(e.target.value)} min="3" max="25" step="0.5" /></div>
          <div><label htmlFor="fhaconv-hub-fha-rate" style={S.label}>FHA Rate (%)</label><input id="fhaconv-hub-fha-rate" style={S.input} type="number" value={fhaRate} onChange={e => setFhaRate(e.target.value)} min="1" max="15" step="0.05" /></div>
          <div><label htmlFor="fhaconv-hub-conventional-rate" style={S.label}>Conventional Rate (%)</label><input id="fhaconv-hub-conventional-rate" style={S.input} type="number" value={convRate} onChange={e => setConvRate(e.target.value)} min="1" max="15" step="0.05" /></div>
          <div><label htmlFor="fhaconv-hub-credit-score-for-pmi" style={S.label}>Credit Score (for PMI)</label><select id="fhaconv-hub-credit-score-for-pmi" style={S.select} value={creditScore} onChange={e => setCreditScore(e.target.value)}><option value="760">760+</option><option value="740">740–759</option><option value="720">720–739</option><option value="700">700–719</option><option value="680">680–699</option><option value="660">Below 680</option></select></div>
          <div><label htmlFor="fhaconv-hub-loan-term" style={S.label}>Loan Term</label><select id="fhaconv-hub-loan-term" style={S.select} value={term} onChange={e => setTerm(e.target.value)}><option value="30">30-Year Fixed</option><option value="15">15-Year Fixed</option></select></div>
        </div>
        <hr style={S.divider} />
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" as const, marginBottom: "24px" }}>
          <div style={colStyle("fha")}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: winner === "fha" ? "#2d7a2d" : "var(--cl-taupe-strong)", fontWeight: 700, marginBottom: "12px" }}>FHA Loan {winner === "fha" ? "★ Lower 5-yr Cost" : ""}</div>
            {[["Down Payment", fmt(downAmt)], ["Upfront MIP (1.75%)", fmt(fhaUpfront) + " (financed)"], ["Monthly P&I", fmtDec(fhaPI)], ["Monthly MIP", fmtDec(fhaMIP)], ["Total Monthly", fmtDec(fhaTotal)], ["MIP Duration", fhaMIPForLife ? "Life of loan ⚠" : "Removed at 11 yrs"], ["5-Year Total", fmt(fha5yr)]].map(([l, v]) => (<div key={l} style={{ marginBottom: "10px" }}><div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>{l}</div><div style={{ fontWeight: 700, fontSize: "15px", color: l === "MIP Duration" && fhaMIPForLife ? "#8b1a1a" : "var(--cl-charcoal)" }}>{v}</div></div>))}
          </div>
          <div style={colStyle("conv")}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: winner === "conv" ? "#2d7a2d" : "var(--cl-taupe-strong)", fontWeight: 700, marginBottom: "12px" }}>Conventional {winner === "conv" ? "★ Lower 5-yr Cost" : ""}</div>
            {[["Down Payment", fmt(downAmt)], ["Upfront Cost", "$0"], ["Monthly P&I", fmtDec(convPI)], ["Monthly PMI", convPMI > 0 ? fmtDec(convPMI) : "$0 (20%+ down)"], ["Total Monthly", fmtDec(convTotal)], ["PMI Duration", convPMI > 0 ? `Removed ~${Math.max(0, Math.round(pmiDropMonth / 12))} yrs (80% LTV)` : "No PMI"], ["5-Year Total", fmt(conv5yr)]].map(([l, v]) => (<div key={l} style={{ marginBottom: "10px" }}><div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>{l}</div><div style={{ fontWeight: 700, fontSize: "15px", color: "var(--cl-charcoal)" }}>{v}</div></div>))}
          </div>
        </div>
        <div style={{ padding: "16px 20px", backgroundColor: "var(--cl-stone)", borderRadius: 0, marginBottom: "8px" }}>
          <div style={{ fontSize: "13px", color: "var(--cl-taupe-strong)", marginBottom: "4px" }}>Key insight</div>
          <div style={{ color: "var(--cl-charcoal)", fontSize: "14px", lineHeight: 1.6 }}>{fhaMIPForLife ? `With less than 10% down, FHA MIP never goes away. That's ${fmtDec(fhaMIP)}/month for the life of the loan. If your credit supports conventional, PMI drops at 80% LTV — making it cheaper long-term in most cases.` : `With 10%+ down, FHA MIP drops off at year 11. Conventional PMI removes at ~80% LTV. The right choice depends on your rate spread and how long you plan to stay.`}</div>
        </div>
        <div style={S.disclaimer}>Results are estimates for educational purposes only. PMI rates vary by lender, credit, and LTV. FHA MIP rates reflect current HUD guidelines. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518</div>
        <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer" style={S.cta}>Run My Actual Scenario →</a>
      </div>
    </div>
  );
}

// ── CALCULATOR 4: BUDGET & DTI ────────────────────────────────────────────────

interface DebtRow { id: number; label: string; amount: string; }

function BudgetCalc() {
  const [grossMonthly, setGrossMonthly] = useState("7500");
  const [debts, setDebts] = useState<DebtRow[]>([
    { id: 1, label: "Car Payment", amount: "450" },
    { id: 2, label: "Student Loans", amount: "200" },
    { id: 3, label: "Credit Cards (min)", amount: "75" },
  ]);
  const [rate, setRate] = useState("6.75");
  const [term, setTerm] = useState("30");
  const [downPct, setDownPct] = useState("10");
  const [countyIdx, setCountyIdx] = useState(0);
  const [insurance, setInsurance] = useState("1800");
  const [loanType, setLoanType] = useState("conventional");
  const [showSummary, setShowSummary] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(10);

  const addDebt = () => { setDebts(d => [...d, { id: nextId.current++, label: "", amount: "" }]); };
  const removeDebt = (id: number) => setDebts(d => d.filter(r => r.id !== id));
  const updateDebt = (id: number, field: "label" | "amount", val: string) =>
    setDebts(d => d.map(r => r.id === id ? { ...r, [field]: val } : r));

  const gross = parseFloat(grossMonthly) || 0;
  const totalExistingDebt = debts.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);
  const maxBackEnd = gross * 0.43;
  const maxFrontEnd = gross * 0.28;
  const maxHousingByBackEnd = Math.max(0, maxBackEnd - totalExistingDebt);
  const maxHousing = Math.min(maxHousingByBackEnd, maxFrontEnd);
  const comfortBackEnd = gross * 0.36;
  const comfortHousing = Math.max(0, Math.min(comfortBackEnd - totalExistingDebt, gross * 0.25));

  const county = TX_COUNTIES[countyIdx];
  const annualRate = parseFloat(rate) || 0;
  const years = parseInt(term);
  const dp = parseFloat(downPct) || 0;
  const monthlyIns = (parseFloat(insurance) || 0) / 12;

  function maxPriceFromPayment(targetPayment: number): number {
    let price = targetPayment * 150;
    for (let i = 0; i < 50; i++) {
      const down = price * (dp / 100);
      const loan = price - down;
      const pi = monthlyPI(loan, annualRate, years);
      const tax = (price * county.rate) / 12;
      let mi = 0;
      if (loanType === "fha") mi = (loan * 0.0055) / 12;
      else if (loanType === "conventional" && loan / price > 0.8) mi = (loan * 0.006) / 12;
      else if (loanType === "usda") mi = (loan * 0.0035) / 12;
      const total = pi + tax + monthlyIns + mi;
      const err = total - targetPayment;
      if (Math.abs(err) < 1) break;
      price -= err * 120;
    }
    return Math.max(0, price);
  }

  const maxPrice = maxPriceFromPayment(maxHousing);
  const comfortPrice = maxPriceFromPayment(comfortHousing);
  const maxDown = maxPrice * (dp / 100);
  const comfortDown = comfortPrice * (dp / 100);
  const comfortDTI = gross > 0 ? ((comfortHousing + totalExistingDebt) / gross) * 100 : 0;
  const maxDTI = gross > 0 ? ((maxHousing + totalExistingDebt) / gross) * 100 : 0;
  const currentDebtDTI = gross > 0 ? (totalExistingDebt / gross) * 100 : 0;

  const handleShowSummary = () => {
    setShowSummary(true);
    setTimeout(() => summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  };

  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}>
        <h2 style={S.cardTitle}>Budget & Affordability Calculator</h2>
        <p style={S.cardSub}>DTI-based — shows what you can afford without overextending</p>
      </div>
      <div style={S.cardBody}>
        <div style={{ marginBottom: "28px" }}>
          <div style={{ fontFamily: "'Lora', serif", fontSize: "16px", fontWeight: 700, color: "var(--cl-charcoal)", marginBottom: "16px", paddingBottom: "8px", borderBottom: `2px solid var(--cl-cognac)` }}>
            01 — Your Income
          </div>
          <div style={{ maxWidth: "320px" }}>
            <label htmlFor="budget-hub-gross-monthly-income-before-taxes" style={S.label}>Gross Monthly Income (before taxes)</label>
            <input id="budget-hub-gross-monthly-income-before-taxes" style={S.input} type="number" value={grossMonthly} onChange={e => setGrossMonthly(e.target.value)} min="1000" step="100" />
            <div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)", marginTop: "6px" }}>Annual: {fmt((parseFloat(grossMonthly) || 0) * 12)}</div>
          </div>
        </div>

        <div style={{ marginBottom: "28px" }}>
          <div style={{ fontFamily: "'Lora', serif", fontSize: "16px", fontWeight: 700, color: "var(--cl-charcoal)", marginBottom: "16px", paddingBottom: "8px", borderBottom: `2px solid var(--cl-cognac)` }}>
            02 — Monthly Debt Payments
          </div>
          <div style={{ fontSize: "13px", color: "var(--cl-taupe-strong)", marginBottom: "14px" }}>Include minimum payments only — car, student loans, credit cards, personal loans. Do not include rent or utilities.</div>
          {debts.map(row => (
            <div key={row.id} style={{ display: "flex", gap: "12px", marginBottom: "10px", alignItems: "center" }}>
              <input style={{ ...S.input, flex: 2 }} type="text" aria-label="Debt type" placeholder="Debt type (e.g. Car Payment)" value={row.label} onChange={e => updateDebt(row.id, "label", e.target.value)} />
              <input style={{ ...S.input, flex: 1, maxWidth: "140px" }} type="number" aria-label="Monthly payment" placeholder="$/mo" value={row.amount} onChange={e => updateDebt(row.id, "amount", e.target.value)} min="0" />
              <button type="button" onClick={() => removeDebt(row.id)} style={{ background: "none", border: "none", color: "var(--cl-taupe-strong)", cursor: "pointer", fontSize: "18px", lineHeight: 1, padding: "0 4px" }} title="Remove" aria-label="Remove debt">×</button>
            </div>
          ))}
          <button onClick={addDebt} style={{ marginTop: "4px", background: "none", border: `1px dashed rgba(41, 43, 39, 0.3)`, borderRadius: 0, padding: "8px 16px", color: "var(--cl-olive)", fontSize: "13px", cursor: "pointer", width: "100%" }}>
            + Add another debt
          </button>
          <div style={{ marginTop: "12px", display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
            <span style={{ color: "var(--cl-taupe-strong)" }}>Total existing monthly debt</span>
            <span style={{ fontWeight: 700, color: "var(--cl-charcoal)" }}>{fmtDec(totalExistingDebt)}</span>
          </div>
          {gross > 0 && <div style={{ marginTop: "4px", display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
            <span style={{ color: "var(--cl-taupe-strong)" }}>Debt-only DTI (before housing)</span>
            <span style={{ fontWeight: 600, color: currentDebtDTI > 25 ? "#8b1a1a" : "#2d7a2d" }}>{pct(currentDebtDTI)}</span>
          </div>}
        </div>

        <div style={{ marginBottom: "28px" }}>
          <div style={{ fontFamily: "'Lora', serif", fontSize: "16px", fontWeight: 700, color: "var(--cl-charcoal)", marginBottom: "16px", paddingBottom: "8px", borderBottom: `2px solid var(--cl-cognac)` }}>
            03 — Loan Assumptions
          </div>
          <div style={S.grid2}>
            <div><label htmlFor="budget-hub-interest-rate" style={S.label}>Interest Rate (%)</label><input id="budget-hub-interest-rate" style={S.input} type="number" value={rate} onChange={e => setRate(e.target.value)} min="1" max="15" step="0.05" /></div>
            <div><label htmlFor="budget-hub-loan-term" style={S.label}>Loan Term</label><select id="budget-hub-loan-term" style={S.select} value={term} onChange={e => setTerm(e.target.value)}><option value="30">30-Year Fixed</option><option value="15">15-Year Fixed</option></select></div>
            <div><label htmlFor="budget-hub-down-payment" style={S.label}>Down Payment (%)</label><input id="budget-hub-down-payment" style={S.input} type="number" value={downPct} onChange={e => setDownPct(e.target.value)} min="0" max="30" step="0.5" /></div>
            <div><label htmlFor="budget-hub-loan-type" style={S.label}>Loan Type</label><select id="budget-hub-loan-type" style={S.select} value={loanType} onChange={e => setLoanType(e.target.value)}><option value="conventional">Conventional</option><option value="fha">FHA</option><option value="va">VA (0% down)</option><option value="usda">USDA (0% down)</option></select></div>
            <div><label htmlFor="budget-hub-texas-county" style={S.label}>Texas County</label><select id="budget-hub-texas-county" style={S.select} value={countyIdx} onChange={e => setCountyIdx(parseInt(e.target.value))}>{TX_COUNTIES.map((c, i) => (<option key={i} value={i}>{c.label}</option>))}</select></div>
            <div><label htmlFor="budget-hub-annual-insurance" style={S.label}>Annual Insurance ($)</label><input id="budget-hub-annual-insurance" style={S.input} type="number" value={insurance} onChange={e => setInsurance(e.target.value)} min="500" step="100" /></div>
          </div>
        </div>

        <hr style={S.divider} />

        {gross > 0 && <DTIGauge dti={comfortDTI} />}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
          <div style={{ backgroundColor: "#e8f2e8", borderRadius: 0, padding: "20px", borderLeft: `3px solid #2d7a2d` }}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#2d7a2d", fontWeight: 700, marginBottom: "12px" }}>Comfortable Range (36% DTI)</div>
            <div style={{ marginBottom: "8px" }}><div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>Max Home Price</div><div style={{ fontFamily: "'Lora', serif", fontSize: "24px", fontWeight: 700, color: "var(--cl-charcoal)" }}>{fmt(comfortPrice)}</div></div>
            <div style={{ marginBottom: "8px" }}><div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>Max Housing Payment</div><div style={{ fontWeight: 700, color: "var(--cl-charcoal)" }}>{fmtDec(comfortHousing)}/mo</div></div>
            <div><div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>Down Payment Needed</div><div style={{ fontWeight: 700, color: "var(--cl-charcoal)" }}>{fmt(comfortDown)}</div></div>
          </div>
          <div style={{ backgroundColor: "var(--cl-ivory)", borderRadius: 0, padding: "20px", borderLeft: `3px solid var(--cl-cognac)` }}>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--cl-cognac-ink)", fontWeight: 700, marginBottom: "12px" }}>Max Approved (43% DTI)</div>
            <div style={{ marginBottom: "8px" }}><div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>Max Home Price</div><div style={{ fontFamily: "'Lora', serif", fontSize: "24px", fontWeight: 700, color: "var(--cl-charcoal)" }}>{fmt(maxPrice)}</div></div>
            <div style={{ marginBottom: "8px" }}><div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>Max Housing Payment</div><div style={{ fontWeight: 700, color: "var(--cl-charcoal)" }}>{fmtDec(maxHousing)}/mo</div></div>
            <div><div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>Down Payment Needed</div><div style={{ fontWeight: 700, color: "var(--cl-charcoal)" }}>{fmt(maxDown)}</div></div>
          </div>
        </div>

        <div style={{ padding: "14px 18px", backgroundColor: "var(--cl-stone)", borderRadius: 0, marginBottom: "20px", fontSize: "13px", color: "var(--cl-taupe-strong)", lineHeight: 1.6 }}>
          <strong style={{ color: "var(--cl-charcoal)" }}>Comfortable vs. Max:</strong> The "comfortable" range keeps your total DTI at 36% — what most conventional lenders prefer. The "max approved" figure reflects 43% back-end DTI, which VA and FHA will often approve but leaves less monthly cushion.
        </div>

        <button
          onClick={handleShowSummary}
          style={{ width: "100%", padding: "14px", backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", border: "none", borderRadius: 0, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "15px", cursor: "pointer", marginBottom: "8px" }}
        >
          Show My Full Summary →
        </button>

        {showSummary && (
          <div ref={summaryRef} style={{ marginTop: "32px", backgroundColor: "var(--cl-ivory)", borderRadius: 0, border: `2px solid rgba(41, 43, 39, 0.12)`, overflow: "hidden" as const }}>
            <div style={{ backgroundColor: "var(--cl-stone)", padding: "20px 28px" }}>
              <div style={{ fontFamily: "'Lora', serif", fontSize: "18px", fontWeight: 700, color: "var(--cl-charcoal)" }}>Your Mortgage Budget Summary</div>
              <div style={{ fontSize: "13px", color: "var(--cl-taupe-strong)", marginTop: "4px" }}>Based on your inputs — save a screenshot or book a call to make it official</div>
            </div>
            <div style={{ padding: "28px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginBottom: "24px" }}>
                {[
                  ["Gross Monthly Income", fmtDec(gross)],
                  ["Monthly Debt Payments", fmtDec(totalExistingDebt)],
                  ["Debt-Only DTI", pct(currentDebtDTI)],
                  ["Comfortable Home Price", fmt(comfortPrice)],
                  ["Max Approved Price", fmt(maxPrice)],
                  ["Down Payment (Comfortable)", fmt(comfortDown)],
                  ["Max Monthly Housing (Comfortable)", fmtDec(comfortHousing)],
                  ["Total DTI at Comfortable Range", pct(comfortDTI)],
                  ["Total DTI at Max", pct(maxDTI)],
                  ["County", TX_COUNTIES[countyIdx].label.split("(")[0].trim()],
                  ["Rate Assumption", rate + "%"],
                  ["Loan Type", loanType.toUpperCase()],
                ].map(([l, v]) => (
                  <div key={l} style={{ backgroundColor: "var(--cl-white)", borderRadius: 0, padding: "14px 16px" }}>
                    <div style={{ fontSize: "11px", color: "var(--cl-taupe-strong)", marginBottom: "4px", textTransform: "uppercase" as const, letterSpacing: "0.05em" }}>{l}</div>
                    <div style={{ fontWeight: 700, fontSize: "15px", color: "var(--cl-charcoal)" }}>{v}</div>
                  </div>
                ))}
              </div>
              {debts.filter(d => d.amount).length > 0 && (
                <div style={{ marginBottom: "24px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" as const, color: "var(--cl-taupe-strong)", marginBottom: "10px" }}>Debts Included</div>
                  {debts.filter(d => d.amount).map(d => (
                    <div key={d.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(41, 43, 39, 0.08)", fontSize: "14px" }}>
                      <span style={{ color: "var(--cl-charcoal)" }}>{d.label || "Debt"}</span>
                      <span style={{ fontWeight: 600 }}>{fmtDec(parseFloat(d.amount) || 0)}/mo</span>
                    </div>
                  ))}
                </div>
              )}
              <div style={S.disclaimer}>
                This summary is for educational purposes only. Actual approval amounts depend on credit score, employment history, assets, and lender-specific guidelines. DTI thresholds vary by loan type — VA and FHA may allow higher DTI. This does not constitute a loan commitment or rate guarantee. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518
              </div>
              <div style={{ marginTop: "24px", textAlign: "center" as const, padding: "24px", backgroundColor: "var(--cl-stone)", borderRadius: 0 }}>
                <div style={{ fontFamily: "'Lora', serif", fontSize: "18px", color: "var(--cl-charcoal)", marginBottom: "8px" }}>
                  Numbers make sense? <em style={{ color: "var(--cl-cognac-ink)" }}>Let's make them real.</em>
                </div>
                <div style={{ fontSize: "13px", color: "var(--cl-taupe-strong)", marginBottom: "20px" }}>
                  A free strategy call turns this estimate into an actual pre-approval — with your real credit file, income structure, and the right loan product for your situation.
                </div>
                <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-block", backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", padding: "14px 32px", borderRadius: 0, fontWeight: 700, fontSize: "15px", textDecoration: "none" }}>
                  Book a Free Call →
                </a>
                <div style={{ marginTop: "12px", fontSize: "12px", color: "var(--cl-taupe-strong)" }}>
                  No obligation · shalandasmith.com
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── BAH DATA ──────────────────────────────────────────────────────────────────

const BAH_DATA: Record<string, Record<string, { w: number; wo: number }>> = {
  "Fort Hood (Killeen / Bell County)": {
    "E1–E4": { w: 1662, wo: 1374 }, "E5": { w: 1695, wo: 1530 }, "E6": { w: 1920, wo: 1626 },
    "E7": { w: 2070, wo: 1668 }, "E8": { w: 2238, wo: 1746 }, "E9": { w: 2409, wo: 1806 },
    "W1": { w: 1938, wo: 1665 }, "W2": { w: 2139, wo: 1743 }, "W3": { w: 2346, wo: 1812 },
    "W4": { w: 2433, wo: 1950 }, "W5": { w: 2544, wo: 2109 },
    "O1E": { w: 2100, wo: 1692 }, "O2E": { w: 2313, wo: 1788 }, "O3E": { w: 2451, wo: 1908 },
    "O1": { w: 1731, wo: 1623 }, "O2": { w: 1917, wo: 1689 }, "O3": { w: 2340, wo: 1833 },
    "O4": { w: 2577, wo: 2076 }, "O5": { w: 2748, wo: 2169 }, "O6": { w: 2769, wo: 2325 },
  },
  "Fort Bliss (El Paso)": {
    "E1–E4": { w: 1665, wo: 1302 }, "E5": { w: 1809, wo: 1437 }, "E6": { w: 2148, wo: 1611 },
    "E7": { w: 2172, wo: 1668 }, "E8": { w: 2187, wo: 1881 }, "E9": { w: 2241, wo: 1977 },
    "W1": { w: 2169, wo: 1626 }, "W2": { w: 2178, wo: 1878 }, "W3": { w: 2205, wo: 1992 },
    "W4": { w: 2256, wo: 2148 }, "W5": { w: 2334, wo: 2169 },
    "O1E": { w: 2175, wo: 1806 }, "O2E": { w: 2196, wo: 1956 }, "O3E": { w: 2268, wo: 2142 },
    "O1": { w: 1857, wo: 1518 }, "O2": { w: 2145, wo: 1764 }, "O3": { w: 2202, wo: 2022 },
    "O4": { w: 2352, wo: 2157 }, "O5": { w: 2466, wo: 2172 }, "O6": { w: 2484, wo: 2178 },
  },
  "Fort Sam Houston (San Antonio / JBSA)": {
    "E1–E4": { w: 1728, wo: 1359 }, "E5": { w: 1869, wo: 1500 }, "E6": { w: 2094, wo: 1596 },
    "E7": { w: 2112, wo: 1731 }, "E8": { w: 2121, wo: 1920 }, "E9": { w: 2157, wo: 1977 },
    "W1": { w: 2109, wo: 1692 }, "W2": { w: 2118, wo: 1917 }, "W3": { w: 2130, wo: 1986 },
    "W4": { w: 2178, wo: 2085 }, "W5": { w: 2280, wo: 2097 },
    "O1E": { w: 2115, wo: 1866 }, "O2E": { w: 2124, wo: 1965 }, "O3E": { w: 2196, wo: 2082 },
    "O1": { w: 1905, wo: 1584 }, "O2": { w: 2091, wo: 1827 }, "O3": { w: 2127, wo: 2007 },
    "O4": { w: 2307, wo: 2088 }, "O5": { w: 2457, wo: 2100 }, "O6": { w: 2475, wo: 2103 },
  },
};

const BAH_RANKS = [
  "E1–E4", "E5", "E6", "E7", "E8", "E9",
  "W1", "W2", "W3", "W4", "W5",
  "O1E", "O2E", "O3E",
  "O1", "O2", "O3", "O4", "O5", "O6",
];

const BAH_INSTALLATIONS = Object.keys(BAH_DATA);

const BAH_COUNTY_RATES: Record<string, number> = {
  "Fort Hood (Killeen / Bell County)": 0.0193,
  "Fort Bliss (El Paso)": 0.0198,
  "Fort Sam Houston (San Antonio / JBSA)": 0.0200,
};

const BAH_MEDIAN_RENTS: Record<string, number> = {
  "Fort Hood (Killeen / Bell County)": 1350,
  "Fort Bliss (El Paso)": 1250,
  "Fort Sam Houston (San Antonio / JBSA)": 1550,
};

export function BAHCalc() {
  const [installation, setInstallation] = useState(BAH_INSTALLATIONS[0]);
  const [rank, setRank] = useState("E5");
  const [hasDeps, setHasDeps] = useState(true);
  const [rate, setRate] = useState("5.92");
  const [insurance, setInsurance] = useState("1800");

  const rankData = BAH_DATA[installation]?.[rank] ?? { w: 0, wo: 0 };
  const bah = hasDeps ? rankData.w : rankData.wo;
  const countyTaxRate = BAH_COUNTY_RATES[installation] ?? 0.019;
  const annualRate = parseFloat(rate) || 0;
  const monthlyIns = (parseFloat(insurance) || 0) / 12;

  function maxPriceFromBAH(targetPayment: number): number {
    let price = targetPayment * 200;
    for (let i = 0; i < 60; i++) {
      const pi = monthlyPI(price, annualRate, 30);
      const tax = (price * countyTaxRate) / 12;
      const total = pi + tax + monthlyIns;
      const err = total - targetPayment;
      if (Math.abs(err) < 1) break;
      price -= err * 130;
    }
    return Math.max(0, price);
  }

  const maxPrice = maxPriceFromBAH(bah);
  const pi = monthlyPI(maxPrice, annualRate, 30);
  const monthlyTax = (maxPrice * countyTaxRate) / 12;
  const totalPayment = pi + monthlyTax + monthlyIns;
  const surplus = bah - totalPayment;
  const medianRent = BAH_MEDIAN_RENTS[installation] ?? 1400;
  const rentSurplus = bah - medianRent;

  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}>
        <h2 style={S.cardTitle}>BAH & Buying Power Calculator</h2>
        <p style={S.cardSub}>2026 verified rates · Fort Hood, Fort Bliss, Fort Sam Houston · VA loan: a down payment may not be required for eligible borrowers</p>
      </div>
      <div style={S.cardBody}>
        <div style={S.grid2}>
          <div>
            <label htmlFor="bah-hub-installation" style={S.label}>Installation</label>
            <select id="bah-hub-installation" style={S.select} value={installation} onChange={e => setInstallation(e.target.value)}>
              {BAH_INSTALLATIONS.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="bah-hub-pay-grade-rank" style={S.label}>Pay Grade / Rank</label>
            <select id="bah-hub-pay-grade-rank" style={S.select} value={rank} onChange={e => setRank(e.target.value)}>
              {BAH_RANKS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="bah-hub-dependency-status" style={S.label}>Dependency Status</label>
            <select id="bah-hub-dependency-status" style={S.select} value={hasDeps ? "yes" : "no"} onChange={e => setHasDeps(e.target.value === "yes")}>
              <option value="yes">With Dependents</option>
              <option value="no">Without Dependents</option>
            </select>
          </div>
          <div>
            <label htmlFor="bah-hub-va-loan-rate" style={S.label}>VA Loan Rate (%)</label>
            <input id="bah-hub-va-loan-rate" style={S.input} type="number" value={rate} onChange={e => setRate(e.target.value)} min="1" max="15" step="0.05" />
          </div>
          <div>
            <label htmlFor="bah-hub-annual-insurance" style={S.label}>Annual Insurance ($)</label>
            <input id="bah-hub-annual-insurance" style={S.input} type="number" value={insurance} onChange={e => setInsurance(e.target.value)} min="500" step="100" />
          </div>
          <div style={{ display: "flex", flexDirection: "column" as const, justifyContent: "flex-end" }}>
            <div style={{ fontSize: "13px", color: "var(--cl-taupe-strong)", lineHeight: 1.6 }}>
              County tax rate: {(countyTaxRate * 100).toFixed(2)}%/yr<br />
              Loan type: VA (0% down, no PMI)<br />
              Term: 30-year fixed
            </div>
          </div>
        </div>

        <hr style={S.divider} />

        {/* BAH result row */}
        <div style={{ backgroundColor: "var(--cl-stone)", borderRadius: 0, padding: "20px 24px", marginBottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" as const, gap: "16px" }}>
          <div>
            <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--cl-taupe-strong)", marginBottom: "4px" }}>
              2026 BAH — {rank} · {installation.split("(")[0].trim()} · {hasDeps ? "With Dependents" : "Without Dependents"}
            </div>
            <div style={{ fontFamily: "'Lora', serif", fontSize: "32px", fontWeight: 700, color: "var(--cl-charcoal)" }}>{fmt(bah)}<span style={{ fontSize: "16px", fontWeight: 400, marginLeft: "4px" }}>/mo</span></div>
          </div>
          <div style={{ fontSize: "13px", color: "var(--cl-taupe-strong)", lineHeight: 1.6 }}>
            Tax-free · Paid monthly with LES<br />
            Grossed up by most VA lenders for DTI
          </div>
        </div>

        {/* Buying power breakdown */}
        <div aria-live="polite" style={S.resultsGrid}>
          <ResultBox label="Est. Home Price (VA 0% Down)" value={fmt(maxPrice)} />
          <ResultBox label="Monthly P&I" value={fmtDec(pi)} />
          <ResultBox label="Property Tax / Mo" value={fmtDec(monthlyTax)} />
          <ResultBox label="Insurance / Mo" value={fmtDec(monthlyIns)} />
          <ResultBox label="Total PITI / Mo" value={fmtDec(totalPayment)} highlight />
        </div>

        {/* Surplus / shortfall */}
        {surplus >= 0 ? (
          <div style={{ backgroundColor: "#e8f2e8", borderRadius: 0, padding: "16px 20px", borderLeft: `3px solid #2d7a2d`, marginBottom: "20px" }}>
            <div style={{ fontWeight: 700, color: "#2d7a2d", marginBottom: "4px" }}>
              BAH covers PITI — with {fmt(surplus)}/mo remaining
            </div>
            <div style={{ fontSize: "13px", color: "#1a5c1a", lineHeight: 1.6 }}>
              At this rank and installation, your BAH is enough to fully cover a VA loan payment — including Texas property taxes and insurance. Any surplus stays in your pocket.
            </div>
          </div>
        ) : (
          <div style={{ backgroundColor: "#f5e8e8", borderRadius: 0, padding: "16px 20px", borderLeft: `3px solid #8b1a1a`, marginBottom: "20px" }}>
            <div style={{ fontWeight: 700, color: "#8b1a1a", marginBottom: "4px" }}>
              BAH is {fmt(Math.abs(surplus))}/mo short of full PITI coverage
            </div>
            <div style={{ fontSize: "13px", color: "#6b1a1a", lineHeight: 1.6 }}>
              Your BAH doesn't fully cover PITI at this price point — but other income sources (base pay, special pay) count toward qualification.
            </div>
          </div>
        )}

        {/* Buy vs Rent */}
        <div style={{ fontFamily: "'Lora', serif", fontSize: "16px", fontWeight: 700, color: "var(--cl-charcoal)", marginBottom: "16px" }}>Buy vs. Rent With Your BAH</div>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" as const, marginBottom: "24px" }}>
          <div style={S.compareColHighlight}>
            <div style={{ fontSize: "11px", textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "var(--cl-cognac-ink)", fontWeight: 700, marginBottom: "12px" }}>Buy with VA Loan</div>
            {[["Monthly Payment", fmtDec(totalPayment)], ["Down Payment", "$0"], ["Monthly PMI", "$0 — Ever"], ["Building Equity", "From day one"], ["BAH Covers It", surplus >= 0 ? "✓ Yes" : "Partially"]].map(([l, v]) => (
              <div key={l} style={{ marginBottom: "10px" }}>
                <div style={{ color: "var(--cl-taupe-strong)", fontSize: "12px" }}>{l}</div>
                <div style={{ fontWeight: 600, color: "var(--cl-charcoal)", fontSize: "14px" }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={S.compareCol}>
            <div style={{ fontSize: "11px", textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "var(--cl-taupe-strong)", fontWeight: 700, marginBottom: "12px" }}>Rent Off-Post</div>
            {[["Est. Median Rent", fmt(medianRent) + "/mo"], ["Deposit", "Typically 1–2 months"], ["Monthly PMI", "N/A"], ["Building Equity", "None"], ["BAH Surplus", rentSurplus >= 0 ? fmt(rentSurplus) + "/mo" : "(" + fmt(Math.abs(rentSurplus)) + ") short"]].map(([l, v]) => (
              <div key={l} style={{ marginBottom: "10px" }}>
                <div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)" }}>{l}</div>
                <div style={{ fontWeight: 600, color: "var(--cl-charcoal)", fontSize: "14px" }}>{v}</div>
              </div>
            ))}
            <div style={{ fontSize: "11px", color: "var(--cl-taupe-strong)", marginTop: "8px" }}>Median rent estimates are approximate and vary by bedroom count and neighborhood.</div>
          </div>
        </div>

        {/* Key insight */}
        <div style={{ backgroundColor: "var(--cl-stone)", borderRadius: 0, padding: "18px 20px", marginBottom: "20px" }}>
          <div style={{ fontSize: "13px", color: "var(--cl-taupe-strong)", marginBottom: "6px" }}>The VA loan advantage for PCS buyers</div>
          <div style={{ fontSize: "14px", color: "var(--cl-charcoal)", lineHeight: 1.7 }}>
            BAH is tax-free, which means most VA lenders can "gross it up" — treating it as if it were a higher pre-tax amount for qualification purposes. Combined with no PMI, and a down payment that may not be required for eligible borrowers, your BAH often goes further toward a mortgage payment than toward rent.
          </div>
        </div>

        <div style={S.disclaimer}>
          BAH rates shown are 2026 DoD published rates, effective January 1, 2026. Rates are updated annually — verify current rates at <strong>militarypay.defense.gov</strong>. Home price estimates assume a 30-year VA loan with 0% down, no PMI, and the county property tax rate shown. This calculator is for educational purposes only and does not constitute a loan commitment or rate guarantee.<br /><br />
          Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518 · Licensed by the Texas Department of Savings and Mortgage Lending
        </div>
        <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer" style={S.cta}>See My Full VA Buying Power →</a>
      </div>
    </div>
  );
}

// ── CALCULATOR 6: PORTFOLIO BUILDER ───────────────────────────────────────────

// ── PORTFOLIO BUILDER TYPES & HELPERS ────────────────────────────────────────

const UNITS_MAP: Record<string, number> = { sfr: 1, duplex: 2, triplex: 3, fourplex: 4 };
const TYPE_LBL: Record<string, string> = {
  sfr: "Single family (1 unit)",
  duplex: "Duplex (2 units)",
  triplex: "Triplex (3 units)",
  fourplex: "Fourplex (4 units)",
};

type PropUnit = { label: string; rent: number; oo: boolean };
type ExistingProp = {
  id: number; type: string; purchasePrice: number; origRate: number;
  termYears: number; yearsOwned: number; currentValue: number;
  currentBalance: number; units: PropUnit[];
};
type TargetProp = {
  id: number; type: string; value: number; down: number;
  rate: number; termYears: number; units: PropUnit[];
};

function calcPmt(principal: number, annualRate: number, termYears: number): number {
  const r = annualRate / 12, n = termYears * 12;
  if (r === 0) return principal / n;
  return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}
function loanBal(principal: number, annualRate: number, termYears: number, monthsPaid: number): number {
  const r = annualRate / 12, n = termYears * 12;
  const m = Math.min(Math.max(monthsPaid, 0), n);
  if (r === 0) return Math.max(0, principal - (principal / n) * m);
  const pmt = calcPmt(principal, annualRate, termYears);
  return Math.max(0, principal * Math.pow(1 + r, m) - pmt * (Math.pow(1 + r, m) - 1) / r);
}
function grossRent(units: PropUnit[]): number {
  return units.reduce((s, u) => s + (u.oo ? 0 : u.rent), 0);
}
function makeUnits(type: string, defaultRent = 1200): PropUnit[] {
  const n = UNITS_MAP[type] || 1;
  const labels = ["A", "B", "C", "D"];
  return Array.from({ length: n }, (_, i) => ({
    label: n === 1 ? "Unit" : "Unit " + labels[i],
    rent: defaultRent,
    oo: false,
  }));
}

function PortfolioSlider({
  label, value, onChange, min, max, step, suffix,
}: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step: number; suffix?: string }) {
  const id = useId();
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "6px" }}>
        <label htmlFor={id} style={{ ...S.label, marginBottom: 0 }}>{label}</label>
        <span style={{ fontFamily: "'Lora', serif", fontSize: "16px", fontWeight: 700, color: "var(--cl-charcoal)" }}>
          {value}{suffix || ""}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: "var(--cl-cognac)" }}
      />
    </div>
  );
}

function PortfolioBuilderCalc() {
  const [curAge, setCurAge] = useState(35);
  const [retAge, setRetAge] = useState(60);
  const [appRate, setAppRate] = useState(4);
  const [rentGrow, setRentGrow] = useState(3);
  const [goalCash, setGoalCash] = useState(5000);

  const [existingProps, setExistingProps] = useState<ExistingProp[]>([{
    id: 1, type: "sfr", purchasePrice: 200000, origRate: 6.5,
    termYears: 30, yearsOwned: 3, currentValue: 240000,
    currentBalance: 185000, units: [{ label: "Unit", rent: 1600, oo: false }],
  }]);
  const [targetProps, setTargetProps] = useState<TargetProp[]>([{
    id: 10, type: "duplex", value: 310000, down: 20, rate: 7.0,
    termYears: 30, units: [
      { label: "Unit A", rent: 1100, oo: false },
      { label: "Unit B", rent: 1100, oo: false },
    ],
  }]);
  const [exNextId, setExNextId] = useState(2);
  const [tgNextId, setTgNextId] = useState(11);
  const [propTab, setPropTab] = useState<"existing" | "target">("existing");

  const totalCount = existingProps.length + targetProps.length;

  // ─ Update helpers ─
  const updateEx = (id: number, patch: Partial<ExistingProp>) =>
    setExistingProps(existingProps.map(p => p.id === id ? { ...p, ...patch } : p));
  const updateTg = (id: number, patch: Partial<TargetProp>) =>
    setTargetProps(targetProps.map(p => p.id === id ? { ...p, ...patch } : p));
  const updateExUnit = (id: number, idx: number, patch: Partial<PropUnit>) =>
    setExistingProps(existingProps.map(p => p.id === id
      ? { ...p, units: p.units.map((u, i) => i === idx ? { ...u, ...patch } : u) }
      : p));
  const updateTgUnit = (id: number, idx: number, patch: Partial<PropUnit>) =>
    setTargetProps(targetProps.map(p => p.id === id
      ? { ...p, units: p.units.map((u, i) => i === idx ? { ...u, ...patch } : u) }
      : p));

  const changeExType = (id: number, newType: string) => {
    const p = existingProps.find(x => x.id === id);
    if (!p) return;
    const existingRent = p.units[0]?.rent || 1200;
    updateEx(id, { type: newType, units: makeUnits(newType, existingRent) });
  };
  const changeTgType = (id: number, newType: string) => {
    const p = targetProps.find(x => x.id === id);
    if (!p) return;
    const existingRent = p.units[0]?.rent || 1200;
    updateTg(id, { type: newType, units: makeUnits(newType, existingRent) });
  };

  const addEx = () => {
    if (totalCount >= 10) return;
    setExistingProps([...existingProps, {
      id: exNextId, type: "sfr", purchasePrice: 250000, origRate: 6.75,
      termYears: 30, yearsOwned: 1, currentValue: 260000,
      currentBalance: 235000, units: makeUnits("sfr", 1800),
    }]);
    setExNextId(exNextId + 1);
  };
  const addTg = () => {
    if (totalCount >= 10) return;
    setTargetProps([...targetProps, {
      id: tgNextId, type: "sfr", value: 280000, down: 20, rate: 7.0,
      termYears: 30, units: makeUnits("sfr", 1900),
    }]);
    setTgNextId(tgNextId + 1);
  };
  const removeEx = (id: number) => setExistingProps(existingProps.filter(p => p.id !== id));
  const removeTg = (id: number) => setTargetProps(targetProps.filter(p => p.id !== id));

  // ─ Computed ─
  const years = Math.max(0, retAge - curAge);
  const ar = appRate / 100, rg = rentGrow / 100;

  let exFV = 0, exDebt = 0, exRent = 0, exPmt = 0;
  existingProps.forEach(p => {
    const remTerm = Math.max(p.termYears - p.yearsOwned, 1);
    exFV += p.currentValue * Math.pow(1 + ar, years);
    exDebt += loanBal(p.currentBalance, p.origRate / 100, remTerm, years * 12);
    exRent += grossRent(p.units) * Math.pow(1 + rg, years);
    exPmt += calcPmt(p.currentBalance, p.origRate / 100, remTerm);
  });

  let tgFV = 0, tgDebt = 0, tgRent = 0, tgPmt = 0;
  targetProps.forEach(p => {
    const loan = p.value * (1 - p.down / 100);
    tgFV += p.value * Math.pow(1 + ar, years);
    tgDebt += loanBal(loan, p.rate / 100, p.termYears, years * 12);
    tgRent += grossRent(p.units) * Math.pow(1 + rg, years);
    tgPmt += calcPmt(loan, p.rate / 100, p.termYears);
  });

  const totalFV = exFV + tgFV;
  const totalDebt = exDebt + tgDebt;
  const totalEq = totalFV - totalDebt;
  const totalRent = exRent + tgRent;
  const totalPmt = exPmt + tgPmt;
  const netCF = totalRent - totalPmt;
  const goalPct = goalCash > 0 ? Math.round(netCF / goalCash * 100) : null;
  const todayEquity = existingProps.reduce((s, p) => s + (p.currentValue - p.currentBalance), 0);
  const todayValue = existingProps.reduce((s, p) => s + p.currentValue, 0);
  const todayDebt = existingProps.reduce((s, p) => s + p.currentBalance, 0);

  // Chart data
  const chartData: { age: number; existingEquity: number; targetEquity: number; debt: number }[] = [];
  const step = years <= 10 ? 1 : years <= 20 ? 2 : 5;
  for (let y = 0; y <= years; y += step) {
    let ef = 0, eb = 0, tf = 0, tb = 0;
    existingProps.forEach(p => {
      const rt = Math.max(p.termYears - p.yearsOwned, 1);
      ef += p.currentValue * Math.pow(1 + ar, y);
      eb += loanBal(p.currentBalance, p.origRate / 100, rt, y * 12);
    });
    targetProps.forEach(p => {
      const loan = p.value * (1 - p.down / 100);
      tf += p.value * Math.pow(1 + ar, y);
      tb += loanBal(loan, p.rate / 100, p.termYears, y * 12);
    });
    chartData.push({
      age: curAge + y,
      existingEquity: Math.round(Math.max(0, ef - eb)),
      targetEquity: Math.round(Math.max(0, tf - tb)),
      debt: Math.round(eb + tb),
    });
  }

  // ─ Styles helpers ─
  const subTabBtn = (active: boolean): React.CSSProperties => ({
    flex: 1, padding: "10px 16px", borderRadius: 0,
    border: active ? "none" : "1.5px solid rgba(41, 43, 39, 0.18)",
    backgroundColor: active ? "var(--cl-olive)" : "transparent",
    color: active ? "var(--cl-white)" : "var(--cl-olive)",
    fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "14px",
    cursor: "pointer",
  });
  const propCardStyle: React.CSSProperties = { backgroundColor: "var(--cl-ivory)", borderRadius: 0, padding: "20px", marginBottom: "14px" };
  const goalColor = goalPct == null ? muted : goalPct >= 100 ? green : goalPct >= 75 ? "var(--cl-charcoal)" : copper;

  // ─ Per-property summary row helper ─
  const summaryRow = (
    payment: number, equity: number | null, rentNow: number,
  ) => {
    const cf = rentNow - payment;
    const positive = cf >= 0;
    return (
      <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "10px", fontSize: "12px" }}>
        <div><div style={{ color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, fontSize: "10px" }}>Monthly P&amp;I</div><div style={{ color: "var(--cl-charcoal)", fontWeight: 600, fontSize: "14px" }}>{fmt(payment)}</div></div>
        {equity !== null && (
          <div><div style={{ color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, fontSize: "10px" }}>Current Equity</div><div style={{ color: "var(--cl-charcoal)", fontWeight: 600, fontSize: "14px" }}>{fmt(equity)}</div></div>
        )}
        <div><div style={{ color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, fontSize: "10px" }}>Gross Rent</div><div style={{ color: "var(--cl-charcoal)", fontWeight: 600, fontSize: "14px" }}>{fmt(rentNow)}/mo</div></div>
        <div><div style={{ color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, fontSize: "10px" }}>Today's Cash Flow</div><div style={{ color: positive ? "#2d7a2d" : "#8b1a1a", fontWeight: 700, fontSize: "14px" }}>{positive ? "+" : "−"}{fmt(Math.abs(cf))}/mo</div></div>
      </div>
    );
  };

  // ─ Render ─
  return (
    <div className="calc-a11y" style={S.card}>
      <div style={S.cardHeader}>
        <h2 style={S.cardTitle}>Rental Portfolio Retirement Calculator</h2>
        <p style={S.cardSub}>Enter what you own today, add target properties, and see your full retirement equity and cash flow picture. Pre-tax projections only.</p>
      </div>
      <div style={S.cardBody}>

        {/* 1. Portfolio Settings */}
        <h3 style={{ fontFamily: "'Lora', serif", fontSize: "18px", color: "var(--cl-charcoal)", marginBottom: "16px" }}>Portfolio Settings</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "8px" }}>
          <PortfolioSlider label="Current Age" value={curAge} onChange={(v) => { setCurAge(v); if (retAge <= v) setRetAge(v + 1); }} min={18} max={65} step={1} />
          <PortfolioSlider label="Retirement Age" value={retAge} onChange={setRetAge} min={Math.max(45, curAge + 1)} max={80} step={1} />
          <PortfolioSlider label="Annual Appreciation %" value={appRate} onChange={setAppRate} min={1} max={8} step={0.5} suffix="%" />
          <PortfolioSlider label="Annual Rent Growth %" value={rentGrow} onChange={setRentGrow} min={1} max={6} step={0.5} suffix="%" />
        </div>
        <div style={{ fontSize: "13px", color: "var(--cl-taupe-strong)", marginTop: "8px" }}>
          Years to retirement: <strong style={{ color: "var(--cl-charcoal)" }}>{years}</strong>  ·  Properties: <strong style={{ color: "var(--cl-charcoal)" }}>{totalCount} / 10</strong>
        </div>

        <hr style={S.divider} />

        {/* 2. Property Tabs */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <button style={subTabBtn(propTab === "existing")} onClick={() => setPropTab("existing")}>
            Existing Properties ({existingProps.length})
          </button>
          <button style={subTabBtn(propTab === "target")} onClick={() => setPropTab("target")}>
            Target Properties ({targetProps.length})
          </button>
        </div>

        {propTab === "existing" && (
          <div>
            <div style={{ borderLeft: "4px solid var(--cl-charcoal)", backgroundColor: "var(--cl-ivory)", padding: "12px 16px", borderRadius: 0, marginBottom: "16px", fontSize: "13px", color: "var(--cl-charcoal)", lineHeight: 1.55 }}>
              <strong>Estimating your property value?</strong> Use <a href="https://www.har.com/track-home-value" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cl-cognac-ink)" }}>HAR Track Home Value</a> (Texas-specific, free), <a href="https://www.redfin.com/what-is-my-home-worth" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cl-cognac-ink)" }}>Redfin Estimate</a> (~2% median error, on-market), or <a href="https://www.realtor.com/myhome" target="_blank" rel="noopener noreferrer" style={{ color: "var(--cl-cognac-ink)" }}>Realtor.com My Home</a> (uses CoreLogic + 2 other AVM providers). These are estimates — a local CMA from an agent is most accurate.
            </div>

            {existingProps.map((p, idx) => {
              const remTerm = Math.max(p.termYears - p.yearsOwned, 1);
              const pmt = calcPmt(p.currentBalance, p.origRate / 100, remTerm);
              const rentNow = grossRent(p.units);
              return (
                <div key={p.id} style={propCardStyle}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <div style={{ fontWeight: 700, color: "var(--cl-charcoal)", fontSize: "15px" }}>Existing Property {idx + 1}</div>
                    <button onClick={() => removeEx(p.id)} aria-label="Remove" style={{ background: "none", border: "none", color: "#8b1a1a", fontSize: "20px", cursor: "pointer", fontWeight: 700, lineHeight: 1 }}>×</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px", marginBottom: "12px" }}>
                    <div>
                      <label htmlFor={`pf-ex-${p.id}-property-type`} style={S.label}>Property Type</label>
                      <select id={`pf-ex-${p.id}-property-type`} style={S.select} value={p.type} onChange={(e) => changeExType(p.id, e.target.value)}>
                        {Object.keys(UNITS_MAP).map(t => <option key={t} value={t}>{TYPE_LBL[t]}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`pf-ex-${p.id}-original-purchase-price`} style={S.label}>Original Purchase Price</label>
                      <input id={`pf-ex-${p.id}-original-purchase-price`} style={S.input} type="number" value={p.purchasePrice} onChange={(e) => updateEx(p.id, { purchasePrice: parseFloat(e.target.value) || 0 })} step="5000" />
                    </div>
                    <div>
                      <label htmlFor={`pf-ex-${p.id}-original-loan-rate`} style={S.label}>Original Loan Rate (%)</label>
                      <input id={`pf-ex-${p.id}-original-loan-rate`} style={S.input} type="number" value={p.origRate} onChange={(e) => updateEx(p.id, { origRate: parseFloat(e.target.value) || 0 })} step="0.05" />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
                    <div>
                      <label htmlFor={`pf-ex-${p.id}-loan-term`} style={S.label}>Loan Term</label>
                      <select id={`pf-ex-${p.id}-loan-term`} style={S.select} value={p.termYears} onChange={(e) => updateEx(p.id, { termYears: parseInt(e.target.value) })}>
                        <option value={30}>30 yr</option><option value={20}>20 yr</option><option value={15}>15 yr</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`pf-ex-${p.id}-years-owned`} style={S.label}>Years Owned</label>
                      <input id={`pf-ex-${p.id}-years-owned`} style={S.input} type="number" value={p.yearsOwned} onChange={(e) => updateEx(p.id, { yearsOwned: parseInt(e.target.value) || 0 })} min="0" max="40" step="1" />
                    </div>
                    <div>
                      <label htmlFor={`pf-ex-${p.id}-current-value`} style={S.label}>Current Value</label>
                      <input id={`pf-ex-${p.id}-current-value`} style={S.input} type="number" value={p.currentValue} onChange={(e) => updateEx(p.id, { currentValue: parseFloat(e.target.value) || 0 })} step="5000" />
                    </div>
                    <div>
                      <label htmlFor={`pf-ex-${p.id}-current-loan-balance`} style={S.label}>Current Loan Balance</label>
                      <input id={`pf-ex-${p.id}-current-loan-balance`} style={S.input} type="number" value={p.currentBalance} onChange={(e) => updateEx(p.id, { currentBalance: parseFloat(e.target.value) || 0 })} step="1000" />
                    </div>
                  </div>

                  <hr style={{ ...S.divider, margin: "20px 0 14px" }} />
                  <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "10px" }}>Unit Rents</div>
                  {p.units.map((u, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: p.units.length > 1 ? "80px 1fr auto" : "80px 1fr", gap: "10px", alignItems: "center", marginBottom: "8px" }}>
                      <div style={{ fontSize: "13px", color: "var(--cl-charcoal)", fontWeight: 600 }}>{u.label}</div>
                      <input aria-label={`${u.label} monthly rent`} style={{ ...S.input, opacity: u.oo ? 0.5 : 1 }} type="number" disabled={u.oo} value={u.oo ? 0 : u.rent} onChange={(e) => updateExUnit(p.id, i, { rent: parseFloat(e.target.value) || 0 })} step="50" />
                      {p.units.length > 1 && (
                        <button
                          onClick={() => updateExUnit(p.id, i, { oo: !u.oo, rent: !u.oo ? 0 : u.rent || 1200 })}
                          style={{ padding: "8px 12px", border: `1.5px solid ${u.oo ? copper : "rgba(41, 43, 39, 0.18)"}`, borderRadius: 0, background: u.oo ? "var(--cl-olive)" : "var(--cl-white)", color: u.oo ? "var(--cl-white)" : "var(--cl-charcoal)", fontSize: "12px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
                        >
                          {u.oo ? "✓ Owner-occupied" : "Owner-occupy"}
                        </button>
                      )}
                    </div>
                  ))}

                  {summaryRow(pmt, p.currentValue - p.currentBalance, rentNow)}
                </div>
              );
            })}

            {/* Today snapshot */}
            <div style={{ marginTop: "20px", marginBottom: "16px" }}>
              <div style={{ fontFamily: "'Lora', serif", fontSize: "16px", color: "var(--cl-charcoal)", fontWeight: 700, marginBottom: "10px" }}>Your equity position today</div>
              <div aria-live="polite" style={S.resultsGrid}>
                <ResultBox label="Portfolio Value Today" value={fmt(todayValue)} />
                <ResultBox label="Current Loan Balances" value={fmt(todayDebt)} />
                <ResultBox label="Current Equity" value={fmt(todayEquity)} highlight />
              </div>
            </div>

            {totalCount < 10 && (
              <button onClick={addEx} style={{ marginTop: "8px", padding: "10px 18px", border: `1.5px dashed var(--cl-olive)`, borderRadius: 0, background: "transparent", color: "var(--cl-cognac-ink)", fontWeight: 600, fontSize: "14px", cursor: "pointer", fontFamily: "'Outfit', sans-serif" }}>
                + Add Existing Property ({totalCount}/10)
              </button>
            )}
          </div>
        )}

        {propTab === "target" && (
          <div>
            {targetProps.map((p, idx) => {
              const loan = p.value * (1 - p.down / 100);
              const pmt = calcPmt(loan, p.rate / 100, p.termYears);
              const rentNow = grossRent(p.units);
              const units = UNITS_MAP[p.type] || 1;
              return (
                <div key={p.id} style={propCardStyle}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <div style={{ fontWeight: 700, color: "var(--cl-charcoal)", fontSize: "15px" }}>Target Property {idx + 1}</div>
                    <button onClick={() => removeTg(p.id)} aria-label="Remove" style={{ background: "none", border: "none", color: "#8b1a1a", fontSize: "20px", cursor: "pointer", fontWeight: 700, lineHeight: 1 }}>×</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px", marginBottom: "12px" }}>
                    <div>
                      <label htmlFor={`pf-tg-${p.id}-property-type`} style={S.label}>Property Type</label>
                      <select id={`pf-tg-${p.id}-property-type`} style={S.select} value={p.type} onChange={(e) => changeTgType(p.id, e.target.value)}>
                        {Object.keys(UNITS_MAP).map(t => <option key={t} value={t}>{TYPE_LBL[t]}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`pf-tg-${p.id}-purchase-price`} style={S.label}>Purchase Price</label>
                      <input id={`pf-tg-${p.id}-purchase-price`} style={S.input} type="number" value={p.value} onChange={(e) => updateTg(p.id, { value: parseFloat(e.target.value) || 0 })} min="50000" max="2000000" step="5000" />
                    </div>
                    <div>
                      <label htmlFor={`pf-tg-${p.id}-down-payment`} style={S.label}>Down Payment (%)</label>
                      <input id={`pf-tg-${p.id}-down-payment`} style={S.input} type="number" value={p.down} onChange={(e) => updateTg(p.id, { down: parseFloat(e.target.value) || 0 })} min="5" max="30" step="1" />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
                    <div>
                      <label htmlFor={`pf-tg-${p.id}-expected-rate`} style={S.label}>Expected Rate (%)</label>
                      <input id={`pf-tg-${p.id}-expected-rate`} style={S.input} type="number" value={p.rate} onChange={(e) => updateTg(p.id, { rate: parseFloat(e.target.value) || 0 })} step="0.05" />
                    </div>
                    <div>
                      <label htmlFor={`pf-tg-${p.id}-loan-term`} style={S.label}>Loan Term</label>
                      <select id={`pf-tg-${p.id}-loan-term`} style={S.select} value={p.termYears} onChange={(e) => updateTg(p.id, { termYears: parseInt(e.target.value) })}>
                        <option value={30}>30 yr</option><option value={20}>20 yr</option><option value={15}>15 yr</option>
                      </select>
                    </div>
                    <div>
                      <div style={S.label}>Units</div>
                      <div style={{ ...S.input, display: "flex", alignItems: "center", backgroundColor: "var(--cl-white)", color: "var(--cl-charcoal)", fontWeight: 600 }}>{units}</div>
                    </div>
                  </div>

                  <hr style={{ ...S.divider, margin: "20px 0 14px" }} />
                  <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "10px" }}>Unit Rents</div>
                  {p.units.map((u, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: p.units.length > 1 ? "80px 1fr auto" : "80px 1fr", gap: "10px", alignItems: "center", marginBottom: "8px" }}>
                      <div style={{ fontSize: "13px", color: "var(--cl-charcoal)", fontWeight: 600 }}>{u.label}</div>
                      <input aria-label={`${u.label} monthly rent`} style={{ ...S.input, opacity: u.oo ? 0.5 : 1 }} type="number" disabled={u.oo} value={u.oo ? 0 : u.rent} onChange={(e) => updateTgUnit(p.id, i, { rent: parseFloat(e.target.value) || 0 })} step="50" />
                      {p.units.length > 1 && (
                        <button
                          onClick={() => updateTgUnit(p.id, i, { oo: !u.oo, rent: !u.oo ? 0 : u.rent || 1200 })}
                          style={{ padding: "8px 12px", border: `1.5px solid ${u.oo ? copper : "rgba(41, 43, 39, 0.18)"}`, borderRadius: 0, background: u.oo ? "var(--cl-olive)" : "var(--cl-white)", color: u.oo ? "var(--cl-white)" : "var(--cl-charcoal)", fontSize: "12px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
                        >
                          {u.oo ? "✓ Owner-occupied" : "Owner-occupy"}
                        </button>
                      )}
                    </div>
                  ))}

                  <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "10px", fontSize: "12px" }}>
                    <div><div style={{ color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, fontSize: "10px" }}>Loan Amount</div><div style={{ color: "var(--cl-charcoal)", fontWeight: 600, fontSize: "14px" }}>{fmt(loan)}</div></div>
                    <div><div style={{ color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, fontSize: "10px" }}>Monthly P&amp;I</div><div style={{ color: "var(--cl-charcoal)", fontWeight: 600, fontSize: "14px" }}>{fmt(pmt)}</div></div>
                    <div><div style={{ color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, fontSize: "10px" }}>Gross Rent</div><div style={{ color: "var(--cl-charcoal)", fontWeight: 600, fontSize: "14px" }}>{fmt(rentNow)}/mo</div></div>
                    <div><div style={{ color: "var(--cl-taupe-strong)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, fontSize: "10px" }}>Cash Flow</div><div style={{ color: rentNow - pmt >= 0 ? "#2d7a2d" : "#8b1a1a", fontWeight: 700, fontSize: "14px" }}>{rentNow - pmt >= 0 ? "+" : "−"}{fmt(Math.abs(rentNow - pmt))}/mo</div></div>
                  </div>
                </div>
              );
            })}

            {totalCount < 10 && (
              <button onClick={addTg} style={{ marginTop: "8px", padding: "10px 18px", border: `1.5px dashed var(--cl-olive)`, borderRadius: 0, background: "transparent", color: "var(--cl-cognac-ink)", fontWeight: 600, fontSize: "14px", cursor: "pointer", fontFamily: "'Outfit', sans-serif" }}>
                + Add Target Property ({totalCount}/10)
              </button>
            )}
          </div>
        )}

        <hr style={S.divider} />

        {/* 3. Retirement Income Goal */}
        <div style={{ backgroundColor: "var(--cl-ivory)", borderRadius: 0, padding: "20px", marginBottom: "24px" }}>
          <label htmlFor="pf-what-monthly-cash-flow-do-you-want-at-retirement" style={{ ...S.label, marginBottom: "8px" }}>What monthly cash flow do you want at retirement?</label>
          <input id="pf-what-monthly-cash-flow-do-you-want-at-retirement"
            type="number"
            value={goalCash}
            onChange={(e) => setGoalCash(parseFloat(e.target.value) || 0)}
            min={500} max={50000} step={500}
            style={{ ...S.input, width: "160px", display: "inline-block" }}
          />
          <div style={{ fontSize: "12px", color: "var(--cl-taupe-strong)", marginTop: "6px" }}>per month after mortgage payments</div>
        </div>

        {/* 4. Summary cards at retirement */}
        <h3 style={{ fontFamily: "'Lora', serif", fontSize: "18px", color: "var(--cl-charcoal)", marginBottom: "16px" }}>At Retirement (Age {retAge})</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "12px", marginBottom: "24px" }}>
          <div style={{ ...S.resultBox(false), borderLeft: "4px solid var(--cl-charcoal)" }}>
            <div style={S.resultLabel(false)}>Years to Retirement</div>
            <div style={S.resultValue(false)}>{years}</div>
          </div>
          <div style={S.resultBox(false)}>
            <div style={S.resultLabel(false)}>Total Properties</div>
            <div style={S.resultValue(false)}>{totalCount}</div>
          </div>
          <div style={{ ...S.resultBox(false), borderLeft: `4px solid #2d7a2d` }}>
            <div style={S.resultLabel(false)}>Portfolio Value</div>
            <div style={S.resultValue(false)}>{fmt(totalFV)}</div>
          </div>
          <div style={{ ...S.resultBox(false), borderLeft: "4px solid var(--cl-taupe-strong)" }}>
            <div style={S.resultLabel(false)}>Total Equity</div>
            <div style={S.resultValue(false)}>{fmt(totalEq)}</div>
          </div>
          <div style={{ ...S.resultBox(false), borderLeft: "4px solid var(--cl-cognac)" }}>
            <div style={S.resultLabel(false)}>Remaining Debt</div>
            <div style={S.resultValue(false)}>{fmt(totalDebt)}</div>
          </div>
          <div style={{ ...S.resultBox(false), borderLeft: `4px solid #2d7a2d` }}>
            <div style={S.resultLabel(false)}>Monthly Gross Rent</div>
            <div style={S.resultValue(false)}>{fmt(totalRent)}/mo</div>
          </div>
          <div style={{ ...S.resultBox(false), borderLeft: "4px solid var(--cl-cognac)" }}>
            <div style={S.resultLabel(false)}>Monthly Payments</div>
            <div style={S.resultValue(false)}>{fmt(totalPmt)}/mo</div>
          </div>
          <div style={{ ...S.resultBox(true) }}>
            <div style={S.resultLabel(true)}>Est. Net Cash Flow</div>
            <div style={S.resultValue(true)}>{fmt(netCF)}/mo</div>
          </div>
          <div style={{ ...S.resultBox(false), borderLeft: `4px solid ${goalColor}` }}>
            <div style={S.resultLabel(false)}>Goal Progress</div>
            <div style={{ ...S.resultValue(false), color: goalColor }}>{goalPct ?? 0}%</div>
          </div>
        </div>

        {/* 5. Stacked bar chart */}
        <div style={{ marginTop: "16px", backgroundColor: "var(--cl-ivory)", borderRadius: 0, padding: "20px 12px 8px" }}>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--cl-charcoal)", marginBottom: "12px", padding: "0 8px" }}>
            Equity vs. Remaining Debt — Year by Year
          </div>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(41, 43, 39, 0.08)" />
              <XAxis
                dataKey="age"
                tick={{ fontSize: 11, fill: "var(--cl-olive)" }}
                label={{ value: "Age", position: "insideBottom", offset: -2, fontSize: 11, fill: "var(--cl-taupe-strong)" }}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "var(--cl-olive)" }}
                tickFormatter={(v) => v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${Math.round(v / 1000)}K`}
              />
              <Tooltip
                formatter={(v: number) => fmt(v)}
                labelFormatter={(age) => `Age ${age}`}
                contentStyle={{ borderRadius: 0, border: `1px solid var(--cl-charcoal)`, fontSize: 12 }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="existingEquity" stackId="a" fill="#3B6D11" name="Existing Equity" />
              <Bar dataKey="targetEquity" stackId="a" fill="#6dbf6d" name="Target Equity" />
              <Bar dataKey="debt" stackId="a" fill="var(--cl-cognac)" name="Remaining Debt" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ marginTop: "12px", fontSize: "12px", color: "var(--cl-taupe-strong)", fontStyle: "italic", lineHeight: 1.5 }}>
          Appreciation {appRate}% · Rent growth {rentGrow}%/yr · Pre-tax only · Excludes vacancy, maintenance, insurance, and property taxes.
        </div>

        {/* Insight callout */}
        <div style={{ marginTop: "20px", borderLeft: `4px solid #2d7a2d`, backgroundColor: "#eef7e8", padding: "16px 20px", borderRadius: 0 }}>
          <div style={{ fontFamily: "'Lora', serif", fontWeight: 700, color: "var(--cl-charcoal)", fontSize: "15px", marginBottom: "10px" }}>
            Your projection at a glance
          </div>
          <div style={{ fontSize: "13px", color: "var(--cl-charcoal)", lineHeight: 1.6 }}>
            You hold <strong>{fmt(todayEquity)}</strong> in equity today. By age <strong>{retAge}</strong>, your portfolio is projected to be worth <strong>{fmt(totalFV)}</strong> with <strong>{fmt(totalEq)}</strong> in equity and an estimated <strong>{fmt(netCF)}/mo</strong> in net cash flow.
            {goalPct !== null && goalPct >= 100 && (
              <> You hit <strong>{goalPct}%</strong> of your <strong>{fmt(goalCash)}/mo</strong> goal — strategy is on track.</>
            )}
            {goalPct !== null && goalPct < 100 && (
              <> That covers <strong>{goalPct}%</strong> of your <strong>{fmt(goalCash)}/mo</strong> goal. Add more target properties or extend the timeline to close the gap.</>
            )}
          </div>
        </div>

        {/* 6. Tax disclaimer */}
        <div style={{ marginTop: "20px", borderLeft: "4px solid var(--cl-cognac)", backgroundColor: "var(--cl-ivory)", padding: "16px 20px", borderRadius: 0 }}>
          <div style={{ fontFamily: "'Lora', serif", fontWeight: 700, color: "var(--cl-charcoal)", fontSize: "15px", marginBottom: "10px" }}>
            Tax disclaimer — connect with a CPA
          </div>
          <div style={{ fontSize: "13px", color: "var(--cl-charcoal)", lineHeight: 1.6 }}>
            <p style={{ margin: "0 0 10px 0" }}>
              This calculator shows pre-tax projections only. It does not account for income taxes on rental income, capital gains taxes at sale, depreciation recapture, pass-through deduction rules (Section 199A), LLC versus personal ownership tax treatment, cost segregation studies, or 1031 exchange planning.
            </p>
            <p style={{ margin: "0 0 10px 0" }}>
              Rental real estate has significant and often favorable tax treatment — depreciation deductions, cost segregation, 1031 exchanges, and the real estate professional election can materially reduce your tax burden. These strategies depend on your income level, filing status, and property structure.
            </p>
            <p style={{ margin: 0 }}>
              Talk to a CPA who specializes in real estate before building your strategy. This is a planning starting point — not a tax projection.
            </p>
          </div>
        </div>

        <div style={S.disclaimer}>
          Projections assume constant appreciation and rent growth across all properties — real markets vary. Cash flow shown is gross rent minus principal &amp; interest only; taxes, insurance, vacancy, repairs, and management are excluded. This calculator is for educational purposes only. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518
        </div>
        <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer" style={S.cta}>Map Your Portfolio Strategy →</a>
      </div>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────

type TabId = "va-entitlement" | "bah" | "portfolio-builder";

export default function Calculators() {
  const [searchParams] = useSearchParams();
  const tabParamMap: Record<string, TabId> = {
    "va-entitlement": "va-entitlement",
    "bah-buying-power": "bah",
    "portfolio-builder": "portfolio-builder",
  };
  const initialTab: TabId = tabParamMap[searchParams.get("tab") || ""] || "portfolio-builder";
  const [tab, setTab] = useState<TabId>(initialTab);

  useEffect(() => {
    const t = tabParamMap[searchParams.get("tab") || ""];
    if (t) setTab(t);
  }, [searchParams]);

  const tabs: { id: TabId; label: string }[] = [
    { id: "portfolio-builder", label: "Portfolio Builder" },
  ];

  if (searchParams.get("tab") === "va-entitlement") {
    return <Navigate to="/calculators/va-entitlement" replace />;
  }
  if (searchParams.get("tab") === "va-funding-fee") {
    return <Navigate to="/calculators/va-funding-fee" replace />;
  }
  if (searchParams.get("tab") === "bah-buying-power") {
    return <Navigate to="/calculators/bah-housing-budget" replace />;
  }
  if (searchParams.get("tab") === "texas-payment" || searchParams.get("tab") === "va-loan") {
    return <Navigate to="/calculators/texas-mortgage-payment" replace />;
  }
  if (searchParams.get("tab") === "budget-affordability") {
    return <Navigate to="/calculators/homebuying-budget" replace />;
  }
  if (searchParams.get("tab") === "fha-vs-conventional") {
    return <Navigate to="/calculators/fha-vs-conventional" replace />;
  }
  if (searchParams.get("tab") === "temp-buydown") {
    return <Navigate to="/calculators/temporary-buydown" replace />;
  }
  if (searchParams.get("tab") === "portfolio-builder") {
    return <Navigate to="/calculators/rental-portfolio-planner" replace />;
  }

  return (
    <>
      <SEO {...seoMeta.calculators} />
    <div className="calc-a11y" style={S.page}>
      <div className="calc-a11y-dark" style={S.hero}>
        <p style={S.eyebrow}>Mortgage Calculators · Texas · Keys by Shalanda</p>
        <h1 style={S.heroH1}>Real numbers. <em style={{ color: "var(--cl-cognac-ink)" }}>Not estimates built for someone else's state.</em></h1>
        <p style={S.heroSub}>These calculators include Texas property taxes, VA funding fees, MIP permanence, and DTI — everything generic calculators leave out.</p>
        <div style={S.tabBar}>
          <Link
            to="/calculators/texas-mortgage-payment"
            style={{ ...S.tabBtn(false), textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            Texas Payment
          </Link>
          <Link
            to="/calculators/homebuying-budget"
            style={{ ...S.tabBtn(false), textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            Budget Planning
          </Link>
          <Link
            to="/calculators/fha-vs-conventional"
            style={{ ...S.tabBtn(false), textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            FHA vs. Conventional
          </Link>
          <Link
            to="/calculators/va-funding-fee"
            style={{ ...S.tabBtn(false), textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            VA Funding Fee
          </Link>
          <Link
            to="/calculators/va-entitlement"
            style={{ ...S.tabBtn(false), textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            VA Entitlement
          </Link>
          <Link
            to="/calculators/bah-housing-budget"
            style={{ ...S.tabBtn(false), textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            BAH Housing Budget
          </Link>
          <Link
            to="/calculators/temporary-buydown"
            style={{ ...S.tabBtn(false), textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            Seller Credit Comparison
          </Link>
          <Link
            to="/calculators/rental-portfolio-planner"
            style={{ ...S.tabBtn(false), textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            Rental Portfolio Planner
          </Link>
        </div>
      </div>
      <div style={S.body}>
        <div style={{ textAlign: "center" as const, marginTop: "48px" }}>
          <p style={{ fontFamily: "'Lora', serif", fontSize: "20px", color: "var(--cl-charcoal)", marginBottom: "8px" }}>Numbers look right? <em>Let's make them official.</em></p>
          <p style={{ color: "var(--cl-taupe-strong)", fontSize: "14px", marginBottom: "20px" }}>A free strategy call turns estimates into a real pre-approval.</p>
          <a href={BOOKING_LINKS.preapproval} target="_blank" rel="noopener noreferrer"
            style={{ ...S.cta, fontSize: "16px", padding: "16px 36px" }}>Book a Free Call →</a>
        </div>
      </div>
    </div>
      </>
  );
}
