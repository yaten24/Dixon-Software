import React from "react";
import Header from "../compenents/dashboard/Header";
import Hall1Stats from "../compenents/hallDashboard/Hall1Stats";
import Hall1TrendChart from "../compenents/hallDashboard/Hall1TrendChart";
import Hall1MachineChart from "../compenents/hallDashboard/Hall1MachineChart";
import { Hall1ShiftSummary } from "../compenents/hallDashboard/Hall1ShiftSummary";
import { Hall1TopRejects } from "../compenents/hallDashboard/Hall1TopRejects";


const Hall1Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50">

      <Header />

      <div>

        <Hall1Stats />

        {/* <div className="grid grid-cols-1 xl:grid-cols-2"> */}
        <div>

          <Hall1MachineChart />
          <Hall1TrendChart />


        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2">

          <Hall1ShiftSummary />

          <Hall1TopRejects />

        </div>

      </div>

    </div>
  );
};

export default Hall1Dashboard;