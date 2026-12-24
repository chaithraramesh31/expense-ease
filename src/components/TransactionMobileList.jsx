import { Pencil, Trash2 } from "lucide-react";

const TransactionMobileList = ({
  transactions,
  onEdit,
  onDelete,
  formatDate,
}) => {
  return (
    <div className="md:hidden divide-y divide-slate-200">

      {transactions.map((transaction) => {
        const isIncome = transaction.type === "income";

        return (
          <div
            key={transaction.id}
            className="p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-800 [overflow-wrap:anywhere]">
                  {transaction.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {transaction.category} · {formatDate(transaction.date)}
                </p>
              </div>
              <p
                className={`font-semibold whitespace-nowrap ${
                  isIncome
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {isIncome ? "+" : "-"}₹
                {transaction.amount.toLocaleString("en-IN")}
              </p>
            </div>

            {/* Optional Notes */}
            {transaction.notes && (
              <p className="text-sm text-slate-500 [overflow-wrap:anywhere]">
                {transaction.notes}
              </p>
            )}

            <div className="flex items-center justify-between">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                  isIncome
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {transaction.type}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(transaction)}
                  aria-label={`Edit ${transaction.title}`}
                  className="p-2 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => onDelete(transaction)}
                  aria-label={`Delete ${transaction.title}`}
                  className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        );
      })}

    </div>
  );
};

export default TransactionMobileList;