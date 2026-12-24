import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const IncomeExpenseChart = ({
  totalIncome,
  totalExpenses,
  selectedMonth,
}) => {

  const month = new Date(`${selectedMonth}-01T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
  })

  const chartData = [
    {
      period: month,
      income: totalIncome,
      expenses: totalExpenses,
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 min-w-0">

      <h3 className="text-lg font-semibold text-slate-800">
        Income vs. Expenses
      </h3>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Compare your monthly earnings and spending
      </p>

      {totalIncome === 0 && totalExpenses === 0 ? (
        <div className="h-72 flex items-center justify-center text-sm text-slate-400">
          No transactions recorded for this month.
        </div>
      ) : (
        <div className="h-60 sm:h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="period"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />

              <YAxis
                width={75}
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString("en-IN")}`
                }
              />

              <Legend  />

              <Bar
                dataKey="income"
                name="Income"
                fill="#10b981"
                radius={[6, 6, 0, 0]}
                maxBarSize={50}
              />

              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="#ef4444"
                radius={[6, 6, 0, 0]}
                maxBarSize={50}
              />

            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default IncomeExpenseChart;