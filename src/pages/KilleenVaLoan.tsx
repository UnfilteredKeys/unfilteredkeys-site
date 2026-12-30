import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import MortgageBriefInvite from "@/components/MortgageBriefInvite";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

/* ── TOKENS ────────────────────────────────────────────────────────────────── */
const hero = "#292B27";
const navy = "#292B27";
const copper = "#87512F";
const copperLight = "#292B27";
const white = "#292B27";
const soft = "#292B27";
const textPrimary = "#292B27";
const textSecondary = "#55514A";
const radius = 0;
const border = "rgba(41, 43, 39, 0.1)";

const sectionPad = { padding: "72px 0" } as const;
const container = { maxWidth: 1180, margin: "0 auto", padding: "0 24px" } as const;
const tag = (c = copper) => ({ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase" as const, color: c, fontFamily: "'Outfit', sans-serif", marginBottom: 12, fontWeight: 600 });
const h2Style = (c = textPrimary) => ({ fontFamily: "'Lora', serif", fontSize: 30, fontWeight: 700 as const, color: c, lineHeight: 1.25, marginBottom: 12 });
const subStyle = (c = textSecondary) => ({ fontSize: 16, color: c, lineHeight: 1.65, maxWidth: 600, marginBottom: 40 });

const bookingUrl = BOOKING_LINKS.discovery;
const apply = "https://scl.my1003app.com/554554/register";

/* ── NEIGHBORHOODS ─────────────────────────────────────────────────────────── */
const neighborhoods = [
  { name: "Killeen", price: "$215K–$240K", color: "var(--cl-cognac-ink)", tag: "Main gate access", desc: "Largest city in the corridor. Closest to Fort Hood’s main gates. Killeen ISD. Most affordable and most convenient for daily on-post access." },
  { name: "Harker Heights", price: "$280K–$320K", color: "var(--cl-taupe-strong)", tag: "Suburban feel", desc: "Five miles west of Killeen. Still Bell County, still Killeen ISD. Newer construction, quieter neighborhoods — without paying Austin prices." },
  { name: "Copperas Cove", price: "$210K–$245K", color: "var(--cl-charcoal)", tag: "Most affordable · West gate", desc: "Most affordable in the corridor. Closest to west gate. Copperas Cove ISD. Some addresses qualify for USDA financing, which may not require a down payment." },
  { name: "Nolanville", price: "$220K–$260K", color: "var(--cl-taupe-strong)", tag: "Quiet · Killeen ISD", desc: "Small town between Killeen and Belton. Residential, quiet, Bell County. Solid middle ground between Killeen's affordability and Harker Heights' suburban feel." },
  { name: "Belton", price: "$270K–$310K", color: "var(--cl-olive-mid)", tag: "Top-rated schools · Belton ISD", desc: "20 miles south on I-35. Belton ISD is consistently one of the strongest districts in Central Texas. For buyers who prioritize schools and don't mind the drive, Belton punches above its price point." },
];

/* ── PRACTICAL LIFE ────────────────────────────────────────────────────────── */
const practicalCards = [
  { icon: copper, label: "Grocery & commissary", body: "H-E-B anchors the retail corridor — multiple locations in Killeen and Harker Heights. On-post commissary is a major perk military families use heavily for cost savings on groceries and household staples." },
  { icon: "#292B27", label: "Shopping & retail", body: "Walmart Supercenter and Walmart Neighborhood Market both in Killeen. Target and Sam's Club on South Fort Hood Street. Killeen Mall anchors the retail corridor with major retailers, dining, and services — all within minutes of the main gate." },
  { icon: "#87512F", label: "Utilities — plan for Texas summers", body: "Electric bills on a standard 3BR run $250–$350/month in July–August. Factor this alongside PITI — it shouldn't be a surprise at closing." },
  { icon: "#5E6A52", label: "Gyms & fitness", body: "On-post fitness centers are a major perk — multiple facilities available to service members and dependents at no additional cost. Off-post: Planet Fitness and Anytime Fitness throughout Killeen and Harker Heights for family members and civilians." },
  { icon: "#55514A", label: "Entertainment & outdoor", body: "Lions Club Aquatics Park — one of the best public water parks in Central Texas. Stillhouse Hollow Lake for fishing, boating, and camping (15 min from Killeen). Easy day trips to Austin (65 mi) and Waco (60 mi) for concerts, sporting events, and big-city entertainment." },
  { icon: "#292B27", label: "Schools & drive times", body: "Killeen ISD — Killeen, Harker Heights, Nolanville. Copperas Cove ISD — strong military family culture. Belton ISD — top-rated in Central Texas. Drive times: Austin 65 mi · Waco 60 mi · San Antonio 150 mi · Dallas 170 mi." },
];

/* ── TEXAS-SPECIFIC ────────────────────────────────────────────────────────── */
const texasItems = [
  { badge: "Property taxes", body: "Bell County runs 1.85%–2.20% of assessed value annually. Property taxes here run about 1.85% to 2.20% of the home's value each year, so build them into your monthly budget. We always quote your full PITI — never just principal and interest." },
  { badge: "VA disability exemption", body: "100% service-connected disability = full property tax exemption on your Texas primary residence. Partial ratings receive a scaled reduction. File with Bell County Appraisal District after closing using your VA award letter. Thousands saved annually — file it." },
  { badge: "Homestead exemption", body: "Texas takes $140,000 off your primary home's value before school taxes are figured, or $200,000 if you're 65 or older or have a qualifying disability. File Form 50-114 with the Bell County appraisal district after you close. It isn't automatic, and what you save depends on your school district's tax rate." },
  { badge: "Option period", body: "Texas contracts give you 5–10 days to back out for any reason and keep your earnest money. Use it for inspection. Don't waive it to look competitive — especially on new construction." },
  { badge: "Community property", body: "If you're married, your spouse may need to sign certain loan documents even if they're not on the loan. Standard in Texas — not a red flag." },
];

/* ── LOAN PROGRAMS ─────────────────────────────────────────────────────────── */
const loanPrograms = [
  { badge: "VA Loan", color: "var(--cl-cognac-ink)", body: "Start here if you're eligible. A down payment may not be required for eligible borrowers, and there's no monthly mortgage insurance. $855,400: the 2027 conforming loan limit for a one-unit home in most Texas counties (effective January 1, 2027). With full entitlement, VA doesn't cap how much you can borrow. Lenders still set their own limits. If part of your entitlement is tied up in another VA loan, the county limit is used to work out whether a down payment may be needed. COE: we pull it during your application. PCS timeline accommodated. Every file is built to hit hard PCS report dates.", link: { text: "VA Loans in Texas →", to: "/va-loan-texas" } },
  { badge: "FHA", color: "var(--cl-olive-mid)", body: "Low down payment option with flexible credit guidelines. FHA requires a down payment, and Texas down payment assistance may help cover it. Texas DPA programs like TDHCA My First Texas Home (620 minimum) can layer on top with a silent second lien covering down payment and closing costs.", link: null },
  { badge: "Conventional", color: "var(--cl-charcoal)", body: "Strong credit? Low down payment options for qualified buyers. Conventional avoids FHA mortgage insurance and makes strong financial sense at Killeen price points for buyers with reserves who don't qualify for VA.", link: null },
];

/* ── COMPONENT ─────────────────────────────────────────────────────────────── */
const KilleenVaLoan = () => {

  return (
    <>
      <SEO {...seoMeta.killeenVaLoan} faqs={KILLEEN_FAQS} />
      <style dangerouslySetInnerHTML={{ __html: `
        .kvl-hero-btn:hover{opacity:.92}
        .kvl-table th,.kvl-table td{padding:14px 18px;text-align:left;font-size:14px}
        @media(max-width:768px){
          .kvl-hero h1{font-size:28px!important}
          .kvl-hero-btns{flex-direction:column}
          .kvl-trust-strip{flex-wrap:wrap;justify-content:center}
          .kvl-table th,.kvl-table td{padding:10px 10px;font-size:12px}
          .kvl-2col{grid-template-columns:1fr!important}
          .kvl-3col{grid-template-columns:1fr!important}
          .kvl-map-legend{flex-wrap:wrap}
          .kvl-neighborhood-grid{grid-template-columns:1fr!important}
          .kvl-neighborhood-grid>div:last-child{grid-column:1!important}
          .kvl-builder-bar{flex-direction:column!important;align-items:flex-start!important;gap:12px!important}
        }
      ` }} />

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section className="kvl-hero" style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad, paddingBottom: 56 }}>
        <div style={container}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid var(--cl-cognac)`, borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--cl-cognac)", flexShrink: 0 }} />
            <span style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-cognac-ink)", letterSpacing: "0.04em" }}>Fort Hood · Killeen, TX · VA Loan Specialist</span>
          </div>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: 42, fontWeight: 700, color: "var(--cl-charcoal)", lineHeight: 1.15, marginBottom: 20, maxWidth: 700 }}>
            Buying a Home Near Fort Hood:<br />
            <em style={{ color: "var(--cl-cognac-ink)", fontStyle: "italic" }}>The Killeen, TX VA Loan Guide</em>
          </h1>
          <p style={{ fontSize: 17, color: "var(--cl-taupe-strong)", lineHeight: 1.65, maxWidth: 540, marginBottom: 32 }}>
            Should you buy or rent near Fort Hood? Does your BAH cover the payment? Which neighborhood fits your situation? Real answers — with real numbers — for every branch of service.
          </p>
          <div className="kvl-hero-btns" style={{ display: "flex", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
            <a href={apply} target="_blank" rel="noopener noreferrer" className="kvl-hero-btn" style={{ backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", fontWeight: 600, fontSize: 15, padding: "14px 32px", borderRadius: radius, textDecoration: "none", textAlign: "center" }}>Apply Now</a>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="kvl-hero-btn" style={{ border: `1.5px solid var(--cl-olive)`, color: "var(--cl-olive)", fontWeight: 600, fontSize: 15, padding: "14px 32px", borderRadius: radius, textDecoration: "none", background: "transparent", textAlign: "center" }}>Book a Free Call</a>
          </div>
          <hr style={{ border: "none", borderTop: "1px solid var(--cl-line)", marginBottom: 24 }} />
          <div className="kvl-trust-strip" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {["VA Specialist · All Branches", "PCS Timeline Expert", "Bell County Market", "Fast, Predictable Closings", "50+ Lender Network"].map(t => (
              <span key={t} style={{ fontSize: 11, fontFamily: "'Outfit', sans-serif", color: "var(--cl-taupe-strong)", border: "1px solid var(--cl-line)", borderRadius: 999, padding: "5px 14px", letterSpacing: "0.03em" }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. BUY OR RENT ──────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-white)", ...sectionPad }}>
        <div style={container}>
          <p style={tag()}>Buy or rent?</p>
          <h2 style={h2Style()}>Should you buy near Fort Hood? Here's the math.</h2>
          <p style={subStyle()}>Most service members arriving at Fort Hood ask the same question. Here's the honest answer — by pay grade.</p>

          <p style={{ fontSize: 15, color: "var(--cl-taupe-strong)", lineHeight: 1.65, marginBottom: 28 }}>
            Want to see what your payment could look like? Run your numbers in the{" "}
            <Link to="/calculators?tab=bah-buying-power" style={{ color: "var(--cl-cognac-ink)", fontWeight: 600 }}>BAH &amp; Buying Power Calculator</Link>, then book a call and I'll walk you through a full estimate.
          </p>

          <div style={{ borderLeft: `4px solid var(--cl-charcoal)`, backgroundColor: "var(--cl-ivory)", borderRadius: radius, padding: "20px 24px" }}>
            <p style={{ fontSize: 15, color: "var(--cl-charcoal)", lineHeight: 1.65, margin: 0 }}>
              Renting a 3BR near Fort Hood runs $1,400–$1,800/month. If your payment lands close to what you pay in rent, buying lets you build equity instead. Whether your BAH covers the full payment depends on the price, rate, taxes and insurance, so run your numbers before you shop.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. NEIGHBORHOODS ────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-tint)", ...sectionPad, paddingBottom: 0 }}>
        <div style={container}>
          <p style={tag()}>Know the area</p>
          <h2 style={h2Style()}>Neighborhoods near Fort Hood — map & price guide</h2>
          <p style={subStyle()}>Where you work on post matters as much as your price point. Gate proximity, schools, and community character vary significantly across the corridor.</p>

          {/* SVG Map */}
          <div style={{ marginBottom: 32 }}>
            <svg viewBox="0 0 600 320" style={{ width: "100%", maxWidth: 600, display: "block", margin: "0 auto", borderRadius: radius, backgroundColor: "#e8f0e8" }}>
              {/* Compass */}
              <text x="24" y="28" fontSize="11" fill="var(--cl-taupe-strong)" fontFamily="'Outfit', sans-serif">↑ N</text>

              {/* Fort Hood */}
              <ellipse cx="300" cy="150" rx="100" ry="55" fill="rgba(41, 43, 39, 0.12)" stroke="rgba(41, 43, 39, 0.25)" strokeWidth="1.5" />
              <text x="300" y="145" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--cl-olive)" fontFamily="'Outfit', sans-serif">FORT HOOD</text>
              <text x="300" y="160" textAnchor="middle" fontSize="9" fill="var(--cl-taupe-strong)" fontFamily="'Outfit', sans-serif">Military Installation</text>

              {/* Connecting lines */}
              <line x1="300" y1="205" x2="300" y2="260" stroke="rgba(41, 43, 39, 0.15)" strokeWidth="1" />
              <line x1="200" y1="150" x2="130" y2="150" stroke="rgba(41, 43, 39, 0.15)" strokeWidth="1" />
              <line x1="240" y1="100" x2="180" y2="65" stroke="rgba(41, 43, 39, 0.15)" strokeWidth="1" />
              <line x1="380" y1="105" x2="440" y2="70" stroke="rgba(41, 43, 39, 0.15)" strokeWidth="1" />
              <line x1="380" y1="195" x2="470" y2="260" stroke="rgba(41, 43, 39, 0.15)" strokeWidth="1" />

              {/* Killeen - lower center */}
              <circle cx="300" cy="270" r="16" fill={"var(--cl-cognac)"} stroke="white" strokeWidth="2.5" />
              <text x="300" y="274" textAnchor="middle" fontSize="9" fill="white" fontWeight="700">KIL</text>
              <text x="300" y="296" textAnchor="middle" fontSize="10" fill="var(--cl-olive)" fontWeight="600">Killeen</text>
              <text x="300" y="308" textAnchor="middle" fontSize="9" fill="var(--cl-taupe-strong)">$215K–$240K</text>

              {/* Harker Heights - left center */}
              <circle cx="120" cy="150" r="16" fill="var(--cl-taupe-strong)" stroke="white" strokeWidth="2.5" />
              <text x="120" y="154" textAnchor="middle" fontSize="8" fill="white" fontWeight="700">HH</text>
              <text x="120" y="176" textAnchor="middle" fontSize="10" fill="var(--cl-olive)" fontWeight="600">Harker Heights</text>
              <text x="120" y="188" textAnchor="middle" fontSize="9" fill="var(--cl-taupe-strong)">$280K–$320K</text>

              {/* Copperas Cove - upper left */}
              <circle cx="170" cy="58" r="16" fill="var(--cl-charcoal)" stroke="white" strokeWidth="2.5" />
              <text x="170" y="62" textAnchor="middle" fontSize="8" fill="white" fontWeight="700">CC</text>
              <text x="170" y="38" textAnchor="middle" fontSize="10" fill="var(--cl-olive)" fontWeight="600">Copperas Cove</text>
              <text x="170" y="26" textAnchor="middle" fontSize="9" fill="var(--cl-taupe-strong)">$210K–$245K</text>

              {/* Nolanville - upper right */}
              <circle cx="450" cy="62" r="16" fill="var(--cl-taupe-strong)" stroke="white" strokeWidth="2.5" />
              <text x="450" y="66" textAnchor="middle" fontSize="8" fill="white" fontWeight="700">NV</text>
              <text x="450" y="88" textAnchor="middle" fontSize="10" fill="var(--cl-olive)" fontWeight="600">Nolanville</text>
              <text x="450" y="100" textAnchor="middle" fontSize="9" fill="var(--cl-taupe-strong)">$220K–$260K</text>

              {/* Belton - lower right */}
              <circle cx="480" cy="265" r="16" fill="var(--cl-olive-mid)" stroke="white" strokeWidth="2.5" />
              <text x="480" y="269" textAnchor="middle" fontSize="8" fill="white" fontWeight="700">BEL</text>
              <text x="480" y="291" textAnchor="middle" fontSize="10" fill="var(--cl-olive)" fontWeight="600">Belton</text>
              <text x="480" y="303" textAnchor="middle" fontSize="9" fill="var(--cl-taupe-strong)">$270K–$310K</text>

              {/* Not to scale label */}
              <text x="580" y="314" textAnchor="end" fontSize="8" fill="var(--cl-taupe-strong)" fontFamily="'Outfit', sans-serif">Approximate — not to scale</text>
            </svg>
          </div>

          {/* Map legend */}
          <div className="kvl-map-legend" style={{ display: "flex", gap: 20, justifyContent: "center", marginBottom: 36, flexWrap: "wrap" }}>
            {neighborhoods.map(n => (
              <div key={n.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: n.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: "var(--cl-taupe-strong)" }}>{n.name}</span>
              </div>
            ))}
          </div>

          {/* Neighborhood cards */}
          <div className="kvl-neighborhood-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 0 }}>
            {neighborhoods.map(n => (
              <div key={n.name} style={{ backgroundColor: "var(--cl-white)", borderRadius: radius, padding: 24, border: `1px solid rgba(41, 43, 39, 0.1)`, ...(n.name === "Belton" ? { gridColumn: "1 / -1" } : {}) }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                  <span style={{ fontFamily: "'Lora', serif", fontSize: 17, fontWeight: 700, color: "var(--cl-charcoal)" }}>{n.name} · {n.price}</span>
                  <span style={{ fontSize: 11, fontFamily: "'Outfit', sans-serif", color: n.color, backgroundColor: `${n.color}15`, padding: "3px 10px", borderRadius: 999 }}>{n.tag}</span>
                </div>
                <p style={{ fontSize: 14, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: 0 }}>{n.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. PRACTICAL LIFE ───────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-tint)", ...sectionPad, paddingTop: 56 }}>
        <div style={container}>
          <p style={tag()}>Practical life near Fort Hood</p>
          <h2 style={h2Style()}>What daily life actually looks like</h2>
          <p style={subStyle()}>Relocating from JBLM, Fort Liberty, or Camp Pendleton? Here's the practical picture before you arrive.</p>
          <div className="kvl-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {practicalCards.map(c => (
              <div key={c.label} style={{ backgroundColor: "var(--cl-white)", borderRadius: radius, padding: 24, border: `1px solid rgba(41, 43, 39, 0.1)` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span style={{ width: 32, height: 32, borderRadius: 0, backgroundColor: `${c.icon}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: c.icon }} />
                  </span>
                  <span style={{ fontFamily: "'Lora', serif", fontSize: 15, fontWeight: 700, color: "var(--cl-charcoal)" }}>{c.label}</span>
                </div>
                <p style={{ fontSize: 14, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: 0 }}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. MARKET & NEW CONSTRUCTION ─────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-stone)", ...sectionPad }}>
        <div style={container}>
          <p style={tag(copper)}>2026 market & new construction</p>
          <h2 style={h2Style(white)}>The Killeen market right now — and new construction</h2>
          <p style={subStyle("#55514A")}>Buyers have leverage in this market. Know how to use it — especially with builder lenders.</p>

          {/* Stat cards */}
          <div className="kvl-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 36 }}>
            {[
              { label: "Median home price", value: "~$228K", note: "Bell County · 2026", valueColor: white },
              { label: "Avg days on market", value: "75 days", note: "Sellers are flexible", valueColor: white },
              { label: "VA loan limit", value: "$855,400 (2027 limit)", note: "With full entitlement, VA doesn't cap how much you can borrow. Lenders still set their own limits. If part of your entitlement is tied up in another VA loan, the county limit is used to work out whether a down payment may be needed.", valueColor: copper },
            ].map(s => (
              <div key={s.label} style={{ backgroundColor: "rgba(255, 255, 255, 0.6)", borderRadius: radius, padding: 24, textAlign: "center" }}>
                <p style={{ fontSize: 12, color: "var(--cl-taupe-strong)", fontFamily: "'Outfit', sans-serif", letterSpacing: "0.04em", marginBottom: 8, textTransform: "uppercase" }}>{s.label}</p>
                <p style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Lora', serif", color: s.valueColor, marginBottom: 6 }}>{s.value}</p>
                <p style={{ fontSize: 12, color: "var(--cl-taupe-strong)", margin: 0 }}>{s.note}</p>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 15, color: "var(--cl-taupe-strong)", lineHeight: 1.65, marginBottom: 32 }}>New construction is active across Killeen, Harker Heights, and Copperas Cove. Knowing who's building — and how their lending actually works — is part of your buying strategy.</p>

          {/* Builder rows */}
          <div style={{ marginBottom: 32 }}>
            <p style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-taupe-strong)", fontFamily: "'Outfit', sans-serif", marginBottom: 10 }}>National builders — captive in-house lenders, incentive pressure highest here</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
              {["D.R. Horton", "Lennar"].map(b => (
                <span key={b} style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-cognac-ink)", backgroundColor: "rgba(166, 107, 70, 0.07)", padding: "5px 14px", borderRadius: 999 }}>{b}</span>
              ))}
            </div>
            <hr style={{ border: "none", borderTop: "1px solid var(--cl-line)", marginBottom: 20 }} />
            <p style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-taupe-strong)", fontFamily: "'Outfit', sans-serif", marginBottom: 10 }}>Local builders — more flexible on outside financing, often easier to negotiate incentives</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Saratoga Homes", "Carothers Homes", "Stylecraft Builders", "Ashford Homes"].map(b => (
                <span key={b} style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-taupe-strong)", backgroundColor: "rgba(255, 255, 255, 0.6)", padding: "5px 14px", borderRadius: 999 }}>{b}</span>
              ))}
            </div>
          </div>

          {/* Builder callout */}
          <div style={{ borderLeft: `4px solid var(--cl-cognac)`, backgroundColor: "rgba(255, 255, 255, 0.6)", borderRadius: radius, padding: "20px 24px", marginBottom: 32 }}>
            <p style={{ fontSize: 14, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: 0 }}>
              National builders push hardest on their in-house lenders. D.R. Horton uses DHI Mortgage. Lennar uses Lennar Mortgage. Both are captive lenders with incentive programs tied to their financing. Local builders are generally more open to outside lenders — but you still need to ask.
            </p>
          </div>

          {/* Compare cards */}
          <div className="kvl-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 32 }}>
            <div style={{ backgroundColor: "rgba(255, 255, 255, 0.6)", border: "1px solid var(--cl-line)", borderRadius: radius, padding: 24 }}>
              <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-taupe-strong)", fontFamily: "'Outfit', sans-serif", marginBottom: 12 }}>What builder lenders do</p>
              <p style={{ fontSize: 14, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: 0 }}>Run VA loans — but on their terms. Higher minimum credit scores, stricter DTI limits, and no manual underwriting. If your file doesn't fit their automated approval box, they decline it. That's not a VA problem. That's their overlay.</p>
            </div>
            <div style={{ backgroundColor: "rgba(166, 107, 70, 0.07)", border: `1px solid var(--cl-cognac)`, borderRadius: radius, padding: 24 }}>
              <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-cognac-ink)", fontFamily: "'Outfit', sans-serif", marginBottom: 12 }}>What's actually true</p>
              <p style={{ fontSize: 14, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: 0 }}>A brokerage with 50+ lenders can find the right fit for files builder lenders decline. Lower credit scores, higher DTI, manual underwriting — we have lenders who work with all of it. And the builder's incentive frequently follows you.</p>
            </div>
          </div>

          {/* Realtor warning bar */}
          <div className="kvl-builder-bar" style={{ backgroundColor: "rgba(255, 255, 255, 0.6)", border: "1px solid var(--cl-line)", borderRadius: radius, padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12, flex: 1 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "var(--cl-cognac)", flexShrink: 0, marginTop: 5 }} />
              <p style={{ fontSize: 14, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: 0 }}>
                <strong style={{ color: "var(--cl-cognac-ink)" }}>Most builders will not allow you to add a realtor after your first visit.</strong>{" "}
                Register with your agent before you walk through the door — not after. A strong realtor negotiating on your behalf is how the incentive conversation happens and how you protect your interests at the contract table. Ask about outside financing before you assume you have to choose their lender.
              </p>
            </div>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="kvl-hero-btn" style={{ backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", fontWeight: 600, fontSize: 13, padding: "10px 20px", borderRadius: radius, textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0 }}>Book a Free Call</a>
          </div>
        </div>
      </section>

      {/* ── 6. LOAN PROGRAMS ────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-white)", ...sectionPad }}>
        <div style={container}>
          <p style={tag()}>Loan programs</p>
          <h2 style={h2Style()}>Your mortgage options near Fort Hood</h2>
          <p style={subStyle()}>VA first if you're eligible — any branch, any component. Here's the full picture.</p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {loanPrograms.map((lp, i) => (
              <div key={lp.badge} style={{ padding: "24px 0", borderBottom: i < loanPrograms.length - 1 ? `1px solid rgba(41, 43, 39, 0.1)` : "none" }}>
                <span style={{ display: "inline-block", backgroundColor: `${lp.color}15`, color: lp.color, fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 999, marginBottom: 12, fontFamily: "'Outfit', sans-serif" }}>{lp.badge}</span>
                <p style={{ fontSize: 15, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: 0 }}>
                  {lp.body}
                  {lp.link && (
                    <>
                      {" "}
                      <Link to={lp.link.to} style={{ color: "var(--cl-cognac-ink)", fontWeight: 600, textDecoration: "none" }}>{lp.link.text}</Link>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6.5 BAH CALCULATOR CALLOUT ─────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad }}>
        <div style={container}>
          <div style={{ borderLeft: `4px solid var(--cl-cognac)`, backgroundColor: "var(--cl-white)", borderRadius: radius, padding: "32px 36px", boxShadow: "0 1px 3px rgba(41, 43, 39, 0.04)" }}>
            <p style={tag(copper)}>BAH · Buying Power</p>
            <h2 style={{ ...h2Style(), marginBottom: 16 }}>See Exactly What Your BAH Covers</h2>
            <p style={{ fontSize: 16, color: "var(--cl-taupe-strong)", lineHeight: 1.65, marginBottom: 24, maxWidth: 720 }}>
              The BAH and Buying Power calculator lets you model your real buying power by pay grade. Enter your BAH rate and see how it stacks against your estimated PITI at any purchase price in the Killeen corridor — including Bell County property taxes — so you know exactly where you stand before you shop a single home.
            </p>
            <Link to="/calculators?tab=bah-buying-power" style={{ display: "inline-block", backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", fontWeight: 600, fontSize: 15, padding: "14px 28px", borderRadius: radius, textDecoration: "none" }}>
              Open the BAH &amp; Buying Power Calculator →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. TEXAS-SPECIFIC ───────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad }}>
        <div style={container}>
          <p style={tag(copper)}>Texas-specific</p>
          <h2 style={h2Style(white)}>Texas details that affect your payment and your taxes</h2>
          <p style={subStyle("#55514A")}>These apply to every buyer in Bell County. Know them before you close.</p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {texasItems.map((t, i) => (
              <div key={t.badge} style={{ padding: "24px 0", borderBottom: i < texasItems.length - 1 ? "1px solid var(--cl-line)" : "none" }}>
                <span style={{ display: "inline-block", backgroundColor: "var(--cl-tint)", color: "var(--cl-cognac-ink)", fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 999, marginBottom: 12, fontFamily: "'Outfit', sans-serif" }}>{t.badge}</span>
                <p style={{ fontSize: 15, color: "var(--cl-taupe-strong)", lineHeight: 1.65, margin: 0 }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7.5 FAQ ─────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-white)", ...sectionPad }}>
        <div style={container}>
          <p style={tag()}>FAQ · Fort Hood Buyers</p>
          <h2 style={{ ...h2Style(), marginBottom: 32 }}>What Fort Hood Buyers Ask Us Most</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 880 }}>
            {KILLEEN_FAQS.map((item, i) => (
              <details key={i} style={{ border: `1px solid rgba(41, 43, 39, 0.1)`, borderRadius: radius, padding: "18px 22px", backgroundColor: "var(--cl-ivory)" }}>
                <summary style={{ cursor: "pointer", fontFamily: "'Lora', serif", fontSize: 17, fontWeight: 600, color: "var(--cl-charcoal)", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <span>{item.q}</span>
                  <span style={{ color: "var(--cl-cognac-ink)", fontFamily: "'Outfit', sans-serif", fontSize: 18, flexShrink: 0 }}>+</span>
                </summary>
                <p style={{ fontSize: 15, color: "var(--cl-taupe-strong)", lineHeight: 1.65, marginTop: 14, marginBottom: 0 }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. PCS EXIT STRATEGY ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-tint)", border: `1px solid var(--cl-cognac)`, borderLeft: "none", borderRight: "none", ...sectionPad }}>
        <div style={container}>
          <p style={tag("#87512F")}>PCS exit strategy</p>
          <h2 style={{ ...h2Style("#292B27"), maxWidth: 700 }}>Get PCS orders before you can sell? Here are your options.</h2>
          <p style={subStyle("#87512F")}>Knowing your exits before you buy is what separates a strategy from a gamble.</p>

          <div className="kvl-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ backgroundColor: "var(--cl-tint)", border: `1px solid var(--cl-cognac)`, borderRadius: radius, padding: 24 }}>
              <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-cognac-ink)", fontFamily: "'Outfit', sans-serif", marginBottom: 12 }}>Option A — Loan assumption</p>
              <p style={{ fontSize: 14, color: "var(--cl-charcoal)", lineHeight: 1.65, margin: 0 }}>
                VA and FHA loans are assumable. A buyer takes over your loan at your original rate, balance, and term. In a high-rate environment an assumable loan is a major competitive advantage — and can support a stronger sale price. Talk to us about whether your loan qualifies.{" "}
                <Link to="/pcs-to-portfolio" style={{ color: "var(--cl-cognac-ink)", fontWeight: 600, textDecoration: "none" }}>Full strategy guide →</Link>
              </p>
            </div>
            <div style={{ backgroundColor: "var(--cl-ivory)", border: `1px solid var(--cl-charcoal)`, borderRadius: radius, padding: 24 }}>
              <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-charcoal)", fontFamily: "'Outfit', sans-serif", marginBottom: 12 }}>Option B — Convert to rental</p>
              <p style={{ fontSize: 14, color: "var(--cl-charcoal)", lineHeight: 1.65, margin: 0 }}>
                VA requires occupancy at origination — not forever. Once you PCS, you can rent the property. Killeen's rental market near Fort Hood has structural demand. With the right property manager, you can own and operate from any duty station.{" "}
                <Link to="/pcs-to-portfolio" style={{ color: "var(--cl-cognac-ink)", fontWeight: 600, textDecoration: "none" }}>Military wealth strategy guide →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTERNAL LINKS ──────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad }}>
        <div style={container}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 32, fontWeight: 700, color: "var(--cl-charcoal)", textAlign: "center", marginBottom: 40 }}>Explore More VA Loan Resources</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {[
              { title: "VA Loan FAQ — Texas", desc: "Every question Fort Hood and Texas veterans ask about entitlement, funding fees, BAH, and more. Answered plainly.", to: "/va-loan-faq-texas", label: "Read the FAQ →" },
              { title: "VA Loan Texas — Full Guide", desc: "Everything Texas veterans need to know about VA loan eligibility, entitlement, and the buying process.", to: "/va-loan-texas", label: "Read the Full Guide →" },
              { title: "PCS to Portfolio", desc: "PCSing to Texas? Learn how to turn every duty station move into a long-term wealth-building opportunity.", to: "/pcs-to-portfolio", label: "Read the Strategy →" },
              { title: "VA Loan Calculator", desc: "Run your payment, compare VA vs. conventional, and see how BAH affects your buying power.", to: "/calculators", label: "Use the Calculator →" },
            ].map((c) => (
              <div key={c.title} style={{ backgroundColor: "var(--cl-white)", borderRadius: radius, padding: 28, borderTop: `3px solid var(--cl-cognac)`, boxShadow: "0 2px 12px rgba(41, 43, 39, 0.07)", display: "flex", flexDirection: "column" }}>
                <div style={{ color: "var(--cl-cognac-ink)", marginBottom: 14 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </div>
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: 19, fontWeight: 700, color: "var(--cl-charcoal)", marginBottom: 10 }}>{c.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: "var(--cl-taupe-strong)", lineHeight: 1.6, marginBottom: 18, flexGrow: 1 }}>{c.desc}</p>
                <Link to={c.to} style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 600, color: "var(--cl-charcoal)", textDecoration: "none" }}>{c.label}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MortgageBriefInvite variant="buyer" />

      {/* ── 9. CLOSING CTA ──────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-stone)", ...sectionPad }}>
        <div style={{ ...container, textAlign: "center", maxWidth: 640 }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "'Lora', serif", fontSize: 22, fontWeight: 700, marginBottom: 20 }}>SS</div>
          <div style={{ fontFamily: "'Lora', serif", fontSize: 22, fontWeight: 700, color: "var(--cl-charcoal)", marginBottom: 6 }}>Shalanda Smith</div>
          <p style={{ fontSize: 13, color: "var(--cl-taupe-strong)", marginBottom: 24, fontFamily: "'Outfit', sans-serif", letterSpacing: "0.03em" }}>NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · Licensed in Texas · All Branches Served</p>
          <p style={{ fontSize: 16, color: "var(--cl-taupe-strong)", lineHeight: 1.7, marginBottom: 32, maxWidth: 560, margin: "0 auto 32px" }}>
            PCS orders in hand? Tell me your report date and your price range. We'll build the closing timeline backward from your deadline — not forward from when it's convenient. Every file is built to hit hard PCS report dates.
          </p>
          <div className="kvl-hero-btns" style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 20, flexWrap: "wrap" }}>
            <a href={apply} target="_blank" rel="noopener noreferrer" className="kvl-hero-btn" style={{ backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", fontWeight: 600, fontSize: 15, padding: "14px 32px", borderRadius: radius, textDecoration: "none" }}>Apply Now</a>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="kvl-hero-btn" style={{ border: "1.5px solid var(--cl-olive)", color: "var(--cl-olive)", fontWeight: 600, fontSize: 15, padding: "14px 32px", borderRadius: radius, textDecoration: "none", background: "transparent" }}>Book a Free Call</a>
          </div>
          <p style={{ fontSize: 14, color: "var(--cl-taupe-strong)", margin: 0 }}>Or call/text: <a href="tel:2549359331" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none", fontWeight: 600 }}>254-935-9331</a></p>
        </div>
      </section>

      {/* ── 10. COMPLIANCE ───────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-stone)", padding: "40px 0" }}>
        <div style={{ ...container, textAlign: "center" }}>
          <p style={{ fontSize: 11, color: "var(--cl-taupe-strong)", lineHeight: 1.75, maxWidth: 800, margin: "0 auto", marginBottom: 16 }}>
            Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518 · Licensed in Texas · Equal Housing Opportunity · This page is for educational purposes only and does not constitute a loan commitment or rate guarantee. BAH figures based on 2027 DoD rates, effective January 1, 2027. Market data subject to change.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", fontSize: 12 }}>
            <Link to="/va-loan-texas" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none" }}>VA Loans Texas</Link>
            <Link to="/pcs-to-portfolio" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none" }}>PCS to Portfolio</Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none" }}>Book a Free Call</a>
            <a href={apply} target="_blank" rel="noopener noreferrer" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none" }}>Apply Now</a>
          </div>
        </div>
      </section>
    </>
  );
};

const KILLEEN_FAQS = [
              { q: "Do I need my Certificate of Eligibility before I can apply?", a: "No — we pull your COE directly from the VA system during your application at no cost to you. You do not need to track it down beforehand. Most COEs are returned in minutes, and we handle the rare exceptions where a manual request is needed." },
              { q: "Can I use my VA loan benefit near Fort Hood if I've used it before?", a: "Yes — VA entitlement is reusable as long as your previous VA loan has been paid off or the entitlement has been restored. If you still have an active VA loan on another property, your remaining entitlement may cover a new purchase in Killeen at current price points. We calculate your available entitlement during our first conversation." },
              { q: "What credit score do I need for a VA loan?", a: "The VA itself has no minimum credit score requirement — individual lenders set overlays. Most require 580 to 620 minimum. We have lenders who work with scores down to 550 with strong compensating factors such as residual income and stable employment history. Manual underwriting is available for files that do not fit automated approval." },
              { q: "Can a surviving spouse use the VA loan benefit near Fort Hood?", a: "Yes — an unmarried surviving spouse of a veteran who died in service or from a service-connected disability is eligible for the VA home loan benefit. The surviving spouse must obtain a COE through the VA. Eligibility is not affected by remarriage in most circumstances. Contact us and we will walk through your specific situation." },
              { q: "I have a 100% disability rating — what does that mean for my taxes in Texas?", a: "A 100% service-connected disability rating qualifies you for a full property tax exemption on your Texas primary residence. This eliminates your entire property tax liability — which typically runs $3,900 to $4,900 per year on a median Killeen home. File with Bell County Appraisal District after closing using your VA award letter. The exemption does not apply automatically — you must file." },
              { q: "Does USDA financing work near Fort Hood?", a: "Some addresses in Copperas Cove and rural areas west of the corridor qualify for USDA Rural Development financing, which may not require a down payment and has no monthly mortgage insurance. The trade-off is that the property must be in an eligible rural area as defined by USDA, income limits apply, and the home must be a primary residence. We check USDA eligibility for every buyer in the corridor at no cost." },
              { q: "Can I use down payment assistance with a VA loan?", a: "VA loans may not require a down payment for eligible borrowers, so standard DPA programs are often not needed. However, some DPA programs can be used to cover VA closing costs in certain circumstances. If you are not VA eligible, FHA plus DPA is a strong alternative — with programs like TDHCA My First Texas Home available statewide with a 620 minimum credit score." },
              { q: "What happens if I get PCS orders before I finish building?", a: "If you are under contract on a new construction home and receive orders before closing, there are several options. VA allows you to close on the home and immediately convert it to a rental property. Loan assumption is available on VA loans, meaning a future buyer can take over your loan at your original rate. Or in some cases, the builder contract can be transferred or exited depending on the contract terms. Tell us your situation and we will model all three scenarios." },
            ];

export default KilleenVaLoan;
