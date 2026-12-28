import { Outlet } from "react-router-dom";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import StickyMobileCTA from "./StickyMobileCTA";
import UniversalAccess from "./UniversalAccess";
import SiteSchema from "./SiteSchema";

const SiteLayout = () => {
  return (
  <div className="min-h-screen bg-background cl-theme">
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <SiteSchema />
    <SiteNav />
    <main id="main-content" tabIndex={-1}>
      <Outlet />
    </main>
    <SiteFooter />
    <StickyMobileCTA />
    <UniversalAccess />
  </div>
  );
};

export default SiteLayout;
