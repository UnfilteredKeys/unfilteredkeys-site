import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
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

/* ── BAH DATA ──────────────────────────────────────────────────────────────── */
const bahRows = [
  { grade: "E-5", bah: "$1,719" },
  { grade: "E-6", bah: "$1,977" },
  { grade: "E-7", bah: "$2,115" },
  { grade: "O-3", bah: "$2,367" },
  { grade: "O-4", bah: "$2,649" },
];

/* ── NEIGHBORHOODS ─────────────────────────────────────────────────────────── */
const neighborhoods = [
  { name: "Copperas Cove", price: "$210K–$245K", color: "var(--cl-cognac-ink)", tag: "West gate access", desc: "Most residents are Fort Hood families or veterans. Copperas Cove ISD. Closest city to the west gate — minimal commute, maximum affordability." },
  { name: "Kempner", price: "$195K–$235K", color: "var(--cl-charcoal)", tag: "USDA-eligible · Rural", desc: "Lampasas County. Some addresses qualify for USDA financing, which may not require a down payment. Quieter, larger lots, longer drive to post but significant savings on purchase price." },
  { name: "Lampasas", price: "$210K–$250K", color: "var(--cl-taupe-strong)", tag: "Small town · Strong schools", desc: "20 miles west on US-190. Small town with strong school district. Popular with veterans who want distance from the base community and a slower pace." },
  { name: "Gatesville", price: "$185K–$225K", color: "var(--cl-olive-mid)", tag: "Most affordable · Coryell County", desc: "Most affordable in Coryell County. About 25 miles north of Copperas Cove. Rural setting. For buyers who prioritize land and space over commute time." },
];

/* ── BUILDERS ──────────────────────────────────────────────────────────────── */
const productionBuilders = ["Flintrock Builders", "Stylecraft Builders", "WayFinder Builders", "J Clark Homes"];
const customBuilders = ["Barnes Homebuilders", "John D. Bowen Construction", "Dustin Dewald Custom Homes"];

/* ── TEXAS-SPECIFIC ────────────────────────────────────────────────────────── */
const texasItems = [
  { badge: "Property taxes", body: "Coryell County runs 1.60%–1.95% of assessed value annually — lower than Bell County. Property taxes here run about 1.60% to 1.95% of the home's value each year, so build them into your monthly budget. We always quote your full PITI — never just principal and interest." },
  { badge: "USDA overlap", body: "Several Copperas Cove and Kempner zip codes qualify for USDA Rural Development financing. VA-eligible buyers rarely need it, but family members or non-veteran co-borrowers may benefit." },
  { badge: "VA disability exemption", body: "100% service-connected disability = full property tax exemption on your Texas primary residence. File with Coryell County Appraisal District after closing using your VA award letter." },
  { badge: "Homestead exemption", body: "Texas takes $140,000 off your primary home's value before school taxes are figured, or $200,000 if you're 65 or older or have a qualifying disability. File Form 50-114 with Coryell Central Appraisal District after you close. It isn't automatic, and what you save depends on your school district's tax rate." },
  { badge: "Option period", body: "Texas contracts give you 5–10 days to back out for any reason and keep your earnest money. Use it for inspection. Don't waive it to look competitive — especially on new construction." },
];

/* ── COMMON SCENARIOS ──────────────────────────────────────────────────────── */
const scenarios = [
  "Active duty at Fort Hood's west gate buying in Copperas Cove to eliminate the commute — first VA loan use, full entitlement available.",
  "Veteran separating from service, staying in the area, wants to own rather than rent near former duty station.",
  "E-5 or below whose BAH doesn't fully cover a Killeen payment — Copperas Cove brings the purchase price down enough to close the gap.",
  "Veteran buyer targeting Kempner or Gatesville for acreage — VA loans can finance rural properties with well and septic when the property meets MPRs.",
];

