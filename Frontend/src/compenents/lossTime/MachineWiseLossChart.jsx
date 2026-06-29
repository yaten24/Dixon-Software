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

import { FaCogs } from "react-icons/fa";

import { FaArrowTrendUp } from "react-icons/fa6";

const COLORS = ["#2563EB", "#3B82F6", "#60A5FA", "#93C5FD", "#1D4ED8"];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;

  const item = payload[0].payload;

  return (
    <div className="bg-white border border-gray-200 shadow-xl rounded-md p-4 min-w-[220px]">
      <h3 className="font-semibold text-gray-800 border-b pb-2 mb-3">
        {item.machine}
      </h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Hall</span>

          <span className="font-medium">{item.hall}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Events</span>

          <span className="font-semibold">{item.events}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Loss Time</span>

          <span className="font-bold text-red-600">{item.lossMinutes} min</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Production Loss</span>

          <span className="font-bold text-orange-600">
            {item.productionLoss}
          </span>
        </div>
      </div>
    </div>
  );
};

const MachineWiseLossChart = ({ data }) => {
  const totalLoss = useMemo(() => {
    return data.reduce((sum, item) => sum + item.lossMinutes, 0);
  }, [data]);

  const topMachine = useMemo(() => {
    if (!data.length) return null;

    return [...data].sort((a, b) => b.lossMinutes - a.lossMinutes)[0];
  }, [data]);

  return (
    <div className="bg-white border border-gray-200 border-l-4 border-l-blue-600 shadow-sm">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <FaCogs className="text-blue-600" />

            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-700">
              Machine Wise Loss Time
            </h2>
          </div>

          <p className="text-xs text-gray-500 mt-1">
            Top 10 machines with highest downtime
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
            Highest Loss Machine
          </p>

          <h3 className="font-bold text-lg mt-1">{topMachine?.machine}</h3>
        </div>

        <div className="p-4 border-l border-gray-200">
          <div className="flex justify-end items-center gap-2">
            <FaArrowTrendUp className="text-red-500" />

            <span className="font-bold text-xl text-red-600">
              {topMachine?.lossMinutes}
            </span>
          </div>

          <p className="text-right text-xs text-gray-500">Minutes</p>
        </div>
      </div>

      {/* Chart */}

      <div className="p-4">
        <ResponsiveContainer width="100%" height={430}>
          <ComposedChart
            layout="vertical"
            data={data.slice(0, 10)}
            margin={{
              top: 20,
              right: 35,
              left: 20,
              bottom: 10,
            }}
          >
            <defs>
              <linearGradient id="machineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2563EB" />

                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke="#E5E7EB"
            />

            <XAxis
              type="number"
              tick={{
                fontSize: 12,
              }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              type="category"
              dataKey="machine"
              width={100}
              tick={{
                fontSize: 12,
                fontWeight: 600,
              }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="lossMinutes"
              fill="url(#machineGradient)"
              radius={[0, 6, 6, 0]}
              maxBarSize={28}
              animationDuration={1200}
              animationEasing="ease-out"
            >
              {data.slice(0, 10).map((item, index) => (
                <Cell key={item.machine} fill={COLORS[index % COLORS.length]} />
              ))}

              <LabelList
                dataKey="lossMinutes"
                position="right"
                offset={8}
                formatter={(value) => `${value}m`}
                fontSize={11}
                fontWeight="700"
                fill="#111827"
              />
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Footer */}

      <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 px-5 py-3">
        <span className="text-xs text-gray-500">
          Top 10 Machines Ranked by Downtime
        </span>

        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-blue-600"></div>

          <span className="text-xs text-gray-600">Loss Time (Minutes)</span>
        </div>
      </div>
    </div>
  );
};

export default MachineWiseLossChart;
