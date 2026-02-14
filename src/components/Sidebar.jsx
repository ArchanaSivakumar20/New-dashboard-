import SidebarItem from "./SidebarItem";
import {
  LayoutDashboard,
  CreditCard,
  Receipt,
  Settings,
  History,
  Menu,
} from "lucide-react";

function Sidebar() {
  return (
    <div className="h-screen w-[240px] bg-black flex items-center justify-center">

      {/* Main sidebar panel */}
      <div className="w-full h-full flex flex-col justify-between bg-gradient-to-b from-[#1b1b1b] via-[#121212] to-black shadow-[0_0_40px_rgba(0,0,0,0.6)] p-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-white font-semibold">
            <div className="w-7 h-7 bg-white rounded-full"></div>
            <span className="hidden sm:inline">Payflow</span>
          </div>
          <Menu size={18} className="text-gray-300 cursor-pointer" />
        </div>

        {/* Menu */}
        <div className="flex-1">
          <ul className="space-y-2 text-sm">
            <SidebarItem icon={LayoutDashboard} label="Dashboard" active />
            <SidebarItem icon={CreditCard} label="Cards" />
            <SidebarItem icon={Receipt} label="Receipts" />
            <SidebarItem icon={Settings} label="Manage" />
            <SidebarItem icon={History} label="History" />
          </ul>
        </div>

        {/* Bottom stacked profile area */}
<div className="mt-8 relative">

  {/* Dark curved sheet behind */}
  <div className="absolute left-0 right-0 bottom-[-20px] h-44 bg-gradient-to-b from-[#1b1b1b] to-black rounded-3xl"></div>

  {/* White floating card */}
  <div className="relative bg-white rounded-2xl p-4 shadow-md">

    <div className="flex items-center gap-3 mb-3">
      <div className="w-18 h-12 rounded-full border-4 border-gray-300 flex items-center justify-center text-xs font-semibold">
        40%
      </div>

      <div>
        <p className="text-sm font-semibold">Complete profile</p>
        <p className="text-xs text-gray-500">
          Complete your profile to unlock all features
        </p>
      </div>
    </div>

    <button className="w-full bg-gray-200 hover:bg-gray-300 text-sm py-2 rounded-xl">
      Verify identity
    </button>

  </div>

  {/* Bottom user profile */}
  <div className="relative mt-6 flex items-center gap-3 text-white px-2">

    <img
      src="https://randomuser.me/api/portraits/men/32.jpg"
      alt="profile"
      className="w-10 h-10 rounded-full"
    />

    <div>
      <p className="text-sm">Robert Doe</p>
      <p className="text-xs text-gray-400">robert@brisk.com</p>
    </div>

  </div>

</div>


        {/* Bottom profile */}
        {/* <div className="mt-6 flex items-center gap-3 text-white">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />
          <div className="hidden sm:block">
            <p className="text-sm">Robert Doe</p>
            <p className="text-xs text-gray-400">robert@brisk.com</p>
          </div>
        </div> */}

      </div>


      
    </div>
  );
}

export default Sidebar;
