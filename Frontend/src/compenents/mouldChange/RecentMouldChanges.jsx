import React from "react";

import {
  FaExchangeAlt,
  FaClock,
  FaIndustry,
  FaCheckCircle,
  FaCalendarAlt,
} from "react-icons/fa";

const RecentMouldChanges = ({
  mouldChangeData = [],
}) => {
  const demoData = [
    {
      machine: "MC-001",
      hall: "Hall-1",
      oldMould: "M-101",
      newMould: "M-105",
      changeDate: "2026-06-24",
      changeTime: "09:45 AM",
      changeDuration: 22,
      operator: "Rahul",
    },
    {
      machine: "MC-021",
      hall: "Hall-2",
      oldMould: "M-205",
      newMould: "M-210",
      changeDate: "2026-06-24",
      changeTime: "09:10 AM",
      changeDuration: 18,
      operator: "Amit",
    },
    {
      machine: "MC-041",
      hall: "Hall-3",
      oldMould: "M-310",
      newMould: "M-320",
      changeDate: "2026-06-24",
      changeTime: "08:35 AM",
      changeDuration: 27,
      operator: "Sandeep",
    },
    {
      machine: "MC-061",
      hall: "Hall-4",
      oldMould: "M-410",
      newMould: "M-420",
      changeDate: "2026-06-24",
      changeTime: "08:00 AM",
      changeDuration: 15,
      operator: "Vikas",
    },
  ];

  const timelineData =
    mouldChangeData.length > 0
      ? [...mouldChangeData]
          .sort(
            (a, b) =>
              new Date(b.changeDate) -
              new Date(a.changeDate)
          )
          .slice(0, 10)
      : demoData;

  return (
    <div
      className="
        bg-white
        border
        border-slate-200
        shadow-sm
        p-4
      "
    >

      {/* Header */}

      <div className="flex items-center justify-between mb-4">

        <div>

          <h2 className="text-lg font-bold text-slate-800">
            Recent Mould Changes
          </h2>

          <p className="text-xs text-slate-500">
            Latest mould change activities
          </p>

        </div>

        <div
          className="
            px-3
            py-2
            bg-blue-50
            border
            border-blue-100
            text-blue-600
            text-sm
            font-semibold
          "
        >
          {timelineData.length} Activities
        </div>

      </div>

      {/* Timeline */}

      <div className="relative">
                {timelineData.map(
          (item, index) => (
            <div
              key={
                item.id ||
                index
              }
              className="
                relative
                flex
                gap-3
                pb-4
              "
            >

              {/* Timeline Line */}

              {index !==
                timelineData.length -
                  1 && (
                <div
                  className="
                    absolute
                    left-[11px]
                    top-6
                    w-[2px]
                    h-full
                    bg-slate-200
                  "
                />
              )}

              {/* Timeline Dot */}

              <div
                className="
                  w-6
                  h-6
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                  z-10
                  shrink-0
                "
              >
                <FaCheckCircle className="text-blue-600 text-[10px]" />
              </div>

              {/* Content */}

              <div
                className="
                  flex-1
                  border
                  border-slate-200
                  bg-slate-50
                  p-3
                  hover:bg-white
                  hover:shadow-sm
                  transition-all
                  duration-200
                "
              >

                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">

                  {/* Left */}

                  <div>

                    <div className="flex items-center gap-2 mb-1">

                      <FaIndustry className="text-slate-400 text-xs" />

                      <span className="font-semibold text-sm text-slate-800">
                        {item.machine}
                      </span>

                      <span className="text-slate-400">
                        |
                      </span>

                      <span className="text-xs text-slate-500">
                        {item.hall}
                      </span>

                    </div>

                    <div className="text-sm">

                      <span className="font-medium text-slate-600">
                        {item.oldMould}
                      </span>

                      <span className="mx-2 text-slate-400">
                        →
                      </span>

                      <span className="font-semibold text-blue-600">
                        {item.newMould}
                      </span>

                    </div>

                    <p className="text-[11px] text-slate-500 mt-1">
                      Operator : {item.operator}
                    </p>

                  </div>

                  {/* Right */}

                  <div className="flex flex-wrap items-center gap-3 text-xs">

                    <div className="flex items-center gap-1 text-blue-600">

                      <FaClock />

                      <span>
                        {item.changeTime}
                      </span>

                    </div>

                    <div className="flex items-center gap-1 text-slate-500">

                      <FaCalendarAlt />

                      <span>
                        {item.changeDate}
                      </span>

                    </div>

                    <span
                      className="
                        px-2
                        py-1
                        bg-green-100
                        text-green-700
                        font-semibold
                      "
                    >
                      {item.changeDuration}
                      {" "}
                      Min
                    </span>

                  </div>

                </div>

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
};

export default RecentMouldChanges;