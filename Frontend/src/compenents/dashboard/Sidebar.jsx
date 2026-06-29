import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaIndustry, FaChartBar, FaClipboardList, FaClock, FaExchangeAlt, FaUserCircle } from "react-icons/fa";

import { MdOutlineProductionQuantityLimits, MdOutlineReportProblem } from "react-icons/md";

import { LuUsers } from "react-icons/lu";

import { RiFileList3Line } from "react-icons/ri";
import { HiArrowLongLeft } from "react-icons/hi2";
import { FiLayout } from "react-icons/fi";

const SIDEBAR_WIDTH = 250;
const menuItems = [
  {
    id: 1,
    title: "Dashboard",
    path: "/dashboard",
    icon: <FaTachometerAlt size={18} />,
  },
  {
    id: 2,
    title: "Production",
    path: "/production",
    icon: <MdOutlineProductionQuantityLimits size={18} />,
  },
  {
    id: 3,
    title: "Rejection",
    path: "/rejection",
    icon: <MdOutlineReportProblem size={18} />,
  },
  {
    id: 4,
    title: "Loss Time",
    path: "/loss-time",
    icon: <FaClock size={18} />,
  },
  {
    id: 5,
    title: "Mould Change",
    path: "/mould-change",
    icon: <FaExchangeAlt size={18} />,
  },
  {
    id: 6,
    title: "Employees",
    path: "/employees",
    icon: <FaUsers size={18} />,
  },
  {
    id: 7,
    title: "Machines",
    path: "/machines",
    icon: <FaIndustry size={18} />,
  },
  {
    id: 8,
    title: "Users",
    path: "/users",
    icon: <LuUsers size={18} />,
  },
  {
    id: 9,
    title: "Reports",
    path: "/reports",
    icon: <FaChartBar size={18} />,
  },
  {
    id: 10,
    title: "Logs",
    path: "/logs",
    icon: <RiFileList3Line size={18} />,
  },
];
const containerVariants = {
  hidden: {},

  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.01,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    x: -15,
  },

  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
};

const Sidebar = () => {
  return (
    <motion.aside
      initial={{
        opacity: 0,
        x: -20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      style={{
        flex: `0 0 ${SIDEBAR_WIDTH}px`,
        width: SIDEBAR_WIDTH,
      }}
      className="
        hidden
        lg:flex
        sticky
        top-0
        h-screen
        flex-col
        bg-white
        border-r
        border-slate-200
        shadow-sm
        overflow-hidden
        flex-shrink-0
      ">
      {/* =========================
              LOGO SECTION
      ========================= */}

      <div
        className="
          h-16
          shrink-0
          border-b
          border-slate-200
          bg-white
          px-6
          flex
          items-center
          justify-between
        ">
        <div className="flex items-center gap-3">
          <div
            className="
    flex
    h-11
    w-11
    items-center
    rounded
    justify-center
    bg-gradient-to-br
    from-blue-600
    to-blue-700
    text-white
    shadow-sm
  ">
            <FiLayout size={22} />
          </div>

          <div>
            <h2
              className="
                text-[15px]
                font-semibold
                text-slate-800
                leading-none
              ">
              DIXON MMS
            </h2>

            <p
              className="
                text-[11px]
                text-slate-500
                mt-1
              ">
              Production Management
            </p>
          </div>
        </div>

        <div
          className="
            h-2.5
            w-2.5
            rounded-full
            bg-green-500
            animate-pulse
          "
          title="System Online"
        />
      </div>
      {/* =========================
              USER SECTION
      ========================= */}

      <div
        className="
          shrink-0
          border-b
          border-slate-200
          bg-white
          px-6
          py-5
        ">
        <div className="flex items-center gap-3">
          {/* Avatar */}

          <div
            className="
              h-12
              w-12
              rounded-full
              bg-slate-100
              border
              border-slate-200
              flex
              items-center
              justify-center
              flex-shrink-0
            ">
            <FaUserCircle
              className="
                text-[32px]
                text-slate-500
              "
            />
          </div>

          {/* User Info */}

          <div className="flex-1 min-w-0">
            <h3
              className="
                text-sm
                font-semibold
                text-slate-800
                truncate
              ">
              Admin User
            </h3>

            <p
              className="
                text-xs
                text-slate-500
                truncate
              ">
              System Administrator
            </p>

            <div className="flex items-center gap-2 mt-2">
              <span
                className="
                  h-2
                  w-2
                  rounded-full
                  bg-green-500
                "
              />

              <span
                className="
                  text-[11px]
                  font-medium
                  text-green-600
                ">
                Online
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
              MENU SECTION
      ========================= */}

      <div
        className="
          flex-1
          overflow-y-auto
          overflow-x-hidden
          py-4
        ">
        <div className="px-6 mb-4">
          <p
            className="
              text-[11px]
              uppercase
              tracking-[3px]
              font-semibold
              text-slate-400
            ">
            Navigation
          </p>
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-2">
          {menuItems.map((item) => (
            <motion.div key={item.id} variants={itemVariants}>
              <NavLink
                to={item.path}
                end
                className={({ isActive }) =>
                  `
                    block
                    relative
                    overflow-hidden
                    transition-all
                    duration-200

                    ${isActive ? "bg-blue-50" : "hover:bg-slate-100"}
                  `
                }>
                {({ isActive }) => (
                  <motion.div
                    whileHover={{
                      scale: 1.01,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    transition={{
                      duration: 0.15,
                    }}
                    className="
                      relative
                      flex
                      items-center
                      gap-2
                      px-6
                      py-2
                      cursor-pointer
                      select-none
                    ">
                    {/* Active Indicator */}

                    {isActive && (
                      <motion.div
                        layoutId="sidebarIndicator"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        className="
                          absolute
                          left-0
                          top-0
                          h-full
                          w-1
                          rounded-r-full
                          bg-blue-600
                        "
                      />
                    )}

                    {/* Icon */}

                    <span
                      className={`
                        flex
                        items-center
                        justify-center
                        min-w-[22px]
                        text-[18px]
                        transition-colors
                        duration-200

                        ${isActive ? "text-blue-600" : "text-slate-500"}
                      `}>
                      {item.icon}
                    </span>

                    {/* Menu Title */}

                    <span
                      className={`
                        flex-1
                        text-[14px]
                        font-medium
                        tracking-wide
                        transition-colors
                        duration-200

                        ${isActive ? "text-blue-700" : "text-slate-700"}
                      `}>
                      {item.title}
                    </span>

                    {/* Active Dot */}

                    {isActive && (
                      <span
                        className="
                          h-2
                          w-2
                          rounded-full
                          bg-blue-600
                        "
                      />
                    )}
                  </motion.div>
                )}
              </NavLink>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* =========================
              FOOTER
      ========================= */}

      <div
        className="
          shrink-0
          border-t
          border-slate-200
          bg-slate-50
          px-6
          py-4
        ">
        <div className="flex items-center justify-between">
          <div>
            <p
              className="
                text-[13px]
                font-semibold
                text-slate-700
              ">
              Dixon MMS
            </p>

            <p
              className="j
                text-[11px]
                text-slate-500
                mt-0.5
              ">
              Version 1.0.0
            </p>
          </div>

          <div
            className="
              px-2
              py-1
              bg-green-100
              text-green-700
              text-[10px]
              font-semibold
            ">
            LIVE
          </div>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
