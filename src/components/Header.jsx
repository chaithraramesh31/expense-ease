import { Bell, Plus } from "lucide-react";

const Header = ({ title, onAddTransaction }) => {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          {title}
        </h2>

        <p className="text-sm text-slate-500">
          {title === "Dashboard"
            ? "Welcome back! Here's your financial overview."
            : "Manage your income and expenses"
          }
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg hover:bg-slate-100">
          <Bell size={20} className="text-slate-600" />
        </button>

        <button 
        onClick={onAddTransaction}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium">
          <Plus size={18} />
          Add Transaction
        </button>
      </div>
    </header>
  );
};

export default Header;
