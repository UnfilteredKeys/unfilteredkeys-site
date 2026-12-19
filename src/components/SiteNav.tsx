import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import KeyIcon from "./KeyIcon";
import { BOOKING_LINKS } from "@/lib/bookingLinks";
import { SITE_NAV } from "@/lib/siteNav";

// Colors come from the --site-* variables in src/index.css so a themed page
// (.cl-theme) restyles the header without changing it for other pages.
const SiteNav = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpenIdx(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape closes the phone menu and returns focus to its button.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <nav className="site-nav" aria-label="Main">
      <div className="site-nav__bar">
        <Link to="/" className="site-nav__logo">
          <KeyIcon size={40} />
          <span className="site-nav__wordmark">
            <span className="site-nav__wordmark-top">Keys by</span>
            <span className="site-nav__wordmark-name">Shalanda</span>
            <span className="site-nav__powered">Powered by Secure Choice Lending</span>
            <span className="site-nav__wordmark-tag">Structured Mortgage Strategy</span>
            <span className="sr-only">, home</span>
          </span>
        </Link>

        <ul className="site-nav__list">
          {SITE_NAV.map((item, idx) => {
            const isOpen = openIdx === idx;
            const menuId = `site-nav-menu-${idx}`;
            if (!item.children?.length) {
              return (
                <li key={item.label} className="site-nav__item">
                  <Link to={item.to!} className="site-nav__trigger">
                    {item.label}
                  </Link>
                </li>
              );
            }
            return (
              <li
                key={item.label}
                className="site-nav__item"
                onMouseEnter={() => setOpenIdx(idx)}
                onMouseLeave={() => setOpenIdx(null)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenIdx(null);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && isOpen) {
                    setOpenIdx(null);
                    event.currentTarget.querySelector("button")?.focus();
                  }
                }}
              >
                <button
                  type="button"
                  className="site-nav__trigger"
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  {item.label}
                  <span className="site-nav__caret" aria-hidden="true" />
                </button>
                <div id={menuId} className="site-nav__menu" data-open={isOpen}>
                  {item.children.map((child) => (
                    <Link key={child.to + child.label} to={child.to} onClick={() => setOpenIdx(null)}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="site-nav__actions">
          <a href="tel:+12549359331" className="site-nav__phone">
            254-935-9331
          </a>
          <a href={BOOKING_LINKS.discovery} target="_blank" rel="noopener noreferrer" className="site-nav__cta">
            Let's Talk
          </a>
        </div>

        <button
          type="button"
          ref={menuButtonRef}
          className="site-nav__hamburger"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="site-mobile-menu"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <>
                <path d="M3 6h18" />
                <path d="M3 12h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div id="site-mobile-menu" className="site-nav__mobile">
          {SITE_NAV.map((item) =>
            item.children?.length ? (
              <div key={item.label} className="site-nav__mobile-group">
                <div className="site-nav__mobile-label">{item.label}</div>
                <div className="site-nav__mobile-links">
                  {item.children.map((child) => (
                    <Link key={child.to + child.label} to={child.to} onClick={() => setMobileOpen(false)}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.label} to={item.to!} className="site-nav__mobile-top" onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ),
          )}
          <div className="site-nav__mobile-actions">
            <a href={BOOKING_LINKS.discovery} target="_blank" rel="noopener noreferrer" className="site-nav__cta">
              Let's Talk
            </a>
            <a href="tel:+12549359331" className="site-nav__phone">
              254-935-9331
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default SiteNav;
