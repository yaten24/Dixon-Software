import React, { useMemo, useState } from "react";

import Sidebar from "../compenents/dashboard/Sidebar";
import Header from "../compenents/dashboard/Header";

import { rejectionData } from "../data/rejectionData";

import { getReasonWiseData, getHallWiseData, getMachineWiseData, getTrendData, getTotalRejectQty, getHighestReason, getHighestHall, getHighestMachine } from "../config/rejectionHelpers";

import RejectionFilters from "../compenents/rejection/RejectionFilters";
import RejectionSummaryCards from "../compenents/rejection/RejectionSummaryCards";
import RejectionReasonChart from "../compenents/rejection/RejectionReasonChart";
import HallWiseChart from "../compenents/rejection/HallWiseChart";
import MachineWiseChart from "../compenents/rejection/MachineWiseChart";
import RejectionTrendChart from "../compenents/rejection/RejectionTrendChart";
import RejectionPieChart from "../compenents/rejection/RejectionPieChart";
import RejectionTable from "../compenents/rejection/RejectionTable";

const AllRejectionReasons = () => {
  const [selectedHall, setSelectedHall] = useState("All");

  const [selectedShift, setSelectedShift] = useState("All");

  const [fromDate, setFromDate] = useState("");

  const [toDate, setToDate] = useState("");

  const filteredData = useMemo(() => {
    return rejectionData.filter((item) => {
      const hallMatch = selectedHall === "All" || item.hall === selectedHall;

      const shiftMatch = selectedShift === "All" || item.shift === selectedShift;

      return hallMatch && shiftMatch;
    });
  }, [selectedHall, selectedShift]);

  const reasonWiseData = getReasonWiseData(filteredData);

  const hallWiseData = getHallWiseData(filteredData);

  const machineWiseData = getMachineWiseData(filteredData);

  const trendData = getTrendData(filteredData);

  const totalRejectQty = getTotalRejectQty(filteredData);

  const highestReason = getHighestReason(reasonWiseData);

  const highestHall = getHighestHall(hallWiseData);

  const highestMachine = getHighestMachine(machineWiseData);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-2">
          {/* Dashboard Header */}

          <div className="mb-2 border border-slate-200 bg-white p-3">
            <div className="grid items-center gap-6 xl:grid-cols-[1fr_auto]">
              {/* Left */}

              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center lg:justify-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-red-100 sm:h-14 sm:w-14">
                    <span className="text-lg font-bold text-red-600 sm:text-xl">QR</span>
                  </div>

                  <div>
                    <h1 className="text-xl font-bold text-slate-800 sm:text-2xl lg:text-3xl">Rejection Analysis Dashboard</h1>

                    <p className="mt-1 text-sm text-slate-500 sm:text-base">Real-Time Quality Monitoring & Rejection Performance Analysis</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
                  <span className="rounded border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">Quality Control</span>

                  <span className="rounded border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">Rejection Tracking</span>

                  <span className="rounded border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">Production Monitoring</span>
                </div>
              </div>

              {/* Filters */}

              <RejectionFilters selectedHall={selectedHall} setSelectedHall={setSelectedHall} selectedShift={selectedShift} setSelectedShift={setSelectedShift} fromDate={fromDate} setFromDate={setFromDate} toDate={toDate} setToDate={setToDate} />
            </div>
          </div>
          {/* KPI Cards */}

          <RejectionSummaryCards totalRejectQty={totalRejectQty} highestReason={highestReason} highestHall={highestHall} highestMachine={highestMachine} />

          {/* Reason Wise + Hall Wise */}

          <div className="mt-2 grid gap-4 xl:grid-cols-2">
            <RejectionReasonChart data={reasonWiseData} />

            <HallWiseChart data={hallWiseData} />
          </div>

          {/* Machine Wise */}

          <div className="mt-2">
            <MachineWiseChart data={machineWiseData} />
          </div>

          {/* Trend + Pie */}

          <div className="mt-2 grid gap-4 xl:grid-cols-2">
            <RejectionTrendChart data={trendData} />

            <RejectionPieChart data={reasonWiseData} />
          </div>

          {/* Table */}

          <div className="mt-2">
            <RejectionTable data={filteredData} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AllRejectionReasons;
