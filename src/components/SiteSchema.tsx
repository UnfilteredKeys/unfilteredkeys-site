import { Helmet } from "react-helmet-async";

const BASE_URL = "https://shalandasmith.com";

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // Person (#shalanda) and WebSite (#website) live in index.html's static JSON-LD.
    // Keys by Shalanda is only the site's marketing brand, not a separate business entity.
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#securechoice`,
      name: "Secure Choice Lending",
      url: "https://securechoicelending.com",
      identifier: { "@type": "PropertyValue", propertyID: "NMLS", value: "1689518" },
      address: { "@type": "PostalAddress", addressLocality: "Riverside", addressRegion: "CA", addressCountry: "US" },
    },
  ],
};

export default function SiteSchema() {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(siteSchema)}</script>
    </Helmet>
  );
}
