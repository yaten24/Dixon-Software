import React from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  Cell,
} from "recharts";

import {
  FaChartBar,
  FaTrophy,
} from "react-icons/fa";

const MachineWiseChart = ({
  machineChartData = [],
}) => {
  const demoMachineData = [
    { machine: "MC-001", mouldChanges: 12 },
    { machine: "MC-002", mouldChanges: 18 },
    { machine: "MC-003", mouldChanges: 25 },
    { machine: "MC-004", mouldChanges: 9 },
    { machine: "MC-005", mouldChanges: 16 },
    { machine: "MC-006", mouldChanges: 21 },
    { machine: "MC-007", mouldChanges: 14 },
    { machine: "MC-008", mouldChanges: 27 },
    { machine: "MC-009", mouldChanges: 11 },
    { machine: "MC-010", mouldChanges: 19 },
  ];

  const sourceData =
    machineChartData?.length > 0
      ? machineChartData
      : demoMachineData;

  const chartData = sourceData.map(
    (item) => ({
      machine:
        item.machine ||
        item.machineName ||
        "Unknown",

      mouldChanges:
        item.mouldChanges ??
        item.changes ??
        0,
    })
  );

  const sortedData = [...chartData].sort(
    (a, b) =>
      b.mouldChanges -
      a.mouldChanges
  );

  const totalChanges =
    sortedData.reduce(
      (sum, item) =>
        sum +
        item.mouldChanges,
      0
    );

  const averageChanges =
    sortedData.length > 0
      ? (
          totalChanges /
          sortedData.length
        ).toFixed(1)
      : 0;

  const topMachine =
    sortedData.length > 0
      ? sortedData[0]
      : null;

  const CustomTooltip = ({
    active,
    payload,
  }) => {
    if (
      active &&
      payload &&
      payload.length
    ) {
      const data =
        payload[0].payload;

      return (
        <div
          className="
            bg-white
            border
            border-slate-200
            shadow-lg
            p-3
          "
        >
          <h4 className="font-bold text-slate-800">
            {data.machine}
          </h4>

          <p className="text-purple-600 font-bold mt-1">
            {data.mouldChanges}
            {" "}
            Changes
          </p>

        </div>
      );
    }

    return null;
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

      <div className="border-b border-slate-200 pb-4 mb-4">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div
              className="
                w-12
                h-12
                bg-purple-50
                border
                border-purple-100
                flex
                items-center
                justify-center
              "
            >
              <FaChartBar className="text-purple-600 text-lg" />
            </div>

            <div>

              <h2 className="text-lg font-bold text-slate-800">
                Machine Wise Analysis
              </h2>

              <p className="text-xs text-slate-500">
                Machine Mould Change Overview
              </p>

            </div>

          </div>

          <div
            className="
              px-3
              py-2
              bg-purple-50
              border
              border-purple-100
            "
          >
            <p className="text-[10px] uppercase text-slate-500">
              Total Changes
            </p>

            <h3 className="text-xl font-bold text-purple-600">
              {totalChanges}
            </h3>

          </div>

        </div>

      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-3 gap-2 mb-4">

        <div
          className="
            bg-slate-50
            border
            border-slate-200
            p-3
          "
        >
          <p className="text-[10px] uppercase text-slate-500">
            Total
          </p>

          <h3 className="text-xl font-bold text-purple-600">
            {totalChanges}
          </h3>
        </div>

        <div
          className="
            bg-slate-50
            border
            border-slate-200
            p-3
          "
        >
          <p className="text-[10px] uppercase text-slate-500">
            Average
          </p>

          <h3 className="text-xl font-bold text-blue-600">
            {averageChanges}
          </h3>
        </div>

        <div
          className="
            bg-slate-50
            border
            border-slate-200
            p-3
          "
        >
          <div className="flex items-center gap-2 mb-1">

            <FaTrophy className="text-yellow-500" />

            <p className="text-[10px] uppercase text-slate-500">
              Top Machine
            </p>

          </div>

          <h3 className="text-lg font-bold text-green-600">
            {topMachine?.machine || "-"}
          </h3>

        </div>

      </div>
            {/* Chart Section */}

      <div
        className="
          border
          border-slate-200
          bg-white
          p-3
        "
      >

        <div className="flex items-center justify-between mb-3">

          <h3 className="text-sm font-semibold text-slate-800">
            Machine Wise Mould Change Comparison
          </h3>

          <span
            className="
              text-[10px]
              px-2
              py-1
              bg-purple-50
              border
              border-purple-100
              text-purple-600
              font-medium
            "
          >
            LIVE DATA
          </span>

        </div>

        <div className="h-[220px]">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <BarChart
              layout="vertical"
              data={sortedData}
              margin={{
                top: 5,
                right: 30,
                left: 5,
                bottom: 5,
              }}
            >

              <CartesianGrid
                strokeDasharray="2 2"
                vertical={false}
                stroke="#E2E8F0"
              />

              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#64748B",
                }}
              />

              <YAxis
                type="category"
                dataKey="machine"
                width={70}
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#334155",
                  fontWeight: 600,
                }}
              />

              <Tooltip
                content={<CustomTooltip />}
              />

              <Bar
                dataKey="mouldChanges"
                radius={[0, 0, 0, 0]}
                barSize={14}
                animationDuration={1000}
              >

                <LabelList
                  dataKey="mouldChanges"
                  position="right"
                  style={{
                    fill: "#0F172A",
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                />

                {sortedData.map(
                  (
                    entry,
                    index
                  ) => (
                    <Cell
                      key={index}
                      fill={
                        index === 0
                          ? "#F59E0B"
                          : index === 1
                          ? "#6366F1"
                          : index === 2
                          ? "#10B981"
                          : "#8B5CF6"
                      }
                    />
                  )
                )}

              </Bar>

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
};

export default MachineWiseChart;