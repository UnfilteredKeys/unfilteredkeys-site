import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import NewsletterSignup from "@/components/NewsletterSignup";
import { formatPostDate, sortedPosts } from "@/content/posts";

export default function BlogIndex() {
  const list = sortedPosts();
  return (
    <div className="bg-[#faf8f4] font-['Outfit',sans-serif] text-[#1c2630]">
      <SEO
        title="Unfiltered Keys | The Keys by Shalanda Blog on VA Loans & Texas Homebuying"
        description="Unfiltered Keys is Shalanda Smith's blog: real talk on VA loans, manual underwrites, and buying a home in Texas. NMLS #554554."
        canonical="/blog"
      />
      <section className="bg-[#1a3a5c] text-[#faf8f4]">
        <div className="mx-auto max-w-[760px] px-6 py-14 md:py-20">
          <p className="font-['Fira_Mono',monospace] text-xs uppercase tracking-[0.18em] text-[#e0a36d]">Keys by Shalanda</p>
          <h1 className="mt-3 font-['Lora',serif] text-4xl font-bold md:text-5xl">Unfiltered Keys</h1>
          <p className="mt-4 text-lg leading-relaxed text-[#faf8f4]/85">Real talk on VA loans and buying a home in Texas. The stuff lenders don't say out loud.</p>
        </div>
      </section>
      <NewsletterSignup />
      <section className="mx-auto max-w-[760px] px-6 py-12 md:py-16">
        <ul className="space-y-6">
          {list.map((post) => (
            <li key={post.slug}>
              <article className="rounded-lg border border-[#1a3a5c]/15 bg-white p-6 shadow-sm md:p-8">
                <p className="font-['Fira_Mono',monospace] text-xs uppercase tracking-wider text-[#8a4a16]">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readTime}
                </p>
                <h2 className="mt-3 font-['Lora',serif] text-2xl font-bold leading-snug text-[#1a3a5c]">
                  <Link to={`/blog/${post.slug}`} className="hover:text-[#b5621e]">{post.title}</Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#1c2630]/85">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="mt-4 inline-block font-semibold text-[#8a4a16] underline underline-offset-4 hover:text-[#b5621e]" aria-label={`Read more: ${post.title}`}>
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
