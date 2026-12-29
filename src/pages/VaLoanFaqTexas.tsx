import { useState } from "react";
import SEO from "@/components/SEO";
import MortgageBriefInvite from "@/components/MortgageBriefInvite";
import { seoMeta } from "@/lib/seoData";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const navy = "var(--cl-charcoal)";
const copper = "var(--cl-cognac-ink)";
const ivory = "var(--cl-charcoal)";
const white = "var(--cl-charcoal)";
const textPrimary = "var(--cl-charcoal)";
const textSecondary = "var(--cl-taupe-strong)";
const border = "var(--cl-charcoal)";

const BOOKING_URL = BOOKING_LINKS.discovery;
const APPLY = "https://scl.my1003app.com/554554/register";

const container: React.CSSProperties = { maxWidth: 960, margin: "0 auto", padding: "0 24px" };
const h2Style: React.CSSProperties = {
  fontFamily: "'Lora', serif",
  fontSize: "clamp(22px,2.6vw,30px)",
  fontWeight: 700,
  color: "var(--cl-charcoal)",
  marginBottom: 24,
};

type QA = { q: string; a: string; link?: { text: string; href: string } };
type Category = { title: string; items: QA[] };

const categories: Category[] = [
  {
    title: "Eligibility & Entitlement",
    items: [
      {
        q: "Can I use my VA loan more than once?",
        a: "Yes. The VA loan benefit is not a one-time deal. As long as you have entitlement remaining or restored, you can use it again — even multiple times in your lifetime. Selling a previous home and paying off the prior VA loan typically restores full entitlement.",
      },
      {
        q: "I still have a VA loan from a previous duty station — can I buy in Killeen with another VA loan?",
        a: "Often, yes. This is called a second-tier VA loan or bonus entitlement. If you have remaining entitlement, you can keep the first home (often as a rental) and use a new VA loan on a primary residence near Fort Hood. We run the entitlement math before you write an offer so you know exactly what you can borrow.",
      },
      {
        q: "How do I get my Certificate of Eligibility (COE)?",
        a: "The fastest way is through the VA Health and Benefits app or VA.gov. As your lender, I can also pull it directly through the VA portal in most cases — usually within minutes. You don't need to chase paperwork before talking to me.",
      },
      {
        q: "Does my disability rating affect my VA loan eligibility?",
        a: "It doesn't change whether you qualify, but it does change your costs. Veterans receiving VA disability compensation at any rating level are exempt from the VA funding fee. At 100% service-connected disability, you may also qualify for a full Texas property tax exemption on your primary residence.",
      },
      {
        q: "Can surviving spouses use the VA loan benefit?",
        a: "Yes. Eligible surviving spouses of veterans who died in service, from a service-connected disability, or who were 100% disabled can qualify for the VA loan — including the funding fee exemption.",
      },
    ],
  },
  {
    title: "Money & Costs",
    items: [
      {
        q: "What is the VA funding fee and how much is it?",
        a: "The funding fee is a one-time charge that helps fund the VA loan program. For first-time use with no down payment, it's 2.15% of the loan amount. Subsequent use is 3.30%. Putting money down lowers the funding fee. See VA's current funding fee table at va.gov. Veterans with a service-connected disability rating of 10% or higher have the funding fee waived entirely.",
        link: { text: "VA's current funding fee table", href: "https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/" },
      },
      {
        q: "Does BAH count as income for a VA loan?",
        a: "Yes — and it can be grossed up by 25% because it's non-taxable. That gross-up often makes the difference between qualifying or not, especially for E-5 through E-7 buyers near Fort Hood. We use your LES to document it.",
      },
      {
        q: "What are the VA loan limits in Texas for 2027?",
        a: "$855,400: the 2027 conforming loan limit for a one-unit home in most Texas counties (effective January 1, 2027). With full entitlement, VA doesn't cap how much you can borrow. Lenders still set their own limits. If part of your entitlement is tied up in another VA loan, the county limit is used to work out whether a down payment may be needed.",
      },
      {
        q: "Can the seller pay my closing costs?",
        a: "Yes. Sellers can pay up to 4% of the loan amount toward your concessions — including funding fee, prepaids, and even paying down debt to help you qualify. This is one of the most underused tools in VA financing, especially in slower markets where sellers want to make a deal.",
      },
    ],
  },
  {
    title: "Property & Process",
    items: [
      {
        q: "Will a VA appraisal kill my deal?",
        a: "Not if it's set up correctly. VA appraisals do have minimum property requirements (MPRs) — things like working HVAC, no chipped paint on pre-1978 homes, no active leaks. Most repairs are minor and negotiable. The bigger issue is value, and we coach you on writing offers that protect you if the appraisal comes in low.",
      },
      {
        q: "How long does a VA loan take to close?",
        a: "Every file is built upfront so your timeline stays predictable, including hard PCS report dates. VA loans are not slower than conventional when handled by a loan originator who works VA files daily. Where deals stall is usually the appraisal queue or seller-side title issues, not the VA itself.",
      },
      {
        q: "Can I buy a multi-family property with a VA loan?",
        a: "Yes — up to 4 units, as long as you live in one of them as your primary residence. This is one of the strongest wealth-building plays in the VA toolkit: eligible borrowers may be able to buy a fourplex without a down payment, rent the other three units, and let tenants pay the mortgage.",
      },
      {
        q: "What happens to my VA loan if I PCS?",
        a: "You have options. You can sell, rent the home out (VA loans don't require you to sell when you PCS), or have the loan assumed by another qualified buyer — including a civilian. The assumability of a VA loan at today's lower locked-in rate is a real asset when you go to sell.",
      },
    ],
  },
  {
    title: "Texas-Specific",
    items: [
      {
        q: "Does the VA disability property tax exemption apply to my VA loan home?",
        a: "Yes. Texas offers a full property tax exemption on your primary residence if you have a 100% service-connected disability rating (or are rated as individually unemployable). Partial ratings receive scaled exemptions: 70-90% rating = $12,000 off appraised value, 50-69% = $10,000, 30-49% = $7,500, 10-29% = $5,000. The exemption is filed with your county appraisal district after closing.",
      },
      {
        q: "Can I use a VA loan in the Killeen and Fort Hood area?",
        a: "Absolutely — this is the heart of what I do. I work with active duty soldiers, retirees, and PCS-ing families across Killeen, Harker Heights, Copperas Cove, Nolanville, and Belton every week. If you're heading to Fort Hood, register with a realtor before visiting builder model homes so your representation is protected.",
      },
    ],
  },
];

