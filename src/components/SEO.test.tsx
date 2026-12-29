import fs from "node:fs";
import path from "node:path";
import { render, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import SEO, { SHARE_IMAGE, SHARE_IMAGE_ALT } from "./SEO";

const metas = (selector: string) =>
  [...document.head.querySelectorAll(selector)].map((m) => m.getAttribute("content"));

describe("share image", () => {
  it("puts one absolute link-card image with alt text on every page", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/refinance"]}>
          <SEO title="Test page" description="Test description" canonical="/refinance" />
        </MemoryRouter>
      </HelmetProvider>,
    );
    await waitFor(() => expect(metas('meta[property="og:image"]')).toEqual([SHARE_IMAGE]));
    expect(SHARE_IMAGE).toBe("https://shalandasmith.com/og-card-olive.png");
    expect(metas('meta[name="twitter:image"]')).toEqual([SHARE_IMAGE]);
    expect(metas('meta[property="og:image:alt"]')).toEqual([SHARE_IMAGE_ALT]);
    expect(metas('meta[name="twitter:image:alt"]')).toEqual([SHARE_IMAGE_ALT]);
    expect(metas('meta[property="og:site_name"]')).toEqual(["Keys by Shalanda"]);
    expect(SHARE_IMAGE_ALT).toContain("NMLS #554554");
    expect(SHARE_IMAGE_ALT).toContain("NMLS #1689518");
  });

  it("ships the card as a 1200x630 PNG", () => {
    const png = fs.readFileSync(path.resolve(process.cwd(), "public/og-card-olive.png"));
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  });
});
