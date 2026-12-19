import { useMemo, useState } from "react";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const TEXAS_2027_LIMIT = 855400;
const TEXAS_2027_MAX_GUARANTY = TEXAS_2027_LIMIT * 0.25;

const navy = "var(--cl-charcoal)";
const copper = "var(--cl-cognac-ink)";
const copperOnNavy = "var(--cl-cognac-ink)";
const white = "var(--cl-charcoal)";
const muted = "var(--cl-taupe-strong)";
const green = "#2d6f4e";

const fmt = (value: number) =>
  Math.max(0, Number.isFinite(value) ? value : 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 14px",
  border: "1.5px solid rgba(41, 43, 39, 0.18)",
  borderRadius: 0,
  fontSize: 15,
  fontFamily: "'Outfit', sans-serif",
  color: "var(--cl-charcoal)",
  backgroundColor: "var(--cl-white)",
  boxSizing: "border-box",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.05em",
  textTransform: "uppercase",
  color: "var(--cl-taupe-strong)",
  marginBottom: 7,
};

function Result({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      style={{
        padding: "17px 18px",
        borderRadius: 0,
        backgroundColor: highlight ? "var(--cl-stone)" : "var(--cl-tint)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.07em",
          textTransform: "uppercase",
          color: highlight ? "var(--cl-taupe-strong)" : "var(--cl-taupe-strong)",
          marginBottom: 7,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "'Lora', serif",
          fontSize: 23,
          fontWeight: 700,
          color: highlight ? "var(--cl-cognac-ink)" : "var(--cl-charcoal)",
        }}
      >
        {value}
      </div>
    </div>
  );
}

