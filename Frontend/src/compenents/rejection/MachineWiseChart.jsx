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

const MachineWiseChart = ({ data = [] }) => {
  const chartData = useMemo(() => {
    return [...data].sort((a, b) => b.qty - a.qty);
  }, [data]);

  const totalRejectQty = chartData.reduce(
    (sum, item) => sum + Number(item.qty || 0),
    0,
  );

  const highestMachine = chartData.length > 0 ? chartData[0] : null;

  const chartHeight = Math.max(450, chartData.length * 45);

  return (
    <div className="bg-white border border-slate-200 p-5">
      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Machine Wise Rejection Analysis
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            Rejection quantity comparison across machines
          </p>
        </div>

        <div className="flex gap-8">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Total Rejection
            </p>

            <p className="text-2xl font-bold text-green-600">
              {totalRejectQty}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Highest Machine
            </p>

            <p className="text-sm font-semibold text-slate-800">
              {highestMachine?.machine || "N/A"}
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}

      {chartData.length === 0 ? (
        <div className="h-[450px] flex items-center justify-center text-slate-400">
          No Machine Data Available
        </div>
      ) : (
        <div className="overflow-y-auto">
          <ResponsiveContainer width="100%" height={chartHeight}>
            <BarChart
              layout="vertical"
              data={chartData}
              margin={{
                top: 10,
                right: 40,
                left: 40,
                bottom: 10,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

              <XAxis
                type="number"
                tick={{
                  fontSize: 12,
                  fill: "#475569",
                }}
              />

              <YAxis
                type="category"
                dataKey="machine"
                width={130}
                tick={{
                  fontSize: 12,
                  fill: "#475569",
                }}
              />

              <Tooltip
                cursor={{
                  fill: "rgba(16,185,129,0.08)",
                }}
                contentStyle={{
                  border: "1px solid #e2e8f0",
                  background: "#ffffff",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
              />

              <Bar
                dataKey="qty"
                fill="#10b981"
                name="Reject Qty"
                animationDuration={1200}
              >
                <LabelList
                  dataKey="qty"
                  position="right"
                  fontSize={11}
                  fill="#1e293b"
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default MachineWiseChart;
