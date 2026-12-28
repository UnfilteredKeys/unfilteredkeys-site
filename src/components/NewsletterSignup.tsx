import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type NewsletterSignupProps = {
  variant?: "default" | "post" | "brief";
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

const copy: Record<string, { kicker?: string; heading: string; subtext: string; button?: string }> = {
  default: {
    heading: "Go deeper than the blog.",
    subtext:
      "I share practical real estate financing insights for owners, investors, builders and referral partners. For example, how a rental property's income and expenses shape a financing conversation. No spam. Unsubscribe anytime.",
  },
  brief: {
    kicker: "The Mortgage Brief",
    button: "Subscribe to The Mortgage Brief",
    heading: "Stay informed. Stay prepared.",
    subtext:
      "Practical real estate financing insights for owners, investors, builders and referral partners. For example, how a rental property's income and expenses shape a financing conversation.",
  },
  post: {
    heading: "Want the full breakdown of this one?",
    subtext:
      "I share practical real estate financing insights for owners, investors, builders and referral partners, including how a rental property's income and expenses shape a financing conversation.",
  },
};

export default function NewsletterSignup({ variant = "default", postSlug }: NewsletterSignupProps) {
  const headingId = useId();
  const [status, setStatus] = useState<SignupStatus>("idle");
  const [email, setEmail] = useState("");
  const statusRef = useRef<SignupStatus>("idle");
  const timer = useRef<number | undefined>(undefined);
  const { kicker, heading, subtext, button = "Send me the deep cut" } = copy[variant];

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
      {kicker && <p className="newsletter-signup__kicker">{kicker}</p>}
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
            {status === "timeout" ? "Try again" : button}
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
