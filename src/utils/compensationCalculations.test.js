import { describe, expect, it } from "vitest";
import {
  calculateCompensationSummary,
  formatMoneyLKR,
} from "./compensationCalculations";

describe("calculateCompensationSummary", () => {
  it("adds basic and bonus, then deducts sports fund and staff fund", () => {
    expect(
      calculateCompensationSummary({
        basicSalary: 15000,
        monthlyBonus: 2500,
        sportsFundPercentage: 2,
        staffFundAmount: 100,
      })
    ).toEqual({
      totalSalary: 17500,
      sportsFundAmount: 350,
      staffFundAmount: 100,
      remainingTotalSalary: 17050,
    });
  });

  it("treats missing and non-numeric inputs as zero", () => {
    expect(calculateCompensationSummary()).toEqual({
      totalSalary: 0,
      sportsFundAmount: 0,
      staffFundAmount: 0,
      remainingTotalSalary: 0,
    });
    expect(
      calculateCompensationSummary({
        basicSalary: "nope",
        monthlyBonus: null,
        sportsFundPercentage: undefined,
        staffFundAmount: "",
      }).totalSalary
    ).toBe(0);
  });

  it("rounds money to two decimal places", () => {
    expect(
      calculateCompensationSummary({ basicSalary: 10.5, monthlyBonus: 0.2 })
        .totalSalary
    ).toBe(10.7);
  });
});

describe("formatMoneyLKR", () => {
  it("formats with two fraction digits", () => {
    expect(formatMoneyLKR(17500)).toBe(
      (17500).toLocaleString("en-LK", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
    expect(formatMoneyLKR("bad")).toBe(
      (0).toLocaleString("en-LK", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  });
});
