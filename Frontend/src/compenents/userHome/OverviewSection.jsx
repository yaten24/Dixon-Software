import React from "react";
import OverviewCard from "./OverviewCard";
import { overviewData } from "../../data/userHomeData";

const OverviewSection = () => {
  return (
    <section className="mt-2 lg:mt-3">
      {/* Header */}

      <div className="mb-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 lg:text-2xl">Today's Overview</h2>

          <p className="mt-1 text-xs text-slate-500 sm:text-sm">Live production statistics from all manufacturing halls</p>
        </div>

        <button
          className="
            self-start
            rounded
            border
            border-slate-200
            bg-white
            px-3
            py-2
            text-xs
            font-medium
            text-slate-600
            transition
            hover:border-blue-500
            hover:text-blue-600
            sm:self-auto
            sm:px-4
            sm:text-sm
          ">
          Refresh Data
        </button>
      </div>

      {/* KPI Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewData.map((item) => (
          <OverviewCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default OverviewSection;
