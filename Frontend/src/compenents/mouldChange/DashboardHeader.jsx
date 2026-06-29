import React, { useEffect, useState } from "react";

import { FaExchangeAlt, FaCalendarAlt, FaClock } from "react-icons/fa";

import DateRangeFilter from "../DateRangeFilter";

const DashboardHeader = ({ fromDate, setFromDate, toDate, setToDate }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div
      className="
        bg-white
        border
        border-slate-200
        shadow-sm
        px-5
        py-4
      "
    >
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        {/* Left Section */}

        <div className="flex items-center gap-4">
          <div
            className="
              w-14
              h-14
              bg-blue-100
              border
              border-blue-200
              flex
              items-center
              justify-center
              shadow-sm
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-md
            "
          >
            <FaExchangeAlt className="text-blue-600 text-2xl" />
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <h1
              className="
                text-3xl
                lg:text-4xl
                font-bold
                tracking-tight
                text-slate-800
              "
            >
              Mould Change Dashboard
            </h1>

            <div
              className="
                flex
                items-center
                gap-2
                px-3
                py-1
                bg-green-50
                border
                border-green-200
                text-green-700
                text-xs
                font-semibold
                shadow-sm
              "
            >
              <span
                className="
                  w-2
                  h-2
                  bg-green-500
                  rounded-full
                  animate-pulse
                "
              />
              LIVE
            </div>
          </div>
        </div>

        {/* Right Section */}

        <div
          className="
            flex
            flex-wrap
            items-center
            gap-3
          "
        >
          {/* Date Range Filter */}

          <div
            className="
              border
              border-blue-200
              bg-blue-50
              shadow-sm
              hover:shadow-md
              transition-all
              duration-300
            "
          >
            <DateRangeFilter
              fromDate={fromDate}
              setFromDate={setFromDate}
              toDate={toDate}
              setToDate={setToDate}
            />
          </div>

          {/* Current Date */}

          <div
            className="
              h-11
              bg-violet-50
              border
              border-violet-200
              px-4
              flex
              items-center
              gap-3
              shadow-sm
              hover:shadow-md
              hover:-translate-y-0.5
              transition-all
              duration-300
            "
          >
            <FaCalendarAlt className="text-violet-600" />

            <div>
              <p className="text-[10px] text-violet-500 uppercase font-medium">
                Date
              </p>

              <p className="text-sm font-semibold text-slate-700">
                {currentDate}
              </p>
            </div>
          </div>

          {/* Live Time */}

          <div
            className="
              h-11
              bg-emerald-50
              border
              border-emerald-200
              px-4
              flex
              items-center
              gap-3
              shadow-sm
              hover:shadow-md
              hover:-translate-y-0.5
              transition-all
              duration-300
            "
          >
            <FaClock className="text-emerald-600" />

            <div>
              <p className="text-[10px] text-emerald-500 uppercase font-medium">
                Time
              </p>

              <p className="text-sm font-semibold text-slate-700">
                {currentTime}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
