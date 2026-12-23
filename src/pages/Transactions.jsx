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
};