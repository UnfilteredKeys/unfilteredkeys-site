import React, { useMemo, useState } from "react";
import SEO from "@/components/SEO";
import { Home, Zap, Droplet, Wind, ShieldCheck, Sofa, ChevronDown, AlertTriangle, Printer, type LucideIcon } from "lucide-react";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const NAVY = "#292B27";
const COPPER = "#87512F";
const IVORY = "#292B27";
const WHITE = "#292B27";
const AMBER_BG = "#fef3c7";
const AMBER_TEXT = "#87512F";
const heading = "'Lora', serif";
const body = "'Outfit', sans-serif";
const bookingUrl = BOOKING_LINKS.discovery;

type Item = { id: string; label: string; flag?: string };
type Category = { id: string; title: string; Icon: LucideIcon; items: Item[] };

const CATEGORIES: Category[] = [
  {
    id: "roof",
    title: "Roof & Structure",
    Icon: Home,
    items: [
      { id: "r1", label: "Roof protects the home from moisture and remains serviceable", flag: "VA does not specify a fixed two-year remaining-life minimum. Note visible deterioration or missing shingles." },
      { id: "r2", label: "No active leaks, sagging, or water staining" },
      { id: "r3", label: "Foundation is free of major cracks or shifting" },
      { id: "r4", label: "Soffits, fascia, and eaves are intact" },
      { id: "r5", label: "Exterior siding has no exposed wood or rot", flag: "Report deteriorated paint and suspected lead hazards. Applicable repair requirements depend on the property age and observed condition." },
    ],
  },
  {
    id: "electrical",
    title: "Electrical",
    Icon: Zap,
    items: [
      { id: "e1", label: "Electrical panel is functional and properly labeled" },
      { id: "e2", label: "No exposed or frayed wiring", flag: "Older wiring is a reason to seek qualified advice; visible safety defects matter, not the wiring type alone." },
      { id: "e3", label: "All outlets and switches operate normally" },
      { id: "e4", label: "Check GFCI protection where applicable; confirm local requirements" },
    ],
  },
  {
    id: "plumbing",
    title: "Plumbing & Water",
    Icon: Droplet,
    items: [
      { id: "p1", label: "All faucets, toilets, and drains operate without leaks" },
      { id: "p2", label: "Water heater is functional and properly strapped (where required)" },
      { id: "p3", label: "Adequate water pressure at all fixtures" },
      { id: "p4", label: "Property has continuous, safe water supply", flag: "Wells require water quality testing — a common VA condition." },
      { id: "p5", label: "Sewer or septic system is operational" },
    ],
  },
  {
    id: "hvac",
    title: "Heating & Cooling",
    Icon: Wind,
    items: [
      { id: "h1", label: "Heating is permanently installed where required", flag: "Heating may not be required in mild climates. Confirm local VA requirements." },
      { id: "h2", label: "Required heating can maintain 50°F in areas with plumbing" },
      { id: "h3", label: "If air conditioning is installed, it works" },
      { id: "h4", label: "No visible rust, leaks, or carbon-monoxide hazards" },
    ],
  },
  {
    id: "safety",
    title: "Safety & Access",
    Icon: ShieldCheck,
    items: [
      { id: "s1", label: "Safe, all-weather access road to the property" },
      { id: "s2", label: "Check stairs and handrails for safety", flag: "Confirm any applicable local requirements and appraisal conditions." },
      { id: "s3", label: "Smoke detectors installed in required locations" },
      { id: "s4", label: "No wood-destroying insect (termite) damage", flag: "VA lists all of Texas for wood-destroying insect information. Ask your lender which inspection documentation and exceptions apply." },
      { id: "s5", label: "Property free of environmental hazards" },
    ],
  },
  {
    id: "interior",
    title: "Interior & Living Conditions",
    Icon: Sofa,
    items: [
      { id: "i1", label: "Floors, walls, and ceilings are structurally sound" },
      { id: "i2", label: "Windows and doors operate properly" },
      { id: "i3", label: "Kitchen has working stove/oven and basic appliances" },
      { id: "i4", label: "At least one functional bathroom with tub or shower" },
      { id: "i5", label: "No broken windows or missing screens", flag: "Broken glass is a common appraiser call-out." },
    ],
  },
];

const TOTAL = CATEGORIES.reduce((s, c) => s + c.items.length, 0);

const GRAY = "#55514A";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 0,
  border: "1px solid var(--cl-line)",
  fontFamily: "'Outfit', sans-serif",
  fontSize: 14,
  color: "var(--cl-charcoal)",
  background: "var(--cl-white)",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: body,
  fontSize: 12,
  fontWeight: 600,
  color: "var(--cl-charcoal)",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  marginBottom: 6,
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

