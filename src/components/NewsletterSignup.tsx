import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type NewsletterSignupProps = {
  variant?: "default" | "post" | "brief" | "buyer";
  postSlug?: string;
};

/**
 * Kit answers inside a hidden cross-origin frame, so the page can see that
 * *something* loaded but never whether the address was accepted. "pending"
 * therefore asks the visitor to check their inbox instead of claiming success,
 * and "timeout" covers a response that never arrives.
 */
type SignupStatus = "idle" | "sending" | "pending" | "timeout";

export const NEWSLETTER_RESPONSE_TIMEOUT_MS = 15000;

export const NEWSLETTER_NAME = "The Mortgage Brief";
const BUTTON = `Subscribe to ${NEWSLETTER_NAME}`;

// Each placement leads with a real question and says what the newsletter covers. No cadence,
// downloads or other promises: only what Shalanda actually writes about.
const copy: Record<NonNullable<NewsletterSignupProps["variant"]>, { heading: string; subtext: string }> = {
  // Homepage: owners, investors and builders.
  brief: {
    heading: "Will the rent cover more than the mortgage?",
    subtext:
      "In The Mortgage Brief, I walk through the numbers and questions I’d bring to a financing decision, from a rental’s monthly expenses to what to ask before signing a builder contract.",
  },
  // Buyer and owner guides.
  buyer: {
    heading: "Is the monthly payment the whole cost of the home?",
    subtext:
      "In The Mortgage Brief, I walk through the numbers I’d check before buying or refinancing, from property taxes and insurance to the cash you need at closing.",
  },
  // Blog index.
  default: {
    heading: "What would I ask before choosing this loan?",
    subtext:
      "In The Mortgage Brief, I work through real financing decisions: the numbers I’d check, the trade-offs I’d weigh and the questions I’d put to a lender.",
  },
  // End of an article.
  post: {
    heading: "Still weighing a decision like this one?",
    subtext:
      "In The Mortgage Brief, I walk through the numbers and questions I’d bring to decisions like the one in this article, whether you’re buying, refinancing or investing.",
  },
};

export default function NewsletterSignup({ variant = "default", postSlug }: NewsletterSignupProps) {
  const headingId = useId();
  const [status, setStatus] = useState<SignupStatus>("idle");
  const [email, setEmail] = useState("");
  const statusRef = useRef<SignupStatus>("idle");
  const timer = useRef<number | undefined>(undefined);
  const { heading, subtext } = copy[variant];

  const update = (next: SignupStatus) => {
    statusRef.current = next;
    setStatus(next);
  };

  const clearTimer = () => {
    if (timer.current !== undefined) window.clearTimeout(timer.current);
    timer.current = undefined;
  };

  useEffect(() => clearTimer, []);

  // The native form post to Kit proceeds untouched; this only tracks its state.
  const handleSubmit = (_event: FormEvent<HTMLFormElement>) => {
    clearTimer();
    update("sending");
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      if (statusRef.current === "sending") update("timeout");
    }, NEWSLETTER_RESPONSE_TIMEOUT_MS);
  };

  const handleIframeLoad = () => {
    // Ignore the frame's initial blank load; a late response after a timeout still counts.
    if (statusRef.current !== "sending" && statusRef.current !== "timeout") return;
    clearTimer();
    update("pending");
  };

  const handleRetry = () => {
    clearTimer();
    update("idle");
  };

  return (
    <section className={`newsletter-signup${variant === "brief" ? " newsletter-signup--brief" : ""}`} aria-labelledby={headingId}>
      <p className="newsletter-signup__kicker">{NEWSLETTER_NAME}</p>
      <h2 id={headingId}>{heading}</h2>
      <p>{subtext}</p>

      {status === "pending" ? (
        <div className="newsletter-signup__success" role="status">
          <p>
            Request sent. If it went through, a confirmation email is on its way. Check your inbox and spam
            folder, then confirm to finish subscribing.
          </p>
          <p className="newsletter-signup__retry">
            Nothing after a few minutes?{" "}
            <button type="button" onClick={handleRetry}>
              Try again
            </button>
          </p>
        </div>
      ) : (
        <form
          className={`newsletter-signup__form${status === "timeout" ? " newsletter-signup__form--has-error" : ""}`}
          action="https://app.kit.com/forms/7605449/subscriptions"
          method="post"
          target="kit-submit-frame"
          aria-label="Newsletter signup"
          onSubmit={handleSubmit}
        >
          {postSlug !== undefined && (
            <input type="hidden" name="fields[signup_post]" value={postSlug} />
          )}
          <input
            type="email"
            name="email_address"
            required
            placeholder="Your email address"
            aria-label="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit" disabled={status === "sending"}>
            {status === "timeout" ? "Try again" : BUTTON}
          </button>
          {status === "timeout" && (
            <p className="newsletter-signup__error" role="alert">
              We couldn't confirm your request reached us. Check your connection and try again.
            </p>
          )}
        </form>
      )}

      <p className="newsletter-signup__consent">
        By subscribing you agree to receive emails from Keys by Shalanda. Unsubscribe anytime.
      </p>
      <iframe
        name="kit-submit-frame"
        title="Newsletter signup"
        style={{ display: "none" }}
        onLoad={handleIframeLoad}
      />
    </section>
  );
}
