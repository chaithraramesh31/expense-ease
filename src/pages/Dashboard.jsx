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
  return (
    <div className="space-y-8">

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        <SummaryCard
          title="Total Balance"
          amount="₹26,500"
          icon={Wallet}
          color="bg-indigo-50 text-indigo-600"
        />

        <SummaryCard
          title="Total Income"
          amount="₹55,000"
          icon={TrendingUp}
          color="bg-green-50 text-green-600"
        />

        <SummaryCard
          title="Total Expenses"
          amount="₹28,500"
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

      {/* Recent Transactions */}
      <RecentTransactions />

    </div>
  );
};

export default Dashboard;
