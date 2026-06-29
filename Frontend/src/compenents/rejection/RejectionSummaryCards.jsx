import React from "react";
import {
  FaExclamationTriangle,
  FaIndustry,
  FaChartLine,
  FaCogs,
} from "react-icons/fa";

const RejectionSummaryCards = ({
  totalRejectQty = 0,
  highestReason = {},
  highestHall = {},
  highestMachine = {},
}) => {
  const cards = [
    {
      title: "Total Rejection",
      value: totalRejectQty,
      subtitle: "Rejected Parts",
      icon: <FaExclamationTriangle size={24} />,
      text: "text-red-600",
      bg: "bg-red-50",
      border: "border-l-4 border-red-500",
      iconBg: "bg-red-100",
    },

    {
      title: "Highest Reason",
      value:
        highestReason?.reason ||
        "N/A",
      subtitle: `${
        highestReason?.qty || 0
      } Qty`,
      icon: <FaChartLine size={24} />,
      text: "text-orange-600",
      bg: "bg-orange-50",
      border:
        "border-l-4 border-orange-500",
      iconBg: "bg-orange-100",
    },

    {
      title: "Highest Hall",
      value:
        highestHall?.hall ||
        "N/A",
      subtitle: `${
        highestHall?.qty || 0
      } Qty`,
      icon: <FaIndustry size={24} />,
      text: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-l-4 border-blue-500",
      iconBg: "bg-blue-100",
    },

    {
      title: "Highest Machine",
      value:
        highestMachine?.machine ||
        "N/A",
      subtitle: `${
        highestMachine?.qty || 0
      } Qty`,
      icon: <FaCogs size={24} />,
      text: "text-green-600",
      bg: "bg-green-50",
      border:
        "border-l-4 border-green-500",
      iconBg: "bg-green-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`
            ${card.bg}
            ${card.border}
            border-t
            border-r
            border-b
            border-slate-200
            p-5
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-xl
            cursor-pointer
          `}
        >
          <div className="flex items-center justify-between">

            <div className="flex-1 min-w-0">

              <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                {card.title}
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2 truncate">
                {card.value}
              </h2>

              <p
                className={`text-sm font-medium mt-2 ${card.text}`}
              >
                {card.subtitle}
              </p>

            </div>

            <div
              className={`
                ${card.iconBg}
                ${card.text}
                w-12
                h-12
                flex
                items-center
                justify-center
                ml-4
                transition-all
                duration-300
                group-hover:scale-110
              `}
            >
              {card.icon}
            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

export default RejectionSummaryCards;