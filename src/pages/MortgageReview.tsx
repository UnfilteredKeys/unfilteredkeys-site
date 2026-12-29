// src/pages/MortgageReview.tsx
// Route: /mortgage-review
// Form backend: Netlify Forms (hidden mirror form lives in index.html — keep field names in sync)

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import headshot from "@/assets/headshot-avatar.jpg";
import SEO from "@/components/SEO";
import { measurementOptOut, submissionAttribution } from "@/lib/ad-attribution";

// `label` is the checkbox text and the value saved with a request: do not reword it.
const CONCERNS = [
  {
    id: "property-taxes",
    group: "escrow",
    label: "Property taxes increased",
    title: "Property taxes can catch up",
    body:
      "On a newly built home, the first tax bill may be based on the lot before the house was finished. Once the appraisal district values the completed home, the tax bill can rise, and an escrowed payment may rise with it.",
  },
  {
    id: "escrow-shortage",
    group: "escrow",
    label: "Escrow shortage or payment change",
    title: "Escrow shortages happen",
    body:
      "Escrow is the account your loan servicer uses to pay your taxes and insurance. If those bills come in higher than estimated, the account can run short, and you may receive a notice asking you to pay the difference, accept a higher payment, or both.",
  },
  {
    id: "insurance",
    group: "escrow",
    label: "Homeowners insurance increased",
    title: "Insurance premiums can climb",
    body:
      "Many Texas homeowners have seen insurance renewals go up. If your premium is paid through escrow, a higher renewal can show up in your monthly payment.",
  },
  {
    id: "buydown",
    group: "loan",
    label: "Temporary rate buydown ending",
    title: "If you had a temporary buydown",
    body:
      "Some buyers received a temporary buydown (such as a 2-1) that lowers the rate for the first year or two. When it ends, the payment steps up to the full note rate. If that applies to you, it's worth confirming your current payment still fits.",
  },
];

const OTHER_CONCERNS = ["I now rent out the property", "Not sure, just want a fresh look"];

const HELPS_IF = [
  "Your payment went up and you are not sure why",
  "You received an escrow shortage notice",
  "A temporary buydown is ending",
  "You are weighing a refinance",
  "You are thinking about using equity for debt or home improvements",
];

const OPTIONS = [
  {
    title: "Refinancing",
    body:
      "A refinance replaces your current loan with a new one, and a new loan has closing costs. We compare the full cost of the new loan against what it would change, not just the rate.",
  },
  {
    title: "The break-even point",
    body:
      "Break-even is how long it takes for the monthly benefit to recover what the refinance cost. If you may sell or move before then, the refinance may cost more than it returns.",
  },
  {
    title: "The term reset",
    body:
      "Starting a new loan term can lower the payment while adding years of repayment. A lower payment and a lower total cost are not the same thing, so we look at both.",
  },
  {
    title: "Using your equity",
    body:
      "A cash-out refinance or home equity loan increases what you owe against your home. Texas has its own rules for home equity lending on a homestead, and what is available depends on your equity and qualification.",
  },
  {
    title: "Debt consolidation",
    body:
      "Paying off cards or other debt with your mortgage can simplify payments, but it secures that debt with your home and may spread it over many more years. We weigh that risk before the convenience.",
  },
  {
    title: "Home improvements",
    body:
      "There is more than one way to pay for a project, and an improvement does not always add what it costs. We compare the options against simply keeping your current loan.",
  },
];

const STEPS = [
  {
    title: "Tell me what's going on",
    body: "Share a few details in the short form below. It takes about a minute.",
  },
  {
    title: "I take a look",
    body: "I'll reach out personally. If a closer review would help, I'll explain what to gather and how to share it securely.",
  },
  {
    title: "We talk it through",
    body: "A quick conversation in plain English: what's happening, why, and what options (if any) are worth considering.",
  },
];

const DOCS = [
  "Your most recent mortgage statement",
  "Your latest escrow analysis or shortage letter",
  "Your homeowners insurance declarations page (the summary page of your policy)",
  "Your property tax notice from the county appraisal district",
  "Your Closing Disclosure from purchase (shows whether you have a buydown)",
];

