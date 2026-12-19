import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import NewsletterSignup from "@/components/NewsletterSignup";
import PostRichText from "@/components/PostRichText";
import NotFound from "@/pages/NotFound";
import { formatPostDate, getPost } from "@/content/posts";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const BOOKING_URL = BOOKING_LINKS.discovery;
const APPLY = "https://scl.my1003app.com/554554/register";
const BASE = "https://shalandasmith.com";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  const readNext = post.readNextSlug ? getPost(post.readNextSlug) : undefined;
  const url = `${BASE}/blog/${post.slug}`;
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    mainEntityOfPage: url,
    url,
    author: { "@type": "Person", "@id": `${BASE}/#shalanda`, name: "Shalanda Smith", jobTitle: "Senior Loan Originator", url: `${BASE}/about` },
    publisher: { "@id": `${BASE}/#shalanda` },
  };

  return (
    <div className="bg-[var(--cl-ivory)] font-['Outfit',sans-serif] text-[color:var(--cl-charcoal)]">
      <SEO title={post.seoTitle} description={post.metaDescription} canonical={`/blog/${post.slug}`} faqs={post.faqs} />
      <Helmet>
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(blogPosting)}</script>
      </Helmet>

      <article className="mx-auto max-w-[700px] px-6 py-12 md:py-16">
        <p className="font-['Outfit',sans-serif] text-xs uppercase tracking-[0.18em] text-[color:var(--cl-cognac-ink)]">
          <Link to="/blog" className="hover:text-[color:var(--cl-cognac-ink)]">The Blog</Link>
        </p>
        <h1 className="mt-3 font-['Lora',serif] text-3xl font-bold leading-tight text-[color:var(--cl-charcoal)] md:text-[2.6rem]">{post.title}</h1>
        <p className="mt-5 text-sm font-medium text-[color:var(--cl-charcoal)]">By Shalanda Smith, Senior Loan Originator, NMLS #554554</p>
        <p className="mt-1 font-['Outfit',sans-serif] text-xs uppercase tracking-wider text-[color:var(--cl-taupe-strong)]">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readTime}
        </p>
        <hr className="my-8 border-[color:var(--cl-line-strong)]" />

        <div className="space-y-5 text-[1.075rem] leading-[1.8]">
          {post.body.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i} className="pt-6 font-['Lora',serif] text-2xl font-bold leading-snug text-[color:var(--cl-charcoal)]">{b.text}</h2>
            ) : b.type === "ul" ? (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {b.items.map((item) => <li key={item}><PostRichText text={item} /></li>)}
              </ul>
            ) : (
              <p key={i}><PostRichText text={b.text} /></p>
            ),
          )}

          {post.faqs.length > 0 && (
            <section aria-labelledby="quick-answers">
              <h2 id="quick-answers" className="pt-6 font-['Lora',serif] text-2xl font-bold text-[color:var(--cl-charcoal)]">Quick Answers</h2>
              <dl className="mt-4 space-y-5">
                {post.faqs.map((f) => (
                  <div key={f.q}>
                    <dt className="font-semibold text-[color:var(--cl-charcoal)]">{f.q}</dt>
                    <dd className="mt-1">{f.a}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5">
                <Link to="/va-loan-faq-texas" className="font-medium text-[color:var(--cl-cognac-ink)] underline decoration-[color:var(--cl-cognac)] underline-offset-4 hover:text-[color:var(--cl-cognac-ink)]">More VA loan questions answered →</Link>
              </p>
            </section>
          )}

          {post.disclaimer && <p className="pt-4 text-sm italic leading-relaxed text-[color:var(--cl-taupe-strong)]">{post.disclaimer}</p>}
        </div>

        <NewsletterSignup variant="post" postSlug={post.slug} />

        <aside className="mt-12 border-t-2 border-[color:var(--cl-cognac)] bg-[var(--cl-stone)] p-7 text-[color:var(--cl-charcoal)] md:p-9">
          <h2 className="font-['Lora',serif] text-2xl font-bold">Let's Look at Your File Together</h2>
          <p className="mt-3 leading-relaxed text-[color:var(--cl-taupe-strong)]">Whether you've been told no or you just want a straight answer, I'm here.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center bg-[var(--cl-olive)] px-6 font-semibold text-white hover:bg-[var(--cl-olive-deep)]">Book a Free Call</a>
            <a href={APPLY} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center border border-[color:var(--cl-olive)] px-6 font-semibold text-[color:var(--cl-charcoal)] hover:bg-[rgba(62,73,56,0.07)]">Apply Now</a>
          </div>
        </aside>

        {readNext && (
          <p className="mt-8">
            <Link to={`/blog/${readNext.slug}`} className="font-semibold text-[color:var(--cl-cognac-ink)] underline underline-offset-4 hover:text-[color:var(--cl-cognac-ink)]">Read next: {readNext.title} →</Link>
          </p>
        )}

        <p className="mt-8">
          <Link to="/blog" className="font-semibold text-[color:var(--cl-cognac-ink)] underline underline-offset-4 hover:text-[color:var(--cl-cognac-ink)]">← More from Unfiltered Keys</Link>
        </p>
      </article>
    </div>
  );
}
