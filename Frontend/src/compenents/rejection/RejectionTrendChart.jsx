import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const RejectionTrendChart = ({
  data = [],
}) => {
  const totalRejectQty =
    data.reduce(
      (sum, item) =>
        sum + Number(item.qty || 0),
      0
    );

  const avgRejectQty =
    data.length > 0
      ? Math.round(
          totalRejectQty /
            data.length
        )
      : 0;

  const highestDay =
    data.length > 0
      ? [...data].sort(
          (a, b) =>
            b.qty - a.qty
        )[0]
      : null;

  return (
    <div className="bg-white border border-slate-200 p-5">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5 pb-4 border-b border-slate-200">

        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Rejection Trend Analysis
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            Daily rejection quantity trend monitoring
          </p>
        </div>

        <div className="flex gap-8 flex-wrap">

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Total Reject
            </p>

            <p className="text-2xl font-bold text-red-600">
              {totalRejectQty}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Average / Day
            </p>

            <p className="text-lg font-semibold text-slate-800">
              {avgRejectQty}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Highest Day
            </p>

            <p className="text-sm font-semibold text-slate-800">
              {highestDay?.date ||
                "N/A"}
            </p>
          </div>

        </div>

      </div>

      {/* Empty State */}

      {data.length === 0 ? (
        <div className="h-[400px] flex items-center justify-center text-slate-400">
          No Trend Data Available
        </div>
      ) : (
        <ResponsiveContainer
          width="100%"
          height={420}
        >
          <LineChart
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
              dataKey="date"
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
              contentStyle={{
                border:
                  "1px solid #e2e8f0",
                background:
                  "#ffffff",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />

            <Line
              type="monotone"
              dataKey="qty"
              stroke="#dc2626"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: "#dc2626",
              }}
              activeDot={{
                r: 7,
              }}
              animationDuration={
                1200
              }
            />

          </LineChart>
        </ResponsiveContainer>
      )}

    </div>
  );
};

export default RejectionTrendChart;