import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

import Sidebar from "../compenents/dashboard/Sidebar";
import Header from "../compenents/dashboard/Header";

import { lossTimeData } from "../data/lossTimeData";

import { filterLossTimeData, getTotalLossMinutes, getProductionLoss, getAverageDowntime, getTotalEvents, getLossPercentage, getHighestHall, getHighestMachine, getHighestReason, getHallWiseLoss, getMachineWiseLoss, getReasonWiseLoss, getTrendData, getShiftWiseLoss, getHeatMapData, getRecentEvents, getUniqueHalls, getUniqueMachines, getUniqueReasons } from "../config/lossTimeHelpers";

import LossFilters from "../compenents/lossTime/LossFilters";
import LossSummaryCards from "../compenents/lossTime/LossSummaryCards";
import HallWiseLossChart from "../compenents/lossTime/HallWiseLossChart";
import MachineWiseLossChart from "../compenents/lossTime/MachineWiseLossChart";
import LossTrendChart from "../compenents/lossTime/LossTrendChart";
import ShiftWiseLossChart from "../compenents/lossTime/ShiftWiseLossChart";
import ReasonWisePieChart from "../compenents/lossTime/ReasonWisePieChart";
import ProductionLossCard from "../compenents/lossTime/ProductionLossCard";
import TopLossMachines from "../compenents/lossTime/TopLossMachines";
import MachineHeatMap from "../compenents/lossTime/MachineHeatMap";
import RecentLossTimeline from "../compenents/lossTime/RecentLossTimeline";

const LossTimeDashboard = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedHall, setSelectedHall] = useState("");
  const [selectedMachine, setSelectedMachine] = useState("");
  const [selectedShift, setSelectedShift] = useState("");
  const [selectedReason, setSelectedReason] = useState("");

  const halls = getUniqueHalls(lossTimeData);
  const machines = getUniqueMachines(lossTimeData);
  const reasons = getUniqueReasons(lossTimeData);

  const filteredData = useMemo(() => {
    return filterLossTimeData(lossTimeData, {
      fromDate,
      toDate,
      hall: selectedHall,
      machine: selectedMachine,
      shift: selectedShift,
      reason: selectedReason,
    });
  }, [fromDate, toDate, selectedHall, selectedMachine, selectedShift, selectedReason]);

  const totalLossMinutes = getTotalLossMinutes(filteredData);
  const productionLoss = getProductionLoss(filteredData);
  const averageDowntime = getAverageDowntime(filteredData);
  const totalEvents = getTotalEvents(filteredData);
  const lossPercentage = getLossPercentage(filteredData);

  const highestHall = getHighestHall(filteredData);
  const highestMachine = getHighestMachine(filteredData);
  const highestReason = getHighestReason(filteredData);

  const hallWiseData = getHallWiseLoss(filteredData);
  const machineWiseData = getMachineWiseLoss(filteredData);
  const reasonWiseData = getReasonWiseLoss(filteredData);
  const trendData = getTrendData(filteredData);
  const shiftWiseData = getShiftWiseLoss(filteredData);
  const heatMapData = getHeatMapData(filteredData);
  const recentEvents = getRecentEvents(filteredData);

  const handleApplyFilters = () => {};

  const handleResetFilters = () => {
    setFromDate("");
    setToDate("");
    setSelectedHall("");
    setSelectedMachine("");
    setSelectedShift("");
    setSelectedReason("");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-2">
          <div className="space-y-4">
            {/* Dashboard Header */}

            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="border border-slate-200 bg-white p-4 shadow-sm">
              <div className="grid gap-6 xl:grid-cols-[1fr_auto] xl:items-center">
                {/* Left */}

                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div className="flex flex-col items-center gap-4 sm:flex-row">
                    <div className="flex h-14 w-14 items-center justify-center rounded bg-orange-100">
                      <span className="text-xl font-bold text-orange-600">LT</span>
                    </div>

                    <div>
                      <h1 className="text-2xl font-bold text-slate-800 lg:text-3xl">Loss Time Dashboard</h1>

                      <p className="mt-1 text-sm text-slate-500">Real-Time Production Loss Monitoring & Downtime Analysis</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
                    <span className="rounded border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">Production</span>

                    <span className="rounded border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">Downtime</span>

                    <span className="rounded border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">Monitoring</span>
                  </div>
                </div>

                {/* Filters */}

                <LossFilters fromDate={fromDate} toDate={toDate} selectedHall={selectedHall} selectedMachine={selectedMachine} selectedShift={selectedShift} selectedReason={selectedReason} halls={halls} machines={machines} reasons={reasons} onFromDateChange={setFromDate} onToDateChange={setToDate} onHallChange={setSelectedHall} onMachineChange={setSelectedMachine} onShiftChange={setSelectedShift} onReasonChange={setSelectedReason} onApply={handleApplyFilters} onReset={handleResetFilters} />
              </div>
            </motion.div>

            {/* Summary Cards */}

            <LossSummaryCards totalLossMinutes={totalLossMinutes} productionLoss={productionLoss} averageDowntime={averageDowntime} totalEvents={totalEvents} highestHall={highestHall} highestMachine={highestMachine} highestReason={highestReason} />

            {/* Charts */}

            <div className="grid gap-4 xl:grid-cols-2">
              <HallWiseLossChart data={hallWiseData} />

              <MachineWiseLossChart data={machineWiseData} />
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              <LossTrendChart data={trendData} />

              <ShiftWiseLossChart data={shiftWiseData} />
            </div>
            <div className="grid gap-4 xl:grid-cols-2">
              <ReasonWisePieChart data={reasonWiseData} />

              <ProductionLossCard productionLoss={productionLoss} totalLossMinutes={totalLossMinutes} averageDowntime={averageDowntime} lossPercentage={lossPercentage} />
            </div>

            {/* Top Loss Machines */}

            <TopLossMachines data={machineWiseData} />

            {/* Machine Heat Map */}

            <MachineHeatMap data={heatMapData} />

            {/* Recent Events */}

            <RecentLossTimeline data={recentEvents} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default LossTimeDashboard;
