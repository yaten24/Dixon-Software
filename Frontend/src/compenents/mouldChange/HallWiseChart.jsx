import React from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  LabelList,
} from "recharts";

import {
  FaChartBar,
  FaIndustry,
  FaTrophy,
} from "react-icons/fa";

const HallWiseChart = ({
  hallChartData = [],
  COLORS = [
    "#3B82F6",
    "#8B5CF6",
    "#06B6D4",
    "#10B981",
  ],
}) => {
  const totalChanges =
    hallChartData.reduce(
      (sum, item) =>
        sum + item.changes,
      0
    );

  const sortedData = [
    ...hallChartData,
  ].sort(
    (a, b) =>
      b.changes - a.changes
  );

  const topHall =
    sortedData.length > 0
      ? sortedData[0]
      : null;

  const averageChanges =
    hallChartData.length > 0
      ? (
          totalChanges /
          hallChartData.length
        ).toFixed(1)
      : 0;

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
            {data.hall}
          </h4>

          <p className="text-blue-600 font-bold mt-1">
            {data.changes}
            {" "}
            Changes
          </p>

          <p className="text-xs text-slate-500">
            Mould Change Count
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
                bg-blue-50
                border
                border-blue-100
                flex
                items-center
                justify-center
              "
            >
              <FaChartBar className="text-blue-600 text-lg" />
            </div>

            <div>

              <h2 className="text-lg font-bold text-slate-800">
                Hall Wise Analysis
              </h2>

              <p className="text-xs text-slate-500">
                Mould Change Performance Overview
              </p>

            </div>

          </div>

          <div
            className="
              px-3
              py-2
              bg-blue-50
              border
              border-blue-100
            "
          >
            <p className="text-[10px] uppercase text-slate-500">
              Total Changes
            </p>

            <h3 className="text-xl font-bold text-blue-600">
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
            Total Changes
          </p>

          <h3 className="text-xl font-bold text-blue-600">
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

          <h3 className="text-xl font-bold text-purple-600">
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
              Top Hall
            </p>

          </div>

          <h3 className="text-xl font-bold text-green-600">
            {topHall?.hall || "-"}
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

          <div className="flex items-center gap-2">

            <FaIndustry className="text-blue-600 text-sm" />

            <h3 className="text-sm font-semibold text-slate-800">
              Hall Wise Mould Change Comparison
            </h3>

          </div>

          <span
            className="
              text-[10px]
              font-medium
              px-2
              py-1
              bg-blue-50
              border
              border-blue-100
              text-blue-600
            "
          >
            LIVE
          </span>

        </div>

        <div className="h-[220px]">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <BarChart
              data={hallChartData}
              margin={{
                top: 15,
                right: 10,
                left: 0,
                bottom: 5,
              }}
            >

              <CartesianGrid
                strokeDasharray="2 2"
                vertical={false}
                stroke="#E2E8F0"
              />

              <XAxis
                dataKey="hall"
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#475569",
                  fontWeight: 600,
                }}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#64748B",
                }}
              />

              <Tooltip
                content={<CustomTooltip />}
              />

              <Bar
                dataKey="changes"
                radius={[0, 0, 0, 0]}
                barSize={35}
                animationDuration={1000}
              >

                <LabelList
                  dataKey="changes"
                  position="top"
                  style={{
                    fill: "#0F172A",
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                />

                {hallChartData.map(
                  (
                    entry,
                    index
                  ) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index %
                            COLORS.length
                        ]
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

export default HallWiseChart;