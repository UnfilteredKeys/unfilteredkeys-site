import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import MortgageBriefInvite from "./MortgageBriefInvite";
import { sortedPosts } from "@/content/posts";

const variants = ["default", "post", "brief", "buyer"] as const;
const show = (props: Parameters<typeof MortgageBriefInvite>[0] = {}) =>
  render(
    <MemoryRouter>
      <MortgageBriefInvite {...props} />
    </MemoryRouter>,
  );

describe("MortgageBriefInvite", () => {
  it.each(variants)("invites visitors to the articles and collects nothing (%s)", (variant) => {
    const { container } = show({ variant });

    expect(screen.getByText("The Mortgage Brief")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    expect(container.querySelector("form, input, button, iframe, script")).toBeNull();

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", variant === "default" ? `/blog/${sortedPosts()[0].slug}` : "/blog");
    expect(links[0]).not.toHaveAttribute("target");

    expect(container.textContent).not.toMatch(/subscrib|sign up|inbox|email|confirm|you're in|—/i);
  });

  it.each([
    ["the generic profile", "https://connect.securechoicelending.com/go/shalanda-smith"],
    ["a booking calendar", "https://connect.securechoicelending.com/book/discovery-call"],
    ["another site", "https://app.kit.com/forms/7605449/subscriptions"],
  ])("keeps the article invitation when configured with %s", (_label, signupUrl) => {
    show({ variant: "brief", signupUrl });
    expect(screen.getByRole("link")).toHaveAttribute("href", "/blog");
  });

  it("links out transparently once a verified SCL Connect page is configured", () => {
    const signupUrl = "https://connect.securechoicelending.com/newsletter/shalanda-smith";
    const { container } = show({ variant: "brief", signupUrl });

    const link = screen.getByRole("link", { name: "Sign up on Secure Choice Connect" });
    expect(link).toHaveAttribute("href", signupUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText(/You are not subscribed until you finish signing up there/)).toBeInTheDocument();
    expect(container.querySelector("form, input, iframe")).toBeNull();
  });
});
