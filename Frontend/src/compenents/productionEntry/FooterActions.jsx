import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
const FooterActions = ({
  currentMachineIndex,
  filteredMachines,
  previousMachine,
  nextMachine,
  finalSubmit,
}) => {
  const isFirstMachine = currentMachineIndex === 0;
  const isLastMachine = currentMachineIndex === filteredMachines.length - 1;
  return (
    <div className=" mt-8 border-t border-slate-200 pt-6 ">
      {" "}
      {/* NAVIGATION */}{" "}
      <div className=" grid grid-cols-2 gap-4 ">
        {" "}
        {/* PREVIOUS */}{" "}
        <button
          type="button"
          onClick={previousMachine}
          disabled={isFirstMachine}
          className=" h-12 rounded-lg bg-slate-800 text-white font-medium disabled:bg-slate-300 disabled:cursor-not-allowed transition-all "
        >
          {" "}
          <span className=" flex items-center justify-center gap-2 ">
            {" "}
            <FaChevronLeft /> Previous{" "}
          </span>{" "}
        </button>{" "}
        {/* NEXT */}{" "}
        <button
          type="button"
          onClick={nextMachine}
          disabled={isLastMachine}
          className=" h-12 rounded-lg bg-blue-600 text-white font-medium disabled:bg-slate-300 disabled:cursor-not-allowed transition-all "
        >
          {" "}
          <span className=" flex items-center justify-center gap-2 ">
            {" "}
            Save & Next <FaChevronRight />{" "}
          </span>{" "}
        </button>{" "}
      </div>{" "}
      {/* SUBMIT BUTTON */}{" "}
      {isLastMachine && (
        <button
          type="button"
          onClick={finalSubmit}
          className=" w-full h-14 mt-4 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold text-lg transition-all "
        >
          {" "}
          Submit All Entries{" "}
        </button>
      )}{" "}
      {/* STATUS */}{" "}
      <div className=" mt-4 text-center text-sm text-slate-500 ">
        {" "}
        Machine{" "}
        <span className="font-semibold">
          {" "}
          {currentMachineIndex + 1}{" "}
        </span> of{" "}
        <span className="font-semibold"> {filteredMachines.length} </span>{" "}
      </div>{" "}
    </div>
  );
};
export default FooterActions;
