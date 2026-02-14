import { Send, ArrowDownCircle, MoreHorizontal } from "lucide-react";

function BalanceCard({ balance, currency, country }) {
  return (
    <div className="w-full lg:w-[320px]">

      {/* Balance Card */}
      <div className="bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] text-white rounded-2xl p-5 shadow-md">

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-300">Total Balance</p>
            <p className="text-xs text-gray-400">Available for use</p>
          </div>

          <div className="bg-white/10 px-3 py-1 rounded-lg text-sm">
            {country} {currency}
          </div>
        </div>

        <div className="bg-white text-black rounded-xl p-4">
          <p className="text-sm text-gray-500">Available Funds</p>
          <h2 className="text-3xl font-semibold mb-3">
            {currency}{balance}
          </h2>

          <div className="flex gap-6 text-sm">
            <button className="flex items-center gap-2">
              <Send size={16} /> Send
            </button>

            <button className="flex items-center gap-2">
              <ArrowDownCircle size={16} /> Request
            </button>
          </div>
        </div>
      </div>

      {/* Recent Contacts */}
      <div className="bg-white rounded-2xl p-5 shadow-sm mt-4">

        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-medium">Recent Contacts</p>
            <p className="text-xs text-gray-500">
              Send or Request from your contact list
            </p>
          </div>
          <MoreHorizontal size={18} className="text-gray-400" />
        </div>

        <div className="flex gap-3 mb-4">
          <img src="https://randomuser.me/api/portraits/men/1.jpg" className="w-9 h-9 rounded-full" />
          <img src="https://randomuser.me/api/portraits/women/2.jpg" className="w-9 h-9 rounded-full" />
          <img src="https://randomuser.me/api/portraits/men/3.jpg" className="w-9 h-9 rounded-full" />
          <img src="https://randomuser.me/api/portraits/women/4.jpg" className="w-9 h-9 rounded-full" />
          <img src="https://randomuser.me/api/portraits/men/5.jpg" className="w-9 h-9 rounded-full" />
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-gray-100 py-2 rounded-xl text-sm">
            Add new
          </button>
          <button className="flex-1 border py-2 rounded-xl text-sm">
            Manage
          </button>
        </div>
      </div>

      <p className="text-xs text-gray-400 text-center mt-4">
        Add or Manage widgets
      </p>

    </div>
  );
}

export default BalanceCard;
