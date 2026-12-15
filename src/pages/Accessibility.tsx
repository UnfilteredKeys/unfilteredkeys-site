import SEO from "@/components/SEO";

export default function Accessibility() {
  return (
    <div className="houston-va">
      <SEO
        title="Accessibility Statement | Keys by Shalanda"
        description="Keys by Shalanda is committed to making this website usable for everyone, including people with disabilities. Read our accessibility statement and how to get help."
        canonical="/accessibility"
      />
      <section className="hva-section hva-hero">
        <div className="hva-container">
          <h1 className="hva-title">Accessibility Statement</h1>
          <p className="hva-copy">
            Keys by Shalanda is committed to making this website usable for everyone, including people with disabilities.
          </p>
        </div>
      </section>
      <section className="hva-section">
        <div className="hva-container">
          <h2 className="hva-heading">Our standard</h2>
          <div className="hva-copy">
            <p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.</p>
          </div>
        </div>
      </section>
      <section className="hva-section bg-muted">
        <div className="hva-container">
          <h2 className="hva-heading">Ongoing review</h2>
          <div className="hva-copy">
            <p>The site is reviewed periodically.</p>
          </div>
        </div>
      </section>
      <section className="hva-section">
        <div className="hva-container">
          <h2 className="hva-heading">Need help?</h2>
          <div className="hva-copy">
            <p>
              If anything on the site is hard to use, contact Shalanda Smith at{" "}
              <a className="hva-contact" href="mailto:shalanda@securechoicelending.com">shalanda@securechoicelending.com</a>{" "}
              or <a className="hva-contact" href="tel:+12549359331">254-935-9331</a> and we will help and work to fix it.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
