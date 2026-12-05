# Architecture rules
- New informational pages inherit the shared layout through AppRoutes; do not render a second header or footer.
- Scope page-specific semantic color and font tokens in src/index.css to avoid changing legacy global styling.
- The prerender script derives real page paths from App.tsx; adding a page route automatically includes it without a separate react-snap list.
- FAQ structured data and visible answers must use the same data array so their wording cannot diverge.
- Keep planner branching, result rules, and submission encoding in a tested pure module; prioritize specific advice and cap advice at three cards plus the mandatory occupancy warning.
- Planner inquiries use a separate Netlify form with a permanently rendered hidden detection form so prerendering registers fields before the quiz is completed.
- Blog posts live only in src/content/posts.ts (body blocks, faqs, and related-post slugs); the shared template supports list blocks and renders Quick Answers and FAQPage schema from the same faqs array, while prerender reads post slugs from that file to keep content and discovery synchronized.
