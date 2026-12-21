import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
// import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        <Header />

        {/* <div className="p-4 sm:p-6 lg:p-8">
          <Dashboard />
        </div> */}

      </main>

    </div>
  );
}

export default App;
