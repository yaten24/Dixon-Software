import React, { useState, useRef } from "react";
import {
  FaBullseye,
  FaIndustry,
  FaTimesCircle,
  FaChartLine,
  FaCalendarAlt,
  FaFilter,
  FaArrowRight,
} from "react-icons/fa";

const Hall1Stats = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const fromDateRef = useRef(null);
  const toDateRef = useRef(null);

  const openFromCalendar = () => {
    if (fromDateRef.current) {
      fromDateRef.current.showPicker?.();
      fromDateRef.current.focus();
    }
  };

  const openToCalendar = () => {
    if (toDateRef.current) {
      toDateRef.current.showPicker?.();
      toDateRef.current.focus();
    }
  };

  const stats = [
    {
      title: "Target Production",
      value: "24,500",
      icon: FaBullseye,
      border: "border-blue-600",
      text: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Actual Production",
      value: "23,870",
      icon: FaIndustry,
      border: "border-green-600",
      text: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Total Rejection",
      value: "325",
      icon: FaTimesCircle,
      border: "border-red-600",
      text: "text-red-600",
      bg: "bg-red-50",
    },
    {
      title: "Achievement",
      value: "97.4%",
      icon: FaChartLine,
      border: "border-orange-500",
      text: "text-orange-500",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="">

      {/* Header */}
      <div className="bg-white border border-slate-200 shadow-sm p-5">

        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Hall-1 Production Dashboard
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Daily Production Monitoring & Analysis
            </p>
          </div>

          {/* Date Filter */}
          <div className="flex flex-wrap items-center gap-3">

            {/* From Date */}
            <div
              onClick={openFromCalendar}
              className="
                relative
                cursor-pointer
                min-w-[220px]
                bg-white
                border
                border-slate-300
                hover:border-blue-500
                hover:shadow-md
                transition-all
                duration-300
                px-4
                py-3
              "
            >
              <div className="flex items-center gap-3">

                <div className="h-10 w-10 bg-blue-100 flex items-center justify-center">
                  <FaCalendarAlt className="text-blue-600" />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    From Date
                  </p>

                  <p className="font-semibold text-slate-800">
                    {fromDate || "Select Date"}
                  </p>
                </div>

              </div>

              <input
                ref={fromDateRef}
                type="date"
                value={fromDate}
                onChange={(e) =>
                  setFromDate(e.target.value)
                }
                className="
                  absolute
                  inset-0
                  opacity-0
                  cursor-pointer
                "
              />
            </div>

            <FaArrowRight className="text-slate-400 text-xl" />

            {/* To Date */}
            <div
              onClick={openToCalendar}
              className="
                relative
                cursor-pointer
                min-w-[220px]
                bg-white
                border
                border-slate-300
                hover:border-blue-500
                hover:shadow-md
                transition-all
                duration-300
                px-4
                py-3
              "
            >
              <div className="flex items-center gap-3">

                <div className="h-10 w-10 bg-blue-100 flex items-center justify-center">
                  <FaCalendarAlt className="text-blue-600" />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    To Date
                  </p>

                  <p className="font-semibold text-slate-800">
                    {toDate || "Select Date"}
                  </p>
                </div>

              </div>

              <input
                ref={toDateRef}
                type="date"
                value={toDate}
                onChange={(e) =>
                  setToDate(e.target.value)
                }
                className="
                  absolute
                  inset-0
                  opacity-0
                  cursor-pointer
                "
              />
            </div>

            <button
              className="
                flex
                items-center
                gap-2
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-6
                py-4
                font-semibold
                shadow-md
                transition-all
                duration-300
              "
            >
              <FaFilter />
              Apply Filter
            </button>

          </div>

        </div>

      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4">

        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="
                bg-white
                border
                border-slate-200
                shadow-sm
                hover:shadow-lg
                transition-all
                duration-300
                p-5
              "
            >
              <div className="flex justify-between items-start">
                                <div>

                  <p className="text-sm text-slate-500 font-medium">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-bold text-slate-800 mt-3">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`
                    ${item.bg}
                    h-14
                    w-14
                    flex
                    items-center
                    justify-center
                  `}
                >
                  <Icon
                    className={`text-2xl ${item.text}`}
                  />
                </div>

              </div>

              <div
                className={`mt-4 border-t-4 ${item.border}`}
              />

            </div>
          );
        })}

      </div>

      {/* Achievement Card */}

      {/* <div className="bg-white border border-slate-200 shadow-sm p-5">

        <div className="flex justify-between items-center mb-4">

          <div>
            <h3 className="font-semibold text-slate-800">
              Production Achievement
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              Overall Production Performance
            </p>
          </div>

          <span className="text-2xl font-bold text-green-600">
            97.4%
          </span>

        </div>

        <div className="h-5 bg-slate-200 overflow-hidden">

          <div
            className="
              h-full
              bg-green-600
              transition-all
              duration-500
            "
            style={{
              width: "97.4%",
            }}
          />

        </div>

        <div className="flex justify-between mt-2 text-xs text-slate-500">
          <span>0%</span>
          <span>100%</span>
        </div>

      </div> */}

    </div>
  );
};

export default Hall1Stats;