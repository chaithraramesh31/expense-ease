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
    location.pathname === "/transactions"
      ? "Transactions"
      : "Dashboard";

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
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">

      {/* Sidebar */}
      <div className="shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        <Header
          title={pageTitle}
          onAddTransaction={handleAddTransaction}
        />

        <div className="p-4 sm:p-6 lg:p-8">

          <Routes>
            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/transactions"
              element={
                <Transactions
                  onEdit={handleEditTransaction}
                />
              }
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>

        </div>
      </main>

      {/* Add / Edit Transaction Modal */}
      {modal && (
        <TransactionModal
          transaction={modal.transaction}
          onClose={closeModal}
        />
      )}

    </div>
  );
}

export default App;