/* ── COMPONENT ─────────────────────────────────────────────────────────────── */
const CopperasCoveVALoan = () => {
  return (
    <>
      <SEO {...seoMeta.copperasCoveVaLoan} />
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
          .kvl-neighborhood-grid{grid-template-columns:1fr!important}
        }
      ` }} />

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section className="kvl-hero" style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad, paddingBottom: 56 }}>
        <div style={container}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid var(--cl-cognac)`, borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--cl-cognac)", flexShrink: 0 }} />
            <span style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-cognac-ink)", letterSpacing: "0.04em" }}>Fort Hood West Gate · Coryell County · VA Loan Specialist</span>
          </div>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: 42, fontWeight: 700, color: "var(--cl-charcoal)", lineHeight: 1.15, marginBottom: 20, maxWidth: 780 }}>
            Buying a Home Near Fort Hood's West Gate:<br />
            <em style={{ color: "var(--cl-cognac-ink)", fontStyle: "italic" }}>The Copperas Cove, TX VA Loan Guide</em>
          </h1>
          <p style={{ fontSize: 17, color: "var(--cl-taupe-strong)", lineHeight: 1.65, maxWidth: 620, marginBottom: 32 }}>
            Copperas Cove sits at Fort Hood's west gate — the most affordable city in the corridor and one of the few Texas markets where eligible VA buyers may be able to buy without a down payment and still come in under $250K.
          </p>
          <div className="kvl-hero-btns" style={{ display: "flex", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
            <a href={apply} target="_blank" rel="noopener noreferrer" className="kvl-hero-btn" style={{ backgroundColor: "var(--cl-olive)", color: "var(--cl-white)", fontWeight: 600, fontSize: 15, padding: "14px 32px", borderRadius: radius, textDecoration: "none", textAlign: "center" }}>Apply Now</a>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="kvl-hero-btn" style={{ border: `1.5px solid var(--cl-olive)`, color: "var(--cl-olive)", fontWeight: 600, fontSize: 15, padding: "14px 32px", borderRadius: radius, textDecoration: "none", background: "transparent", textAlign: "center" }}>Book a Free Call</a>
          </div>
          <hr style={{ border: "none", borderTop: "1px solid var(--cl-line)", marginBottom: 24 }} />
          <div className="kvl-trust-strip" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {["VA Specialist · All Branches", "West Gate Access", "Coryell County Market", "Fast, Predictable Closings", "50+ Lender Network"].map(t => (
              <span key={t} style={{ fontSize: 11, fontFamily: "'Outfit', sans-serif", color: "var(--cl-taupe-strong)", border: "1px solid var(--cl-line)", borderRadius: 999, padding: "5px 14px", letterSpacing: "0.03em" }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. BAH MATH ─────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-white)", ...sectionPad }}>
        <div style={container}>
          <p style={tag()}>Buy or rent?</p>
          <h2 style={h2Style()}>Should you buy near Fort Hood's west gate? Here's the math.</h2>
          <p style={subStyle()}>Most west gate families ask the same question. Here's the honest answer — by pay grade.</p>

          <div style={{ overflowX: "auto", marginBottom: 24 }}>
            <table className="kvl-table" style={{ width: "100%", borderCollapse: "collapse", borderRadius: radius, overflow: "hidden" }}>
              <thead>
                <tr style={{ backgroundColor: "var(--cl-stone)" }}>
                  <th style={{ color: "var(--cl-charcoal)", fontWeight: 600 }}>Pay Grade</th>
                  <th style={{ color: "var(--cl-charcoal)", fontWeight: 600 }}>BAH w/ Dependents</th>

                </tr>
              </thead>
              <tbody>
                {bahRows.map((r, i) => (
                  <tr key={r.grade} style={{ backgroundColor: i % 2 === 0 ? "var(--cl-ivory)" : "var(--cl-white)" }}>
                    <td style={{ fontWeight: 600, color: "var(--cl-charcoal)" }}>{r.grade}</td>
                    <td style={{ color: "var(--cl-taupe-strong)" }}>{r.bah}</td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 15, color: "var(--cl-taupe-strong)", lineHeight: 1.65, marginBottom: 28 }}>
            See how your BAH compares to an estimated payment in the{" "}
            <Link to="/calculators/bah-housing-budget" style={{ color: "var(--cl-cognac-ink)", fontWeight: 600 }}>BAH &amp; Buying Power Calculator</Link>.
          </p>

          <div style={{ borderLeft: `4px solid var(--cl-charcoal)`, backgroundColor: "var(--cl-ivory)", borderRadius: radius, padding: "20px 24px" }}>
            <p style={{ fontSize: 15, color: "var(--cl-charcoal)", lineHeight: 1.65, margin: 0 }}>
              Renting a 3BR in Copperas Cove runs $1,300–$1,600/month. If your payment lands close to what you pay in rent, buying lets you build equity instead. Whether your BAH covers the full payment depends on the price, rate, taxes and insurance, so run your numbers before you shop.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. MARKET STATS ─────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-stone)", ...sectionPad }}>
        <div style={container}>
          <p style={tag(copper)}>The Copperas Cove market</p>
          <h2 style={h2Style(white)}>Why the west gate is the corridor's best value</h2>
          <div className="kvl-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 36 }}>
            {[
              { stat: "~$220K", note: "median home price — most affordable in the Fort Hood corridor", valueColor: copper },
              { stat: "1.60%–1.95%", note: "Coryell County property tax — lower than Bell County", valueColor: white },
              { stat: "0.15–0.5 acres", note: "typical lot size — larger than comparable Killeen homes at the same price", valueColor: white },
            ].map(s => (
              <div key={s.note} style={{ backgroundColor: "rgba(255, 255, 255, 0.6)", borderRadius: radius, padding: 24, textAlign: "center" }}>
                <p style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Lora', serif", color: s.valueColor, marginBottom: 10 }}>{s.stat}</p>
                <p style={{ fontSize: 13, color: "var(--cl-taupe-strong)", margin: 0, lineHeight: 1.55 }}>{s.note}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 15, color: "var(--cl-taupe-strong)", lineHeight: 1.7, margin: 0, maxWidth: 880 }}>
            Copperas Cove doesn't get the attention Killeen does — and that's exactly why buyers who know the corridor choose it. You're five minutes from the west gate, your property tax rate is lower than Bell County, and your dollar buys more land. New construction here tends to sit on larger lots than what Killeen builders offer at the same price. The city has a genuine small-town feel — local restaurants, community events, a slower pace — without sacrificing proximity to Fort Hood. For veterans separating from service who want to put down roots near the base without living in a high-turnover military neighborhood, Copperas Cove is consistently the answer.
          </p>
        </div>
      </section>

      {/* ── 4. NEIGHBORHOODS ────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-tint)", ...sectionPad }}>
        <div style={container}>
          <p style={tag()}>Know the area</p>
          <h2 style={h2Style()}>Copperas Cove and the surrounding west-side towns</h2>
          <p style={subStyle()}>Most west gate buyers consider one of four areas. Here's how they compare on price, character, and commute.</p>

          <div className="kvl-neighborhood-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {neighborhoods.map(n => (
              <div key={n.name} style={{ backgroundColor: "var(--cl-white)", borderRadius: radius, padding: 24, border: `1px solid rgba(41, 43, 39, 0.1)` }}>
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

      {/* ── 5. NEW CONSTRUCTION ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-white)", ...sectionPad }}>
        <div style={container}>
          <p style={tag()}>New construction</p>
          <h2 style={h2Style()}>New Construction in Copperas Cove</h2>
          <p style={{ fontSize: 16, color: "var(--cl-taupe-strong)", lineHeight: 1.7, maxWidth: 880, marginBottom: 36 }}>
            Unlike Killeen where national builders dominate and push captive lenders, Copperas Cove's new construction market is almost entirely local and regional builders. That means more flexibility to use outside financing — and in most cases, no pressure to use a builder's in-house lender at all.
          </p>

          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-taupe-strong)", fontFamily: "'Outfit', sans-serif", marginBottom: 12 }}>Production · Semi-Custom Builders</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
              {productionBuilders.map(b => (
                <span key={b} style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-cognac-ink)", backgroundColor: "var(--cl-tint)", padding: "6px 14px", borderRadius: 999 }}>{b}</span>
              ))}
            </div>
            <p style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--cl-taupe-strong)", fontFamily: "'Outfit', sans-serif", marginBottom: 12 }}>Custom · Acreage Builders</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {customBuilders.map(b => (
                <span key={b} style={{ fontSize: 12, fontFamily: "'Outfit', sans-serif", color: "var(--cl-charcoal)", backgroundColor: "rgba(41, 43, 39, 0.08)", padding: "6px 14px", borderRadius: 999 }}>{b}</span>
              ))}
            </div>
          </div>

          <div style={{ borderLeft: `4px solid var(--cl-cognac)`, backgroundColor: "var(--cl-ivory)", borderRadius: radius, padding: "20px 24px" }}>
            <p style={{ fontSize: 15, color: "var(--cl-charcoal)", lineHeight: 1.65, margin: 0 }}>
              Local builders here are generally open to outside lenders — but you still need to ask before your first visit. If you're touring a new construction community, tell us first. We'll confirm whether outside financing is welcome and whether the builder's incentive follows you to your own lender.
            </p>
          </div>
        </div>
      </section>

      {/* ── 6. TEXAS-SPECIFIC ───────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad }}>
        <div style={container}>
          <p style={tag(copper)}>Texas-specific</p>
          <h2 style={h2Style(white)}>Texas details that affect your payment and your taxes</h2>
          <p style={subStyle("#55514A")}>These apply to every buyer in Coryell County. Know them before you close.</p>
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

      {/* ── 7. COMMON SCENARIOS ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-tint)", ...sectionPad }}>
        <div style={container}>
          <p style={tag()}>Common scenarios</p>
          <h2 style={h2Style()}>Who we typically work with in Copperas Cove</h2>
          <p style={subStyle()}>Different situations call for different strategies. These are the most common ones we see at the west gate.</p>
          <div className="kvl-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {scenarios.map((s, i) => (
              <div key={i} style={{ backgroundColor: "var(--cl-white)", borderRadius: radius, padding: 24, border: `1px solid rgba(41, 43, 39, 0.1)`, borderLeft: `3px solid var(--cl-cognac)` }}>
                <p style={{ fontSize: 15, color: "var(--cl-charcoal)", lineHeight: 1.65, margin: 0 }}>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. PCS EXIT STRATEGY ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-tint)", border: `1px solid var(--cl-cognac)`, borderLeft: "none", borderRight: "none", ...sectionPad }}>
        <div style={container}>
          <p style={tag("#87512F")}>PCS exit strategy</p>
          <h2 style={{ ...h2Style("#292B27"), maxWidth: 700 }}>Get PCS orders before you can sell? Here are your options.</h2>
          <p style={subStyle("#87512F")}>Knowing your exits before you buy is what separates a strategy from a gamble. In Copperas Cove, rental demand is driven by Fort Hood west gate proximity — that matters for both options below.</p>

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
                VA requires occupancy at origination — not forever. Once you PCS, you can rent the property. Copperas Cove's rental market is driven by Fort Hood west gate proximity — a steady stream of incoming military families need housing on this side of the corridor. With the right property manager, you can own and operate from any duty station.{" "}
                <Link to="/pcs-to-portfolio" style={{ color: "var(--cl-cognac-ink)", fontWeight: 600, textDecoration: "none" }}>Military wealth strategy guide →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. INTERNAL LINKS ───────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-ivory)", ...sectionPad }}>
        <div style={container}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 32, fontWeight: 700, color: "var(--cl-charcoal)", textAlign: "center", marginBottom: 40 }}>Explore More VA Loan Resources</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {[
              { title: "VA Loan Texas — Full Guide", desc: "Everything Texas veterans need to know about VA loan eligibility, entitlement, and the buying process.", to: "/va-loan-texas", label: "Read the Full Guide →" },
              { title: "Killeen VA Loan Guide", desc: "Buying on the main gate side? Full Killeen guide with neighborhoods, builders, and BAH math.", to: "/killeen-va-loan", label: "Read the Killeen Guide →" },
              { title: "VA Loan FAQ — Texas", desc: "Every question Fort Hood and Texas veterans ask about entitlement, funding fees, BAH, and more.", to: "/va-loan-faq-texas", label: "Read the FAQ →" },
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

      {/* ── 10. CLOSING CTA ─────────────────────────────────────────────────── */}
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

      {/* ── 11. COMPLIANCE ──────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "var(--cl-stone)", padding: "40px 0" }}>
        <div style={{ ...container, textAlign: "center" }}>
          <p style={{ fontSize: 11, color: "var(--cl-taupe-strong)", lineHeight: 1.75, maxWidth: 800, margin: "0 auto", marginBottom: 16 }}>
            Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518 · Licensed in Texas · Equal Housing Opportunity · This page is for educational purposes only and does not constitute a loan commitment or rate guarantee. BAH figures based on 2027 DoD rates, effective January 1, 2027. Coryell County market data subject to change.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", fontSize: 12 }}>
            <Link to="/va-loan-texas" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none" }}>VA Loans Texas</Link>
            <Link to="/killeen-va-loan" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none" }}>Killeen VA Loan</Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none" }}>Book a Free Call</a>
            <a href={apply} target="_blank" rel="noopener noreferrer" style={{ color: "var(--cl-cognac-ink)", textDecoration: "none" }}>Apply Now</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default CopperasCoveVALoan;
