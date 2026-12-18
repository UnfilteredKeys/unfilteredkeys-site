import { useId, useState, type FormEvent } from "react";

type NewsletterSignupProps = {
  variant?: "default" | "post" | "brief";
  postSlug?: string;
};

const copy: Record<string, { kicker?: string; heading: string; subtext: string; button?: string }> = {
  default: {
    heading: "Go deeper than the blog.",
    subtext:
      "The blog tells the story. The newsletter breaks down the file: the guideline behind it, what I'd do step by step, and what agents should watch for in the contract. For VA buyers, veterans and the agents who serve them. No spam. Unsubscribe anytime.",
  },
  brief: {
    kicker: "The Mortgage Brief",
    button: "Subscribe to The Mortgage Brief",
    heading: "Stay informed. Stay prepared.",
    subtext:
      "Thoughtful insights on mortgage financing, real estate investment, homeownership and the changing housing landscape.",
  },
  post: {
    heading: "Want the full breakdown of this one?",
    subtext:
      "Subscribers get the deep cut: the guideline, the fix, and what I'd tell your agent.",
  },
};

export default function NewsletterSignup({ variant = "default", postSlug }: NewsletterSignupProps) {
  const headingId = useId();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { kicker, heading, subtext, button = "Send me the deep cut" } = copy[variant];

  const handleSubmit = (_event: FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true);
  };

  const handleIframeLoad = () => {
    if (!isSubmitting) return;
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section className={`newsletter-signup${variant === "brief" ? " newsletter-signup--brief" : ""}`} aria-labelledby={headingId}>
      {kicker && <p className="newsletter-signup__kicker">{kicker}</p>}
      <h2 id={headingId}>{heading}</h2>
      <p>{subtext}</p>

      {isSubmitted ? (
        <p className="newsletter-signup__success" role="status">
          You're in. Check your inbox to confirm your subscription.
        </p>
      ) : (
        <form
          className="newsletter-signup__form"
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
          />
          <button type="submit" disabled={isSubmitting}>
            {button}
          </button>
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
