import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const faqs = [
  {
    q: "Can I keep my VA loan if I move out of the country?",
    a: "Yes. You can keep the loan and rent the home out once you've met the occupancy requirement. Your entitlement on that loan stays in use until it's paid off.",
  },
  {
    q: "Can I refinance my Texas home while living abroad?",
    a: "Sometimes. VA Streamline refinances may be possible because they only require prior occupancy. Other refinances depend on your income and how the property is classified.",
  },
  {
    q: "Will lenders count income from a foreign job?",
    a: "Many won't, or will require extra documentation. That's why refinancing before you leave, while you have U.S. income, is often easier.",
  },
  {
    q: "Does renting out my house change my property taxes?",
    a: "Usually, yes. Your Texas homestead exemption ends when the home is no longer your primary residence.",
  },
];

const rentalDetails = [
  "Your homestead exemption ends once it's no longer your main home. Your property taxes, and your monthly payment if taxes are escrowed, will likely go up.",
  "You'll need a landlord insurance policy, not a homeowner's policy.",
  "If it's a VA loan, that portion of your VA entitlement (the backing that lets you buy with no down payment) stays tied up until the loan is paid off.",
  "Plan for a property manager. Fixing a leaky water heater from 3,000 miles away is not the vibe.",
];

const container = "mx-auto max-w-[1120px] px-6";
const heading = "mb-5 text-2xl font-semibold leading-tight md:text-3xl";
const paragraph = "max-w-[760px] text-base leading-relaxed md:text-lg";
const section = "py-12 md:py-16";

function PlannerLink({ arrow = false }: { arrow?: boolean }) {
  return (
    <Button asChild size="lg" className="h-auto min-h-12 w-full whitespace-normal px-6 py-3 text-base font-semibold sm:w-auto">
      <Link to="/moving-abroad-planner">
        Find My Best Option{arrow && <ArrowRight aria-hidden="true" />}
      </Link>
    </Button>
  );
}

export default function MovingAbroadTexasHome() {
  return (
    <div className="moving-abroad bg-background text-foreground">
      <SEO
        title="Moving Abroad? Your Texas Home Options | Keys by Shalanda"
        description="Leaving the U.S. and own a Texas home? Keep it, rent it, sell it, or refinance first. Plain-language options from a Senior Loan Originator who lives abroad."
        canonical="/moving-abroad-texas-home"
        faqs={faqs}
      />

      <section className="bg-secondary py-12 text-secondary-foreground md:py-16">
        <div className={container}>
          <h1 className="mb-6 max-w-[850px] text-3xl font-semibold leading-tight md:text-5xl">
            Moving Out of the Country? Here's What to Do With Your Texas Home.
          </h1>
          <p className={`${paragraph} mb-8`}>
            You're planning a life somewhere else. Your mortgage didn't get the memo. Before you pack, you've got real decisions to make about the house, and some of them get harder once you're gone. I'm a Senior Loan Originator who lives abroad, so I've had to work through this myself. Here are your Texas home options, in plain English.
          </p>
          <PlannerLink arrow />
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Option 1: Keep It and Rent It Out</h2>
          <p className={`${paragraph} mb-5`}>Lots of people keep the house as a rental and an anchor back home. A few things change when you do:</p>
          <ul className="max-w-[760px] list-disc space-y-4 pl-5 text-base leading-relaxed marker:text-primary md:text-lg">
            {rentalDetails.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </div>
      </section>

      <section className={`${section} bg-card text-card-foreground`}>
        <div className={container}>
          <h2 className={heading}>Option 2: Sell Before You Go</h2>
          <p className={paragraph}>Selling gives you a clean break and cash in hand. If you have a VA loan, selling and paying it off can restore your full entitlement for a future purchase. Talk to a CPA about taxes on the sale before you list.</p>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Option 3: Refinance Before You Leave</h2>
          <p className={`${paragraph} mb-8`}>This is the one people miss. Right now you have a U.S. job, U.S. pay stubs, and a U.S. address, which is exactly what lenders want to see. Once your income comes from a foreign employer, many lenders won't count it. If a lower payment or cash from your equity is part of your plan, the timing matters.</p>
          <aside className="max-w-[850px] rounded-lg border-l-4 border-primary bg-secondary p-6 text-secondary-foreground md:p-8">
            <p className="text-base leading-relaxed">Straight talk: If you already know you're moving out soon, you can't refinance as if you'll keep living there. Lying about occupancy is mortgage fraud, period. The good news: there are legitimate ways to structure this. Tell your loan officer your real plan.</p>
          </aside>
        </div>
      </section>

      <section className={`${section} bg-card text-card-foreground`}>
        <div className={container}>
          <h2 className={heading}>Already Moved? You Still Have Options</h2>
          <ul className="max-w-[760px] list-disc space-y-4 pl-5 text-base leading-relaxed marker:text-primary md:text-lg">
            <li>VA borrowers: A VA Streamline Refinance (IRRRL) only requires that you lived in the home at some point. You may be able to lower your rate even after you've moved out.</li>
            <li>Managing from abroad: Set up autopay, keep a U.S. bank account active, and keep your credit in use with at least one U.S. card.</li>
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <h2 className={`${heading} max-w-[850px]`}>Stay in Your Lane (and Make Sure Your Pros Stay in Theirs)</h2>
          <p className={paragraph}>I handle the mortgage side. For taxes, visas, residency, and foreign property, you want a CPA who understands expat taxes and an immigration attorney in your new country.</p>
        </div>
      </section>

      <section className={`${section} bg-card text-card-foreground`}>
        <div className={container}>
          <h2 className={heading}>FAQ</h2>
          <div className="max-w-[880px] space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-lg border border-border bg-background px-5 py-4 md:px-6">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span>{faq.q}</span>
                  <Plus className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-base leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${section} bg-secondary text-secondary-foreground`}>
        <div className={container}>
          <h2 className={`${heading} max-w-[850px]`}>Let's Map Your Plan Before You Board the Plane</h2>
          <p className={`${paragraph} mb-8`}>A short call now can save you a lot of headaches from overseas.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <PlannerLink />
            <Button asChild variant="outline" size="lg" className="h-auto min-h-12 border-secondary-foreground/50 bg-transparent px-6 py-3 text-base font-semibold text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
              <a href={BOOKING_LINKS.discovery} target="_blank" rel="noopener noreferrer">Talk to Shalanda</a>
            </Button>
          </div>
          <p className="mt-10 max-w-[850px] border-t border-secondary-foreground/20 pt-6 text-xs leading-relaxed">
            This page is for educational purposes only and is not tax, legal, or immigration advice. Not a commitment to lend. All loans subject to credit approval, property eligibility, and program guidelines. Shalanda Smith, NMLS #554554 | Secure Choice Lending, NMLS #1689518. Equal Housing Opportunity.
          </p>
        </div>
      </section>
    </div>
  );
}