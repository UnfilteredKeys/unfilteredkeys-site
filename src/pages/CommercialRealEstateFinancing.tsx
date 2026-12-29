import InvestorTopicPage, { type InvestorTopic } from "@/components/InvestorTopicPage";
import { seoMeta } from "@/lib/seoData";

const topic: InvestorTopic = {
  seo: seoMeta.commercialRealEstate,
  kicker: "Commercial real estate financing",
  h1: "Commercial financing starts with what the property does.",
  lede: "A commercial property is reviewed on its use, its income and your plan for it. I start there, rather than assuming it fits a residential rental program.",
  scenarios: {
    kicker: "Property types I can review",
    heading: "Select property types, each with its own questions.",
    intro: "I review select scenarios in these categories. Eligibility varies by property, program and state, and nothing here is a statement of program availability or a commitment to lend.",
    rows: [
      {
        label: "Housing",
        title: "Multifamily and mixed-use",
        body: "For apartment buildings and properties that combine homes with business space, I look at the unit mix, the leases in place and how much of the income comes from each use.",
      },
      {
        label: "Business space",
        title: "Office and retail",
        body: "Here the tenants matter as much as the building. I ask who occupies the space, how long the leases run and whether you will use any of it for your own business.",
      },
      {
        label: "Storage and distribution",
        title: "Warehouse and self-storage",
        body: "I look at how the property is used today, its occupancy and condition, and what the income history shows.",
      },
    ],
  },
  review: {
    kicker: "Before a financing request",
    heading: "Four things I want to understand.",
    rows: [
      { title: "Use", body: "How is the property zoned and used now, and does your plan change that?" },
      { title: "Income", body: "What do the rent roll, leases and operating expenses show, and for how long?" },
      { title: "Ownership", body: "Who will hold title, and what experience and reserves stand behind the purchase or refinance?" },
      { title: "Plan", body: "Do you intend to hold, improve or sell, and on what timeline?" },
    ],
  },
  boundary: {
    kicker: "A useful distinction",
    heading: "Not every investment property is a commercial file.",
    paragraphs: [
      "A rental home or a small residential property is usually a different conversation, and so is a short-term bridge or a residential assisted living home. I will help you find the right starting point.",
      "Beyond Texas, only select business-purpose opportunities may be considered for review.",
    ],
  },
  related: [
    { to: "/investors", label: "Investor financing: DSCR and portfolio" },
    { to: "/bridge-loans", label: "Bridge loans" },
    { to: "/assisted-living-financing", label: "Assisted living facilities" },
  ],
  close: {
    heading: "Tell me about the property and what you want it to do.",
    body: "Share the property type, how it is used and your plan. I will help frame the financing questions that need review.",
  },
};

export default function CommercialRealEstateFinancing() {
  return <InvestorTopicPage topic={topic} />;
}
