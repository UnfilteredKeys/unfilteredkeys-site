# Architecture rules
- New informational pages inherit the shared layout through AppRoutes; do not render a second header or footer.
- Scope page-specific semantic color and font tokens in src/index.css to avoid changing legacy global styling.
- The prerender script derives real page paths from App.tsx; adding a page route automatically includes it without a separate react-snap list.
- FAQ structured data and visible answers must use the same data array so their wording cannot diverge.