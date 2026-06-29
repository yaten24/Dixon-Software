import React from "react";
import { FaFire } from "react-icons/fa";

const hours = Array.from({ length: 24 }, (_, i) => i);

const getColor = (value) => {
  if (!value) return "bg-gray-50";

  if (value <= 10) return "bg-green-300";

  if (value <= 20) return "bg-yellow-300";

  if (value <= 40) return "bg-orange-400";

  return "bg-red-500 text-white";
};

const MachineHeatMap = ({ data }) => {
  const machines = [...new Set(data.map((item) => item.machine))];

  const getLoss = (machine, hour) => {
    const record = data.find(
      (item) => item.machine === machine && item.hour === hour,
    );

    return record ? record.lossMinutes : 0;
  };

  return (
    <div className="bg-white border border-gray-200 border-l-4 border-l-blue-600 shadow-sm">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-gray-200 px-3 py-2">
        <div>
          <div className="flex items-center gap-2">
            <FaFire className="text-red-600 text-sm" />

            <h2 className="text-xs font-bold uppercase tracking-wide text-gray-700">
              Machine Heat Map
            </h2>
          </div>

          <p className="text-[10px] text-gray-500">
            Hourly Machine Downtime Distribution
          </p>
        </div>

        <span className="text-[10px] font-semibold text-blue-600">
          24 Hours
        </span>
      </div>

      {/* Heatmap */}

      <div className="overflow-x-auto">
        <div className="min-w-[1150px]">
          <table className="w-full table-fixed border-collapse">
            <thead>
              <tr>
                <th className="sticky left-0 z-30 bg-gray-100 border border-gray-200 px-2 py-2 text-left text-[10px] uppercase font-semibold">
                  Machine
                </th>

                {hours.map((hour) => (
                  <th
                    key={hour}
                    className="border border-gray-200 bg-gray-50 w-16 h-8 text-[10px] font-semibold"
                  >
                    {hour}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {machines.map((machine) => (
                <tr key={machine} className="hover:bg-blue-50/40 transition">
                  <td className="sticky left-0 z-20 bg-white border border-gray-200 px-2 py-1 text-[10px] font-semibold whitespace-nowrap">
                    {machine}
                  </td>
                  {hours.map((hour) => {
                    const value = getLoss(machine, hour);

                    return (
                      <td
                        key={hour}
                        title={`${machine}
Hour : ${hour}:00
Loss : ${value} min`}
                        className={`border border-gray-200 w-8 h-8 text-center text-[10px] font-semibold transition-all duration-200 hover:scale-105 cursor-pointer ${getColor(
                          value,
                        )}`}
                      >
                        {value || "-"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer / Legend */}

      <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 px-3 py-2">
        <div className="flex flex-wrap gap-3 text-[10px]">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 border border-gray-300 bg-gray-50"></div>
            <span>No Loss</span>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-300"></div>
            <span>Low</span>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-300"></div>
            <span>Medium</span>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-orange-400"></div>
            <span>High</span>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-500"></div>
            <span>Critical</span>
          </div>
        </div>

        <span className="text-[10px] font-semibold text-blue-600 whitespace-nowrap">
          Hourly Downtime Analysis
        </span>
      </div>
    </div>
  );
};

export default MachineHeatMap;
