import { createSelector } from "@reduxjs/toolkit";

export const selectTransactions = (state) => {
  return state.transactions.transactions;
};

const selectMonth = (state, selectedMonth) => {
  return selectedMonth;
};

export const selectMonthlyTransactions = createSelector(
  [selectTransactions, selectMonth],

  (transactions, selectedMonth) => {
    return transactions.filter((transaction) =>
      transaction.date.startsWith(selectedMonth)
    );
  }
);

const calculateTotals = (transactions) => {
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => {
      return total + transaction.amount;
    }, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => {
      return total + transaction.amount;
    }, 0);

  return {
    totalIncome,
    totalExpenses,
    totalBalance: totalIncome - totalExpenses,
  };
};

export const selectMonthlySummary = createSelector(
  [selectMonthlyTransactions],

  (transactions) => {
    return calculateTotals(transactions);
  }
);

export const selectCategoryExpenses = createSelector(
  [selectMonthlyTransactions],

  (transactions) => {
    const categoryTotals = {};

    transactions
      .filter((transaction) => transaction.type === "expense")
      .forEach((transaction) => {
        const category = transaction.category;

        categoryTotals[category] =
          (categoryTotals[category] || 0) + transaction.amount;
      });

    return Object.entries(categoryTotals).map(
      ([category, amount]) => {
        return {
          category,
          amount,
        };
      }
    );
  }
);

export const selectMonthlyTrend = createSelector(
  [selectTransactions, selectMonth],

  (transactions, selectedMonth) => {
    const [year, month] = selectedMonth
      .split("-")
      .map(Number);

    const monthlyData = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date(year, month - 1 - i, 1);

      const monthKey =
        date.getFullYear() +
        "-" +
        String(date.getMonth() + 1).padStart(2, "0");

      const monthTransactions = transactions.filter(
        (transaction) =>
          transaction.date.startsWith(monthKey)
      );

      const { totalIncome, totalExpenses } =
        calculateTotals(monthTransactions);

      monthlyData.push({
        month: date.toLocaleDateString("en-US", {
          month: "short",
          year: "2-digit",
        }),
        income: totalIncome,
        expenses: totalExpenses,
      });
    }

    return monthlyData;
  }
);