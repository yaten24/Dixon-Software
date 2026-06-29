import React from "react";
import { FaIndustry } from "react-icons/fa";

import useProductionEntry from "../hooks/useProductionEntry";

import ProductionSetup from "../compenents/productionEntry/ProductionSetup";
import MachineNavigator from "../compenents/productionEntry/MachineNavigator";
import ProgressCard from "../compenents/productionEntry/ProgressCard";
import SummaryCards from "../compenents/productionEntry/SummaryCards";
import ProductionForm from "../compenents/productionEntry/ProductionForm";
import RejectBreakup from "../compenents/productionEntry/RejectBreakup";
import MouldChangeSection from "../compenents/productionEntry/MouldChangeSection";
import MouldRejectBreakup from "../compenents/productionEntry/MouldRejectBreakup";
import LossTimeBreakup from "../compenents/productionEntry/LossTimeBreakup";
import FooterActions from "../compenents/productionEntry/FooterActions";
import HomeHeader from "../compenents/userHome/HomeHeader";
import useClock from "../hooks/useClock";

const AdvProductionEntry = () => {
  const {
    setupComplete,
    setSetupComplete,

    formData,

    handleChange,
    handleHallChange,
    handleShiftChange,

    shiftATimes,
    shiftBTimes,

    filteredMachines,
    currentMachine,

    machineEntries,

    currentMachineIndex,
    setCurrentMachineIndex,

    progress,
    efficiency,

    totalRejectQty,
    totalMouldRejectQty,
    totalLossMinutes,

    rejectReasons,
    mouldRejectReasons,
    lossReasons,

    lossTimeReasonOptions,

    addCustomRejectReason,
    removeCustomRejectReason,
    updateRejectReason,

    addMouldRejectReason,
    removeMouldRejectReason,

    addCustomMouldRejectReason,
    removeCustomMouldRejectReason,

    updateMouldRejectReason,

    addLossReason,
    removeLossReason,
    updateLossReason,

    showMouldSection,
    handleMouldToggle,

    saveCurrentMachine,
    loadMachineData,

    previousMachine,
    nextMachine,

    finalSubmit,
  } = useProductionEntry();
  const currentTime = useClock();

  return (
    <div
      className="
      min-h-screen
      bg-slate-100
      ">
      {/* HEADER */}
      <HomeHeader currentTime={currentTime} userName="Yatendra Singh"/>

      {/* CONTENT */}

      <div
        className="
        max-w-7xl
        mx-auto
        p-2
        ">
        {!setupComplete ? (
          <ProductionSetup formData={formData} handleChange={handleChange} handleHallChange={handleHallChange} handleShiftChange={handleShiftChange} shiftATimes={shiftATimes} shiftBTimes={shiftBTimes} setSetupComplete={setSetupComplete} />
        ) : (
          <>
            {/* MACHINE NAVIGATOR */}

            <MachineNavigator filteredMachines={filteredMachines} machineEntries={machineEntries} currentMachine={currentMachine} currentMachineIndex={currentMachineIndex} setCurrentMachineIndex={setCurrentMachineIndex} saveCurrentMachine={saveCurrentMachine} loadMachineData={loadMachineData} />

            {/* PROGRESS */}

            <ProgressCard progress={progress} />

            {/* SUMMARY */}

            <SummaryCards target={formData.target} actual={formData.actual} reject={totalRejectQty} efficiency={efficiency} />

            {/* PRODUCTION FORM */}

            <ProductionForm formData={formData} handleChange={handleChange} efficiency={efficiency} />

            {/* REJECT BREAKUP */}

            <RejectBreakup reject={formData.reject} rejectReasons={rejectReasons} updateRejectReason={updateRejectReason} totalRejectQty={totalRejectQty} addCustomRejectReason={addCustomRejectReason} removeCustomRejectReason={removeCustomRejectReason} />

            {/* MOULD CHANGE */}

            <MouldChangeSection showMouldSection={showMouldSection} handleMouldToggle={handleMouldToggle} formData={formData} handleChange={handleChange}>
              <MouldRejectBreakup mouldReject={formData.mouldReject} mouldRejectReasons={mouldRejectReasons} addCustomMouldRejectReason={addCustomMouldRejectReason} removeCustomMouldRejectReason={removeCustomMouldRejectReason} updateMouldRejectReason={updateMouldRejectReason} totalMouldRejectQty={totalMouldRejectQty} />
            </MouldChangeSection>

            {/* LOSS TIME */}

            <LossTimeBreakup lossReasons={lossReasons} lossTimeReasonOptions={lossTimeReasonOptions} addLossReason={addLossReason} removeLossReason={removeLossReason} updateLossReason={updateLossReason} totalLossMinutes={totalLossMinutes} />

            {/* REMARKS */}

            <div
              className="
              mt-6
              bg-white
              border
              border-slate-300
              rounded-xl
              p-5
              ">
              <label
                className="
                block
                mb-2
                font-medium
                ">
                Remarks
              </label>

              <textarea
                rows="4"
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                className="
                w-full
                border
                border-slate-300
                rounded-xl
                p-4
                resize-none
                "
              />
            </div>

            {/* FOOTER */}

            <FooterActions currentMachineIndex={currentMachineIndex} filteredMachines={filteredMachines} previousMachine={previousMachine} nextMachine={nextMachine} finalSubmit={finalSubmit} />
          </>
        )}
      </div>
    </div>
  );
};

export default AdvProductionEntry;
