import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LabelList,
} from "recharts";

const machineData = Array.from(
  { length: 30 },
  (_, index) => {
    const target =
      Math.floor(Math.random() * 300) + 1200;

    const actual =
      target -
      Math.floor(Math.random() * 150);

    const rejection =
      Math.floor(Math.random() * 40) + 5;

    const achievement = (
      (actual / target) *
      100
    ).toFixed(1);

    return {
      machine: `MC-${String(
        index + 1
      ).padStart(2, "0")}`,
      target,
      actual,
      rejection,
      achievement,
    };
  }
);

const CustomTooltip = ({
  active,
  payload,
}) => {
  if (
    active &&
    payload &&
    payload.length
  ) {
    const row = payload[0].payload;

    return (
      <div className="bg-white border border-slate-200 shadow-lg p-4">
        <h4 className="font-bold text-slate-800 mb-2">
          {row.machine}
        </h4>

        <div className="space-y-1 text-sm">
          <p className="text-blue-600 font-semibold">
            Target:{" "}
            {row.target.toLocaleString()}
          </p>

          <p className="text-green-600 font-semibold">
            Actual:{" "}
            {row.actual.toLocaleString()}
          </p>

          <p className="text-red-600 font-semibold">
            Rejection: {row.rejection}
          </p>

          <p className="text-orange-600 font-semibold">
            Achievement: {row.achievement}%
          </p>
        </div>
      </div>
    );
  }

  return null;
};
const Hall1MachineChart = () => {
  return (
    <div className="bg-white shadow-md p-5">
      {/* Header */}

      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Machine Performance Dashboard
          </h2>

          <p className="text-sm text-slate-500">
            Target vs Actual vs Rejection
          </p>
        </div>

        <div className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-semibold">
          Hall-1
        </div>
      </div>

      {/* Chart */}

      <div className="border border-slate-200 p-4">
        <ResponsiveContainer
          width="100%"
          height={600}
        >
          <BarChart
            data={machineData}
            margin={{
              top: 50,
              right: 20,
              left: 10,
              bottom: 20,
            }}
            barGap={2}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              vertical={false}
            />

            <XAxis
              dataKey="machine"
              tick={{
                fontSize: 11,
                fontWeight: 600,
              }}
            />

            <YAxis
              tick={{
                fontSize: 11,
              }}
            />

            <Tooltip
              content={<CustomTooltip />}
            />

            <Legend />

            {/* Target */}

            <Bar
              dataKey="target"
              fill="#2563eb"
              name="Target"
              radius={[0, 0, 0, 0]}
              barSize={12}
            >
              <LabelList
                dataKey="target"
                position="top"
                fontSize={9}
              />
            </Bar>

            {/* Actual */}

            <Bar
              dataKey="actual"
              fill="#16a34a"
              name="Actual"
              radius={[0, 0, 0, 0]}
              barSize={12}
            >
              <LabelList
                dataKey="actual"
                position="top"
                fontSize={9}
              />
            </Bar>

            {/* Rejection */}

            <Bar
              dataKey="rejection"
              fill="#dc2626"
              name="Reject"
              radius={[0, 0, 0, 0]}
              barSize={12}
            >
              <LabelList
                dataKey="rejection"
                position="top"
                fontSize={9}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Hall1MachineChart;