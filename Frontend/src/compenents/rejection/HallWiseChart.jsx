import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
} from "recharts";

const HallWiseChart = ({
  data = [],
}) => {
  const totalRejectQty =
    data.reduce(
      (sum, item) =>
        sum + Number(item.qty || 0),
      0
    );

  const highestHall =
    [...data].sort(
      (a, b) => b.qty - a.qty
    )[0];

  return (
    <div className="bg-white border border-slate-200 p-5">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5 pb-4 border-b border-slate-200">

        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Hall Wise Rejection Analysis
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            Rejection quantity comparison across all halls
          </p>
        </div>

        <div className="flex gap-8">

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Total Rejection
            </p>

            <p className="text-2xl font-bold text-blue-600">
              {totalRejectQty}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Highest Hall
            </p>

            <p className="text-sm font-semibold text-slate-800">
              {highestHall?.hall ||
                "N/A"}
            </p>
          </div>

        </div>

      </div>

      {/* Empty State */}

      {data.length === 0 ? (
        <div className="h-[380px] flex items-center justify-center text-slate-400">
          No Hall Data Available
        </div>
      ) : (
        <ResponsiveContainer
          width="100%"
          height={400}
        >
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 20,
              left: 0,
              bottom: 20,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="hall"
              tick={{
                fontSize: 12,
                fill: "#475569",
              }}
            />

            <YAxis
              tick={{
                fontSize: 12,
                fill: "#475569",
              }}
            />

            <Tooltip
              cursor={{
                fill:
                  "rgba(37,99,235,0.08)",
              }}
              contentStyle={{
                border:
                  "1px solid #e2e8f0",
                background:
                  "#ffffff",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />

            <Bar
              dataKey="qty"
              fill="#2563eb"
              name="Reject Qty"
              animationDuration={
                1200
              }
            >
              <LabelList
                dataKey="qty"
                position="top"
                fontSize={11}
                fill="#1e293b"
              />
            </Bar>

          </BarChart>
        </ResponsiveContainer>
      )}

    </div>
  );
};

export default HallWiseChart;