import React from "react";

const OverviewCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div
      className="
        group
        rounded
        border
        border-slate-200
        bg-white
        p-4
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-blue-300
        hover:shadow-lg
        lg:p-5
      ">
      <div className="flex items-center justify-between">
        {/* Content */}

        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 md:text-sm">{item.title}</p>

          <h2 className={`mt-2 text-2xl font-bold md:text-3xl ${item.valueColor}`}>{item.value}</h2>

          <p className={`mt-2 text-xs font-medium md:text-sm ${item.subtitleColor}`}>{item.subtitle}</p>
        </div>

        {/* Icon */}

        <div
          className={`
            ml-3
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded
            ${item.iconBg}
            md:h-14
            md:w-14
          `}>
          <Icon size={22} className={`${item.iconColor} md:text-[26px]`} />
        </div>
      </div>

      {/* Progress */}

      <div className="mt-4 h-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`
            h-full
            w-4/5
            rounded-full
            transition-all
            duration-500
            group-hover:w-full
            ${item.iconBg}
          `}
        />
      </div>
    </div>
  );
};

export default OverviewCard;
