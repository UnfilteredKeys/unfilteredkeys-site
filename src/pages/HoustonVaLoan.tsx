import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const bookingUrl = BOOKING_LINKS.homebuyer;
const apply = "https://scl.my1003app.com/554554/register";
const faqs = [
  {
    "q": "Can I use a VA loan if I'm in the Guard or Reserve?",
    "a": "Often, yes. Eligibility depends on your years of service or qualifying active-duty time. Your Certificate of Eligibility confirms it."
  },
  {
    "q": "Can I buy a home in a flood zone with a VA loan?",
    "a": "Yes. If it's in a high-risk flood zone, flood insurance is required. Get a quote early because it affects your payment."
  },
  {
    "q": "Can I use my VA loan more than once?",
    "a": "Yes. The benefit is reusable. If you still have a VA loan open, you may still have remaining entitlement to buy again."
  },
  {
    "q": "What does a 100% disability rating mean for my Houston property taxes?",
    "a": "Texas offers a full property tax exemption on your homestead if you're rated 100% disabled or unemployable. You apply through your county appraisal district after you buy."
  },
  {
    "q": "Do I have to use the builder's lender?",
    "a": "No. Builders often offer incentives for using their lender, but you're free to compare. Get both offers in writing."
  },
  {
    "q": "Can I buy before I separate from the military?",
    "a": "In many cases, yes, with the right documentation of your post-service income or job offer. Let's talk about timing."
  }
];
const who = [
  "Ellington Field Joint Reserve Base, home to Texas Air National Guard, Army Reserve, Navy Reserve, Marine Corps Reserve, and Coast Guard units",
  "Veterans who work in the Texas Medical Center, energy, aerospace, and the Port",
  "Service members transitioning out and choosing Houston for jobs and no state income tax",
  "Surviving spouses who may be eligible for the benefit"
];
const benefits = [
  "No monthly mortgage insurance. Most loans with a small down payment charge it. VA doesn't.",
  "$855,400: the 2027 conforming loan limit for a one-unit home in most Texas counties (effective January 1, 2027). With full entitlement, VA doesn't cap how much you can borrow. Lenders still set their own limits. If part of your entitlement is tied up in another VA loan, the county limit is used to work out whether a down payment may be needed.",
  "The VA funding fee is a one-time fee that can be rolled into the loan. Veterans receiving VA disability compensation are generally exempt.",
  "Sellers can contribute toward your costs, which can make a big difference in how much cash you need at closing."
];
const localDetails = [
  "Flood zones: VA loans work in flood zones, but if the home is in a high-risk zone, flood insurance is required, and it can change your payment a lot. Check the flood zone before you fall in love with the house.",
  "MUD and PID taxes: Many Houston suburbs, especially new communities, have extra special-district taxes on top of regular property taxes. Two homes at the same price can have very different monthly payments.",
  "New construction: Builders will often push their in-house lender with incentives. Sometimes it's a good deal, sometimes it's not. Get a second opinion before you sign. Comparing costs you nothing.",
  "Disability property tax exemptions: Texas veterans with a 100% service-connected disability rating (or rated unemployable) can be fully exempt from property taxes on their homestead. Veterans with lower ratings may qualify for a partial exemption based on their rating. That can lower your monthly payment, and I factor it in when we plan your budget.",
  "Texas Veterans Land Board: Texas offers state veteran home loan programs that can work alongside your benefit. Ask me if one fits your situation."
];
const places = [
  "Near Ellington Field: Clear Lake, League City, Pearland, Friendswood, Webster",
  "West: Katy, Cypress, Fulshear",
  "North: Spring, The Woodlands, Conroe, Humble, Atascocita",
  "Southwest: Sugar Land, Missouri City, Richmond"
];
const agentPromises = [
  "I review the file upfront, so the approval holds up at closing.",
  "I know the VA appraisal process, including the Tidewater process, which gives us a chance to send the appraiser more sales data before a value comes in low.",
  "I communicate with you directly, so you're never chasing updates."
];
const intro = "Houston isn't a base town, and that's exactly why VA buyers here get underserved. Plenty of lenders treat a VA loan like a checkbox. I've built my business on them. Whether you served, you're still serving, or you're the agent writing the offer, here's what actually matters when you use a VA loan in Houston.";
const disclaimer = "This page is for educational purposes only and does not constitute a loan commitment or rate guarantee. VA eligibility is determined by the Department of Veterans Affairs. Property tax exemptions are determined by your county appraisal district. All loans subject to credit approval, property eligibility, and program guidelines. Shalanda Smith, NMLS #554554 | Secure Choice Lending, NMLS #1689518. Equal Housing Opportunity.";

