import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import VaEntitlementCalc from "./VaEntitlementCalc";

describe("VaEntitlementCalc", () => {
  it("uses the 2027 limit in the default entitlement calculation", () => {
    render(<VaEntitlementCalc />);

    expect(screen.getByText("$855,400")).toBeInTheDocument();
    expect(screen.getByText("$158,850")).toBeInTheDocument();
    expect(screen.getByText("$635,400")).toBeInTheDocument();
  });
});
