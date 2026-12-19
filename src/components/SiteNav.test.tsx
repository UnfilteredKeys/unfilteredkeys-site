import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import SiteNav from "./SiteNav";

const renderNav = () =>
  render(
    <MemoryRouter>
      <SiteNav />
    </MemoryRouter>,
  );

describe("site header", () => {
  it("closes the phone menu on Escape and returns focus to its button", () => {
    renderNav();
    const button = screen.getByRole("button", { name: "Toggle menu" });

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });

  it("names the brand link with every word it shows", () => {
    renderNav();
    const brand = screen.getByRole("link", { name: /Keys by\s*Shalanda\s*Powered by Secure Choice Lending/ });

    // No separate spoken label: the name is the visible text, so the two cannot drift apart.
    expect(brand).not.toHaveAttribute("aria-label");
    expect(brand).toHaveAccessibleName(/home$/);
  });
});
