import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { activeQuestions, emptyAnswers, occupancyWarning, plannerResults, plannerSubmission, selectAnswer, type PlannerAnswers } from "@/lib/moving-abroad-planner";

const inputClass = "mt-2 min-h-12 w-full rounded-md border border-input bg-background px-4 py-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const fieldNames = ["firstName", "email", "phone", "country", "ownership", "loan", "plan", "timing", "income", "bot-field"];

const landingOptions = [
  ["Keep it and rent it out", "What lenders and the IRS look for when your home becomes a rental"],
  ["Sell before you go", "Timing the sale around your move date"],
  ["Refinance before you leave", "Why it's easier while your U.S. income is still documented"],
];
const landingSteps = [
  ["1. Answer 5 questions", "About your home, your move date, and your plans."],
  ["2. See your options", "A plain-English summary of what fits."],
  ["3. Talk it through", "Book a free call if you want a second set of eyes."],
];

export default function MovingAbroadPlanner() {
  const [answers, setAnswers] = useState<PlannerAnswers>(emptyAnswers);
  const [step, setStep] = useState(-1);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const submissionLock = useRef(false);
  const questions = activeQuestions(answers);
  const question = questions[step];
  const resultsVisible = step >= questions.length;

  function focusHeading() {
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function choose(value: string) {
    if (!question) return;
    setAnswers((previous) => selectAnswer(previous, question.key, value));
    setStep((previous) => previous + 1);
    focusHeading();
  }

  function back() {
    setStep((previous) => Math.max(-1, previous - 1));
    focusHeading();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionLock.current || !event.currentTarget.reportValidity()) return;
    const fields = new FormData(event.currentTarget);
    const firstName = String(fields.get("firstName") || "").trim();
    const email = String(fields.get("email") || "").trim();
    if (!firstName || !email) return;
    submissionLock.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: plannerSubmission(answers, {
          firstName, email, phone: String(fields.get("phone") || ""),
          country: String(fields.get("country") || ""), botField: String(fields.get("bot-field") || ""),
        }).toString(),
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      submissionLock.current = false;
    }
  }

  return (
    <div className="moving-abroad bg-background text-foreground">
      <SEO title="Moving Abroad Planner | Keys by Shalanda" description="Build your Texas home plan before moving abroad. Answer five quick questions about your home, loan, timing, and income, then request a personal review." canonical="/moving-abroad-planner" />

      {/* Always present in prerendered HTML for the existing Netlify Forms detection. */}
      <form name="moving-abroad-planner" data-netlify="true" netlify-honeypot="bot-field" hidden aria-hidden="true">
        {fieldNames.map((name) => <input key={name} name={name} tabIndex={-1} />)}
      </form>

      {step === -1 ? (
        <>
          <section className="map-hero">
            <div className="map-hero-grid mx-auto max-w-[1120px] px-6">
              <div>
                <p className="map-eyebrow">Moving abroad planner</p>
                <h1 ref={headingRef} tabIndex={-1} className="mb-6 text-3xl font-semibold leading-tight outline-none md:text-5xl">Moving Out of the U.S.? Let's Figure Out Your Home Plan.</h1>
                <p className="mb-8 max-w-[560px] text-lg leading-relaxed">5 quick questions. No credit check, no commitment. You'll see which options fit your situation before you talk to anyone.</p>
                <button type="button" className="map-start" onClick={() => { setStep(0); focusHeading(); }}>Start the planner →</button>
                <div className="mt-5"><Link to="/moving-abroad-texas-home" className="map-guide-link">Read the full guide →</Link></div>
              </div>
              <div className="map-card">
                <h2 className="mb-6 text-2xl font-semibold leading-tight">What you'll walk away with</h2>
                <ol className="space-y-5">
                  {landingOptions.map(([title, text], i) => (
                    <li key={title} className="flex gap-4">
                      <span className="map-num" aria-hidden="true">{i + 1}</span>
                      <div><p className="font-semibold">{title}</p><p className="text-sm leading-relaxed map-muted">{text}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
          <section className="map-steps">
            <div className="mx-auto max-w-[1120px] px-6">
              <div className="grid gap-8 md:grid-cols-3">
                {landingSteps.map(([title, text]) => (
                  <div key={title}><h2 className="mb-2 text-xl font-semibold">{title}</h2><p className="leading-relaxed">{text}</p></div>
                ))}
              </div>
              <p className="mt-12 text-center text-sm map-muted">Shalanda Smith, NMLS #554554 · Secure Choice Lending, NMLS #1689518 · Serving Texas homeowners</p>
            </div>
          </section>
        </>
      ) : (
      <section className="mx-auto min-h-[65vh] max-w-[1120px] px-6 py-10 md:py-16">
        <div className={`mx-auto ${resultsVisible ? "max-w-[880px]" : "max-w-[700px]"}`}>
          {step >= 0 && (
            <div className="mb-8">
              <div role="progressbar" aria-label="Planner progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={Math.min(step + 1, questions.length)} className="flex h-1.5 gap-2">
                {questions.map((q, i) => <span key={q.key} className={`h-full flex-1 rounded-sm ${i <= step ? "bg-primary" : "bg-secondary/15"}`} />)}
              </div>
              {status !== "sent" && (
                <div className="mt-4 flex items-center justify-between gap-4">
                  <Button variant="ghost" onClick={back} className="min-h-12 px-0 text-foreground hover:bg-transparent hover:text-primary"><ArrowLeft aria-hidden="true" />Back</Button>
                  {!resultsVisible && <span className="text-sm">{step + 1} / {questions.length}</span>}
                </div>
              )}
            </div>
          )}

          {question ? (
            <>
              <h1 ref={headingRef} tabIndex={-1} className="mb-8 text-3xl font-semibold leading-tight outline-none md:text-4xl">{question.question}</h1>
              <div className="flex flex-col gap-3">
                {question.options.map((option) => (
                  <Button key={option} variant="outline" aria-pressed={answers[question.key] === option} onClick={() => choose(option)} className={`h-auto min-h-16 w-full justify-between gap-4 whitespace-normal rounded-lg px-5 py-4 text-left text-base leading-relaxed hover:border-primary hover:bg-primary/10 hover:text-foreground ${answers[question.key] === option ? "border-primary bg-primary/10" : "border-input bg-card"}`}>
                    <span>{option}</span>
                    {answers[question.key] === option ? <Check className="text-primary" aria-hidden="true" /> : <ArrowRight className="text-primary" aria-hidden="true" />}
                  </Button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h1 ref={headingRef} tabIndex={-1} className="mb-8 text-3xl font-semibold leading-tight outline-none md:text-4xl">Your Moving-Abroad Game Plan</h1>
              <div className="grid gap-4 md:grid-cols-2">
                {plannerResults(answers).map((card) => (
                  <article key={card.id} className="rounded-lg border border-border border-t-2 border-t-primary bg-card p-6 text-card-foreground">
                    <h2 className="mb-3 text-xl font-semibold leading-tight">{card.title}</h2>
                    <p className="text-base leading-relaxed">{card.text}</p>
                  </article>
                ))}
                <article className="rounded-lg bg-secondary p-6 text-secondary-foreground md:col-span-2">
                  <p className="text-base leading-relaxed">{occupancyWarning}</p>
                </article>
              </div>

              <div className="mt-12 border-t border-border pt-8">
                {status === "sent" ? (
                  <div role="status" className="py-6">
                    <Check className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
                    <p className="text-xl leading-relaxed">Got it! I'll reach out within one business day. — Shalanda</p>
                  </div>
                ) : (
                  <>
                    <h2 className="mb-6 text-2xl font-semibold leading-tight md:text-3xl">Want Shalanda to Map This Out With You?</h2>
                    <form name="moving-abroad-planner" onSubmit={submit} className="space-y-6">
                      <input type="hidden" name="form-name" value="moving-abroad-planner" />
                      <div hidden><label htmlFor="planner-bot">Leave this empty</label><input id="planner-bot" name="bot-field" tabIndex={-1} autoComplete="off" /></div>
                      <fieldset disabled={status === "sending"} className="grid gap-5 sm:grid-cols-2">
                        <div><label htmlFor="planner-name" className="text-sm font-medium">First name</label><input id="planner-name" name="firstName" autoComplete="given-name" required pattern=".*\S.*" className={inputClass} /></div>
                        <div><label htmlFor="planner-email" className="text-sm font-medium">Email</label><input id="planner-email" name="email" type="email" autoComplete="email" required className={inputClass} /></div>
                        <div><label htmlFor="planner-phone" className="text-sm font-medium">Phone (optional)</label><input id="planner-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} /></div>
                        <div><label htmlFor="planner-country" className="text-sm font-medium">Country you're moving to (optional)</label><input id="planner-country" name="country" autoComplete="country-name" className={inputClass} /></div>
                      </fieldset>
                      <Button type="submit" size="lg" disabled={status === "sending"} className="min-h-12 w-full text-base font-semibold sm:w-auto">
                        {status === "sending" ? <><Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden="true" />Sending…</> : <>Send My Plan<ArrowRight aria-hidden="true" /></>}
                      </Button>
                      {status === "error" && <p role="alert" className="text-sm text-destructive">Your request couldn’t be sent. Please try again or <a className="underline" href="mailto:shalanda@securechoicelending.com">email Shalanda directly</a>.</p>}
                    </form>
                  </>
                )}
                <p className="mt-6 text-xs leading-relaxed">Educational only. Not tax, legal, or immigration advice. Not a commitment to lend. All loans subject to credit approval and program guidelines. Shalanda Smith, NMLS #554554 | Secure Choice Lending, NMLS #1689518. Equal Housing Opportunity.</p>
              </div>
            </>
          )}
          <div className="mt-10">
            <Button asChild variant="link" className="h-auto min-h-12 whitespace-normal px-0 text-base text-foreground"><Link to="/moving-abroad-texas-home">Read the full guide<ArrowRight className="text-primary" aria-hidden="true" /></Link></Button>
          </div>
        </div>
      </section>
      )}
    </div>
  );
}