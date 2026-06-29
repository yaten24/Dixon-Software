import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

import { HiOutlineClock } from "react-icons/hi2";

const lossTimeData = [
  { reason: "Machine Breakdown", minutes: 180 },
  { reason: "Mould Change", minutes: 145 },
  { reason: "Material Waiting", minutes: 110 },
  { reason: "Operator Waiting", minutes: 90 },
  { reason: "Quality Check", minutes: 75 },
  { reason: "Power Failure", minutes: 55 },
  { reason: "Machine Setting", minutes: 40 },
  { reason: "Tool Cleaning", minutes: 30 },
];

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626", "#8b5cf6", "#06b6d4", "#ec4899", "#14b8a6"];

const LossTimeAnalysis = () => {
  const totalLoss = lossTimeData.reduce((sum, item) => sum + item.minutes, 0);

  const topReason = lossTimeData.reduce((a, b) => (a.minutes > b.minutes ? a : b));

  const lossPercentage = ((totalLoss / 1440) * 100).toFixed(1);

  return (
    <div
      className="
    bg-white
    h-full
    min-h-[320px]
    flex
    flex-col
    overflow-hidden
  ">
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
        ">
        <div className="flex items-center gap-3">
          <div
            className="
              h-10
              w-10
              bg-orange-100
              flex
              items-center
              justify-center
            ">
            <HiOutlineClock
              className="
                text-orange-600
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
              ">
              Loss Time Overview
            </h3>

            <p
              className="
                text-xs
                text-slate-500
              ">
              Downtime Reason Analysis
            </p>
          </div>
        </div>

        <div
          className="
            text-xs
            bg-orange-50
            text-orange-600
            px-3
            py-1
            font-medium
          ">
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
          ">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={lossTimeData} dataKey="minutes" nameKey="reason" cx="50%" cy="50%" innerRadius={52} outerRadius={78} paddingAngle={2} strokeWidth={0}>
                {lossTimeData.map((item, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) => [`${value} Min`, "Loss Time"]}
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
                  fontWeight: 600,
                  fill: "#64748b",
                }}>
                Total
              </text>

              <text
                x="50%"
                y="55%"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  fill: "#0f172a",
                }}>
                {totalLoss}
              </text>

              <text
                x="50%"
                y="65%"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  fontSize: 10,
                  fill: "#94a3b8",
                }}>
                Minutes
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
          ">
          {/* Top Loss Reasons */}

          <div>
            <div className="flex items-center justify-between mb-3">
              <h4
                className="
                  text-sm
                  font-semibold
                  text-slate-800
                ">
                Top Loss Reasons
              </h4>

              <span
                className="
                  text-[11px]
                  text-slate-400
                  font-medium
                ">
                Top 5
              </span>
            </div>

            <div className="space-y-2">
              {[...lossTimeData]
                .sort((a, b) => b.minutes - a.minutes)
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
                    ">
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
                        ">
                        {item.reason}
                      </span>
                    </div>

                    <span
                      className="
                        text-xs
                        font-semibold
                        text-slate-800
                      ">
                      {item.minutes}m
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* KPI Cards */}

          <div className="grid grid-cols-2 gap-2 mt-3">
            {/* Highest Loss */}

            <div
              className="
                bg-orange-50
                px-3
                py-2
              ">
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-wide
                  text-slate-500
                ">
                Highest
              </p>

              <h5
                className="
                  mt-1
                  text-sm
                  font-bold
                  text-orange-600
                  truncate
                ">
                {topReason.reason}
              </h5>

              <p
                className="
                  text-[11px]
                  text-slate-500
                  mt-1
                ">
                {topReason.minutes} Min
              </p>
            </div>

            {/* Loss Percentage */}

            <div
              className="
                bg-red-50
                px-3
                py-2
              ">
              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-wide
                  text-slate-500
                ">
                Loss %
              </p>

              <h5
                className="
                  mt-1
                  text-xl
                  font-bold
                  text-red-600
                ">
                {lossPercentage}%
              </h5>

              <p
                className="
                  text-[11px]
                  text-slate-500
                  mt-1
                ">
                Per Day
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LossTimeAnalysis;
