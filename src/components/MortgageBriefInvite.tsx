import { useId } from "react";
import { Link } from "react-router-dom";
import { sortedPosts } from "@/content/posts";
import { NEWSLETTER_NAME, SCL_CONNECT_NEWSLETTER_URL, verifiedNewsletterUrl } from "@/lib/newsletter";

type Variant = "default" | "post" | "brief" | "buyer";

type MortgageBriefInviteProps = {
  variant?: Variant;
  /** Only for tests. The site reads the single setting in src/lib/newsletter.ts. */
  signupUrl?: string;
};

type Copy = { heading: string; subtext: string };

// Shown until a verified SCL Connect newsletter page exists: an invitation to read the articles
// that are already on the site. It collects nothing and promises no signup.
const articleCopy: Record<Variant, Copy & { cta: string }> = {
  // Homepage.
  brief: {
    heading: "Mortgage questions, worked through in plain terms.",
    subtext:
      "The Mortgage Brief is where I write about the financing decisions my clients face, from VA loans to new construction. The articles are open to read now.",
    cta: "Read the mortgage articles",
  },
  // Buyer guides.
  buyer: {
    heading: "Still have questions about buying?",
    subtext:
      "In The Mortgage Brief articles, I work through questions buyers bring me, including VA loans, new construction and what to do after a denial.",
    cta: "Read the mortgage articles",
  },
  // Blog index: the articles are on this page, so point at the newest one.
  default: {
    heading: "Not sure where to start?",
    subtext: "The Mortgage Brief is where I work through real financing decisions. Every article here is open to read.",
    cta: "Read the newest article",
  },
  // End of an article.
  post: {
    heading: "Still weighing a decision like this one?",
    subtext: "I work through more questions like this one in The Mortgage Brief articles.",
    cta: "Read more mortgage articles",
  },
};

// Used only once a verified SCL Connect newsletter page is configured.
const signupCopy: Record<Variant, Copy> = {
  brief: {
    heading: "Will the rent cover more than the mortgage?",
    subtext:
      "In The Mortgage Brief, I walk through the numbers and questions I’d bring to a financing decision, from a rental’s monthly expenses to what to ask before signing a builder contract.",
  },
  buyer: {
    heading: "Is the monthly payment the whole cost of the home?",
    subtext:
      "In The Mortgage Brief, I walk through the numbers I’d check before buying or refinancing, from property taxes and insurance to the cash you need at closing.",
  },
  default: {
    heading: "What would I ask before choosing this loan?",
    subtext:
      "In The Mortgage Brief, I work through real financing decisions: the numbers I’d check, the trade-offs I’d weigh and the questions I’d put to a lender.",
  },
  post: {
    heading: "Still weighing a decision like this one?",
    subtext:
      "In The Mortgage Brief, I walk through the numbers and questions I’d bring to decisions like the one in this article, whether you’re buying, refinancing or investing.",
  },
};

export default function MortgageBriefInvite({ variant = "default", signupUrl = SCL_CONNECT_NEWSLETTER_URL }: MortgageBriefInviteProps) {
  const headingId = useId();
  const verifiedUrl = verifiedNewsletterUrl(signupUrl);
  const { heading, subtext } = verifiedUrl ? signupCopy[variant] : articleCopy[variant];
  const newest = sortedPosts()[0];
  const articlesTo = variant === "default" && newest ? `/blog/${newest.slug}` : "/blog";

  return (
    <section className={`newsletter-signup${variant === "brief" ? " newsletter-signup--brief" : ""}`} aria-labelledby={headingId}>
      <p className="newsletter-signup__kicker">{NEWSLETTER_NAME}</p>
      <h2 id={headingId}>{heading}</h2>
      <p>{subtext}</p>

      <div className="newsletter-signup__actions">
        {verifiedUrl ? (
          <a className="newsletter-signup__cta" href={verifiedUrl} target="_blank" rel="noopener noreferrer">
            Sign up on Secure Choice Connect
          </a>
        ) : (
          <Link className="newsletter-signup__cta" to={articlesTo}>
            {articleCopy[variant].cta}
          </Link>
        )}
      </div>

      {verifiedUrl && (
        <p className="newsletter-signup__note">
          Opens Secure Choice Connect in a new tab. You are not subscribed until you finish signing up there.
        </p>
      )}
    </section>
  );
}
