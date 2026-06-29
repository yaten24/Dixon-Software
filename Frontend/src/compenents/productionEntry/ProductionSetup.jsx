import React from "react";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaIndustry,
  FaClock,
  FaLayerGroup,
  FaArrowRight,
} from "react-icons/fa";

const ProductionSetup = ({
  formData,
  handleChange,
  handleHallChange,
  handleShiftChange,
  shiftATimes,
  shiftBTimes,
  setSetupComplete,
}) => {
  const inputClass = `
    w-full
    h-11
    px-3
    text-sm
    bg-white
    border
    border-slate-300
    focus:outline-none
    focus:border-blue-500
    focus:ring-1
    focus:ring-blue-500
    transition-all
  `;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="
        max-w-6xl
        mx-auto
        bg-white
        border
        border-slate-200
        shadow-sm
        overflow-hidden
      "
    >
      {/* HEADER */}

      <div className="border-b border-slate-200 p-5">
        <h2 className="text-xl font-semibold text-slate-800">
          Production Setup
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Configure production details before starting entry.
        </p>
      </div>

      {/* FORM */}

      <div className="p-5">
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-4
          "
        >
          {/* DATE */}

          <div>
            <label
              className="
                flex
                items-center
                gap-2
                text-sm
                font-medium
                text-slate-700
                mb-2
              "
            >
              <FaCalendarAlt className="text-blue-600" />
              Production Date
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          {/* HALL */}

          <div>
            <label
              className="
                flex
                items-center
                gap-2
                text-sm
                font-medium
                text-slate-700
                mb-2
              "
            >
              <FaIndustry className="text-blue-600" />
              Hall
            </label>

            <select
              name="hall"
              value={formData.hall}
              onChange={handleHallChange}
              className={inputClass}
            >
              <option value="">
                Select Hall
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

              <option value="C-8">
                C-8
              </option>
            </select>
          </div>

          {/* SHIFT */}

          <div>
            <label
              className="
                flex
                items-center
                gap-2
                text-sm
                font-medium
                text-slate-700
                mb-2
              "
            >
              <FaLayerGroup className="text-blue-600" />
              Shift
            </label>

            <select
              name="shift"
              value={formData.shift}
              onChange={handleShiftChange}
              className={inputClass}
            >
              <option value="">
                Select Shift
              </option>

              <option value="A">
                Shift A
              </option>

              <option value="B">
                Shift B
              </option>
            </select>
          </div>

          {/* TIME SLOT */}

          <div>
            <label
              className="
                flex
                items-center
                gap-2
                text-sm
                font-medium
                text-slate-700
                mb-2
              "
            >
              <FaClock className="text-blue-600" />
              Time Slot
            </label>

            <select
              name="timeSlot"
              value={formData.timeSlot}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">
                Select Time Slot
              </option>

              {(formData.shift === "A"
                ? shiftATimes
                : shiftBTimes
              ).map((time) => (
                <option
                  key={time}
                  value={time}
                >
                  {time}
                </option>
              ))}
            </select>
          </div>
        </div>
                {/* SUMMARY */}

        <div
          className="
            mt-6
            border
            border-slate-200
            overflow-hidden
          "
        >
          <div
            className="
              bg-slate-50
              px-4
              py-3
              border-b
              border-slate-200
            "
          >
            <h3
              className="
                text-sm
                font-semibold
                text-slate-700
              "
            >
              Selected Configuration
            </h3>
          </div>

          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-4
            "
          >
            <div className="p-4 border-r border-slate-200">
              <p className="text-xs text-slate-500">
                Hall
              </p>

              <p className="font-medium text-slate-800 mt-1">
                {formData.hall || "-"}
              </p>
            </div>

            <div className="p-4 border-r border-slate-200">
              <p className="text-xs text-slate-500">
                Shift
              </p>

              <p className="font-medium text-slate-800 mt-1">
                {formData.shift || "-"}
              </p>
            </div>

            <div className="p-4 border-r border-slate-200">
              <p className="text-xs text-slate-500">
                Time Slot
              </p>

              <p className="font-medium text-slate-800 mt-1">
                {formData.timeSlot || "-"}
              </p>
            </div>

            <div className="p-4">
              <p className="text-xs text-slate-500">
                Date
              </p>

              <p className="font-medium text-slate-800 mt-1">
                {formData.date || "-"}
              </p>
            </div>
          </div>
        </div>

        {/* ACTION */}

        <div className="flex justify-end mt-6">
          <button
            onClick={() =>
              setSetupComplete(true)
            }
            disabled={
              !formData.date ||
              !formData.hall ||
              !formData.shift ||
              !formData.timeSlot
            }
            className="
              h-11
              px-6
              bg-blue-600
              hover:bg-blue-700
              text-white
              text-sm
              font-medium
              transition-colors
              disabled:bg-slate-400
              disabled:cursor-not-allowed
              flex
              items-center
              gap-2
            "
          >
            Continue

            <FaArrowRight />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductionSetup;