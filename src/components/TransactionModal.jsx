import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useDispatch } from "react-redux";
import { addTransaction, updateTransaction } from "../features/transactions/transactionSlice";
import { categories } from "../data/categories";

const TransactionModal = ({ onClose, transaction = null }) => {
  const dispatch = useDispatch();
  const dialogRef = useRef(null);

  const isEditMode = transaction !==null;

  const today = new Date().toLocaleDateString("en-CA");

  const [formData, setFormData] = useState({
    title: transaction?.title ?? "",
    description: transaction?.description ?? "",
    amount: transaction ? String(transaction.amount) : "",
    type: transaction?.type ?? "expense",
    category: transaction?.category ?? "Food",
    date: transaction?.date ?? today,
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      dialog.close();
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });

    setError("");
  };

  const handleTypeChange = (type) => {
    setFormData((prev) => {
      return {
        ...prev,
        type: type,
        category: categories[type][0],
      };
    });

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(formData.amount);

    if (!formData.title.trim()) {
      setError("Please enter a transaction title.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!formData.date) {
      setError("Please select a date.");
      return;
    }

    const transactionData = {
      ...formData,
      id: transaction?.id ?? crypto.randomUUID(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      amount: amount,
    };

    if(isEditMode) {
      dispatch(updateTransaction(transactionData));
    } else {
      dispatch(addTransaction(transactionData));
    }

    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="transaction-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto w-[92%] max-w-md max-h-[90dvh] overflow-y-auto rounded-xl bg-white p-4 sm:p-6 shadow-xl backdrop:bg-black/40"
    >
      {/* Modal Header */}
      <div className="flex items-center justify-between mb-6">
        <h2
          id="transaction-modal-title"
          className="text-xl font-semibold text-slate-800"
        >
          {isEditMode ? "Edit Transaction" : "Add Transaction"}
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Transaction Type */}
        <div>
          <p className="block text-sm font-medium text-slate-700 mb-2">
            Transaction Type
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              aria-pressed={formData.type === "expense"}
              onClick={() => handleTypeChange("expense")}
              className={`py-2.5 rounded-lg border text-sm font-medium ${
                formData.type === "expense"
                  ? "bg-red-50 text-red-600 border-red-500"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              Expense
            </button>

            <button
              type="button"
              aria-pressed={formData.type === "income"}
              onClick={() => handleTypeChange("income")}
              className={`py-2.5 rounded-lg border text-sm font-medium ${
                formData.type === "income"
                  ? "bg-green-50 text-green-600 border-green-500"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              Income
            </button>
          </div>
        </div>

        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Title
          </label>

          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Grocery Shopping"
            required
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Description
          </label>

          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add additional description if any"
            rows={4}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Amount */}
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Amount (₹)
          </label>

          <input
            id="amount"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            min="0.01"
            step="0.01"
            required
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Category
          </label>

          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500 bg-white"
          >
            {categories[formData.type].map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div>
          <label
            htmlFor="date"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Date
          </label>

          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Error Message */}
        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}

        {/* Form Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border border-slate-300 text-slate-600 rounded-lg py-2.5 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex-1 bg-indigo-600 text-white rounded-lg py-2.5 hover:bg-indigo-700"
          >
            {isEditMode ? "Save Transaction" : formData.type === "expense" ? "Add Expense" : "Add Income"}
          </button>
        </div>
      </form>
    </dialog>
  );
};

export default TransactionModal;
