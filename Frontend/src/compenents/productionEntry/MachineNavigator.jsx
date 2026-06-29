import React from "react";
import { motion } from "framer-motion";
import { FaMicrochip, FaCheckCircle } from "react-icons/fa";

const MachineNavigator = ({
  filteredMachines,
  machineEntries,
  currentMachineIndex,
  setCurrentMachineIndex,
  saveCurrentMachine,
  loadMachineData,
  currentMachine,
}) => {
  return (
    <>
      {/* MACHINE NAVIGATOR */}

      {/* MACHINE HEADER */}

      <motion.div
        key={currentMachine?.id}
        initial={{
          opacity: 0,
          y: 10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.3,
        }}
        className="
        bg-white
        border
        border-slate-200
        shadow-sm
        p-2
        mb-1
        "
      >
        <div
          className="
          flex
          justify-between
          items-center
          "
        >
          {/* LEFT */}

          <div
            className="
            flex
            items-center
            gap-4
            "
          >
            <div
              className="
              h-12
              w-12
              rounded-lg
              bg-blue-100
              flex
              items-center
              justify-center
              "
            >
              <FaMicrochip
                className="
                text-blue-600
                text-lg
                "
              />
            </div>

            <div>
              <h2
                className="
                text-xl
                font-bold
                text-slate-800
                "
              >
                {currentMachine?.name}
              </h2>

              <p
                className="
                text-sm
                text-slate-500
                mt-1
                "
              >
                Machine ID : {currentMachine?.id}
              </p>
            </div>
          </div>

          {/* RIGHT */}

          <div
            className="
            flex
            items-center
            gap-5
            "
          >
            <div
              className="
              text-right
              "
            >
              <div
                className="
                text-3xl
                font-bold
                text-blue-600
                "
              >
                {currentMachineIndex + 1}
              </div>

              <div
                className="
                text-xs
                text-slate-500
                "
              >
                MACHINE
              </div>
            </div>

            <div
              className="
              h-10
              w-px
              bg-slate-200
              "
            />

            <div
              className="
              text-right
              "
            >
              <div
                className="
                text-xl
                font-bold
                text-slate-700
                "
              >
                {filteredMachines.length}
              </div>

              <div
                className="
                text-xs
                text-slate-500
                "
              >
                TOTAL
              </div>
            </div>

            {machineEntries[currentMachine?.id] && (
              <FaCheckCircle
                className="
                text-green-500
                text-xl
                "
              />
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default MachineNavigator;