function FAQItem({ qa }: { qa: QA }) {
  const [open, setOpen] = useState(false);
  // Native <details> keeps every answer in the prerendered HTML; collapsed answers are hidden by the browser.
  return (
    <details
      className="va-faq-item"
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      style={{ borderBottom: `1px solid var(--cl-line)` }}
    >
      <summary
        style={{
          listStyle: "none",
          padding: "20px 0",
          cursor: "pointer",
          fontFamily: "'Outfit', sans-serif",
          fontSize: 17,
          fontWeight: 600,
          color: "var(--cl-charcoal)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <span>{qa.q}</span>
        <span aria-hidden="true" style={{ color: "var(--cl-cognac-ink)", fontSize: 22, lineHeight: 1, flexShrink: 0 }}>
          {open ? "−" : "+"}
        </span>
      </summary>
      <div
        style={{
          padding: "0 0 20px",
          fontSize: 16,
          lineHeight: 1.7,
          color: "var(--cl-taupe-strong)",
          fontFamily: "'Outfit', sans-serif",
          maxWidth: 760,
        }}
      >
        {qa.link && qa.a.includes(qa.link.text) ? (
          <>
            {qa.a.split(qa.link.text)[0]}
            <a href={qa.link.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--cl-cognac-ink)", textDecoration: "underline" }}>
              {qa.link.text}
            </a>
            {qa.a.split(qa.link.text).slice(1).join(qa.link.text)}
          </>
        ) : (
          qa.a
        )}
      </div>
    </details>
  );
}

export default function VaLoanFaqTexas() {
  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", color: "var(--cl-charcoal)" }}>
      <SEO {...seoMeta.vaLoanFaqTexas} faqs={categories.flatMap((c) => c.items)} />

      {/* HERO */}
      <section style={{ background: "var(--cl-stone)", color: "var(--cl-charcoal)", padding: "96px 0 80px" }}>
        <div style={container}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--cl-cognac-ink)",
              fontWeight: 600,
              marginBottom: 16,
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            VA Loan FAQ · Texas
          </div>
          <h1
            style={{
              fontFamily: "'Lora', serif",
              fontSize: "clamp(34px,5vw,56px)",
              fontWeight: 700,
              lineHeight: 1.1,
              margin: 0,
              color: "var(--cl-charcoal)",
            }}
          >
            VA Loan Questions. Straight Answers.
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              marginTop: 20,
              maxWidth: 680,
              color: "var(--cl-taupe-strong)",
            }}
          >
            The questions Fort Hood and Texas veterans actually ask — before, during, and after the process.
          </p>
        </div>
      </section>

      {/* FAQ CATEGORIES */}
      {categories.map((cat, i) => (
        <section
          key={cat.title}
          style={{
            background: i % 2 === 0 ? "var(--cl-ivory)" : "var(--cl-white)",
            padding: "72px 0",
          }}
        >
          <div style={container}>
            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--cl-cognac-ink)",
                fontWeight: 600,
                marginBottom: 12,
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Category {i + 1}
            </div>
            <h2 style={h2Style}>{cat.title}</h2>
            <div>
              {cat.items.map((qa) => (
                <FAQItem key={qa.q} qa={qa} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <MortgageBriefInvite variant="buyer" />

      {/* COPPER CTA */}
      <section style={{ background: "var(--cl-stone)", color: "var(--cl-charcoal)", padding: "72px 0" }}>
        <div style={{ ...container, textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "'Lora', serif",
              fontSize: "clamp(26px,3vw,36px)",
              fontWeight: 700,
              margin: 0,
              color: "var(--cl-charcoal)",
            }}
          >
            Ready to run your numbers?
          </h2>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              marginTop: 16,
              maxWidth: 600,
              marginLeft: "auto",
              marginRight: "auto",
              color: "var(--cl-charcoal)",
            }}
          >
            Book a free call — no pressure, no pitch. Just your file and a clear answer.
          </p>
          <div
            style={{
              marginTop: 32,
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                background: "var(--cl-olive)",
                color: "var(--cl-white)",
                padding: "14px 28px",
                borderRadius: 0,
                fontWeight: 700,
                fontSize: 15,
                textDecoration: "none",
              }}
            >
              Book a Free Call →
            </a>
            <a
              href={APPLY}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                background: "transparent",
                color: "var(--cl-olive)",
                padding: "14px 28px",
                borderRadius: 0,
                fontWeight: 600,
                fontSize: 15,
                textDecoration: "none",
                border: "1px solid var(--cl-olive)",
              }}
            >
              Apply Now
            </a>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section style={{ background: "var(--cl-ivory)", padding: "40px 0" }}>
        <div style={container}>
          <p
            style={{
              fontSize: 12,
              lineHeight: 1.6,
              color: "var(--cl-taupe-strong)",
              maxWidth: 820,
              margin: 0,
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            This page is for educational purposes only and does not constitute a loan commitment, rate guarantee, or offer to lend. All loans subject to credit approval. Shalanda Smith · NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · NMLS #1689518 · Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  );
}
