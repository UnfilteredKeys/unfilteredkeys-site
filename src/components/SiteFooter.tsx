import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const groups = [
  {
    "title": "Explore",
    "links": [
      [
        "About",
        "/about"
      ],
      [
        "For Agents",
        "/agents"
      ]
    ]
  },
  {
    "title": "Loan Programs",
    "links": [
      [
        "All loan programs",
        "/loan-programs"
      ],
      [
        "Buy a Home",
        "/buy"
      ],
      [
        "Refinance",
        "/refinance"
      ],
      [
        "VA Loans in Killeen & Fort Hood",
        "/killeen-va-loan"
      ]
    ]
  },
  {
    "title": "Tools & Calculators",
    "links": [
      [
        "Calculators",
        "/calculators"
      ],
      [
        "Texas Mortgage Payment",
        "/calculators/texas-mortgage-payment"
      ]
    ]
  },
  {
    "title": "Learning Center",
    "links": [
      [
        "Free Guide",
        "/guide"
      ],
      [
        "Blog",
        "/blog"
      ],
      [
        "Military Wealth Strategy",
        "/pcs-to-portfolio"
      ]
    ]
  },
  {
    "title": "Legal & Disclosures",
    "links": [
      [
        "Privacy Policy",
        "https://securechoicelending.com/privacy"
      ],
      [
        "Terms & Conditions",
        "https://securechoicelending.com/terms"
      ],
      [
        "Cookie Policy",
        "https://securechoicelending.com/cookies"
      ],
      [
        "State Licensing",
        "https://securechoicelending.com/state-licensing"
      ],
      [
        "NMLS Consumer Access",
        "https://www.nmlsconsumeraccess.org/"
      ],
      [
        "Texas Complaint Notice",
        "https://securechoicelending.com/texas-complaint-notice"
      ],
      [
        "Stop Trigger Leads",
        "https://securechoicelending.com/stop-trigger-leads"
      ]
    ]
  }
] as const;

function ReadingOptions() {
  const panel = useRef<HTMLDialogElement>(null);
  const [large, setLarge] = useState(false);
  const [contrast, setContrast] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("keys-large", large);
    root.classList.toggle("keys-contrast", contrast);
    return () => root.classList.remove("keys-large", "keys-contrast");
  }, [large, contrast]);

  return (
    <>
      <style>{`
        html.keys-large {font-size:125%}
        html.keys-large :is(p,li,label,input,select,textarea,button,a) {font-size:1.125rem!important;line-height:1.5;overflow-wrap:anywhere}
        html.keys-contrast body, html.keys-contrast body *:not(svg,svg *,[aria-hidden="true"]:empty) {
          background-color:black!important;background-image:none!important;color:white!important;
          border-color:white!important; text-shadow:none!important;
        }
        html.keys-contrast a {text-decoration:underline!important}
        html.keys-contrast :is(button,input,select,textarea) {outline:1px solid white}
        body :focus-visible {outline:3px solid white!important;box-shadow:0 0 0 6px #292b27!important;outline-offset:0}
        html {scroll-padding-bottom:8rem}
        footer summary, footer li a {display:block;width:100%}
        footer summary {display:list-item}
        footer li a {padding-block:.625rem}
        @media (forced-colors:active) { body :focus-visible {outline-color:Highlight!important} }
      `}</style>
      <button type="button" aria-label="Accessibility settings" aria-haspopup="dialog"
        onClick={() => panel.current?.showModal()}
        className="fixed bottom-20 left-3 z-40 grid h-11 w-11 place-items-center rounded-full border-2 border-white bg-[#3E4938] text-white shadow-lg md:bottom-5">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="4" r="2" /><path d="M3 8L12 10L21 8M12 10V14M8 21L12 14L16 21" />
        </svg>
      </button>
      <dialog ref={panel} aria-labelledby="reading-title" className="m-auto w-80 max-w-[90vw] rounded-xl bg-[#F8F6F1] p-6 text-[#292B27] backdrop:bg-black/50">
        <h2 id="reading-title" className="font-serif text-xl">Accessibility settings</h2>
        <label className="flex min-h-12 items-center gap-3"><input type="checkbox" checked={large} onChange={e => setLarge(e.target.checked)} /> Larger text</label>
        <label className="flex min-h-12 items-center gap-3"><input type="checkbox" checked={contrast} onChange={e => setContrast(e.target.checked)} /> High contrast</label>
        <Link className="underline" to="/accessibility" onClick={() => panel.current?.close()}>Accessibility statement</Link>
        <form method="dialog"><button className="mt-5 min-h-11 w-full rounded bg-[#3E4938] text-white">Done</button></form>
      </dialog>
    </>
  );
}

