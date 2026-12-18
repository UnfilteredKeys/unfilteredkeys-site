import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FOOTER_AREAS, FOOTER_COLUMNS, SITE_NAV } from "./siteNav";
import { advisory, calculators, paths, specialties } from "@/content/home";

const routes = new Set(
  [...readFileSync("src/App.tsx", "utf8").matchAll(/<Route path="([^"]+)" element={<(?!Navigate)/g)].map((m) => m[1]),
);

describe("site links", () => {
  it("header, footer and homepage links all point at real pages", () => {
    const links = [
      ...SITE_NAV.flatMap((item) => (item.to ? [item.to] : []).concat((item.children ?? []).map((c) => c.to))),
      ...FOOTER_COLUMNS.flatMap((c) => c.links.flatMap((l) => (l.to ? [l.to] : []))),
      ...FOOTER_AREAS.map((l) => l.to),
      ...[...paths, ...specialties, ...advisory, ...calculators].map((l) => l.to),
    ];
    expect(routes.size).toBeGreaterThan(30);
    expect(links.filter((to) => !routes.has(to))).toEqual([]);
  });

  it("the header has the approved menu, in order", () => {
    expect(SITE_NAV.map((item) => item.label)).toEqual([
      "Buy a Home", "VA & Military", "Refinance", "Investors", "Specialty Financing", "For Partners", "Resources", "About",
    ]);
  });
});
