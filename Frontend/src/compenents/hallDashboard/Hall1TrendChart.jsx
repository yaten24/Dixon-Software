import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  LabelList,
} from "recharts";

const data = [
  {
    day: "Mon",
    target: 4000,
    actual: 3900,
    achievement: ((3900 / 4000) * 100).toFixed(1),
  },
  {
    day: "Tue",
    target: 4000,
    actual: 3850,
    achievement: ((3850 / 4000) * 100).toFixed(1),
  },
  {
    day: "Wed",
    target: 4000,
    actual: 4020,
    achievement: ((4020 / 4000) * 100).toFixed(1),
  },
  {
    day: "Thu",
    target: 4000,
    actual: 3980,
    achievement: ((3980 / 4000) * 100).toFixed(1),
  },
  {
    day: "Fri",
    target: 4000,
    actual: 3950,
    achievement: ((3950 / 4000) * 100).toFixed(1),
  },
  {
    day: "Sat",
    target: 4500,
    actual: 4170,
    achievement: ((4170 / 4500) * 100).toFixed(1),
  },
];

const CustomTooltip = ({
  active,
  payload,
  label,
}) => {
  if (active && payload && payload.length) {
    const row = payload[0]?.payload;

    return (
      <div className="bg-white border border-slate-200 shadow-xl p-4 rounded-lg min-w-[180px]">
        <h4 className="font-bold text-slate-800 mb-2">
          {label}
        </h4>

        <div className="space-y-1 text-sm">
          <p className="text-blue-600 font-semibold">
            Target :
            {" "}
            {row.target.toLocaleString()}
          </p>

          <p className="text-green-600 font-semibold">
            Actual :
            {" "}
            {row.actual.toLocaleString()}
          </p>

          <p className="text-orange-600 font-semibold">
            Achievement :
            {" "}
            {row.achievement}%
          </p>
        </div>
      </div>
    );
  }

  return null;
};

const Hall1TrendChart = () => {
  return (
    <div className="bg-white shadow-md p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Production Trend Analysis
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Weekly Target vs Actual Production
          </p>
        </div>

        <div className="mt-3 md:mt-0 px-4 py-2 bg-blue-100 text-blue-700 font-semibold text-sm">
          Hall-1
        </div>
      </div>

      <ResponsiveContainer
        width="100%"
        height={450}
      >
        <ComposedChart
          data={data}
          margin={{
            top: 40,
            right: 30,
            left: 20,
            bottom: 10,
          }}
        >
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="#e5e7eb"
          />

          <XAxis
            dataKey="day"
            tick={{
              fill: "#475569",
              fontSize: 13,
              fontWeight: 600,
            }}
          />

          <YAxis
            yAxisId="left"
            tickFormatter={(value) =>
              value.toLocaleString()
            }
            domain={[
              (dataMin) => dataMin - 300,
              (dataMax) => dataMax + 300,
            ]}
          />

          <YAxis
            yAxisId="right"
            orientation="right"
            domain={[90, 105]}
            tickFormatter={(value) =>
              `${value}%`
            }
          />

          <Tooltip
            content={<CustomTooltip />}
          />

          <Legend />

          {/* Target Bar */}
          <Bar
            yAxisId="left"
            dataKey="target"
            name="Target"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
            barSize={28}
          >
            <LabelList
              dataKey="target"
              position="top"
              formatter={(value) =>
                value.toLocaleString()
              }
              style={{
                fill: "#2563eb",
                fontWeight: 700,
                fontSize: 11,
              }}
            />
          </Bar>

          {/* Actual Bar */}
          <Bar
            yAxisId="left"
            dataKey="actual"
            name="Actual"
            fill="#22c55e"
            radius={[4, 4, 0, 0]}
            barSize={28}
          >
            <LabelList
              dataKey="actual"
              position="top"
              formatter={(value) =>
                value.toLocaleString()
              }
              style={{
                fill: "#15803d",
                fontWeight: 700,
                fontSize: 11,
              }}
            />
          </Bar>

          {/* Achievement Line */}
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="achievement"
            name="Achievement %"
            stroke="#f97316"
            strokeWidth={4}
            dot={{
              r: 6,
              fill: "#f97316",
            }}
            activeDot={{
              r: 8,
            }}
          >
            <LabelList
              dataKey="achievement"
              position="top"
              formatter={(value) =>
                `${value}%`
              }
              style={{
                fill: "#ea580c",
                fontWeight: 700,
                fontSize: 12,
              }}
            />
          </Line>
        </ComposedChart>
      </ResponsiveContainer>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-blue-50 p-4">
          <p className="text-sm text-slate-600">
            Total Target
          </p>

          <h3 className="text-2xl font-bold text-blue-700">
            {data
              .reduce(
                (sum, item) =>
                  sum + item.target,
                0
              )
              .toLocaleString()}
          </h3>
        </div>

        <div className="bg-green-50 p-4">
          <p className="text-sm text-slate-600">
            Total Actual
          </p>

          <h3 className="text-2xl font-bold text-green-700">
            {data
              .reduce(
                (sum, item) =>
                  sum + item.actual,
                0
              )
              .toLocaleString()}
          </h3>
        </div>

        <div className="bg-orange-50 p-4">
          <p className="text-sm text-slate-600">
            Overall Achievement
          </p>

          <h3 className="text-2xl font-bold text-orange-700">
            {(
              (data.reduce(
                (sum, item) =>
                  sum + item.actual,
                0
              ) /
                data.reduce(
                  (sum, item) =>
                    sum + item.target,
                  0
                )) *
              100
            ).toFixed(1)}
            %
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Hall1TrendChart;