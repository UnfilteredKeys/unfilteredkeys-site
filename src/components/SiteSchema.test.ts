import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { siteSchema } from "./SiteSchema";

const BASE = "https://shalandasmith.com";

type SchemaNode = {
  "@id"?: string;
  "@type"?: string;
  name?: string;
  telephone?: string;
  worksFor?: { "@id": string };
  publisher?: { "@id": string };
  areaServed?: Array<{ name: string }>;
  [key: string]: unknown;
};

const staticHtml = readFileSync("index.html", "utf8");
const staticJson = staticHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
if (!staticJson) throw new Error("Static JSON-LD is missing from index.html");
const staticNodes = (JSON.parse(staticJson) as { "@graph": SchemaNode[] })["@graph"];
const organizationNodes = siteSchema["@graph"] as SchemaNode[];
const allNodes = [...staticNodes, ...organizationNodes];

describe("sitewide brand schema", () => {
  it("represents Keys by Shalanda only as the website name, not a business", () => {
    expect(allNodes.filter((node) => node.name === "Keys by Shalanda").map((node) => node["@type"])).toEqual(["WebSite"]);
    expect(allNodes.some((node) => node["@type"] === "FinancialService")).toBe(false);
    expect(allNodes.some((node) => node["@id"] === `${BASE}/#business`)).toBe(false);
    expect(JSON.stringify(allNodes)).not.toMatch(/"founder"|"employee"|"parentOrganization"/);
  });

  it("links Shalanda to the single Secure Choice Lending organization", () => {
    const person = staticNodes.find((node) => node["@id"] === `${BASE}/#shalanda`);
    const website = staticNodes.find((node) => node["@id"] === `${BASE}/#website`);

    expect(organizationNodes).toHaveLength(1);
    expect(organizationNodes[0]).toMatchObject({
      "@type": "Organization",
      "@id": `${BASE}/#securechoice`,
      name: "Secure Choice Lending",
    });
    expect(person?.worksFor).toEqual({ "@id": `${BASE}/#securechoice` });
    expect(website?.publisher).toEqual({ "@id": `${BASE}/#shalanda` });
  });

  it("keeps Shalanda's contact details and full service coverage on the Person node", () => {
    const person = staticNodes.find((node) => node["@id"] === `${BASE}/#shalanda`);

    expect(person?.telephone).toBe("+1-254-935-9331");
    expect(person?.areaServed?.map((area) => area.name)).toEqual([
      "Texas",
      "Killeen",
      "Fort Hood",
      "Copperas Cove",
      "Temple",
      "San Antonio",
      "Austin",
      "Round Rock",
      "Georgetown",
      "Houston",
      "Dallas",
      "El Paso",
    ]);
  });
});
