import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaUserShield, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { HiOutlineArrowLeft } from "react-icons/hi2";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const loginData = {
      adminId: e.target.adminId.value,
      password: e.target.password.value,
    };

    console.log(loginData);

    // TODO : API Login

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="
            w-full
            max-w-md
            rounded
            border
            border-slate-200
            bg-white
            p-6
            shadow-lg
            sm:p-8
          ">
          {/* Logo */}

          <div className="text-center">
            <img src="/Dixon_Technologies_Logo.png" alt="Dixon Technologies" className="mx-auto h-14 object-contain" />

            <h2 className="mt-5 text-3xl font-bold text-slate-800">Admin Login</h2>

            <p className="mt-2 text-sm text-slate-500">Sign in to access the Production Management Dashboard</p>
          </div>

          {/* ===== Part 2 Starts Here ===== */}
          {/* ================= Login Form ================= */}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Admin ID */}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Admin ID</label>

              <div className="relative">
                <FaUserShield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  name="adminId"
                  placeholder="Enter Admin ID"
                  required
                  autoComplete="username"
                  className="
                    w-full
                    rounded
                    border
                    border-slate-300
                    bg-white
                    py-3
                    pl-11
                    pr-4
                    text-sm
                    text-slate-800
                    placeholder:text-slate-400
                    focus:border-blue-600
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-100
                  "
                />
              </div>
            </div>

            {/* Password */}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter Password"
                  required
                  autoComplete="current-password"
                  className="
                    w-full
                    rounded
                    border
                    border-slate-300
                    bg-white
                    py-3
                    pl-11
                    pr-11
                    text-sm
                    text-slate-800
                    placeholder:text-slate-400
                    focus:border-blue-600
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-100
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                    transition
                    hover:text-slate-700
                  ">
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Login Button */}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="
                mt-2
                w-full
                rounded
                bg-blue-600
                py-3
                text-base
                font-semibold
                text-white
                transition
                hover:bg-blue-700
              ">
              Login
            </motion.button>
          </form>

          {/* ===== Part 3 Starts Here ===== */}
          {/* ================= Footer ================= */}

          <div className="mt-8 border-t border-slate-200 pt-5">
            <div className="space-y-4">
              {/* Back Button */}

              <button
                type="button"
                onClick={() => navigate("/")}
                className="
    flex
    w-full
    items-center
    justify-center
    gap-2
    rounded
    border
    border-slate-300
    py-3
    text-sm
    font-medium
    text-slate-700
    transition
    hover:border-blue-600
    hover:text-blue-600
  ">
                <HiOutlineArrowLeft size={18} />

                <span>Back to Home</span>
              </button>

              {/* Copyright */}

              <div className="text-center">
                <p className="text-sm font-medium text-slate-700">Dixon Technologies (India) Limited</p>

                <p className="mt-1 text-xs text-slate-500">Production Management System</p>

                <p className="mt-2 text-xs text-slate-400">© {new Date().getFullYear()} All Rights Reserved</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminLogin;
