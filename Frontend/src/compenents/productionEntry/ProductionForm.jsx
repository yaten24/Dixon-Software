import React from "react";
import { motion } from "framer-motion";

const ProductionForm = ({
  formData,
  handleChange,
  efficiency,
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

    <motion.div
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
      bg-white
      border
      border-slate-300
      shadow-sm
      p-2
      "
    >

      <h2
        className="
        text-xl
        font-bold
        text-slate-800
        mb-1
        "
      >
        Production Entry
      </h2>

      {/* ROW 1 */}

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-4
        "
      >

        {/* OPERATOR ID */}

        <div>

          <label className="text-sm font-medium block mb-2">
            Operator ID
          </label>

          <input
            type="text"
            name="operatorId"
            value={formData.operatorId}
            onChange={handleChange}
            className="
            w-full
            h-12
            border
            border-slate-300
            px-4
            focus:ring-2
            focus:ring-blue-500
            outline-none
            "
          />

        </div>

        {/* PART NAME */}

        <div>

          <label className="text-sm font-medium block mb-2">
            Part Name
          </label>

          <input
            type="text"
            name="part"
            value={formData.part}
            onChange={handleChange}
            className="
            w-full
            h-12
            border
            border-slate-300
            px-4
            focus:ring-2
            focus:ring-blue-500
            outline-none
            "
          />

        </div>

        {/* STANDARD CT */}

        <div>

          <label className="text-sm font-medium block mb-2">
            Standard CT
          </label>

          <input
            type="number"
            name="standardCycleTime"
            value={formData.standardCycleTime}
            onChange={handleChange}
            {...numberInputProps}
            className="
            w-full
            h-12
            border
            border-slate-300
            px-4
            focus:ring-2
            focus:ring-blue-500
            outline-none

            [appearance:textfield]
            [&::-webkit-inner-spin-button]:appearance-none
            [&::-webkit-outer-spin-button]:appearance-none
            "
          />

        </div>

        {/* ACTUAL CT */}

        <div>

          <label className="text-sm font-medium block mb-2">
            Actual CT
          </label>

          <input
            type="number"
            name="actualCycleTime"
            value={formData.actualCycleTime}
            onChange={handleChange}
            {...numberInputProps}
            className="
            w-full
            h-12
            border
            border-slate-300
            px-4
            focus:ring-2
            focus:ring-blue-500
            outline-none

            [appearance:textfield]
            [&::-webkit-inner-spin-button]:appearance-none
            [&::-webkit-outer-spin-button]:appearance-none
            "
          />

        </div>

      </div>

      {/* ROW 2 */}

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-4
        mt-5
        "
      >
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
            name="target"
            value={formData.target}
            onChange={handleChange}
            {...numberInputProps}
            className="
            w-full
            h-12
            border
            border-blue-300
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
            name="actual"
            value={formData.actual}
            onChange={handleChange}
            {...numberInputProps}
            className="
            w-full
            h-12
            border
            border-green-300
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
            name="reject"
            value={formData.reject}
            onChange={handleChange}
            {...numberInputProps}
            className="
            w-full
            h-12
            border
            border-red-300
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

        {/* EFFICIENCY */}

        <div>

          <label
            className="
            text-sm
            font-medium
            block
            mb-2
            "
          >
            Efficiency
          </label>

          <div
            className="
            h-12
            border
            border-orange-300
            bg-orange-50
            px-4

            flex
            items-center
            justify-center

            font-bold
            text-orange-600
            "
          >
            {efficiency} %
          </div>

        </div>

      </div>

    </motion.div>

  );

};

export default ProductionForm;