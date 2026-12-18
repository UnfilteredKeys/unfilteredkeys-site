import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NewsletterSignup from "./NewsletterSignup";

describe("NewsletterSignup", () => {
  it("posts the email directly to Kit in the hidden frame without a script embed", () => {
    const { container } = render(<NewsletterSignup />);
    const form = screen.getByRole("form");
    const email = screen.getByRole("textbox", { name: "Email address" });
    const iframe = screen.getByTitle("Newsletter signup");

    expect(form).toHaveAttribute("action", "https://app.kit.com/forms/7605449/subscriptions");
    expect(form).toHaveAttribute("method", "post");
    expect(form).toHaveAttribute("target", "kit-submit-frame");
    expect(email).toHaveAttribute("type", "email");
    expect(email).toHaveAttribute("name", "email_address");
    expect(email).toBeRequired();
    expect(email).toHaveAttribute("placeholder", "Your email address");
    expect(iframe).toHaveAttribute("name", "kit-submit-frame");
    expect(iframe).toHaveStyle({ display: "none" });
    expect(container.querySelector("script")).not.toBeInTheDocument();
  });

  it("disables duplicate submissions and replaces the form after the Kit frame loads", () => {
    render(<NewsletterSignup />);
    const button = screen.getByRole("button", { name: "Send me the deep cut" });

    fireEvent.submit(screen.getByRole("form"));
    expect(button).toBeDisabled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    fireEvent.load(screen.getByTitle("Newsletter signup"));
    expect(screen.queryByRole("form")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "You're in. Check your inbox to confirm your subscription.",
    );
  });

  it("uses the post-specific heading and subtext for the post variant", () => {
    render(<NewsletterSignup variant="post" />);

    expect(screen.getByRole("heading", { name: "Want the full breakdown of this one?" })).toBeInTheDocument();
    expect(screen.getByText("Subscribers get the deep cut: the guideline, the fix, and what I'd tell your agent.")).toBeInTheDocument();
  });

  it("labels the homepage brief button without changing the other variants", () => {
    const { unmount } = render(<NewsletterSignup variant="brief" />);
    expect(screen.getByRole("button", { name: "Subscribe to The Mortgage Brief" })).toBeInTheDocument();
    unmount();

    render(<NewsletterSignup variant="post" />);
    expect(screen.getByRole("button", { name: "Send me the deep cut" })).toBeInTheDocument();
  });
});
