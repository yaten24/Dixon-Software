import React, { useMemo } from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import { FaTools } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";

const COLORS = [
  "#2563EB",
  "#16A34A",
  "#F59E0B",
  "#DC2626",
  "#8B5CF6",
  "#EC4899",
  "#06B6D4",
  "#14B8A6",
  "#F97316",
  "#84CC16",
  "#6366F1",
  "#E11D48",
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;

  const item = payload[0].payload;

  return (
    <div className="bg-white border border-gray-200 shadow-xl rounded-md p-4 min-w-[220px]">
      <h3 className="font-semibold text-gray-800 border-b pb-2 mb-3">
        {item.reason}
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

const renderLabel = ({ percent }) => `${(percent * 100).toFixed(0)}%`;

const ReasonWisePieChart = ({ data }) => {
  const totalLoss = useMemo(() => {
    return data.reduce((sum, item) => sum + item.lossMinutes, 0);
  }, [data]);

  const highestReason = useMemo(() => {
    if (!data.length) return null;

    return [...data].sort((a, b) => b.lossMinutes - a.lossMinutes)[0];
  }, [data]);

  return (
    <div className="bg-white border border-gray-200 border-l-4 border-l-blue-600 shadow-sm">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <FaTools className="text-blue-600" />

            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-700">
              Reason Wise Loss Time
            </h2>
          </div>

          <p className="text-xs text-gray-500 mt-1">
            Downtime distribution by reason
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
          <p className="text-[11px] uppercase text-gray-500">Highest Reason</p>

          <h3 className="font-bold text-base mt-1">{highestReason?.reason}</h3>
        </div>

        <div className="border-l border-gray-200 p-4">
          <div className="flex justify-end items-center gap-2">
            <FaArrowTrendUp className="text-red-500" />

            <span className="text-xl font-bold text-red-600">
              {highestReason?.lossMinutes}
            </span>
          </div>

          <p className="text-right text-xs text-gray-500">Minutes</p>
        </div>
      </div>

      {/* Chart */}

      <div className="p-4">
        <ResponsiveContainer width="100%" height={360}>
          <PieChart>
            <Pie
              data={data}
              dataKey="lossMinutes"
              nameKey="reason"
              innerRadius={70}
              outerRadius={120}
              paddingAngle={3}
              label={renderLabel}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell key={entry.reason} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip content={<CustomTooltip />} />

            <Legend
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              iconSize={10}
              wrapperStyle={{
                fontSize: "12px",
                paddingTop: "10px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Footer */}

      <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 px-5 py-3">
        <span className="text-xs text-gray-500">
          Downtime Distribution by Reason
        </span>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-600"></div>

          <span className="text-xs text-gray-600">Loss Time (Minutes)</span>
        </div>
      </div>
    </div>
  );
};

export default ReasonWisePieChart;
