export type PlannerAnswers = {
  ownership: string;
  loan: string;
  plan: string;
  timing: string;
  income: string;
};

export const emptyAnswers: PlannerAnswers = { ownership: "", loan: "", plan: "", timing: "", income: "" };

export const plannerQuestions: { key: keyof PlannerAnswers; question: string; options: string[] }[] = [
  { key: "ownership", question: "Do you own a home in Texas?", options: ["Yes", "Not yet, thinking of buying before I go", "No"] },
  { key: "loan", question: "What kind of loan is on it?", options: ["VA", "FHA", "Conventional", "It's paid off", "Not sure"] },
  { key: "plan", question: "What's your plan for the house?", options: ["Keep it and rent it out", "Sell it", "Keep it for family or empty", "Not sure yet"] },
  { key: "timing", question: "When are you moving?", options: ["Within 6 months", "6 to 12 months", "More than a year out", "I've already moved"] },
  { key: "income", question: "Where will your income come from?", options: ["U.S. employer (remote) or my own U.S. business", "Retirement, pension, military retirement, or VA disability", "A foreign employer", "Not sure yet"] },
];

export function activeQuestions(answers: PlannerAnswers) {
  return plannerQuestions.filter((q) => q.key !== "loan" || answers.ownership === "Yes");
}

export function selectAnswer(answers: PlannerAnswers, key: keyof PlannerAnswers, value: string): PlannerAnswers {
  return { ...answers, [key]: value, ...(key === "ownership" && value !== "Yes" ? { loan: "" } : {}) };
}

export type PlannerCard = { id: string; title: string; text: string };

export const occupancyWarning = "Straight talk on occupancy: if you're moving out soon, you can't refinance as if you'll keep living there. That's mortgage fraud. Tell your loan officer your real plan. There are legitimate ways to structure it.";

// Prioritize ownership/loan-specific advice, then the house plan, timing, and uncertainty.
// Three advice cards plus the mandatory warning keeps the result within four cards.
export function plannerResults(a: PlannerAnswers): PlannerCard[] {
  const cards: PlannerCard[] = [];
  if (a.ownership === "No") cards.push({ id: "no-home", title: "No Texas home? You're ahead of the game.", text: "You don't have a house to plan around. If you ever want to buy back home, from abroad or when you return, let's talk about how to qualify." });
  if (a.ownership === "Not yet, thinking of buying before I go") cards.push({ id: "buying", title: "Buying before you leave?", text: "If you won't actually live in the home, it has to be financed as an investment property, not with a VA or FHA primary-residence loan. Let's talk about doing it the right way." });
  if (a.loan === "VA" && ["Keep it and rent it out", "Keep it for family or empty"].includes(a.plan)) cards.push({ id: "va-entitlement", title: "Your VA entitlement", text: "That entitlement stays tied up while this loan is open. Good news: a VA Streamline (IRRRL) only requires that you lived there before, so you may be able to lower your rate even after you move." });
  if (a.loan === "VA" && a.plan === "Sell it") cards.push({ id: "restore-entitlement", title: "Get your entitlement back", text: "Selling and paying off your VA loan can restore your full entitlement for a future home." });
  if (a.plan === "Keep it and rent it out") cards.push({ id: "landlord", title: "Becoming a landlord", text: "Your homestead exemption ends once it's not your main home, so expect higher taxes. Switch to a landlord insurance policy and line up a property manager." });
  if (a.plan === "Sell it") cards.push({ id: "selling", title: "Selling smart", text: "Talk to a CPA about taxes on the sale before you list, and give yourself enough runway so you're not closing from another time zone." });
  if (["Within 6 months", "6 to 12 months"].includes(a.timing) && ["A foreign employer", "Not sure yet"].includes(a.income)) cards.push({ id: "refinance-window", title: "Your refinance window", text: "Many lenders won't count income from a foreign employer. If refinancing or pulling cash out is part of your plan, doing it while you still have U.S. income is usually easier." });
  if (a.timing === "I've already moved") cards.push({ id: "already-moved", title: "Already gone? Still options.", text: "Keep a U.S. bank account and credit card active, set up autopay, and ask about refinance options that don't require you to live there now." });
  if (a.plan === "Not sure yet" || a.loan === "Not sure") cards.push({ id: "uncertain", title: "Let's sort it out together", text: "Not knowing is normal. A 15-minute call gets you a clear plan." });
  // Some complete combinations have no specified rule; use the supplied call advice
  // rather than inventing additional mortgage claims or showing only a warning.
  if (!cards.length) cards.push({ id: "discuss-plan", title: "Want Shalanda to Map This Out With You?", text: "A 15-minute call gets you a clear plan." });
  return cards.slice(0, 3);
}

export function plannerSubmission(answers: PlannerAnswers, fields: { firstName: string; email: string; phone: string; country: string; botField: string }) {
  return new URLSearchParams({
    "form-name": "moving-abroad-planner",
    firstName: fields.firstName.trim(), email: fields.email.trim(), phone: fields.phone.trim(), country: fields.country.trim(),
    "bot-field": fields.botField,
    ownership: answers.ownership,
    loan: answers.ownership === "Yes" ? answers.loan : "Not applicable — does not currently own a Texas home",
    plan: answers.plan, timing: answers.timing, income: answers.income,
  });
}