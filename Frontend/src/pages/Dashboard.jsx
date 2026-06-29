import React from "react";

import Sidebar from "../compenents/dashboard/Sidebar";
import Header from "../compenents/dashboard/Header";

import ProductionChart from "../compenents/dashboard/ProductionChart";
import RejectionAnalysis from "../compenents/dashboard/RejectionAnalysis";
import LossTimeAnalysis from "../compenents/dashboard/LossTimeAnalysis";
import AttendanceWidget from "../compenents/dashboard/AttendanceWidget";
import HallNavigation from "../compenents/dashboard/HallNavigation";
import ProductionStats from "../compenents/dashboard/ProductionStats";

const Dashboard = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}

        <Header />

        {/* Scrollable Dashboard */}

        <main className="flex-1 overflow-y-auto p-2">
          <div className="flex flex-col gap-4">
            {/* Hall Navigation */}
            <ProductionStats />

            {/* <HallNavigation /> */}

            {/* Row 1 */}

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <ProductionChart />

              <RejectionAnalysis />
            </div>

            {/* Row 2 */}

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <LossTimeAnalysis />

              <AttendanceWidget />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
