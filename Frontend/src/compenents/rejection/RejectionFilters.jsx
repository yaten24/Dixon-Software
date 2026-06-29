import React from "react";
import { FaFilter, FaTimes } from "react-icons/fa";
import DateRangeFilter from "../DateRangeFilter";

const rejectionReasons = [
  "All",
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

const RejectionFilters = ({
  selectedHall,
  setSelectedHall,

  selectedShift,
  setSelectedShift,

  selectedReason,
  setSelectedReason,

  fromDate,
  setFromDate,

  toDate,
  setToDate,
}) => {
  const handleReset = () => {
    setSelectedHall("All");
    setSelectedShift("All");
    setSelectedReason("All");

    setFromDate("");
    setToDate("");
  };

  const inputClass = `
    w-full
    h-12
    px-4
    bg-slate-50
    border
    border-slate-300
    text-sm
    text-slate-700
    outline-none
    transition-all
    duration-200
    focus:bg-white
    focus:border-blue-500
  `;

  return (
    <div className="bg-white border border-slate-200 p-5">

      {/* Header */}

      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200">

        <div className="w-10 h-10 bg-blue-100 flex items-center justify-center">
          <FaFilter className="text-blue-600" />
        </div>

        <div>
          <h3 className="font-semibold text-slate-800">
            Rejection Filters
          </h3>

          <p className="text-xs text-slate-500">
            Filter rejection data by hall, shift, reason and date range
          </p>
        </div>

      </div>

      {/* Filters */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-end">

        {/* Hall */}

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Hall
          </label>

          <select
            value={selectedHall}
            onChange={(e) =>
              setSelectedHall(e.target.value)
            }
            className={inputClass}
          >
            <option value="All">
              All Halls
            </option>

            <option value="Hall-1">
              Hall-1
            </option>

            <option value="Hall-2">
              Hall-2
            </option>

            <option value="Hall-3">
              Hall-3
            </option>

            <option value="Hall-4">
              Hall-4
            </option>
          </select>
        </div>

        {/* Shift */}

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Shift
          </label>

          <select
            value={selectedShift}
            onChange={(e) =>
              setSelectedShift(e.target.value)
            }
            className={inputClass}
          >
            <option value="All">
              All Shifts
            </option>

            <option value="A">
              Shift A
            </option>

            <option value="B">
              Shift B
            </option>

            <option value="C">
              Shift C
            </option>
          </select>
        </div>

        {/* Rejection Reason */}

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Rejection Reason
          </label>

          <select
            value={selectedReason}
            onChange={(e) =>
              setSelectedReason(
                e.target.value
              )
            }
            className={inputClass}
          >
            {rejectionReasons.map(
              (reason) => (
                <option
                  key={reason}
                  value={reason}
                >
                  {reason}
                </option>
              )
            )}
          </select>
        </div>

        {/* Date Range */}

        <DateRangeFilter
          fromDate={fromDate}
          toDate={toDate}
          setFromDate={setFromDate}
          setToDate={setToDate}
        />

        {/* Reset */}

        <div>
          <button
            onClick={handleReset}
            className="
              w-full
              h-12
              bg-red-500
              hover:bg-red-600
              text-white
              font-medium
              flex
              items-center
              justify-center
              gap-2
              transition-all
              duration-200
            "
          >
            <FaTimes />
            Reset Filters
          </button>
        </div>

      </div>

    </div>
  );
};

export default RejectionFilters;