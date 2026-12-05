import { describe, expect, it } from "vitest";
import { activeQuestions, emptyAnswers, plannerResults, plannerSubmission, selectAnswer, type PlannerAnswers } from "./moving-abroad-planner";

const base: PlannerAnswers = { ownership: "Yes", loan: "Conventional", plan: "Keep it for family or empty", timing: "More than a year out", income: "U.S. employer (remote) or my own U.S. business" };
const ids = (a: Partial<PlannerAnswers>) => plannerResults({ ...base, ...a }).map((c) => c.id);

describe("moving abroad planner rules", () => {
  it("asks the loan question only for current Texas homeowners", () => {
    expect(activeQuestions(base).map((q) => q.key)).toEqual(["ownership", "loan", "plan", "timing", "income"]);
    for (const ownership of ["No", "Not yet, thinking of buying before I go"]) {
      expect(activeQuestions({ ...base, ownership }).map((q) => q.key)).toEqual(["ownership", "plan", "timing", "income"]);
      expect(selectAnswer({ ...base, loan: "VA" }, "ownership", ownership).loan).toBe("");
    }
  });
  it("gives the no-home advice for No", () => expect(ids({ ownership: "No", loan: "" })).toContain("no-home"));
  it("gives investment-property advice for Not yet", () => expect(ids({ ownership: "Not yet, thinking of buying before I go", loan: "" })).toContain("buying"));
  it("gives landlord advice when keeping and renting", () => expect(ids({ plan: "Keep it and rent it out" })).toContain("landlord"));
  it("gives VA entitlement advice for either retained-home plan", () => {
    for (const plan of ["Keep it and rent it out", "Keep it for family or empty"]) expect(ids({ loan: "VA", plan })).toContain("va-entitlement");
    expect(ids({ loan: "FHA" })).not.toContain("va-entitlement");
  });
  it("gives entitlement restoration advice only when selling a VA home", () => {
    expect(ids({ loan: "VA", plan: "Sell it" })).toContain("restore-entitlement");
    expect(ids({ loan: "FHA", plan: "Sell it" })).not.toContain("restore-entitlement");
  });
  it("gives selling advice for selling", () => expect(ids({ plan: "Sell it" })).toContain("selling"));
  it("shows the refinance window only within 12 months with foreign or uncertain income", () => {
    for (const timing of ["Within 6 months", "6 to 12 months"]) for (const income of ["A foreign employer", "Not sure yet"]) expect(ids({ timing, income })).toContain("refinance-window");
    expect(ids({ timing: "More than a year out", income: "A foreign employer" })).not.toContain("refinance-window");
    expect(ids({ timing: "Within 6 months" })).not.toContain("refinance-window");
  });
  it("shows already-moved advice only after moving", () => {
    expect(ids({ timing: "I've already moved" })).toContain("already-moved");
    expect(ids({})).not.toContain("already-moved");
  });
  it("shows uncertainty advice for either unsure answer", () => {
    expect(ids({ loan: "Not sure" })).toContain("uncertain");
    expect(ids({ plan: "Not sure yet" })).toContain("uncertain");
  });
  it("keeps every complete result between two and four cards including the occupancy warning", () => {
    for (const loan of ["VA", "FHA", "Conventional", "It's paid off", "Not sure"]) {
      for (const plan of ["Keep it and rent it out", "Sell it", "Keep it for family or empty", "Not sure yet"]) {
        for (const timing of ["Within 6 months", "6 to 12 months", "More than a year out", "I've already moved"]) {
          for (const income of ["A foreign employer", "Not sure yet", "U.S. employer (remote) or my own U.S. business"]) {
            const count = plannerResults({ ...base, loan, plan, timing, income }).length + 1;
            expect(count).toBeGreaterThanOrEqual(2);
            expect(count).toBeLessThanOrEqual(4);
          }
        }
      }
    }
  });
  it("includes all five quiz answers in a submission and marks a skipped loan not applicable", () => {
    const fields = { firstName: " Jane ", email: "jane@example.com", phone: "", country: "Portugal", botField: "" };
    const data = plannerSubmission(base, fields);
    expect(data.get("form-name")).toBe("moving-abroad-planner");
    for (const key of Object.keys(emptyAnswers) as (keyof PlannerAnswers)[]) expect(data.get(key)).toBe(base[key]);
    expect(data.get("firstName")).toBe("Jane");
    expect(plannerSubmission({ ...base, ownership: "No", loan: "" }, fields).get("loan")).toBe("Not applicable — does not currently own a Texas home");
  });
});