export default function VaEntitlementCalc() {
  const [status, setStatus] = useState<"full" | "partial">("partial");
  const [entitlementCharged, setEntitlementCharged] = useState("55000");
  const [purchasePrice, setPurchasePrice] = useState("400000");
  const [proposedDown, setProposedDown] = useState("0");

  const values = useMemo(() => {
    const price = Math.max(parseFloat(purchasePrice) || 0, 0);
    const charged = Math.max(parseFloat(entitlementCharged) || 0, 0);
    const down = Math.min(Math.max(parseFloat(proposedDown) || 0, 0), price);
    const baseLoan = Math.max(price - down, 0);

    if (status === "full") {
      return {
        price,
        charged: 0,
        down,
        baseLoan,
        remaining: TEXAS_2027_MAX_GUARANTY,
        zeroDownCapacity: null as number | null,
        minimumDown: 0,
        additionalDown: 0,
        guarantyForScenario: baseLoan * 0.25,
        result: "full" as const,
      };
    }

    const remaining = Math.max(TEXAS_2027_MAX_GUARANTY - charged, 0);
    const zeroDownCapacity = remaining * 4;
    const minimumDown = Math.max(price * 0.25 - remaining, 0);
    const additionalDown = Math.max(minimumDown - down, 0);
    const guarantyNeededAfterDown = Math.max(price * 0.25 - down, 0);
    const guarantyForScenario = Math.min(remaining, guarantyNeededAfterDown);
    const result =
      remaining <= 0
        ? ("none" as const)
        : additionalDown > 0
          ? ("short" as const)
          : ("sufficient" as const);

    return {
      price,
      charged,
      down,
      baseLoan,
      remaining,
      zeroDownCapacity,
      minimumDown,
      additionalDown,
      guarantyForScenario,
      result,
    };
  }, [status, entitlementCharged, purchasePrice, proposedDown]);

  const callout =
    values.result === "full"
      ? {
          title: "Full entitlement shown",
          body: "No entitlement-based down payment is indicated. With full entitlement, VA doesn't cap how much you can borrow. Lenders still set their own limits. If part of your entitlement is tied up in another VA loan, the county limit is used to work out whether a down payment may be needed.",
          color: "#2d6f4e",
          bg: "#edf7f1",
        }
      : values.result === "none"
        ? {
            title: "No remaining entitlement shown",
            body: "The COE figures entered leave no remaining entitlement for this calculation. Review whether restoration or a qualified substitution is available before relying on VA financing for another purchase.",
            color: "#8b1a1a",
            bg: "#f8eded",
          }
        : values.result === "short"
          ? {
              title: "Additional down payment may be needed",
              body: `Based on the COE charge and proposed down payment entered, the estimated additional down payment is ${fmt(values.additionalDown)}. Final guaranty and down-payment requirements must be confirmed from the COE, contract price, appraisal, and lender review.`,
              color: "var(--cl-cognac-ink)",
              bg: "var(--cl-tint)",
            }
          : {
              title: "Remaining entitlement appears sufficient",
              body: "The proposed down payment plus the estimated remaining VA guaranty appears to meet the 25% coverage calculation. This is not a loan approval or a guarantee that zero additional down payment will be accepted.",
              color: "#2d6f4e",
              bg: "#edf7f1",
            };

  return (
    <div
      className="calc-a11y"
      style={{
        backgroundColor: "var(--cl-white)",
        borderRadius: 0,
        boxShadow: "0 2px 18px rgba(41, 43, 39, 0.09)",
        overflow: "hidden",
      }}
    >
      <div style={{ backgroundColor: "var(--cl-stone)", padding: "25px 30px" }}>
        <h2
          style={{
            margin: 0,
            color: "var(--cl-charcoal)",
            fontFamily: "'Lora', serif",
            fontSize: 23,
          }}
        >
          VA Entitlement Calculator
        </h2>
        <p style={{ margin: "6px 0 0", color: "var(--cl-taupe-strong)", fontSize: 14 }}>
          Estimate remaining entitlement and any entitlement-based down payment for a Texas purchase
        </p>
      </div>

      <div style={{ padding: 30 }}>
        <div
          style={{
            padding: "16px 18px",
            borderLeft: `4px solid var(--cl-cognac)`,
            borderRadius: 0,
            backgroundColor: "var(--cl-tint)",
            color: "var(--cl-charcoal)",
            fontSize: 14,
            lineHeight: 1.65,
            marginBottom: 24,
          }}
        >
          Use the entitlement status and total entitlement charged shown on the current Certificate of Eligibility. If more than one prior VA loan appears, enter the total entitlement charged.
        </div>

        <fieldset style={{ border: 0, padding: 0, margin: "0 0 24px", minWidth: 0 }}>
          <legend style={{ ...labelStyle, padding: 0 }}>Entitlement status on your COE</legend>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
            <button
              type="button"
              aria-pressed={status === "full"}
              onClick={() => setStatus("full")}
              style={{
                padding: "13px 15px",
                borderRadius: 0,
                border: `1.5px solid ${status === "full" ? copper : "rgba(41, 43, 39, 0.18)"}`,
                backgroundColor: status === "full" ? "var(--cl-tint)" : "var(--cl-white)",
                color: "var(--cl-charcoal)",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Full entitlement
            </button>
            <button
              type="button"
              aria-pressed={status === "partial"}
              onClick={() => setStatus("partial")}
              style={{
                padding: "13px 15px",
                borderRadius: 0,
                border: `1.5px solid ${status === "partial" ? copper : "rgba(41, 43, 39, 0.18)"}`,
                backgroundColor: status === "partial" ? "var(--cl-tint)" : "var(--cl-white)",
                color: "var(--cl-charcoal)",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Entitlement already charged
            </button>
          </div>
        </fieldset>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: 20,
            marginBottom: 24,
          }}
        >
          {status === "partial" && (
            <div>
              <label htmlFor="entitlement-charged" style={labelStyle}>Total entitlement charged on COE</label>
              <input
                id="entitlement-charged"
                style={inputStyle}
                type="number"
                min="0"
                step="1000"
                value={entitlementCharged}
                onChange={(event) => setEntitlementCharged(event.target.value)}
              />
              <div style={{ color: "var(--cl-taupe-strong)", fontSize: 11, lineHeight: 1.45, marginTop: 5 }}>
                This amount does not decrease as the mortgage balance is paid down. Entitlement becomes available again only after an eligible restoration or qualified substitution is approved by VA.
              </div>
            </div>
          )}
          <div>
            <label htmlFor="entitlement-purchase-price" style={labelStyle}>Purchase price</label>
            <input
              id="entitlement-purchase-price"
              style={inputStyle}
              type="number"
              min="0"
              step="1000"
              value={purchasePrice}
              onChange={(event) => setPurchasePrice(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="entitlement-proposed-down" style={labelStyle}>Proposed down payment</label>
            <input
              id="entitlement-proposed-down"
              style={inputStyle}
              type="number"
              min="0"
              step="1000"
              value={proposedDown}
              onChange={(event) => setProposedDown(event.target.value)}
            />
          </div>
          <div>
            <div id="entitlement-county-limit-label" style={labelStyle}>2027 Texas county loan limit</div>
            <div role="group" aria-labelledby="entitlement-county-limit-label" style={{ ...inputStyle, backgroundColor: "var(--cl-tint)", fontWeight: 700 }}>
              {fmt(TEXAS_2027_LIMIT)}
            </div>
            <div style={{ color: "var(--cl-taupe-strong)", fontSize: 11, lineHeight: 1.45, marginTop: 5 }}>
              With full entitlement, VA doesn't cap how much you can borrow. Lenders still set their own limits. If part of your entitlement is tied up in another VA loan, the county limit is used to work out whether a down payment may be needed.
            </div>
          </div>
        </div>

        <hr style={{ border: 0, borderTop: "1px solid rgba(41, 43, 39, 0.11)", margin: "28px 0" }} />

        <div aria-live="polite">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: 14,
          }}
        >
          <Result label="Estimated Base Loan" value={fmt(values.baseLoan)} />
          {status === "partial" && <Result label="Entitlement Charged" value={fmt(values.charged)} />}
          {status === "partial" && <Result label="Remaining Entitlement" value={fmt(values.remaining)} />}
          <Result label="Estimated VA Guaranty" value={fmt(values.guarantyForScenario)} />
          {status === "partial" && (
            <Result
              label="Estimated Zero-Down Capacity"
              value={fmt(values.zeroDownCapacity || 0)}
            />
          )}
          <Result label="Minimum Estimated Down Payment" value={fmt(values.minimumDown)} />
          <Result label="Additional Down Payment Needed" value={fmt(values.additionalDown)} highlight />
        </div>

        <div
          style={{
            marginTop: 22,
            padding: "17px 20px",
            borderRadius: 0,
            borderLeft: `4px solid ${callout.color}`,
            backgroundColor: callout.bg,
            color: "var(--cl-olive)",
            lineHeight: 1.6,
            fontSize: 14,
          }}
        >
          <strong style={{ display: "block", color: callout.color, marginBottom: 5 }}>{callout.title}</strong>
          {callout.body}
        </div>
        </div>

        <div
          style={{
            marginTop: 16,
            padding: "17px 20px",
            borderRadius: 0,
            backgroundColor: "var(--cl-stone)",
            color: "var(--cl-charcoal)",
            lineHeight: 1.6,
            fontSize: 13,
          }}
        >
          <strong style={{ display: "block", color: "var(--cl-cognac-ink)", marginBottom: 5 }}>Keeping a current VA-financed home?</strong>
          A PCS move may allow you to retain and rent the current property while using remaining entitlement for another primary residence. The full loan file still must support both properties and the new occupancy.
        </div>

        <div
          style={{
            marginTop: 18,
            padding: 16,
            borderRadius: 0,
            backgroundColor: "var(--cl-tint)",
            borderLeft: `3px solid var(--cl-cognac)`,
            color: "var(--cl-taupe-strong)",
            lineHeight: 1.6,
            fontSize: 11,
          }}
        >
          Educational estimate only. VA entitlement, guaranty, restoration, loan eligibility, reasonable value, and final down-payment requirements are determined from the Certificate of Eligibility, VA rules, appraisal, and lender review. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Secure Choice Lending · NMLS #1689518.
        </div>

        <a
          href={BOOKING_LINKS.preapproval}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: 20,
            padding: "14px 27px",
            borderRadius: 0,
            backgroundColor: "var(--cl-olive)",
            color: "var(--cl-white)",
            textDecoration: "none",
            fontWeight: 700,
          }}
        >
          Review Your COE and Entitlement
        </a>
      </div>
    </div>
  );
}
