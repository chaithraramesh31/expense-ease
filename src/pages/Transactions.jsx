import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Search} from "lucide-react";

import { deleteTransaction } from "../features/transactions/transactionSlice";
import { categories } from "../data/categories";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import TransactionTable from "../components/TransactionTable";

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
      .includes(search.trim().toLowerCase()) || 
      transaction.category.toLowerCase()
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
    } else if (sortOrder === "oldest") {
      return a.date.localeCompare(b.date);
    } else if (sortOrder === "lowtohigh") {
      return a.amount - b.amount;
    }

    return b.amount - a.amount;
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
            <option value="lowtohigh">Low to High</option>
            <option value="hightolow">High to Low</option>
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
      <TransactionTable 
      filteredTransactions={filteredTransactions}
      transactions={transactions}
      onEdit={onEdit}
      setTransactionToDelete={setTransactionToDelete} />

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