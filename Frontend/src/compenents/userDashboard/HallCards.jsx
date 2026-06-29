import React from "react";
import { useNavigate } from "react-router-dom";
import { hallCards } from "../../data/dashboardData";
import HallCard from "./HallCard";

const HallCards = () => {
  const navigate = useNavigate();

  const handleNavigation = (hall) => {
    navigate(hall.route);
  };

  return (
    <section className="mt-6">
      {/* Header */}

      <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 lg:text-2xl">Production Halls</h2>

          <p className="mt-1 text-sm text-slate-500">Select a production hall to view detailed dashboard</p>
        </div>

        <span className="rounded bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700">{hallCards.length} Active Halls</span>
      </div>

      {/* Hall Cards */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {hallCards.map((hall) => (
          <HallCard key={hall.id} hall={hall} onClick={handleNavigation} />
        ))}
      </div>
    </section>
  );
};

export default HallCards;
