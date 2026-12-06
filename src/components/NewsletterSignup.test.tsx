import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NewsletterSignup from "./NewsletterSignup";

const scriptSelector = 'script[data-uid="91991fcbe6"]';

describe("NewsletterSignup", () => {
  it("loads one Kit form script inside its container and removes it on unmount", () => {
    const { container, unmount } = render(<NewsletterSignup />);
    const formContainer = container.querySelector(".newsletter-signup__form");
    const script = formContainer?.querySelector(scriptSelector);

    expect(formContainer?.querySelectorAll(scriptSelector)).toHaveLength(1);
    expect(script).toHaveProperty("async", true);
    expect(script).toHaveAttribute(
      "src",
      "https://mortgages-by-shalanda.kit.com/91991fcbe6/index.js",
    );

    unmount();

    expect(document.querySelector(scriptSelector)).not.toBeInTheDocument();
  });

  it("uses the post-specific heading and subtext for the post variant", () => {
    render(<NewsletterSignup variant="post" />);

    expect(screen.getByRole("heading", { name: "Want the full breakdown of this one?" })).toBeInTheDocument();
    expect(screen.getByText("Subscribers get the deep cut: the guideline, the fix, and what I'd tell your agent.")).toBeInTheDocument();
  });
});
