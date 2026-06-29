import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import { HiOutlineChartBar } from "react-icons/hi2";

const trendData = [
  { day: "Mon", rejection: 180, lossTime: 35 },
  { day: "Tue", rejection: 240, lossTime: 42 },
  { day: "Wed", rejection: 150, lossTime: 28 },
  { day: "Thu", rejection: 130, lossTime: 22 },
  { day: "Fri", rejection: 210, lossTime: 48 },
  { day: "Sat", rejection: 140, lossTime: 25 },
];

const RejectionLossTrend = () => {
  const totalReject = trendData.reduce((sum, item) => sum + item.rejection, 0);

  const totalLoss = trendData.reduce((sum, item) => sum + item.lossTime, 0);

  const avgReject = Math.round(totalReject / trendData.length);

  const avgLoss = Math.round(totalLoss / trendData.length);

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
              bg-violet-100
              flex
              items-center
              justify-center
            "
          >
            <HiOutlineChartBar
              className="
                text-violet-600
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
              Rejection & Loss Trend
            </h3>

            <p
              className="
                text-xs
                text-slate-500
              "
            >
              Last 6 Days Performance
            </p>
          </div>
        </div>

        <div
          className="
            bg-violet-50
            px-3
            py-2
            text-center
          "
        >
          <p className="text-[10px] text-slate-500">Days</p>

          <h4 className="font-bold text-violet-600">{trendData.length}</h4>
        </div>
      </div>

      {/* KPI */}

      <div
        className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-2
          px-3
          py-3
        "
      >
        {/* ================= TOTAL REJECTION ================= */}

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
            Reject
          </p>

          <h4
            className="
              mt-1
              text-xl
              font-bold
              text-red-600
            "
          >
            {totalReject}
          </h4>

          <p
            className="
              text-[11px]
              text-slate-500
            "
          >
            Total Qty
          </p>
        </div>

        {/* ================= TOTAL LOSS ================= */}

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
            Loss
          </p>

          <h4
            className="
              mt-1
              text-xl
              font-bold
              text-orange-600
            "
          >
            {totalLoss}m
          </h4>

          <p
            className="
              text-[11px]
              text-slate-500
            "
          >
            Minutes
          </p>
        </div>

        {/* ================= AVG REJECTION ================= */}

        <div
          className="
            bg-blue-50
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
            Avg Reject
          </p>

          <h4
            className="
              mt-1
              text-xl
              font-bold
              text-blue-600
            "
          >
            {avgReject}
          </h4>

          <p
            className="
              text-[11px]
              text-slate-500
            "
          >
            Per Day
          </p>
        </div>

        {/* ================= AVG LOSS ================= */}

        <div
          className="
            bg-green-50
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
            Avg Loss
          </p>

          <h4
            className="
              mt-1
              text-xl
              font-bold
              text-green-600
            "
          >
            {avgLoss}m
          </h4>

          <p
            className="
              text-[11px]
              text-slate-500
            "
          >
            Per Day
          </p>
        </div>
      </div>

      {/* ================= CHART ================= */}

      <div
        className="
          flex-1
          px-3
          pb-3
        "
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={trendData}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="2 2"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              tick={{
                fontSize: 11,
                fontWeight: 600,
              }}
            />

            <YAxis
              tick={{
                fontSize: 10,
              }}
            />

            <Tooltip
              cursor={{
                stroke: "#cbd5e1",
                strokeDasharray: "4 4",
              }}
              contentStyle={{
                border: "none",
                borderRadius: 10,
                boxShadow: "0 10px 25px rgba(0,0,0,.08)",
                fontSize: 12,
              }}
            />

            <Legend
              iconType="circle"
              iconSize={10}
              wrapperStyle={{
                fontSize: 11,
                paddingTop: 8,
              }}
            />
            {/* ================= REJECTION ================= */}

            <Line
              type="monotone"
              dataKey="rejection"
              name="Rejection Qty"
              stroke="#dc2626"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: "#dc2626",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: "#dc2626",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
            />

            {/* ================= LOSS TIME ================= */}

            <Line
              type="monotone"
              dataKey="lossTime"
              name="Loss Time (Min)"
              stroke="#ea580c"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: "#ea580c",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: "#ea580c",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RejectionLossTrend;
