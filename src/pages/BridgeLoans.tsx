import InvestorTopicPage, { type InvestorTopic } from "@/components/InvestorTopicPage";
import { seoMeta } from "@/lib/seoData";

const topic: InvestorTopic = {
  seo: seoMeta.bridgeLoans,
  kicker: "Bridge loans for investment property",
  h1: "A bridge loan should begin with how it ends.",
  lede: "Bridge financing is short-term. It carries an investment property from one stage to the next, so I start with your exit plan before we talk about the loan itself.",
  scenarios: {
    kicker: "Where a bridge may fit",
    heading: "Two moments, and one request that is reviewed on its own.",
    intro: "These are scenarios I can review with you. Eligibility varies by property, program and state, and nothing here is a statement of program availability or a commitment to lend.",
    rows: [
      {
        label: "Acquisition",
        title: "Buy before long-term financing fits",
        body: "A short-term bridge may be considered when an investment purchase needs to close before the property or the timeline suits a longer-term loan.",
      },
      {
        label: "After rehab",
        title: "Move from finished work to a sale or a rental",
        body: "Once the work is complete, a bridge may be reviewed to carry the property until it sells or until rental financing is in place.",
        link: { to: "/investors", label: "See DSCR and rental financing" },
      },
      {
        label: "A separate review",
        title: "Funding the rehab itself",
        body: "A bridge loan is not rehab funding. If the project needs money for the work, I review that request separately, with the scope, budget and contractor in view.",
        link: { to: "/construction-renovation-loans-texas", label: "Construction and renovation planning" },
      },
    ],
  },
  review: {
    kicker: "The exit plan",
    heading: "What I ask before anything else.",
    rows: [
      { title: "If the plan is to sell", body: "What supports the expected price, how long could a sale reasonably take, and what happens if it takes longer?" },
      { title: "If the plan is to keep it as a rental", body: "What rent is realistic, what condition will the property be in, and would it be ready for a rental financing review?" },
      { title: "While the loan is open", body: "Who carries the payments, taxes and insurance, and what reserves are set aside if the timeline slips?" },
    ],
  },
  boundary: {
    kicker: "Good to know",
    heading: "Short-term financing leaves less room for a vague plan.",
    paragraphs: [
      "I would rather test the exit with you before you commit than explain a problem afterward. If a bridge is not the right tool, I will say so and point you toward the review that fits.",
      "Beyond Texas, only select business-purpose opportunities may be considered for review.",
    ],
  },
  related: [
    { to: "/investors", label: "Investor financing: DSCR and portfolio" },
    { to: "/commercial-real-estate-financing", label: "Commercial real estate financing" },
  ],
  close: {
    heading: "Bring me the property and the plan for leaving the loan.",
    body: "Tell me what you are buying or finishing, and how you expect to sell or refinance. I will help frame the questions that need review.",
  },
};

export default function BridgeLoans() {
  return <InvestorTopicPage topic={topic} />;
}
