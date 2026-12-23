import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import TransactionModal from "./components/TransactionModal";

function App() {
  const location = useLocation();

  const [modal, setModal] = useState(null);

  const pageTitle =
    location.pathname === "/"
      ? "Dashboard"
      : location.pathname;

  const handleAddTransaction = () => {
    setModal({
      transaction: null,
    });
  };

  const handleEditTransaction = (transaction) => {
    setModal({
      transaction: transaction,
    });
  };

  const closeModal = () => {
    setModal(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        <Header title="Dashboard" onAddTransaction={() => setIsModalOpen(true)} />

        <div className="p-4 sm:p-6 lg:p-8">
          <Dashboard />
        </div>

      </main>

      {/* Transaction Modal */}
      {isModalOpen && (
        <TransactionModal
          onClose={() => setIsModalOpen(false)}
        />
      )}

    </div>
  );
}

export default App;
