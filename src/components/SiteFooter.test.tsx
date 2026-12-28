import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import SiteFooter from "./SiteFooter";

const renderFooter = () => render(<MemoryRouter><SiteFooter /></MemoryRouter>);

describe("site footer", () => {
  it("opens the five requested navigation groups by default", () => {
    const { container } = renderFooter();
    const groups = [...container.querySelectorAll("details.site-footer-group")];
    expect(groups.map((group) => group.querySelector("summary")?.textContent)).toEqual([
      "Explore", "Loan Programs", "Tools & Calculators", "Learning Center", "Legal & Disclosures",
    ]);
    expect(groups.every((group) => group.hasAttribute("open"))).toBe(true);
  });

  it("keeps the legal destinations unique and uses the required hosts", () => {
    const { container } = renderFooter();
    const footer = container.querySelector("footer");
    expect(footer).not.toBeNull();
    const links = [...footer!.querySelectorAll("a")];
    const hrefs = links.map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("https://securechoicelending.com/state-licensing");
    expect(hrefs).toContain("https://securechoicelending.com/privacy");
    expect(hrefs).toContain("https://securechoicelending.com/terms");
    expect(hrefs).toContain("https://securechoicelending.com/cookies");
    expect(hrefs).toContain("https://securechoicelending.com/stop-trigger-leads");
    expect(hrefs).toContain("https://securechoicelending.com/texas-complaint-notice");
    expect(hrefs).toContain("https://www.nmlsconsumeraccess.org/");
    expect(hrefs).toContain("/accessibility");
    expect(hrefs.filter((href) => href === "https://www.sml.texas.gov")).toHaveLength(1);
    expect(hrefs.filter((href) => href === "/accessibility")).toHaveLength(1);
    expect(hrefs.filter((href) => href === "https://www.nmlsconsumeraccess.org/")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Texas Complaint Notice" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Accessibility Statement" })).toBeInTheDocument();
    const footerNav = screen.getByRole("navigation", { name: "Footer" });
    expect(within(footerNav).getByText("Secure Choice Lending corporate references")).toBeInTheDocument();
  });
});
