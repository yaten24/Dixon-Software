import React from "react";
import DashboardHeader from "../compenents/userDashboard/DashboardHeader";
import DashboardFooter from "../compenents/userDashboard/DashboardFooter";
import HallCards from "../compenents/userDashboard/HallCards";

const UserDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}

      <DashboardHeader />

      {/* Main */}

      <main className="mx-auto w-full px-4 py-5 lg:px-6">
        {/* KPI */}

        <HallCards />

        {/* Footer */}

        <DashboardFooter />
      </main>
    </div>
  );
};

export default UserDashboard;
