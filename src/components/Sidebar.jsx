import {
  LayoutDashboard,
  ArrowLeftRight,
} from "lucide-react";

import ExpenseEaseLogo from "/expense-ease-logo.png";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/"
    },
    {
      name: "Transactions",
      icon: ArrowLeftRight,
      path: "/transactions"
    },
  ];

  return (
    <aside className="w-full lg:w-64 lg:min-h-screen bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-3 sm:p-5">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-6 lg:mb-10">
        <img
          src={ExpenseEaseLogo}
          alt="Expense Ease Logo"
          className="w-10 h-10 object-contain shrink-0"
        />

        <h1 className="text-xl font-bold text-slate-800">
          ExpenseEase
        </h1>
      </div>

      {/* Navigation */}
      <nav className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => `flex items-center justify-center
              lg:justify-start gap-2 px-3 lg:px-4 py-3 rounded-lg text-sm 
              font-medium transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
