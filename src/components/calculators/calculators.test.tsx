import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TexasPaymentCalc } from "@/pages/calculators";
import VaEntitlementCalc from "./VaEntitlementCalc";
import VaFundingFeeCalc from "./VaFundingFeeCalc";

const set = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

// Value shown in the result box under a label.
const result = (label: string) => screen.getByText(label, { selector: "div" }).nextElementSibling?.textContent;

// Independent amortization check: payment = L * r / (1 - (1 + r)^-n).
const payment = (loan: number, annualRate: number, years: number) => {
  const r = annualRate / 100 / 12;
  return (loan * r) / (1 - Math.pow(1 + r, -years * 12));
};
const dollars = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });

describe("Texas payment calculator", () => {
  it("breaks down the default conventional example", () => {
    render(<TexasPaymentCalc />);

    const pi = payment(315000, 6.75, 30);
    expect(screen.getByText(/Base loan amount: \$315,000/)).toBeInTheDocument();
    expect(result("Principal & Interest")).toBe(dollars(pi));
    expect(result("Principal & Interest")).toBe("$2,043.08");
    expect(result("Property Taxes")).toBe("$612.50");
    expect(result("Homeowners Insurance")).toBe("$150.00");
    expect(result("Estimated Total Monthly")).toBe(dollars(pi + 612.5 + 150));
  });

  it("recalculates when price, taxes, HOA and PMI change", () => {
    render(<TexasPaymentCalc />);

    set("Home Price", "400000");
    set("Combined Property Tax Rate (%)", "2.4");
    set("Monthly HOA Dues ($, Optional)", "50");
    set("Monthly PMI Quote ($)", "90");

    const pi = payment(360000, 6.75, 30);
    expect(result("Principal & Interest")).toBe(dollars(pi));
    expect(result("Property Taxes")).toBe("$800.00");
    expect(result("HOA Dues")).toBe("$50.00");
    expect(result("Conventional PMI / Mo")).toBe("$90.00");
    expect(result("Estimated Total Monthly")).toBe(dollars(pi + 800 + 150 + 50 + 90));
  });

  it("finances the VA funding fee on a zero-down purchase and removes it when exempt", () => {
    render(<TexasPaymentCalc />);

    set("Loan Type", "va");
    expect(screen.getByText(/VA funding fee: \$7,525 \(2\.15%\)/)).toBeInTheDocument();
    expect(screen.getByText(/Total financed loan amount: \$357,525/)).toBeInTheDocument();
    expect(result("Principal & Interest")).toBe(dollars(payment(357525, 6.75, 30)));

    set("VA Use", "subsequent");
    expect(screen.getByText(/VA funding fee: \$11,550 \(3\.30%\)/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("switch", { name: "Funding-fee exempt" }));
    expect(screen.queryByText(/VA funding fee: \$/)).not.toBeInTheDocument();
    expect(screen.getByText(/Total financed loan amount: \$350,000/)).toBeInTheDocument();
    expect(result("Principal & Interest")).toBe(dollars(payment(350000, 6.75, 30)));
  });
});

describe("VA funding fee calculator", () => {
  it("applies the first-use, zero-down rate by default", () => {
    render(<VaFundingFeeCalc />);

    expect(result("Base Loan Amount")).toBe("$350,000");
    expect(result("Funding Fee Rate")).toBe("2.15%");
    expect(result("Funding Fee")).toBe("$7,525");
    expect(result("Total Financed Loan")).toBe("$357,525");
  });

  it.each([
    ["0", "first", "2.15%", "$8,600"],
    ["0", "subsequent", "3.30%", "$13,200"],
    ["19999", "first", "2.15%", "$8,170"],
    ["20000", "subsequent", "1.50%", "$5,700"],
    ["40000", "first", "1.25%", "$4,500"],
  ])("uses the right purchase band for $%s down, %s use", (down, use, rate, fee) => {
    render(<VaFundingFeeCalc />);

    set("Purchase Price", "400000");
    set("Down Payment ($)", down);
    set("VA Loan Use", use);

    expect(result("Funding Fee Rate")).toBe(rate);
    expect(result("Funding Fee")).toBe(fee);
  });

  it("handles refinances, exemption and paying the fee at closing", () => {
    render(<VaFundingFeeCalc />);

    set("Transaction", "irrrl");
    expect(result("Funding Fee Rate")).toBe("0.50%");
    expect(result("Funding Fee")).toBe("$1,750");

    set("Transaction", "nonVaRefi");
    expect(result("Funding Fee Rate")).toBe("2.15%");

    set("How Will the Fee Be Handled?", "closing");
    expect(result("Funding Fee")).toBe("$7,525");
    expect(result("Total Financed Loan")).toBe("$350,000");
    expect(screen.getByText(/\$7,525 estimated due from the borrower at closing/)).toBeInTheDocument();

    set("Funding-Fee Status", "exempt");
    expect(result("Funding Fee Rate")).toBe("Exempt");
    expect(result("Funding Fee")).toBe("$0");
  });
});

describe("VA entitlement calculator", () => {
  it("shows when remaining entitlement falls short and how a down payment covers it", () => {
    render(<VaEntitlementCalc />);

    expect(result("Remaining Entitlement")).toBe("$158,850");
    expect(result("Additional Down Payment Needed")).toBe("$0");

    set("Purchase price", "700000");
    expect(result("Minimum Estimated Down Payment")).toBe("$16,150");
    expect(result("Additional Down Payment Needed")).toBe("$16,150");

    set("Proposed down payment", "20000");
    expect(result("Estimated Base Loan")).toBe("$680,000");
    expect(result("Additional Down Payment Needed")).toBe("$0");
  });

  it("recalculates remaining entitlement from the amount charged", () => {
    render(<VaEntitlementCalc />);

    set("Total entitlement charged on COE", "100000");

    expect(result("Remaining Entitlement")).toBe("$113,850");
    expect(result("Estimated Zero-Down Capacity")).toBe("$455,400");
  });
});
