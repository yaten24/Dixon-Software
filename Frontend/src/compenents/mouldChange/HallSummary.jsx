import React from "react";

import {
  FaIndustry,
  FaExchangeAlt,
  FaClock,
  FaChartLine,
  FaTrophy,
} from "react-icons/fa";

const HallSummary = ({
  mouldChangeData = [],
}) => {

  const hallSummary =
    mouldChangeData.length > 0
      ? Object.values(
          mouldChangeData.reduce(
            (acc, item) => {
              if (!acc[item.hall]) {
                acc[item.hall] = {
                  hall: item.hall,
                  machines: new Set(),
                  changes: 0,
                  totalTime: 0,
                };
              }

              acc[item.hall].machines.add(
                item.machine
              );

              acc[item.hall].changes += 1;

              acc[item.hall].totalTime +=
                item.changeDuration || 0;

              return acc;
            },
            {}
          )
        ).map((hall) => {
          const avgTime =
            Math.round(
              hall.totalTime /
                hall.changes
            ) || 0;

          const efficiency =
            Math.max(
              80,
              Math.min(
                99,
                100 - avgTime / 2
              )
            );

          return {
            hall: hall.hall,
            machines:
              hall.machines.size,
            changes:
              hall.changes,
            avgTime,
            efficiency,
          };
        })
      : [];

  const sortedHalls = [
    ...hallSummary,
  ].sort(
    (a, b) =>
      b.changes - a.changes
  );

  const getEfficiencyColor = (
    efficiency
  ) => {
    if (efficiency >= 95)
      return "bg-green-100 text-green-600";

    if (efficiency >= 90)
      return "bg-yellow-100 text-yellow-700";

    return "bg-red-100 text-red-600";
  };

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
            Hall Summary
          </h2>

          <p className="text-xs text-slate-500">
            Hall Performance Overview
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
          {hallSummary.length} Halls
        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-3">
                {sortedHalls.map(
          (
            hall,
            index
          ) => (
            <div
              key={hall.hall}
              className="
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

              {/* Top Row */}

              <div className="flex items-center justify-between mb-3">

                <div className="flex items-center gap-2">

                  <div
                    className="
                      w-8
                      h-8
                      bg-blue-100
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <FaIndustry className="text-blue-600 text-xs" />
                  </div>

                  <div>

                    <div className="flex items-center gap-2">

                      <h3 className="font-semibold text-sm text-slate-800">
                        {hall.hall}
                      </h3>

                      {index === 0 && (
                        <FaTrophy className="text-yellow-500 text-xs" />
                      )}

                    </div>

                    <p className="text-[11px] text-slate-500">
                      {hall.machines} Machines
                    </p>

                  </div>

                </div>

                <span
                  className={`
                    px-2
                    py-1
                    text-[10px]
                    font-bold
                    ${getEfficiencyColor(
                      hall.efficiency
                    )}
                  `}
                >
                  {hall.efficiency}%
                </span>

              </div>

              {/* Stats */}

              <div className="grid grid-cols-3 gap-2">

                <div
                  className="
                    bg-white
                    border
                    border-slate-100
                    p-2
                    text-center
                  "
                >
                  <FaExchangeAlt className="mx-auto text-purple-500 text-xs mb-1" />

                  <p className="text-[10px] text-slate-500">
                    Changes
                  </p>

                  <h4 className="font-bold text-purple-600 text-sm">
                    {hall.changes}
                  </h4>

                </div>

                <div
                  className="
                    bg-white
                    border
                    border-slate-100
                    p-2
                    text-center
                  "
                >
                  <FaClock className="mx-auto text-blue-500 text-xs mb-1" />

                  <p className="text-[10px] text-slate-500">
                    Avg Time
                  </p>

                  <h4 className="font-bold text-blue-600 text-sm">
                    {hall.avgTime}
                  </h4>

                </div>

                <div
                  className="
                    bg-white
                    border
                    border-slate-100
                    p-2
                    text-center
                  "
                >
                  <FaChartLine className="mx-auto text-green-500 text-xs mb-1" />

                  <p className="text-[10px] text-slate-500">
                    Efficiency
                  </p>

                  <h4 className="font-bold text-green-600 text-sm">
                    {hall.efficiency}%
                  </h4>

                </div>

              </div>

              {/* Progress */}

              <div className="mt-3">

                <div className="h-1 bg-slate-200 overflow-hidden">

                  <div
                    className="h-full bg-green-500"
                    style={{
                      width: `${hall.efficiency}%`,
                    }}
                  />

                </div>

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
};

export default HallSummary;