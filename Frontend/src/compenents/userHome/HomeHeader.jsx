import React from "react";
import { HiOutlineArrowRightOnRectangle, HiOutlineBell, HiOutlineCalendarDays, HiOutlineClock } from "react-icons/hi2";

const HomeHeader = ({ currentTime, userName = "Aman Kumar", onLogout }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-2 py-2">
        {/* Left */}
        <div className="flex items-center gap-4">
          <img src="/Dixon_Technologies_Logo.png" alt="Dixon Technologies" className="h-12 object-contain" />
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 lg:gap-5">
          {/* Date */}
          <div className="hidden items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
            <HiOutlineCalendarDays size={18} className="text-blue-600" />

            <span className="text-sm font-medium text-slate-700">{currentTime.toLocaleDateString()}</span>
          </div>

          {/* Time */}
          <div className="hidden items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
            <HiOutlineClock size={18} className="text-green-600" />

            <span className="text-sm font-medium text-slate-700">{currentTime.toLocaleTimeString()}</span>
          </div>

          {/* User */}
          <div className="hidden text-right lg:block">
            <h4 className="text-sm font-semibold text-slate-800">{userName}</h4>

            <p className="text-xs text-slate-500">Quality Assistant</p>
          </div>

          {/* Logout */}
          <button onClick={onLogout} className="flex items-center gap-2 rounded bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700">
            <HiOutlineArrowRightOnRectangle size={18} />

            <span className="hidden sm:block">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default HomeHeader;
