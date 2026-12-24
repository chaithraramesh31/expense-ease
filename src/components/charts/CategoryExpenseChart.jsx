import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const categoryColors = {
  Food: "#6366f1",
  Shopping: "#f59e0b",
  Travel: "#10b981",
  Bills: "#ef4444",
  Entertainment: "#8b5cf6",
  Health: "#3b82f6",
  Other: "#ec4899",
};

const CategoryExpenseChart = ({ data }) => {
  const chartData = data.map((item) => {
    return {
      ...item,
      fill: categoryColors[item.category] || categoryColors.Other,
    };
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 min-w-0">

      <h3 className="text-lg font-semibold text-slate-800">
        Expenses by Category
      </h3>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Spending breakdown for the selected month
      </p>

      {data.length === 0 ? (
        <div className="h-72 flex items-center justify-center text-sm text-slate-400">
          No expenses recorded for this month.
        </div>
      ) : (
        <div className="h-60 sm:h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>

              <Pie
                data={chartData}
                dataKey="amount"
                nameKey="category"
                cx="50%"
                cy="45%"
                innerRadius="45%"
                outerRadius="75%"
                paddingAngle={3}
              />

              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString("en-IN")}`
                }
              />

              <Legend />

            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default CategoryExpenseChart;