const PRINT_CSS = `
@media print {
  @page { margin: 1in; size: letter portrait; }
  body * { visibility: hidden !important; }
  #va-print-report, #va-print-report * { visibility: visible !important; }
  #va-print-report {
    position: absolute !important;
    left: 0; top: 0;
    width: 100% !important;
    background: #ffffff !important;
    color: #292B27 !important;
    display: block !important;
    padding: 0 !important;
    margin: 0 !important;
  }
  .no-print { display: none !important; }
}
@media screen {
  #va-print-report { display: none !important; }
}
`;

export default function VaAppraisalChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CATEGORIES.map((c) => [c.id, true]))
  );

  const checkedCount = useMemo(() => Object.values(checked).filter(Boolean).length, [checked]);
  const pct = Math.round((checkedCount / TOTAL) * 100);

  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [agentName, setAgentName] = useState("");
  const [agentEmail, setAgentEmail] = useState("");

  const formValid =
    buyerName.trim().length > 0 &&
    agentName.trim().length > 0 &&
    isEmail(buyerEmail) &&
    isEmail(agentEmail);

  const canPrint = formValid && checkedCount > 0;
  const disabledReason = !formValid ? "Fill in all four report detail fields" : checkedCount === 0 ? "Check at least one item" : "";

  const handlePrint = () => {
    if (!canPrint) return;
    window.print();
  };

  const toggle = (id: string) => setChecked((p) => ({ ...p, [id]: !p[id] }));
  const toggleCat = (id: string) => setOpen((p) => ({ ...p, [id]: !p[id] }));

  const allItems = CATEGORIES.flatMap((c) => c.items);
  const confirmedItems = allItems.filter((i) => checked[i.id]);
  const pendingItems = allItems.filter((i) => !checked[i.id]);
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <>
      <SEO
        title="VA Appraisal Checklist — MPR Guide for Texas | Keys by Shalanda"
        description="A VA appraisal readiness checklist for Texas veterans and agents. Use it alongside a home inspection; actual appraisal and lender requirements may differ."
        canonical="/va-appraisal-checklist"
      />

      <style media="print" dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />

      {/* Hero */}
      <section className="no-print" style={{ background: "var(--cl-stone)", padding: "80px 24px", fontFamily: body }}>
        <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
          <h1
            style={{
              fontFamily: heading,
              color: "var(--cl-charcoal)",
              fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            VA Appraisal Checklist
          </h1>
          <p
            style={{
              color: "var(--cl-cognac-ink)",
              fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
              fontWeight: 600,
              marginTop: 18,
              marginBottom: 20,
            }}
          >
            Know What the Appraiser Is Looking For Before Closing Day
          </p>
          <p style={{ color: "var(--cl-charcoal)", opacity: 0.75, fontSize: "1.05rem", lineHeight: 1.6, maxWidth: 680, margin: "0 auto" }}>
            VA appraisers consider Minimum Property Requirements (MPRs). Use this list alongside your home inspection to identify questions and possible concerns before closing.
          </p>
        </div>
      </section>

      {/* Intro — How to use */}
      <section className="no-print" style={{ background: "var(--cl-white)", padding: "64px 24px", fontFamily: body }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontFamily: heading, color: "var(--cl-charcoal)", fontSize: "1.85rem", fontWeight: 700, lineHeight: 1.25, marginTop: 0, marginBottom: 16 }}>
            How Veterans and Agents Use This Checklist
          </h2>
          <p style={{ color: "var(--cl-taupe-strong)", fontSize: "1.02rem", lineHeight: 1.7, margin: 0 }}>
            This preparation checklist combines VA Minimum Property Requirements with practical home inspection questions. Share it with your agent before making an offer and use it during your inspection period. It is not a complete list of VA rules, and checking an item does not establish VA approval. Local requirements, lender policies and the specific property may affect the review.
          </p>

          <h3 style={{ fontFamily: heading, color: "var(--cl-charcoal)", fontSize: "1.4rem", fontWeight: 700, lineHeight: 1.3, marginTop: 36, marginBottom: 12 }}>
            After Your Inspection
          </h3>
          <p style={{ color: "var(--cl-taupe-strong)", fontSize: "1.02rem", lineHeight: 1.7, margin: 0 }}>
            Use your inspection report to identify concerns and discuss them with your agent and lender. Not every inspection finding is a VA-required repair. The VA appraisal and Notice of Value identify applicable appraisal conditions. Separate those conditions from repairs you choose to negotiate.
          </p>
        </div>
      </section>

      {/* Checklist */}
      <section className="no-print calc-a11y" style={{ background: "var(--cl-ivory)", padding: "64px 24px", fontFamily: body }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          {/* Report Details Card */}
          <div
            style={{
              background: "var(--cl-ivory)",
              border: `1px solid var(--cl-charcoal)`,
              borderRadius: 0,
              padding: "20px 24px",
              marginBottom: 24,
            }}
          >
            <div style={{ ...labelStyle, fontSize: 13, marginBottom: 14 }}>
              Report Details — required to generate PDF
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 14,
              }}
            >
              <div>
                <label htmlFor="checklist-buyer-name" style={labelStyle}>Buyer Name</label>
                <input id="checklist-buyer-name" type="text" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} style={inputStyle} placeholder="Your full name" />
              </div>
              <div>
                <label htmlFor="checklist-buyer-email" style={labelStyle}>Buyer Email</label>
                <input id="checklist-buyer-email" type="email" value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} style={inputStyle} placeholder="your@email.com" />
              </div>
              <div>
                <label htmlFor="checklist-agent-name" style={labelStyle}>Agent Name</label>
                <input id="checklist-agent-name" type="text" value={agentName} onChange={(e) => setAgentName(e.target.value)} style={inputStyle} placeholder="Agent's full name" />
              </div>
              <div>
                <label htmlFor="checklist-agent-email" style={labelStyle}>Agent Email</label>
                <input id="checklist-agent-email" type="email" value={agentEmail} onChange={(e) => setAgentEmail(e.target.value)} style={inputStyle} placeholder="agent@email.com" />
              </div>
            </div>
          </div>

          {/* Progress */}
          <div
            style={{
              background: "var(--cl-white)",
              borderRadius: 0,
              padding: "20px 24px",
              marginBottom: 28,
              border: "1px solid var(--cl-line)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, color: "var(--cl-charcoal)", fontWeight: 600 }}>
              <span>Your progress</span>
              <span>
                {checkedCount} / {TOTAL} reviewed ({pct}%)
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Checklist progress"
              aria-valuenow={checkedCount}
              aria-valuemin={0}
              aria-valuemax={TOTAL}
              aria-valuetext={`${checkedCount} of ${TOTAL} items reviewed (${pct}%)`}
              style={{ height: 10, background: "var(--cl-tint)", borderRadius: 999, overflow: "hidden" }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: "100%",
                  background: "var(--cl-cognac)",
                  transition: "width 250ms ease",
                }}
              />
            </div>
          </div>

          {CATEGORIES.map(({ id, title, Icon, items }) => {
            const isOpen = open[id];
            const catChecked = items.filter((i) => checked[i.id]).length;
            return (
              <div
                key={id}
                style={{
                  background: "var(--cl-white)",
                  borderRadius: 0,
                  marginBottom: 16,
                  boxShadow: "0 2px 10px rgba(41, 43, 39, 0.05)",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => toggleCat(id)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    padding: "20px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      background: `rgba(166, 107, 70, 0.08)`,
                      color: "#87512F",
                      borderRadius: 0,
                      width: 44,
                      height: 44,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={22} color={"var(--cl-cognac-ink)"} />
                  </span>
                  <span style={{ flex: 1 }}>
                    <span
                      style={{
                        display: "block",
                        fontFamily: heading,
                        fontSize: "1.25rem",
                        color: "var(--cl-charcoal)",
                        fontWeight: 700,
                      }}
                    >
                      {title}
                    </span>
                    <span style={{ fontSize: 13, color: "var(--cl-taupe-strong)" }}>
                      {catChecked} of {items.length} reviewed
                    </span>
                  </span>
                  <ChevronDown
                    size={22}
                    color={"var(--cl-charcoal)"}
                    style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 200ms" }}
                  />
                </button>

                {(
                  <div hidden={!isOpen} style={{ padding: "0 24px 20px 24px" }}>
                    {items.map((it) => (
                      <label
                        key={it.id}
                        htmlFor={`checklist-item-${it.id}`}
                        style={{
                          display: "flex",
                          gap: 12,
                          alignItems: "flex-start",
                          padding: "12px 0",
                          borderTop: "1px solid var(--cl-line)",
                          cursor: "pointer",
                        }}
                      >
                        <input
                          id={`checklist-item-${it.id}`}
                          type="checkbox"
                          checked={!!checked[it.id]}
                          onChange={() => toggle(it.id)}
                          style={{ marginTop: 4, width: 18, height: 18, accentColor: "var(--cl-cognac)", flexShrink: 0 }}
                        />
                        <span style={{ flex: 1 }}>
                          <span
                            style={{
                              color: "var(--cl-charcoal)",
                              fontSize: "1rem",
                              textDecoration: checked[it.id] ? "line-through" : "none",
                              opacity: checked[it.id] ? 0.78 : 1,
                            }}
                          >
                            {it.label}
                          </span>
                          {it.flag && (
                            <span
                              style={{
                                marginTop: 8,
                                background: "#fef3c7",
                                color: "#87512F",
                                borderRadius: 0,
                                padding: "8px 10px",
                                fontSize: 13,
                                display: "flex",
                                gap: 8,
                                alignItems: "flex-start",
                              }}
                            >
                              <AlertTriangle size={16} />
                              <span>{it.flag}</span>
                            </span>
                          )}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div style={{ marginTop: 32, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <button
              type="button"
              onClick={handlePrint}
              disabled={!canPrint}
              aria-describedby={disabledReason ? "checklist-pdf-reason" : undefined}
              style={{
                background: canPrint ? "var(--cl-olive)" : "var(--cl-stone)",
                color: canPrint ? "var(--cl-white)" : "var(--cl-taupe-strong)",
                border: "none",
                padding: "14px 28px",
                borderRadius: 0,
                fontFamily: body,
                fontWeight: 600,
                fontSize: "1rem",
                cursor: canPrint ? "pointer" : "not-allowed",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                maxWidth: 360,
                justifyContent: "center",
              }}
            >
              <Printer size={18} />
              Save Report as PDF
            </button>
            {disabledReason && (
              <p id="checklist-pdf-reason" style={{ margin: "10px 0 0", color: "var(--cl-taupe-strong)", fontFamily: body, fontSize: 14, textAlign: "center" }}>
                {disabledReason}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="no-print" style={{ background: "var(--cl-stone)", padding: "64px 24px", fontFamily: body, textAlign: "center" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: heading,
              color: "var(--cl-charcoal)",
              fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
              fontWeight: 700,
              margin: 0,
              marginBottom: 24,
            }}
          >
            Questions About What the Appraiser Found?
          </h2>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "var(--cl-olive)",
              color: "var(--cl-white)",
              padding: "16px 36px",
              borderRadius: 0,
              fontWeight: 600,
              fontSize: "1.05rem",
              textDecoration: "none",
            }}
          >
            Book a Free Call
          </a>
        </div>
      </section>

      {/* Print-only report (hidden on screen) */}
      <div id="va-print-report" aria-hidden="true">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `2px solid var(--cl-charcoal)`, paddingBottom: 8 }}>
          <div style={{ fontFamily: heading, color: "var(--cl-charcoal)", fontSize: 20, fontWeight: 700 }}>Keys by Shalanda</div>
          <div style={{ fontFamily: body, color: "var(--cl-charcoal)", fontSize: 12 }}>{today}</div>
        </div>

        <div style={{ fontFamily: heading, color: "var(--cl-charcoal)", fontSize: 24, fontWeight: 700, lineHeight: 1.2, margin: "20px 0 8px" }}>
          VA APPRAISAL CHECKLIST REPORT
        </div>
        <div style={{ fontFamily: body, color: "var(--cl-charcoal)", fontSize: 14, marginBottom: 24 }}>
          Buyer: {buyerName} | Agent: {agentName} ({agentEmail})
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 32,
            marginBottom: 32,
          }}
        >
          <div>
            <h2 style={{ fontFamily: heading, color: "var(--cl-charcoal)", fontSize: 16, fontWeight: 700, margin: "0 0 10px", borderBottom: `1px solid var(--cl-charcoal)`, paddingBottom: 4 }}>
              Items Marked Reviewed ✓
            </h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, fontFamily: body, fontSize: 12, color: "var(--cl-charcoal)" }}>
              {confirmedItems.length === 0 ? (
                <li style={{ padding: "4px 0", opacity: 0.7 }}>None marked reviewed.</li>
              ) : (
                confirmedItems.map((i) => (
                  <li key={i.id} style={{ padding: "4px 0" }}>
                    ✓ {i.label}
                  </li>
                ))
              )}
            </ul>
          </div>
          <div>
            <h2 style={{ fontFamily: heading, color: "var(--cl-cognac-ink)", fontSize: 16, fontWeight: 700, margin: "0 0 10px", borderBottom: `1px solid var(--cl-cognac)`, paddingBottom: 4 }}>
              Items Still to Review
            </h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, fontFamily: body, fontSize: 12, color: "var(--cl-cognac-ink)" }}>
              {pendingItems.length === 0 ? (
                <li style={{ padding: "4px 0", opacity: 0.7 }}>All items marked reviewed.</li>
              ) : (
                pendingItems.map((i) => (
                  <li key={i.id} style={{ padding: "4px 0" }}>
                    ⚠ {i.label}
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        <div style={{ borderTop: `1px solid var(--cl-charcoal)`, paddingTop: 12, fontFamily: body, fontSize: 10, color: "var(--cl-charcoal)", lineHeight: 1.5 }}>
          Generated by Keys by Shalanda — shalandasmith.com | Shalanda Smith NMLS #554554 | Secure Choice Lending NMLS #1689518 | This report reflects the buyer's own review, not a professional inspection, VA appraisal, Notice of Value or determination of required repairs.
        </div>
      </div>
    </>
  );
}
