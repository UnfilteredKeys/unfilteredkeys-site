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
    publisher: { "@type": "Organization", name: "Keys by Shalanda", url: BASE },
  };

  return (
    <div className="bg-[#faf8f4] font-['Outfit',sans-serif] text-[#1c2630]">
      <SEO title={post.seoTitle} description={post.metaDescription} canonical={`/blog/${post.slug}`} faqs={post.faqs} />
      <Helmet>
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(blogPosting)}</script>
      </Helmet>

      <article className="mx-auto max-w-[700px] px-6 py-12 md:py-16">
        <p className="font-['Fira_Mono',monospace] text-xs uppercase tracking-[0.18em] text-[#8a4a16]">
          <Link to="/blog" className="hover:text-[#b5621e]">The Blog</Link>
        </p>
        <h1 className="mt-3 font-['Lora',serif] text-3xl font-bold leading-tight text-[#1a3a5c] md:text-[2.6rem]">{post.title}</h1>
        <p className="mt-5 text-sm font-medium text-[#1a3a5c]">By Shalanda Smith, Senior Loan Originator, NMLS #554554</p>
        <p className="mt-1 font-['Fira_Mono',monospace] text-xs uppercase tracking-wider text-[#1c2630]/70">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readTime}
        </p>
        <hr className="my-8 border-[#b5621e]/40" />

        <div className="space-y-5 text-[1.075rem] leading-[1.8]">
          {post.body.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i} className="pt-6 font-['Lora',serif] text-2xl font-bold leading-snug text-[#1a3a5c]">{b.text}</h2>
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
              <h2 id="quick-answers" className="pt-6 font-['Lora',serif] text-2xl font-bold text-[#1a3a5c]">Quick Answers</h2>
              <dl className="mt-4 space-y-5">
                {post.faqs.map((f) => (
                  <div key={f.q}>
                    <dt className="font-semibold text-[#1a3a5c]">{f.q}</dt>
                    <dd className="mt-1">{f.a}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5">
                <Link to="/va-loan-faq-texas" className="font-medium text-[#8a4a16] underline decoration-[#b5621e]/60 underline-offset-4 hover:text-[#b5621e]">More VA loan questions answered →</Link>
              </p>
            </section>
          )}

          {post.disclaimer && <p className="pt-4 text-sm italic leading-relaxed text-[#1c2630]/70">{post.disclaimer}</p>}
        </div>

        <NewsletterSignup variant="post" postSlug={post.slug} />

        <aside className="mt-12 rounded-lg border-t-2 border-[#b5621e] bg-[#1a3a5c] p-7 text-[#faf8f4] md:p-9">
          <h2 className="font-['Lora',serif] text-2xl font-bold">Let's Look at Your File Together</h2>
          <p className="mt-3 leading-relaxed text-[#faf8f4]/85">Whether you've been told no or you just want a straight answer, I'm here.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#b5621e] px-6 font-semibold text-white hover:bg-[#9c5318]">Book a Free Call</a>
            <a href={APPLY} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#faf8f4]/70 px-6 font-semibold text-[#faf8f4] hover:bg-[#faf8f4]/10">Apply Now</a>
          </div>
        </aside>

        {readNext && (
          <p className="mt-8">
            <Link to={`/blog/${readNext.slug}`} className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80">Read next: {readNext.title} →</Link>
          </p>
        )}

        <p className="mt-8">
          <Link to="/blog" className="font-semibold text-[#8a4a16] underline underline-offset-4 hover:text-[#b5621e]">← More from Unfiltered Keys</Link>
        </p>
      </article>
    </div>
  );
}
