import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaBell, FaUserCircle, FaSearch, FaCog, FaCalendarAlt, FaClock, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Header = ({ title = "Dashboard", subtitle = "Dixon Production Management System" }) => {
  const [time, setTime] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    // localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="h-16 bg-white border-b border-slate-200 shadow-sm px-6 flex items-center justify-between shrink-0">
      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Date Time */}
        <div className="hidden xl:flex items-center gap-3 border rounded border-slate-200 bg-slate-50 px-4 py-2">
          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-blue-600" />
            <span className="text-sm">{time.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
          </div>

          <div className="h-5 w-px bg-slate-300" />

          <div className="flex items-center gap-2">
            <FaClock className="text-green-600" />
            <span className="text-sm font-medium">{time.toLocaleTimeString()}</span>
          </div>
        </div>

        {/* Logout */}
        <button onClick={handleLogout} className="flex items-center gap-2 bg-red-500 rounded px-4 py-2 text-sm font-medium text-white hover:bg-red-600 transition">
          <FaSignOutAlt />
          <span className="hidden lg:block">Logout</span>
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
