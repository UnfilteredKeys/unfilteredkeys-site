import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FOOTER_AREAS, FOOTER_COLUMNS, SITE_NAV } from "./siteNav";
import { advisory, calculators, partners, paths, specialties } from "@/content/home";

const routes = new Set(
  [...readFileSync("src/App.tsx", "utf8").matchAll(/<Route path="([^"]+)" element={<(?!Navigate)/g)].map((m) => m[1]),
);

describe("site links", () => {
  it("header, footer and homepage links all point at real pages", () => {
    const links = [
      ...SITE_NAV.flatMap((item) => (item.to ? [item.to] : []).concat((item.children ?? []).map((c) => c.to))),
      ...FOOTER_COLUMNS.flatMap((c) => [...c.links, ...(c.secondaryLinks ?? [])].flatMap((l) => (l.to ? [l.to] : []))),
      ...FOOTER_AREAS.map((l) => l.to),
      ...[...paths, ...specialties, ...advisory, ...calculators].map((l) => l.to),
      ...partners.flatMap((l) => (l.to ? [l.to] : [])),
    ];
    expect(routes.size).toBeGreaterThan(30);
    expect(links.filter((to) => !routes.has(to.split("#")[0]))).toEqual([]);
  });

  it("the header has the approved menu, in order", () => {
    expect(SITE_NAV.map((item) => item.label)).toEqual([
      "Buy a Home", "VA & Military", "Refinance", "Investors & Commercial", "Specialty Financing", "Builders & Developers", "For Partners", "Resources", "About",
    ]);
  });

  it("lists each advisory page under the audience it serves", () => {
    const under = (label: string) => (SITE_NAV.find((item) => item.label === label)?.children ?? []).map((c) => c.to);
    expect(under("Refinance")).toEqual(["/refinance", "/mortgage-review"]);
    expect(under("Buy a Home")).toContain("/second-look");
    expect(under("Investors & Commercial")).toEqual([
      "/investors", "/bridge-loans", "/commercial-real-estate-financing", "/assisted-living-financing",
    ]);
    expect(under("Specialty Financing")).not.toContain("/assisted-living-financing");
  });

  it("sends self-employed and asset-based readers to their own page and sections, not the investor page", () => {
    const page = "/self-employed-mortgages-texas";
    const specialty = SITE_NAV.find((item) => item.label === "Specialty Financing")?.children ?? [];
    expect(specialty.find((c) => c.label === "Self-Employed and Business Owners")?.to).toBe(`${page}#business-income`);
    expect(specialty.find((c) => c.label === "Asset-Based Financing")?.to).toBe(`${page}#asset-based`);
    expect(specialty.map((c) => c.to)).not.toContain("/investors");
    expect(SITE_NAV.filter((item) => item.to).map((item) => item.to)).not.toContain(page);
    expect(specialties.find((s) => s.title === "Self-Employed & Business Owners")?.to).toBe(`${page}#business-income`);
    expect(specialties.find((s) => s.title === "Asset-Based Financing")?.to).toBe(`${page}#asset-based`);
    expect(specialties.find((s) => s.title === "Real Estate Investors")?.to).toBe("/investors");
    expect(FOOTER_COLUMNS.flatMap((c) => c.links).map((l) => l.to)).toContain(page);

    const source = readFileSync("src/pages/SelfEmployedMortgagesTexas.tsx", "utf8");
    expect(source).toMatch(/id="business-income"/);
    expect(source).toMatch(/id="asset-based"/);
    expect(source).toContain("BOOKING_LINKS.discovery");
    expect(source).not.toMatch(/\u2014|\d\s?%|no tax returns|guarantee/i);

    // The investor page keeps DSCR and points owner-occupied readers to the dedicated page.
    const investors = readFileSync("src/pages/Investors.tsx", "utf8");
    expect(investors).toContain("DSCR");
    expect(investors).toContain(page);
    expect(investors).not.toMatch(/Asset-based qualification|Profit and loss \(P&L\)/);
  });

  it("gives Builders & Developers its own first-level page, never under Construction & Renovation", () => {
    const top = SITE_NAV.find((item) => item.label === "Builders & Developers");
    expect(top).toEqual({ label: "Builders & Developers", to: "/builders-developers" });
    expect(SITE_NAV.flatMap((item) => item.children ?? []).map((c) => c.to)).not.toContain("/builders-developers");
    expect(FOOTER_COLUMNS.flatMap((c) => c.links).map((l) => l.to)).toContain("/builders-developers");
    expect(partners.find((p) => p.title === "Builders & Developers")?.to).toBe("/builders-developers");

    // The consumer page is for a home the reader will live in: it may point to the builder page, nothing more.
    const consumer = readFileSync("src/pages/ConstructionRenovationTexas.tsx", "utf8");
    expect(consumer).not.toMatch(/For builders and investors|builder-projects-heading|business-purpose|bridge/i);
    expect(consumer.match(/\/builders-developers/g)).toHaveLength(1);

    // Business-purpose pages send builders to the builder page, not the consumer page.
    for (const file of ["Investors", "BridgeLoans", "BuildersDevelopers"]) {
      const source = readFileSync(`src/pages/${file}.tsx`, "utf8");
      if (file !== "BuildersDevelopers") expect(source).not.toContain("/construction-renovation-loans-texas");
      expect(source).toContain(file === "BuildersDevelopers" ? "BOOKING_LINKS.discovery" : "/builders-developers");
    }
    const page = readFileSync("src/pages/BuildersDevelopers.tsx", "utf8");
    expect(page).toContain("BOOKING_LINKS.discovery");
    expect(page).not.toMatch(/\u2014|BOOKING_LINKS\.(homebuyer|preapproval|partner)/);
    expect(page.match(/Book a 15-Minute Builder Conversation/g)?.length).toBeGreaterThan(0);
  });

  it("routes general and introductory strategy CTAs to discovery without losing dedicated calendars", () => {
    const generalPages = [
      "AustinMortgage", "BuyAHome", "ConventionalLoanTexas", "CopperasCoveVALoan", "DallasMortgage",
      "DownPaymentAssistanceTexas", "ElPasoVALoan", "FhaLoanTexas", "GeorgetownMortgage", "HoustonMortgage",
      "HoustonVaLoan", "KilleenVaLoan", "PhysicianLoanAustinTx", "PhysicianLoanDallasTx", "PhysicianLoanHoustonTx",
      "PhysicianLoanSanAntonioTx", "PhysicianLoanTexas", "Playbook", "RoundRockMortgage", "SanAntonioMortgage",
      "TempleTexasMortgage", "VALoanTexas", "VaAppraisalChecklist", "VaLoanFaqTexas", "ConstructionRenovationTexas",
    ];
    for (const file of generalPages) {
      const source = readFileSync(`src/pages/${file}.tsx`, "utf8");
      expect(source, file).toContain("BOOKING_LINKS.discovery");
      expect(source, file).not.toContain("BOOKING_LINKS.homebuyer");
    }
    expect(readFileSync("src/components/DownPaymentSection.tsx", "utf8")).toContain("BOOKING_LINKS.discovery");
    expect(readFileSync("src/components/calculators/VaEntitlementCalc.tsx", "utf8")).toContain("BOOKING_LINKS.discovery");

    const calculators = readFileSync("src/pages/calculators.tsx", "utf8");
    expect(calculators).toContain("Book a 15-Minute Portfolio Strategy Call");
    expect(calculators).toContain("A free strategy call turns this estimate into an actual pre-approval");
    expect(calculators).toContain("A free strategy call turns estimates into a real pre-approval.");
    expect(calculators.match(/BOOKING_LINKS\.preapproval/g)).toHaveLength(2);

    expect(readFileSync("src/pages/FirstTimeBuyers.tsx", "utf8")).toContain("BOOKING_LINKS.homebuyer");
    expect(readFileSync("src/pages/Index.tsx", "utf8")).toContain("href={BOOKING_LINKS.partner}");
    expect(readFileSync("src/lib/siteNav.ts", "utf8")).toContain("href: BOOKING_LINKS.partner");
  });

});
