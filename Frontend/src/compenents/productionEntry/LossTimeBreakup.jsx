import React from "react";
import { motion, AnimatePresence } from "framer-motion";

import { FaPlus, FaTrash } from "react-icons/fa";

const LossTimeBreakup = ({
  lossReasons,
  lossTimeReasonOptions,
  addLossReason,
  removeLossReason,
  updateLossReason,
  totalLossMinutes,
}) => {
  const numberInputProps = {
    onWheel: (e) => {
      e.target.blur();
    },

    onKeyDown: (e) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
      }
    },
  };

  return (
    <div
      className="
      mt-6
      border
      border-slate-300
      bg-white
      rounded-xl
      p-5
      shadow-sm
      "
    >
      {/* HEADER */}

      <div
        className="
        flex
        items-center
        justify-between
        mb-4
        "
      >
        <div>
          <h3
            className="
            text-lg
            font-bold
            text-slate-800
            "
          >
            Loss Time Breakup
          </h3>

          <p
            className="
            text-sm
            text-slate-500
            "
          >
            Enter loss time details
          </p>
        </div>

        <button
          type="button"
          onClick={addLossReason}
          className="
          h-10
          w-10
          rounded-lg
          bg-blue-600
          hover:bg-blue-700
          text-white
          flex
          items-center
          justify-center
          transition-all
          "
        >
          <FaPlus />
        </button>
      </div>

      {lossReasons.map((item, index) => (
        <div
          key={index}
          className="
            border
            border-slate-200
            rounded-xl
            p-4
            mb-3
            bg-slate-50
            "
        >
          <div
            className="
              flex
              gap-3
              "
          >
            <div
              className="
                flex-1
                "
            >
              <label
                className="
                  text-sm
                  font-medium
                  block
                  mb-2
                  "
              >
                Loss Time Reason
              </label>

              <select
                value={item.reason}
                onChange={(e) =>
                  updateLossReason(index, "reason", e.target.value)
                }
                className="
                  w-full
                  h-12
                  border
                  border-slate-300
                  rounded-lg
                  px-4

                  focus:outline-none
                  focus:ring-2
                  focus:ring-slate-400
                  focus:border-slate-400

                  transition-all
                  duration-200
                  "
              >
                <option value="">Select Reason</option>

                {lossTimeReasonOptions.map((reason) => (
                  <option key={reason} value={reason}>
                    {reason}
                  </option>
                ))}
              </select>
            </div>

            {lossReasons.length > 1 && (
              <button
                type="button"
                onClick={() => removeLossReason(index)}
                className="
                  mt-8
                  h-12
                  w-12
                  rounded-lg
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  flex
                  items-center
                  justify-center
                  "
              >
                <FaTrash />
              </button>
            )}
          </div>

          <AnimatePresence>
            {item.reason && (
              <motion.div
                initial={{
                  opacity: 0,
                  height: 0,
                }}
                animate={{ 
                  opacity: 1,
                  height: "auto",
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="
                  overflow-hidden
                  "
              >
                <div
                  className="
                    mt-4
                    "
                >
                  <label
                    className="
                      text-sm
                      font-medium
                      block
                      mb-2
                      "
                  >
                    Loss Time (Minutes)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={item.minutes}
                    placeholder="Enter Minutes"
                    onChange={(e) =>
                      updateLossReason(index, "minutes", e.target.value)
                    }
                    {...numberInputProps}
                    className="
                      w-full
                      h-12
                      border
                      border-slate-300
                      rounded-lg
                      px-4

                      focus:outline-none
                      focus:ring-2
                      focus:ring-slate-400
                      focus:border-slate-400

                      transition-all
                      duration-200

                      [appearance:textfield]
                      [&::-webkit-inner-spin-button]:appearance-none
                      [&::-webkit-outer-spin-button]:appearance-none
                      "
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}

      {/* TOTAL LOSS */}

      <div
        className="
        flex
        justify-end
        mt-4
        "
      >
        <div
          className="
          bg-slate-50
          border-2
          border-slate-300
          rounded-xl
          px-5
          py-3
          font-bold
          text-slate-700
          shadow-sm
          "
        >
          Total Loss : {totalLossMinutes} Min
        </div>
      </div>
    </div>
  );
};

export default LossTimeBreakup;