// One list feeds both the visible answers and the FAQ structured data.
const FAQS = [
  {
    q: "Does this cost anything?",
    a: "No. The review is complimentary, and there's no obligation to do anything afterward.",
  },
  {
    q: "Will you pull my credit?",
    a: "No credit pull is required for the initial review. If we ever discuss a new loan, I'll ask your permission first.",
  },
  {
    q: "Do I have to refinance?",
    a: "No. Sometimes the answer is \"you're in good shape,\" \"call your appraisal district,\" or \"shop your insurance.\" The goal is to help you understand your mortgage, not to sell you a new one.",
  },
  {
    q: "Why did my payment go up if my interest rate is fixed?",
    a: "A fixed rate keeps the principal and interest portion of your payment the same. The escrow portion, which pays your property taxes and homeowners insurance, is recalculated by your servicer and can change when those bills change.",
  },
  {
    q: "How do I know if refinancing is worth it?",
    a: "Compare the full cost of the new loan with what it changes, how long it takes to recover that cost, how long you expect to keep the home, and whether the new term adds years of repayment. A refinance is not guaranteed to lower your costs, and any new loan is subject to qualification.",
  },
  {
    q: "Can I use my home's equity to pay off debt or make improvements?",
    a: "It may be an option, depending on your equity, your qualification and Texas home equity rules. It also increases the amount secured by your home, so we look at the cost and the risk before treating it as a solution.",
  },
  {
    q: "My loan came through my builder's preferred lender. Can you still help?",
    a: "Yes. I can review your mortgage no matter who originally financed your home or who services your loan today. I work for Secure Choice Lending, a mortgage brokerage, and am not affiliated with any homebuilder.",
  },
  {
    q: "I moved and rent the house out now. Is this still for me?",
    a: "Yes. Many military families PCS and keep their home as a rental. I can review the loan on the rental and talk through options for your next purchase.",
  },
  {
    q: "What happens to my information?",
    a: "Your contact details and review information are used to respond to your request. If you separately opt in to ad measurement, we may send OpenAI an event identifier, submission time, this page's address, and an ad-click identifier or existing OpenAI browser reference when available to connect your request to an ad. No new advertising cookies are created by this form. We do not include your contact details, financial information, or review answers in that event. Browser privacy opt-out signals disable measurement. You won't be added to ongoing marketing unless you choose to opt in. Please don't send financial documents through this form — if they're needed, I'll provide a secure way to share them.",
  },
];

const STORAGE_KEY = "mr_campaign";
const SUBMITTED_KEY = "mr_submitted";
const SUBMITTED_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src"];

