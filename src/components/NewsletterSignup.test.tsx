import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import NewsletterSignup, { NEWSLETTER_RESPONSE_TIMEOUT_MS } from "./NewsletterSignup";

const KIT_ACTION = "https://app.kit.com/forms/7605449/subscriptions";
const frame = () => screen.getByTitle("Newsletter signup");

// jsdom reports the empty frame's own first load a moment after render; let that
// pass (as it has in a browser long before anyone submits) and then fake the clock.
const renderWithFakeClock = async () => {
  render(<NewsletterSignup />);
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
};

describe("NewsletterSignup", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("posts the email directly to Kit in the hidden frame without a script embed", () => {
    const { container } = render(<NewsletterSignup />);
    const form = screen.getByRole("form");
    const email = screen.getByRole("textbox", { name: "Email address" });
    const iframe = frame();

    expect(form).toHaveAttribute("action", KIT_ACTION);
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

  it("ignores a frame load that happens before any submission", () => {
    render(<NewsletterSignup />);

    fireEvent.load(frame());

    expect(screen.getByRole("form")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("asks the visitor to check their inbox instead of claiming success when the frame loads", () => {
    render(<NewsletterSignup />);
    const button = screen.getByRole("button", { name: "Send me the deep cut" });

    fireEvent.submit(screen.getByRole("form"));
    expect(button).toBeDisabled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    fireEvent.load(frame());

    const status = screen.getByRole("status");
    expect(screen.queryByRole("form")).not.toBeInTheDocument();
    expect(status).toHaveTextContent("If it went through, a confirmation email is on its way.");
    expect(status).toHaveTextContent("Check your inbox and spam folder");
    expect(status).not.toHaveTextContent(/you're in/i);
    expect(status).not.toHaveTextContent(/subscribed|success/i);
  });

  it("lets the visitor retry from the check-inbox message with their address kept", () => {
    render(<NewsletterSignup variant="post" postSlug="va-loan-military-allotment" />);
    fireEvent.change(screen.getByRole("textbox", { name: "Email address" }), {
      target: { value: "reader@example.com" },
    });
    fireEvent.submit(screen.getByRole("form"));
    fireEvent.load(frame());

    fireEvent.click(screen.getByRole("button", { name: "Try again" }));

    const form = screen.getByRole("form");
    expect(form).toHaveAttribute("action", KIT_ACTION);
    expect(screen.getByRole("textbox", { name: "Email address" })).toHaveValue("reader@example.com");
    expect(screen.getByRole("button", { name: "Send me the deep cut" })).toBeEnabled();
    expect(form.querySelector('input[name="fields[signup_post]"]')).toHaveValue("va-loan-military-allotment");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("re-enables the form with an error when no response arrives before the timeout", async () => {
    await renderWithFakeClock();
    fireEvent.submit(screen.getByRole("form"));

    act(() => {
      vi.advanceTimersByTime(NEWSLETTER_RESPONSE_TIMEOUT_MS - 1);
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send me the deep cut" })).toBeDisabled();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByRole("alert")).toHaveTextContent("We couldn't confirm your request reached us.");
    expect(screen.getByRole("button", { name: "Try again" })).toBeEnabled();
    expect(screen.getByRole("form")).toHaveAttribute("action", KIT_ACTION);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("does not time out after the frame has already responded", async () => {
    await renderWithFakeClock();
    fireEvent.submit(screen.getByRole("form"));
    fireEvent.load(frame());

    act(() => {
      vi.advanceTimersByTime(NEWSLETTER_RESPONSE_TIMEOUT_MS * 2);
    });

    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows the check-inbox message when a response arrives after the timeout", async () => {
    await renderWithFakeClock();
    fireEvent.submit(screen.getByRole("form"));
    act(() => {
      vi.advanceTimersByTime(NEWSLETTER_RESPONSE_TIMEOUT_MS);
    });

    fireEvent.load(frame());

    expect(screen.getByRole("status")).toHaveTextContent("If it went through");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("uses the post-specific heading and subtext for the post variant", () => {
    render(<NewsletterSignup variant="post" />);

    expect(screen.getByRole("heading", { name: "Want the full breakdown of this one?" })).toBeInTheDocument();
    expect(screen.getByText("I share practical real estate financing insights for owners, investors, builders and referral partners, including how a rental property's income and expenses shape a financing conversation.")).toBeInTheDocument();
  });

  it("labels the homepage brief button without changing the other variants", () => {
    const { unmount } = render(<NewsletterSignup variant="brief" />);
    expect(screen.getByRole("button", { name: "Subscribe to The Mortgage Brief" })).toBeInTheDocument();
    unmount();

    render(<NewsletterSignup variant="post" />);
    expect(screen.getByRole("button", { name: "Send me the deep cut" })).toBeInTheDocument();
  });
});
