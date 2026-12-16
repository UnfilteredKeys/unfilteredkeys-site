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
          <h2 className="hva-heading">Third-party tools</h2>
          <div className="hva-copy">
            <p>
              Some features on this site are provided by outside companies, including the online loan application
              (hosted by Secure Choice Lending's application portal) and appointment scheduling (Secure Choice Lending's booking pages). We don't
              control how accessible those tools are. If you have trouble using either one, call or email me and I'll
              help you apply or book a time by phone.
            </p>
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
      <section className="hva-section" style={{ paddingTop: 0 }}>
        <div className="hva-container">
          <p style={{ fontSize: 13, color: "hsl(var(--muted-foreground))" }}>Last reviewed: December 2026.</p>
        </div>
      </section>
    </div>
  );
}
