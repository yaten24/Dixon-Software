import React from "react";
import {
  FaPlus,
  FaTrash,
} from "react-icons/fa";

const RejectBreakup = ({
  reject,
  rejectReasons,
  updateRejectReason,
  totalRejectQty,

  addCustomRejectReason,
  removeCustomRejectReason,
}) => {

  const numberInputProps = {

    onWheel: (e) => {
      e.target.blur();
    },

    onKeyDown: (e) => {

      if (
        e.key === "ArrowUp" ||
        e.key === "ArrowDown"
      ) {
        e.preventDefault();
      }

    },

  };

  if (Number(reject) <= 0) {
    return null;
  }

  return (

    <div
      className="
      mt-6
      border
      border-red-200
      bg-red-50
      rounded-xl
      p-5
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
            text-red-700
            "
          >
            Reject Breakup
          </h3>

          <p
            className="
            text-sm
            text-red-500
            mt-1
            "
          >
            Enter reject quantity against each rejection reason
          </p>

        </div>

        <button
          type="button"
          onClick={
            addCustomRejectReason
          }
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

      {/* REASON GRID */}

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3
        gap-4
        "
      >

        {rejectReasons.map(
          (
            item,
            index
          ) => (

            <div
              key={index}
              className="
              bg-white
              border
              border-red-200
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
                    placeholder="Enter Custom Reason"
                    onChange={(e) =>
                      updateRejectReason(
                        index,
                        "reason",
                        e.target.value
                      )
                    }
                    className="
                    flex-1
                    h-10
                    border
                    border-red-300
                    rounded-lg
                    px-3

                    focus:outline-none
                    focus:ring-2
                    focus:ring-red-400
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
                    onClick={() =>
                      removeCustomRejectReason(
                        index
                      )
                    }
                    className="
                    ml-2
                    h-10
                    w-10
                    bg-red-600
                    hover:bg-red-700
                    text-white
                    rounded-lg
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
                  updateRejectReason(
                    index,
                    "qty",
                    e.target.value
                  )
                }

                {...numberInputProps}

                className="
                w-full
                h-12
                border
                border-red-300
                rounded-lg
                px-4

                focus:outline-none
                focus:ring-2
                focus:ring-red-400
                focus:border-red-400

                transition-all
                duration-200

                [appearance:textfield]
                [&::-webkit-inner-spin-button]:appearance-none
                [&::-webkit-outer-spin-button]:appearance-none
                "
              />

            </div>

          )
        )}

      </div>

      {/* TOTAL REJECT */}

      <div
        className="
        flex
        justify-end
        mt-5
        "
      >

        <div
          className="
          bg-white
          border-2
          border-red-400
          rounded-xl
          px-5
          py-3
          font-bold
          text-red-600
          shadow-sm
          "
        >
          Total Reject :
          {" "}
          {totalRejectQty}
        </div>

      </div>

      {/* VALIDATION ERROR */}

      {Number(reject) > 0 &&
        Number(reject) !==
          Number(totalRejectQty) && (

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
          Reject Qty
          {" "}
          ({reject})
          {" "}
          and Total Reject Breakup
          {" "}
          ({totalRejectQty})
          {" "}
          must be equal.
        </div>

      )}

      {/* SUCCESS MESSAGE */}

      {Number(reject) > 0 &&
        Number(reject) ===
          Number(totalRejectQty) && (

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
          ✓ Reject Breakup Total Matched Successfully
        </div>

      )}

    </div>

  );

};

export default RejectBreakup;