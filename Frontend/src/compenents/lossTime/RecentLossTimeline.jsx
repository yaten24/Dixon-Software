import React from "react";
import {
  FaClock,
  FaCogs,
  FaIndustry,
  FaExclamationTriangle,
  FaUser,
  FaBoxOpen,
} from "react-icons/fa";

const RecentLossTimeline = ({ data }) => {
  return (
    <div className="bg-white border border-gray-200 border-l-4 border-l-blue-600 shadow-sm">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-700">
            Recent Loss Events
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Latest machine downtime activities
          </p>
        </div>

        <span className="text-xs font-medium text-blue-600">
          {data.length} Events
        </span>
      </div>

      {/* Timeline */}

      <div className="p-5 space-y-5">
        {data.map((item, index) => (
          <div key={item.id} className="flex gap-4">
            {/* Timeline */}

            <div className="flex flex-col items-center">
              <div className="h-10 w-10 rounded-full bg-red-500 flex items-center justify-center shadow-md">
                <FaExclamationTriangle className="text-white text-sm" />
              </div>

              {index !== data.length - 1 && (
                <div className="w-0.5 flex-1 bg-gray-300 mt-2"></div>
              )}
            </div>

            {/* Card */}

            <div className="flex-1 border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300">
              {/* Top */}

              <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
                <div>
                  <h3 className="font-semibold text-gray-800">{item.reason}</h3>

                  <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                </div>

                <span className="bg-red-100 text-red-600 text-xs font-semibold px-3 py-1">
                  {item.lossMinutes} min
                </span>
              </div>

              {/* Body */}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 text-sm">
                <div className="flex items-center gap-2">
                  <FaIndustry className="text-blue-600" />

                  <span>{item.hall}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaCogs className="text-green-600" />

                  <span>{item.machine}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaClock className="text-orange-600" />

                  <span>
                    {item.startTime} - {item.endTime}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <FaUser className="text-purple-600" />

                  <span>{item.operator}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaBoxOpen className="text-indigo-600" />

                  <span>{item.part}</span>
                </div>

                <div>
                  <span className="text-gray-500 text-xs uppercase">Shift</span>

                  <p className="font-semibold text-gray-700 mt-1">
                    {item.shift}
                  </p>
                </div>

                <div>
                  <span className="text-gray-500 text-xs uppercase">
                    Production Loss
                  </span>

                  <p className="font-bold text-orange-600 mt-1">
                    {item.productionLoss}
                  </p>
                </div>

                <div>
                  <span className="text-gray-500 text-xs uppercase">
                    Status
                  </span>

                  <span className="inline-flex mt-1 bg-green-100 text-green-700 text-xs font-semibold px-2 py-1">
                    Resolved
                  </span>
                </div>
              </div>

              {/* Remarks */}

              {item.remarks && (
                <div className="border-t border-gray-200 bg-white px-4 py-3">
                  <p className="text-xs text-gray-500 uppercase mb-1">
                    Remarks
                  </p>

                  <p className="text-sm text-gray-700">{item.remarks}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}

      <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 px-5 py-3">
        <span className="text-xs text-gray-500">
          Showing latest downtime events
        </span>

        <span className="text-xs font-medium text-blue-600">
          Loss Time Timeline
        </span>
      </div>
    </div>
  );
};

export default RecentLossTimeline;
