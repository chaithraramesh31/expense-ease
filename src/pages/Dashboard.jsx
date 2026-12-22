import {
  Wallet,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useSelector, useDispatch } from "react-redux";
import { addTransaction, clearTransactions } from "../features/transactions/transactionSlice";
import SummaryCard from "../components/SummaryCard";
import RecentTransactions from "../components/RecentTransactions";

const chartData = [
  { month: "Jul", expenses: 12000 },
  { month: "Aug", expenses: 15000 },
  { month: "Sep", expenses: 10000 },
  { month: "Oct", expenses: 18000 },
  { month: "Nov", expenses: 14000 },
  { month: "Dec", expenses: 18500 },
];

const Dashboard = () => {
  const dispatch = useDispatch();

  const handleAddTransaction = () => {
    const newTransaction = {
      id: crypto.randomUUID(),
      title: "Coffee",
      category: "Food",
      date: "Dec 21, 2026",
      amount: 150,
      type: "expense",
    }

    dispatch(addTransaction(newTransaction));
  }

  const handleAddTransaction2 = () => {
    const newTransaction = {
      id: crypto.randomUUID(),
      title: "Upwork Income",
      category: "Income",
      date: "Dec 22, 2026",
      amount: 15000,
      type: "income",
    }

    dispatch(addTransaction(newTransaction));
  }

  const handleClearTransactions = () => {
    dispatch(clearTransactions());
  }

  const transactions = useSelector((state) => state.transactions.transactions);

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

  const totalBalance = totalIncome - totalExpenses;

  const totalTransactions = transactions
  .reduce((total) => {
    return total + 1;
  }, 0)

  return (
    <div className="space-y-8">

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        <SummaryCard
          title="Total Balance"
          amount={`₹${totalBalance.toLocaleString("en-IN")}`}
          icon={Wallet}
          color="bg-indigo-50 text-indigo-600"
        />

        <SummaryCard
          title="Total Income"
          amount={`₹${totalIncome.toLocaleString("en-IN")}`}
          icon={TrendingUp}
          color="bg-green-50 text-green-600"
        />

        <SummaryCard
          title="Total Expenses"
          amount={`₹${totalExpenses.toLocaleString("en-IN")}`}
          icon={TrendingDown}
          color="bg-red-50 text-red-500"
        />

      </div>

      {/* Expense Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">

        <h3 className="text-lg font-semibold text-slate-800 mb-6">
          Expense Overview
        </h3>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value) => [
                  `₹${Number(value).toLocaleString("en-IN")}`,
                  "Expenses",
                ]}
              />
              <Bar
                dataKey="expenses"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleAddTransaction}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Add Sample Transaction
        </button>

        <button
          onClick={handleAddTransaction2}
          className="bg-white text-indigo-600 border border-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 hover:text-white"
        >
          Add Income Transaction
        </button>

        <h3 className="text-lg font-semibold text-indigo-600">
          Total Transactions: {totalTransactions}
        </h3>

        <button
          onClick={handleClearTransactions}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Clear Transactions
        </button>
      </div>

      {/* Recent Transactions */}
      <RecentTransactions />

    </div>
  );
};

export default Dashboard;
