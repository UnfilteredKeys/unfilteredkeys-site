import { Outlet, useLocation } from "react-router-dom";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import StickyMobileCTA from "./StickyMobileCTA";
import SiteSchema from "./SiteSchema";

// Pages opted in to the Phase 2 "Comfortable Luxury" palette (tokens in src/index.css).
const CL_THEME_PATHS = new Set(["/", "/second-look", "/mortgage-review", "/about", "/buy", "/refinance"]);

const SiteLayout = () => {
  const { pathname } = useLocation();
  const themed = CL_THEME_PATHS.has(pathname);
  return (
  <div className={`min-h-screen bg-background${themed ? " cl-theme" : ""}`}>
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
};

export default SiteLayout;
