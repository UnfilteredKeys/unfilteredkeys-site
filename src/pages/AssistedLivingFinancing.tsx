import InvestorTopicPage, { type InvestorTopic } from "@/components/InvestorTopicPage";
import { seoMeta } from "@/lib/seoData";

const topic: InvestorTopic = {
  seo: seoMeta.assistedLiving,
  kicker: "Assisted living facilities",
  h1: "Financing for residential assisted living homes.",
  lede: "Some assisted living homes are, at their core, houses in residential neighborhoods. For select investment properties of 1 to 4 units that keep that residential character, a residential financing review may be possible.",
  scenarios: {
    kicker: "Where this option may fit",
    heading: "A residential property first, with a care use inside it.",
    intro: "This is a narrow option and each property is reviewed individually. Eligibility varies by property, program and state, and nothing here is a statement of program availability or a commitment to lend.",
    rows: [
      {
        label: "Purchase",
        title: "Buy a home for this use",
        body: "I review the property as residential real estate: its location, condition, layout and how it compares with other homes nearby.",
      },
      {
        label: "Refinance",
        title: "Refinance a home you already own",
        body: "A refinance may be reviewed for a property already in use, including a review of existing hard money debt on it.",
      },
      {
        label: "Residential character",
        title: "Modest changes may be acceptable",
        body: "Typical accessibility features such as ramps and handrails may be acceptable. The home still needs to look and function like a residence.",
      },
    ],
  },
  review: {
    kicker: "How the property is viewed",
    heading: "What counts, and what sits outside this option.",
    rows: [
      { title: "Value comes from the real estate", body: "The valuation focuses on the property itself. The value of the operating business is not part of it." },
      { title: "Commercial zoning is a different review", body: "A property with commercial zoning falls outside this residential option and would need a commercial financing conversation." },
      { title: "Major conversions fall outside it too", body: "If the building has been substantially converted and no longer reads as a home, this residential option is not the right fit." },
    ],
  },
  boundary: {
    kicker: "My role",
    heading: "I can speak to the financing, not the license.",
    paragraphs: [
      "I do not advise on licensing or operating requirements. Those questions belong with the agency that regulates care homes in your state and with your own advisors.",
      "Beyond Texas, only select business-purpose opportunities may be considered for review.",
    ],
  },
  related: [
    { to: "/commercial-real-estate-financing", label: "Commercial real estate financing" },
    { to: "/investors", label: "Investor financing: DSCR and portfolio" },
    { to: "/bridge-loans", label: "Bridge loans" },
  ],
  close: {
    heading: "Start with the property.",
    body: "Tell me about the home, how it is zoned and used, and whether you are buying or refinancing. I will help frame the questions that need review.",
  },
};

export default function AssistedLivingFinancing() {
  return <InvestorTopicPage topic={topic} />;
}
