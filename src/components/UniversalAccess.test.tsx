import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import UniversalAccess from "./UniversalAccess";

afterEach(() => {
  document.documentElement.classList.remove("ua-large-text", "ua-high-contrast");
});

describe("universal access controls", () => {
  it("applies larger text and high contrast, then resets both", async () => {
    render(<UniversalAccess />);
    const trigger = screen.getByRole("button", { name: "Accessibility options" });
    fireEvent.click(trigger);

    const largerText = await screen.findByRole("switch", { name: "Larger text" });
    const highContrast = screen.getByRole("switch", { name: "High contrast" });
    fireEvent.click(largerText);
    fireEvent.click(highContrast);
    expect(largerText).toHaveAttribute("aria-checked", "true");
    expect(highContrast).toHaveAttribute("aria-checked", "true");
    expect(document.documentElement).toHaveClass("ua-large-text", "ua-high-contrast");

    fireEvent.click(screen.getByRole("button", { name: "Reset options" }));
    await waitFor(() => {
      expect(largerText).toHaveAttribute("aria-checked", "false");
      expect(highContrast).toHaveAttribute("aria-checked", "false");
      expect(document.documentElement).not.toHaveClass("ua-large-text");
      expect(document.documentElement).not.toHaveClass("ua-high-contrast");
    });
  });

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<UniversalAccess />);
    const trigger = screen.getByRole("button", { name: "Accessibility options" });
    fireEvent.click(trigger);
    expect(await screen.findByRole("dialog", { name: "Accessibility options" })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });
});
