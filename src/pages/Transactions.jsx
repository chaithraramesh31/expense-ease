import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Search, Pencil, Trash2 } from "lucide-react";

import { deleteTransaction } from "../features/transactions/transactionSlice";
import { categories } from "../data/categories";
import DeleteConfirmModal from "../components/DeleteConfirmModal";

const Transactions = ({ onEdit }) => {
  const dispatch = useDispatch();

  const transactions = useSelector(
    (state) => state.transactions.transactions
  );

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  const [transactionToDelete, setTransactionToDelete] =
    useState(null);

  const availableCategories =
  typeFilter === "all"
    ? [...new Set([
        ...categories.income,
        ...categories.expense,
      ])]
    : categories[typeFilter];

const filteredTransactions = transactions
  .filter((transaction) => {
    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesType =
      typeFilter === "all" ||
      transaction.type === typeFilter;

    const matchesCategory =
      categoryFilter === "all" ||
      transaction.category === categoryFilter;

    return (
      matchesSearch &&
      matchesType &&
      matchesCategory
    );
  })
  .sort((a, b) => {
    if (sortOrder === "newest") {
      return b.date.localeCompare(a.date);
    }

    return a.date.localeCompare(b.date);
  });

  const handleDelete = () => {
    if (!transactionToDelete) return;

    dispatch(deleteTransaction(transactionToDelete.id));

    setTransactionToDelete(null);
  };

  const clearFilters = () => {
    setSearch("");
    setTypeFilter("all");
    setCategoryFilter("all");
    setSortOrder("newest");
  };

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
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          All Transactions
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          View and manage your transaction history.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              type="search"
              aria-label="Search transactions"
              placeholder="Search transactions..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full border border-slate-300 rounded-lg pl-10 pr-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          {/* Transaction Type */}
          <select
            aria-label="Filter by transaction type"
            value={typeFilter}
            onChange={(event) => {
              setTypeFilter(event.target.value);
              setCategoryFilter("all");
            }}
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Category */}
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(event.target.value)
            }
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
          >
            <option value="all">All Categories</option>

            {availableCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            aria-label="Sort transactions"
            value={sortOrder}
            onChange={(event) =>
              setSortOrder(event.target.value)
            }
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        <button
          onClick={clearFilters}
          className="text-sm font-medium text-indigo-600 mt-4 hover:underline"
        >
          Clear Filters
        </button>
      </div>

      {/* Transaction Table */}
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

          <div className="overflow-x-auto">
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

        )}
      </div>

      {/* Delete Confirmation Modal */}
      {transactionToDelete && (
        <DeleteConfirmModal
          transaction={transactionToDelete}
          onCancel={() => setTransactionToDelete(null)}
          onConfirm={handleDelete}
        />
      )}

    </div>
  );
};

export default Transactions;