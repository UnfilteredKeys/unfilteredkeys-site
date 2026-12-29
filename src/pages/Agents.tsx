import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";

const connect = "https://connect.securechoicelending.com/go/shalanda-smith";
const howIWork = [
  "I review the LES line by line before you write the offer. Allotments, debts and BAH get checked on day one, not day 30.",
  "I can handle a manual underwrite. When the automated system says no, I know what the guidelines actually allow.",
  "I give you straight answers early. If a file has a problem, you hear it from me before the contract deadlines get tight.",
  "You get updates at every milestone, so you're never chasing the status.",
  "20+ years in mortgage, most of it VA loans for military families across Texas.",
];
const resources = [
  { to: "/calculators/bah-housing-budget", label: "BAH & Buying Power Calculator" },
  { to: "/calculators/va-entitlement", label: "VA Entitlement Calculator" },
  { to: "/calculators/va-funding-fee", label: "VA Funding Fee Calculator" },
  { to: "/va-appraisal-checklist", label: "VA Appraisal Checklist" },
  { to: "/guide", label: "Texas Home Buyers Guide" },
  { to: "/playbook", label: "90-Day Playbook" },
  { to: "/blog", label: "Unfiltered Keys blog", note: ", with real files and what to watch for" },
];
const tools = [
  ["Property Canvas", "enter an address and get property details, an open house canvas, market analysis and a financing flyer in a few clicks."],
  ["Pre-approval updates", "update an existing pre-approval letter for our shared buyer when the offer price or terms change, within the parameters I've approved, without waiting on me."],
  ["Jasper AI assistant", "ask loan questions in plain English, work through a buyer scenario, or get help explaining a loan option to a client without mortgage jargon."],
  ["Studio and Creator Content", "create marketing images, videos and social posts for your listings."],
  ["Seller Net Sheet", "estimate your seller's proceeds after commissions, title and escrow."],
  ["Temporary Rate Buydown calculator", "show buyers what a 3-2-1, 2-1 or 1-0 buydown costs, which is useful when you're negotiating seller concessions."],
  ["QR Studio", "branded QR codes for your signs, flyers and listings."],
  ["Your own CRM", "manage your contacts and follow-ups. Your CRM is private. I can't see your contacts or your data."],
];

function Section({ title, children, tone = "" }: { title: string; children: ReactNode; tone?: string }) {
  return <section className={`hva-section ${tone}`}><div className="hva-container"><h2 className="hva-heading">{title}</h2><div className="hva-copy">{children}</div></div></section>;
}

function ConnectButton({ label }: { label: string }) {
  return <div className="hva-actions"><Button asChild size="lg"><a href={connect} target="_blank" rel="noopener noreferrer">{label}</a></Button></div>;
}

export default function Agents() {
  return <div className="houston-va">
    <SEO title="Texas Real Estate Agents | VA Loan Support | Keys by Shalanda"
      description="How Shalanda Smith works with Texas real estate agents: LES review before the offer, manual underwrite experience, clear updates, and Secure Choice Connect tools."
      canonical="/agents" />
    <section className="hva-section hva-hero"><div className="hva-container">
      <h1 className="hva-title">Agents: here's what real lender support looks like.</h1>
      <p className="hva-copy">You don't need a lender who disappears after the pre-approval. You need one who reads the file before you write the offer, tells you the truth early, and keeps you updated until closing.</p>
    </div></section>
    <Section title="How I work with your buyers">
      <ul className="hva-list">{howIWork.map(i => <li key={i}>{i}</li>)}</ul>
    </Section>
    <Section title="Resources for your buyers (open to everyone)" tone="bg-muted">
      <ul className="hva-list hva-links-list">{resources.map(r => <li key={r.to}><Link className="hva-contact" to={r.to}>{r.label}</Link>{r.note ?? ""}</li>)}</ul>
    </Section>
    <Section title="Secure Choice Connect: tools for agents, at no cost">
      <p className="mb-5">Secure Choice built Connect for real estate agents. It's secure, it costs you nothing, and these tools are yours to use:</p>
      <ul className="hva-list">{tools.map(([name, desc]) => <li key={name}><strong>{name}:</strong> {desc}</li>)}</ul>
      <ConnectButton label="Get access to Connect" />
    </Section>
    <section className="hva-section hva-dark"><div className="hva-container">
      <h2 className="hva-heading">Let's talk about your next VA buyer.</h2>
      <ConnectButton label="Open my Secure Choice Connect page" />
      <p className="mt-5">Call or text: <a className="hva-contact" href="tel:2549359331">254-935-9331</a></p>
    </div></section>
  </div>;
}
