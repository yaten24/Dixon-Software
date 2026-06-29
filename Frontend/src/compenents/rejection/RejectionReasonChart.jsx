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

const ALL_REJECTION_REASONS = [
  "Short Moulding",
  "Silver Mark",
  "Black Spot",
  "Colour Change",
  "Colour Variation",
  "Warpage",
  "Flow Mark",
  "Cut Mark",
  "Shrinkage",
  "Missing",
  "Burn Mark",
  "Weld Mark",
  "Other",
];

const RejectionReasonChart = ({
  data = [],
}) => {
  const chartData = useMemo(() => {
    const reasonMap = {};

    ALL_REJECTION_REASONS.forEach(
      (reason) => {
        reasonMap[reason] = {
          reason,
          qty: 0,
        };
      }
    );

    data.forEach((item) => {
      const qty =
        Number(
          item.qty ||
            item.rejectQty ||
            0
        );

      if (
        reasonMap[item.reason]
      ) {
        reasonMap[item.reason].qty +=
          qty;
      }
    });

    return Object.values(
      reasonMap
    ).sort(
      (a, b) => b.qty - a.qty
    );
  }, [data]);

  const totalRejectQty =
    chartData.reduce(
      (sum, item) =>
        sum + item.qty,
      0
    );

  const highestReason =
    chartData.length > 0
      ? chartData[0]
      : null;

  return (
    <div className="bg-white border border-slate-200 p-5">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5 pb-4 border-b border-slate-200">

        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Rejection Reason Analysis
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            Quality Defect Distribution by Rejection Reason
          </p>
        </div>

        <div className="flex gap-8">

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Total Rejection
            </p>

            <p className="text-2xl font-bold text-red-600">
              {totalRejectQty}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Top Reason
            </p>

            <p className="text-sm font-semibold text-slate-800">
              {highestReason?.reason ||
                "N/A"}
            </p>
          </div>

        </div>

      </div>

      {/* Empty State */}

      {chartData.every(
        (item) => item.qty === 0
      ) ? (
        <div className="h-[420px] flex items-center justify-center text-slate-400">
          No Rejection Data Available
        </div>
      ) : (
        <ResponsiveContainer
          width="100%"
          height={420}
        >
          <BarChart
            data={chartData}
            margin={{
              top: 30,
              right: 20,
              left: 0,
              bottom: 60,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="reason"
              angle={-25}
              textAnchor="end"
              height={90}
              tick={{
                fontSize: 11,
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
                  "rgba(239,68,68,0.08)",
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
              name="Reject Qty"
              fill="#dc2626"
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

      {/* Footer */}

      <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap gap-3">

        {ALL_REJECTION_REASONS.map(
          (reason) => (
            <span
              key={reason}
              className="
                px-3
                py-1
                text-xs
                bg-slate-100
                text-slate-600
                border
                border-slate-200
              "
            >
              {reason}
            </span>
          )
        )}

      </div>

    </div>
  );
};

export default RejectionReasonChart;