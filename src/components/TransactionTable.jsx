import { Search, Pencil, Trash2 } from "lucide-react";
import TransactionMobileList from "./TransactionMobileList";

const TransactionTable = ({filteredTransactions, transactions, onEdit, setTransactionToDelete}) => {
  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

      <div className="p-5 border-b border-slate-200">
        <h3 className="font-semibold text-slate-800">
          Transaction History
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          Showing {filteredTransactions.length} of{" "}
          {transactions.length} transactions
        </p>
      </div>

      {filteredTransactions.length === 0 ? (

        <div className="py-16 text-center">
          <Search
            size={36}
            className="mx-auto text-slate-300 mb-3"
          />

          <h3 className="font-medium text-slate-700">
            No transactions found
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Add a transaction or try changing your filters.
          </p>
        </div>

      ) : (

        <>
          <TransactionMobileList
            transactions={filteredTransactions}
            onEdit={onEdit}
            onDelete={setTransactionToDelete}
            formatDate={formatDate}
          />

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm text-left">

              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-4">Title</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.map((transaction) => {
                  const isIncome =
                    transaction.type === "income";

                  return (
                    <tr
                      key={transaction.id}
                      className="hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {transaction.title}
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {transaction.category}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                            isIncome
                              ? "bg-green-50 text-green-600"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap text-slate-500">
                        {formatDate(transaction.date)}
                      </td>

                      <td
                        className={`px-5 py-4 font-semibold whitespace-nowrap ${
                          isIncome
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {isIncome ? "+" : "-"}₹
                        {transaction.amount.toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">

                          {/* Edit */}
                          <button
                            onClick={() => onEdit(transaction)}
                            className="p-2 rounded-lg text-indigo-600 hover:bg-indigo-50"
                            aria-label={`Edit ${transaction.title}`}
                          >
                            <Pencil size={17} />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() =>
                              setTransactionToDelete(transaction)
                            }
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                            aria-label={`Delete ${transaction.title}`}
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        </>

      )}
    </div>
  );
}

export default TransactionTable;