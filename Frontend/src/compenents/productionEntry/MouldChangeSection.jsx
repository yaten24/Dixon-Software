import React from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";

const MouldChangeSection = ({
  showMouldSection,
  handleMouldToggle,
  formData,
  handleChange,
  children,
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

  return (

    <div className="mt-6">

      {/* CHECKBOX */}

      <label
        className="
        flex
        items-center
        gap-3
        cursor-pointer
        select-none
        "
      >

        <input
          type="checkbox"
          checked={showMouldSection}
          onChange={handleMouldToggle}
          className="
          h-5
          w-5
          accent-orange-600
          "
        />

        <span
          className="
          font-semibold
          text-orange-600
          "
        >
          Mould Change Entry
        </span>

      </label>

      <AnimatePresence>

        {showMouldSection && (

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
              duration: 0.3,
            }}
            className="
            overflow-hidden
            "
          >

            <div
              className="
              mt-5
              border
              border-orange-300
              bg-orange-50
              rounded-xl
              p-5
              "
            >

              <h3
                className="
                text-lg
                font-bold
                text-orange-700
                mb-5
                "
              >
                Mould Change Production Entry
              </h3>

              <div
                className="
                grid
                grid-cols-1
                md:grid-cols-2
                xl:grid-cols-3
                gap-4
                "
              >

                {/* PART NAME */}

                <div>

                  <label
                    className="
                    text-sm
                    font-medium
                    block
                    mb-2
                    "
                  >
                    Part Name
                  </label>

                  <input
                    type="text"
                    name="mouldPart"
                    value={formData.mouldPart}
                    onChange={handleChange}
                    className="
                    w-full
                    h-12
                    border
                    border-orange-300
                    rounded-lg
                    px-4
                    focus:ring-2
                    focus:ring-orange-400
                    outline-none
                    "
                  />

                </div>
                                {/* STANDARD CT */}

                <div>

                  <label
                    className="
                    text-sm
                    font-medium
                    block
                    mb-2
                    "
                  >
                    Standard CT
                  </label>

                  <input
                    type="number"
                    name="mouldStandardCycleTime"
                    value={
                      formData.mouldStandardCycleTime
                    }
                    onChange={
                      handleChange
                    }
                    {...numberInputProps}
                    className="
                    w-full
                    h-12
                    border
                    border-orange-300
                    rounded-lg
                    px-4

                    focus:ring-2
                    focus:ring-orange-400
                    outline-none

                    [appearance:textfield]
                    [&::-webkit-inner-spin-button]:appearance-none
                    [&::-webkit-outer-spin-button]:appearance-none
                    "
                  />

                </div>

                {/* ACTUAL CT */}

                <div>

                  <label
                    className="
                    text-sm
                    font-medium
                    block
                    mb-2
                    "
                  >
                    Actual CT
                  </label>

                  <input
                    type="number"
                    name="mouldActualCycleTime"
                    value={
                      formData.mouldActualCycleTime
                    }
                    onChange={
                      handleChange
                    }
                    {...numberInputProps}
                    className="
                    w-full
                    h-12
                    border
                    border-orange-300
                    rounded-lg
                    px-4

                    focus:ring-2
                    focus:ring-orange-400
                    outline-none

                    [appearance:textfield]
                    [&::-webkit-inner-spin-button]:appearance-none
                    [&::-webkit-outer-spin-button]:appearance-none
                    "
                  />

                </div>

                {/* TARGET */}

                <div>

                  <label
                    className="
                    text-sm
                    font-medium
                    block
                    mb-2
                    "
                  >
                    Target
                  </label>

                  <input
                    type="number"
                    name="mouldTarget"
                    value={
                      formData.mouldTarget
                    }
                    onChange={
                      handleChange
                    }
                    {...numberInputProps}
                    className="
                    w-full
                    h-12
                    border
                    border-blue-300
                    rounded-lg
                    px-4

                    focus:ring-2
                    focus:ring-blue-400
                    outline-none

                    [appearance:textfield]
                    [&::-webkit-inner-spin-button]:appearance-none
                    [&::-webkit-outer-spin-button]:appearance-none
                    "
                  />

                </div>

                {/* ACTUAL */}

                <div>

                  <label
                    className="
                    text-sm
                    font-medium
                    block
                    mb-2
                    "
                  >
                    Actual
                  </label>

                  <input
                    type="number"
                    name="mouldActual"
                    value={
                      formData.mouldActual
                    }
                    onChange={
                      handleChange
                    }
                    {...numberInputProps}
                    className="
                    w-full
                    h-12
                    border
                    border-green-300
                    rounded-lg
                    px-4

                    focus:ring-2
                    focus:ring-green-400
                    outline-none

                    [appearance:textfield]
                    [&::-webkit-inner-spin-button]:appearance-none
                    [&::-webkit-outer-spin-button]:appearance-none
                    "
                  />

                </div>

                {/* REJECT */}

                <div>

                  <label
                    className="
                    text-sm
                    font-medium
                    block
                    mb-2
                    "
                  >
                    Reject
                  </label>

                  <input
                    type="number"
                    name="mouldReject"
                    value={
                      formData.mouldReject
                    }
                    onChange={
                      handleChange
                    }
                    {...numberInputProps}
                    className="
                    w-full
                    h-12
                    border
                    border-red-300
                    rounded-lg
                    px-4

                    focus:ring-2
                    focus:ring-red-400
                    outline-none

                    [appearance:textfield]
                    [&::-webkit-inner-spin-button]:appearance-none
                    [&::-webkit-outer-spin-button]:appearance-none
                    "
                  />

                </div>

              </div>

              {/* CHILD COMPONENT */}

              <div className="mt-5">
                {children}
              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  );

};

export default MouldChangeSection;