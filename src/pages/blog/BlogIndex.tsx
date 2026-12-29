import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import MortgageBriefInvite from "@/components/MortgageBriefInvite";
import { formatPostDate, sortedPosts } from "@/content/posts";

export default function BlogIndex() {
  const list = sortedPosts();
  return (
    <div className="bg-[var(--cl-ivory)] font-['Outfit',sans-serif] text-[color:var(--cl-charcoal)]">
      <SEO
        title="Unfiltered Keys | VA Loans & Texas Homebuying | Keys by Shalanda"
        description="Unfiltered Keys is Shalanda Smith's blog: real talk on VA loans, manual underwrites, and buying a home in Texas. NMLS #554554."
        canonical="/blog"
      />
      <section className="bg-[var(--cl-stone)] text-[color:var(--cl-charcoal)]">
        <div className="mx-auto max-w-[760px] px-6 py-14 md:py-20">
          <p className="font-['Outfit',sans-serif] text-xs uppercase tracking-[0.18em] text-[color:var(--cl-cognac-ink)]">Keys by Shalanda</p>
          <h1 className="mt-3 font-['Lora',serif] text-4xl font-bold md:text-5xl">Unfiltered Keys</h1>
          <p className="mt-4 text-lg leading-relaxed text-[color:var(--cl-taupe-strong)]">Real talk on VA loans and buying a home in Texas. The stuff lenders don't say out loud.</p>
        </div>
      </section>
      <MortgageBriefInvite />
      <section className="mx-auto max-w-[760px] px-6 py-12 md:py-16">
        <ul className="space-y-6">
          {list.map((post) => (
            <li key={post.slug}>
              <article className="border border-[color:var(--cl-line)] bg-white p-6 shadow-sm md:p-8">
                <p className="font-['Outfit',sans-serif] text-xs uppercase tracking-wider text-[color:var(--cl-cognac-ink)]">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readTime}
                </p>
                <h2 className="mt-3 font-['Lora',serif] text-2xl font-bold leading-snug text-[color:var(--cl-charcoal)]">
                  <Link to={`/blog/${post.slug}`} className="hover:text-[color:var(--cl-cognac-ink)]">{post.title}</Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[color:var(--cl-taupe-strong)]">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="mt-4 inline-block font-semibold text-[color:var(--cl-cognac-ink)] underline underline-offset-4 hover:text-[color:var(--cl-cognac-ink)]" aria-label={`Read more: ${post.title}`}>
                  Read more →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
