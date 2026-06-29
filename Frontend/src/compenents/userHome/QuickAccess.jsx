import React from "react";
import { useNavigate } from "react-router-dom";
import { menuCards } from "../../data/userHomeData";
import QuickAccessCard from "./QuickAccessCard";

const QuickAccess = () => {
  const navigate = useNavigate();

  const handleNavigation = (card) => {
    if (card.path) {
      navigate(card.path);
    }
  };

  return (
    <section className="mt-2 lg:mt-4">
      {/* Header */}

      <div className="mb-1 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 lg:text-2xl">Quick Access</h2>

          <p className="mt-1 text-xs text-slate-500 sm:text-sm">Select a module to continue your work</p>
        </div>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {menuCards.map((card) => (
          <QuickAccessCard key={card.id} card={card} onClick={handleNavigation} />
        ))}
      </div>
    </section>
  );
};

export default QuickAccess;
