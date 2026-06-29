import React, { useRef } from "react";
import { FaFilter, FaUndo } from "react-icons/fa";

const LossFilters = ({
  fromDate,
  toDate,
  selectedHall,
  selectedMachine,
  selectedShift,
  selectedReason,

  halls,
  machines,
  reasons,

  onFromDateChange,
  onToDateChange,
  onHallChange,
  onMachineChange,
  onShiftChange,
  onReasonChange,

  onApply,
  onReset,
}) => {
  const fromDateRef = useRef(null);
  const toDateRef = useRef(null);

  const openPicker = (ref) => {
    if (ref.current?.showPicker) {
      ref.current.showPicker();
    } else {
      ref.current?.focus();
    }
  };

  return (
    <div className="bg-white border border-gray-200 border-l-4 border-l-blue-600 shadow-sm p-3 mb-4">

      {/* Header */}

      <div className="flex items-center gap-2 mb-3">

        <FaFilter className="text-blue-600 text-sm" />

        <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
          Loss Time Filters
        </h2>

      </div>

      {/* Filters */}

      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-3">

        {/* From Date */}

        <div
          className="cursor-pointer"
          onClick={() => openPicker(fromDateRef)}
        >
          <label className="block text-[11px] font-medium text-gray-500 mb-1 uppercase cursor-pointer">
            From
          </label>

          <input
            ref={fromDateRef}
            type="date"
            value={fromDate}
            onChange={(e) =>
              onFromDateChange(e.target.value)
            }
            className="w-full border border-gray-300 bg-white px-2 py-1.5 text-xs cursor-pointer focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* To Date */}

        <div
          className="cursor-pointer"
          onClick={() => openPicker(toDateRef)}
        >
          <label className="block text-[11px] font-medium text-gray-500 mb-1 uppercase cursor-pointer">
            To
          </label>

          <input
            ref={toDateRef}
            type="date"
            value={toDate}
            onChange={(e) =>
              onToDateChange(e.target.value)
            }
            className="w-full border border-gray-300 bg-white px-2 py-1.5 text-xs cursor-pointer focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* Hall */}

        <div>

          <label className="block text-[11px] font-medium text-gray-500 mb-1 uppercase">
            Hall
          </label>

          <select
            value={selectedHall}
            onChange={(e) =>
              onHallChange(e.target.value)
            }
            className="w-full border border-gray-300 bg-white px-2 py-1.5 text-xs focus:outline-none focus:border-blue-600"
          >
            <option value="">All</option>

            {halls.map((hall) => (
              <option
                key={hall}
                value={hall}
              >
                {hall}
              </option>
            ))}
          </select>

        </div>

        {/* Machine */}

        <div>

          <label className="block text-[11px] font-medium text-gray-500 mb-1 uppercase">
            Machine
          </label>

          <select
            value={selectedMachine}
            onChange={(e) =>
              onMachineChange(e.target.value)
            }
            className="w-full border border-gray-300 bg-white px-2 py-1.5 text-xs focus:outline-none focus:border-blue-600"
          >
            <option value="">All</option>

            {machines.map((machine) => (
              <option
                key={machine}
                value={machine}
              >
                {machine}
              </option>
            ))}
          </select>

        </div>

        {/* Shift */}

        <div>

          <label className="block text-[11px] font-medium text-gray-500 mb-1 uppercase">
            Shift
          </label>

          <select
            value={selectedShift}
            onChange={(e) =>
              onShiftChange(e.target.value)
            }
            className="w-full border border-gray-300 bg-white px-2 py-1.5 text-xs focus:outline-none focus:border-blue-600"
          >
            <option value="">All</option>
            <option value="A">Shift A</option>
            <option value="B">Shift B</option>
            <option value="C">Shift C</option>
          </select>

        </div>

        {/* Reason */}

        <div>

          <label className="block text-[11px] font-medium text-gray-500 mb-1 uppercase">
            Reason
          </label>

          <select
            value={selectedReason}
            onChange={(e) =>
              onReasonChange(e.target.value)
            }
            className="w-full border border-gray-300 bg-white px-2 py-1.5 text-xs focus:outline-none focus:border-blue-600"
          >
            <option value="">All</option>

            {reasons.map((reason) => (
              <option
                key={reason}
                value={reason}
              >
                {reason}
              </option>
            ))}
          </select>

        </div>

        {/* Apply */}

        <div className="flex items-end">

          <button
            onClick={onApply}
            className="w-full border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-1.5 text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200"
          >
            <FaFilter size={12} />
            Apply
          </button>

        </div>

        {/* Reset */}

        <div className="flex items-end">

          <button
            onClick={onReset}
            className="w-full border border-gray-500 text-gray-600 hover:bg-gray-600 hover:text-white py-1.5 text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200"
          >
            <FaUndo size={12} />
            Reset
          </button>

        </div>

      </div>

    </div>
  );
};

export default LossFilters;