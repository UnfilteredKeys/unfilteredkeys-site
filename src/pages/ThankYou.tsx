import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import { seoMeta } from "@/lib/seoData";
const ThankYou = () => {
  return (
    <>
    <SEO {...seoMeta.thankYou} />
    <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: 'var(--cl-ivory)' }}>
      <div className="text-center max-w-lg space-y-6">
        <div className="w-3 h-3 rounded-full mx-auto" style={{ backgroundColor: 'var(--cl-cognac)' }} />
        <h1 className="text-4xl md:text-5xl" style={{ fontFamily: "'Lora', serif", color: 'var(--cl-charcoal)' }}>
          You're confirmed.
        </h1>
        <p className="text-lg leading-relaxed" style={{ color: 'var(--cl-charcoal)', opacity: 0.7 }}>
          Your download is on its way.
        </p>
        <p className="font-sans text-sm tracking-widest uppercase" style={{ color: 'var(--cl-cognac-ink)' }}>
          Check your inbox now.
        </p>
        <div className="pt-8">
          <Link
            to="/"
            className="text-xs tracking-widest uppercase hover:opacity-100 transition-opacity"
            style={{ color: 'var(--cl-charcoal)', opacity: 0.85 }}
          >
            While you wait — shalandasmith.com
          </Link>
        </div>
      </div>
    </div>
    </>     
  );
};

export default ThankYou;
