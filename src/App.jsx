import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import BalanceCard from "./components/BalanceCard";
import Transactions from "./components/Transactions";
import RightPanel from "./components/RightPanel";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black flex overflow-hidden">

      {/* Sidebar */}
      <div
        className={`fixed md:static z-40 h-full transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <Sidebar />
      </div>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white m-2 rounded-2xl overflow-hidden">

        <Header toggleSidebar={() => setOpen(!open)} />

        {/* Dashboard */}
        <div className="flex flex-col lg:flex-row gap-4 p-3 md:p-5 overflow-auto">

          <div className="w-full lg:w-[320px]">
            <BalanceCard balance="18,248.44" currency="$" country="🇺🇸" />
          </div>

          <div className="flex-1 min-w-0">
            <Transactions />
          </div>

          <div className="w-full lg:w-[260px]">
            <RightPanel />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
