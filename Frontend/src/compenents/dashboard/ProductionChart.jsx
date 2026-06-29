import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LabelList } from "recharts";
import { HiOutlineCube } from "react-icons/hi2";

const productionData = [
  {
    hall: "Hall-1",
    target: 12000,
    actual: 11450,
    rejection: 220,
  },
  {
    hall: "Hall-2",
    target: 9500,
    actual: 9100,
    rejection: 180,
  },
  {
    hall: "Hall-3",
    target: 15000,
    actual: 14600,
    rejection: 260,
  },
  {
    hall: "Hall-4",
    target: 18500,
    actual: 17950,
    rejection: 340,
  },
  {
    hall: "C-8",
    target: 8200,
    actual: 7900,
    rejection: 120,
  },
];

const ProductionChart = () => {
  const totalTarget = productionData.reduce((sum, item) => sum + item.target, 0);

  const totalActual = productionData.reduce((sum, item) => sum + item.actual, 0);

  const totalReject = productionData.reduce((sum, item) => sum + item.rejection, 0);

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
              bg-blue-100
              flex
              items-center
              justify-center
            ">
            <HiOutlineCube
              className="
                text-blue-600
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
              Production Overview
            </h3>

            <p
              className="
                text-xs
                text-slate-500
              ">
              Target vs Actual vs Rejection
            </p>
          </div>
        </div>

        <div
          className="
            text-xs
            bg-blue-50
            text-blue-700
            px-3
            py-1
            font-medium
          ">
          Today
        </div>
      </div>

      {/* Chart */}

      <div
        className="
          flex-1
          px-3
          pt-2
        ">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={productionData}
            margin={{
              top: 15,
              right: 10,
              left: -20,
              bottom: 0,
            }}>
            <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#e2e8f0" />

            <XAxis
              dataKey="hall"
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
                fill: "#f8fafc",
              }}
              contentStyle={{
                border: "none",
                borderRadius: 10,
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              }}
            />

            <Legend
              wrapperStyle={{
                fontSize: 11,
              }}
            />
            {/* ================= TARGET ================= */}

            <Bar dataKey="target" name="Target" fill="#2563eb" maxBarSize={38}>
              <LabelList
                dataKey="target"
                position="top"
                formatter={(value) => `${(value / 1000).toFixed(0)}k`}
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  fill: "#64748b",
                }}
              />
            </Bar>

            {/* ================= ACTUAL ================= */}

            <Bar dataKey="actual" name="Actual" fill="#16a34a" maxBarSize={38}>
              <LabelList
                dataKey="actual"
                position="top"
                formatter={(value) => `${(value / 1000).toFixed(0)}k`}
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  fill: "#64748b",
                }}
              />
            </Bar>

            {/* ================= REJECTION ================= */}

            <Bar dataKey="rejection" name="Reject" fill="#dc2626" maxBarSize={38}>
              <LabelList
                dataKey="rejection"
                position="top"
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  fill: "#94a3b8",
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {/* ================= SUMMARY ================= */}

      <div
        className="
          grid
          grid-cols-3
          gap-2
          px-3
          py-3
          bg-slate-50
          border-t
          border-slate-100
        ">
        {/* Target */}

        <div
          className="
            bg-white
            px-3
            py-2
            shadow-sm
          ">
          <p
            className="
              text-[10px]
              uppercase
              tracking-wide
              text-slate-500
            ">
            Target
          </p>

          <h4
            className="
              mt-1
              text-lg
              font-bold
              text-blue-600
            ">
            {(totalTarget / 1000).toFixed(1)}k
          </h4>
        </div>

        {/* Actual */}

        <div
          className="
            bg-white
            px-3
            py-2
            shadow-sm
          ">
          <p
            className="
              text-[10px]
              uppercase
              tracking-wide
              text-slate-500
            ">
            Actual
          </p>

          <h4
            className="
              mt-1
              text-lg
              font-bold
              text-green-600
            ">
            {(totalActual / 1000).toFixed(1)}k
          </h4>
        </div>

        {/* Reject */}

        <div
          className="
            bg-white
            px-3
            py-2
            shadow-sm
          ">
          <p
            className="
              text-[10px]
              uppercase
              tracking-wide
              text-slate-500
            ">
            Reject
          </p>

          <h4
            className="
              mt-1
              text-lg
              font-bold
              text-red-600
            ">
            {totalReject}
          </h4>
        </div>
      </div>
    </div>
  );
};

export default ProductionChart;
