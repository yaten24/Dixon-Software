import React from "react";
import { FaPlus, FaTrash } from "react-icons/fa";

const MouldRejectBreakup = ({
  mouldReject,
  mouldRejectReasons = [],

  addCustomMouldRejectReason,
  removeCustomMouldRejectReason,

  updateMouldRejectReason,

  totalMouldRejectQty,
}) => {
  if (Number(mouldReject) <= 0) {
    return null;
  }

  return (
    <div
      className="
      border
      border-orange-200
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
        mb-5
        "
      >
        <div>
          <h3
            className="
            text-lg
            font-bold
            text-orange-700
            "
          >
            Mould Reject Breakup
          </h3>

          <p
            className="
            text-sm
            text-orange-500
            "
          >
            Enter mould reject quantity against each reason
          </p>
        </div>

        <button
          type="button"
          onClick={addCustomMouldRejectReason}
          className="
          px-4
          h-10
          bg-blue-600
          hover:bg-blue-700
          text-white
          rounded-lg
          flex
          items-center
          gap-2
          transition-all
          "
        >
          <FaPlus />
          Custom Reason
        </button>
      </div>

      {/* REASONS */}

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3
        gap-4
        "
      >
        {mouldRejectReasons.map((item, index) => (
          <div
            key={index}
            className="
              bg-gradient-to-br
              from-orange-50
              to-white
              border
              border-orange-200
              rounded-xl
              p-4
              shadow-sm
              hover:shadow-md
              transition-all
              duration-300
              "
          >
            <div
              className="
                flex
                items-center
                justify-between
                mb-3
                "
            >
              {item.custom ? (
                <input
                  type="text"
                  value={item.reason}
                  placeholder="Custom Reject Reason"
                  onChange={(e) =>
                    updateMouldRejectReason(index, "reason", e.target.value)
                  }
                  className="
                    flex-1
                    h-10
                    border
                    border-orange-300
                    rounded-lg
                    px-3

                    focus:outline-none
                    focus:ring-2
                    focus:ring-orange-400
                    focus:border-orange-400

                    transition-all
                    duration-200
                    "
                />
              ) : (
                <label
                  className="
                    text-sm
                    font-semibold
                    text-slate-700
                    "
                >
                  {item.reason}
                </label>
              )}

              {item.custom && (
                <button
                  type="button"
                  onClick={() => removeCustomMouldRejectReason(index)}
                  className="
                    ml-2
                    h-10
                    w-10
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

            <input
              type="number"
              min="0"
              step="1"
              value={item.qty}
              placeholder="Enter Qty"
              onChange={(e) =>
                updateMouldRejectReason(index, "qty", e.target.value)
              }
              onWheel={(e) => e.target.blur()}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                  e.preventDefault();
                }
              }}
              className="
                w-full
                h-12
                border
                border-orange-300
                rounded-lg
                px-4

                bg-white

                focus:outline-none
                focus:ring-2
                focus:ring-orange-400
                focus:border-orange-400

                transition-all
                duration-200

                [appearance:textfield]
                [&::-webkit-outer-spin-button]:appearance-none
                [&::-webkit-inner-spin-button]:appearance-none
                "
            />
          </div>
        ))}
      </div>
      {/* TOTAL */}

      <div
        className="
        flex
        justify-end
        mt-5
        "
      >
        <div
          className="
          bg-orange-50
          border-2
          border-orange-400
          rounded-xl
          px-5
          py-3
          font-bold
          text-orange-700
          shadow-sm
          "
        >
          Total Mould Reject : {totalMouldRejectQty}
        </div>
      </div>

      {/* VALIDATION */}

      {Number(mouldReject) > 0 &&
        Number(mouldReject) !== Number(totalMouldRejectQty) && (
          <div
            className="
          mt-4
          p-4
          rounded-xl
          border
          border-red-300
          bg-red-100
          text-red-700
          font-medium
          "
          >
            Mould Reject Qty ({mouldReject}) and Total Mould Reject Breakup (
            {totalMouldRejectQty}) must be equal.
          </div>
        )}

      {/* SUCCESS */}

      {Number(mouldReject) > 0 &&
        Number(mouldReject) === Number(totalMouldRejectQty) && (
          <div
            className="
          mt-4
          p-4
          rounded-xl
          border
          border-green-300
          bg-green-100
          text-green-700
          font-medium
          "
          >
            ✓ Mould Reject Breakup Total Matched Successfully
          </div>
        )}
    </div>
  );
};

export default MouldRejectBreakup;
