import { Helmet } from "react-helmet-async";

const BASE_URL = "https://shalandasmith.com";

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // Person (#shalanda) and WebSite (#website) live in index.html's static JSON-LD.
    {
      "@type": "FinancialService",
      "@id": `${BASE_URL}/#business`,
      name: "Keys by Shalanda",
      url: BASE_URL,
      description:
        "Texas mortgage broker specializing in VA loans for military families and veterans, plus FHA, conventional, physician, construction, and investor loans.",
      telephone: "+1-254-935-9331",
      logo: `${BASE_URL}/favicon.svg`,
      image: `${BASE_URL}/headshot.jpg`,
      areaServed: [{ "@type": "State", name: "Texas" }, ...["Killeen", "Fort Hood", "Copperas Cove", "Temple", "San Antonio", "Austin", "Round Rock", "Georgetown", "Houston", "Dallas", "El Paso"].map((name) => ({ "@type": "Place", name }))],
      founder: { "@id": `${BASE_URL}/#shalanda` },
      employee: { "@id": `${BASE_URL}/#shalanda` },
      parentOrganization: { "@id": `${BASE_URL}/#securechoice` },
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#securechoice`,
      name: "Secure Choice Lending",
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
