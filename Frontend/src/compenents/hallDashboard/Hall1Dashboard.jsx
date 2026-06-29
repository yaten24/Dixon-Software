import React from "react";

import Header from "../dashboard/Header";

import Hall1Stats from "./Hall1Stats";
import Hall1TrendChart from "./Hall1TrendChart";
import Hall1MachineChart from "./Hall1MachineChart";
import Hall1ShiftSummary from "./Hall1ShiftSummary";
import Hall1TopRejects from "./Hall1TopRejects";

const Hall1Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50">

      <Header />

      <div className="p-6 space-y-6">

        <Hall1Stats />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <Hall1TrendChart />

          <Hall1MachineChart />

        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <Hall1ShiftSummary />

          <Hall1TopRejects />

        </div>

      </div>

    </div>
  );
};

export default Hall1Dashboard;