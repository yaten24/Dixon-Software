import React from "react";
import {
  FaClock,
  FaBoxes,
  FaChartLine,
  FaExclamationTriangle,
  FaIndustry,
  FaCog,
  FaTools,
} from "react-icons/fa";

const Card = ({
  icon,
  title,
  value,
  subtitle,
  borderColor,
  iconColor,
}) => {
  return (
    <div
      className={`bg-white border border-gray-200 border-l-4 ${borderColor} shadow-sm hover:shadow-md transition-all duration-200 p-3`}
    >
      <div className="flex items-center justify-between">

        {/* Left */}

        <div className="flex-1 min-w-0">

          <p className="text-[11px] text-gray-500 font-medium uppercase tracking-wide">
            {title}
          </p>

          <h2 className="text-lg font-bold text-gray-800 mt-1 truncate">
            {value}
          </h2>

          <p className="text-[10px] text-gray-400 truncate mt-1">
            {subtitle}
          </p>

        </div>

        {/* Right */}

        <div
          className={`text-xl ${iconColor}`}
        >
          {icon}
        </div>

      </div>
    </div>
  );
};

const LossSummaryCards = ({
  totalLossMinutes,
  productionLoss,
  averageDowntime,
  totalEvents,
  highestHall,
  highestMachine,
  highestReason,
}) => {
  return (
    <div className="grid grid-cols-7 gap-3 mb-4">

      <Card
        title="Loss Time"
        value={`${totalLossMinutes}m`}
        subtitle="Overall"
        icon={<FaClock />}
        borderColor="border-red-500"
        iconColor="text-red-500"
      />

      <Card
        title="Prod Loss"
        value={productionLoss}
        subtitle="Quantity"
        icon={<FaBoxes />}
        borderColor="border-orange-500"
        iconColor="text-orange-500"
      />

      <Card
        title="Avg DT"
        value={`${averageDowntime}m`}
        subtitle="Per Event"
        icon={<FaChartLine />}
        borderColor="border-blue-500"
        iconColor="text-blue-500"
      />

      <Card
        title="Events"
        value={totalEvents}
        subtitle="Recorded"
        icon={<FaExclamationTriangle />}
        borderColor="border-purple-500"
        iconColor="text-purple-500"
      />

      <Card
        title="Top Hall"
        value={highestHall?.hall || "-"}
        subtitle={`${highestHall?.lossMinutes || 0} min`}
        icon={<FaIndustry />}
        borderColor="border-green-500"
        iconColor="text-green-500"
      />

      <Card
        title="Top Machine"
        value={highestMachine?.machine || "-"}
        subtitle={`${highestMachine?.lossMinutes || 0} min`}
        icon={<FaCog />}
        borderColor="border-indigo-500"
        iconColor="text-indigo-500"
      />

      <Card
        title="Top Reason"
        value={highestReason?.reason || "-"}
        subtitle={`${highestReason?.lossMinutes || 0} min`}
        icon={<FaTools />}
        borderColor="border-pink-500"
        iconColor="text-pink-500"
      />

    </div>
  );
};

export default LossSummaryCards;