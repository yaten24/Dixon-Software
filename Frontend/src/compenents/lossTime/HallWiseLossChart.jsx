import React, {
  useMemo,
} from "react";

import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  Cell,
} from "recharts";

import {
  FaIndustry,
  FaArrowTrendUp,
} from "react-icons/fa6";

const COLORS = [
  "#2563EB",
  "#0EA5E9",
  "#06B6D4",
  "#14B8A6",
];

const CustomTooltip = ({
  active,
  payload,
}) => {
  if (
    !active ||
    !payload ||
    !payload.length
  )
    return null;

  const data =
    payload[0].payload;

  return (
    <div className="bg-white border border-gray-200 shadow-xl rounded-md p-4 min-w-[180px]">

      <h3 className="font-semibold text-gray-800 border-b pb-2 mb-2">

        {data.hall}

      </h3>

      <div className="space-y-2">

        <div className="flex justify-between">

          <span className="text-gray-500">

            Loss Time

          </span>

          <span className="font-bold text-red-600">

            {data.lossMinutes} min

          </span>

        </div>

      </div>

    </div>
  );
};

const HallWiseLossChart = ({
  data,
}) => {
  const totalLoss =
    useMemo(() => {
      return data.reduce(
        (sum, item) =>
          sum +
          item.lossMinutes,
        0
      );
    }, [data]);

  const highestHall =
    useMemo(() => {
      if (!data.length)
        return null;

      return [...data].sort(
        (a, b) =>
          b.lossMinutes -
          a.lossMinutes
      )[0];
    }, [data]);

  return (
    <div className="bg-white border border-gray-200 shadow-sm">

      {/* Header */}

      <div className="border-b border-gray-200 px-5 py-4 flex justify-between items-center">

        <div>

          <div className="flex items-center gap-2">

            <FaIndustry className="text-blue-600" />

            <h2 className="text-sm uppercase tracking-wider font-semibold text-gray-700">

              Hall Wise Loss Time

            </h2>

          </div>

          <p className="text-xs text-gray-500 mt-1">

            Downtime comparison across all production halls

          </p>

        </div>

        <div className="text-right">

          <p className="text-[11px] uppercase text-gray-500">

            Total Loss

          </p>

          <h2 className="text-2xl font-bold text-red-600">

            {totalLoss} min

          </h2>

        </div>

      </div>

      {/* KPI */}

      <div className="grid grid-cols-2 border-b border-gray-200">

        <div className="p-4">

          <p className="text-[11px] uppercase text-gray-500">

            Highest Loss Hall

          </p>

          <h3 className="font-bold text-lg mt-1">

            {highestHall?.hall}

          </h3>

        </div>

        <div className="p-4 border-l border-gray-200">

          <div className="flex items-center justify-end gap-2">

            <FaArrowTrendUp className="text-red-500" />

            <span className="font-bold text-xl text-red-600">

              {highestHall?.lossMinutes}

            </span>

          </div>

          <p className="text-right text-xs text-gray-500">

            Minutes

          </p>

        </div>

      </div>

      {/* Chart */}

      <div className="p-4">

        <ResponsiveContainer
          width="100%"
          height={360}
        >

          <ComposedChart
            data={data}
            margin={{
              top: 25,
              right: 25,
              left: 10,
              bottom: 10,
            }}
          >

            <defs>

              <linearGradient
                id="hallGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopColor="#2563EB"
                />

                <stop
                  offset="100%"
                  stopColor="#60A5FA"
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E5E7EB"
            />

            <XAxis
              dataKey="hall"
              tick={{
                fontSize: 12,
                fontWeight: 600,
              }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tick={{
                fontSize: 12,
              }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              content={
                <CustomTooltip />
              }
            />
                        <Bar
              dataKey="lossMinutes"
              fill="url(#hallGradient)"
              radius={[8, 8, 0, 0]}
              maxBarSize={60}
              animationDuration={1200}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.hall}
                  fill={
                    COLORS[index % COLORS.length]
                  }
                />
              ))}

              <LabelList
                dataKey="lossMinutes"
                position="top"
                offset={10}
                fontSize={12}
                fontWeight="700"
                fill="#374151"
                formatter={(value) =>
                  `${value}m`
                }
              />
            </Bar>

          </ComposedChart>

        </ResponsiveContainer>

      </div>

      {/* Footer */}

      <div className="border-t border-gray-200 px-5 py-3 flex justify-between items-center bg-gray-50">

        <div>

          <p className="text-xs text-gray-500">
            Production Hall Comparison
          </p>

        </div>

        <div className="flex items-center gap-2">

          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>

          <span className="text-xs text-gray-600">
            Loss Time (Minutes)
          </span>

        </div>

      </div>

    </div>
  );
};

export default HallWiseLossChart;