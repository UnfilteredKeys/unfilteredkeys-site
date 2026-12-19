import { Link } from "react-router-dom";
import { FOOTER_AREAS, FOOTER_COLUMNS } from "@/lib/siteNav";

const footerLinkClass =
  "text-sm leading-6 text-[color:var(--site-footer-link)] underline-offset-4 transition-colors hover:text-[color:var(--site-accent-text)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--site-accent)]";

const footerHeadingClass = "mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--site-accent-text)]";
const darkLinkClass = "text-[color:var(--site-footer-dark-link)] underline underline-offset-2 hover:text-white";

const SiteFooter = () => (
  <footer>
    <section className="bg-[var(--site-footer-surface)] text-[color:var(--site-ink)]">
      <div className="mx-auto max-w-[1180px] px-6 py-12 md:py-14">
        <div>
          <Link to="/" className="inline-block">
            <svg viewBox="0 0 248 72" xmlns="http://www.w3.org/2000/svg" height={50} role="img" aria-label="Keys by Shalanda, home">
              <circle cx="18" cy="14" r="12" fill="none" style={{ stroke: "var(--site-accent)" }} strokeWidth="2.5" />
              <circle cx="18" cy="14" r="6" fill="none" style={{ stroke: "var(--site-accent)" }} strokeWidth="1.5" />
              <rect x="14.5" y="25" width="7" height="28" rx="2" style={{ fill: "var(--site-accent)" }} />
              <rect x="21.5" y="36" width="10" height="3.5" rx="1.5" style={{ fill: "var(--site-accent)" }} />
              <rect x="21.5" y="43.5" width="8" height="3.5" rx="1.5" style={{ fill: "var(--site-accent)" }} />
              <line x1="44" y1="6" x2="44" y2="60" stroke="rgba(26,58,92,0.16)" strokeWidth="1" />
              <text x="56" y="27" fontFamily="Lora,Georgia,serif" fontStyle="italic" fontSize="21" style={{ fill: "var(--site-accent)" }}>
                Keys by
              </text>
              <text x="56" y="52" fontFamily="Lora,Georgia,serif" fontWeight="700" fontSize="27" style={{ fill: "var(--site-ink)" }} letterSpacing="-0.3">
                Shalanda
              </text>
            </svg>
          </Link>

          <p className="mt-7 max-w-xl text-[22px] font-medium leading-[1.45] [text-wrap:balance] md:text-[28px]" style={{ fontFamily: '"Lora", Georgia, serif' }}>
            Clear guidance. Thoughtful strategy. Financing built around you.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-[color:var(--site-footer-body)]">
            Texas mortgage guidance from Shalanda Smith ·{" "}
            <a href="tel:+12549359331" className={`${footerLinkClass} font-semibold`}>
              254-935-9331
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-[color:var(--site-footer-line)] pt-10 md:grid-cols-3 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className={footerHeadingClass}>{column.title}</p>
              <ul className="grid gap-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className={footerLinkClass}>
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav aria-label="Texas communities" className="mt-10 border-t border-[color:var(--site-footer-line)] pt-8">
          <p className={footerHeadingClass}>Texas Communities</p>
          <p className="mb-4 text-sm leading-6 text-[color:var(--site-footer-body)]">Serving homebuyers statewide, across all of Texas.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_AREAS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={footerLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>

    <section className="bg-[var(--site-footer-dark)] text-[#f7f2eb]">
      <div className="mx-auto max-w-[1180px] px-6 py-8">
        <div className="grid gap-6 text-xs leading-5 text-white/80 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          <div>
            <p className="text-[13px] font-semibold text-white">Shalanda Smith, NMLS #554554</p>
            <p className="mt-2">
              Keys by Shalanda is the personal brand of Shalanda Smith, operating under Secure Choice Lending, NMLS #1689518. Licensed in Texas by the Texas Department of Savings and Mortgage Lending.
            </p>
            <p className="mt-2">Company office: 1650 Spruce St., Suite 500, Riverside, CA 92507 · Serving homebuyers across all of Texas</p>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
              <a className="text-[color:var(--site-footer-dark-link)] underline underline-offset-2 hover:text-white" href="https://www.sml.texas.gov" target="_blank" rel="noopener noreferrer">
                Texas SML
              </a>
              <a className="text-[color:var(--site-footer-dark-link)] underline underline-offset-2 hover:text-white" href="https://www.nmlsconsumeraccess.org" target="_blank" rel="noopener noreferrer">
                NMLS Consumer Access
              </a>
              <Link className="text-[color:var(--site-footer-dark-link)] underline underline-offset-2 hover:text-white" to="/accessibility">
                Accessibility
              </Link>
            </p>
          </div>

          <div>
            <p className="font-semibold uppercase tracking-[0.04em] text-white/85">Texas Consumer Complaint Notice</p>
            <p className="mt-2">
              Consumers wishing to file a complaint against a mortgage banker or licensed mortgage loan originator should contact the Texas Department of Savings and Mortgage Lending, 2601 North Lamar, Suite 201, Austin, Texas 78705. Toll-free: 1-877-276-5550.{" "}
              <a className="text-[color:var(--site-footer-dark-link)] underline underline-offset-2 hover:text-white" href="https://www.sml.texas.gov" target="_blank" rel="noopener noreferrer">
                sml.texas.gov
              </a>
            </p>
            <p className="mt-3">
              All loans are subject to credit approval. Rates and terms are subject to change without notice. This is not a commitment to lend.
            </p>
          </div>
        </div>

        <div className="mt-7 border-t border-white/12 pt-5 text-xs leading-5 text-white/80">
          <p className="font-semibold uppercase tracking-[0.04em] text-white/85">Secure Choice Lending corporate references</p>
          <p className="mt-2">
            These links open the corporate website of Secure Choice Lending, the brokerage Shalanda Smith is licensed under.
          </p>
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            <a className={darkLinkClass} href="https://securechoicelending.com/privacy" target="_blank" rel="noopener noreferrer">
              Secure Choice Lending Privacy Policy
            </a>
            <a className={darkLinkClass} href="https://securechoicelending.com/terms" target="_blank" rel="noopener noreferrer">
              Secure Choice Lending Terms
            </a>
            <a className={darkLinkClass} href="https://securechoicelending.com/cookies" target="_blank" rel="noopener noreferrer">
              Secure Choice Lending Cookie Policy
            </a>
          </p>
          <p className="mt-2">
            Consumer resource:{" "}
            <a className={darkLinkClass} href="https://securechoicelending.com/stop-trigger-leads" target="_blank" rel="noopener noreferrer">
              How to stop trigger leads (Secure Choice Lending)
            </a>
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-white/12 pt-5 text-[11px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width={18} height={18} aria-hidden="true" fill="currentColor">
              <path d="M12 2L2 10h2v10h6v-6h4v6h6V10h2L12 2z" />
              <rect x="7" y="11.5" width="10" height="1.5" rx="0.75" style={{ fill: "var(--site-footer-dark)" }} />
              <rect x="7" y="14" width="10" height="1.5" rx="0.75" style={{ fill: "var(--site-footer-dark)" }} />
            </svg>
            <span>Equal Housing Opportunity</span>
          </div>
          <span>© 2026 Keys by Shalanda. All rights reserved.</span>
        </div>
      </div>
    </section>
  </footer>
);

export default SiteFooter;
