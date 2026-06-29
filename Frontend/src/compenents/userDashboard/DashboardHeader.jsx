import React from "react";
import { HiOutlineBell, HiOutlineCalendarDays, HiOutlineClock, HiOutlineArrowRightOnRectangle } from "react-icons/hi2";

import useClock from "../../hooks/useClock";

const DashboardHeader = ({ userName = "Aman Kumar" }) => {
  const currentTime = useClock();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8">
        {/* Left */}

        <div className="flex items-center gap-4">
          <img src="/Dixon_Technologies_Logo.png" alt="Dixon Technologies" className="h-10 object-contain md:h-12" />

          <div>
            <h1 className="text-lg font-bold text-slate-800 md:text-2xl">Production Dashboard</h1>

            <p className="text-xs text-slate-500 md:text-sm">Dixon Technologies (India) Limited</p>
          </div>
        </div>

        {/* Right */}

        <div className="flex items-center gap-3 md:gap-5">
          {/* Date */}

          <div className="hidden items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 lg:flex">
            <HiOutlineCalendarDays size={18} className="text-blue-600" />

            <span className="text-sm font-medium text-slate-700">{currentTime.toLocaleDateString()}</span>
          </div>

          {/* Time */}

          <div className="hidden items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 lg:flex">
            <HiOutlineClock size={18} className="text-green-600" />

            <span className="text-sm font-medium text-slate-700">{currentTime.toLocaleTimeString()}</span>
          </div>

          {/* Notification */}

          <button
            className="
              relative
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded
              border
              border-slate-200
              bg-white
              transition
              hover:bg-slate-100
            ">
            <HiOutlineBell size={20} className="text-slate-600" />

            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500" />
          </button>

          {/* User */}

          <div className="hidden text-right md:block">
            <h3 className="text-sm font-semibold text-slate-800">{userName}</h3>

            <p className="text-xs text-slate-500">Production Engineer</p>
          </div>

          {/* Logout */}

          <button
            className="
              flex
              items-center
              gap-2
              rounded
              bg-red-600
              px-3
              py-2
              text-sm
              font-medium
              text-white
              transition
              hover:bg-red-700
            ">
            <HiOutlineArrowRightOnRectangle size={18} />

            <span className="hidden sm:block">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
