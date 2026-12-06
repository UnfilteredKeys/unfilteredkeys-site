import { useEffect, useId, useRef } from "react";

type NewsletterSignupProps = {
  variant?: "default" | "post";
};

const copy = {
  default: {
    heading: "Go deeper than the blog.",
    subtext:
      "The blog tells the story. The newsletter breaks down the file: the guideline behind it, what I'd do step by step, and what agents should watch for in the contract. For VA buyers, veterans and the agents who serve them. No spam. Unsubscribe anytime.",
  },
  post: {
    heading: "Want the full breakdown of this one?",
    subtext:
      "Subscribers get the deep cut: the guideline, the fix, and what I'd tell your agent.",
  },
};

export default function NewsletterSignup({ variant = "default" }: NewsletterSignupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const { heading, subtext } = copy[variant];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const script = document.createElement("script");
    script.async = true;
    script.dataset.uid = "91991fcbe6";
    script.src = "https://mortgages-by-shalanda.kit.com/91991fcbe6/index.js";
    container.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <section className="newsletter-signup" aria-labelledby={headingId}>
      <h2 id={headingId}>{heading}</h2>
      <p>{subtext}</p>
      <div className="newsletter-signup__form" ref={containerRef} />
    </section>
  );
}