function Actions({ bookFirst = false }: { bookFirst?: boolean }) {
  const application = <Button asChild size="lg"><a href={apply} target="_blank" rel="noopener noreferrer">Apply Now</a></Button>;
  const booking = <Button asChild size="lg" variant="outline" className="hva-outline"><a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book a Free Call</a></Button>;
  return <div className="hva-actions">{bookFirst ? <>{booking}{application}</> : <>{application}{booking}</>}</div>;
}

function Section({ title, children, tone = "" }: { title: string; children: ReactNode; tone?: string }) {
  return <section className={`hva-section ${tone}`}><div className="hva-container"><h2 className="hva-heading">{title}</h2><div className="hva-copy">{children}</div></div></section>;
}

function List({ items }: { items: string[] }) {
  return <ul className="hva-list">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export default function HoustonVaLoan() {
  return <div className="houston-va">
    <SEO title="VA Loans Houston TX | Veterans, Guard & Reserve | Keys by Shalanda"
      description="VA loan guide for Houston veterans, Guard and Reserve members, and the agents who serve them. Flood zones, MUD taxes, new construction, and disability tax exemptions explained in plain English."
      canonical="/houston-va-loan" faqs={faqs} />
    <section className="hva-section hva-hero"><div className="hva-container">
      <h1 className="hva-title">VA Loans in Houston, TX: The Guide for Veterans, Guard &amp; Reserve, and the Agents Who Serve Them</h1>
      <p className="hva-copy">{intro}</p>
      <Actions bookFirst />
    </div></section>
    <Section title="Who Buys With a VA Loan in Houston">
      <p className="mb-5">Houston has a large military and veteran community, even without a big active-duty base:</p>
      <List items={who} />
    </Section>
    <Section title="Guard or Reserve? You May Already Qualify." tone="bg-muted">
      <p>A lot of Guard and Reserve members assume the VA loan isn't for them. Many are eligible through years of service or qualifying active-duty time. The fastest way to know is to pull your Certificate of Eligibility. I can help you request it, usually in minutes.</p>
    </Section>
    <Section title="The VA Loan in Plain English">
      <List items={benefits} />
      <div className="hva-links"><Link to="/calculators/va-funding-fee">VA Funding Fee Calculator</Link><Link to="/calculators/va-entitlement">VA Entitlement Calculator</Link></div>
    </Section>
    <Section title="The Houston Stuff Nobody Tells You" tone="hva-dark">
      {localDetails.map(detail => <p key={detail}>{detail}</p>)}
      <div className="hva-links"><Link to="/va-appraisal-checklist">VA Appraisal Checklist</Link></div>
    </Section>
    <Section title="Where Houston Veterans Are Buying" tone="bg-muted">
      <List items={places} />
      <p className="mt-6">Every area has its own flood, MUD, and commute trade-offs. Tell me where you work and I'll help you compare.</p>
    </Section>
    <Section title="For Houston Agents: How to Win With VA Offers">
      <p className="mb-5">VA offers have a reputation they don't deserve. Most VA headaches come from lenders who don't do VA every day. Here's what I do differently:</p>
      <List items={agentPromises} />
      <p className="mt-6">Got a VA buyer? Let's talk before you write the offer.</p>
      <Button asChild size="lg" className="mt-6 h-auto min-h-[50px] whitespace-normal"><a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book a Free Call</a></Button>
    </Section>
    <Section title="What Houston VA Buyers Ask Us Most">
      <div className="flex flex-col gap-3">{faqs.map(faq => <details className="hva-faq" key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div>
    </Section>
    <Section title="Explore More VA Loan Resources" tone="bg-muted">
      <div className="hva-links"><Link to="/va-loan-texas">VA Loans in Texas</Link><Link to="/va-loan-faq-texas">VA Loan FAQ</Link><Link to="/calculators/bah-housing-budget">BAH &amp; Housing Budget Calculator</Link><Link to="/houston-tx-mortgage">Houston Mortgage Guide</Link></div>
    </Section>
    <section className="hva-section hva-dark"><div className="hva-container">
      <h2 className="hva-heading">Shalanda Smith</h2>
      <p className="hva-copy">NMLS #554554 · Keys by Shalanda · Powered by Secure Choice Lending · Licensed in Texas</p>
      <Actions />
      <p className="mt-5">Or call/text: <a className="hva-contact" href="tel:2549359331">254-935-9331</a></p>
    </div></section>
    <section className="hva-compliance"><div className="hva-container"><p className="max-w-[880px] text-xs leading-7">{disclaimer}</p></div></section>
  </div>;
}
