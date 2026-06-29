import React from "react";
import { motion } from "framer-motion";
import {
  FaIndustry,
  FaUsers,
  FaBoxes,
  FaCogs,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const statistics = [
    {
      id: 1,
      title: "Production Halls",
      value: "05",
      icon: <FaIndustry />,
    },
    {
      id: 2,
      title: "Production Lines",
      value: "85",
      icon: <FaCogs />,
    },
    {
      id: 3,
      title: "Daily Production",
      value: "25K+",
      icon: <FaBoxes />,
    },
    {
      id: 4,
      title: "Operators",
      value: "100+",
      icon: <FaUsers />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-3 py-3 sm:px-4 sm:py-4">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="
            w-full
            rounded
            border
            border-slate-200
            bg-white
            p-4
            shadow-lg
            sm:p-6
            lg:p-8
          ">
          {/* Header */}

          <div className="text-center">
            <img src="/Dixon_Technologies_Logo.png" alt="Dixon Technologies" className="mx-auto h-12 object-contain sm:h-16 lg:h-20" />

            <h2 className="mt-2 text-base font-semibold text-blue-600 sm:text-lg lg:text-2xl">Production Management System</h2>

            {/* Mobile */}

            <p className="mt-3 text-xs text-slate-600 sm:hidden">Production Monitoring & Reporting Platform</p>

            {/* Tablet + Desktop */}

            <p
              className="
                mx-auto
                mt-4
                hidden
                max-w-3xl
                text-sm
                leading-6
                text-slate-600
                sm:block
                lg:text-base
              ">
              A centralized production management platform for monitoring production targets, actual production, rejection analysis, production halls and manufacturing performance across Dixon Technologies.
            </p>
          </div>

          {/* ===== Part 2 Starts Here ===== */}
          {/* ================= Statistics ================= */}

          <div className="mt-5 sm:mt-8">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {statistics.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="
                    rounded
                    border
                    border-slate-200
                    bg-slate-50
                    p-3
                    transition
                    hover:border-blue-500
                    hover:shadow-md
                    sm:p-4
                  ">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 sm:text-2xl lg:text-3xl">{item.value}</h3>

                      <p className="mt-1 text-[11px] text-slate-500 sm:text-sm">{item.title}</p>
                    </div>

                    <div
                      className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded
                        bg-blue-600
                        text-lg
                        text-white
                        sm:h-12
                        sm:w-12
                        sm:text-xl
                      ">
                      {item.icon}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ================= Quick Information ================= */}

          <div
            className="
              mt-6
              hidden
              rounded
              border
              border-slate-200
              bg-slate-50
              p-5
              md:block
            ">
            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold uppercase text-blue-600">Production</h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">Monitor daily production targets, actual production and hall-wise manufacturing performance.</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase text-blue-600">Quality</h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">Monitor rejection, improve product quality and analyze manufacturing performance in real time.</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase text-blue-600">Reports</h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">Generate daily, weekly and monthly production reports for supervisors and management.</p>
              </div>
            </div>
          </div>

          {/* ===== Part 3 Starts Here ===== */}
          {/* ================= Login Buttons ================= */}

          <div className="mt-6 sm:mt-8">
            <div className="mx-auto grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {/* Admin Login */}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/admin/login")}
                className="
                  rounded
                  bg-blue-600
                  px-5
                  py-3
                  cursor-pointer
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:bg-blue-700
                  sm:py-4
                  sm:text-base
                ">
                Admin Login
              </motion.button>

              {/* User Login */}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/user/login")}
                className="
                  rounded
                  bg-green-600
                  px-5
                  py-3
                  cursor-pointer
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:bg-green-700
                  sm:py-4
                  sm:text-base
                ">
                User Login
              </motion.button>
            </div>
          </div>

          {/* ================= Footer ================= */}

          <div className="mt-6 border-t border-slate-200 pt-4 sm:mt-8">
            <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-500 sm:text-sm md:flex-row">
              <p>© {new Date().getFullYear()} Dixon Technologies (India) Limited</p>

              <p className="hidden md:block">Production Management System</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