const encode = (data: Record<string, string>) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export default function MortgageReview() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [concerns, setConcerns] = useState<string[]>([]);
  const [campaign, setCampaign] = useState<Record<string, string>>({});
  const [emailError, setEmailError] = useState("");
  const [adOptOut, setAdOptOut] = useState(false);
  const submitting = useRef(false);

  useEffect(() => {
    document.title = "Free Mortgage Review for Texas Homeowners | Keys by Shalanda";
    setAdOptOut(measurementOptOut(navigator));
    // Capture only known campaign parameters (never personal info), keep them for the visit,
    // then strip them from the address bar so homeowners don't see tracking codes.
    const params = new URLSearchParams(window.location.search);
    const fromUrl: Record<string, string> = {};
    UTM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) fromUrl[k] = v.slice(0, 100);
    });
    let stored: Record<string, string> = {};
    try {
      stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      /* ignore */
    }
    const merged = Object.keys(fromUrl).length ? fromUrl : stored;
    setCampaign(merged);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      const saved = Number(localStorage.getItem(SUBMITTED_KEY));
      if (saved && Date.now() - saved < SUBMITTED_TTL_MS) setStatus("sent");
      else localStorage.removeItem(SUBMITTED_KEY);
    } catch {
      /* ignore */
    }
    if (Object.keys(fromUrl).length) {
      UTM_KEYS.forEach((k) => params.delete(k));
      const qs = params.toString();
      window.history.replaceState(null, "", window.location.pathname + (qs ? `?${qs}` : "") + window.location.hash);
    }
  }, []);

  const toggleConcern = (label: string) =>
    setConcerns((prev) => (prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting.current) return; // prevent double-taps / duplicate submissions
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "");
    if (!isEmail(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    submitting.current = true;
    setStatus("sending");

    const data: Record<string, string> = { "form-name": "mortgage-review" };
    fd.forEach((value, key) => {
      if (key !== "concerns") data[key] = String(value).trim();
    });
    data.concerns = concerns.join(", ") || "Not specified";
    data.marketingConsent = data.marketingConsent === "yes" ? "yes" : "no";
    data.measurementConsent = data.measurementConsent === "yes" ? "yes" : "no";
    const optedOut = measurementOptOut(navigator);
    data.measurementOptOut = optedOut ? "yes" : "no";
    if (optedOut) data.measurementConsent = "no";
    // Never accept attribution from form fields; gather only from the current browser.
    delete data.openaiOppref;
    delete data.openaiObref;
    Object.assign(data, submissionAttribution(data.measurementConsent === "yes", optedOut,
      () => window.location.href, () => document.cookie));
    data.sourceUrl = window.location.origin + window.location.pathname;
    data.utm_source = campaign.utm_source || "";
    data.utm_medium = campaign.utm_medium || "";
    data.utm_campaign = campaign.utm_campaign || "";
    data.utm_content = campaign.utm_content || "";
    data.source =
      Object.entries(campaign)
        .map(([k, v]) => `${k}=${v}`)
        .join("&") || "direct";

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (!res.ok) throw new Error("Submit failed");
      try {
        localStorage.setItem(SUBMITTED_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      setStatus("sent");
    } catch {
      submitting.current = false;
      setStatus("error");
    }
  };

  const escrowConcerns = CONCERNS.filter((c) => c.group === "escrow");
  const loanConcerns = CONCERNS.filter((c) => c.group === "loan");

  return (
    <div className="cl-home cla-page">
      <SEO
        faqs={FAQS}
        title="Free Mortgage Review for Texas Homeowners"
        description="Complimentary mortgage checkup for Texas homeowners. See how taxes, insurance, escrow, and your current terms affect your payment. No credit pull, no obligation."
        canonical="/mortgage-review"
      />

      {/* HERO */}
      <section className="clh-hero cla-hero" aria-labelledby="mr-heading">
        <div className="clh-wrap clh-split">
          <div>
            <p className="clh-kicker">Mortgage Review · For Texas homeowners</p>
            <h1 className="clh-h1" id="mr-heading">
              Is your mortgage still working for you?
            </h1>
            <p className="clh-lede">
              A Mortgage Review is a complimentary look at the loan you already have. If your payment changed, or
              you are weighing a refinance or using your home’s equity, we look at what is driving the numbers and
              what each option would cost before you decide anything.
            </p>
            <div className="clh-actions">
              <a className="clh-btn clh-btn--primary" href="#review-form">
                Request a Mortgage Review
              </a>
            </div>
            <p className="clh-fineprint">No pressure. No obligation. No credit pull.</p>
          </div>
          <aside className="clh-card" aria-labelledby="mr-who">
            <h2 id="mr-who">A review may help if</h2>
            <ul>
              {HELPS_IF.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="clh-card-note">
              Sometimes the best answer is to keep the mortgage you have. If that is the case, I will tell you.
            </p>
          </aside>
        </div>
      </section>

      {/* WHY A PAYMENT CHANGES */}
      <section className="clh-section cla-white" aria-labelledby="mr-payment">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Payment changes</p>
            <h2 className="clh-h2" id="mr-payment">
              Why a payment goes up when the rate did not.
            </h2>
            <p className="clh-lede">
              Most payment increases come from outside the loan itself. A fixed rate keeps your principal and
              interest the same, but the property taxes and insurance collected with your payment are
              recalculated and can change.
            </p>
          </div>
          <div>
            <h3 className="cla-group">Taxes and insurance: your escrow</h3>
            <ul className="cla-rows">
              {escrowConcerns.map(({ id, title, body }) => (
                <li key={id}>
                  <h4>{title}</h4>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
            <h3 className="cla-group">Your loan terms</h3>
            <ul className="cla-rows">
              {loanConcerns.map(({ id, title, body }) => (
                <li key={id}>
                  <h4>{title}</h4>
                  <p>{body}</p>
                </li>
              ))}
              <li>
                <h4>If your rate is adjustable</h4>
                <p>
                  An adjustable-rate loan can change after its initial fixed period, according to the terms in
                  your note. If you are not sure which kind of loan you have, your statement or closing documents
                  will show it.
                </p>
              </li>
            </ul>
            <p className="cla-note">
              <strong>Quick reminder:</strong> Have you filed your homestead exemption? For a primary residence, it
              can lower the taxable value of your home, and it’s easy to miss in the shuffle of moving in. Filing
              is free through your county appraisal district.
            </p>
          </div>
        </div>
      </section>

      {/* WEIGHING A CHANGE */}
      <section className="clh-section" aria-labelledby="mr-options">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Refinance and equity</p>
            <h2 className="clh-h2" id="mr-options">
              A new loan is not automatically a better loan.
            </h2>
            <p className="clh-lede">
              If you are thinking about refinancing, or using equity for debt or a project, these are the things
              we compare side by side with the mortgage you have now.
            </p>
            <p className="cla-note">
              Sometimes keeping your current mortgage is the best answer. A review that ends there is still a
              useful review.
            </p>
          </div>
          <div>
            <ul className="cla-rows">
              {OPTIONS.map(({ title, body }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
            <p className="cla-links">
              <Link className="clh-link" to="/refinance">
                Refinance overview
              </Link>
              <Link className="clh-link" to="/calculators/texas-mortgage-payment">
                Texas mortgage payment calculator
              </Link>
              <Link className="clh-link" to="/calculators/temporary-buydown">
                Temporary buydown calculator
              </Link>
              <Link className="clh-link" to="/calculators">
                All calculators
              </Link>
            </p>
            <p className="clh-fineprint">
              Calculators give estimates from the numbers you enter. They are not a loan offer or a quote.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="clh-section cla-white" aria-labelledby="mr-steps">
        <div className="clh-wrap">
          <div className="clh-head">
            <div>
              <p className="clh-kicker">The process</p>
              <h2 className="clh-h2" id="mr-steps">
                How the review works
              </h2>
            </div>
          </div>
          <ol className="clh-post-grid cla-steps">
            {STEPS.map((step, i) => (
              <li className="clh-post" key={step.title}>
                <span className="clh-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="cla-two cla-prepare">
            <div>
              <h3 className="cla-h3">What to have available</h3>
              <p className="clh-lede">
                You don’t need any documents to get started. If a closer review would be helpful, these are the
                ones that answer most questions.
              </p>
            </div>
            <div>
              <ul className="cla-checks">
                {DOCS.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
              <p className="cla-note">
                Please keep these with you for now. Don’t send statements, account numbers or other sensitive
                documents by regular email, text or this form. If they’re needed, I’ll explain which ones and
                give you a secure way to share them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="review-form" className="clh-section cla-stone cla-anchor" aria-labelledby="mr-form-heading">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Get started</p>
            <h2 className="clh-h2" id="mr-form-heading">
              Request your review
            </h2>
            <p className="clh-lede">
              Only your first name and email are required. I’ll personally reach out within one business day.
            </p>
            <div className="cla-intro">
              <img src={headshot} alt="Shalanda Smith, Senior Loan Originator at Secure Choice Lending" width={96} height={96} />
              <div>
                <h3>Hi, I’m Shalanda Smith.</h3>
                <p>
                  I’m a Senior Loan Originator at Secure Choice Lending, serving Texas, with more than 20 years of experience. I’ve always believed
                  homeowners deserve guidance long after they’ve received their keys.
                </p>
                <p>
                  Whether your payment has changed or you simply want a second set of eyes on your mortgage, I’m
                  happy to help you understand your options.
                </p>
                <p>
                  <strong>No sales pitch. Just straightforward mortgage guidance.</strong>
                </p>
              </div>
            </div>
          </div>

          <div>
            {status === "sent" ? (
              <div className="cla-sent" role="status">
                <h3>Thank you — I’ve received your request.</h3>
                <p>
                  I’ll be in touch within one business day. You don’t need to gather anything yet; if a closer look
                  would help, I’ll let you know what to have handy and how to share it securely.
                </p>
                <p className="cla-sent-again">
                  Need to send another request?{" "}
                  <button
                    type="button"
                    className="clh-link"
                    onClick={() => {
                      try {
                        localStorage.removeItem(SUBMITTED_KEY);
                        sessionStorage.removeItem(SUBMITTED_KEY);
                      } catch {
                        /* ignore */
                      }
                      submitting.current = false;
                      setConcerns([]);
                      setEmailError("");
                      setStatus("idle");
                    }}
                  >
                    Start a new one
                  </button>
                </p>
              </div>
            ) : (
              <form
                name="mortgage-review"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate={false}
                className="cla-form"
              >
                <input type="hidden" name="form-name" value="mortgage-review" />
                <input type="hidden" name="sourceUrl" value="" />
                <input type="hidden" name="openaiOppref" value="" />
                <input type="hidden" name="openaiObref" value="" />
                <input type="hidden" name="measurementOptOut" value="" />
                <p className="hidden">
                  <label>
                    Don't fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className="cla-form-row">
                  <Field label="First name" name="firstName" required autoComplete="given-name" />
                  <Field label="Last name" name="lastName" optional autoComplete="family-name" />
                </div>
                <div>
                  <Field label="Email address" name="email" type="email" required autoComplete="email" inputMode="email" />
                  {emailError && (
                    <p className="cla-error" role="alert">
                      {emailError}
                    </p>
                  )}
                </div>
                <Field label="Mobile phone" name="phone" type="tel" optional autoComplete="tel" inputMode="tel" />
                <div className="cla-form-row">
                  <Field label="City of the home" name="city" optional autoComplete="address-level2" />
                  <Field label="Who referred you?" name="referredBy" optional />
                  <div className="cla-field">
                    <label htmlFor="purchaseYear">
                      Year purchased <span className="cla-optional">(optional)</span>
                    </label>
                    <select id="purchaseYear" name="purchaseYear" defaultValue="">
                      <option value="">Select one</option>
                      {["2026", "2025", "2024", "2023", "2022", "2021 or earlier"].map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <fieldset>
                  <legend>
                    What's on your mind? <span className="cla-optional">(optional, check any)</span>
                  </legend>
                  <div className="cla-choices">
                    {[...CONCERNS.map((c) => c.label), ...OTHER_CONCERNS].map((label) => (
                      <label key={label} className="cla-check">
                        <input
                          type="checkbox"
                          checked={concerns.includes(label)}
                          onChange={() => toggleConcern(label)}
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend>
                    How should I reach you? <span className="cla-optional">(optional)</span>
                  </legend>
                  <div className="cla-choices cla-choices--inline">
                    {["Email", "Phone call", "Text"].map((opt) => (
                      <label key={opt} className="cla-check">
                        <input type="radio" name="contactPreference" value={opt} defaultChecked={opt === "Email"} />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="cla-field">
                  <label htmlFor="notes">
                    Anything else I should know? <span className="cla-optional">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    maxLength={1000}
                    aria-describedby="notes-hint"
                    placeholder="e.g., My payment went up this year and I'm not sure why."
                  />
                  <p className="cla-hint" id="notes-hint">
                    Please don't include account numbers, SSNs, or documents here.
                  </p>
                </div>

                <label className="cla-check cla-consent">
                  <input type="checkbox" name="contactConsent" value="yes" required />
                  <span>
                    <strong>Required:</strong> I agree that Shalanda Smith of
                    Secure Choice Lending may contact me by email, phone, or text using the information I
                    provided, only to respond to this review request. Consent is not a condition of any purchase
                    or loan. Message and data rates may apply. Reply STOP to opt out of texts.
                  </span>
                </label>

                <label className="cla-check cla-consent">
                  <input type="checkbox" name="marketingConsent" value="yes" />
                  <span>
                    <strong>Optional:</strong> Also send me occasional
                    homeowner tips and mortgage updates. You can unsubscribe at any time.
                  </span>
                </label>

                <label className="cla-check cla-consent">
                  <input type="checkbox" name="measurementConsent" value="yes" disabled={adOptOut} />
                  <span>
                    <strong>Optional ad measurement:</strong> Allow
                    Keys by Shalanda to send OpenAI an event identifier, submission time, and this page's
                    address, plus an ad-click identifier and existing OpenAI browser reference when available,
                    to connect your request to an ad. Your contact details, financial information,
                    and form answers are excluded. You can request your review without checking this box.
                  </span>
                </label>

                {adOptOut && <p className="cla-hint">Your browser privacy preference is respected: ad measurement is off for this request.</p>}

                <p className="cla-hint">
                  Read the <a href="https://securechoicelending.com/privacy" target="_blank" rel="noopener noreferrer">Secure Choice Lending Privacy Policy</a> and <a href="https://securechoicelending.com/cookies" target="_blank" rel="noopener noreferrer">Cookie Policy</a> for information practices and privacy choices.
                  Advertising privacy requests can be sent to <a href="mailto:info@securechoicelending.com">info@securechoicelending.com</a>.
                  {" "}<a href="https://securechoicelending.com/terms" target="_blank" rel="noopener noreferrer">Secure Choice Lending Terms and Conditions</a>.
                </p>

                <button type="submit" disabled={status === "sending"} className="clh-btn clh-btn--primary cla-submit">
                  {status === "sending" ? "Sending..." : "Request a Mortgage Review"}
                </button>
                {status === "error" && (
                  <p className="cla-error" role="alert">
                    Something went wrong. Please try again, or email shalanda@securechoicelending.com directly.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="clh-section" aria-labelledby="mr-faq">
        <div className="clh-wrap cla-two">
          <div>
            <p className="clh-kicker">Questions</p>
            <h2 className="clh-h2" id="mr-faq">
              Questions people ask
            </h2>
            <div className="clh-actions">
              <a className="clh-btn clh-btn--ghost" href="#review-form">
                Request a Mortgage Review
              </a>
            </div>
          </div>
          <div className="cla-faq">
            {FAQS.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CROSS-LINK: prospective buyers */}
      <section className="clh-section clh-final" aria-labelledby="mr-second-look">
        <div className="clh-wrap">
          <p className="clh-kicker">Not a homeowner yet?</p>
          <h2 className="clh-h2" id="mr-second-look">
            Still comparing loan offers?
          </h2>
          <p className="clh-lede">
            The Mortgage Review is for the loan you already have. If you are buying and comparing financing from a
            builder, a bank or a referred lender, or you were declined somewhere else, the Second-Look Experience
            is the right place to start.
          </p>
          <div className="clh-actions">
            <Link className="clh-btn clh-btn--ghost" to="/second-look">
              Explore the Second-Look Experience
            </Link>
          </div>
        </div>
      </section>

      {/* PAGE DISCLOSURES */}
      <section className="cla-legal" aria-label="Mortgage Review disclosures">
        <div className="clh-wrap">
          <p>
            <strong>Shalanda Smith, Senior Loan Originator | NMLS #554554 · Secure Choice Lending | NMLS #1689518</strong>
          </p>
          <p>
            Equal Housing Opportunity.{" "}
            <a href="https://www.nmlsconsumeraccess.org/" target="_blank" rel="noopener noreferrer">
              NMLS Consumer Access
            </a>
          </p>
          <p>
            Keys by Shalanda and Secure Choice Lending are not affiliated with D.R. Horton or any other
            homebuilder or its preferred lender.
          </p>
          <p>
            This complimentary review is for informational purposes only and is not a commitment to lend or
            an offer of credit. Not all applicants will qualify. Any loan is subject to credit approval,
            underwriting guidelines, and property eligibility. Program terms and availability may change
            without notice.
          </p>
          {/* TODO: Paste the exact Texas Department of Savings and Mortgage Lending
              consumer complaint / recovery fund notice here, as supplied by compliance.
              */}
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  optional,
  autoComplete,
  inputMode,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <div className="cla-field">
      <label htmlFor={name}>
        {label}
        {optional && <span className="cla-optional"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={120}
      />
    </div>
  );
}
