import { describe, it, expect } from "vitest";

import {
  selectTransactions,
  selectMonthlyTransactions,
  selectMonthlySummary,
  selectCategoryExpenses,
  selectMonthlyTrend,
} from "./transactionSelectors";

const state = {
  transactions: {
    transactions: [
      {
        id: 1,
        title: "Salary",
        type: "income",
        category: "Salary",
        amount: 50000,
        date: "2026-12-01",
      },
      {
        id: 2,
        title: "Lunch",
        type: "expense",
        category: "Food",
        amount: 350,
        date: "2026-12-10",
      },
      {
        id: 3,
        title: "Groceries",
        type: "expense",
        category: "Food",
        amount: 650,
        date: "2026-12-15",
      },
      {
        id: 4,
        title: "Shopping",
        type: "expense",
        category: "Shopping",
        amount: 2000,
        date: "2026-12-20",
      },
      {
        id: 5,
        title: "Electricity Bill",
        type: "expense",
        category: "Bills",
        amount: 1200,
        date: "2026-11-15",
      },
    ],
  },
};

describe("Transaction selectors", () => {

  it("should return all transactions", () => {
    expect(selectTransactions(state)).toHaveLength(5);
  });

  it("should filter transactions by month", () => {
    const result = selectMonthlyTransactions(
      state,
      "2026-12"
    );

    expect(result).toHaveLength(4);
  });

  it("should calculate monthly summary correctly", () => {
    const result = selectMonthlySummary(
      state,
      "2026-12"
    );

    expect(result).toEqual({
      totalIncome: 50000,
      totalExpenses: 3000,
      totalBalance: 47000,
    });
  });

  it("should calculate expenses by category", () => {
    const result = selectCategoryExpenses(
      state,
      "2026-12"
    );

    expect(result).toEqual([
      { category: "Food", amount: 1000 },
      { category: "Shopping", amount: 2000 },
    ]);
  });

  it("should return zero totals for an empty month", () => {
    const result = selectMonthlySummary(
      state,
      "2027-01"
    );

    expect(result).toEqual({
      totalIncome: 0,
      totalExpenses: 0,
      totalBalance: 0,
    });
  });

  it("should generate six months of expense data", () => {
    const result = selectMonthlyTrend(
      state,
      "2026-12"
    );

    expect(result).toHaveLength(6);

    expect(result[5].expenses).toBe(3000);
    expect(result[4].expenses).toBe(1200);
    expect(result[0].expenses).toBe(0);
  });

});