const SiteFooter = () => (
  <footer>
    <ReadingOptions />
    <section className="bg-[#F8F6F1] text-[#3E4938]">
      <div className="mx-auto grid max-w-[1100px] gap-10 px-6 py-12 md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:py-14">
        <div className="max-w-xl">
          <Link to="/" aria-label="Keys by Shalanda home" className="inline-block">
            <svg viewBox="0 0 248 72" xmlns="http://www.w3.org/2000/svg" height={50} aria-hidden="true">
              <circle cx="18" cy="14" r="12" fill="none" stroke="#A66B46" strokeWidth="2.5" />
              <circle cx="18" cy="14" r="6" fill="none" stroke="#A66B46" strokeWidth="1.5" />
              <rect x="14.5" y="25" width="7" height="28" rx="2" fill="#A66B46" />
              <rect x="21.5" y="36" width="10" height="3.5" rx="1.5" fill="#A66B46" />
              <rect x="21.5" y="43.5" width="8" height="3.5" rx="1.5" fill="#A66B46" />
              <line x1="44" y1="6" x2="44" y2="60" stroke="rgba(26,58,92,0.16)" strokeWidth="1" />
              <text x="56" y="27" fontFamily="Lora,Georgia,serif" fontStyle="italic" fontSize="21" fill="#A66B46">
                Keys by
              </text>
              <text x="56" y="52" fontFamily="Lora,Georgia,serif" fontWeight="700" fontSize="27" fill="#3E4938" letterSpacing="-0.3">
                Shalanda
              </text>
            </svg>
          </Link>

          <p className="text-sm">Powered by Secure Choice Lending</p>
          <h2 className="mt-5 max-w-lg font-serif text-3xl leading-tight md:text-[2.15rem]">
            Clear mortgage guidance. A strategy built around you.
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-7 text-[#292B27]">
            Texas mortgage guidance for homebuyers, veterans, professionals, and investors who want confident decisions without the pressure.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://scl.my1003app.com/554554/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-sm bg-[#3E4938] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#122a43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E4938]"
            >
              Apply Now
            </a>
            <a
              href={BOOKING_LINKS.discovery}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-sm border border-[#A66B46] px-6 text-sm font-semibold text-[#9f5118] transition-colors hover:bg-[#f0e2d5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66B46]"
            >
              Book a Free Call
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="divide-y divide-[#3E4938]/30">
          {groups.map(({title, links}) => (
            <details key={title} open={title === "Legal & Disclosures"}>
              <summary className="cursor-pointer py-4 font-semibold">{title}</summary>
              <ul className="pb-3">
                {links.map(([label, url]) => (
                  <li key={url} className="flex min-h-11 items-center underline underline-offset-4">
                    {url.startsWith("/") ? <Link to={url}>{label}</Link> : <a href={url}>{label}</a>}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>
    </section>

    <section className="bg-[#3E4938] text-[#f7f2eb]">
      <div className="mx-auto max-w-[1100px] px-6 pt-8 pb-24">
        <div className="grid gap-6 text-xs leading-5 text-white lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          <div>
            <p className="text-[13px] font-semibold text-white">Shalanda Smith, NMLS #554554</p>
            <p className="mt-2">
              Keys by Shalanda is the personal brand of Shalanda Smith, operating under Secure Choice Lending, NMLS #1689518. Licensed in Texas by the Texas Department of Savings and Mortgage Lending.
            </p>
            <p className="mt-2">Company office: 1650 Spruce St., Suite 500, Riverside, CA 92507 · Serving homebuyers across all of Texas</p>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
              <a className="text-[#F8F6F1] underline underline-offset-2 hover:text-white" href="https://www.sml.texas.gov" target="_blank" rel="noopener noreferrer">
                Texas SML
              </a>
              <a className="text-[#F8F6F1] underline underline-offset-2 hover:text-white" href="https://www.nmlsconsumeraccess.org" target="_blank" rel="noopener noreferrer">
                NMLS Consumer Access
              </a>
              <Link className="text-[#F8F6F1] underline underline-offset-2 hover:text-white" to="/accessibility">
                Accessibility
              </Link>
            </p>
          </div>

          <div>
            <p className="font-semibold uppercase tracking-[0.04em] text-white/85">Texas Consumer Complaint Notice</p>
            <p className="mt-2">
              Consumers wishing to file a complaint against a mortgage banker or licensed mortgage loan originator should contact the Texas Department of Savings and Mortgage Lending, 2601 North Lamar, Suite 201, Austin, Texas 78705. Toll-free: 1-877-276-5550.{" "}
              <a className="text-[#F8F6F1] underline underline-offset-2 hover:text-white" href="https://www.sml.texas.gov" target="_blank" rel="noopener noreferrer">
                sml.texas.gov
              </a>
            </p>
            <p className="mt-3">
              All loans are subject to credit approval. Rates and terms are subject to change without notice. This is not a commitment to lend.
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 border-t border-white/12 pt-5 text-[11px] text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2" aria-label="Equal Housing Opportunity">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width={18} height={18} aria-hidden="true" fill="currentColor">
              <path d="M12 2L2 10h2v10h6v-6h4v6h6V10h2L12 2z" />
              <rect x="7" y="11.5" width="10" height="1.5" rx="0.75" fill="#3E4938" />
              <rect x="7" y="14" width="10" height="1.5" rx="0.75" fill="#3E4938" />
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
