import React from "react";

import {
  FaExchangeAlt,
  FaClock,
  FaIndustry,
  FaTrophy,
} from "react-icons/fa";

const MachineTable = ({
  filteredMachines = [],
}) => {
  const demoData = [
    {
      machine: "MC-001",
      machineName: "Injection Machine 01",
      hall: "Hall-1",
      mouldChanges: 12,
      avgChangeTime: 22,
      lastChange: "09:45 AM",
    },
    {
      machine: "MC-002",
      machineName: "Injection Machine 02",
      hall: "Hall-1",
      mouldChanges: 18,
      avgChangeTime: 31,
      lastChange: "10:20 AM",
    },
    {
      machine: "MC-021",
      machineName: "Injection Machine 21",
      hall: "Hall-2",
      mouldChanges: 25,
      avgChangeTime: 28,
      lastChange: "11:15 AM",
    },
    {
      machine: "MC-041",
      machineName: "Injection Machine 41",
      hall: "Hall-3",
      mouldChanges: 9,
      avgChangeTime: 18,
      lastChange: "01:30 PM",
    },
    {
      machine: "MC-061",
      machineName: "Injection Machine 61",
      hall: "Hall-4",
      mouldChanges: 16,
      avgChangeTime: 24,
      lastChange: "03:10 PM",
    },
  ];

  const tableData =
    filteredMachines.length > 0
      ? [...filteredMachines].sort(
          (a, b) =>
            b.mouldChanges -
            a.mouldChanges
        )
      : demoData;

  const getStatus = (
    mouldChanges
  ) => {
    if (mouldChanges >= 15)
      return {
        label: "High",
        className:
          "bg-red-100 text-red-600",
      };

    if (mouldChanges >= 8)
      return {
        label: "Medium",
        className:
          "bg-yellow-100 text-yellow-700",
      };

    return {
      label: "Normal",
      className:
        "bg-green-100 text-green-600",
    };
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

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-lg font-bold text-slate-800">
            Machine Wise Details
          </h2>

          <p className="text-xs text-slate-500">
            Machine mould change analysis
          </p>

        </div>

        <div
          className="
            px-3
            py-2
            bg-purple-50
            border
            border-purple-100
            text-purple-600
            text-sm
            font-semibold
          "
        >
          {tableData.length} Machines
        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full min-w-[850px]">

          <thead>

            <tr className="bg-slate-50 border-b border-slate-200">

              <th className="px-3 py-2 text-xs font-semibold text-slate-600 text-left">
                Rank
              </th>

              <th className="px-3 py-2 text-xs font-semibold text-slate-600 text-left">
                Machine
              </th>

              <th className="px-3 py-2 text-xs font-semibold text-slate-600 text-left">
                Hall
              </th>

              <th className="px-3 py-2 text-xs font-semibold text-slate-600 text-center">
                Changes
              </th>

              <th className="px-3 py-2 text-xs font-semibold text-slate-600 text-center">
                Avg Time
              </th>

              <th className="px-3 py-2 text-xs font-semibold text-slate-600 text-center">
                Last Change
              </th>

              <th className="px-3 py-2 text-xs font-semibold text-slate-600 text-center">
                Status
              </th>

            </tr>

          </thead>

          <tbody>
                        {tableData.map(
              (
                machine,
                index
              ) => {
                const status =
                  getStatus(
                    machine.mouldChanges
                  );

                return (
                  <tr
                    key={
                      machine.machine
                    }
                    className="
                      border-b
                      border-slate-100
                      hover:bg-slate-50
                      transition-all
                      duration-200
                    "
                  >

                    {/* Rank */}

                    <td className="px-3 py-2">

                      <div className="flex items-center gap-2">

                        <span className="font-bold text-sm">
                          #{index + 1}
                        </span>

                      </div>

                    </td>

                    {/* Machine */}

                    <td className="px-3 py-2">

                      <div>

                        <div className="font-semibold text-sm text-slate-800">
                          {machine.machine}
                        </div>

                        <div className="text-[11px] text-slate-500">
                          {machine.machineName}
                        </div>

                      </div>

                    </td>

                    {/* Hall */}

                    <td className="px-3 py-2">

                      <div className="flex items-center gap-2">

                        <FaIndustry className="text-slate-400 text-xs" />

                        <span className="text-sm">
                          {machine.hall}
                        </span>

                      </div>

                    </td>

                    {/* Changes */}

                    <td className="px-3 py-2 text-center">

                      <span
                        className="
                          px-2
                          py-1
                          bg-purple-100
                          text-purple-700
                          text-xs
                          font-semibold
                        "
                      >
                        {machine.mouldChanges}
                      </span>

                    </td>

                    {/* Avg Time */}

                    <td className="px-3 py-2 text-center">

                      <div className="flex items-center justify-center gap-1">

                        <FaClock className="text-blue-500 text-xs" />

                        <span className="text-sm">
                          {machine.avgChangeTime}
                          {" "}
                          Min
                        </span>

                      </div>

                    </td>

                    {/* Last Change */}

                    <td className="px-3 py-2 text-center">

                      <span className="text-sm text-slate-600">
                        {machine.lastChange}
                      </span>

                    </td>

                    {/* Status */}

                    <td className="px-3 py-2 text-center">

                      <span
                        className={`
                          px-2
                          py-1
                          text-xs
                          font-semibold
                          ${status.className}
                        `}
                      >
                        {status.label}
                      </span>

                    </td>

                  </tr>
                );
              }
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default MachineTable;