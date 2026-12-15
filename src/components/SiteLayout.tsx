import { Outlet } from "react-router-dom";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import StickyMobileCTA from "./StickyMobileCTA";
import SiteSchema from "./SiteSchema";

const SiteLayout = () => (
  <div className="min-h-screen bg-background">
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <SiteSchema />
    <SiteNav />
    <main id="main-content" tabIndex={-1}>
      <Outlet />
    </main>
    <SiteFooter />
    <StickyMobileCTA />
  </div>
);

export default SiteLayout;
