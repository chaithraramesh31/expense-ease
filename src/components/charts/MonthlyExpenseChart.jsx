import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const MonthlyExpenseChart = ({ data }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 min-w-0">

      <h3 className="text-lg font-semibold text-slate-800">
        Monthly Expense Overview
      </h3>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Expenses over the last six months
      </p>

      {data.every((item) => item.expenses === 0) ? (
        <div className="h-72 flex items-center justify-center text-sm text-slate-400">
          No expenses recorded for this period.
        </div>
      ) : (
        <div className="h-60 sm:h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="month"
                tick={{ fontSize: 11 }}
                minTickGap={12}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                width={75}
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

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
                maxBarSize={45}
              />

            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default MonthlyExpenseChart;