import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";

const connect = "https://connect.securechoicelending.com/go/shalanda-smith";

const checks = [
  [
    "The monthly payment",
    "A home with higher property taxes or HOA dues can cost more each month than a similarly priced home across town. I compare taxes, insurance and dues for the address with your buyer's budget.",
  ],
  [
    "Cash at closing",
    "A larger seller credit is not always usable in full. If your offer proposes one, I check how much your buyer could actually apply to closing costs before you rely on that number.",
  ],
  [
    "The buyer's plan",
    "A business owner may need income documentation reviewed, an investor may need projected rent considered, and a new build may turn on the completion timeline. I look at the buyer's plan before it becomes a timing problem.",
  ],
];

const resources = [
  { to: "/calculators/texas-mortgage-payment", label: "Texas Mortgage Payment Calculator" },
  { to: "/self-employed-mortgages-texas", label: "Self-Employed & Asset-Based Mortgages" },
  { to: "/investors", label: "Investor Financing" },
  { to: "/construction-renovation-loans-texas", label: "Construction & Renovation" },
  { to: "/guide", label: "Texas Homebuyer Guide" },
  { to: "/va-loan-texas", label: "VA Loans in Texas" },
];

const tools = [
  ["Property Canvas", "Property details, an open house canvas, market analysis and a financing flyer."],
  ["Pre-approval updates", "Update an existing letter for our shared buyer within approved parameters when the price or terms change."],
  ["Jasper AI assistant", "Ask loan questions or work through a buyer scenario in plain English."],
  ["Studio and Creator Content", "Create marketing images, videos and social posts for your listings."],
  ["Seller Net Sheet", "Estimate seller proceeds after commissions, title and escrow."],
  ["Temporary Rate Buydown calculator", "Compare the cost of 3-2-1, 2-1 and 1-0 buydowns when discussing seller concessions."],
  ["QR Studio", "Create branded QR codes for signs, flyers and listings."],
  ["Your own CRM", "Manage contacts and follow-ups. I can't see your contacts or your data."],
];

function Section({ title, children, tone = "" }: { title: string; children: ReactNode; tone?: string }) {
  return <section className={`hva-section ${tone}`}><div className="hva-container"><h2 className="hva-heading">{title}</h2><div className="hva-copy">{children}</div></div></section>;
}

function ConnectButton({ label }: { label: string }) {
  return <div className="hva-actions"><Button asChild size="lg"><a href={connect} target="_blank" rel="noopener noreferrer">{label}</a></Button></div>;
}

export default function Agents() {
  return <div className="houston-va agents-page">
    <SEO
      title="For Texas Real Estate Agents | Keys by Shalanda"
      description="For Texas real estate agents: review the payment, cash at closing and buyer plan before an offer, with buyer resources and Secure Choice Connect tools."
      canonical="/agents"
    />
    <section className="hva-section hva-hero"><div className="hva-container">
      <p className="agent-eyebrow">For Texas real estate agents</p>
      <h1 className="hva-title">A financing partner for your next offer</h1>
      <p className="hva-copy agent-intro">Two homes can have the same asking price and very different monthly payments. Before your buyer makes an offer, let’s look at the numbers for that address.</p>
      <p className="agent-byline">I’m Shalanda Smith, a Senior Loan Originator with 20+ years in banking and lending.</p>
    </div></section>

    <Section title="What I check before you write an offer">
      <div className="agent-checks">
        {checks.map(([title, body]) => <article className="agent-check" key={title}><h3>{title}</h3><p>{body}</p></article>)}
      </div>
      <p className="agent-contract">Under contract, I communicate issues, next steps and timing as they develop, without promising outcomes or sharing private information.</p>
    </Section>

    <Section title="Resources for your buyers" tone="bg-muted">
      <div className="agent-resources">
        {resources.map((resource) => <Link className="agent-resource" to={resource.to} key={resource.to}>{resource.label}</Link>)}
      </div>
    </Section>

    <Section title="Secure Choice Connect: tools for agents, at no cost">
      <p>Secure Choice built Connect for real estate agents. It is secure and available to you at no cost.</p>
      <div className="agent-tools">
        {tools.map(([name, description]) => <article className="agent-tool" key={name}><h3>{name}</h3><p>{description}</p></article>)}
      </div>
      <ConnectButton label="Get access to Connect" />
    </Section>

    <section className="hva-section agent-close"><div className="hva-container">
      <h2 className="hva-heading">Let's talk about your next buyer.</h2>
      <ConnectButton label="Open my Secure Choice Connect page" />
      <p className="agent-phone">Call or text: <a className="hva-contact" href="tel:2549359331">254-935-9331</a></p>
    </div></section>
  </div>;
}
