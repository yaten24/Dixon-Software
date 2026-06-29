import React from "react";

const ProductionStatCard = ({ stat }) => {
  const Icon = stat.icon;

  return (
    <div
      className="
        rounded
        border
        border-slate-200
        bg-white
        p-4
        shadow-sm
        transition-all
        duration-200
        hover:-translate-y-1
        hover:border-blue-500
        hover:shadow-md
      ">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase">{stat.title}</p>

          <h3 className="mt-2 text-2xl font-bold text-slate-800">{stat.value}</h3>
        </div>

        <div
          className={`
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded
            ${stat.bg}
          `}>
          <Icon size={24} className={stat.color} />
        </div>
      </div>
    </div>
  );
};

export default ProductionStatCard;
