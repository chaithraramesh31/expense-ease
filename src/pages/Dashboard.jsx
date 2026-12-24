import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import SummaryCard from "../components/SummaryCard";
import RecentTransactions from "../components/RecentTransactions";

import MonthlyExpenseChart from "../components/charts/MonthlyExpenseChart";
import CategoryExpenseChart from "../components/charts/CategoryExpenseChart";
import IncomeExpenseChart from "../components/charts/IncomeExpenseChart";

import {
  selectMonthlyTransactions,
  selectMonthlySummary,
  selectCategoryExpenses,
  selectMonthlyTrend,
} from "../features/transactions/transactionSelectors";

const getCurrentMonth = () => {
  const today = new Date();

  return (
    today.getFullYear() +
    "-" +
    String(today.getMonth() + 1).padStart(2, "0")
  );
};

const formatCurrency = (amount) => {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
};

const Dashboard = () => {
  const [selectedMonth, setSelectedMonth] =
    useState(localStorage.getItem("expense-ease-selected-month") || getCurrentMonth);

  useEffect(() => {
    localStorage.setItem(
      "expense-ease-selected-month",
      selectedMonth
    );
  }, [selectedMonth]);  

  const transactions = useSelector((state) =>
    selectMonthlyTransactions(state, selectedMonth)
  );

  const { totalIncome, totalExpenses, totalBalance } =
    useSelector((state) =>
      selectMonthlySummary(state, selectedMonth)
    );

  const categoryExpenses = useSelector((state) =>
    selectCategoryExpenses(state, selectedMonth)
  );

  const monthlyTrend = useSelector((state) =>
    selectMonthlyTrend(state, selectedMonth)
  );

  return (
    <div className="space-y-6">

      {/* Dashboard Heading & Month Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Financial Overview
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Track your income and expenses.
          </p>
        </div>

        <input
          type="month"
          aria-label="Select dashboard month"
          value={selectedMonth}
          onChange={(event) => {
            if (event.target.value) {
              setSelectedMonth(event.target.value);
            }
          }}
          className="bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500"
        />

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        <SummaryCard
          title="Monthly Balance"
          amount={formatCurrency(totalBalance)}
          icon={Wallet}
          color="bg-indigo-50 text-indigo-600"
          selectedMonth={selectedMonth}
        />

        <SummaryCard
          title="Monthly Income"
          amount={formatCurrency(totalIncome)}
          icon={TrendingUp}
          color="bg-green-50 text-green-600"
          selectedMonth={selectedMonth}
        />

        <SummaryCard
          title="Monthly Expenses"
          amount={formatCurrency(totalExpenses)}
          icon={TrendingDown}
          color="bg-red-50 text-red-500"
          selectedMonth={selectedMonth}
        />

      </div>

      {/* Monthly Expense Overview */}
      <MonthlyExpenseChart data={monthlyTrend} />

      {/* Category and Income/Expense Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <CategoryExpenseChart
          data={categoryExpenses}
        />

        <IncomeExpenseChart
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          selectedMonth = {selectedMonth}
        />

      </div>

      {/* Recent Transactions */}
      <RecentTransactions transactions={transactions} />

    </div>
  );
};

export default Dashboard;