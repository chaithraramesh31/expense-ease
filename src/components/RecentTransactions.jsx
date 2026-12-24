import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const RecentTransactions = ({ transactions}) => {
  const recentTransactions = [...transactions]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 5);
  
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-800">
          Recent Transactions
        </h3>

        <Link to="/transactions" className="text-sm text-indigo-600 font-medium shrink-0">
          View All
        </Link>
      </div>

      <div className="space-y-5">
        {recentTransactions.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-400">
            No transactions recorded for this month.
          </p>
        )}
        {recentTransactions.map((transaction) => {
          const isIncome = transaction.type === "income";

          return (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`p-1 sm:p-3 rounded-full ${
                    isIncome
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {isIncome ? (
                    <ArrowDownLeft size={18} />
                  ) : (
                    <ArrowUpRight size={18} />
                  )}
                </div>

                <div>
                  <p className="font-medium text-sm text-slate-800">
                    {transaction.title}
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    {transaction.category} · {" "}
                    {new Date(
                      `${transaction.date}T00:00:00`
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <p
                className={`font-semibold text-sm whitespace-nowrap ${
                  isIncome ? "text-green-600" : "text-red-500"
                }`}
              >
                {isIncome ? "+" : "-"}₹
                {transaction.amount.toLocaleString("en-IN")}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentTransactions;
