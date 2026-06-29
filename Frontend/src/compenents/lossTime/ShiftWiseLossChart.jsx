import React, { useMemo } from "react";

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

import { FaUsersCog } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";

const COLORS = ["#2563EB", "#16A34A", "#F97316"];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;

  const item = payload[0].payload;

  return (
    <div className="bg-white border border-gray-200 shadow-xl rounded-md p-4 min-w-[180px]">
      <h3 className="font-semibold text-gray-800 border-b pb-2 mb-2">
        {item.shift}
      </h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Loss Time</span>

          <span className="font-bold text-red-600">{item.lossMinutes} min</span>
        </div>
      </div>
    </div>
  );
};

const ShiftWiseLossChart = ({ data }) => {
  const totalLoss = useMemo(() => {
    return data.reduce((sum, item) => sum + item.lossMinutes, 0);
  }, [data]);

  const highestShift = useMemo(() => {
    if (!data.length) return null;

    return [...data].sort((a, b) => b.lossMinutes - a.lossMinutes)[0];
  }, [data]);

  return (
    <div className="bg-white border border-gray-200 border-l-4 border-l-blue-600 shadow-sm">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <FaUsersCog className="text-blue-600" />

            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-700">
              Shift Wise Loss Time
            </h2>
          </div>

          <p className="text-xs text-gray-500 mt-1">
            Production downtime by shift
          </p>
        </div>

        <div className="text-right">
          <p className="text-[11px] uppercase text-gray-500">Total Loss</p>

          <h2 className="text-2xl font-bold text-red-600">{totalLoss} min</h2>
        </div>
      </div>

      {/* KPI */}

      <div className="grid grid-cols-2 border-b border-gray-200">
        <div className="p-4">
          <p className="text-[11px] uppercase text-gray-500">
            Highest Loss Shift
          </p>

          <h3 className="font-bold text-lg mt-1">{highestShift?.shift}</h3>
        </div>

        <div className="border-l border-gray-200 p-4">
          <div className="flex justify-end items-center gap-2">
            <FaArrowTrendUp className="text-red-500" />

            <span className="text-xl font-bold text-red-600">
              {highestShift?.lossMinutes}
            </span>
          </div>

          <p className="text-right text-xs text-gray-500">Minutes</p>
        </div>
      </div>

      {/* Chart */}

      <div className="p-4">
        <ResponsiveContainer width="100%" height={330}>
          <ComposedChart
            data={data}
            margin={{
              top: 20,
              right: 20,
              left: 10,
              bottom: 0,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E5E7EB"
            />

            <XAxis
              dataKey="shift"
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

            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="lossMinutes"
              radius={[6, 6, 0, 0]}
              maxBarSize={70}
              animationDuration={1200}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell key={entry.shift} fill={COLORS[index % COLORS.length]} />
              ))}

              <LabelList
                dataKey="lossMinutes"
                position="top"
                offset={10}
                formatter={(value) => `${value}m`}
                style={{
                  fill: "#111827",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              />
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Footer */}

      <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 px-5 py-3">
        <span className="text-xs text-gray-500">
          Shift-wise Production Downtime Analysis
        </span>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#2563EB]"></div>
            <span className="text-xs text-gray-600">Shift A</span>
          </div>

          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#16A34A]"></div>
            <span className="text-xs text-gray-600">Shift B</span>
          </div>

          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-[#F97316]"></div>
            <span className="text-xs text-gray-600">Shift C</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShiftWiseLossChart;
