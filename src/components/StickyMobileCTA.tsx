import { Phone, ClipboardList, Calendar } from "lucide-react";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

const STYLE_ID = "sticky-mobile-cta-style";
const css = `
.sticky-mobile-cta { display: none; }
@media (max-width: 767px) {
  .sticky-mobile-cta { display: flex; }
  .sticky-mobile-cta-spacer { display: block; }
}
.sticky-mobile-cta-spacer { display: none; }
.sticky-mobile-cta a:active { border-bottom: 2px solid var(--site-sticky-icon); }
.sticky-mobile-cta a:focus-visible { outline: 2px solid #ffffff; outline-offset: -3px; }
.sticky-mobile-cta svg { color: var(--site-sticky-icon); }
`;


const btnStyle: React.CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  gap: "3px",
  background: "transparent",
  border: "none",
  borderBottom: "2px solid transparent",
  color: "#ffffff",
  fontFamily: "Outfit, system-ui, sans-serif",
  fontSize: "13px",
  fontWeight: 600,
  textDecoration: "none",
};

const StickyMobileCTA = () => (
  <>
    <style id={STYLE_ID} dangerouslySetInnerHTML={{ __html: css }} />
    <div className="sticky-mobile-cta-spacer" style={{ height: "56px" }} aria-hidden="true" />
    <nav
      className="sticky-mobile-cta"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: "56px",
        background: "var(--site-sticky-surface)",
        borderTop: "1px solid var(--site-sticky-line)",
        zIndex: 9999,
      }}
      aria-label="Quick contact"
    >
      <a href="tel:+12549359331" style={btnStyle}>
        <Phone size={20} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a href="https://scl.my1003app.com/554554/register" target="_blank" rel="noopener noreferrer" style={btnStyle}>
        <ClipboardList size={20} aria-hidden="true" />
        <span>Apply</span>
      </a>
      <a href={BOOKING_LINKS.discovery} target="_blank" rel="noopener noreferrer" style={btnStyle}>
        <Calendar size={20} aria-hidden="true" />
        <span>Schedule</span>
      </a>
    </nav>
  </>
);

export default StickyMobileCTA;
