import { Plus } from "lucide-react";

const Header = ({ title, onAddTransaction }) => {
  return (
    <header className="min-h-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

      <div className="min-w-0">
        <h2 className="text-xl font-semibold text-slate-800">
          {title}
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          {title === "Dashboard"
            ? "Welcome back! Here's your financial overview."
            : "Manage your income and expenses."}
        </p>
      </div>

      <button
        onClick={onAddTransaction}
        className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium"
      >
        <Plus size={18} />
        Add Transaction
      </button>

    </header>
  );
};

export default Header;