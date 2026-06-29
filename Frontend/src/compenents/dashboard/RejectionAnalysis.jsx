import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

import { HiOutlineExclamationTriangle } from "react-icons/hi2";

const rejectionData = [
  { reason: "Short Shot", qty: 420 },
  { reason: "Flash", qty: 320 },
  { reason: "Sink Mark", qty: 210 },
  { reason: "Burn Mark", qty: 120 },
  { reason: "Weld Line", qty: 165 },
  { reason: "Warpage", qty: 140 },
  { reason: "Black Dot", qty: 95 },
  { reason: "Silver Mark", qty: 80 },
  { reason: "Flow Mark", qty: 70 },
  { reason: "Crack", qty: 60 },
];

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#14b8a6",
  "#84cc16",
  "#f97316",
];

const RejectionAnalysis = () => {
  const totalReject = rejectionData.reduce((sum, item) => sum + item.qty, 0);

  const topReason = rejectionData.reduce((a, b) => (a.qty > b.qty ? a : b));

  const rejectionRate = ((totalReject / 65000) * 100).toFixed(2);

  return (
    <div
      className="
    bg-white
    h-full
    flex
    flex-col
    overflow-hidden
  "
    >
      {/* Header */}

      <div
        className="
          flex
          items-center
          justify-between
          px-4
          py-3
          border-b
          border-slate-100
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              h-10
              w-10
              bg-red-100
              flex
              items-center
              justify-center
            "
          >
            <HiOutlineExclamationTriangle
              className="
                text-red-600
                text-xl
              "
            />
          </div>

          <div>
            <h3
              className="
                text-base
                font-semibold
                text-slate-800
              "
            >
              Rejection Overview
            </h3>

            <p
              className="
                text-xs
                text-slate-500
              "
            >
              Reason Wise Rejection Analysis
            </p>
          </div>
        </div>

        <div
          className="
            text-xs
            bg-red-50
            text-red-600
            px-3
            py-1
            font-medium
          "
        >
          Today
        </div>
      </div>

      {/* Content */}

      <div className="flex flex-1 overflow-hidden">
        {/* ================= DONUT CHART ================= */}

        <div
          className="
            w-[45%]
            min-w-[220px]
            flex
            items-center
            justify-center
            px-2
          "
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={rejectionData}
                dataKey="qty"
                nameKey="reason"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={2}
                strokeWidth={0}
              >
                {rejectionData.map((item, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) => [`${value} Nos`, "Reject Qty"]}
                contentStyle={{
                  border: "none",
                  borderRadius: 12,
                  boxShadow: "0 10px 25px rgba(0,0,0,.08)",
                }}
              />

              {/* Center Text */}

              <text
                x="50%"
                y="44%"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: 11,
                  fill: "#64748b",
                  fontWeight: 600,
                }}
              >
                Total
              </text>

              <text
                x="50%"
                y="55%"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: 24,
                  fill: "#0f172a",
                  fontWeight: 700,
                }}
              >
                {totalReject}
              </text>

              <text
                x="50%"
                y="65%"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: 10,
                  fill: "#94a3b8",
                }}
              >
                Reject Qty
              </text>
            </PieChart>
          </ResponsiveContainer>
        </div>
        {/* ================= RIGHT PANEL ================= */}

        <div
          className="
            flex-1
            flex
            flex-col
            justify-between
            px-4
            py-3
          "
        >
          {/* Top Reasons */}

          <div>
            <div className="flex items-center justify-between mb-3">
              <h4
                className="
                  text-sm
                  font-semibold
                  text-slate-800
                "
              >
                Top Reasons
              </h4>

              <span
                className="
                  text-[11px]
                  text-slate-400
                  font-medium
                "
              >
                Top 5
              </span>
            </div>

            <div className="space-y-2">
              {[...rejectionData]
                .sort((a, b) => b.qty - a.qty)
                .slice(0, 5)
                .map((item, index) => (
                  <div
                    key={index}
                    className="
                      flex
                      items-center
                      justify-between
                      py-1
                      border-b
                      border-slate-100
                      last:border-0
                    "
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor: COLORS[index],
                        }}
                      />

                      <span
                        className="
                          text-xs
                          font-medium
                          text-slate-700
                        "
                      >
                        {item.reason}
                      </span>
                    </div>

                    <span
                      className="
                        text-xs
                        font-semibold
                        text-slate-800
                      "
                    >
                      {item.qty}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* KPI Cards */}

          <div className="grid grid-cols-2 gap-2 mt-3">
            {/* Highest */}

            <div
              className="
                bg-red-50
                px-3
                py-2
              "
            >
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-wide
                  text-slate-500
                "
              >
                Highest
              </p>

              <h5
                className="
                  mt-1
                  text-sm
                  font-bold
                  text-red-600
                  truncate
                "
              >
                {topReason.reason}
              </h5>

              <p
                className="
                  text-[11px]
                  text-slate-500
                  mt-1
                "
              >
                {topReason.qty} Nos
              </p>
            </div>

            {/* Reject % */}

            <div
              className="
                bg-orange-50
                px-3
                py-2
              "
            >
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-wide
                  text-slate-500
                "
              >
                Reject %
              </p>

              <h5
                className="
                  mt-1
                  text-xl
                  font-bold
                  text-orange-600
                "
              >
                {rejectionRate}%
              </h5>

              <p
                className="
                  text-[11px]
                  text-slate-500
                  mt-1
                "
              >
                Overall
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RejectionAnalysis;
