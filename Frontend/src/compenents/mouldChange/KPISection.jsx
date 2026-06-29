import React from "react";

import {
  FaIndustry,
  FaExchangeAlt,
  FaClock,
  FaArrowUp,
  FaTrophy,
} from "react-icons/fa";

const KPISection = ({
  totalMachines = 0,
  totalMouldChanges = 0,
  avgTime = 0,
}) => {
  const cards = [
    {
      title: "Total Machines",
      value: totalMachines,
      subtitle: "Machines In Dashboard",
      icon: FaIndustry,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      accent: "bg-blue-500",
    },
    {
      title: "Mould Changes",
      value: totalMouldChanges,
      subtitle: "Total Change Activities",
      icon: FaExchangeAlt,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      accent: "bg-purple-500",
    },
    {
      title: "Avg Change Time",
      value: `${avgTime} Min`,
      subtitle: "Average Setup Time",
      icon: FaClock,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      accent: "bg-green-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">

      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className="
              relative
              overflow-hidden
              bg-white
              border
              border-slate-200
              shadow-sm
              hover:shadow-xl
              transition-all
              duration-500
              hover:-translate-y-1
              group
            "
          >
            {/* Top Accent */}

            <div
              className={`h-1 w-full ${card.accent}`}
            />

            {/* Background Glow */}

            <div
              className="
                absolute
                inset-0
                opacity-0
                group-hover:opacity-100
                transition-all
                duration-500
                bg-gradient-to-br
                from-slate-50
                via-transparent
                to-transparent
              "
            />

            <div className="relative z-10 p-4">

              <div className="flex justify-between items-start">

                {/* Left */}

                <div>

                  <p
                    className="
                      text-xs
                      uppercase
                      tracking-widest
                      text-slate-400
                      font-semibold
                    "
                  >
                    {card.title}
                  </p>

                  <h2
                    className="
                      mt-3
                      text-4xl
                      font-bold
                      text-slate-800
                    "
                  >
                    {card.value}
                  </h2>

                  <p className="text-sm text-slate-500 mt-2">
                    {card.subtitle}
                  </p>

                </div>

                {/* Right */}

                <div
                  className={`
                    w-16
                    h-16
                    flex
                    items-center
                    justify-center
                    ${card.iconBg}
                    transition-all
                    duration-500
                    group-hover:scale-110
                    group-hover:rotate-6
                  `}
                >
                  <Icon
                    size={28}
                    className={card.iconColor}
                  />
                </div>

              </div>

              {/* Footer */}

              <div
                className="
                  mt-6
                  flex
                  items-center
                  justify-between
                  border-t
                  pt-4
                "
              >
                <div className="flex items-center gap-2 text-green-600">

                  <FaArrowUp size={12} />

                  <span className="text-xs font-semibold">
                    Live Data
                  </span>

                </div>

                <div className="flex items-center gap-2 text-slate-500">

                  <FaTrophy
                    size={12}
                  />

                  <span className="text-xs">
                    Production KPI
                  </span>

                </div>

              </div>

            </div>

          </div>
        );
      })}
    </div>
  );
};

export default KPISection;